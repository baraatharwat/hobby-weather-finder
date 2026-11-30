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

    // Simulate smart weather & best day recommendation based on hobby type
    const lowerHobby = hobby.toLowerCase();
    if (lowerHobby.includes('photo') || lowerHobby.includes('skat') || lowerHobby.includes('park') || lowerHobby.includes('run') || lowerHobby.includes('biket') || lowerHobby.includes('basket')) {
        weatherAdvice.innerHTML = `☀️ <strong>Thursday</strong> is looking like the best day! Expect 22°C and sunny skies—perfect outdoor weather for <strong>${hobby}</strong>.`;
    } else {
        weatherAdvice.innerHTML = `🌧️ Rain is expected early in the week, so <strong>Saturday</strong> is your best indoor/sheltered bet for <strong>${hobby}</strong> when conditions clear up!`;
    }

    // Simulate local search results
    resultsSection.innerHTML = `
        <div class="result-card">
            <h4>Central Community ${hobby.charAt(0).toUpperCase() + hobby.slice(1)} Hub</h4>
            <p>📍 1.2 miles away • ⭐ 4.8 (Open today until 9:00 PM)</p>
        </div>
        <div class="result-card">
            <h4>City Park & Open Grounds</h4>
            <p>📍 2.5 miles away • ⭐ 4.5 (Great for outdoor sessions)</p>
        </div>
        <div class="result-card">
            <h4>Downtown Activity Center</h4>
            <p>📍 3.1 miles away • ⭐ 4.7 (Equipment rentals & expert coaching available)</p>
        </div>
    `;
});

// Allow pressing "Enter" key to search as well
document.getElementById('hobbyInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('searchBtn').click();
    }
});
