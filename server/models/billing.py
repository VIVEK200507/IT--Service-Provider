from extensions import mysql

class Billing:
    @staticmethod
    def create_table():
        cur = mysql.connection.cursor()
        cur.execute("""
            CREATE TABLE IF NOT EXISTS billing (
                id INT AUTO_INCREMENT PRIMARY KEY,
                client_id INT NOT NULL,
                project_id INT,
                amount DECIMAL(10, 2) NOT NULL,
                status ENUM('Paid', 'Unpaid') DEFAULT 'Unpaid',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                paid_at TIMESTAMP NULL,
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
            SELECT b.*, p.name as project_name
            FROM billing b
            LEFT JOIN projects p ON b.project_id = p.id
            WHERE b.client_id = %s
            ORDER BY b.created_at DESC
        """, (client_id,))
        bills = cur.fetchall()
        cur.close()
        for b in bills:
            if b.get("created_at"):
                b["created_at"] = b["created_at"].strftime("%Y-%m-%d %H:%M:%S")
            if b.get("paid_at"):
                b["paid_at"] = b["paid_at"].strftime("%Y-%m-%d %H:%M:%S")
            if b.get("amount"):
                b["amount"] = float(b["amount"])
        return bills

    @staticmethod
    def get_all():
        cur = mysql.connection.cursor()
        cur.execute("""
            SELECT b.*, p.name as project_name, u.full_name as client_name
            FROM billing b
            LEFT JOIN projects p ON b.project_id = p.id
            JOIN users u ON b.client_id = u.id
            ORDER BY b.created_at DESC
        """)
        bills = cur.fetchall()
        cur.close()
        for b in bills:
            if b.get("created_at"):
                b["created_at"] = b["created_at"].strftime("%Y-%m-%d %H:%M:%S")
            if b.get("paid_at"):
                b["paid_at"] = b["paid_at"].strftime("%Y-%m-%d %H:%M:%S")
            if b.get("amount"):
                b["amount"] = float(b["amount"])
        return bills

    @staticmethod
    def create(client_id, amount, project_id=None):
        cur = mysql.connection.cursor()
        Billing.create_table()
        cur.execute("""
            INSERT INTO billing (client_id, project_id, amount)
            VALUES (%s, %s, %s)
        """, (client_id, project_id, amount))
        mysql.connection.commit()
        cur.close()

    @staticmethod
    def mark_as_paid(billing_id):
        cur = mysql.connection.cursor()
        cur.execute("""
            UPDATE billing
            SET status = 'Paid', paid_at = CURRENT_TIMESTAMP
            WHERE id = %s
        """, (billing_id,))
        mysql.connection.commit()
        cur.close()

    @staticmethod
    def delete(billing_id):
        cur = mysql.connection.cursor()
        cur.execute("DELETE FROM billing WHERE id = %s", (billing_id,))
        mysql.connection.commit()
        cur.close()