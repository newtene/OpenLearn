# Periodic and Oscillatory Motion and Harmonic Functions

## Introduction

Have you ever watched a wall clock's pendulum swing back and forth, or noticed how the Earth completes one trip around the Sun every year? Both motions repeat themselves over and over, yet they look quite different in how they move. Understanding how physicists classify repeating motion and how we use simple mathematical functions like sine and cosine to describe it is the foundation for studying vibrations, sound, waves, and Simple Harmonic Motion (SHM).

Think of a child on a playground swing compared to a runner running laps on a circular track. Both repeat their motion after a fixed time, so both are **periodic**. However, only the child on the swing moves back and forth around a central resting spot making that motion **oscillatory**. Before diving into this lesson, you only need basic familiarity with trigonometric ratios ($\sin\theta$, $\cos\theta$, $\tan\theta$) and basic kinematics (motion under constant acceleration and conservation of mechanical energy).

---

## Periodic Motion and Time Period

When you observe the hands of a clock or the orbit of a planet, the defining feature is regularity: after a fixed wait, the system returns to the exact same state and repeats its path.

![Diagram of a simple pendulum swinging back and forth about its lowest equilibrium position](assets/simple-pendulum.webp)
*Figure: A pendulum swinging to and fro about its central equilibrium position is a classic example of periodic and oscillatory motion.*

- **Periodic Motion:** Any motion that repeats itself after regular intervals of time is called **periodic motion**.
- **Time Period ($T$):** The constant (smallest) interval of time after which the motion repeats itself is called the **time period** (or simply **period**), denoted by $T$. Its SI unit is the second ($\text{s}$), and its dimensions are $[M^0 L^0 T^1]$.

### Examples of Periodic Motion

- **Motion of planets around the Sun:** The Earth completes one revolution around the Sun in $1\text{ year}$ ($365\text{ days}$), so its period is $1\text{ year}$.
- **Halley's comet:** Halley's comet reappears after every $76\text{ years}$, so its period is $76\text{ years}$.
- **Motion of the pendulum of a wall clock:** The pendulum swings back and forth, repeating its cycle at regular intervals.

---

## Frequency

Instead of asking *"How long does one cycle take?"*, we often want to ask *"How many cycles happen every second?"* For example, a fast-vibrating guitar or sitar string completes hundreds of cycles in a single second, making it much more convenient to count cycles per second than to measure tiny fractions of a second.

The reciprocal of the time period $T$ gives the number of repetitions that occur per unit time. This quantity is called the **frequency** of the periodic motion, represented by $f$ (or $n$).

$$
f = \frac{1}{T}
$$

- **SI Unit:** hertz ($\text{Hz}$), where $1\text{ Hz} = 1\text{ s}^{-1}$.
- **Dimensions:** $[M^0 L^0 T^{-1}]$.

---

## Oscillatory Motion

While periodic motion only requires repetition in time, **oscillatory** (or **vibratory**) motion adds a geometric requirement: the object must move back and forth around a fixed central point.

- **Oscillatory Motion:** The motion of a body is said to be oscillatory or vibratory motion if it moves back and forth (to and fro) about a fixed point after certain intervals of time.
- **Mean Position (Equilibrium Position):** The fixed central point about which the body oscillates is called the **mean position** or **equilibrium position**.

### Examples of Oscillatory Motion

- **Vibration of the wire of a Sitar:** When plucked, the wire moves rapidly to and fro about its resting straight-line position.
- **Oscillation of a mass suspended from a spring:** Pulling the mass down and releasing it makes it bounce up and down about its resting equilibrium position.

---

## Periodic vs. Oscillatory Motion

Students often assume that "periodic" and "oscillatory" mean the same thing. In reality, they overlap, but neither category is completely inside the other:

- **Every periodic motion need not be oscillatory.** A planet orbiting the Sun repeats its motion every year (so it is periodic), but it does not move back and forth about a mean position (so it is not oscillatory).
- **Every oscillatory motion need not be periodic.** An object can move back and forth about a fixed point without repeating in equal time intervals for example, if friction or damping causes its motion to decay over time so that it does not strictly repeat itself.

```mermaid
flowchart TD
    A["Repeating or Back-and-Forth Motion"] --> B{"Repeats after equal time intervals T?"}
    A --> C{"Moves to and fro about a mean position?"}
    B -->|Yes| D["Periodic Motion (e.g., Earth orbiting Sun)"]
    C -->|Yes| E["Oscillatory Motion (e.g., vibrating Sitar wire)"]
    D --> F["Both Periodic & Oscillatory (e.g., wall clock pendulum)"]
    E --> F
```

| Motion Type | Key Condition | Example | Is it always the other? |
| :--- | :--- | :--- | :--- |
| **Periodic** | Repeats after regular time interval $T$ | Planets around the Sun, Halley's comet | No (need not be to-and-fro) |
| **Oscillatory** | Moves to and fro about a mean position | Vibration of a sitar wire, mass on a spring | No (need not repeat in equal intervals) |

---

## Harmonic Functions

To describe oscillations mathematically, we need functions that naturally rise and fall smoothly between fixed limits and repeat forever.

![Plot of a sinusoidal harmonic function showing constant amplitude and one full period](assets/shm-displacement-wave.webp)
*Figure: A harmonic function repeats smoothly with a constant amplitude and a single well-defined period.*

A trigonometric function of **constant amplitude** and **single frequency** is defined as a **harmonic function**. Among all trigonometric functions, only **sine** ($\sin$) and **cosine** ($\cos$) functions are taken as harmonic functions in their basic form:

$$
y = A \sin \theta = A \sin(\omega t)
$$

$$
y = A \cos \theta = A \cos(\omega t)
$$

Here, $A$ is the constant **amplitude** (maximum displacement from the mean position) and $\omega$ is the **angular frequency**.

### Sine and Cosine as Basic Harmonic Functions

Why do $\sin(\omega t)$ and $\cos(\omega t)$ repeat? Consider $f(t) = A \cos(\omega t)$. If the argument $\omega t$ is increased by an integral multiple of $2\pi$ radians, the value of the cosine function remains unchanged. Let us find the time interval $T$ that increases the angle $\omega t$ by $2\pi$:

![Plot of sine and cosine functions showing their repeating periodic wave shapes](assets/sine-and-cosine-waves.webp)
*Figure: Sine (solid red) and cosine (dashed blue) functions are the basic harmonic functions, repeating every 2*pi radians.*

$$
\omega (t + T) = \omega t + 2\pi
$$

$$
\omega T = 2\pi \implies T = \frac{2\pi}{\omega}
$$

The exact same result holds for a sine function, $f(t) = a \sin(\omega t)$. Furthermore, a linear combination of sine and cosine functions of the **same** angular frequency $\omega$, such as

$$
f(t) = A \cos(\omega t) + B \sin(\omega t)
$$

is also a periodic function with the same period $T = \frac{2\pi}{\omega}$.

### Non-Harmonic Functions

A function is **non-harmonic** if either of the following is true:

1. **Its amplitude is not constant** (for example, a damped oscillation where the amplitude shrinks continuously with time).
2. **It is formed by $\tan$, $\cot$, $\sec$, or $\csc$ functions** (since these functions shoot off to infinity and do not remain bounded with a constant amplitude).

---

## Progressive Worked Examples

### Example 1: Determining Periodicity and Period of Combined Trigonometric Functions

**Idea / Strategy:** To check if a sum of trigonometric functions is periodic, either combine terms of the same frequency into a single sine/cosine function, or find the individual periods of each term and check whether a smallest common multiple $T$ exists after which every term repeats simultaneously.

Determine whether each of the following functions of time represents periodic motion, and find the period for each periodic case (where $\omega$ is any positive constant):

1. $f_1(t) = \sin(\omega t) + \cos(\omega t)$
2. $f_2(t) = \sin(\omega t) + \cos(2\omega t) + \sin(4\omega t)$

### Solution for Part 1

We can rewrite $\sin(\omega t) + \cos(\omega t)$ by multiplying and dividing by $\sqrt{2}$:

$$
f_1(t) = \sqrt{2} \left( \frac{1}{\sqrt{2}} \sin(\omega t) + \frac{1}{\sqrt{2}} \cos(\omega t) \right)
$$

Using $\cos\left(\frac{\pi}{4}\right) = \sin\left(\frac{\pi}{4}\right) = \frac{1}{\sqrt{2}}$ and the identity $\sin(A + B) = \sin A \cos B + \cos A \sin B$:

$$
f_1(t) = \sqrt{2} \sin\left(\omega t + \frac{\pi}{4}\right)
$$

Now, increasing the angle by $2\pi$ leaves the sine function unchanged:

$$
\sqrt{2} \sin\left(\omega t + \frac{\pi}{4}\right) = \sqrt{2} \sin\left(\omega t + \frac{\pi}{4} + 2\pi\right) = \sqrt{2} \sin\left[\omega \left(t + \frac{2\pi}{\omega}\right) + \frac{\pi}{4}\right]
$$

Therefore, $f_1(t)$ is a **periodic** (and harmonic) function with time period:

$$
T = \frac{2\pi}{\omega}
$$

### Solution for Part 2

Here, $f_2(t) = \sin(\omega t) + \cos(2\omega t) + \sin(4\omega t)$ has three terms, each with a different angular frequency:

- The first term, $\sin(\omega t)$, has period $T_1 = \frac{2\pi}{\omega} = T$.
- The second term, $\cos(2\omega t)$, has period $T_2 = \frac{2\pi}{2\omega} = \frac{\pi}{\omega} = \frac{T}{2}$.
- The third term, $\sin(4\omega t)$, has period $T_3 = \frac{2\pi}{4\omega} = \frac{\pi}{2\omega} = \frac{T}{4}$.

Notice that the period of the first term ($T$) is an exact integer multiple of the periods of the other two terms ($T = 2 T_2 = 4 T_3$). So after time $T$, the first term completes $1$ cycle, the second completes $2$ cycles, and the third completes $4$ cycles.

Therefore, the smallest interval of time after which the sum of all three terms repeats is $T$, and $f_2(t)$ is a **periodic** function with period:

$$
T = \frac{2\pi}{\omega}
$$

---

### Example 2: Time Period of a Ball Oscillating Between Two Inclined Planes

**Idea / Strategy:** Because all surfaces are frictionless and energy losses at the bottom junction are neglected, mechanical energy is conserved. The ball slides down the first incline from rest under constant acceleration $g\sin 45^\circ$, climbs up the second incline to the same height $H$, and then reverses its path to return to the starting point.

A ball is released from rest at a height $H = 40\text{ m}$ on a frictionless $45^\circ$ inclined plane, which meets a second frictionless $45^\circ$ inclined plane at the bottom. Neglecting energy losses at the connecting link, find the time period of oscillation of the ball (take $g = 10\text{ m/s}^2$).

### Solution Step-by-Step

First, apply conservation of mechanical energy between the starting height $H$ on Incline 1 and the maximum height $h$ reached on Incline 2:

$$
mgH = mgh \implies h = H = 40\text{ m}
$$

Next, let $T_1$ be the time taken by the ball to slide down Incline 1. The length of the path along the incline is $\frac{H}{\sin 45^\circ}$, the initial velocity is $u = 0$, and the constant acceleration down the incline is $a = g \sin 45^\circ$. Using $s = ut + \frac{1}{2}at^2$:

$$
\frac{H}{\sin 45^\circ} = \frac{1}{2} \left(g \sin 45^\circ\right) T_1^2
$$

Solving for $T_1$:

$$
T_1 = \sqrt{\frac{2H}{g \sin^2 45^\circ}}
$$

Substitute $H = 40\text{ m}$, $g = 10\text{ m/s}^2$, and $\sin 45^\circ = \frac{1}{\sqrt{2}}$ (so $\sin^2 45^\circ = \frac{1}{2}$):

$$
T_1 = \sqrt{\frac{2 \times 40}{10 \times \frac{1}{2}}} = \sqrt{\frac{80}{5}} = \sqrt{16} = 4\text{ s}
$$

By symmetry, as the ball climbs up Incline 2 to height $h = H = 40\text{ m}$ under deceleration $g \sin 45^\circ$, the time $T_2$ to climb up is identical:

$$
T_2 = \sqrt{\frac{2H}{g \sin^2 45^\circ}} = 4\text{ s}
$$

To complete **one full oscillation**, the ball must go down Incline 1 ($T_1$), up Incline 2 ($T_2$), back down Incline 2 ($T_2$), and back up Incline 1 ($T_1$) to return to its starting point. Therefore:

$$
T = 2(T_1 + T_2) = 2(4\text{ s} + 4\text{ s}) = 16\text{ s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Frequency** | $f = \frac{1}{T}$ | Number of repetitions per unit time; SI unit: $\text{Hz}$ ($\text{s}^{-1}$) |
| **Basic Harmonic Functions** | $y = A\sin(\omega t)$ or $y = A\cos(\omega t)$ | Oscillatory displacement with constant amplitude $A$ ($\text{m}$) and single angular frequency $\omega$ ($\text{rad/s}$) |
| **Time Period from $\omega$** | $T = \frac{2\pi}{\omega}$ | Smallest time interval after which motion repeats; SI unit: $\text{s}$ |

---

## Common Mistakes and JEE Traps

1. **Assuming every periodic motion is oscillatory (or vice versa):**
   - **Wrong:** "Earth's revolution around the Sun is oscillatory because it repeats every year."
   - **Right:** Earth's revolution is **periodic**, not oscillatory, because it does not move back and forth about a mean position. Similarly, an oscillatory motion with decaying amplitude is oscillatory, not strictly periodic.

2. **Treating $\tan(\omega t)$ or functions with varying amplitude as harmonic:**
   - **Wrong:** "$\tan(\omega t)$ is periodic, so it is a harmonic function."
   - **Right:** Only $\sin$ and $\cos$ functions with **constant amplitude** and **single frequency** are harmonic in basic form. Functions formed by $\tan$, $\cot$, $\sec$, $\csc$, or functions whose amplitude changes with time, are **non-harmonic**.

3. **Forgetting the return trip when calculating time period:**
   - **Wrong:** In Example 2, adding $T_1 + T_2 = 8\text{ s}$ and stopping there.
   - **Right:** Going from one extreme to the other is only **half** an oscillation. One full oscillation requires returning to the starting position: $T = 2(T_1 + T_2) = 16\text{ s}$.

---

## Quick Check (Try It Yourself)

1. A pendulum of a wall clock completes $30$ full oscillations in $60\text{ s}$. Find its time period $T$ and frequency $f$.

<details>
<summary>Show Answer & Explanation</summary>

Since $30$ oscillations take $60\text{ s}$, the time for $1$ oscillation is:

$$
T = \frac{60\text{ s}}{30} = 2\text{ s}
$$

The frequency is the reciprocal of the time period:

$$
f = \frac{1}{T} = \frac{1}{2\text{ s}} = 0.5\text{ Hz}
$$

</details>

2. Classify each of the following as **harmonic** or **non-harmonic**: (a) $y = 5\cos(3t)$, (b) $y = 5\tan(3t)$, (c) $y = 5e^{-0.1t}\sin(3t)$.

<details>
<summary>Show Answer & Explanation</summary>

- **(a) Harmonic:** It is a basic cosine function with constant amplitude ($5$) and a single frequency ($\omega = 3$).
- **(b) Non-harmonic:** It is formed by $\tan$, which is not a harmonic function.
- **(c) Non-harmonic:** Its amplitude $5e^{-0.1t}$ is not constant it decreases continuously with time.

</details>

3. Find the period of the function $f(t) = 3\sin(2\omega t) + 4\cos(2\omega t)$, where $\omega$ is a positive constant.

<details>
<summary>Show Answer & Explanation</summary>

Both terms have the same angular frequency $2\omega$. A linear combination $A\sin(2\omega t) + B\cos(2\omega t)$ is periodic with the same period as each individual term:

$$
T = \frac{2\pi}{2\omega} = \frac{\pi}{\omega}
$$

</details>

