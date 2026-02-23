from flask import Flask, jsonify, request
from flask_cors import CORS
from flasgger import Swagger
from database import db, init_db
import models

app = Flask(__name__)
CORS(app)
Swagger(app) # Initialize Swagger
init_db(app)

@app.route('/api/health', methods=['GET'])
def health_check():
    """
    Check if the API is running
    ---
    responses:
      200:
        description: API is healthy
    """
    return jsonify({"status": "healthy", "message": "CommEdge API is running"})

# Auth Routes
@app.route('/api/login', methods=['POST'])
def login():
    """
    Authenticate user
    ---
    parameters:
      - name: body
        in: body
        required: true
        schema:
          type: object
          properties:
            email:
              type: string
            password:
              type: string
            role:
              type: string
    responses:
      200:
        description: Login successful
      401:
        description: Invalid credentials
    """
    data = request.json
    email = data.get('email')
    password = data.get('password')
    # Simple mock check for now
    user = models.User.query.filter_by(email=email).first()
    if user:
        return jsonify({
            "status": "success",
            "user": {
                "id": user.id,
                "name": user.name,
                "role": user.role,
                "email": user.email
            }
        })
    return jsonify({"status": "error", "message": "Invalid credentials"}), 401

# Dashboard Data Routes
@app.route('/api/admin/stats', methods=['GET'])
def get_admin_stats():
    """
    Get Admin platform statistics
    ---
    responses:
      200:
        description: A list of statistics
    """
    # In a real app, these would be counts from the DB
    return jsonify([
        { "label": 'Total Mentors', "value": '48', "icon": 'Users', "color": 'bg-emerald-50 text-emerald-600' },
        { "label": 'Total Mentees', "value": '1,240', "icon": 'Users', "color": 'bg-sky-50 text-sky-600' },
        { "label": 'Course Progress', "value": '76%', "icon": 'TrendingUp', "color": 'bg-pastel-orange/50 text-orange-600' },
        { "label": 'Pending Assignments', "value": '12', "icon": 'Clock', "color": 'bg-yellow-50 text-yellow-600' },
    ])

@app.route('/api/admin/courses', methods=['GET', 'POST'])
def handle_courses():
    """
    Get or Create Coursework
    ---
    responses:
      200:
        description: List of coursework or creation success
    """
    if request.method == 'POST':
        data = request.json
        new_course = models.Coursework(
            title=data.get('title'),
            description=data.get('description'),
            level=data.get('level')
        )
        db.session.add(new_course)
        db.session.commit()
        return jsonify({"status": "success", "message": "Course created"})
    
    courses = models.Coursework.query.all()
    return jsonify([
        { 
            "title": c.title, 
            "level": c.level, 
            "students": 450, 
            "status": 'Active', 
            "progress": 85 
        } for c in courses
    ])

@app.route('/api/mentor/sessions', methods=['GET', 'POST'])
def handle_sessions():
    """
    Get or schedule mentoring sessions
    ---
    parameters:
      - name: body
        in: body
        required: false
        schema:
          type: object
          properties:
            mentor_id:
              type: integer
            mentee_id:
              type: integer
    responses:
      200:
        description: List of sessions or scheduling success
    """
    if request.method == 'POST':
        data = request.json
        new_session = models.Session(
            mentor_id=data.get('mentor_id'),
            mentee_id=data.get('mentee_id'),
            status='scheduled'
        )
        db.session.add(new_session)
        db.session.commit()
        return jsonify({"status": "success", "message": "Session scheduled"})

    sessions = models.Session.query.all()
    return jsonify([
        { "mentee": "John Doe", "date": s.date_time.strftime("%Y-%m-%d"), "status": s.status } for s in sessions
    ])

@app.route('/api/mentor/feedback', methods=['POST'])
def provide_feedback():
    """
    Submit session feedback
    ---
    parameters:
      - name: body
        in: body
        required: true
        schema:
          type: object
          properties:
            session_id:
              type: integer
            fluency:
              type: integer
            confidence:
              type: integer
            notes:
              type: string
    responses:
      200:
        description: Feedback submitted successfully
    """
    data = request.json
    new_feedback = models.Feedback(
        session_id=data.get('session_id'),
        fluency=data.get('fluency'),
        confidence=data.get('confidence'),
        notes=data.get('notes')
    )
    db.session.add(new_feedback)
    db.session.commit()
    return jsonify({"status": "success", "message": "Feedback submitted"})

@app.route('/api/mentee/tasks', methods=['GET'])
def get_mentee_tasks():
    """
    Get tasks for the logged-in mentee
    ---
    responses:
      200:
        description: A list of tasks
    """
    tasks = models.Task.query.all()
    if not tasks:
        # Mocking some tasks if none in DB
        return jsonify([
            { "title": "Grammar Quiz 1", "deadline": "2026-03-01", "status": "pending" },
            { "title": "Speech Recording", "deadline": "2026-03-05", "status": "completed" }
        ])
    return jsonify([
        { "title": t.title, "deadline": t.deadline.strftime("%Y-%m-%d"), "status": t.status } for t in tasks
    ])

# Initialization
if __name__ == '__main__':
    with app.app_context():
        db.create_all() # Create tables if they don't exist
    app.run(debug=True, port=5000)
