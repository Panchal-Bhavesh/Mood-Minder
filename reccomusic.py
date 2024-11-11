import os
import sys
import pandas as pd
import json
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
import warnings

warnings.filterwarnings("ignore")   
  
# 1. Load Data

data = pd.read_csv("C:/Users/ranpu/Downloads/music_new.csv")

# 2. Encode categorical variables
mood_encoder = LabelEncoder() 
weather_encoder = LabelEncoder()

data['Mood_encoded'] = mood_encoder.fit_transform(data['Mood'])
data['Weather_encoded'] = weather_encoder.fit_transform(data['Weather_Condition'])

# 3. Prepare features and target variable
X = data[['Mood_encoded', 'Weather_encoded']]
y = data['Popularity']

# 4. Split the data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 5. Standardize the features
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# 6. Define and train the RandomForestRegressor model
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 7. Recommendation function
def recommend_songs(mood, weather):
    # Transform mood and weather input
    mood_encoded = mood_encoder.transform([mood])[0]
    weather_encoded = weather_encoder.transform([weather])[0]
    
    # Predict popularity based on input mood and weather
    input_data = scaler.transform([[mood_encoded, weather_encoded]])
    predicted_popularity = model.predict(input_data)[0]
    
    # Get all songs and predict their popularity
    top_songs = data.copy()
    top_songs['Predicted_Popularity'] = model.predict(scaler.transform(top_songs[['Mood_encoded', 'Weather_encoded']]))
    top_songs_sorted = top_songs.sort_values(by='Predicted_Popularity', ascending=False)
    
    # Filter by mood and weather, then select top recommendations
    filtered_songs = top_songs_sorted[(top_songs_sorted['Mood'] == mood) & (top_songs_sorted['Weather_Condition'] == weather)]
    top_recommendations = filtered_songs[['Song_Name', 'Artist', 'Genre']].head(10)
    
    return top_recommendations.to_dict(orient='records')

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python reccomusic.py <mood> <weather>")
        sys.exit(1)
    
    # Get mood and weather input from command line arguments
    mood_input = sys.argv[1]
    weather_input = sys.argv[2]
    recommendations = recommend_songs(mood_input, weather_input)
    
    # Print recommendations as JSON output
    print(json.dumps(recommendations, indent=4))
