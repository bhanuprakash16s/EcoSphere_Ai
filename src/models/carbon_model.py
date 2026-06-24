class CarbonCalculator:
    def __init__(self):
        # Emission factors (mock/simplified values for demonstration)
        # Electricity: kg CO2e per kWh
        self.ef_electricity = 0.5 
        # Transport: kg CO2e per km (average car)
        self.ef_transport = 0.2
        # Waste: kg CO2e per kg of generic waste
        self.ef_waste = 0.1

    def calculate_footprint(self, electricity_kwh: float, transport_km: float, waste_kg: float) -> dict:
        """
        Calculate the carbon footprint based on usage.
        Returns a breakdown of emissions and the total in kg CO2e.
        """
        electricity_emissions = electricity_kwh * self.ef_electricity
        transport_emissions = transport_km * self.ef_transport
        waste_emissions = waste_kg * self.ef_waste
        
        total_emissions = electricity_emissions + transport_emissions + waste_emissions

        return {
            "total_kg_co2e": round(total_emissions, 2),
            "breakdown": [
                {"category": "Electricity", "value": round(electricity_emissions, 2)},
                {"category": "Transport", "value": round(transport_emissions, 2)},
                {"category": "Waste", "value": round(waste_emissions, 2)}
            ]
        }
