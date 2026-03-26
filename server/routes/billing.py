from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.billing import Billing
from models.user import User

billing_bp = Blueprint("billing", __name__)

# Get all billing for logged in client
@billing_bp.route("/", methods=["GET"])
@jwt_required()
def get_billing():
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user:
        return jsonify({"message": "User not found"}), 404

    Billing.create_table()

    # Admin gets all billing
    if user["is_admin"]:
        bills = Billing.get_all()
        return jsonify({"billing": bills}), 200

    # Client gets only their billing
    bills = Billing.get_by_client_id(current_user_id)
    return jsonify({"billing": bills}), 200


# Admin — create a billing record for a client
@billing_bp.route("/", methods=["POST"])
@jwt_required()
def create_billing():
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user or not user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    data = request.get_json()
    client_id = data.get("client_id")
    amount = data.get("amount")
    project_id = data.get("project_id", None)

    if not client_id or not amount:
        return jsonify({"message": "client_id and amount are required"}), 400

    Billing.create_table()
    Billing.create(client_id, amount, project_id)

    return jsonify({"message": "Billing record created successfully"}), 201


# Client — simulate payment
@billing_bp.route("/pay/<int:billing_id>", methods=["POST"])
@jwt_required()
def pay_billing(billing_id):
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user:
        return jsonify({"message": "User not found"}), 404

    Billing.mark_as_paid(billing_id)

    return jsonify({"message": "Payment successful"}), 200


# Admin — delete a billing record
@billing_bp.route("/<int:billing_id>", methods=["DELETE"])
@jwt_required()
def delete_billing(billing_id):
    current_user_id = get_jwt_identity()

    user = User.get_by_id(current_user_id)
    if not user or not user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    Billing.delete(billing_id)

    return jsonify({"message": "Billing record deleted successfully"}), 200