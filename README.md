# Scroll Animation Library

A lightweight, performant JavaScript library for creating smooth scroll-triggered animations. Elements fade in and move up (or in other directions) as they enter the viewport, creating an engaging user experience.

## Features

- Fade in and move up animation when elements enter the screen
- Customizable animation timing, duration, and offset
- Multiple animation variants (left, right, top, scale, rotate)
- Uses Intersection Observer API for optimal performance
- Zero dependencies - pure vanilla JavaScript
- Responsive and works on all screen sizes
- Respects user's `prefers-reduced-motion` setting
- Lightweight and easy to integrate

## Demo

Open `index.html` in your browser to see the scroll animations in action.

## Quick Start

### 1. Include the files

```html
<link rel="stylesheet" href="scroll-animation.css">
<script src="scroll-animation.js"></script>
```

### 2. Add the animation class to your HTML elements

```html
<div class="scroll-animate">
  <h2>This will fade in and move up!</h2>
</div>
```

### 3. Initialize the library

```javascript
document.addEventListener('DOMContentLoaded', () => {
  const scrollAnimation = new ScrollAnimation();
});
```

## Usage

### Basic Example

```html
<div class="scroll-animate">
  I will animate when scrolled into view!
</div>
```

### Custom Timing

Use data attributes to customize individual elements:

```html
<!-- Custom delay (in milliseconds) -->
<div class="scroll-animate" data-delay="200">
  I animate with a 200ms delay
</div>

<!-- Custom offset (distance to move in pixels) -->
<div class="scroll-animate" data-offset="100">
  I move up from 100px below
</div>

<!-- Custom duration (animation length in milliseconds) -->
<div class="scroll-animate" data-duration="1000">
  My animation lasts 1 second
</div>
```

### Animation Variants

```html
<!-- Slide from left -->
<div class="scroll-animate scroll-animate-left">
  Slides in from the left
</div>

<!-- Slide from right -->
<div class="scroll-animate scroll-animate-right">
  Slides in from the right
</div>

<!-- Slide from top -->
<div class="scroll-animate scroll-animate-top">
  Slides down from the top
</div>

<!-- Scale in -->
<div class="scroll-animate scroll-animate-scale">
  Scales up as it fades in
</div>

<!-- Rotate in -->
<div class="scroll-animate scroll-animate-rotate">
  Rotates as it fades in
</div>
```

### Speed Modifiers

```html
<!-- Fast animation -->
<div class="scroll-animate scroll-animate-fast">
  Quick animation (400ms)
</div>

<!-- Slow animation -->
<div class="scroll-animate scroll-animate-slow">
  Slow animation (1200ms)
</div>
```

### Easing Modifiers

```html
<div class="scroll-animate scroll-animate-bounce">
  Bouncy animation!
</div>
```

## Configuration Options

```javascript
const scrollAnimation = new ScrollAnimation({
  // Percentage of element that needs to be visible (0.0 to 1.0)
  threshold: 0.1,

  // Margin around the viewport for triggering animations
  rootMargin: '0px 0px -50px 0px',

  // Class name to look for on elements
  animationClass: 'scroll-animate',

  // Class added when element is visible
  activeClass: 'is-visible',

  // Whether to animate only once or every time element enters viewport
  once: true,

  // Default distance to move (in pixels)
  offset: 50,

  // Default animation duration (in milliseconds)
  duration: 800,

  // Default delay before animation starts (in milliseconds)
  delay: 0,

  // Default easing function
  easing: 'ease-out'
});
```

## API Methods

### `refresh()`
Refresh the observer to detect new elements:

```javascript
scrollAnimation.refresh();
```

### `destroy()`
Clean up and disconnect the observer:

```javascript
scrollAnimation.destroy();
```

### `addElement(element)`
Dynamically add a new element to be animated:

```javascript
const newElement = document.createElement('div');
newElement.textContent = 'New element';
document.body.appendChild(newElement);
scrollAnimation.addElement(newElement);
```

## Events

The library dispatches a custom event when an animation completes:

```javascript
document.addEventListener('scrollAnimationComplete', (e) => {
  console.log('Animation completed for:', e.detail.element);
});
```

## Browser Support

Works in all modern browsers that support:
- Intersection Observer API
- ES6 Classes
- RequestAnimationFrame

For older browsers, consider using a polyfill for Intersection Observer.

## Accessibility

The library respects the user's motion preferences. If a user has enabled `prefers-reduced-motion`, animations are disabled automatically.

## Performance

- Uses Intersection Observer API for efficient scroll detection
- Hardware-accelerated animations using `transform` and `opacity`
- Only animates elements when they're near the viewport
- Minimal JavaScript execution during scroll

## License

Free to use and modify for your projects.

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
