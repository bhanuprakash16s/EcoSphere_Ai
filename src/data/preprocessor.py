"""
Data preprocessing module for EcoSphere AI.
Handles cleaning, scaling, and feature engineering.
"""
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler
from src.config import logger, error_boundary

class DataPreprocessor:
    """
    Stateful preprocessor for ML pipelines to ensure consistent scaling 
    between training and inference.
    """
    def __init__(self):
        self.scalers = {}
        
    @error_boundary
    def add_time_features(self, df: pd.DataFrame, date_col: str = 'date') -> pd.DataFrame:
        """Extracts temporal features from a date column."""
        logger.info("Adding time-based features")
        df = df.copy()
        df[date_col] = pd.to_datetime(df[date_col])
        df['day_of_week'] = df[date_col].dt.dayofweek
        df['month'] = df[date_col].dt.month
        df['is_weekend'] = df['day_of_week'].isin([5, 6]).astype(int)
        return df

    @error_boundary
    def create_lag_features(self, df: pd.DataFrame, target_col: str, lags: list) -> pd.DataFrame:
        """Creates lag features for time-series forecasting."""
        logger.info(f"Creating lag features for {target_col}: {lags}")
        df = df.copy()
        for lag in lags:
            df[f'{target_col}_lag_{lag}'] = df[target_col].shift(lag)
        # Drop rows with NaN values introduced by shifting
        df.dropna(inplace=True)
        return df
        
    @error_boundary
    def scale_features(self, df: pd.DataFrame, columns: list, scaler_name: str = 'default', fit: bool = True) -> pd.DataFrame:
        """Scales specified numeric features."""
        logger.info(f"Scaling features: {columns}")
        df = df.copy()
        
        if fit:
            scaler = StandardScaler()
            df[columns] = scaler.fit_transform(df[columns])
            self.scalers[scaler_name] = scaler
        else:
            if scaler_name not in self.scalers:
                raise ValueError(f"Scaler '{scaler_name}' not fitted yet.")
            scaler = self.scalers[scaler_name]
            df[columns] = scaler.transform(df[columns])
            
        return df
