# Cloud Coverage Visualization - Technical Documentation

## Overview

This p5.js visualization represents atmospheric cloud coverage using a sophisticated particle system that demonstrates:
- **Particle Systems** for cloud density representation
- **Temperature Gradients** from warm (orange/red) to cool (blue)
- **Organic Wind Motion** using Perlin noise and vector fields

## Features

### 1. Particle System
- Up to 3,000 dynamic particles representing cloud moisture
- Each particle has properties: position, velocity, temperature, and density
- Particles use soft glow effects for realistic cloud appearance
- Automatic particle lifecycle management

### 2. Temperature Gradient System
Five-color gradient mapping temperature to color:
- **Hot (40°C)**: Orange-red (#FF6B35)
- **Warm (20°C)**: Orange (#F7931E)
- **Mild (15°C)**: Yellow (#FDC500)
- **Cool (5°C)**: Light blue (#84E6F8)
- **Cold (-20°C)**: Blue (#4A90E2)

### 3. Wind Pattern System
- **Wind Field**: Perlin noise-based vector field for natural flow
- **Global Wind**: Rotating directional wind force
- **Turbulence**: Chaotic micro-movements simulating atmospheric turbulence
- **Organic Motion**: Each particle follows unique Perlin noise paths

### 4. Weather Regions
Four dynamic weather systems:
- **Low Pressure System**: High density, cool temperature, moderate wind
- **Warm Front**: Medium density, warm temperature, gentle wind
- **Cold Front**: Very high density, cold temperature, strong wind
- **High Altitude Cirrus**: Low density, very cold, fast wind

### 5. Interactive Controls
- **Cloud Density** (0-100%): Controls particle count
- **Wind Speed** (0-100%): Adjusts global wind force
- **Temperature** (-20°C to 40°C): Shifts temperature baseline
- **Turbulence** (0-100%): Controls chaotic movement intensity

## File Structure

```
glow-ai-energy-story/
├── index.html          # Main HTML file with UI
├── sketch.js           # Main p5.js sketch and setup
├── particle.js         # CloudParticle and WindField classes
├── cloudData.js        # CloudDataGenerator and data
└── VISUALIZATION.md    # This documentation
```

## How It Works

### Particle Behavior
1. **Initialization**: Particles spawn at random positions with properties from the cloud data
2. **Force Application**: Each frame, particles receive:
   - Wind field force (location-based)
   - Global wind force (time-based rotation)
   - Turbulence force (Perlin noise)
3. **Movement**: Forces accumulate into acceleration → velocity → position
4. **Rendering**: Multi-layer glow effect with temperature-based coloring

### Wind Field Algorithm
```javascript
// Perlin noise generates smooth, organic flow patterns
angle = noise(x, y, time) * TWO_PI * 2
windVector = Vector.fromAngle(angle) * windSpeed
```

### Temperature Mapping
```javascript
// Linear interpolation between gradient stops
t = map(temperature, -20, 40, 0, 1)
color = lerp(colorStops[i], colorStops[i+1], t)
```

## Keyboard Shortcuts

- **W**: Toggle wind field visualization
- **R**: Reset all controls to default
- **S**: Save screenshot (PNG)

## Mouse Interaction

- **Click**: Create particle burst at mouse position (50 particles)

## Technical Specifications

- **Framework**: p5.js 1.7.0
- **Particle Count**: 0-3,000 (dynamic)
- **Frame Rate**: 60 FPS target
- **Wind Field Resolution**: 20px grid
- **Canvas**: Responsive (fullscreen)

## Performance Optimization

- Particle pooling for efficient memory usage
- Wind field uses coarse grid (20px) for performance
- Efficient color calculations with lerp
- Edge wrapping instead of particle respawning

## Integration with GLOW Project

This visualization aligns with the GLOW energy story by:
- Demonstrating complex environmental systems
- Using particle lifespan metaphor (similar to GLOW particle)
- Showing interconnected atmospheric patterns
- Visualizing invisible environmental data
- Creating emotional connection through beauty

## Future Enhancements

Potential additions:
- Real weather API integration (OpenWeatherMap, NOAA)
- Time-lapse playback of historical data
- Multiple viewing layers (altitude levels)
- Climate change impact scenarios
- Energy cost calculator for cloud computing (metaphor)

## Browser Compatibility

Tested and optimized for:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Credits

Created for the GLOW AI Energy Story project.
Built with p5.js by the Processing Foundation.

## License

Part of the GLOW project. See main README for details.
