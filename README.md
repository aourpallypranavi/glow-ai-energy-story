# glow-ai-energy-story
GLOW reveals AI's hidden energy cost through a beautiful particle whose 5-year lifespan dims with wasteful prompts. Five interactive scenes from personal to global scale show real impact. Research-based: 99% energy reduction possible through optimization. Emotional storytelling drives behavioral change, not guilt.

## Cloud Coverage Visualization

An interactive p5.js visualization demonstrating atmospheric cloud coverage using particle systems, temperature gradients, and organic wind patterns.

### Features

- **Particle System**: Up to 3,000 dynamic particles representing cloud moisture and density
- **Temperature Gradients**: Warm-to-cool color mapping (orange/red → yellow → blue)
- **Organic Wind Motion**: Perlin noise-based wind fields with turbulence
- **Interactive Controls**: Real-time adjustment of density, wind speed, temperature, and turbulence
- **Weather Regions**: Four dynamic systems (low pressure, warm front, cold front, cirrus clouds)

### Quick Start

1. Open `index.html` in a modern web browser
2. Use the control panel to adjust atmospheric parameters
3. Click anywhere to create particle bursts
4. Press 'W' to toggle wind field, 'R' to reset, 'S' to save screenshot

### Technical Details

See [VISUALIZATION.md](VISUALIZATION.md) for complete technical documentation.

### Files

- `index.html` - Main visualization page with UI controls
- `sketch.js` - p5.js main sketch and rendering logic
- `particle.js` - CloudParticle and WindField classes
- `cloudData.js` - Cloud data generator and weather systems
- `VISUALIZATION.md` - Technical documentation
