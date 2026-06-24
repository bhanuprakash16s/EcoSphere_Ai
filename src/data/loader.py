"""
Data loader module for EcoSphere AI.
Handles ingestion of raw datasets for AQI, Energy, and Waste.
"""
import pandas as pd
import numpy as np
from pathlib import Path
from src.config import DATA_DIR, logger, error_boundary

@error_boundary
def generate_mock_data(filepath: Path, data_type: str, days: int = 365) -> pd.DataFrame:
    """
    Generates mock data for testing if real datasets are not available.
    """
    logger.info(f"Generating mock {data_type} data at {filepath}")
    dates = pd.date_range(end=pd.Timestamp.today(), periods=days, freq='D')
    
    if data_type == 'aqi':
        # AQI usually ranges 0-500. Let's add some seasonality and noise
        base_aqi = 50 + 20 * np.sin(np.arange(days) * 2 * np.pi / 365)
        noise = np.random.normal(0, 10, days)
        data = pd.DataFrame({
            'date': dates,
            'location_id': 'LOC_001',
            'pm25': np.clip(base_aqi * 0.4 + noise, 0, 500),
            'pm10': np.clip(base_aqi * 0.6 + noise, 0, 500),
            'no2': np.clip(base_aqi * 0.2 + noise, 0, 500),
            'aqi_value': np.clip(base_aqi + noise * 2, 0, 500)
        })
    elif data_type == 'energy':
        # Energy consumption in kWh
        base_energy = 1000 + 300 * np.cos(np.arange(days) * 2 * np.pi / 365)
        noise = np.random.normal(0, 50, days)
        data = pd.DataFrame({
            'date': dates,
            'location_id': 'LOC_001',
            'temperature': 20 + 10 * np.sin(np.arange(days) * 2 * np.pi / 365) + np.random.normal(0, 2, days),
            'humidity': 50 + 10 * np.cos(np.arange(days) * 2 * np.pi / 365) + np.random.normal(0, 5, days),
            'energy_consumption_kwh': np.clip(base_energy + noise, 0, None)
        })
    elif data_type == 'waste':
        # Waste generation in tons
        base_waste = 50 + 5 * np.sin(np.arange(days) * 2 * np.pi / 7) # Weekly seasonality
        noise = np.random.normal(0, 2, days)
        data = pd.DataFrame({
            'date': dates,
            'location_id': 'LOC_001',
            'population_density': 5000,
            'waste_generated_tons': np.clip(base_waste + noise, 0, None)
        })
    else:
        raise ValueError(f"Unknown mock data type: {data_type}")
        
    filepath.parent.mkdir(parents=True, exist_ok=True)
    data.to_csv(filepath, index=False)
    return data

@error_boundary
def load_dataset(filename: str, data_type: str) -> pd.DataFrame:
    """
    Loads a dataset from the raw data directory. 
    If it doesn't exist, generates mock data for demonstration.
    """
    raw_dir = DATA_DIR / "raw"
    filepath = raw_dir / filename
    
    if filepath.exists():
        logger.info(f"Loading {data_type} dataset from {filepath}")
        return pd.read_csv(filepath)
    else:
        logger.warning(f"Dataset {filename} not found. Generating mock data for {data_type}.")
        return generate_mock_data(filepath, data_type)
