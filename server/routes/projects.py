from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.project import Project
from models.user import User

projects_bp = Blueprint("projects", __name__)

# Get all projects for logged in client
@projects_bp.route("/", methods=["GET"])
@jwt_required()
def get_client_projects():
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user:
        return jsonify({"message": "User not found"}), 404

    Project.create_table()

    # Admin gets all projects
    if user["is_admin"]:
        projects = Project.get_all()
        return jsonify({"projects": projects}), 200

    # Client gets only their projects
    projects = Project.get_by_client_id(current_user_id)
    return jsonify({"projects": projects}), 200


# Get project stats for dashboard overview
@projects_bp.route("/stats", methods=["GET"])
@jwt_required()
def get_project_stats():
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user:
        return jsonify({"message": "User not found"}), 404

    Project.create_table()
    projects = Project.get_by_client_id(current_user_id)

    total = len(projects)
    active = len([p for p in projects if p["status"] == "In Progress"])
    completed = len([p for p in projects if p["status"] == "Completed"])
    pending = len([p for p in projects if p["status"] == "Pending"])

    # Get latest update message
    latest = projects[0]["name"] if projects else "No projects yet"

    return jsonify({
        "total": total,
        "active": active,
        "completed": completed,
        "pending": pending,
        "latest": latest
    }), 200


# Admin — create a project for a client
@projects_bp.route("/", methods=["POST"])
@jwt_required()
def create_project():
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user or not user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    data = request.get_json()
    client_id = data.get("client_id")
    name = data.get("name")
    description = data.get("description", "")
    status = data.get("status", "Pending")
    progress = data.get("progress", 0)

    if not client_id or not name:
        return jsonify({"message": "client_id and name are required"}), 400

    Project.create_table()
    Project.create(client_id, name, description, status, progress)

    return jsonify({"message": "Project created successfully"}), 201


# Admin — update a project
@projects_bp.route("/<int:project_id>", methods=["PUT"])
@jwt_required()
def update_project(project_id):
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user or not user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    data = request.get_json()
    name = data.get("name")
    description = data.get("description", "")
    status = data.get("status", "Pending")
    progress = data.get("progress", 0)

    if not name:
        return jsonify({"message": "Project name is required"}), 400

    Project.update(project_id, name, description, status, progress)

    return jsonify({"message": "Project updated successfully"}), 200


# Admin — delete a project
@projects_bp.route("/<int:project_id>", methods=["DELETE"])
@jwt_required()
def delete_project(project_id):
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user or not user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    Project.delete(project_id)

    return jsonify({"message": "Project deleted successfully"}), 200