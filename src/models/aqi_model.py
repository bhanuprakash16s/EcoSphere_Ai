"""
Air Quality Prediction Model using XGBoost.
"""
import xgboost as xgb
import joblib
import pandas as pd
import numpy as np
from pathlib import Path
from sklearn.metrics import mean_squared_error, mean_absolute_error
from src.config import settings, logger, error_boundary

class AQIPredictor:
    def __init__(self):
        self.model = xgb.XGBRegressor(
            n_estimators=100, 
            learning_rate=0.1, 
            max_depth=5, 
            random_state=42
        )
        self.model_path = Path(settings.AQI_MODEL_PATH)
        
    @error_boundary
    def train(self, X_train: pd.DataFrame, y_train: pd.Series, X_val: pd.DataFrame = None, y_val: pd.Series = None):
        """Trains the XGBoost model on the provided data."""
        logger.info("Training AQI Predictor model...")
        eval_set = [(X_train, y_train)]
        if X_val is not None and y_val is not None:
            eval_set.append((X_val, y_val))
            
        self.model.fit(
            X_train, y_train,
            eval_set=eval_set,
            verbose=False
        )
        logger.info("Training completed.")
        self.save_model()
        
    @error_boundary
    def predict(self, X: pd.DataFrame) -> np.ndarray:
        """Predicts AQI values."""
        if not self.model_path.exists() and not hasattr(self.model, "best_iteration"):
            raise ValueError("Model is not trained and no saved model found.")
        elif not hasattr(self.model, "best_iteration"):
            self.load_model()
            
        logger.info("Generating AQI predictions...")
        return self.model.predict(X)
        
    @error_boundary
    def evaluate(self, X_test: pd.DataFrame, y_test: pd.Series) -> dict:
        """Evaluates the model and returns metrics."""
        preds = self.predict(X_test)
        rmse = mean_squared_error(y_test, preds, squared=False)
        mae = mean_absolute_error(y_test, preds)
        metrics = {"RMSE": float(rmse), "MAE": float(mae)}
        logger.info(f"AQI Model Evaluation Metrics: {metrics}")
        return metrics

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
