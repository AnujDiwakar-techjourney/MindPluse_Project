from pymongo import MongoClient

uri = "mongodb+srv://anujdiwakar7084_db_user:MindPulse123@mindpulse.xitdaa4.mongodb.net/?retryWrites=true&w=majority"

client = MongoClient(uri)

try:
    client.admin.command("ping")
    print("MongoDB Connected Successfully!")
except Exception as e:
    print("MongoDB Error:")
    print(e)