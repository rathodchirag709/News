import bcrypt
from flask_jwt_extended import create_access_token
from app.database import save_user, find_user_by_email

def hash_password(password):
    """Hash password using bcrypt"""
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

def verify_password(password, hashed):
    """Verify password"""
    return bcrypt.checkpw(password.encode('utf-8'), hashed)

def register_user(name, email, password, language="english"):
    """Register new user"""
    existing_user = find_user_by_email(email)
    if existing_user:
        return {"error": "User already exists"}, 400
    
    hashed_pw = hash_password(password)
    user_data = {
        "name": name,
        "email": email,
        "password": hashed_pw,
        "language": language,
        "topics": []
    }
    result = save_user(user_data)
    access_token = create_access_token(identity=str(result.inserted_id))
    return {
        "access_token": access_token,
        "user": {
            "name": user_data["name"],
            "email": user_data["email"],
            "language": user_data["language"]
        }
    }, 201

def login_user(email, password):
    """Login user and return JWT token"""
    user = find_user_by_email(email)
    if not user: 
        return {"error": "Invalid credentials"}, 401
    
    if not verify_password(password, user['password']):
        return {"error": "Invalid credentials"}, 401
    
    access_token = create_access_token(identity=str(user['_id']))
    return {
        "access_token": access_token,
        "user":  {
            "name": user['name'],
            "email": user['email'],
            "language": user['language']
        }
    }, 200