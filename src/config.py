"""
Core configuration module for EcoSphere AI Platform.
Handles environment variables, logging setup, and basic error boundaries.
"""

import os
import sys
from pathlib import Path
from pydantic_settings import BaseSettings
from pydantic import Field
from loguru import logger
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Define Base Directory Paths
BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
MODELS_DIR = BASE_DIR / "models"
LOGS_DIR = BASE_DIR / "logs"

# Ensure essential directories exist
for directory in [DATA_DIR, MODELS_DIR, LOGS_DIR]:
    directory.mkdir(parents=True, exist_ok=True)

class Settings(BaseSettings):
    """
    Application Settings configuration using Pydantic.
    """
    # Project Settings
    PROJECT_NAME: str = "EcoSphere AI"
    VERSION: str = "0.1.0"
    ENVIRONMENT: str = Field(default="development", env="ENVIRONMENT")

    # API Keys
    GEMINI_API_KEY: str = Field(default="DEFAULT_KEY", env="GEMINI_API_KEY")

    # Module Configurations
    AQI_MODEL_PATH: str = str(MODELS_DIR / "aqi_model.pkl")
    ENERGY_MODEL_PATH: str = str(MODELS_DIR / "energy_model.pkl")
    CHROMA_DB_DIR: str = str(DATA_DIR / "vector_store")

    # Logging config
    LOG_LEVEL: str = Field(default="INFO", env="LOG_LEVEL")

    class Config:
        env_file = ".env"
        env_file_encoding = 'utf-8'

# Instantiate settings
try:
    settings = Settings()
except Exception as e:
    logger.error(f"Failed to load settings: {e}")
    raise

# Setup Logging Strategy
def setup_logging(log_level: str = "INFO"):
    """
    Configures standard logging across the platform using Loguru.
    """
    logger.remove()
    logger.add(
        sys.stderr, 
        level=log_level, 
        format="<green>{time:YYYY-MM-DD HH:mm:ss}</green> | <level>{level: <8}</level> | <cyan>{name}</cyan>:<cyan>{function}</cyan>:<cyan>{line}</cyan> - <level>{message}</level>"
    )
    logger.add(
        LOGS_DIR / "ecosphere_{time}.log", 
        rotation="10 MB", 
        retention="7 days", 
        level=log_level, 
        compression="zip"
    )
    logger.info(f"Logging initialized at level: {log_level}")

# Initialize logging on import
setup_logging(settings.LOG_LEVEL)

# Error boundary decorator for critical modules
def error_boundary(func):
    """
    Decorator to wrap functions with an error boundary catching and logging exceptions.
    """
    import functools
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        try:
            return func(*args, **kwargs)
        except Exception as e:
            logger.exception(f"Unhandled exception in {func.__name__}: {str(e)}")
            raise
    return wrapper
