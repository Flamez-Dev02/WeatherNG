# WeatherNG

A premium weather application designed for the Nigerian market, featuring real-time live weather data, glassmorphism UI, and dynamic animations.

## Overview

This project is a high-end weather forecasting tool specifically tailored for Nigeria. It provides real-time, accurate weather information for all 36 states and the Federal Capital Territory (FCT). The interface is built with a modern glassmorphism aesthetic, ensuring a premium user experience on both mobile and desktop.

## Features

- Real-Time Live Data: Integration with the Open-Meteo API for accurate, up-to-the-minute weather forecasts matching global standards like AccuWeather.
- State-Capital Intelligence: Custom logic that automatically maps Nigerian states to their respective capital cities (e.g., searching for Cross River fetches live data for Calabar).
- Premium Design: Modern aesthetic featuring glassmorphism, background animations, and smooth transitions.
- Global Search: Robust geocoding functionality that supports searching for any city or state across Nigeria with automatic country-context prioritization.
- Responsive Layout: Fully optimized for a seamless experience across all device sizes.

## Tech Stack

- HTML5 and CSS3: Utilizes modern techniques like CSS Custom Properties and Flexbox/Grid for a robust UI.
- Bootstrap 5: Used for flexible grid layouts and utility classes.
- JavaScript (ES6+): Powers the core logic, asynchronous API handling, and dynamic UI updates.
- Open-Meteo API: Free, high-performance API for real-time weather data and geocoding.
- Vite: Modern build tool for an optimized development and production workflow.

## Project Structure

- /index.html: Main entry point and application structure.
- /src/styles/style.css: Core design system and glassmorphism styling.
- /script.js: Application logic and API integration.
- /public/: Static assets including favicons.

## Getting Started

1. Install Dependencies

   ```bash
   npm install
   ```

2. Run Development Server

   ```bash
   npm run dev
   ```

3. Build for Production
   ```bash
   npm run build
   ```

## Author

Daniel Olutoba Iyanda
Licensed under ISC
