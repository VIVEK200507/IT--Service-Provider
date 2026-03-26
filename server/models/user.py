from extensions import mysql
import bcrypt

class User:
    @staticmethod
    def create_table():
        cur = mysql.connection.cursor()
        cur.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                full_name VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                is_admin BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        mysql.connection.commit()
        cur.close()

    @staticmethod
    def create_user(full_name, email, password, is_admin=False):
        hashed = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt())
        cur = mysql.connection.cursor()
        cur.execute("""
            INSERT INTO users (full_name, email, password, is_admin)
            VALUES (%s, %s, %s, %s)
        """, (full_name, email, hashed.decode("utf-8"), is_admin))
        mysql.connection.commit()
        cur.close()

    @staticmethod
    def get_by_email(email):
        cur = mysql.connection.cursor()
        cur.execute("SELECT * FROM users WHERE email = %s", (email,))
        user = cur.fetchone()
        cur.close()
        return user

    @staticmethod
    def get_all_clients():
        cur = mysql.connection.cursor()
        cur.execute("SELECT id, full_name, email, created_at FROM users WHERE is_admin = FALSE")
        users = cur.fetchall()
        cur.close()
        return users

    @staticmethod
    def verify_password(plain_password, hashed_password):
        return bcrypt.checkpw(
            plain_password.encode("utf-8"),
            hashed_password.encode("utf-8")
        )
    
    @staticmethod
    def get_by_id(user_id):
        cur = mysql.connection.cursor()
        cur.execute("SELECT * FROM users WHERE id = %s", (user_id,))
        user = cur.fetchone()
        cur.close()
        return user