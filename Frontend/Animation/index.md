# GSAP Animation Notes

GSAP (GreenSock Animation Platform) animates JavaScript values and DOM elements. A tween describes how a target's properties change over time; a timeline sequences and coordinates tweens.

## Selecting targets

GSAP accepts CSS selectors, DOM elements, and arrays of elements:

```js
gsap.to(".box", { x: 150 });
```

The selector above targets every element with the `box` class.

## Tween methods

- `gsap.to(target, vars)` animates from the target's current values to the values in `vars`.
- `gsap.from(target, vars)` animates from the values in `vars` to the target's current values.
- `gsap.fromTo(target, fromVars, toVars)` explicitly defines both the starting and ending values.
- `gsap.set(target, vars)` applies values immediately, without animating.

```js
gsap.fromTo(
  ".box",
  { x: -300, opacity: 0 },
  { x: 150, opacity: 1, duration: 1 }
);
```

## Timing and easing

- `duration` is the animation length in seconds. GSAP's default is `0.5` seconds.
- `delay` is the number of seconds to wait before the tween starts.
- `ease` controls how the animation changes speed over its duration. The default is `power1.out`.
- An animation's end time is its start time plus its delay and duration.

```js
gsap.to(".box", {
  x: 1500,
  duration: 1.5,
  delay: 0.6,
  ease: "power2.inOut",
});
```

Common ease directions:

- `in`: starts slowly and speeds up; useful for motion leaving the screen.
- `out`: starts quickly and slows down; useful for motion entering the screen.
- `inOut`: starts and ends slowly, with faster motion in the middle.

For example, `power2.inOut` uses the `inOut` direction with a `power2` curve.

## Repeating and reversing

- `repeat: 0` (the default) plays once.
- A positive `repeat` value is the number of additional plays; `repeat: 2` plays three times in total.
- `repeat: -1` repeats indefinitely.
- `yoyo: true` alternates direction on each repeat.

```js
gsap.to(".box", {
  x: 1500,
  duration: 1.5,
  repeat: -1,
  yoyo: true,
});
```

## Callbacks

Callbacks run JavaScript functions at specific points in a tween's lifecycle:

| Callback | When it runs |
| --- | --- |
| `onStart` | When the tween starts. |
| `onUpdate` | On each animation frame while the tween is active. |
| `onComplete` | When the tween finishes. |
| `onRepeat` | When a repeated tween starts another cycle. |
| `onReverseComplete` | When a reversed tween reaches its starting point. |
| `onInterrupt` | When the tween is interrupted before completing. |

```js
gsap.to(".box", {
  x: 500,
  duration: 1.4,
  onComplete: () => console.log("Animation complete"),
});
```

Use `onUpdate` sparingly for work that needs to run every frame, such as synchronizing a visual value. Avoid logging on every update in production.

## Staggers

A stagger offsets the start time of the same tween across multiple targets. This creates a sequence rather than starting every target at once:

```js
gsap.to(".box", {
  y: 100,
  duration: 0.5,
  stagger: 0.15,
});
```

Each matching `.box` starts `0.15` seconds after the previous one.


===============================|||||||||||======================
animation ? 
web animation
libale 
---
GSAP 
GSAP sentax
GSAP methord -> .to, .from, .fromTo, .set
elimant selet, 
GSAP propate
animation type 
-----

GSAP (GreenSock Animation Platform) handles starting points, ending points, duration, and easing through tween and timeline methods like gsap.to(), gsap.from(), and gsap.fromTo().


1. Starting Point & Ending Point

How you define the start and end depends on the GSAP method you use:
• gsap.to(): Uses the element's current state as the starting point and animates to the properties you specify.
• gsap.from(): Animates from the values you specify to the element's current state.
• gsap.fromTo(): Explicitly defines both the starting values (fromVars) and ending values (toVars).


2. Duration

• The duration property sets how long the animation takes in seconds.
• The default duration in GSAP is 0.5 seconds if not explicitly declared.

Duration = 1/sppeed

3. Easing

• ease controls the rate of change and the feel (acceleration/deceleration) of the motion over time.
• GSAP's default ease is power1.out (starts fast and settles gently toward the end).

motion -> felling of animation

stating time + duration = ending time



1. The Three Ease Directions

Most GSAP eases allow you to specify a direction (.in, .out, or .inOut) that controls where the acceleration or deceleration happens:
• .out (Fast start, slow finish): Starts quickly and gently slows down to a stop, like a rolling ball losing momentum. This is the best choice for UI elements entering the screen because it feels snappy and responsive.
• .in (Slow start, fast finish): Starts slowly and accelerates toward the end, like a heavy object falling. Works well for elements exiting the screen.
• .inOut (Slow start, fast middle, slow finish): Accelerates smoothly in the middle and decelerates at the end, like a car driving from one stop sign to another. Great for elements moving from one spot on the screen to another.

GSAP callback functions are JavaScript functions you attach to a tween or timeline to run custom code at specific moments in an animation's lifecycle. They let you connect your visual motion to application logic—such as hiding an element after it fades out, updating a score counter on every frame, or triggering a sound effect when an animation starts.




1. Core Lifecycle Callbacks

You can pass these properties directly inside any tween or timeline configuration object (documented in the GSAP Control and Callbacks Guide):

Callback	When It Fires	Common Use Case
onStart	The exact moment the animation begins moving (after any delay).	Playing a sound effect or adding an "active" CSS class.
onUpdate	On every single frame (tick) while the animation is active.	Updating a live percentage counter or syncing a custom canvas drawing.
onComplete	Immediately after the animation finishes reaching its end state.	Removing an element from the DOM or triggering a page transition.
onRepeat	Each time a repeating animation (repeat: 1 or more) starts a new cycle.	Changing an element's color or text between loops.
onReverseComplete	When a reversed animation reaches its starting point (0 seconds) again.	Resetting UI state or hiding a menu after a closing animation finishes.
onInterrupt	If the animation is killed or overwritten before it naturally completes.	Cleaning up timers or restoring default styles early.


Callbacks
If you need to know when an animation starts, or maybe run some JS when an animation comes to an end, you can use Callbacks. All tweens and timelines have these callbacks:

onComplete: invoked when the animation has completed.
onStart: invoked when the animation begins
onUpdate: invoked every time the animation updates (on every frame while the animation is active).
onRepeat: invoked each time the animation repeats.
onReverseComplete: invoked when the animation has reached its beginning again when reversed.


---------
Staggers -> same eliment same animation


==========
Timeline -> A GSAP Timeline is a container that acts as a unified clock for multiple animations (tweens), allowing you to sequence, overlap, and control complex motion as a single unit. 

sequence of animation 
--------

position parameter -
The position parameter in GSAP is an optional argument added to timeline methods (like .to(), .from(), or .set()) that controls exactly when a tween starts on a timeline. In React, it works identically to standard JavaScript, typically placed inside the useGSAP() hook to sequence animations cleanly without manually calculating delays


tl.to(element, {property}, parameter);
types -"<", {"<0.4"}|| -=0.3,+=0.3|| LABELS, LABELS-=0.3
==============
Timeline

A GSAP Timeline is a container that holds and sequences multiple animations (tweens) on a single, synchronized schedule.

Nest timelines-

Nest timelines within timelines as deeply as you want. This lets you modularize your code and make it more maintainable. For example, you could build your animation in sections and stitch them together in a master timeline like
=================
ScrollTrigger -

ScrollTrigger is an official GSAP plugin that links your animations and timelines directly to the user's scrollbar position. Instead of playing an animation as soon as a webpage loads, ScrollTrigger lets you trigger, scrub, or pin elements as the user scrolls down the page.

ex-
// Register the plugin once at the top of your script
gsap.registerPlugin(ScrollTrigger);


ScrollTrigger -> start | Triggering Element | end

============
SplitText

SplitText is an official, free GSAP plugin that breaks an HTML text block into individual characters, words, or lines wrapped in separate HTML elements so you can animate them independently. Instead of fading or sliding an entire heading as one solid block, SplitText lets you stagger letters in a wave, reveal lines from behind an invisible mask, or bounce individual words into place.

====
Flip 
Flip is a free GSAP plugin that smoothly animates elements between two completely different layout states—even when you add CSS classes, toggle Flexbox or Grid directions, or move an element to a brand-new parent in the DOM. FLIP stands for First, Last, Invert, Play, an animation technique that lets you make instant layout changes and smoothly animate the visual gap instead of letting elements abruptly jump
====================================================================================
REACT + GSAP
useGSAP(), SELECTION