from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.meeting import Meeting
from models.user import User

meetings_bp = Blueprint("meetings", __name__)

# Get all meetings for logged in client
@meetings_bp.route("/", methods=["GET"])
@jwt_required()
def get_meetings():
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user:
        return jsonify({"message": "User not found"}), 404

    Meeting.create_table()

    # Admin gets all meetings
    if user["is_admin"]:
        meetings = Meeting.get_all()
        return jsonify({"meetings": meetings}), 200

    # Client gets only their meetings
    meetings = Meeting.get_by_client_id(current_user_id)
    return jsonify({"meetings": meetings}), 200


# Admin — create a meeting for a client
@meetings_bp.route("/", methods=["POST"])
@jwt_required()
def create_meeting():
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user or not user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    data = request.get_json()
    client_id = data.get("client_id")
    title = data.get("title")
    meeting_date = data.get("meeting_date")
    meet_link = data.get("meet_link")

    if not client_id or not title or not meeting_date or not meet_link:
        return jsonify({"message": "client_id, title, meeting_date and meet_link are required"}), 400

    Meeting.create_table()
    Meeting.create(client_id, title, meeting_date, meet_link)

    return jsonify({"message": "Meeting scheduled successfully"}), 201


# Admin — delete a meeting
@meetings_bp.route("/<int:meeting_id>", methods=["DELETE"])
@jwt_required()
def delete_meeting(meeting_id):
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user or not user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    Meeting.delete(meeting_id)

    return jsonify({"message": "Meeting deleted successfully"}), 200