"""
BridgeMaker SQL Database Initialization & CLI Inspector
Run this script to initialize, inspect, or reset the SQLite database.
Usage:
    python backend/init_db.py          # Initialize & print summary
    python backend/init_db.py --reset  # Drop and recreate fresh database
"""

import os
import sys

# Ensure backend directory is on Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from database import init_database, get_db, DB_PATH

def inspect_db():
    print("=" * 60)
    print(" BRIDGE MAKER SQL DATABASE STATUS")
    print(f" Database file: {DB_PATH}")
    print("=" * 60)
    
    tables = [
        "students", "student_skills", "student_projects",
        "internships", "jobs", "roles", "applications",
        "meetings", "community_posts", "community_groups",
        "courses", "notifications", "conversations",
        "chat_messages", "user_settings", "resume"
    ]
    
    with get_db() as conn:
        cursor = conn.cursor()
        total_rows = 0
        for tbl in tables:
            try:
                cursor.execute(f"SELECT COUNT(*) FROM {tbl};")
                count = cursor.fetchone()[0]
                total_rows += count
                print(f"  [Table] {tbl.ljust(20)} : {count} rows")
            except Exception as e:
                print(f"  [Table] {tbl.ljust(20)} : ERROR ({e})")
                
    print("=" * 60)
    print(f" Total records across all tables: {total_rows}")
    print(" Database ready and connected.")
    print("=" * 60)

if __name__ == "__main__":
    if "--reset" in sys.argv:
        if os.path.exists(DB_PATH):
            os.remove(DB_PATH)
            print(f"Removed existing database at {DB_PATH}")
    
    init_database()
    inspect_db()
