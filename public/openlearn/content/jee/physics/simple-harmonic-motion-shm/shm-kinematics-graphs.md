# Kinematics and Graphs of Simple Harmonic Motion

## Introduction

Have you ever watched a child on a playground swing, a guitar string vibrating after being plucked, or a mass bobbing up and down on a spring? Every one of these back-and-forth motions repeats itself in a regular rhythm. In physics, the simplest and most fundamental model of such oscillatory motion is **Simple Harmonic Motion (SHM)**.

Understanding the kinematics of SHM how displacement, velocity, and acceleration change with time and with position gives us a complete mathematical and visual picture of oscillation. Once you know these relationships and their graphs, you can read off key properties like amplitude, time period, and frequency directly from an equation or a plot, without memorizing dozens of disconnected formulas.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic trigonometry ($\sin \theta$ and $\cos \theta$), the chain rule for differentiation ($\frac{d}{dt}[\sin(\omega t + \phi)]$ and $\frac{d}{dt}[\cos(\omega t + \phi)]$), and the standard equation of an ellipse.

---

## Displacement Equation of SHM

Imagine a block attached to a spring on a frictionless horizontal surface. When the block sits undisturbed, it is at its **mean (equilibrium) position** ($x = 0$). If you pull it to one side by a distance $A$ and release it, it oscillates symmetrically between two **extreme positions**, $x = +A$ and $x = -A$.

![Sinusoidal plot of simple harmonic motion showing amplitude and period](assets/shm-displacement-wave.webp)
*Figure: Sinusoidal variation of displacement with time in simple harmonic motion, illustrating amplitude and time period.*

In SHM, the restoring force is always proportional to the displacement from the mean position and directed opposite to it ($F = -kx$). Solving the resulting differential equation $\frac{d^2 x}{dt^2} + \omega^2 x = 0$ gives the standard **displacement equation** of SHM:

$$
x = A \sin(\omega t + \phi)
$$

Here is what each symbol represents:

- **$x$**: Instantaneous displacement of the particle from the mean position (in $\text{m}$ or $\text{cm}$).
- **$A$**: **Amplitude**, the maximum displacement on either side of the mean position (SI unit: $\text{m}$; CGS unit: $\text{cm}$; dimensions: $[M^0 L^1 T^0]$). The total distance between the two extreme positions is the **range** or **path length**, equal to $2A$.
- **$\omega$**: **Angular frequency**, related to the **time period** $T$ (time for one complete oscillation, SI unit: $\text{s}$) and **frequency** $f$ (number of oscillations per second, SI unit: $\text{Hz}$) by:

$$
\omega = \frac{2\pi}{T} = 2\pi f
$$

- **$\phi$**: **Initial phase** (or epoch), which tells us the state of motion of the particle at $t = 0$.

If the mean position is located at $x_0$ instead of the origin, we simply replace $x$ with $(x - x_0)$ in the equation.

---

## Velocity Analysis in SHM

![Diagram comparing uniform circular motion with simple harmonic motion velocity](assets/shm-velocity-projection.webp)
*Figure: Velocity in simple harmonic motion obtained from uniform circular motion projection.*

### Deriving Velocity as a Function of Time

Velocity is the instantaneous rate of change of displacement with respect to time. Starting from the displacement equation $x = A \sin(\omega t + \phi)$, we differentiate both sides with respect to $t$:

$$
v = \frac{dx}{dt} = \frac{d}{dt}\left[A \sin(\omega t + \phi)\right]
$$

Using the chain rule, the derivative of $\sin(\omega t + \phi)$ is $\omega \cos(\omega t + \phi)$:

$$
v = A\omega \cos(\omega t + \phi)
$$

Using the trigonometric identity $\cos \theta = \sin\left(\theta + \frac{\pi}{2}\right)$, we can also write this as:

$$
v = A\omega \sin\left(\omega t + \phi + \frac{\pi}{2}\right)
$$

Notice that velocity leads displacement by a phase angle of $\frac{\pi}{2}$ radians ($90^\circ$).

### Maximum and Minimum Velocity

Think about a swing: it moves fastest right as it passes through the lowest point (the mean position) and momentarily stops at the highest points (the extreme positions) before reversing direction. The equations confirm this intuition:

- **At the mean position ($x = 0$):** Here $\sin(\omega t + \phi) = 0$, which means $\cos(\omega t + \phi) = \pm 1$. Therefore, the velocity reaches its maximum magnitude:

$$
v_{\max} = \pm \omega A
$$

- **At the extreme positions ($x = \pm A$):** Here $\sin(\omega t + \phi) = \pm 1$, which means $\cos(\omega t + \phi) = 0$. Therefore, the particle is momentarily at rest, and the speed is minimum:

$$
v_{\min} = 0
$$

---

## Velocity-Displacement Relation and the $v$-$x$ Ellipse

Often in problems, we are not given the time $t$ at all we only know the particle's position $x$ and want its velocity $v$. We can eliminate time $t$ by combining the displacement and velocity equations.

We have:

$$
\frac{x}{A} = \sin(\omega t + \phi)
$$

$$
\frac{v}{A\omega} = \cos(\omega t + \phi)
$$

Squaring both equations and adding them together, and using the identity $\sin^2(\omega t + \phi) + \cos^2(\omega t + \phi) = 1$, we obtain:

$$
\frac{x^2}{A^2} + \frac{v^2}{(A\omega)^2} = 1
$$

This is the standard equation of an **ellipse** centered at the origin! We can also rearrange it to express speed directly in terms of displacement $x$:

$$
\frac{v^2}{(A\omega)^2} = 1 - \frac{x^2}{A^2} \implies v = \omega \sqrt{A^2 - x^2}
$$

(Including direction, $v = \pm \omega \sqrt{A^2 - x^2}$.)

### Shape of the $v$-$x$ Graph

When we plot velocity $v$ on the vertical axis against displacement $x$ on the horizontal axis, the graph is an ellipse with horizontal intercepts at $(\pm A, 0)$ and vertical intercepts at $(0, \pm A\omega)$. The exact proportions of the ellipse depend on the value of $\omega$:

| Condition on $\omega$ | Comparison of Semi-Axes | Shape of the $v$-$x$ Graph |
| :--- | :--- | :--- |
| $\omega > 1$ | $A\omega > A$ | Ellipse elongated along the $v$-axis |
| $\omega < 1$ | $A\omega < A$ | Ellipse elongated along the $x$-axis |
| $\omega = 1$ | $A\omega = A$ | Circle of radius $A$ |

---

## Acceleration Analysis in SHM

![Stacked graphs of displacement, velocity, and acceleration versus time in SHM](assets/shm-xva-graphs.webp)
*Figure: Comparison of displacement, velocity, and acceleration curves over time in simple harmonic motion.*

### Deriving Acceleration as a Function of Time and Displacement

Acceleration is the instantaneous rate of change of velocity with respect to time. Differentiating $v = A\omega \cos(\omega t + \phi)$ with respect to $t$:

$$
a = \frac{dv}{dt} = \frac{d}{dt}\left[A\omega \cos(\omega t + \phi)\right]
$$

Since the derivative of $\cos(\omega t + \phi)$ is $-\omega \sin(\omega t + \phi)$:

$$
a = -\omega^2 A \sin(\omega t + \phi)
$$

We can also write this as $a = \omega^2 A \sin(\omega t + \phi + \pi)$, showing that acceleration is $\pi$ radians ($180^\circ$) out of phase with displacement. Even more usefully, since $x = A \sin(\omega t + \phi)$, we can substitute $x$ directly:

$$
a = -\omega^2 x
$$

The **negative sign** carries a crucial physical meaning: the acceleration is always directed **towards the mean position** (opposite to the displacement $x$).

### Maximum and Minimum Acceleration

- **At the mean position ($x = 0$):** Since $a = -\omega^2(0) = 0$, the acceleration is minimum in magnitude ($a_{\min} = 0$).
- **At the extreme positions ($x = \pm A$):** The restoring pull is strongest at the turning points, so the magnitude of acceleration is maximum:

$$
a_{\max} = \omega^2 A
$$

Specifically, at $x = +A$, $a = -\omega^2 A$; at $x = -A$, $a = +\omega^2 A$.

### Straight-Line Graph Between Acceleration and Displacement

Look at the equation $a = -\omega^2 x$. Since $\omega^2$ is a positive constant for a given SHM, this has the form $y = mx$ with a **negative slope** $m = -\omega^2$ and zero intercept.

Therefore, the graph of acceleration $a$ versus displacement $x$ is a **straight line** passing through the origin $(0, 0)$, bounded between the extreme positions $(-A, +\omega^2 A)$ and $(+A, -\omega^2 A)$. The steeper the line, the larger the angular frequency $\omega$.

---

## Relation Between Velocity and Acceleration

Just as we eliminated time $t$ between $x$ and $v$, we can eliminate $t$ between velocity $v$ and acceleration $a$. From our earlier equations:

$$
\frac{v}{A\omega} = \cos(\omega t + \phi)
$$

$$
\frac{a}{-\omega^2 A} = \sin(\omega t + \phi)
$$

Squaring both equations and adding them using $\cos^2(\omega t + \phi) + \sin^2(\omega t + \phi) = 1$ gives:

$$
\frac{v^2}{(A\omega)^2} + \frac{a^2}{(\omega^2 A)^2} = 1
$$

This shows that the graph between acceleration $a$ and velocity $v$ is also an **ellipse** centered at the origin, with intercepts at $(\pm A\omega, 0)$ on the $v$-axis and $(0, \pm \omega^2 A)$ on the $a$-axis. Whenever velocity is maximum ($v = \pm A\omega$), acceleration is zero; whenever acceleration is maximum ($a = \pm \omega^2 A$), velocity is zero.

---

## Worked Examples

### Example 1: Finding Frequency from a $v$-$x$ Ellipse Graph

A particle executes SHM, and its velocity-displacement ($v$-$x$) graph is an ellipse with a horizontal semi-axis (maximum displacement) of $A = 2\text{ cm}$ and a vertical semi-axis (maximum velocity) of $v_{\max} = 200\pi\text{ cm/s}$. Find the frequency $f$ of the SHM.

**Idea / Strategy:** On a $v$-$x$ ellipse, the $x$-intercept gives the amplitude $A$ and the $v$-intercept gives $v_{\max} = A\omega$. Dividing $v_{\max}$ by $A$ yields $\omega$, from which $f = \frac{\omega}{2\pi}$ follows directly.

**Step 1: Read the key values from the ellipse.**

$$
A = 2\text{ cm}, \qquad v_{\max} = 200\pi\text{ cm/s}
$$

**Step 2: Use the maximum velocity formula to find $\omega$.**

$$
v_{\max} = A\omega = 200\pi
$$

$$
2 \times \omega = 200\pi \implies \omega = 100\pi\text{ rad/s}
$$

**Step 3: Convert angular frequency $\omega$ to frequency $f$.**

Since $\omega = 2\pi f$:

$$
2\pi f = 100\pi \implies f = 50\text{ Hz}
$$

---

### Example 2: Finding Time Period and Amplitude from the $v$-$x$ Equation

The $v$-$x$ relation for a particle performing SHM is given as:

$$
\frac{x^2}{4} + \frac{v^2}{400\pi^2} = 1
$$

where $x$ is in $\text{cm}$ and $v$ is in $\text{cm/s}$. Find the time period $T$ and amplitude $A$ of this SHM.

**Idea / Strategy:** Match the given equation term-by-term with the standard $v$-$x$ ellipse equation $\frac{x^2}{A^2} + \frac{v^2}{(A\omega)^2} = 1$ to extract $A$ and $A\omega$, then solve for $\omega$ and $T = \frac{2\pi}{\omega}$.

**Step 1: Compare with the standard equation.**

Comparing $\frac{x^2}{4} + \frac{v^2}{400\pi^2} = 1$ with $\frac{x^2}{A^2} + \frac{v^2}{(A\omega)^2} = 1$:

$$
A^2 = 4 \implies A = 2\text{ cm}
$$

$$
(A\omega)^2 = 400\pi^2 \implies A\omega = 20\pi\text{ cm/s}
$$

**Step 2: Solve for angular frequency $\omega$.**

Substitute $A = 2\text{ cm}$ into $A\omega = 20\pi$:

$$
2\omega = 20\pi \implies \omega = 10\pi\text{ rad/s}
$$

**Step 3: Find the time period $T$.**

Since $\omega = \frac{2\pi}{T}$:

$$
\frac{2\pi}{T} = 10\pi \implies T = \frac{1}{5}\text{ s}
$$

Thus, the amplitude is $A = 2\text{ cm}$ and the time period is $T = \frac{1}{5}\text{ s}$ ($0.2\text{ s}$).

---

### Example 3: Finding Frequency from an $a$-$x$ Graph

The acceleration-displacement ($a$-$x$) graph for a particle executing SHM is a straight line with negative slope passing through the origin. At the left extreme position $x = -10\text{ m}$, the acceleration is $a = +10^5 \pi^2\text{ m/s}^2$. Find the frequency $f$ of the SHM.

**Idea / Strategy:** For an $a$-$x$ graph, the extreme coordinate $x = -10\text{ m}$ gives the amplitude $A = 10\text{ m}$, and the corresponding acceleration gives $a_{\max} = \omega^2 A$. Solve for $\omega$ and then find $f = \frac{\omega}{2\pi}$.

**Step 1: Identify $A$ and $a_{\max}$ from the graph data.**

$$
A = 10\text{ m}, \qquad a_{\max} = 10^5 \pi^2\text{ m/s}^2
$$

**Step 2: Use $a_{\max} = \omega^2 A$ to find $\omega$.**

$$
\omega^2 A = 10^5 \pi^2
$$

$$
\omega^2 (10) = 10^5 \pi^2 \implies \omega^2 = 10^4 \pi^2 \implies \omega = 100\pi\text{ rad/s}
$$

**Step 3: Find the frequency $f$.**

Using $\omega = 2\pi f$:

$$
2\pi f = 100\pi \implies f = 50\text{ Hz}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Displacement | $x = A \sin(\omega t + \phi)$ | Position from mean position ($\text{m}$ or $\text{cm}$) |
| Range (Path Length) | $\text{Range} = 2A$ | Distance between extreme positions ($\text{m}$ or $\text{cm}$) |
| Angular Frequency | $\omega = \frac{2\pi}{T} = 2\pi f$ | Rate of phase change ($\text{rad/s}$) |
| Velocity (time form) | $v = A\omega \cos(\omega t + \phi)$ | Instantaneous velocity ($\text{m/s}$ or $\text{cm/s}$) |
| Maximum Velocity | $v_{\max} = \pm \omega A$ | Occurs at mean position ($x = 0$) |
| Velocity-Displacement | $\frac{x^2}{A^2} + \frac{v^2}{(A\omega)^2} = 1$ | Elliptical $v$-$x$ relation |
| Speed vs. Displacement | $v = \omega \sqrt{A^2 - x^2}$ | Speed at displacement $x$ |
| Acceleration | $a = -\omega^2 A \sin(\omega t + \phi) = -\omega^2 x$ | Straight-line $a$-$x$ relation ($\text{m/s}^2$) |
| Maximum Acceleration | $a_{\max} = \omega^2 A$ | Magnitude at extreme positions ($x = \pm A$) |
| Velocity-Acceleration | $\frac{v^2}{(A\omega)^2} + \frac{a^2}{(\omega^2 A)^2} = 1$ | Elliptical $v$-$a$ relation |

---

## Common Mistakes and JEE Traps

1. **Confusing $A\omega$ with $\omega$ when reading a $v$-$x$ ellipse:**
   - **Wrong:** Reading the vertical intercept $v_{\max}$ on a $v$-$x$ graph as $\omega$.
   - **Right:** The vertical intercept is $v_{\max} = A\omega$. You must divide by the horizontal intercept $A$ to get $\omega$.

2. **Forgetting to square-root the denominators in $\frac{x^2}{A^2} + \frac{v^2}{(A\omega)^2} = 1$:**
   - **Wrong:** In $\frac{x^2}{4} + \frac{v^2}{400\pi^2} = 1$, taking $A = 4$ and $A\omega = 400\pi^2$.
   - **Right:** The denominators are $A^2$ and $(A\omega)^2$, so $A = \sqrt{4} = 2$ and $A\omega = \sqrt{400\pi^2} = 20\pi$.

3. **Mixing up where $v$ and $a$ reach their maxima:**
   - **Wrong:** Assuming maximum velocity and maximum acceleration occur at the same position.
   - **Right:** Velocity is maximum at the **mean position** ($x = 0$, where $a = 0$), while acceleration is maximum at the **extreme positions** ($x = \pm A$, where $v = 0$).

4. **Dropping the negative sign in $a = -\omega^2 x$:**
   - **Wrong:** Drawing the $a$-$x$ graph with a positive slope.
   - **Right:** Because $a = -\omega^2 x$, the slope is $-\omega^2 < 0$, meaning the straight line slopes downward from top-left to bottom-right.

---

## Quick Check (Try It Yourself)

**Question 1:** A particle executes SHM according to $x = 4 \sin\left(10\pi t + \frac{\pi}{6}\right)\text{ cm}$. Find its maximum speed and time period.

<details>
<summary>Show Answer & Explanation</summary>

Comparing with $x = A \sin(\omega t + \phi)$, we get $A = 4\text{ cm}$ and $\omega = 10\pi\text{ rad/s}$.

The maximum speed is:

$$v_{\max} = \omega A = (10\pi)(4) = 40\pi\text{ cm/s}$$

The time period is:

$$T = \frac{2\pi}{\omega} = \frac{2\pi}{10\pi} = 0.2\text{ s}$$

</details>

**Question 2:** At what displacement $x$ (in terms of amplitude $A$) is the speed of a particle in SHM equal to half of its maximum speed?

<details>
<summary>Show Answer & Explanation</summary>

We want $v = \frac{v_{\max}}{2} = \frac{\omega A}{2}$. Using $v = \omega \sqrt{A^2 - x^2}$:

$$
\omega \sqrt{A^2 - x^2} = \frac{\omega A}{2}
$$

Dividing by $\omega$ and squaring both sides:

$$
A^2 - x^2 = \frac{A^2}{4} \implies x^2 = \frac{3A^2}{4} \implies x = \pm \frac{\sqrt{3}}{2} A
$$

</details>

**Question 3:** A particle in SHM obeys the relation $a = -16\pi^2 x$ (in SI units). Find its frequency $f$ and its acceleration when $x = -0.5\text{ m}$.

<details>
<summary>Show Answer & Explanation</summary>

Comparing $a = -16\pi^2 x$ with $a = -\omega^2 x$:

$$
\omega^2 = 16\pi^2 \implies \omega = 4\pi\text{ rad/s}
$$

The frequency is:

$$
f = \frac{\omega}{2\pi} = \frac{4\pi}{2\pi} = 2\text{ Hz}
$$

At $x = -0.5\text{ m}$, the acceleration is:

$$
a = -16\pi^2(-0.5) = +8\pi^2\text{ m/s}^2
$$

</details>

