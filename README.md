# bbx Scroll Fade-Up Animation

Adds a reusable scroll-triggered fade-up animation that fades elements in and lifts them slightly when they enter the viewport.

## Usage

1. Include the assets in your page:
   ```html
   <link rel="stylesheet" href="scroll.css" />
   <script src="scroll.js" defer></script>
   ```

2. Annotate any element you want to animate with `data-scroll="fade-up"`. Optionally add a `data-scroll-delay` value (e.g. `200ms`, `0.4s`) to stagger entrances.

   ```html
   <section data-scroll="fade-up" data-scroll-delay="200ms">
     <h2>Fade Up Content</h2>
     <p>This block will fade and rise when it enters view.</p>
   </section>
   ```

3. Open `index.html` to see the demo layout showcasing the animation.

The implementation uses the [IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) API and has a reduced-motion fallback to respect user preferences.
