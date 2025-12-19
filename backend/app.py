from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os

app = Flask(__name__)
CORS(app)

# Load model with error handling
try:
    model = joblib.load('model.pkl')
except FileNotFoundError:
    print("Warning: model.pkl not found. Please run model.py to train the model first.")
    model = None

@app.route('/', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'message': 'Student Performance Predictor API'})

@app.route('/predict', methods=['POST'])
def predict():
    if model is None:
        return jsonify({'error': 'Model not loaded. Please train the model first.'}), 500
    
    try:
        data = request.json
        features = np.array([[
            data.get('studyHours', data.get('study_hours', 0)),
            data.get('attendancePercentage', data.get('attendance_percentage', 0)),
            data.get('mathScore', data.get('math_score', 0)),
            data.get('scienceScore', data.get('science_score', 0))
        ]])
        prediction = model.predict(features)[0]
        
        suggestions = []
        if prediction < 40:
            suggestions = ["Increase study hours", "Improve attendance", "Seek tutoring"]
        elif prediction < 60:
            suggestions = ["Join study groups", "Practice more exercises"]
        elif prediction < 80:
            suggestions = ["Continue current study habits", "Try advanced topics"]
        else:
            suggestions = ["Excellent performance! Keep it up!", "Consider peer tutoring"]
        
        return jsonify({
            'predictedScore': round(prediction, 2),
            'suggestions': suggestions
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)