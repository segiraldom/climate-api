CREATE TABLE climate_readings (
    id SERIAL PRIMARY KEY,
    recorded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    station_name VARCHAR(100) NOT NULL,
    temperature_c DECIMAL(5,2) NOT NULL,
    humidity_percent DECIMAL(5,2) NOT NULL,
    rain_mm DECIMAL(5,2) NOT NULL,
    water_flow_m3s DECIMAL(8,2) NOT NULL
);

-- Indexing the timestamp will significantly speed up time-based endpoint queries
CREATE INDEX idx_climate_readings_time ON climate_readings(recorded_at);

INSERT INTO climate_readings (
    recorded_at, 

    station_name, 
    temperature_c, 
    humidity_percent, 
    rain_mm, 
    water_flow_m3s
)
SELECT
    -- Random date within the last year
    NOW() - (random() * (INTERVAL '365 days')),
    
    -- Assigns data to one of 5 random stations
    'Station ' || (random() * 4 + 1)::INT,
    
    -- Temperature: 10°C to 25°C
    ROUND((random() * 15 + 10)::NUMERIC, 2), 
    
    -- Humidity: 60% to 100%
    ROUND((random() * 40 + 60)::NUMERIC, 2), 
    
    -- Rain: 0 to 50 mm
    ROUND((random() * 50)::NUMERIC, 2),      
    
    -- Water flow: 50 to 250 m³/s
    ROUND((random() * 200 + 50)::NUMERIC, 2) 
FROM generate_series(1, 1000);