# My Virtual Garden Simulator

This is my garden website I made for my web development class! It's a virtual garden where you can plant different flowers, water them, change the weather, and take care of your plants.

## What It Does

You can do lots of cool stuff with this garden:

- **Plant flowers** - click on the green squares to plant roses, sunflowers, tulips, or daisies
- **Watch them grow** - use the grow button to make your flowers bigger
- **Change seasons** - switch between spring, summer, autumn, and winter
- **Control weather** - make it sunny, rainy, or cloudy (each affects your plants differently!)
- **Water your plants** - keep track of your water tank and make sure plants stay healthy
- **Check plant health** - type in a plant name to get tips about taking care of it
- **Take a personality quiz** - find out what kind of gardener you are!

## How to Use It

1. Open `index.html` in your web browser
2. Pick what flower you want to plant from the dropdown
3. Click on the green squares in the garden area to plant flowers
4. Try the different buttons to see what happens!
5. Go to the "Take Care of Plants" page to water them and change the weather

## Files in This Project

- `index.html` - Main page where you plant flowers
- `garden.html` - Care page where you water plants and control weather  
- `style.css` - All the styling and colors
- `script.js` - JavaScript code that makes everything work
- `README.md` - This file explaining everything

## Cool Features I Added

- **Session tracker** - counts how long you've been on the page and how many times you clicked
- **Random garden facts** - click the button to learn cool plant facts!
- **Health system** - your garden's health changes based on what you do
- **Water tank** - runs out when you water plants, refills when it rains
- **Season effects** - plants look different in winter vs summer
- **Plant database** - knows facts about different flower types
- **Personality test** - uses your name to determine your gardening style

## What I Learned

Making this project taught me:
- How to use JavaScript to make interactive websites
- CSS styling with gradients and animations
- DOM manipulation and event handling
- Form validation and user input
- Grid layouts for the garden
- Local state management

## Problems I Had to Fix

- The health system was totally broken at first (always said "Poor") - took me forever to figure out the logic was backwards
- Getting the garden grid to look right on mobile was tricky
- Making the animations smooth without being too fancy
- Balancing the water/health system so it's actually fun to play with

## How to Meet Assignment Requirements

This project has everything needed:

**2 HTML Pages:** ✅
- index.html (planting page)
- garden.html (care page)

**5+ HTML/CSS Features per page:** ✅
- Forms, buttons, grids, animations, hover effects, gradients, etc.

**3 JavaScript Functions per page:** ✅

**Page 1 (index.html):**
1. `plantFlower()` - handles clicking to plant (event listeners + DOM manipulation)
2. `switchSeason()` - changes seasons with visual effects (conditionals + styling via JS)  
3. `growFlowers()` - makes plants bigger with animation (variables + functions)

**Page 2 (garden.html):**
1. `waterPlants()` - water system with tank management (variables + functions)
2. `changeWeather()` - weather control with health effects (conditionals + styling via JS)
3. `checkPlant()` - plant health checker form (event listeners + DOM manipulation)

**User Interactions:** ✅
- Click to plant, button clicks, form submissions, live updates

## Credits

Made by me for my coding class! Spent way too much time on this but I'm pretty happy with how it turned out.

If you find any bugs or have suggestions, let me know!