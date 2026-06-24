import { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { Leaf, Activity, Zap, Trash2, MessageSquare, MapPin, Globe, Lightbulb, CloudRain, AlertTriangle } from 'lucide-react';
import './index.css';

const API_BASE = 'http://localhost:8000/api';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [location, setLocation] = useState(null);
  const [locError, setLocError] = useState('');

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          });
        },
        (error) => {
          console.warn("Geolocation Error:", error);
          setLocError("Location denied. Using demo data.");
        }
      );
    } else {
      setLocError("Geolocation not supported.");
    }
  }, []);
  
  return (
    <div className="app-container">
      <nav className="sidebar glass-panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Leaf color="#00f2fe" size={32} />
          <h1 className="glow-text" style={{ fontSize: '1.8rem', margin: 0 }}>EcoSphere AI</h1>
        </div>
        <p style={{ opacity: 0.8, marginBottom: '1rem' }}>Sustainable City Intelligence</p>

        {/* Live Location Indicator */}
        <div style={{ 
          display: 'flex', alignItems: 'center', gap: '0.5rem', 
          padding: '0.5rem', borderRadius: '8px', 
          background: location ? 'rgba(0, 242, 254, 0.1)' : 'rgba(233, 69, 96, 0.1)',
          border: location ? '1px solid rgba(0, 242, 254, 0.3)' : '1px solid rgba(233, 69, 96, 0.3)',
          marginBottom: '2rem', fontSize: '0.85rem'
        }}>
          <MapPin size={16} color={location ? "#00f2fe" : "#e94560"} />
          <span style={{ color: location ? "#00f2fe" : "#e94560" }}>
            {location ? `Live: ${location.lat.toFixed(2)}, ${location.lon.toFixed(2)}` : (locError || "Detecting location...")}
          </span>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button className="glass-button" onClick={() => setActiveTab('home')} style={{ background: activeTab === 'home' ? 'rgba(255,255,255,0.2)' : '', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            🌍 Overview
          </button>
          <button className="glass-button" onClick={() => setActiveTab('aqi')} style={{ background: activeTab === 'aqi' ? 'rgba(255,255,255,0.2)' : '', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={18} /> AQI Prediction
          </button>
          <button className="glass-button" onClick={() => setActiveTab('energy')} style={{ background: activeTab === 'energy' ? 'rgba(255,255,255,0.2)' : '', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Zap size={18} /> Energy Forecast
          </button>
          <button className="glass-button" onClick={() => setActiveTab('waste')} style={{ background: activeTab === 'waste' ? 'rgba(255,255,255,0.2)' : '', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Trash2 size={18} /> Waste Optimization
          </button>
          <button className="glass-button" onClick={() => setActiveTab('carbon')} style={{ background: activeTab === 'carbon' ? 'rgba(255,255,255,0.2)' : '', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CloudRain size={18} /> Carbon Tracker
          </button>
          <button className="glass-button" onClick={() => setActiveTab('chat')} style={{ background: activeTab === 'chat' ? 'rgba(255,255,255,0.2)' : '', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MessageSquare size={18} /> AI Assistant
          </button>
          <button className="glass-button" onClick={() => setActiveTab('insights')} style={{ background: activeTab === 'insights' ? 'rgba(255,255,255,0.2)' : '', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Globe size={18} /> Eco Insights
          </button>
        </div>
      </nav>
      
      <main className="main-content glass-panel">
        <AlertBanner />
        {activeTab === 'home' && <LandingPage setActiveTab={setActiveTab} />}
        {activeTab === 'aqi' && <AQIDashboard location={location} />}
        {activeTab === 'energy' && <EnergyDashboard />}
        {activeTab === 'waste' && <WasteDashboard />}
        {activeTab === 'carbon' && <CarbonDashboard />}
        {activeTab === 'chat' && <ChatAssistant />}
        {activeTab === 'insights' && <InsightsDashboard />}
      </main>
    </div>
  );
}

function LandingPage({ setActiveTab }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem 1rem', width: '100%', boxSizing: 'border-box' }}>
      
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '1rem', animation: 'fadeIn 1.5s ease' }}>
        <div style={{ animation: 'fluidGlow 8s ease-in-out infinite alternate', padding: '2rem', borderRadius: '50%', display: 'inline-block', marginBottom: '1.5rem', background: 'rgba(0, 242, 254, 0.05)' }}>
          <Leaf size={90} color="#00f2fe" />
        </div>
        <h1 className="glow-text" style={{ fontSize: '4.5rem', margin: '0 0 1rem 0', letterSpacing: '-2px', fontWeight: '800' }}>
          EcoSphere AI
        </h1>
        <p style={{ fontSize: '1.4rem', maxWidth: '750px', opacity: 0.9, margin: '0 auto', lineHeight: '1.6', fontWeight: '300' }}>
          The ultimate intelligence platform for sustainable urban futures.
        </p>
      </div>

      {/* About Section */}
      <div className="glass-panel" style={{ width: '100%', maxWidth: '1100px', padding: '3.5rem', marginBottom: '4rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.5rem', borderLeft: '5px solid #00f2fe', transition: 'transform 0.3s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
        <h2 style={{ fontSize: '2.5rem', margin: '0', color: '#fff', fontWeight: '600' }}>About the Project</h2>
        <p style={{ fontSize: '1.2rem', opacity: 0.85, lineHeight: '1.8', margin: '0', fontWeight: '300' }}>
          EcoSphere AI is a comprehensive, startup-grade intelligence platform designed to <strong>track, predict, and optimize urban sustainability metrics</strong>. By leveraging advanced Machine Learning and Generative AI, we provide actionable insights to build greener, more resilient cities.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
          <div style={{ background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.3)', padding: '0.6rem 1.2rem', borderRadius: '30px', color: '#00f2fe', fontSize: '0.95rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🇺🇳 Aligns with UN SDGs</div>
          <div style={{ background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.3)', padding: '0.6rem 1.2rem', borderRadius: '30px', color: '#00f2fe', fontSize: '0.95rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🎯 Goal 7: Affordable & Clean Energy</div>
          <div style={{ background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.3)', padding: '0.6rem 1.2rem', borderRadius: '30px', color: '#00f2fe', fontSize: '0.95rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🏙️ Goal 11: Sustainable Cities</div>
          <div style={{ background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.3)', padding: '0.6rem 1.2rem', borderRadius: '30px', color: '#00f2fe', fontSize: '0.95rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>♻️ Goal 12: Responsible Consumption</div>
          <div style={{ background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.3)', padding: '0.6rem 1.2rem', borderRadius: '30px', color: '#00f2fe', fontSize: '0.95rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🌍 Goal 13: Climate Action</div>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ width: '100%', maxWidth: '1100px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2.5rem', color: '#fff', fontWeight: '600' }}>Core Capabilities</h2>
        <div className="metric-grid" style={{ gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          
          <div className="glass-card" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem 2rem', textAlign: 'center' }} onClick={() => setActiveTab('aqi')}>
            <div style={{ background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.2), rgba(79, 172, 254, 0.1))', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem', boxShadow: '0 0 20px rgba(0, 242, 254, 0.2)' }}>
              <Activity size={44} color="#00f2fe" />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: '600' }}>Air Quality Prediction</h3>
            <p style={{ fontSize: '1.05rem', opacity: 0.8, lineHeight: '1.6', margin: '0' }}>Predict next-day AQI and pollutant levels utilizing XGBoost models on historical sensor data.</p>
          </div>
          
          <div className="glass-card" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem 2rem', textAlign: 'center' }} onClick={() => setActiveTab('energy')}>
            <div style={{ background: 'linear-gradient(135deg, rgba(233, 69, 96, 0.2), rgba(255, 107, 107, 0.1))', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem', boxShadow: '0 0 20px rgba(233, 69, 96, 0.2)' }}>
              <Zap size={44} color="#e94560" />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: '600' }}>Energy Forecasting</h3>
            <p style={{ fontSize: '1.05rem', opacity: 0.8, lineHeight: '1.6', margin: '0' }}>Track and forecast energy peak loads using Prophet time-series AI to optimize grid distribution.</p>
          </div>
          
          <div className="glass-card" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem 2rem', textAlign: 'center' }} onClick={() => setActiveTab('waste')}>
            <div style={{ background: 'linear-gradient(135deg, rgba(249, 202, 36, 0.2), rgba(255, 234, 167, 0.1))', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem', boxShadow: '0 0 20px rgba(249, 202, 36, 0.2)' }}>
              <Trash2 size={44} color="#f9ca24" />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: '600' }}>Waste Optimization</h3>
            <p style={{ fontSize: '1.05rem', opacity: 0.8, lineHeight: '1.6', margin: '0' }}>Intelligent routing and bin placement using K-Means clustering algorithms to reduce emissions.</p>
          </div>

          <div className="glass-card" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem 2rem', textAlign: 'center' }} onClick={() => setActiveTab('carbon')}>
            <div style={{ background: 'linear-gradient(135deg, rgba(255, 159, 67, 0.2), rgba(255, 184, 115, 0.1))', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem', boxShadow: '0 0 20px rgba(255, 159, 67, 0.2)' }}>
              <CloudRain size={44} color="#ff9f43" />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: '600' }}>Carbon Footprint</h3>
            <p style={{ fontSize: '1.05rem', opacity: 0.8, lineHeight: '1.6', margin: '0' }}>Track and visualize CO2e emissions from electricity, transport, and waste to maintain organizational goals.</p>
          </div>
          
          <div className="glass-card" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem 2rem', textAlign: 'center' }} onClick={() => setActiveTab('insights')}>
            <div style={{ background: 'linear-gradient(135deg, rgba(76, 209, 55, 0.2), rgba(162, 219, 139, 0.1))', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem', boxShadow: '0 0 20px rgba(76, 209, 55, 0.2)' }}>
              <Globe size={44} color="#4cd137" />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: '600' }}>Eco Insights</h3>
            <p style={{ fontSize: '1.05rem', opacity: 0.8, lineHeight: '1.6', margin: '0' }}>Interact with a RAG-driven Sustainability AI Assistant for real-time recommendations and data.</p>
          </div>
          
        </div>
      </div>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

function AlertBanner() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/alerts`)
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          setAlerts(data.alerts);
        }
      })
      .catch(err => console.error("Failed to fetch alerts", err));
  }, []);

  if (alerts.length === 0) return null;

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
      {alerts.map((alert, idx) => (
        <div key={idx} style={{
          background: alert.type === 'critical' ? 'rgba(233, 69, 96, 0.2)' : 'rgba(249, 202, 36, 0.2)',
          border: `1px solid ${alert.type === 'critical' ? '#e94560' : '#f9ca24'}`,
          padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem'
        }}>
          <AlertTriangle color={alert.type === 'critical' ? '#e94560' : '#f9ca24'} />
          <strong style={{ color: alert.type === 'critical' ? '#e94560' : '#f9ca24' }}>{alert.type.toUpperCase()}:</strong>
          <span style={{ color: 'white' }}>{alert.message}</span>
        </div>
      ))}
    </div>
  );
}

function CarbonDashboard() {
  const [inputs, setInputs] = useState({ electricity_kwh: 500, transport_km: 1000, waste_kg: 50 });
  const [result, setResult] = useState(null);

  const calculate = () => {
    fetch(`${API_BASE}/carbon/calculate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inputs)
    })
    .then(res => res.json())
    .then(data => {
      if(data.status === 'success') setResult(data.data);
    })
    .catch(err => console.error(err));
  };

  useEffect(() => { calculate(); }, []);

  const COLORS = ['#00f2fe', '#e94560', '#f9ca24'];

  return (
    <div style={{ padding: '1rem' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Carbon Footprint Tracker</h2>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div className="glass-card" style={{ flex: '1', minWidth: '300px' }}>
          <h3>Input Metrics</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label>Electricity (kWh): </label>
              <input type="number" value={inputs.electricity_kwh} onChange={e => setInputs({...inputs, electricity_kwh: parseFloat(e.target.value) || 0})} className="input-field" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label>Transport (km): </label>
              <input type="number" value={inputs.transport_km} onChange={e => setInputs({...inputs, transport_km: parseFloat(e.target.value) || 0})} className="input-field" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label>Waste (kg): </label>
              <input type="number" value={inputs.waste_kg} onChange={e => setInputs({...inputs, waste_kg: parseFloat(e.target.value) || 0})} className="input-field" />
            </div>
            <button className="glass-button" onClick={calculate} style={{ marginTop: '1rem' }}>Calculate Footprint</button>
          </div>
        </div>

        {result && (
          <div className="glass-card" style={{ flex: '2', minWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3>Total: {result.total_kg_co2e} kg CO2e</h3>
            <div style={{ width: '100%', height: 300, marginTop: '2rem' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={result.breakdown} dataKey="value" nameKey="category" cx="50%" cy="50%" outerRadius={100} label>
                    {result.breakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#0f2027', border: '1px solid #4facfe' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AQIDashboard({ location }) {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    let url = `${API_BASE}/aqi/predict`;
    if (location) {
      url += `?lat=${location.lat}&lon=${location.lon}`;
    }
    fetch(url)
      .then(res => res.json())
      .then(json => setData(json.latest))
      .catch(err => console.error(err));
  }, [location]);

  // Mock historical data since backend only returns latest for now
  const historicalData = [
    { time: '08:00', aqi: 45 },
    { time: '12:00', aqi: 52 },
    { time: '16:00', aqi: 68 },
    { time: '20:00', aqi: 75 },
    { time: '00:00', aqi: data?.aqi_value || 80 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h2 className="glow-text">Air Quality Intelligence</h2>
      <p>Real-time prediction and monitoring using XGBoost models.</p>
      
      {data ? (
        <>
          <div className="metric-grid" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
            <div className="glass-card">
              <h3>Latest AQI</h3>
              <h1 className="glow-text" style={{ fontSize: '3rem' }}>{data.aqi_value.toFixed(1)}</h1>
            </div>
            <div className="glass-card">
              <h3>PM 2.5</h3>
              <h1 style={{ fontSize: '2.5rem' }}>{data.pm25.toFixed(1)}</h1>
            </div>
            <div className="glass-card">
              <h3>Status</h3>
              <h1 style={{ fontSize: '2.5rem', color: data.aqi_value < 100 ? '#00f2fe' : '#e94560' }}>
                {data.aqi_value < 100 ? 'Good' : 'Warning'}
              </h1>
            </div>
          </div>
          
          <div className="glass-card" style={{ flex: 1, minHeight: '300px' }}>
            <h3 style={{ marginBottom: '1rem' }}>24-Hour AQI Trend</h3>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historicalData}>
                <defs>
                  <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f2fe" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00f2fe" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#ffffff" opacity={0.5} />
                <YAxis stroke="#ffffff" opacity={0.5} />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(22, 33, 62, 0.9)', border: 'none', borderRadius: '8px', color: '#fff' }} />
                <Area type="monotone" dataKey="aqi" stroke="#00f2fe" fillOpacity={1} fill="url(#colorAqi)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <p className="glow-text" style={{ fontSize: '1.5rem', animation: 'fluidGlow 2s infinite' }}>Loading AI models...</p>
        </div>
      )}
    </div>
  );
}

function EnergyDashboard() {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const generateForecast = () => {
    setLoading(true);
    fetch(`${API_BASE}/energy/forecast?periods=7`)
      .then(res => res.json())
      .then(json => {
        // Format dates for the chart
        const formattedData = json.forecast.map(f => ({
          date: new Date(f.date).toLocaleDateString('en-US', { weekday: 'short' }),
          consumption: Math.round(f.predicted)
        }));
        setForecast(formattedData);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 className="glow-text">Energy Forecast</h2>
          <p>Next 7 Days consumption prediction</p>
        </div>
        <button className="glass-button" onClick={generateForecast} disabled={loading}>
          {loading ? "Running Model..." : "Run Prophet Model"}
        </button>
      </div>
      
      {forecast.length > 0 ? (
        <>
          <div className="metric-grid" style={{ marginBottom: '2rem' }}>
            {forecast.slice(0, 3).map((f, i) => (
              <div className="glass-card" key={i}>
                <h4>{f.date}</h4>
                <h2 className="glow-text" style={{ color: '#e94560' }}>{f.consumption} kWh</h2>
              </div>
            ))}
          </div>
          <div className="glass-card" style={{ flex: 1, minHeight: '300px' }}>
            <h3 style={{ marginBottom: '1rem' }}>Predicted Energy Load (kWh)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecast}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="#ffffff" opacity={0.5} />
                <YAxis stroke="#ffffff" opacity={0.5} />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(22, 33, 62, 0.9)', border: 'none', borderRadius: '8px', color: '#fff' }} />
                <Line type="monotone" dataKey="consumption" stroke="#e94560" strokeWidth={3} dot={{ fill: '#e94560', r: 6 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
          <p style={{ opacity: 0.6 }}>Click 'Run Prophet Model' to generate forecast</p>
        </div>
      )}
    </div>
  );
}

function WasteDashboard() {
  const [routes, setRoutes] = useState([]);
  
  const optimize = () => {
    fetch(`${API_BASE}/waste/optimize`)
      .then(res => res.json())
      .then(json => setRoutes(json.routes.slice(0, 6))) 
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2 className="glow-text">Smart Route Optimization</h2>
      <button className="glass-button" onClick={optimize} style={{ marginBottom: '2rem' }}>
        Optimize Routes (K-Means)
      </button>
      
      <div className="metric-grid">
        {routes.map((r, i) => (
          <div className="glass-card" key={i} style={{ borderLeft: `4px solid #f9ca24` }}>
            <h4>Zone {r.cluster_route}</h4>
            <div style={{ marginTop: '1rem', opacity: 0.8 }}>
              <p>Lat: {r.latitude.toFixed(4)}</p>
              <p>Lon: {r.longitude.toFixed(4)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChatAssistant() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  
  const ask = () => {
    setLoading(true);
    fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question })
    })
      .then(res => res.json())
      .then(json => {
        setAnswer(json.answer || json.detail || "Error communicating with AI");
        setLoading(false);
      })
      .catch(err => {
        setAnswer("Connection error. Ensure backend is running and valid API key is set.");
        setLoading(false);
      });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h2 className="glow-text">Sustainability AI Assistant</h2>
      <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto', marginBottom: '2rem' }}>
        <input 
          className="input-field" 
          value={question} 
          onChange={e => setQuestion(e.target.value)} 
          onKeyDown={e => e.key === 'Enter' && ask()}
          placeholder="How can we reduce energy consumption?" 
        />
        <button className="glass-button" onClick={ask} disabled={loading}>
          {loading ? "Thinking..." : "Ask AI"}
        </button>
      </div>
      
      {answer && (
        <div className="glass-card" style={{ marginTop: '1rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>AI Response:</h3>
          <p style={{ lineHeight: '1.6', opacity: 0.9 }}>{answer}</p>
        </div>
      )}
    </div>
  );
}

function InsightsDashboard() {
  const [awareness, setAwareness] = useState("");
  const [recommendations, setRecommendations] = useState("");
  const [loadingA, setLoadingA] = useState(false);
  const [loadingR, setLoadingR] = useState(false);

  useEffect(() => {
    fetchAwareness();
    fetchRecommendations();
  }, []);

  const fetchAwareness = () => {
    setLoadingA(true);
    fetch(`${API_BASE}/insights/awareness`)
      .then(res => res.json())
      .then(json => {
        setAwareness(json.insight || "Could not fetch insight.");
        setLoadingA(false);
      })
      .catch(err => {
        setAwareness("Failed to connect to AI for awareness insight.");
        setLoadingA(false);
      });
  };

  const fetchRecommendations = () => {
    setLoadingR(true);
    fetch(`${API_BASE}/insights/recommendations?context=General+city+data`)
      .then(res => res.json())
      .then(json => {
        setRecommendations(json.recommendations || "Could not fetch recommendations.");
        setLoadingR(false);
      })
      .catch(err => {
        setRecommendations("Failed to connect to AI for recommendations.");
        setLoadingR(false);
      });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }}>
      <h2 className="glow-text">🌍 Eco Insights</h2>
      <p style={{ marginBottom: '2rem' }}>AI-generated awareness and data-driven recommendations.</p>
      
      <div className="glass-card" style={{ marginBottom: '2rem', borderLeft: '4px solid #00f2fe' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <Globe size={24} color="#00f2fe" />
          <h3 style={{ margin: 0 }}>Climate & Pollution Awareness</h3>
        </div>
        {loadingA ? (
          <p style={{ opacity: 0.7 }}>Generating insight...</p>
        ) : (
          <p style={{ lineHeight: '1.6', fontSize: '1.1rem' }}>{awareness}</p>
        )}
      </div>

      <div className="glass-card" style={{ borderLeft: '4px solid #4cd137', flex: 1, minHeight: '300px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <Lightbulb size={24} color="#4cd137" />
          <h3 style={{ margin: 0 }}>Data-driven Recommendations</h3>
        </div>
        {loadingR ? (
          <p style={{ opacity: 0.7 }}>Generating recommendations...</p>
        ) : (
          <div style={{ whiteSpace: 'pre-line', lineHeight: '1.8' }}>
            {recommendations}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
