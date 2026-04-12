from pymongo import MongoClient

from app.core.config import settings


client = MongoClient(settings.mongodb_uri)
db = client[settings.database_name]

users_collection = db["users"]
students_collection = db["students"]
