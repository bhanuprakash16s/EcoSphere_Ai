"""
Waste Management Intelligence Model using Clustering for route optimization.
"""
from sklearn.cluster import KMeans
import pandas as pd
import numpy as np
from src.config import logger, error_boundary

class WasteOptimizer:
    def __init__(self, n_clusters: int = 5):
        self.n_clusters = n_clusters
        self.model = KMeans(n_clusters=self.n_clusters, random_state=42, n_init=10)
        
    @error_boundary
    def optimize_routes(self, locations_df: pd.DataFrame) -> pd.DataFrame:
        """
        Clusters waste collection points to optimize routes.
        Requires 'latitude' and 'longitude' in the dataframe.
        """
        logger.info("Optimizing waste collection routes...")
        locations_df = locations_df.copy()
        if 'latitude' not in locations_df.columns or 'longitude' not in locations_df.columns:
            # Generate mock coordinates if they don't exist for demonstration
            logger.warning("Coordinates not found. Generating mock coordinates for routing.")
            locations_df['latitude'] = np.random.uniform(40.6, 40.8, len(locations_df))
            locations_df['longitude'] = np.random.uniform(-74.0, -73.8, len(locations_df))
            
        coords = locations_df[['latitude', 'longitude']]
        locations_df['cluster_route'] = self.model.fit_predict(coords)
        logger.info("Route optimization completed.")
        return locations_df
