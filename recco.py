# activity_type mood weather indoor/outdoor/both calm cloud
import time
import os
import sys
import pandas as pd
import json
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
import pymongo

# Suppress warnings
import warnings
warnings.filterwarnings("ignore")

# Connect to MongoDB (local or cloud)
client = pymongo.MongoClient("mongodb://localhost:27017/")  # Replace with your MongoDB URI if needed
db = client['music_recommendations']  # Use your database name
collection = db['activities']  # Use your collection name
# Load Data
data = pd.read_csv('C:/Users/ranpu/Downloads/Updated_Music_Recommendation_Data (3).csv')

# Encode categorical variables
mood_encoder = LabelEncoder()
weather_encoder = LabelEncoder()
data['Mood_encoded'] = mood_encoder.fit_transform(data['Mood'])
data['Weather_encoded'] = weather_encoder.fit_transform(data['Weather_Condition'])

# Prepare features and target variable
X = data[['Mood_encoded', 'Weather_encoded']]
y = data['Popularity']

# Split the data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train the Random Forest model
rf_model = RandomForestRegressor(n_estimators=100, random_state=42)
rf_model.fit(X_train, y_train)

# Cache predictions
data['Predicted_Popularity'] = rf_model.predict(X)

# Recommendation function
def recommend_activities(mood, weather):
    mood_encoded = mood_encoder.transform([mood])[0]
    weather_encoded = weather_encoder.transform([weather])[0]

    filtered_activities = data[(data['Mood'] == mood) & (data['Weather_Condition'] == weather)]
    top_recommendations = filtered_activities[['Activity_Name', 'Activity_Description', 'Activity_Type', 'Predicted_Popularity']].nlargest(10, 'Predicted_Popularity')
    
    return top_recommendations.to_dict(orient='records')

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python recco.py <mood> <weather>")
        sys.exit(1)
    # start_time = time.time()  # Start timing

    mood_input = 'Calm'
    weather_input = 'Rainy'
    recommendations = recommend_activities(mood_input, weather_input)
    
    # Print only the JSON output
    print(json.dumps(recommendations))
    # end_time = time.time()  # End timing
    # elapsed_time = end_time - start_time
    # print(f"Execution Time: {elapsed_time:.4f} seconds")