from extensions import mysql

class Project:
    @staticmethod
    def create_table():
        cur = mysql.connection.cursor()
        cur.execute("""
            CREATE TABLE IF NOT EXISTS projects (
                id INT AUTO_INCREMENT PRIMARY KEY,
                client_id INT NOT NULL,
                name VARCHAR(200) NOT NULL,
                description TEXT,
                status ENUM('Pending', 'In Progress', 'Completed') DEFAULT 'Pending',
                progress INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE
            )
        """)
        mysql.connection.commit()
        cur.close()

    @staticmethod
    def get_by_client_id(client_id):
        cur = mysql.connection.cursor()
        cur.execute("""
            SELECT * FROM projects WHERE client_id = %s
            ORDER BY created_at DESC
        """, (client_id,))
        projects = cur.fetchall()
        cur.close()
        # Convert datetime to string
        for p in projects:
            if p.get("created_at"):
                p["created_at"] = p["created_at"].strftime("%Y-%m-%d %H:%M:%S")
            if p.get("updated_at"):
                p["updated_at"] = p["updated_at"].strftime("%Y-%m-%d %H:%M:%S")
        return projects

    @staticmethod
    def get_all():
        cur = mysql.connection.cursor()
        cur.execute("""
            SELECT p.*, u.full_name as client_name, u.email as client_email
            FROM projects p
            JOIN users u ON p.client_id = u.id
            ORDER BY p.created_at DESC
        """)
        projects = cur.fetchall()
        cur.close()
        for p in projects:
            if p.get("created_at"):
                p["created_at"] = p["created_at"].strftime("%Y-%m-%d %H:%M:%S")
            if p.get("updated_at"):
                p["updated_at"] = p["updated_at"].strftime("%Y-%m-%d %H:%M:%S")
        return projects

    @staticmethod
    def create(client_id, name, description, status="Pending", progress=0):
        cur = mysql.connection.cursor()
        Project.create_table()
        cur.execute("""
            INSERT INTO projects (client_id, name, description, status, progress)
            VALUES (%s, %s, %s, %s, %s)
        """, (client_id, name, description, status, progress))
        mysql.connection.commit()
        cur.close()

    @staticmethod
    def update(project_id, name, description, status, progress):
        cur = mysql.connection.cursor()
        cur.execute("""
            UPDATE projects SET name=%s, description=%s, status=%s, progress=%s
            WHERE id=%s
        """, (name, description, status, progress, project_id))
        mysql.connection.commit()
        cur.close()

    @staticmethod
    def delete(project_id):
        cur = mysql.connection.cursor()
        cur.execute("DELETE FROM projects WHERE id = %s", (project_id,))
        mysql.connection.commit()
        cur.close()