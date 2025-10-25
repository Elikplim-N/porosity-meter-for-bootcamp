export type SensorData = {
  id: string;
  datetime: string; // ISO 8601 string format
  temperature: number;
  humidity: number;
  soil_moisture_percent: number;
  soil_moisture_raw: number;
};
