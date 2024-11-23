import pandas as pd
from pymongo import MongoClient

# Connect to MongoDB
client = MongoClient("mongodb://localhost:27017/")  # Replace with your MongoDB URI if using a cloud DB
db = client['MoodMinder']  # Use your database name
collection = db['activities']  # Use your collection name

# Read CSV file using pandas
csv_file_path = "D:/Mini Project/Dataset/New folder/activity_final_csv.csv"
data = pd.read_csv(csv_file_path)

# Convert DataFrame to dictionary (one document per row)
records = data.to_dict(orient='records')

# Insert the data into MongoDB
if records:
    collection.insert_many(records)
    print(f"Successfully inserted {len(records)} records into the collection.")
else:
    print("No records to insert.")

# Verify by retrieving and printing a few documents
sample_documents = collection.find().limit(5)
for doc in sample_documents:
    print(doc)
