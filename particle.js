// Particle class for cloud visualization
class CloudParticle {
    constructor(x, y, temp, density) {
        this.pos = createVector(x, y);
        this.vel = createVector(random(-0.5, 0.5), random(-0.5, 0.5));
        this.acc = createVector(0, 0);
        this.temp = temp; // Temperature in Celsius
        this.density = density; // 0-1 cloud density
        this.size = random(3, 8) * density;
        this.alpha = map(density, 0, 1, 50, 180);
        this.lifespan = 255;
        this.maxSpeed = 2;

        // Noise offset for organic movement
        this.noiseOffsetX = random(1000);
        this.noiseOffsetY = random(1000);
        this.noiseScale = 0.005;
    }

    applyForce(force) {
        this.acc.add(force);
    }

    // Get color based on temperature
    getColor() {
        // Temperature gradient from hot (red/orange) to cold (blue)
        let t = map(this.temp, -20, 40, 0, 1);
        t = constrain(t, 0, 1);

        let colors = [
            { r: 255, g: 107, b: 53 },  // Hot: Orange-red
            { r: 247, g: 147, b: 30 },  // Warm: Orange
            { r: 253, g: 197, b: 0 },   // Mild: Yellow
            { r: 132, g: 230, b: 248 }, // Cool: Light blue
            { r: 74, g: 144, b: 226 }   // Cold: Blue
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

        return color(r, g, b, this.alpha);
    }

    // Update particle with wind and turbulence
    update(windForce, turbulence, timeScale) {
        // Apply wind force
        this.applyForce(windForce);

        // Add organic Perlin noise motion
        let noiseX = noise(this.noiseOffsetX + frameCount * 0.01 * timeScale) - 0.5;
        let noiseY = noise(this.noiseOffsetY + frameCount * 0.01 * timeScale) - 0.5;
        let noiseForce = createVector(noiseX, noiseY).mult(turbulence);
        this.applyForce(noiseForce);

        // Update velocity and position
        this.vel.add(this.acc);
        this.vel.limit(this.maxSpeed);
        this.pos.add(this.vel);
        this.acc.mult(0);

        // Wrap around edges
        if (this.pos.x < 0) this.pos.x = width;
        if (this.pos.x > width) this.pos.x = 0;
        if (this.pos.y < 0) this.pos.y = height;
        if (this.pos.y > height) this.pos.y = 0;
    }

    // Display the particle
    display() {
        noStroke();
        fill(this.getColor());

        // Draw particle with soft glow effect
        for (let i = 3; i > 0; i--) {
            let alpha = map(i, 0, 3, 0, this.alpha);
            let size = this.size * (1 + i * 0.3);
            fill(this.getColor().levels[0], this.getColor().levels[1],
                 this.getColor().levels[2], alpha / (i + 1));
            ellipse(this.pos.x, this.pos.y, size);
        }
    }

    // Check if particle is still alive
    isDead() {
        return this.lifespan < 0;
    }
}

// Wind field class for complex wind patterns
class WindField {
    constructor(cols, rows) {
        this.cols = cols;
        this.rows = rows;
        this.resolution = 20;
        this.field = [];
        this.zoff = 0;

        this.init();
    }

    init() {
        let yoff = 0;
        for (let y = 0; y < this.rows; y++) {
            let xoff = 0;
            let row = [];
            for (let x = 0; x < this.cols; x++) {
                let angle = noise(xoff, yoff, this.zoff) * TWO_PI * 2;
                let v = p5.Vector.fromAngle(angle);
                v.setMag(0.1);
                row.push(v);
                xoff += 0.1;
            }
            this.field.push(row);
            yoff += 0.1;
        }
    }

    update(windSpeed) {
        let yoff = 0;
        for (let y = 0; y < this.rows; y++) {
            let xoff = 0;
            for (let x = 0; x < this.cols; x++) {
                let angle = noise(xoff, yoff, this.zoff) * TWO_PI * 2;
                let v = p5.Vector.fromAngle(angle);
                v.setMag(windSpeed);
                this.field[y][x] = v;
                xoff += 0.1;
            }
            yoff += 0.1;
        }
        this.zoff += 0.01;
    }

    lookup(x, y) {
        let col = floor(constrain(x / this.resolution, 0, this.cols - 1));
        let row = floor(constrain(y / this.resolution, 0, this.rows - 1));
        return this.field[row][col].copy();
    }

    display() {
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                let v = this.field[y][x];
                push();
                translate(x * this.resolution, y * this.resolution);
                rotate(v.heading());
                stroke(255, 30);
                strokeWeight(1);
                line(0, 0, this.resolution * 0.5, 0);
                pop();
            }
        }
    }
}
