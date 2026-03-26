from extensions import mysql

class Update:
    @staticmethod
    def create_table():
        cur = mysql.connection.cursor()
        cur.execute("""
            CREATE TABLE IF NOT EXISTS updates (
                id INT AUTO_INCREMENT PRIMARY KEY,
                client_id INT NOT NULL,
                project_id INT,
                message TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL
            )
        """)
        mysql.connection.commit()
        cur.close()

    @staticmethod
    def get_by_client_id(client_id):
        cur = mysql.connection.cursor()
        cur.execute("""
            SELECT u.*, p.name as project_name
            FROM updates u
            LEFT JOIN projects p ON u.project_id = p.id
            WHERE u.client_id = %s
            ORDER BY u.created_at DESC
        """, (client_id,))
        updates = cur.fetchall()
        cur.close()
        for u in updates:
            if u.get("created_at"):
                u["created_at"] = u["created_at"].strftime("%Y-%m-%d %H:%M:%S")
        return updates

    @staticmethod
    def get_all():
        cur = mysql.connection.cursor()
        cur.execute("""
            SELECT u.*, p.name as project_name, us.full_name as client_name
            FROM updates u
            LEFT JOIN projects p ON u.project_id = p.id
            JOIN users us ON u.client_id = us.id
            ORDER BY u.created_at DESC
        """)
        updates = cur.fetchall()
        cur.close()
        for u in updates:
            if u.get("created_at"):
                u["created_at"] = u["created_at"].strftime("%Y-%m-%d %H:%M:%S")
        return updates

    @staticmethod
    def create(client_id, message, project_id=None):
        cur = mysql.connection.cursor()
        Update.create_table()
        cur.execute("""
            INSERT INTO updates (client_id, project_id, message)
            VALUES (%s, %s, %s)
        """, (client_id, project_id, message))
        mysql.connection.commit()
        cur.close()

    @staticmethod
    def delete(update_id):
        cur = mysql.connection.cursor()
        cur.execute("DELETE FROM updates WHERE id = %s", (update_id,))
        mysql.connection.commit()
        cur.close()