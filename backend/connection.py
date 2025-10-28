from pymongo import MongoClient

db_url = "mongodb+srv://gunduboinadileep:Dileep9123@dileepyadav.wqcm2jx.mongodb.net/?appName=dileepyadav&retryWrites=true&w=majority"

client = MongoClient(db_url)

# Get reference to 'bank' database
db = client.python

# Get a reference to the 'accounts' collection
users_collection = db.users

def register_user(user_data):
    result = users_collection.insert_one(user_data)
    return result.inserted_id




