from app import app
from database import db
from models import User, Coursework, MentorMentee, Session, Feedback
from werkzeug.security import generate_password_hash
from datetime import datetime

def seed_data():
    with app.app_context():
        # Create tables
        db.create_all()

        # Check if users already exist
        if User.query.first():
            print("Database already seeded.")
            return

        # Create Admin
        admin = User(name="Admin User", email="admin@commedge.com", role="admin")
        
        # Create Mentors
        mentor1 = User(name="Dr. Sarah Wilson", email="sarah@commedge.com", role="mentor")
        mentor2 = User(name="Prof. James Bond", email="james@commedge.com", role="mentor")
        mentor3 = User(name="Emma Watson", email="emma@commedge.com", role="mentor")

        # Create Mentees
        mentee1 = User(name="John Doe", email="john@student.com", role="mentee")
        mentee2 = User(name="Jane Smith", email="jane@student.com", role="mentee")

        users = [admin, mentor1, mentor2, mentor3, mentee1, mentee2]
        for u in users:
            u.password_hash = generate_password_hash("demo123", method="pbkdf2:sha256")
        db.session.add_all(users)
        db.session.commit()

        # Create Coursework
        c1 = Coursework(title="Foundations of English", level="Beginner", description="Basic grammar and vocabulary.")
        c2 = Coursework(title="Business Communication", level="Intermediate", description="Professional emails and calls.")
        c3 = Coursework(title="Placement Ready: Mock Interviews", level="Advanced", description="Interview preparation.")
        
        db.session.add_all([c1, c2, c3])
        db.session.commit()

        # Map Mentors-Mentees
        m1 = MentorMentee(mentor_id=mentor1.id, mentee_id=mentee1.id)
        m2 = MentorMentee(mentor_id=mentor1.id, mentee_id=mentee2.id)
        
        db.session.add_all([m1, m2])
        db.session.commit()

        # Sample sessions with feedback (fluency and confidence scored 1-10)
        s1 = Session(mentor_id=mentor1.id, mentee_id=mentee1.id, status='completed')
        s2 = Session(mentor_id=mentor1.id, mentee_id=mentee2.id, status='completed')
        db.session.add_all([s1, s2])
        db.session.commit()
        db.session.add_all([
            Feedback(session_id=s1.id, fluency=7, confidence=6, notes="Clear answers, needs more eye contact."),
            Feedback(session_id=s2.id, fluency=8, confidence=8, notes="Confident and well structured."),
        ])
        db.session.commit()

        print("Database seeded successfully!")

if __name__ == '__main__':
    seed_data()
