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
data = pd.read_csv('./csv/food_new (1).csv')

# 2. Encode categorical variables
diet_encoder = LabelEncoder()
course_encoder = LabelEncoder()
weather_encoder = LabelEncoder()

data['Diet_Encoded'] = diet_encoder.fit_transform(data['Diet'])
data['Course_Encoded'] = course_encoder.fit_transform(data['Course'])
data['Weather_Encoded'] = weather_encoder.fit_transform(
    data['Weather_Condition'])

# 3. Prepare features and target variable
X = data[['Diet_Encoded', 'Course_Encoded', 'Weather_Encoded']]
y = data['Popularity']

# 4. Split the data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42)

# 5. Standardize the features
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# 6. Define and train the RandomForestRegressor model
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 2. Encode categorical variables
diet_encoder = LabelEncoder()
course_encoder = LabelEncoder()
weather_encoder = LabelEncoder()

data['Diet_Encoded'] = diet_encoder.fit_transform(data['Diet'])
data['Course_Encoded'] = course_encoder.fit_transform(data['Course'])
data['Weather_Encoded'] = weather_encoder.fit_transform(
    data['Weather_Condition'])

# 3. Prepare features and target variable
X = data[['Diet_Encoded', 'Course_Encoded', 'Weather_Encoded']]
y = data['Popularity']

# 4. Split the data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42)

# 5. Standardize the features
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# 6. Define and train the RandomForestRegressor model
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 7. Recommendation function with static course, diet, and weather condition
def recommend_food(diet_type, course, weather):

    # Get unique values for validation
    valid_diets = set(data['Diet'])
    valid_courses = set(data['Course'])
    valid_weathers = set(data['Weather_Condition'])

    # Check if the input diet is valid
    if diet_type not in valid_diets and diet_type != "Both":
        print(f"Invalid diet type: '{diet_type}'. Valid options are: {', '.join(valid_diets)}.")
        return []

    if course not in valid_courses:
        print(f"Static course '{course}' is invalid. Valid options are: {', '.join(valid_courses)}.")
        return []

    if weather not in valid_weathers:
        print(f"Static weather condition '{weather}' is invalid. Valid options are: {', '.join(valid_weathers)}.")
        return []

    # Encode the diet type, course, and weather condition
    diet_encoded = diet_encoder.transform([diet_type])[0] if diet_type != "Both" else None
    course_encoded = course_encoder.transform([course])[0]
    weather_encoded = weather_encoder.transform([weather])[0]

    # Predict popularity based on valid inputs
    input_data = scaler.transform([[diet_encoded, course_encoded, weather_encoded]]) if diet_type != "Both" else None
    predicted_popularity = model.predict(input_data) if input_data is not None else None

    # Get all foods and predict their popularity
    all_foods = data.copy()
    all_foods['Predicted_Popularity'] = model.predict(
        scaler.transform(all_foods[['Diet_Encoded', 'Course_Encoded', 'Weather_Encoded']])
    )
    all_foods_sorted = all_foods.sort_values(by='Predicted_Popularity', ascending=False)

    # Filter by diet type, static course, and static weather for 'Both'
    if diet_type == "Both":
        filtered_foods = all_foods_sorted[
            (all_foods_sorted['Course'] == course) & 
            (all_foods_sorted['Weather_Condition'] == weather)
        ]
    else:
        filtered_foods = all_foods_sorted[
            (all_foods_sorted['Diet'] == diet_type) & 
            (all_foods_sorted['Course'] == course) & 
            (all_foods_sorted['Weather_Condition'] == weather)
        ]

    # Get the top 10 recommendations
    top_recommendations = filtered_foods[['Food_Name', 'Ingredients', 'Links', 'Diet', 'Course', 'Popularity']].head(10)

    return top_recommendations.to_dict(orient='records')

if __name__ == "__main__":
    if len(sys.argv) != 4:
        print("Usage: python reccofood.py <diet> <course> <weather>")
        sys.exit(1)

    # Get diet and course input from command line arguments
    diet_input = (sys.argv[1]).strip()
    course_input = sys.argv[2]
    weather_input = sys.argv[3]

    recommendations = recommend_food(diet_input, course_input, weather_input)

    print(json.dumps(recommendations))
