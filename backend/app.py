from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

# Database configuration
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'instance', 'snippets.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)


# Snippet Model
class Snippet(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), unique=True, nullable=False)
    description = db.Column(db.Text, nullable=True)
    code = db.Column(db.Text, nullable=False)
    language = db.Column(db.String(50), nullable=False)
    tags = db.Column(db.String(500), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'code': self.code,
            'language': self.language,
            'tags': self.tags,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }


# Create database tables
with app.app_context():
    db.create_all()


# API Endpoints

@app.route('/api/snippets', methods=['GET'])
def get_snippets():
    """Get all snippets with optional search parameter"""
    search_query = request.args.get('search', '')
    
    if search_query:
        # Case-insensitive search on title and description
        snippets = Snippet.query.filter(
            db.or_(
                Snippet.title.ilike(f'%{search_query}%'),
                Snippet.description.ilike(f'%{search_query}%')
            )
        ).all()
    else:
        snippets = Snippet.query.all()
    
    return jsonify([snippet.to_dict() for snippet in snippets]), 200


@app.route('/api/snippets/<int:snippet_id>', methods=['GET'])
def get_snippet(snippet_id):
    """Get a single snippet by ID"""
    snippet = Snippet.query.get(snippet_id)
    
    if snippet is None:
        return jsonify({'error': 'Snippet not found'}), 404
    
    return jsonify(snippet.to_dict()), 200


@app.route('/api/snippets', methods=['POST'])
def create_snippet():
    """Create a new snippet"""
    data = request.get_json()
    
    # Validate required fields
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    required_fields = ['title', 'code', 'language']
    missing_fields = [field for field in required_fields if field not in data or not data[field]]
    
    if missing_fields:
        return jsonify({'error': f'Missing required fields: {", ".join(missing_fields)}'}), 400
    
    # Check if title already exists
    if Snippet.query.filter_by(title=data['title']).first():
        return jsonify({'error': 'A snippet with this title already exists'}), 400
    
    # Create new snippet
    snippet = Snippet(
        title=data['title'],
        description=data.get('description'),
        code=data['code'],
        language=data['language'],
        tags=data.get('tags')
    )
    
    db.session.add(snippet)
    db.session.commit()
    
    return jsonify(snippet.to_dict()), 201


@app.route('/api/snippets/<int:snippet_id>', methods=['PUT'])
def update_snippet(snippet_id):
    """Update an existing snippet"""
    snippet = Snippet.query.get(snippet_id)
    
    if snippet is None:
        return jsonify({'error': 'Snippet not found'}), 404
    
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    # Update fields if provided
    if 'title' in data:
        # Check if new title already exists (and it's not this snippet)
        existing = Snippet.query.filter_by(title=data['title']).first()
        if existing and existing.id != snippet_id:
            return jsonify({'error': 'A snippet with this title already exists'}), 400
        snippet.title = data['title']
    
    if 'description' in data:
        snippet.description = data['description']
    
    if 'code' in data:
        snippet.code = data['code']
    
    if 'language' in data:
        snippet.language = data['language']
    
    if 'tags' in data:
        snippet.tags = data['tags']
    
    snippet.updated_at = datetime.utcnow()
    db.session.commit()
    
    return jsonify(snippet.to_dict()), 200


@app.route('/api/snippets/<int:snippet_id>', methods=['DELETE'])
def delete_snippet(snippet_id):
    """Delete a snippet by ID"""
    snippet = Snippet.query.get(snippet_id)
    
    if snippet is None:
        return jsonify({'error': 'Snippet not found'}), 404
    
    db.session.delete(snippet)
    db.session.commit()
    
    return jsonify({'message': 'Snippet deleted successfully'}), 200


# Error handlers
@app.errorhandler(400)
def bad_request(error):
    return jsonify({'error': 'Bad request'}), 400


@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Not found'}), 404


@app.errorhandler(500)
def internal_error(error):
    db.session.rollback()
    return jsonify({'error': 'Internal server error'}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)
