from extensions import mysql

class Meeting:
    @staticmethod
    def create_table():
        cur = mysql.connection.cursor()
        cur.execute("""
            CREATE TABLE IF NOT EXISTS meetings (
                id INT AUTO_INCREMENT PRIMARY KEY,
                client_id INT NOT NULL,
                title VARCHAR(200) NOT NULL,
                meeting_date DATETIME NOT NULL,
                meet_link VARCHAR(500) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE
            )
        """)
        mysql.connection.commit()
        cur.close()

    @staticmethod
    def get_by_client_id(client_id):
        cur = mysql.connection.cursor()
        cur.execute("""
            SELECT * FROM meetings
            WHERE client_id = %s
            ORDER BY meeting_date DESC
        """, (client_id,))
        meetings = cur.fetchall()
        cur.close()
        for m in meetings:
            if m.get("meeting_date"):
                m["meeting_date"] = m["meeting_date"].strftime("%Y-%m-%d %H:%M:%S")
            if m.get("created_at"):
                m["created_at"] = m["created_at"].strftime("%Y-%m-%d %H:%M:%S")
        return meetings

    @staticmethod
    def get_all():
        cur = mysql.connection.cursor()
        cur.execute("""
            SELECT m.*, u.full_name as client_name, u.email as client_email
            FROM meetings m
            JOIN users u ON m.client_id = u.id
            ORDER BY m.meeting_date DESC
        """)
        meetings = cur.fetchall()
        cur.close()
        for m in meetings:
            if m.get("meeting_date"):
                m["meeting_date"] = m["meeting_date"].strftime("%Y-%m-%d %H:%M:%S")
            if m.get("created_at"):
                m["created_at"] = m["created_at"].strftime("%Y-%m-%d %H:%M:%S")
        return meetings

    @staticmethod
    def create(client_id, title, meeting_date, meet_link):
        cur = mysql.connection.cursor()
        Meeting.create_table()
        cur.execute("""
            INSERT INTO meetings (client_id, title, meeting_date, meet_link)
            VALUES (%s, %s, %s, %s)
        """, (client_id, title, meeting_date, meet_link))
        mysql.connection.commit()
        cur.close()

    @staticmethod
    def delete(meeting_id):
        cur = mysql.connection.cursor()
        cur.execute("DELETE FROM meetings WHERE id = %s", (meeting_id,))
        mysql.connection.commit()
        cur.close()