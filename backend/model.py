import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
import joblib
import os

def train_model():
    # Try both possible paths for the CSV
    csv_path = 'data/student-mat.csv/Student_Performance.csv'
    if not os.path.exists(csv_path):
        csv_path = 'data/student_mat.csv/Student_Performance.csv'
    
    df = pd.read_csv(csv_path)
    
    # Features: study_hours, attendance_percentage, math_score, science_score
    X = df[['study_hours', 'attendance_percentage', 'math_score', 'science_score']]
    y = df['overall_score']  # Overall score (numeric)
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    score = model.score(X_test, y_test)
    print(f"Model Score: {score:.2f}")
    joblib.dump(model, 'model.pkl')
    print(f"Model saved successfully!")
    return model

if __name__ == '__main__':
    train_model()