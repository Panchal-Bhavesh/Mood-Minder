# activity_type mood weather indoor/outdoor/both calm cloud
import time
import os
import sys
import pandas as pd
import json
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
#import pymongo
import warnings

warnings.filterwarnings("ignore")

# Connect to MongoDB (local or cloud)
# client = pymongo.MongoClient("mongodb://localhost:27017/")  # Replace with your MongoDB URI if needed
# db = client['music_recommendations']  # Use your database name
# data = db['activities']  # Use your collection name

# Load Data
data = pd.read_csv("./csv/activity_final_csv.csv")

# 2. Encode categorical variables
activity_type_encoder = LabelEncoder()
weather_encoder = LabelEncoder()

data['Activity_Type_encoded'] = activity_type_encoder.fit_transform(data['Activity_Type'])
data['Weather_encoded'] = weather_encoder.fit_transform(data['Weather_Condition'])

# Prepare features and target variable
X = data[['Activity_Type_encoded', 'Weather_encoded']]
y = data['Popularity']

# Split the data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 5. Standardize the features
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# 6. Define and train the RandomForestRegressor model
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 7. Recommendation function with static weather and input validation
def recommend_activities(activity_types,weather):
    # Static weather condition
    #weather = "Mist"

    # Get unique values for validation
    valid_activity_types = set(data['Activity_Type'])
    valid_weathers = set(data['Weather_Condition'])

    # Check if the input activity type is valid
    if activity_types not in valid_activity_types:
        print(f"Invalid activity type: '{activity_types}'. Valid options are: {', '.join(valid_activity_types)}.")
        return []

    if weather not in valid_weathers:
        print(f"Static weather condition '{weather}' is invalid. Valid options are: {', '.join(valid_weathers)}.")
        return []

    # Encode the activity type and weather condition
    activity_type_encoded = activity_type_encoder.transform([activity_types])[0]
    weather_encoded = weather_encoder.transform([weather])[0]

    # Predict popularity based on valid inputs
    input_data = scaler.transform([[activity_type_encoded, weather_encoded]])
    predicted_popularity = model.predict(input_data)

    # Get all activities and predict their popularity
    top_activities = data.copy()
    top_activities['Predicted_Popularity'] = model.predict(
        scaler.transform(top_activities[['Activity_Type_encoded', 'Weather_encoded']])
    )
    top_activities_sorted = top_activities.sort_values(by='Predicted_Popularity', ascending=False)

    # Filter by activity type and static weather
    filtered_activities = top_activities_sorted[
        (top_activities_sorted['Activity_Type'] == activity_types) & 
        (top_activities_sorted['Weather_Condition'] == weather)
    ]

    # Get the top 10 recommendations
    top_recommendations = filtered_activities[['Activity_Name', 'Activity_Description','Activity_Type', 'Predicted_Popularity','Links']].head(10)
    
    return top_recommendations.to_dict(orient='records')

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python recco.py <activity> <weather>")
        sys.exit(1)

    activity_type_input = (sys.argv[1]).strip()
    weather_input = sys.argv[2]

    recommendations = recommend_activities(activity_type_input,weather_input)
    
    if recommendations:
        print(json.dumps(recommendations, indent=4))