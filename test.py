import time
import os
import sys
import pandas as pd
import json
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# Suppress warnings
import warnings
warnings.filterwarnings("ignore")

# Load Data
data = pd.read_csv('C:/Users/ranpu/Downloads/activity_new3.csv')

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

# Make predictions on the test set
y_pred = rf_model.predict(X_test)

# Calculate accuracy metrics
mae = mean_absolute_error(y_test, y_pred)
mse = mean_squared_error(y_test, y_pred)
r2 = r2_score(y_test, y_pred)

# Calculate accuracy rate in percentage
threshold = 0.1  # 10% acceptable error
accuracy_count = sum(abs(y_test - y_pred) / y_test < threshold)
accuracy_rate = (accuracy_count / len(y_test)) * 100

print(f"Mean Absolute Error: {mae:.4f}")
print(f"Mean Squared Error: {mse:.4f}")
print(f"R-squared: {r2:.4f}")
print(f"Accuracy Rate: {accuracy_rate:.2f}%")

# Cache predictions for the entire dataset
data['Predicted_Popularity'] = rf_model.predict(X)

# Recommendation function
def recommend_activities(mood, weather):
    mood_encoded = mood_encoder.transform([mood])[0]
    weather_encoded = weather_encoder.transform([weather])[0]

    filtered_activities = data[(data['Mood'] == mood) & (data['Weather_Condition'] == weather)]
    top_recommendations = filtered_activities[['Activity_Name', 'Activity_Description', 'Activity_Type', 'Predicted_Popularity']].nlargest(10, 'Predicted_Popularity')
    
    return top_recommendations.to_dict(orient='records')

if __name__ == "__main__":
    start_time = time.time()  # Start timing

    mood_input = 'Calm'
    weather_input = 'Rainy'
    recommendations = recommend_activities(mood_input, weather_input)
    
    # Print only the JSON output
    print(json.dumps(recommendations))
    end_time = time.time()  # End timing
    elapsed_time = end_time - start_time
    print(f"Execution Time: {elapsed_time:.4f} seconds")
