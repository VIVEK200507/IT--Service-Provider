from flask import Flask
from flask_cors import CORS
from config import Config
from extensions import mysql, jwt, mail

from routes.auth import auth_bp
from routes.contact import contact_bp
from routes.projects import projects_bp
from routes.updates import updates_bp
from routes.billing import billing_bp
from routes.meetings import meetings_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Enable CORS
    CORS(app)

    # Initialize extensions
    mysql.init_app(app)
    jwt.init_app(app)
    mail.init_app(app)

    # Register blueprints
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(contact_bp, url_prefix="/api/contact")
    app.register_blueprint(projects_bp, url_prefix="/api/projects")
    app.register_blueprint(updates_bp, url_prefix="/api/updates")
    app.register_blueprint(billing_bp, url_prefix="/api/billing")
    app.register_blueprint(meetings_bp, url_prefix="/api/meetings")

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)