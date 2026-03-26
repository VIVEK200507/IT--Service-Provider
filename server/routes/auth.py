from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from models.user import User

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"message": "Email and password are required"}), 400

    User.create_table()

    user = User.get_by_email(email)
    if not user:
        return jsonify({"message": "Invalid email or password"}), 401

    if not User.verify_password(password, user["password"]):
        return jsonify({"message": "Invalid email or password"}), 401

    access_token = create_access_token(identity=str(user["id"]))

    return jsonify({
        "message": "Login successful",
        "token": access_token,
        "user": {
            "id": user["id"],
            "full_name": user["full_name"],
            "email": user["email"],
            "is_admin": user["is_admin"]
        }
    }), 200


# Protected — only admin can create accounts
@auth_bp.route("/register", methods=["POST"])
@jwt_required()
def register():
    current_user_id = get_jwt_identity()

    # Check if requester is admin
    cur_user = User.get_by_id(current_user_id)
    if not cur_user or not cur_user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    data = request.get_json()
    full_name = data.get("full_name")
    email = data.get("email")
    password = data.get("password")

    if not full_name or not email or not password:
        return jsonify({"message": "All fields are required"}), 400

    existing_user = User.get_by_email(email)
    if existing_user:
        return jsonify({"message": "Email already registered"}), 409

    User.create_user(full_name, email, password, is_admin=False)

    return jsonify({"message": "Client account created successfully"}), 201


# Get all clients — admin only
@auth_bp.route("/clients", methods=["GET"])
@jwt_required()
def get_clients():
    current_user_id = get_jwt_identity()

    cur_user = User.get_by_id(current_user_id)
    if not cur_user or not cur_user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    clients = User.get_all_clients()
    return jsonify({"clients": clients}), 200   