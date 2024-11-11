import os
import sys
import pandas as pd
import json
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
import warnings
warnings.filterwarnings("ignore")

# Suppress TensorFlow logging (only show errors) -- this is no longer necessary
# os.environ['TF_ENABLE_ONEDNN_OPTS'] = '0'
# os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

# Load Data
data = pd.read_csv('C:/Users/ranpu/Downloads/food_new.csv')

# Encode categorical variables
diet_encoder = LabelEncoder()
course_encoder = LabelEncoder()
data['Diet_encoded'] = diet_encoder.fit_transform(data['diet'])
data['Course_encoded'] = course_encoder.fit_transform(data['course'])

# Prepare features and target variable
X = data[['Diet_encoded', 'Course_encoded']]
y = data['Popularity']

# Split the data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Standardize the features
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# Define and train the RandomForestRegressor model
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Recommendation function
def recommend_foods(diet, course):
    # Transform diet and course input
    diet_encoded = diet_encoder.transform([diet])[0]
    course_encoded = course_encoder.transform([course])[0]
    
    # Predict popularity based on input diet and course
    input_data = scaler.transform([[diet_encoded, course_encoded]])
    predicted_popularity = model.predict(input_data)[0]
    
    # Get all food items and predict their popularity
    top_foods = data.copy()
    top_foods['Predicted_Popularity'] = model.predict(scaler.transform(top_foods[['Diet_encoded', 'Course_encoded']]))
    top_foods_sorted = top_foods.sort_values(by='Predicted_Popularity', ascending=False)
    
    # Filter by diet and course, then select top recommendations
    filtered_foods = top_foods_sorted[(top_foods_sorted['diet'] == diet) & (top_foods_sorted['course'] == course)]
    top_recommendations = filtered_foods[['Food_Name', 'Ingredients']].head(10)
    
    return top_recommendations.to_dict(orient='records')

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python reccofood.py <diet> <course>")
        sys.exit(1)
    
    # Get diet and course input from command line arguments
    diet_input = sys.argv[1]
    course_input = sys.argv[2]
    recommendations = recommend_foods(diet_input, course_input)
    
    # Print recommendations as JSON output
    print(json.dumps(recommendations))
