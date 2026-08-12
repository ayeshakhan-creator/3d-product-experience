# 3D Product Experience

An interactive 3D product configurator built with Next.js, TypeScript, React Three Fiber, and Three.js.

## What I Built

I built a responsive 3D product experience where users can explore a product directly in the browser.

Users can:

* Rotate the 3D product using drag/touch interaction
* Zoom in and out
* Change the product material color
* Reset the product color
* Use the experience on desktop and mobile devices

## Tech Stack

* Next.js
* TypeScript
* React Three Fiber
* Three.js
* React Three Drei
* Tailwind CSS

## Interaction

The main interaction beyond orbit controls is the product color configurator. Selecting a color immediately updates the 3D product material.

The 3D viewer also supports rotation and zoom through mouse and touch controls.

## Performance Note

The scene uses lightweight procedural geometry instead of a large external 3D model. This keeps the asset size small and avoids unnecessary model-loading overhead.

The Canvas uses a limited device pixel ratio to reduce GPU workload, while the responsive layout keeps the experience usable on smaller screens.

The production build was tested successfully with `npm run build`.

## Accessibility & Reduced Motion

The interface includes keyboard-focusable controls and accessible color button labels.

A reduced-motion media query is included to minimize unnecessary animation for users who prefer reduced motion.

A Canvas fallback message is also provided for devices where the 3D experience is unavailable.

## Future Improvements

With more time, I would add:

* A real optimized GLB product model
* More material customization options
* Product part swapping
* Environment lighting presets
* Improved loading states
* More detailed mobile performance testing

## Live Demo

https://3d-product-experience-rho.vercel.app

## Repository

https://github.com/ayeshakhan-creator/3d-product-experience
