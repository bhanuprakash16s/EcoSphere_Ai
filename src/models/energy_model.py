"""
Energy Consumption Forecasting Model using Prophet.
"""
from prophet import Prophet
import pandas as pd
import joblib
from pathlib import Path
from src.config import settings, logger, error_boundary

class EnergyForecaster:
    def __init__(self):
        self.model = Prophet(
            yearly_seasonality=True,
            weekly_seasonality=True,
            daily_seasonality=False
        )
        self.model_path = Path(settings.ENERGY_MODEL_PATH)
        
    @error_boundary
    def train(self, df: pd.DataFrame, date_col: str = 'date', target_col: str = 'energy_consumption_kwh'):
        """
        Trains the Prophet model. 
        Prophet requires a dataframe with 'ds' (datestamp) and 'y' (target) columns.
        """
        logger.info("Training Energy Forecaster model...")
        train_df = df.rename(columns={date_col: 'ds', target_col: 'y'})
        self.model.fit(train_df[['ds', 'y']])
        logger.info("Training completed.")
        self.save_model()
        
    @error_boundary
    def predict(self, periods: int = 30) -> pd.DataFrame:
        """
        Forecasts future energy consumption.
        """
        logger.info(f"Forecasting energy consumption for next {periods} periods...")
        if not hasattr(self.model, "history") and not self.model_path.exists():
             raise ValueError("Model is not trained and no saved model found.")
        elif not hasattr(self.model, "history"):
             self.load_model()
             
        future = self.model.make_future_dataframe(periods=periods)
        forecast = self.model.predict(future)
        return forecast[['ds', 'yhat', 'yhat_lower', 'yhat_upper']]

    @error_boundary
    def save_model(self):
        """Saves the trained model to disk."""
        self.model_path.parent.mkdir(parents=True, exist_ok=True)
        joblib.dump(self.model, self.model_path)
        logger.info(f"Model saved to {self.model_path}")

    @error_boundary
    def load_model(self):
        """Loads a trained model from disk."""
        if self.model_path.exists():
            self.model = joblib.load(self.model_path)
            logger.info(f"Model loaded from {self.model_path}")
        else:
            raise FileNotFoundError(f"No model found at {self.model_path}")
