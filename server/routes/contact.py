from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from flask_mail import Message
from extensions import mysql, mail
from models.user import User
import os

contact_bp = Blueprint("contact", __name__)

def send_client_confirmation(client_name, client_email, service):
    try:
        msg = Message(
            subject="We've Received Your Inquiry — Guru IT Services",
            recipients=[client_email],
        )
        msg.html = f"""
        <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0B0F1A; color: #ffffff; border-radius: 16px; overflow: hidden;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #6C63FF, #00D4FF); padding: 30px; text-align: center;">
                <h1 style="margin: 0; font-size: 24px; font-weight: 800; color: white;">GURU I Services</h1>
                <p style="margin: 5px 0 0; font-size: 14px; color: rgba(255,255,255,0.8);">Premium IT Solutions</p>
            </div>

            <!-- Body -->
            <div style="padding: 35px 30px;">
                <h2 style="color: #ffffff; font-size: 20px; margin-bottom: 10px;">Hi {client_name},</h2>
                <p style="color: rgba(255,255,255,0.7); font-size: 15px; line-height: 1.6;">
                    Thank you for contacting <strong style="color: #6C63FF;">Guru IT Services</strong>.
                </p>
                <p style="color: rgba(255,255,255,0.7); font-size: 15px; line-height: 1.6;">
                    We have received your request regarding <strong style="color: #00D4FF;">"{service}"</strong>.
                    Our team will review your requirements and get back to you within <strong style="color: #00C48C;">24 hours</strong>.
                </p>

                <!-- Info Box -->
                <div style="background: rgba(108,99,255,0.1); border: 1px solid rgba(108,99,255,0.3); border-radius: 12px; padding: 20px; margin: 25px 0;">
                    <p style="margin: 0; color: rgba(255,255,255,0.6); font-size: 14px;">
                        📌 If it's urgent, feel free to reply to this email directly and we'll prioritize your request.
                    </p>
                </div>

                <p style="color: rgba(255,255,255,0.5); font-size: 14px; line-height: 1.6;">
                    Best Regards,<br/>
                    <strong style="color: #ffffff;">Guru IT Services Team</strong>
                </p>
            </div>

            <!-- Footer -->
            <div style="background: rgba(255,255,255,0.03); border-top: 1px solid rgba(255,255,255,0.08); padding: 20px 30px; text-align: center;">
                <p style="margin: 0; color: rgba(255,255,255,0.3); font-size: 12px;">
                    © 2026 Guru IT Services. All rights reserved.
                </p>
            </div>
        </div>
        """
        mail.send(msg)
    except Exception as e:
        print(f"Failed to send client email: {e}")


def send_bde_notification(client_name, client_email, phone, service, message):
    try:
        bde_email = os.getenv("BDE_EMAIL")
        msg = Message(
            subject=f"🔔 New Lead: {client_name} — {service}",
            recipients=[bde_email],
        )
        msg.html = f"""
        <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0B0F1A; color: #ffffff; border-radius: 16px; overflow: hidden;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #6C63FF, #00D4FF); padding: 30px; text-align: center;">
                <h1 style="margin: 0; font-size: 24px; font-weight: 800; color: white;">🔔 New Client Inquiry</h1>
                <p style="margin: 5px 0 0; font-size: 14px; color: rgba(255,255,255,0.8);">Guru IT Services — BDE Notification</p>
            </div>

            <!-- Body -->
            <div style="padding: 35px 30px;">
                <p style="color: rgba(255,255,255,0.7); font-size: 15px; line-height: 1.6;">
                    Hello Team,<br/>You've received a new client inquiry. Here are the details:
                </p>

                <!-- Client Details -->
                <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 20px; margin: 20px 0;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px 0; color: rgba(255,255,255,0.5); font-size: 14px; width: 40%;">👤 Client Name</td>
                            <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 600;">{client_name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: rgba(255,255,255,0.5); font-size: 14px;">📧 Email</td>
                            <td style="padding: 8px 0; color: #00D4FF; font-size: 14px; font-weight: 600;">{client_email}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: rgba(255,255,255,0.5); font-size: 14px;">📱 Phone</td>
                            <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 600;">{phone if phone else "Not provided"}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: rgba(255,255,255,0.5); font-size: 14px;">💼 Service</td>
                            <td style="padding: 8px 0; color: #6C63FF; font-size: 14px; font-weight: 600;">{service}</td>
                        </tr>
                    </table>
                </div>

                <!-- Message -->
                <div style="background: rgba(108,99,255,0.08); border: 1px solid rgba(108,99,255,0.2); border-radius: 12px; padding: 20px; margin: 20px 0;">
                    <p style="margin: 0 0 10px; color: rgba(255,255,255,0.5); font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">📝 Message</p>
                    <p style="margin: 0; color: rgba(255,255,255,0.8); font-size: 15px; line-height: 1.6; font-style: italic;">"{message}"</p>
                </div>

                <!-- Action Required -->
                <div style="background: rgba(0,196,140,0.08); border: 1px solid rgba(0,196,140,0.2); border-radius: 12px; padding: 20px; margin: 20px 0;">
                    <p style="margin: 0; color: #00C48C; font-size: 14px; font-weight: 600;">
                        📌 Action Required: Please respond to the client within 24 hours.
                    </p>
                </div>

                <p style="color: rgba(255,255,255,0.5); font-size: 14px;">
                    Best Regards,<br/>
                    <strong style="color: #ffffff;">Guru IT Services System</strong>
                </p>
            </div>

            <!-- Footer -->
            <div style="background: rgba(255,255,255,0.03); border-top: 1px solid rgba(255,255,255,0.08); padding: 20px 30px; text-align: center;">
                <p style="margin: 0; color: rgba(255,255,255,0.3); font-size: 12px;">
                    © 2026 Guru IT Services. All rights reserved.
                </p>
            </div>
        </div>
        """
        mail.send(msg)
    except Exception as e:
        print(f"Failed to send BDE email: {e}")


@contact_bp.route("/", methods=["POST"])
def submit_contact():
    data = request.get_json()

    full_name = data.get("full_name")
    email = data.get("email")
    phone = data.get("phone", "")
    service = data.get("service", "General Inquiry")
    message = data.get("message")

    # Validate fields
    if not full_name or not email or not message:
        return jsonify({"message": "All fields are required"}), 400

    # Save to database
    cur = mysql.connection.cursor()
    cur.execute("""
        CREATE TABLE IF NOT EXISTS contacts (
            id INT AUTO_INCREMENT PRIMARY KEY,
            full_name VARCHAR(100) NOT NULL,
            email VARCHAR(100) NOT NULL,
            phone VARCHAR(20),
            service VARCHAR(100),
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    cur.execute("""
        INSERT INTO contacts (full_name, email, phone, service, message)
        VALUES (%s, %s, %s, %s, %s)
    """, (full_name, email, phone, service, message))
    mysql.connection.commit()
    cur.close()

    # Send emails
    send_client_confirmation(full_name, email, service)
    send_bde_notification(full_name, email, phone, service, message)

    return jsonify({"message": "Message sent successfully"}), 201


# Get all contacts — admin only
@contact_bp.route("/", methods=["GET"])
@jwt_required()
def get_contacts():
    current_user_id = get_jwt_identity()

    cur_user = User.get_by_id(current_user_id)
    if not cur_user or not cur_user["is_admin"]:
        return jsonify({"message": "Unauthorized — admin access only"}), 403

    cur = mysql.connection.cursor()
    cur.execute("SELECT * FROM contacts ORDER BY created_at DESC")
    contacts = cur.fetchall()
    cur.close()

    for contact in contacts:
        if contact.get("created_at"):
            contact["created_at"] = contact["created_at"].strftime("%Y-%m-%d %H:%M:%S")

    return jsonify({"contacts": contacts}), 200