from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.update import Update
from models.user import User

updates_bp = Blueprint("updates", __name__)

# Get all updates for logged in client
@updates_bp.route("/", methods=["GET"])
@jwt_required()
def get_updates():
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user:
        return jsonify({"message": "User not found"}), 404

    Update.create_table()

    # Admin gets all updates
    if user["is_admin"]:
        updates = Update.get_all()
        return jsonify({"updates": updates}), 200

    # Client gets only their updates
    updates = Update.get_by_client_id(current_user_id)
    return jsonify({"updates": updates}), 200


# Admin — create an update for a client
@updates_bp.route("/", methods=["POST"])
@jwt_required()
def create_update():
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user or not user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    data = request.get_json()
    client_id = data.get("client_id")
    message = data.get("message")
    project_id = data.get("project_id", None)

    if not client_id or not message:
        return jsonify({"message": "client_id and message are required"}), 400

    Update.create_table()
    Update.create(client_id, message, project_id)

    return jsonify({"message": "Update created successfully"}), 201


# Admin — delete an update
@updates_bp.route("/<int:update_id>", methods=["DELETE"])
@jwt_required()
def delete_update(update_id):
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user or not user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    Update.delete(update_id)

    return jsonify({"message": "Update deleted successfully"}), 200