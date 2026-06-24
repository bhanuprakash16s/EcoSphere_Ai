import random
from typing import List, Dict, Any

class AlertSystem:
    def __init__(self):
        # In a real scenario, this would query the DB or other models
        # For demonstration, we'll maintain a list of possible dynamic alerts
        self.possible_alerts = [
            {"id": "alert-1", "type": "warning", "message": "High PM2.5 levels detected in Downtown area. Consider adjusting outdoor activities."},
            {"id": "alert-2", "type": "critical", "message": "Peak Energy Load expected between 18:00 - 21:00 today. Grid stabilization protocols active."},
            {"id": "alert-3", "type": "info", "message": "Waste collection routes optimized for Sector 4, reducing emissions by 15% today."},
            {"id": "alert-4", "type": "warning", "message": "Air Quality Index (AQI) trending upwards due to weather conditions. Stay indoors if sensitive."}
        ]

    def get_active_alerts(self) -> List[Dict[str, Any]]:
        """
        Returns a list of currently active system alerts.
        Randomly selects 0 to 2 alerts for demonstration purposes.
        """
        # Randomly decide if we show alerts to make the UI dynamic
        if random.random() > 0.5:
            # Return 1 or 2 random alerts
            return random.sample(self.possible_alerts, k=random.randint(1, 2))
        return []
