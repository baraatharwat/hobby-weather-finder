document.getElementById('searchBtn').addEventListener('click', function() {
    const hobby = document.getElementById('hobbyInput').value.trim();
    const resultsSection = document.getElementById('resultsSection');
    const weatherSection = document.getElementById('weatherSection');
    const weatherAdvice = document.getElementById('weatherAdvice');

    if (!hobby) {
        alert('Please enter a hobby first!');
        return;
    }

    // Show loading state
    weatherSection.classList.remove('hidden');
    weatherAdvice.innerHTML = `⏳ Checking your local 7-day forecast for <strong>${hobby}</strong>...`;
    resultsSection.innerHTML = '';

    // Check if browser supports GPS location
    if (!navigator.geolocation) {
        weatherAdvice.innerHTML = "⚠️ Location isn't supported by your browser, showing general local searches.";
        renderSmartPlaces(hobby, null, null);
        return;
    }

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            try {
                // Fetch real 7-day forecast from Open-Meteo (free, no API key needed)
                const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weathercode,temperature_2m_max,precipitation_probability_max&timezone=auto`;
                const response = await fetch(weatherUrl);
                const data = await response.json();

                analyzeWeatherAndDisplay(hobby, data.daily);
            } catch (error) {
                weatherAdvice.innerHTML = `🌤️ Couldn't reach live weather servers right now, but here are the best local spots for <strong>${hobby}</strong>!`;
            }

            renderSmartPlaces(hobby, lat, lon);
        },
        () => {
            // If user blocks location access
            weatherAdvice.innerHTML = `📍 Enable location permissions in your browser for live weather! Showing local map searches for <strong>${hobby}</strong>:`;
            renderSmartPlaces(hobby, null, null);
        }
    );
});

function analyzeWeatherAndDisplay(hobby, daily) {
    const weatherAdvice = document.getElementById('weatherAdvice');
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    let bestDayIndex = 0;
    let highestScore = -999;

    // Score each of the next 7 days based on pleasant temperature (around 22-26°C) and low rain chance
    for (let i = 0; i < daily.time.length; i++) {
        const temp = daily.temperature_2m_max[i];
        const rainChance = daily.precipitation_probability_max[i] || 0;
        
        // Simple comfort score: penalize rain heavily and extreme heat/cold
        const tempComfort = 30 - Math.abs(24 - temp);
        const score = tempComfort - (rainChance * 0.8);

        if (score > highestScore) {
            highestScore = score;
            bestDayIndex = i;
        }
    }

    const bestDate = new Date(daily.time[bestDayIndex] + 'T00:00:00');
    const dayName = bestDayIndex === 0 ? 'Today' : daysOfWeek[bestDate.getDay()];
    const bestTemp = Math.round(daily.temperature_2m_max[bestDayIndex]);
    const bestRain = daily.precipitation_probability_max[bestDayIndex] || 0;

    weatherAdvice.innerHTML = `🌟 <strong>${dayName}</strong> is your best bet for <strong>${hobby}</strong>! Forecast calls for a high of <strong>${bestTemp}°C</strong> with only a <strong>${bestRain}%</strong> chance of rain.`;
}

function renderSmartPlaces(hobby, lat, lon) {
    const resultsSection = document.getElementById('resultsSection');
    const capitalizedHobby = hobby.charAt(0).toUpperCase() + hobby.slice(1);

    // Create 3 distinct, smart search angles for Google Maps
    const searchOptions = [
        {
            title: `Top Rated ${capitalizedHobby} Spots Nearby`,
            subtitle: `📍 Search highest-rated local venues & clubs for ${hobby}`,
            query: `${hobby} near me`
        },
        {
            title: `Best Outdoor Parks & Areas for ${capitalizedHobby}`,
            subtitle: `🌳 Open spaces, parks, and scenic spots suited for ${hobby}`,
            query: `best parks and outdoor places for ${hobby} near me`
        },
        {
            title: `${capitalizedHobby} Gear, Rentals & Classes`,
            subtitle: `🎒 Local shops, community centers, and beginner meetups`,
            query: `${hobby} club or lessons or shop near me`
        }
    ];

    resultsSection.innerHTML = searchOptions.map(option => {
        // If we have coordinates, center Google Maps right on the user's location
        const mapsUrl = lat && lon 
            ? `https://www.google.com/maps/search/${encodeURIComponent(option.query)}/@${lat},${lon},13z`
            : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(option.query)}`;

        return `
            <a href="${mapsUrl}" target="_blank" class="result-card-link">
                <div class="result-card">
                    <h4>${option.title} ↗</h4>
                    <p>${option.subtitle}</p>
                </div>
            </a>
        `;
    }).join('');
}

// Allow pressing "Enter" key to search
document.getElementById('hobbyInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('searchBtn').click();
    }
});
