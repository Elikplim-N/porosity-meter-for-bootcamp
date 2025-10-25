# **App Name**: PorosityMeter

## Core Features:

- Firebase Configuration: UI to input Firebase project ID and connect to the database, with connection status indicator.
- Real-time Data Visualization: Line charts to display soil moisture percentage, temperature, and humidity over time. Auto-refresh on new data.
- Stat Cards: Display the current/latest values for temperature, humidity, and soil moisture at the top of the dashboard.
- Data Table: Scrollable table displaying all sensor readings with columns for datetime, temperature, humidity, soil_moisture_percent, and soil_moisture_raw.
- Export to CSV: Button to export all Firebase data to a CSV file, with timestamped filename and appropriate headers.
- Date Range Filter: Date range selection component that uses AI as a tool to reason over the logs, including date ranges such as 'past week' or 'today', in order to filter what readings are displayed on all ui components
- Clear All Data: Button to clear all data from Firebase (with confirmation).

## Style Guidelines:

- Primary color: Dark yellow (#FFDA63) for a professional and modern feel.
- Background color: Very light yellow (#FAF8F0) to provide a clean and neutral backdrop.
- Accent color: Black (#000000) to highlight interactive elements and key data points.
- Body and headline font: 'Arial' for a balance of modernity and readability.
- Use clear, outlined icons from a library like FontAwesome or Material Icons to represent data types and actions.
- Circular card-based layout using CSS Grid or Flexbox for a structured and responsive design.
- Subtle transitions and loading indicators to enhance user experience during data fetching and updates.