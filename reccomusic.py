import os
import sys
import pandas as pd
import json
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
import warnings

warnings.filterwarnings("ignore")   

# Load the dataset
data = pd.read_csv("./csv/Updated_Music_New.csv")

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

# Standardize the features
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# Define and train the RandomForestRegressor model
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

def recommend_songs(music_types, weather, artists):
    # Get unique values for validation
    valid_moods = set(data['Mood'])
    valid_artists = set(data['Artist'])
    valid_weathers = set(data['Weather_Condition'])

    # Prepare the response dictionary for JSON output
    response = {}

    # Check if inputs are valid
    invalid_music_types = [m for m in music_types if m not in valid_moods]
    invalid_artists = [a for a in artists if a not in valid_artists]
    if weather not in valid_weathers:
        response["error"] = f"Invalid weather condition '{weather}'. Valid options are: {', '.join(valid_weathers)}."
        return response
    
    # Handle invalid music types or artists
    if invalid_music_types:
        response["error"] = f"Invalid music types: {', '.join(invalid_music_types)}. Valid options are: {', '.join(valid_moods)}."
    if invalid_artists:
        response["error"] = f"Invalid artists: {', '.join(invalid_artists)}. Valid options are: {', '.join(valid_artists)}."

    # If there are no invalid inputs, proceed with the recommendation logic
    if not invalid_music_types:
        music_type_encoded = mood_encoder.transform(music_types)
        weather_encoded = weather_encoder.transform([weather])[0]
        
        # Predict popularity based on valid inputs
        input_data = scaler.transform([[m, weather_encoded] for m in music_type_encoded])
        predicted_popularity = model.predict(input_data)
        
        # Get all songs and predict their popularity
        top_songs = data.copy()
        top_songs['Predicted_Popularity'] = model.predict(scaler.transform(top_songs[['Mood_encoded', 'Weather_encoded']]))

        top_songs_sorted = top_songs.sort_values(by='Predicted_Popularity', ascending=False)
        
        # Filter by music type, weather, and artists
        filtered_songs = top_songs_sorted[
            (top_songs_sorted['Mood'].isin(music_types)) & 
            (top_songs_sorted['Weather_Condition'] == weather) & 
            (top_songs_sorted['Artist'].isin(artists))
        ]
    else:
        # If music types are invalid, only filter by valid artists
        filtered_songs = data[data['Artist'].isin(artists)].copy()
        #filtered_songs['Predicted_Popularity'] = model.predict(scaler.transform(filtered_songs[['Mood_encoded', 'Weather_encoded']]))
        filtered_songs['Predicted_Popularity'] = model.predict(scaler.transform(filtered_songs[['Mood_encoded', 'Weather_encoded']]))
        filtered_songs = filtered_songs.sort_values(by='Predicted_Popularity', ascending=False)
    
    # Get the top 10 recommendations
    top_recommendations = filtered_songs[['Song_Name', 'Artist', 'Genre', 'Links']].head(20)
    
    response["recommendations"] = top_recommendations.to_dict(orient='records')
    
    return response


if __name__ == "__main__":
    if len(sys.argv) != 4:
        print(json.dumps({"error": "Usage: python reccomusic.py <music> <artist> <weather>"}))
        sys.exit(1)
    
    music_type_input = (sys.argv[1]).split(",")
    artist_input = (sys.argv[2]).split(",")
    weather_input = sys.argv[3]

    recommendations = recommend_songs(music_type_input, weather_input, artist_input)
    
    # Output the recommendations as JSON
    print(json.dumps(recommendations, indent=4))
