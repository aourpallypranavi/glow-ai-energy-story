// Main p5.js sketch for cloud coverage visualization
let particles = [];
let windField;
let cloudData;

// Control parameters
let densityControl = 0.75;
let windSpeedControl = 0.5;
let temperatureControl = 15;
let turbulenceControl = 0.3;

// Visual settings
let maxParticles = 3000;
let showWindField = false;

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight);
    canvas.parent('canvas-container');

    // Initialize wind field
    let cols = floor(width / 20);
    let rows = floor(height / 20);
    windField = new WindField(cols, rows);

    // Initialize cloud data generator
    cloudData = new CloudDataGenerator();

    // Initialize particles
    initializeParticles();

    // Set up UI controls
    setupControls();

    // Visual settings
    colorMode(RGB);
    frameRate(60);
}

function draw() {
    // Create atmospheric background
    drawBackground();

    // Update cloud data regions
    cloudData.update();

    // Update wind field
    let windSpeed = map(windSpeedControl, 0, 1, 0.05, 0.3);
    windField.update(windSpeed);

    // Calculate global wind force
    let windAngle = frameCount * 0.01;
    let globalWind = createVector(cos(windAngle), sin(windAngle));
    globalWind.mult(windSpeedControl * 0.5);

    // Update and display particles
    for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];

        // Get local wind from field
        let wind = windField.lookup(p.pos.x, p.pos.y);
        wind.add(globalWind);

        // Update particle with wind and turbulence
        p.update(wind, turbulenceControl, 1.0);
        p.display();

        // Remove dead particles
        if (p.isDead()) {
            particles.splice(i, 1);
        }
    }

    // Maintain particle count based on density
    let targetCount = floor(maxParticles * densityControl);
    while (particles.length < targetCount) {
        addParticle();
    }

    // Remove excess particles
    while (particles.length > targetCount) {
        particles.pop();
    }

    // Optional: Display wind field
    if (showWindField) {
        windField.display();
    }

    // Display region indicators (subtle)
    displayRegions();
}

function drawBackground() {
    // Create atmospheric gradient background
    let c1 = color(10, 15, 30);  // Deep blue-black
    let c2 = color(25, 35, 60);  // Mid blue
    let c3 = color(40, 50, 80);  // Lighter blue

    for (let y = 0; y < height; y++) {
        let inter1 = map(y, 0, height / 2, 0, 1);
        let inter2 = map(y, height / 2, height, 0, 1);

        let c;
        if (y < height / 2) {
            c = lerpColor(c1, c2, inter1);
        } else {
            c = lerpColor(c2, c3, inter2);
        }

        stroke(c);
        line(0, y, width, y);
    }
}

function initializeParticles() {
    particles = [];
    let count = floor(maxParticles * densityControl);

    for (let i = 0; i < count; i++) {
        addParticle();
    }
}

function addParticle() {
    let x = random(width);
    let y = random(height);

    // Get cloud properties at this location
    let props = cloudData.getPropertiesAt(x, y, width, height);

    // Adjust temperature based on control
    let temp = props.temperature + (temperatureControl - 15);

    let p = new CloudParticle(x, y, temp, props.density);
    particles.push(p);
}

function displayRegions() {
    // Draw subtle indicators for weather regions
    let regions = cloudData.getRegions();

    noFill();
    strokeWeight(1);

    for (let region of regions) {
        let x = region.centerX * width;
        let y = region.centerY * height;
        let r = region.radius * min(width, height);

        // Temperature-based color
        let tempColor = getTemperatureColor(region.temperature);
        stroke(tempColor.levels[0], tempColor.levels[1], tempColor.levels[2], 30);

        ellipse(x, y, r * 2);

        // Region label (very subtle)
        fill(255, 255, 255, 50);
        noStroke();
        textSize(10);
        textAlign(CENTER);
        text(region.name, x, y - r - 10);
    }
}

function getTemperatureColor(temp) {
    let t = map(temp, -20, 40, 0, 1);
    t = constrain(t, 0, 1);

    let colors = [
        { r: 255, g: 107, b: 53 },
        { r: 247, g: 147, b: 30 },
        { r: 253, g: 197, b: 0 },
        { r: 132, g: 230, b: 248 },
        { r: 74, g: 144, b: 226 }
    ];

    let idx = t * (colors.length - 1);
    let i1 = floor(idx);
    let i2 = ceil(idx);
    let t2 = idx - i1;

    let c1 = colors[i1];
    let c2 = colors[i2];

    let r = lerp(c1.r, c2.r, t2);
    let g = lerp(c1.g, c2.g, t2);
    let b = lerp(c1.b, c2.b, t2);

    return color(r, g, b);
}

function setupControls() {
    // Density control
    let densitySlider = select('#density');
    densitySlider.input(() => {
        densityControl = densitySlider.value() / 100;
        select('#density-val').html(densitySlider.value() + '%');
    });

    // Wind speed control
    let windSlider = select('#wind');
    windSlider.input(() => {
        windSpeedControl = windSlider.value() / 100;
        select('#wind-val').html(windSlider.value() + '%');
    });

    // Temperature control
    let tempSlider = select('#temperature');
    tempSlider.input(() => {
        temperatureControl = parseFloat(tempSlider.value());
        select('#temp-val').html(temperatureControl + '°C');
    });

    // Turbulence control
    let turbSlider = select('#turbulence');
    turbSlider.input(() => {
        turbulenceControl = turbSlider.value() / 100;
        select('#turb-val').html(turbSlider.value() + '%');
    });
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);

    // Reinitialize wind field with new dimensions
    let cols = floor(width / 20);
    let rows = floor(height / 20);
    windField = new WindField(cols, rows);
}

// Keyboard shortcuts
function keyPressed() {
    if (key === 'w' || key === 'W') {
        showWindField = !showWindField;
    }

    if (key === 'r' || key === 'R') {
        // Reset to default values
        densityControl = 0.75;
        windSpeedControl = 0.5;
        temperatureControl = 15;
        turbulenceControl = 0.3;

        select('#density').value(75);
        select('#wind').value(50);
        select('#temperature').value(15);
        select('#turbulence').value(30);

        select('#density-val').html('75%');
        select('#wind-val').html('50%');
        select('#temp-val').html('15°C');
        select('#turb-val').html('30%');
    }

    if (key === 's' || key === 'S') {
        // Save screenshot
        saveCanvas('cloud-coverage-' + Date.now(), 'png');
    }
}

// Mouse interaction - add particle burst
function mousePressed() {
    for (let i = 0; i < 50; i++) {
        let x = mouseX + random(-30, 30);
        let y = mouseY + random(-30, 30);

        let props = cloudData.getPropertiesAt(x, y, width, height);
        let temp = props.temperature + (temperatureControl - 15);

        let p = new CloudParticle(x, y, temp, props.density);
        particles.push(p);
    }
}
