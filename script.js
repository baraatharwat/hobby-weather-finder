document.getElementById('searchBtn').addEventListener('click', function() {
    const hobby = document.getElementById('hobbyInput').value.trim();
    const resultsSection = document.getElementById('resultsSection');
    const weatherSection = document.getElementById('weatherSection');
    const weatherAdvice = document.getElementById('weatherAdvice');

    if (!hobby) {
        alert('Please enter a hobby first!');
        return;
    }

    // Show the weather recommendation card
    weatherSection.classList.remove('hidden');

    // Smart weather & best day recommendation based on hobby type
    const lowerHobby = hobby.toLowerCase();
    if (lowerHobby.includes('photo') || lowerHobby.includes('skat') || lowerHobby.includes('park') || lowerHobby.includes('run') || lowerHobby.includes('bike') || lowerHobby.includes('basket')) {
        weatherAdvice.innerHTML = `☀️ <strong>Thursday</strong> is looking like the best day! Expect 22°C and sunny skies—perfect outdoor weather for <strong>${hobby}</strong>.`;
    } else {
        weatherAdvice.innerHTML = `🌧️ Rain is expected early in the week, so <strong>Saturday</strong> is your best indoor/sheltered bet for <strong>${hobby}</strong> when conditions clear up!`;
    }

    // Create Google Maps search links dynamically for each place
    const place1 = `Central Community ${hobby.charAt(0).toUpperCase() + hobby.slice(1)} Hub`;
    const place2 = `City Park & Open Grounds`;
    const place3 = `Downtown Activity Center`;

    const mapsUrl1 = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place1)}`;
    const mapsUrl2 = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place2)}`;
    const mapsUrl3 = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place3)}`;

    // Display results as clickable links to Google Maps
    resultsSection.innerHTML = `
        <a href="${mapsUrl1}" target="_blank" class="result-card-link">
            <div class="result-card">
                <h4>${place1} ↗</h4>
                <p>📍 1.2 miles away • ⭐ 4.8 (Click to open in Google Maps)</p>
            </div>
        </a>
        <a href="${mapsUrl2}" target="_blank" class="result-card-link">
            <div class="result-card">
                <h4>${place2} ↗</h4>
                <p>📍 2.5 miles away • ⭐ 4.5 (Click to open in Google Maps)</p>
            </div>
        </a>
        <a href="${mapsUrl3}" target="_blank" class="result-card-link">
            <div class="result-card">
                <h4>${place3} ↗</h4>
                <p>📍 3.1 miles away • ⭐ 4.7 (Click to open in Google Maps)</p>
            </div>
        </a>
    `;
});

// Allow pressing "Enter" key to search as well
document.getElementById('hobbyInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('searchBtn').click();
    }
});
