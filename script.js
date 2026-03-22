const searchBtn = document.querySelector("#search-btn");
const cityInput = document.querySelector("#city-input");
const weatherIcon = document.querySelector("#main-icon");
const cityBadge = document.querySelector("#current-city-badge");
const tempDisplay = document.querySelector("#temp-display");
const descDisplay = document.querySelector("#desc-display");
const humidityDisplay = document.querySelector("#humidity-display");
const windDisplay = document.querySelector("#wind-display");
const visibilityDisplay = document.querySelector("#visibility-display");
const dateDisplay = document.querySelector("#current-date");

// Mapping of Nigerian States to their Capitals for priority search
const nigeriaStateCapitals = {
    "abia": "umuahia", "adamawa": "yola", "akwa ibom": "uyo", "anambra": "awka",
    "bauchi": "bauchi", "bayelsa": "yenagoa", "benue": "makurdi", "borno": "maiduguri",
    "cross river": "calabar", "delta": "asaba", "ebonyi": "abakaliki", "edo": "benin city",
    "ekiti": "ado ekiti", "enugu": "enugu", "fct": "abuja", "abuja": "abuja",
    "gombe": "gombe", "imo": "owerri", "jigawa": "dutse", "kaduna": "kaduna",
    "kano": "kano", "katsina": "katsina", "kebbi": "birnin kebbi", "kogi": "lokoja",
    "kwara": "ilorin", "lagos": "ikeja", "nasarawa": "lafia", "niger": "minna",
    "ogun": "abeokuta", "ondo": "akure", "osun": "osogbo", "oyo": "ibadan",
    "plateau": "jos", "rivers": "port harcourt", "sokoto": "sokoto", "taraba": "jalingo",
    "yobe": "damaturu", "zamfara": "gusau"
};

// Weather Code Mapping (WMO codes to human-readable + OpenWeather icons)
const weatherCodes = {
    0: { desc: "Clear Sky", icon: "01d" },
    1: { desc: "Mainly Clear", icon: "01d" },
    2: { desc: "Partly Cloudy", icon: "02d" },
    3: { desc: "Overcast", icon: "03d" },
    45: { desc: "Foggy", icon: "50d" },
    48: { desc: "Depositing Rime Fog", icon: "50d" },
    51: { desc: "Light Drizzle", icon: "09d" },
    53: { desc: "Moderate Drizzle", icon: "09d" },
    55: { desc: "Dense Drizzle", icon: "09d" },
    61: { desc: "Slight Rain", icon: "10d" },
    63: { desc: "Moderate Rain", icon: "10d" },
    65: { desc: "Heavy Rain", icon: "10d" },
    71: { desc: "Slight Snow", icon: "13d" },
    73: { desc: "Moderate Snow", icon: "13d" },
    75: { desc: "Heavy Snow", icon: "13d" },
    80: { desc: "Slight Rain Showers", icon: "09d" },
    81: { desc: "Moderate Rain Showers", icon: "09d" },
    82: { desc: "Violent Rain Showers", icon: "09d" },
    95: { desc: "Thunderstorm", icon: "11d" },
    96: { desc: "Thunderstorm with Hail", icon: "11d" },
    99: { desc: "Thunderstorm with Heavy Hail", icon: "11d" }
};

// Date Handling
function updateDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.textContent = now.toLocaleDateString('en-US', options);
}

// 
// Weather Function (Real-Time API)
async function checkWeather(cityQuery) {
    if (!cityQuery) return;

    // UI Loading State
    tempDisplay.style.opacity = '0.5';
    descDisplay.textContent = "Fetching live data...";

    try {
        let searchQuery = cityQuery.trim().toLowerCase();
        let displayLabel = cityQuery;

        // 1. If it's a state name, translate to the capital city in Nigeria
        if (nigeriaStateCapitals[searchQuery]) {
            const capital = nigeriaStateCapitals[searchQuery];
            displayLabel = `${cityQuery} (${capital})`;
            searchQuery = `${capital}, Nigeria`; // Force Nigeria search
        } else {
            // Even for general searches, prefer Nigeria
            searchQuery = `${cityQuery}, Nigeria`;
        }

        // 2. Geocoding (Find Coordinates)
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery)}&count=1&language=en&format=json`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            // Failover: Try without "Nigeria" tag if first one failed
            const fallbackRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityQuery)}&count=1&language=en&format=json`);
            const fallbackData = await fallbackRes.json();
            
            if (!fallbackData.results || fallbackData.results.length === 0) {
                throw new Error("City not found");
            }
            geoData.results = fallbackData.results;
        }

        const { latitude, longitude, name, country, admin1 } = geoData.results[0];
        
        // Ensure we display a clean Nigerian location
        const locationName = country === "Nigeria" ? `${name}, ${admin1 || "Nigeria"}` : `${name}, ${country}`;

        // 3. Weather Fetch
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,visibility&timezone=auto`;
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();

        const current = weatherData.current;
        const codeInfo = weatherCodes[current.weather_code] || { desc: "Unknown", icon: "01d" };

        // 3. Update UI
        cityBadge.textContent = locationName;
        tempDisplay.innerHTML = Math.round(current.temperature_2m) + "°C";
        descDisplay.innerHTML = codeInfo.desc;
        humidityDisplay.innerHTML = Math.round(current.relative_humidity_2m) + "%";
        windDisplay.innerHTML = Math.round(current.wind_speed_10m) + " km/h";
        
        // Visibility is in meters from Open-Meteo, convert to km
        const visKm = (current.visibility / 1000).toFixed(1);
        visibilityDisplay.innerHTML = visKm + " km";

        // Update Icon
        weatherIcon.src = `https://openweathermap.org/img/wn/${codeInfo.icon}@4x.png`;

    } catch (error) {
        console.error("Weather error:", error);
        cityBadge.textContent = "Location Error";
        descDisplay.textContent = "Could not find live data for that city.";
        tempDisplay.innerHTML = "--";
    } finally {
        tempDisplay.style.opacity = '1';
    }
}

// Extend the capital in Stare including each town in the region
searchBtn.addEventListener("select", () => {
    checkWeather(townInput.value);
    }); 

// Event Listeners
searchBtn.addEventListener("click", () => {
    checkWeather(cityInput.value);
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(cityInput.value);
    }
});

const stateSelect = document.querySelector("#state-select");
stateSelect.addEventListener("change", (e) => {
    checkWeather(e.target.value);
});

// Initialize
updateDate();
checkWeather("Lagos");
