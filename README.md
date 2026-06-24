# 🌍 EcoSphere AI – Sustainable City Intelligence Platform

EcoSphere AI is a comprehensive, startup-grade intelligence platform designed to track, predict, and optimize urban sustainability metrics. It aligns closely with UN Sustainable Development Goals (SDGs) 7, 11, 12, and 13.

## Features

1. **Air Quality Prediction**: Predicts next-day AQI using XGBoost based on historical sensor data.
2. **Energy Consumption Forecasting**: Utilizes Prophet to track and predict energy peak loads.
3. **Waste Management Intelligence**: Uses K-Means clustering to optimize waste collection routing.
4. **Carbon Footprint Calculator**: Tracks and evaluates organizational emissions.
5. **Sustainability AI Assistant**: RAG-driven Generative AI answering complex questions from sustainability guidelines (powered by Gemini API and ChromaDB).

## Getting Started

### Prerequisites
- Python 3.9+
- A Google Gemini API Key

### Installation

1. Create a virtual environment and activate it:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ENVIRONMENT=development
   LOG_LEVEL=INFO
   ```

### Running the Application

Launch the Streamlit dashboard:
```bash
streamlit run app/main.py
```
