# music_type music_artist mood weather => [romantic,sad,party] [arijit singh,arman malik] calm rainy 

import os
os.environ['TF_ENABLE_ONEDNN_OPTS'] = '0'
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'
import sys
import pandas as pd
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Input
from tensorflow.keras.optimizers import Adam
import warnings
import json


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

# 6. Define the model
model = Sequential([
    Dense(64, activation='relu', input_shape=(X_train.shape[1],)),
    Dense(32, activation='relu'),
    Dense(1, activation='linear')  # Regression output
])

# 7. Compile the model
model.compile(optimizer=Adam(learning_rate=0.001), loss='mean_squared_error')

# 8. Train the model
model.fit(X_train, y_train, epochs=10, validation_split=0.2, verbose=0)

# 9. Evaluation
# test_loss = model.evaluate(X_test, y_test, verbose=0)
# print(f'Test Loss: {test_loss}')

# 10. Recommendation function
def recommend_songs(mood, weather):
    # Transform mood and weather input
    mood_encoded = mood_encoder.transform([mood])[0]
    weather_encoded = weather_encoder.transform([weather])[0]
    
    # Predict popularity based on input mood and weather
    input_data = scaler.transform([[mood_encoded, weather_encoded]])
    predicted_popularity = model.predict(input_data, verbose=0)
    
    # Get all songs and predict their popularity
    top_songs = data.copy()
    top_songs['Predicted_Popularity'] = model.predict(scaler.transform(top_songs[['Mood_encoded', 'Weather_encoded']]), verbose=0)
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