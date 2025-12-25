// Cloud coverage data generator
// Simulates realistic cloud coverage patterns based on weather data

class CloudDataGenerator {
    constructor() {
        this.regions = [];
        this.generateRegions();
    }

    // Generate different cloud regions with varying properties
    generateRegions() {
        this.regions = [
            {
                name: "Low Pressure System",
                centerX: 0.3,
                centerY: 0.4,
                radius: 0.25,
                density: 0.8,
                temperature: 5,
                windSpeed: 1.2,
                turbulence: 0.4
            },
            {
                name: "Warm Front",
                centerX: 0.7,
                centerY: 0.3,
                radius: 0.2,
                density: 0.6,
                temperature: 18,
                windSpeed: 0.8,
                turbulence: 0.2
            },
            {
                name: "Cold Front",
                centerX: 0.5,
                centerY: 0.7,
                radius: 0.18,
                density: 0.9,
                temperature: -5,
                windSpeed: 1.5,
                turbulence: 0.6
            },
            {
                name: "High Altitude Cirrus",
                centerX: 0.8,
                centerY: 0.6,
                radius: 0.15,
                density: 0.4,
                temperature: -15,
                windSpeed: 2.0,
                turbulence: 0.3
            }
        ];
    }

    // Get cloud properties at a specific location
    getPropertiesAt(x, y, canvasWidth, canvasHeight) {
        let normX = x / canvasWidth;
        let normY = y / canvasHeight;

        let totalDensity = 0;
        let totalTemp = 0;
        let totalWeight = 0;

        // Blend properties from all regions based on distance
        for (let region of this.regions) {
            let dx = normX - region.centerX;
            let dy = normY - region.centerY;
            let distance = sqrt(dx * dx + dy * dy);

            if (distance < region.radius) {
                let weight = 1 - (distance / region.radius);
                weight = pow(weight, 2); // Smooth falloff

                totalDensity += region.density * weight;
                totalTemp += region.temperature * weight;
                totalWeight += weight;
            }
        }

        // Add base atmosphere
        let baseDensity = 0.15;
        let baseTemp = 15;

        if (totalWeight > 0) {
            totalDensity /= totalWeight;
            totalTemp /= totalWeight;
        } else {
            totalDensity = baseDensity;
            totalTemp = baseTemp;
        }

        // Add some noise for variation
        totalDensity += noise(normX * 5, normY * 5) * 0.1;
        totalTemp += (noise(normX * 3, normY * 3) - 0.5) * 5;

        return {
            density: constrain(totalDensity, 0, 1),
            temperature: totalTemp
        };
    }

    // Update regions over time (simulate weather changes)
    update() {
        for (let region of this.regions) {
            // Slowly drift regions
            region.centerX += (noise(frameCount * 0.001, region.centerY * 10) - 0.5) * 0.001;
            region.centerY += (noise(region.centerX * 10, frameCount * 0.001) - 0.5) * 0.001;

            // Keep within bounds
            region.centerX = constrain(region.centerX, 0.1, 0.9);
            region.centerY = constrain(region.centerY, 0.1, 0.9);

            // Vary density slightly
            region.density += (noise(frameCount * 0.005 + region.centerX) - 0.5) * 0.01;
            region.density = constrain(region.density, 0.3, 1.0);
        }
    }

    // Get all regions for visualization
    getRegions() {
        return this.regions;
    }
}

// Historical cloud coverage data (simulated)
const historicalData = {
    timestamps: [
        "2024-01-01 00:00",
        "2024-01-01 03:00",
        "2024-01-01 06:00",
        "2024-01-01 09:00",
        "2024-01-01 12:00",
        "2024-01-01 15:00",
        "2024-01-01 18:00",
        "2024-01-01 21:00"
    ],
    avgCloudCover: [65, 72, 68, 55, 48, 52, 61, 70],
    avgTemperature: [5, 4, 3, 8, 12, 14, 11, 7],
    avgWindSpeed: [15, 18, 16, 12, 10, 11, 14, 17]
};
