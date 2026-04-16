import os
import pymysql
from dotenv import load_dotenv

load_dotenv()

host = os.getenv('MYSQL_HOST', 'localhost')
port = int(os.getenv('MYSQL_PORT', '3306'))
user = os.getenv('MYSQL_USER')
password = os.getenv('MYSQL_PASSWORD')
db_name = os.getenv('MYSQL_DB')

try:
    connection = pymysql.connect(
        host=host,
        port=port,
        user=user,
        password=password,
        database=db_name
    )
    with connection.cursor() as cursor:
        cols = [
            ("users", "force_password_change", "TINYINT(1) DEFAULT 1"),
            ("users", "is_deleted", "TINYINT(1) DEFAULT 0"),
            ("employees", "force_password_change", "TINYINT(1) DEFAULT 1"),
            ("employees", "is_deleted", "TINYINT(1) DEFAULT 0")
        ]
        for table, col, col_type in cols:
            try:
                print(f"Adding {col} to {table} table...")
                cursor.execute(f"ALTER TABLE {table} ADD COLUMN {col} {col_type}")
            except Exception as e:
                print(f"{table}.{col}: {e}")
            
        print("Ensuring attendance table exists...")
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS attendance (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id VARCHAR(36) NOT NULL,
                date DATE NOT NULL,
                login_time DATETIME NULL,
                logout_time DATETIME NULL,
                work_hours FLOAT DEFAULT 0.0
            )
        """)
            
    connection.commit()
    print("Database sync complete!")
except Exception as e:
    print(f"Connection Error: {e}")
finally:
    if 'connection' in locals():
        connection.close()
