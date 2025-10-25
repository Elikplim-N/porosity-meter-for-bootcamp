'use client';

import type { SensorData } from './types';
import { subMinutes, formatISO } from 'date-fns';

// MOCK IMPLEMENTATION
// In a real app, this file would use the Firebase SDK to interact with a Realtime Database or Firestore.

let mockData: SensorData[] = [];
let dataInterval: NodeJS.Timeout | null = null;
let listeners: ((data: SensorData[]) => void)[] = [];

function generateDataPoint(): SensorData {
  const now = new Date();
  return {
    id: now.getTime().toString(),
    datetime: formatISO(now),
    temperature: 20 + Math.random() * 5, // 20-25 °C
    humidity: 50 + Math.random() * 10, // 50-60%
    soil_moisture_raw: 300 + Math.random() * 100, // 300-400
    soil_moisture_percent: 60 + Math.random() * 15, // 60-75%
  };
}

function startDataGeneration() {
  if (dataInterval) return;

  // Pre-fill with some historical data
  mockData = Array.from({ length: 100 }).map((_, i) => {
    const time = subMinutes(new Date(), (100 - i) * 5);
    return {
      id: time.getTime().toString(),
      datetime: formatISO(time),
      temperature: 20 + Math.random() * 5,
      humidity: 50 + Math.random() * 10,
      soil_moisture_raw: 300 + Math.random() * 100,
      soil_moisture_percent: 60 + Math.random() * 15,
    };
  });
  notifyListeners();

  dataInterval = setInterval(() => {
    mockData.push(generateDataPoint());
    if (mockData.length > 500) {
      mockData.shift(); // Keep the array size manageable
    }
    notifyListeners();
  }, 5000); // New data every 5 seconds
}

function stopDataGeneration() {
  if (dataInterval) {
    clearInterval(dataInterval);
    dataInterval = null;
  }
}

function notifyListeners() {
  listeners.forEach(listener => listener([...mockData]));
}

// Public API of the service
export const firebaseService = {
  // Simulates connecting to Firebase. In a real app, this would initialize Firebase and authenticate.
  connect: (projectId: string): Promise<boolean> => {
    console.log(`Connecting to mock Firebase with projectId: ${projectId}`);
    return new Promise(resolve => {
      setTimeout(() => {
        if (!projectId) {
          console.error('Mock connection failed: No projectId');
          resolve(false);
          return;
        }
        console.log('Mock connection successful.');
        startDataGeneration();
        resolve(true);
      }, 1000);
    });
  },

  // Simulates disconnecting from Firebase.
  disconnect: () => {
    console.log('Disconnecting from mock Firebase.');
    stopDataGeneration();
    listeners = [];
  },

  // Subscribes a callback to real-time data updates. Returns an unsubscribe function.
  onData: (callback: (data: SensorData[]) => void): (() => void) => {
    listeners.push(callback);
    // Immediately send the current data to the new listener
    callback([...mockData]);
    
    return () => {
      listeners = listeners.filter(l => l !== callback);
    };
  },

  // Simulates clearing all data from the database.
  clearAllData: (): Promise<void> => {
    console.log('Clearing all mock data.');
    return new Promise(resolve => {
      setTimeout(() => {
        mockData = [];
        notifyListeners();
        console.log('Mock data cleared.');
        resolve();
      }, 500);
    });
  },
};
