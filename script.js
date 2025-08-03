// my garden simulator - finally got this working!
var flowerCount = 0;
var currentSeason = 'spring';
var waterCount = 0;
var waterLevel = 100;
var gardenHealth = 85; // start with decent health
var weather = 'sunny';
var timeSpent = 0;
var clicks = 0;

var flowerTypes = {
    rose: '🌹',
    sunflower: '🌻', 
    tulip: '🌷',
    daisy: '🌼'
};

var gardenSpots = [];

// this took me forever to figure out
function makeGarden() {
    var garden = document.getElementById('garden-grid');
    if (garden) {
        garden.innerHTML = '';
        gardenSpots = [];
        
        // make 48 spots
        for (var i = 0; i < 48; i++) {
            var spot = document.createElement('div');
            spot.className = 'garden-spot';
            spot.id = 'spot' + i;
            spot.onclick = function() {
                plantFlower(this);
            };
            garden.appendChild(spot);
            gardenSpots.push({empty: true, flower: null});
        }
    }
}

function plantFlower(clickedSpot) {
    if (clickedSpot.classList.contains('planted')) {
        return; // already has something
    }
    
    var flowerType = document.getElementById('flower-type').value;
    var spotIndex = parseInt(clickedSpot.id.replace('spot', ''));
    
    clickedSpot.innerHTML = flowerTypes[flowerType];
    clickedSpot.classList.add('planted');
    clickedSpot.style.animation = 'grow 0.5s';
    
    gardenSpots[spotIndex] = {empty: false, flower: flowerType};
    flowerCount++;
    
    document.getElementById('flower-count').innerHTML = flowerCount;
    
    // add some health when planting
    gardenHealth += 2;
    if (gardenHealth > 100) gardenHealth = 100;
    updateHealth();
}

function growFlowers() {
    var plants = document.querySelectorAll('.planted');
    
    // make them bigger one by one
    for (var i = 0; i < plants.length; i++) {
        setTimeout(function(plant) {
            plant.style.fontSize = '2.5rem';
            plant.style.transform = 'scale(1.2)';
            
            setTimeout(function() {
                plant.style.fontSize = '1.5rem';
                plant.style.transform = 'scale(1)';
            }, 600);
        }, i * 100, plants[i]);
    }
}

function switchSeason() {
    var seasons = ['spring', 'summer', 'autumn', 'winter'];
    var currentIndex = -1;
    
    for (var i = 0; i < seasons.length; i++) {
        if (seasons[i] == currentSeason) {
            currentIndex = i;
            break;
        }
    }
    
    var nextIndex = (currentIndex + 1) % seasons.length;
    currentSeason = seasons[nextIndex];
    
    // change background based on season
    if (currentSeason == 'spring') {
        document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    } else if (currentSeason == 'summer') {
        document.body.style.background = 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)';
    } else if (currentSeason == 'autumn') {
        document.body.style.background = 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)';
    } else {
        document.body.style.background = 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)';
    }
    
    document.getElementById('current-season').innerHTML = currentSeason;
    
    // winter makes plants look sad
    var plants = document.querySelectorAll('.planted');
    if (currentSeason == 'winter') {
        for (var i = 0; i < plants.length; i++) {
            plants[i].style.filter = 'grayscale(50%)';
            plants[i].style.opacity = '0.7';
        }
        gardenHealth -= 10;
    } else {
        for (var i = 0; i < plants.length; i++) {
            plants[i].style.filter = '';
            plants[i].style.opacity = '1';
        }
        if (currentSeason == 'spring') {
            gardenHealth += 5;
        }
    }
    
    if (gardenHealth > 100) gardenHealth = 100;
    if (gardenHealth < 0) gardenHealth = 0;
    updateHealth();
}

function clearGarden() {
    var spots = document.querySelectorAll('.garden-spot');
    
    for (var i = 0; i < spots.length; i++) {
        spots[i].innerHTML = '';
        spots[i].className = 'garden-spot';
        spots[i].style.filter = '';
        spots[i].style.opacity = '';
        spots[i].style.fontSize = '';
        spots[i].style.transform = '';
        spots[i].style.animation = '';
    }
    
    flowerCount = 0;
    gardenSpots = [];
    for (var i = 0; i < 48; i++) {
        gardenSpots.push({empty: true, flower: null});
    }
    
    document.getElementById('flower-count').innerHTML = flowerCount;
}

function waterPlants() {
    if (waterLevel <= 0) {
        showStatus('No water left! Tank is empty!', '#ff6b6b');
        return;
    }
    
    waterCount++;
    waterLevel -= 12;
    if (waterLevel < 0) waterLevel = 0;
    
    gardenHealth += 8;
    if (gardenHealth > 100) gardenHealth = 100;
    
    updateWater();
    updateHealth();
    showStatus('Plants got watered! They look happy now 💧', '#48dbfb');
    
    // make plants sparkle when watered
    var plants = document.querySelectorAll('.planted');
    for (var i = 0; i < plants.length; i++) {
        plants[i].style.filter = 'brightness(1.3) drop-shadow(0 0 10px cyan)';
        setTimeout(function(plant) {
            plant.style.filter = '';
        }, 1500, plants[i]);
    }
}

function changeWeather(newWeather) {
    weather = newWeather;
    document.getElementById('current-weather').innerHTML = weather;
    
    if (weather == 'sunny') {
        document.body.style.background = 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)';
        gardenHealth += 10;
        waterLevel -= 3; // sun dries things out
        showStatus('☀️ Beautiful sunny day! Plants are photosynthesizing!', '#fcb69f');
    } else if (weather == 'rainy') {
        document.body.style.background = 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)';
        gardenHealth += 3;
        waterLevel += 20; // free water!
        showStatus('🌧️ Its raining! Free water for everyone!', '#48dbfb');
    } else if (weather == 'cloudy') {
        document.body.style.background = 'linear-gradient(135deg, #c3ec52 0%, #0ba360 100%)';
        gardenHealth -= 2;
        waterLevel += 5;
        showStatus('☁️ Cloudy day... plants are just chilling', '#a4b0be');
    }
    
    // keep values in bounds
    if (gardenHealth > 100) gardenHealth = 100;
    if (gardenHealth < 0) gardenHealth = 0;
    if (waterLevel > 100) waterLevel = 100;
    if (waterLevel < 0) waterLevel = 0;
    
    updateHealth();
    updateWater();
}

function checkPlant(event) {
    event.preventDefault();
    
    var input = document.getElementById('plant-name');
    var result = document.getElementById('health-result');
    var plantName = input.value.toLowerCase().trim();
    
    if (plantName == '') {
        result.innerHTML = 'Type something first!';
        result.style.color = '#ff6b6b';
        return;
    }
    
    var message = '';
    var color = '#333';
    
    // check what plant they typed
    if (plantName.indexOf('rose') >= 0) {
        message = '🌹 Your roses look amazing! They love water and morning sun. Pro tip: deadhead the old blooms!';
        color = '#ff6b6b';
    } else if (plantName.indexOf('sunflower') >= 0) {
        message = '🌻 Sunflowers are growing tall! Did you know they can reach 12 feet? They always face the sun!';
        color = '#feca57';
    } else if (plantName.indexOf('tulip') >= 0) {
        message = '🌷 Tulips are elegant! They come from Holland and prefer cool weather. Plant bulbs in fall!';
        color = '#ff9ff3';
    } else if (plantName.indexOf('daisy') >= 0) {
        message = '🌼 Daisies are super hardy! They bloom all season and attract butterflies. Easy to grow!';
        color = '#fff';
        result.style.background = '#f0f0f0';
    } else {
        message = 'Hmm, I dont know that plant. Try rose, sunflower, tulip, or daisy!';
        color = '#a4b0be';
    }
    
    result.innerHTML = message;
    result.style.color = color;
    input.value = '';
}

function gardenPersonality() {
    var nameInput = document.getElementById('name-input');
    var resultDiv = document.getElementById('gardener-result');
    var name = nameInput.value.trim();
    
    if (name == '') {
        resultDiv.innerHTML = 'Enter your name first!';
        resultDiv.style.color = '#ff6b6b';
        return;
    }
    
    // use name length to pick personality
    var personalities = [
        'Green Thumb Master - You have natural plant magic!',
        'Garden Scientist - You research everything about plants!', 
        'Creative Gardener - You make artistic garden designs!',
        'Eco Warrior - You love organic and sustainable gardening!',
        'Zen Gardener - Gardening brings you inner peace!',
        'Plant Collector - You want to grow every plant possible!',
        'Community Gardener - You love sharing gardening with others!'
    ];
    
    var index = name.length % personalities.length;
    var personality = personalities[index];
    
    resultDiv.innerHTML = 'Hey ' + name + '! You are a: <strong>' + personality + '</strong>';
    resultDiv.style.color = '#667eea';
    nameInput.value = '';
}

function showRandomFact() {
    var facts = [
        "Sunflowers can clean radioactive soil!",
        "Roses have been around for 35 million years!",
        "A strawberry isnt actually a berry, but a banana is!",
        "Plants can communicate through underground fungal networks!",
        "Tulips were once more valuable than gold!",
        "Some bamboo species can grow 3 feet in 24 hours!",
        "Vanilla comes from orchid pods!",
        "Coffee plants produce white flowers that smell like jasmine!"
    ];
    
    var randomFact = facts[Math.floor(Math.random() * facts.length)];
    var display = document.getElementById('fun-fact-display');
    
    if (display) {
        display.innerHTML = randomFact;
        display.style.background = 'rgba(102, 126, 234, 0.1)';
        display.style.padding = '15px';
        display.style.borderRadius = '10px';
    }
}

// timer stuff
function startTimer() {
    setInterval(function() {
        timeSpent++;
        var timeElement = document.getElementById('time-counter');
        if (timeElement) {
            timeElement.innerHTML = timeSpent;
        }
    }, 1000);
}

function trackClicks() {
    document.addEventListener('click', function() {
        clicks++;
        var clickElement = document.getElementById('click-counter');
        if (clickElement) {
            clickElement.innerHTML = clicks;
        }
    });
}

// this was the buggy function! finally fixed it
function updateHealth() {
    var healthElement = document.getElementById('garden-health');
    var healthBar = document.getElementById('health-fill');
    
    if (!healthElement || !healthBar) return;
    
    var status = 'Poor';
    var color = '#ff6b6b';
    
    // fixed the logic here - was totally broken before
    if (gardenHealth >= 90) {
        status = 'Excellent';
        color = '#0abde3';
    } else if (gardenHealth >= 70) {
        status = 'Very Good'; 
        color = '#48dbfb';
    } else if (gardenHealth >= 50) {
        status = 'Good';
        color = '#feca57';
    } else if (gardenHealth >= 30) {
        status = 'Fair';
        color = '#ff9ff3';
    }
    
    healthElement.innerHTML = status;
    healthElement.style.color = color;
    healthBar.style.width = gardenHealth + '%';
}

function updateWater() {
    var countEl = document.getElementById('water-count');
    var percentEl = document.getElementById('water-percentage');
    var fillEl = document.getElementById('water-fill');
    
    if (countEl) countEl.innerHTML = waterCount;
    if (percentEl) percentEl.innerHTML = waterLevel;
    if (fillEl) fillEl.style.height = waterLevel + '%';
}

function showStatus(message, color) {
    var statusEl = document.getElementById('care-garden');
    if (statusEl) {
        statusEl.innerHTML = message;
        statusEl.style.borderColor = color;
        statusEl.style.color = color;
    }
}

// set up all the buttons and stuff
window.onload = function() {
    makeGarden();
    startTimer();
    trackClicks();
    updateHealth();
    updateWater();
    
    // hook up all the buttons
    var growBtn = document.getElementById('grow-flowers');
    if (growBtn) growBtn.onclick = growFlowers;
    
    var seasonBtn = document.getElementById('change-season'); 
    if (seasonBtn) seasonBtn.onclick = switchSeason;
    
    var clearBtn = document.getElementById('clear-garden');
    if (clearBtn) clearBtn.onclick = clearGarden;
    
    var waterBtn = document.getElementById('water-plants');
    if (waterBtn) waterBtn.onclick = waterPlants;
    
    var sunBtn = document.getElementById('sunny-weather');
    if (sunBtn) sunBtn.onclick = function() { changeWeather('sunny'); };
    
    var rainBtn = document.getElementById('rainy-weather');
    if (rainBtn) rainBtn.onclick = function() { changeWeather('rainy'); };
    
    var cloudBtn = document.getElementById('cloudy-weather');
    if (cloudBtn) cloudBtn.onclick = function() { changeWeather('cloudy'); };
    
    var healthForm = document.getElementById('health-form');
    if (healthForm) healthForm.onsubmit = checkPlant;
    
    var factBtn = document.getElementById('fun-facts-btn');
    if (factBtn) factBtn.onclick = showRandomFact;
    
    // this is for the personality test
    window.tellMeAboutGardening = gardenPersonality;
};

// add the grow animation
var style = document.createElement('style');
style.innerHTML = `
    @keyframes grow {
        0% { transform: scale(0); }
        50% { transform: scale(1.3); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);