# Student Performance Predictor

A web application that predicts student academic performance using machine learning.

## Project Structure

```
student-performance-predictor/
├── backend/
│   ├── app.py              # Flask API server
│   ├── model.py            # ML model and prediction logic
│   ├── requirements.txt    # Python dependencies
│   └── data/
│       └── student-mat.csv # Student data for training
├── frontend/
│   ├── src/               # React source files
│   ├── public/            # Public assets
│   └── package.json       # Node.js dependencies
└── README.md
```

## Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the Flask server:
   ```bash
   python app.py
   ```

The API will be available at `http://localhost:5000`

## Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The application will open at `http://localhost:3000`

## API Endpoints

- **GET** `/api/health` - Health check
- **POST** `/api/predict` - Make a prediction

## Technologies Used

### Backend
- Flask
- scikit-learn
- pandas
- numpy

### Frontend
- React
- Axios

## License

MIT
