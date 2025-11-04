# Scroll Animation - Fade In & Move Up

A lightweight, performant scroll animation library that creates beautiful fade-in and move-up effects when elements enter the viewport.

## Features

- ✨ **Smooth Animations**: Elements fade in and move up elegantly as they enter the viewport
- 🚀 **Performance Optimized**: Uses Intersection Observer API for efficient scroll detection
- 📱 **Responsive**: Works perfectly on all screen sizes and devices
- ⚡ **Lightweight**: Pure vanilla JavaScript with no dependencies
- 🎨 **Customizable**: Easy to adjust timing, distance, and easing functions
- ♿ **Accessible**: Respects `prefers-reduced-motion` for users who prefer less motion
- 🌐 **Browser Compatible**: Works in all modern browsers with graceful fallbacks

## Demo

Open `index.html` in your browser to see the scroll animations in action.

## Usage

### Basic Implementation

1. Add the `animate-on-scroll` class to any element you want to animate:

```html
<div class="animate-on-scroll">
    <h2>Your Content</h2>
    <p>This will fade in and move up when scrolled into view.</p>
</div>
```

2. Include the CSS and JavaScript files:

```html
<link rel="stylesheet" href="styles.css">
<script src="script.js"></script>
```

### Custom Delays

Add staggered animations with the `data-delay` attribute (in milliseconds):

```html
<div class="animate-on-scroll" data-delay="100">
    <h2>Delayed Animation</h2>
</div>

<div class="animate-on-scroll" data-delay="200">
    <h2>More Delayed Animation</h2>
</div>
```

### Configuration Options

Customize the scroll animator by modifying the initialization options in `script.js`:

```javascript
const scrollAnimator = new ScrollAnimator({
    threshold: 0.15,              // Percentage of element visible before triggering (0-1)
    rootMargin: '0px 0px -100px 0px', // Margin around viewport for early/late triggering
    animateOnce: true             // Whether to animate only once or every time element enters viewport
});
```

## Customization

### Animation Properties

Modify the animation in `styles.css`:

```css
.animate-on-scroll {
    opacity: 0;
    transform: translateY(50px);  /* Distance to move up from */
    transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}

.animate-on-scroll.visible {
    opacity: 1;
    transform: translateY(0);
}
```

### Timing Functions

Available CSS easing functions:
- `ease-out` (default) - Starts fast, ends slow
- `ease-in` - Starts slow, ends fast
- `ease-in-out` - Slow start and end
- `linear` - Constant speed
- `cubic-bezier(n,n,n,n)` - Custom timing

## Browser Support

- Chrome/Edge 51+
- Firefox 55+
- Safari 12.1+
- Opera 38+

For older browsers, the script includes a fallback that immediately shows all elements.

## Accessibility

The animation respects the `prefers-reduced-motion` media query, ensuring users who prefer reduced motion see content without animations.

## Files

- `index.html` - Demo page with multiple animated sections
- `styles.css` - Styling and animation definitions
- `script.js` - Intersection Observer implementation

## License

MIT License - Feel free to use in your projects!

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.