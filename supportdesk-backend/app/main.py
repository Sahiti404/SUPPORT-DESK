
# from fastapi import FastAPI

# # Create a FastAPI application
# app = FastAPI(title="SupportDesk API")


# # First API endpoint
# @app.get("/")
# def home():
#     return {
#         "message": "Welcome to SupportDesk API"
#     }


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers.ticket_router import router as ticket_router


app = FastAPI(title="SupportDesk API")


# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Welcome endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to SupportDesk API"
    }


# Register ticket endpoints
app.include_router(ticket_router)
