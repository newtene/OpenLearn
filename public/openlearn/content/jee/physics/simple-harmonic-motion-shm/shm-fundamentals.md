## Introduction

Imagine pulling a playground swing back and letting it go, or watching a car bounce gently on its suspension after hitting a speed bump. In both cases, the object moves back and forth around a central resting spot. **Simple Harmonic Motion (SHM)** is the simplest and most fundamental mathematical model of this to-and-fro oscillatory motion. Understanding SHM is essential because it forms the foundation for studying waves, sound, alternating current, and atomic vibrations.

**Prerequisites:** Before starting this lesson, you should be comfortable with Newton's second law ($F = ma$), basic trigonometry ($\sin\theta$ and $\cos\theta$), and elementary calculus (derivatives of $\sin$ and $\cos$).

## Conditions and Types of SHM

### What Makes Motion "Simple Harmonic"?

Not every back-and-forth motion is simple harmonic. For an object's motion to qualify as **Simple Harmonic Motion (SHM)**, the force acting on it must satisfy two strict conditions:

1. **Proportionality to distance:** The magnitude of the force ($F$) is directly proportional to the distance of the body from a fixed point (called the **mean position** or **equilibrium position**).
2. **Restoring direction:** The direction of the force is always toward that fixed point.

Think of a stretched or compressed spring: the farther you pull a mass away from its resting spot, the harder the spring pulls it back toward the center.

### Linear SHM vs. Angular SHM

Depending on the path the oscillating object follows, SHM is classified into two types:

![Simple pendulum oscillating through an angle about a fixed support illustrating angular SHM](assets/simple-pendulum.webp)
*Figure: A simple pendulum bob oscillating angularly about a fixed pivot, an example of angular SHM.*

![Horizontal mass-spring system on a frictionless surface illustrating linear SHM](content/jee/physics/thermodynamics/assets/mass-on-spring-shm.webp)
*Figure: A mass m attached to a spring with force constant k oscillates back and forth along a straight line in linear SHM.*

| Type of SHM | How the System Moves | Classic Example |
| :--- | :--- | :--- |
| **Linear SHM** | A particle moves to and fro along a straight line about a fixed equilibrium position. | Motion of a mass connected to a spring. |
| **Angular SHM** | A system oscillates angularly back and forth with respect to a fixed axis. | Motion of the bob of a simple pendulum. |

### Restoring Force and Force Constant

In linear SHM, if $x$ is the displacement of the particle from its equilibrium position, the restoring force $F$ (and therefore the acceleration $a$) always opposes the displacement and points back toward equilibrium:

$$
F \propto -x \quad \text{or} \quad a \propto -x
$$

The negative sign indicates that the force and acceleration are always directed opposite to the displacement $x$, pulling the particle back toward the equilibrium position. Replacing the proportionality with an equality gives the defining force law of linear SHM:

$$
F = -kx
$$

Here, $k$ is a positive constant called the **force constant** (or spring constant) of the SHM. It measures how stiff the restoring force is a larger $k$ means a stronger pull back toward equilibrium for the same displacement.

- **SI unit of $k$:** $\text{N/m}$ (newton per meter)
- **CGS unit of $k$:** $\text{dyne/cm}$

## Differential Equation of Linear SHM and Its Solution

Now that we know the force law $F = -kx$, how do we predict the exact position $x$ of the particle at any time $t$? We combine the restoring force with Newton's second law of motion to build a differential equation.

![Sinusoidal position-time graph of simple harmonic motion compared with uniform circular motion](assets/shm-position-sine.webp)
*Figure: Sinusoidal displacement of a simple harmonic oscillator over time, showing how x varies periodically with amplitude and angular frequency.*

### Step-by-Step Derivation

The necessary and sufficient condition for linear SHM is:

$$
F = -kx
$$

By Newton's second law, the net force on a particle of mass $m$ is $F = ma$. Equating the two expressions for $F$ gives:

$$
ma = -kx
$$

Since acceleration $a$ is the second derivative of displacement $x$ with respect to time $t$, we substitute $a = \frac{d^2x}{dt^2}$:

$$
m \frac{d^2x}{dt^2} = -kx
$$

Dividing both sides by $m$ and bringing all terms to one side yields the **differential equation of linear SHM**:

$$
\frac{d^2x}{dt^2} + \frac{k}{m}x = 0
$$

Notice that $\frac{k}{m}$ is always a positive constant. To make the equation cleaner, we define a new constant $\omega$ (called the **angular frequency**) such that $\omega^2 = \frac{k}{m}$, or:

$$
\omega = \sqrt{\frac{k}{m}}
$$

Substituting $\omega^2 = \frac{k}{m}$ into the differential equation gives its standard form:

$$
\frac{d^2x}{dt^2} + \omega^2 x = 0
$$

### General Solution

What function $x(t)$ has a second derivative equal to $-\omega^2$ times itself? Sine and cosine functions! The general solution to this differential equation is:

$$
x = A \sin(\omega t + \phi)
$$

Here:
- $A$ is the **amplitude**
- $\omega$ is the **angular frequency**
- $\phi$ is the **initial phase** (also called the phase constant)

You can verify this solution by differentiating twice: $\frac{dx}{dt} = A\omega\cos(\omega t + \phi)$, and $\frac{d^2x}{dt^2} = -A\omega^2\sin(\omega t + \phi) = -\omega^2 x$, which satisfies $\frac{d^2x}{dt^2} + \omega^2 x = 0$.

## Fundamental Terms of SHM

To describe any oscillation completely, physicists use a standard set of terms. Let us build intuition for each one before summarizing their units and dimensions.

### Amplitude ($A$)

As the particle oscillates back and forth around the mean position, it reaches a farthest point on either side before turning around. The **amplitude ($A$)** is the maximum displacement of a particle performing SHM from its mean position on either side.
- **SI unit:** $\text{m}$
- **CGS unit:** $\text{cm}$
- **Dimensions:** $[M^0 L^1 T^0]$

### Range or Path Length ($2A$)

The particle travels from $+A$ on one side, through the mean position $0$, to $-A$ on the other side. The **range** or **path length** of SHM is the total distance between the two extreme positions, which equals twice the amplitude:

$$
\text{Path length} = 2A
$$

- **SI unit:** $\text{m}$
- **CGS unit:** $\text{cm}$
- **Dimensions:** $[M^0 L^1 T^0]$

### Time Period ($T$)

Because SHM repeats itself identically, there is a fixed duration for one complete round trip (for example, from the mean position to $+A$, back through $0$ to $-A$, and returning to $0$). The **period ($T$)** is the time taken by a particle performing SHM to complete one oscillation equivalently, the smallest interval of time after which the motion repeats.

Since $\sin(\omega t + \phi)$ repeats whenever the angle increases by $2\pi$ radians, one full cycle corresponds to $\omega T = 2\pi$, giving:

$$
T = \frac{2\pi}{\omega}
$$

- **SI unit:** $\text{second}$ ($\text{s}$)
- **Dimensions:** $[M^0 L^0 T^1]$

### Frequency ($f$ or $n$)

Instead of asking how many seconds one oscillation takes, we can ask how many oscillations happen in one second. The **frequency ($f$ or $n$)** is the number of oscillations completed per second, which is the reciprocal of the time period:

$$
f = \frac{1}{T}
$$

- **SI unit:** $\text{hertz}$ ($\text{Hz}$)
- **Dimensions:** $[M^0 L^0 T^{-1}]$

### Angular Frequency ($\omega$) and Initial Phase ($\phi$)

- **Angular frequency ($\omega$):** Measures how rapidly the phase angle changes in radians per second. It connects the mechanical properties ($k$ and $m$) to the timing of the oscillation ($T$ and $f$):

$$
\omega = \sqrt{\frac{k}{m}} = \frac{2\pi}{T} = 2\pi f
$$

- **Initial phase ($\phi$):** The angle inside the sine function at $t = 0$. It tells us where the particle starts its motion at $t = 0$ and in which direction it is heading. For instance, if $\phi = 0$, the particle starts at the mean position ($x = 0$) moving in the positive direction; if $\phi = \frac{\pi}{2}$, $\sin(\omega t + \frac{\pi}{2}) = \cos(\omega t)$, so the particle starts at the positive extreme ($x = +A$).

### Shifted Mean Position

What if the equilibrium position is not at the origin $x = 0$, but at some coordinate $x = x_0$? All the physics stays the same we simply measure displacement relative to $x_0$ by replacing $x$ with $(x - x_0)$. For example, the SHM equation with a shifted mean position $x_0$ can be written as:

$$
x - x_0 = -A \sin(\omega t)
$$

(Or $x - x_0 = A \cos(\omega t)$ if the particle starts at an extreme position at $t = 0$.)

## Worked Examples

### Example 1: Time Taken to Move from $0$ to $A/2$

A particle is performing SHM of amplitude $A$ and time period $T$. Find the time taken by the particle to go from $x = 0$ to $x = \frac{A}{2}$.

**Idea / Strategy:** Start with the standard displacement equation $x = A\sin(\omega t)$ (since the particle starts at $x = 0$ when $t = 0$). Substitute $x = \frac{A}{2}$ and solve for $t$ in terms of $T$ using $\omega = \frac{2\pi}{T}$.

Let the equation of SHM be:

$$
x = A \sin(\omega t)
$$

When $x = 0$, $t = 0$. When $x = \frac{A}{2}$, substitute into the equation:

$$
\frac{A}{2} = A \sin(\omega t)
$$

Divide both sides by $A$:

$$
\sin(\omega t) = \frac{1}{2}
$$

The smallest positive angle whose sine is $\frac{1}{2}$ is $\frac{\pi}{6}$ radians, so:

$$
\omega t = \frac{\pi}{6}
$$

Substitute $\omega = \frac{2\pi}{T}$:

$$
\left(\frac{2\pi}{T}\right) t = \frac{\pi}{6}
$$

Solving for $t$:

$$
t = \frac{T}{12}
$$

Thus, the particle takes $\frac{T}{12}$ seconds to move from the mean position $0$ to $\frac{A}{2}$. (Notice this is much faster than half of a quarter-period $\frac{T}{8}$, because the particle moves fastest near the mean position!)

### Example 2: Analyzing a Shifted-Equilibrium SHM

A particle of mass $2\text{ kg}$ moves on a straight line under the action of a force $F = (8 - 2x)\text{ N}$. It is released from rest at $x = 6\text{ m}$. Find:
(a) Whether the motion is SHM,
(b) The equilibrium position,
(c) The equation of motion, and
(d) The time period $T$.

**Idea / Strategy:** Factor the force expression into the form $F = -k(x - x_0)$ to identify the force constant $k$ and equilibrium position $x_0$. Use the release point (where velocity is zero) to find the amplitude $A$ and choose the cosine form of the SHM equation.

**Step 1: Check for SHM and find equilibrium position**
Rewrite the given force $F = 8 - 2x$ by factoring out $-2$:

$$
F = -2(x - 4)
$$

This has the exact form $F = -k(x - x_0)$, where $k = 2\text{ N/m}$ and $x_0 = 4\text{ m}$.
For the equilibrium position, set $F = 0$:

$$
8 - 2x = 0 \implies x = 4\text{ m}
$$

Therefore, **yes, the motion is SHM**, with equilibrium position $x = 4\text{ m}$ and force constant $k = 2\text{ N/m}$.

**Step 2: Find amplitude and write the equation of motion**
The particle is released from rest at $x = 6\text{ m}$. Since its velocity is zero at $x = 6\text{ m}$, this point is an extreme position. The amplitude is the distance from the equilibrium position to the extreme position:

$$
A = 6 - 4 = 2\text{ m}
$$

Next, calculate the angular frequency $\omega$:

$$
\omega = \sqrt{\frac{k}{m}} = \sqrt{\frac{2}{2}} = 1\text{ s}^{-1}
$$

Because the particle starts at the positive extreme position at $t = 0$, we use the cosine form around the shifted mean position $x_0 = 4\text{ m}$:

$$
x - 4 = A \cos(\omega t)
$$

Substituting $A = 2\text{ m}$ and $\omega = 1\text{ s}^{-1}$ gives:

$$
x - 4 = 2 \cos(t)
$$

(or $x = 4 + 2\cos(t)$).

**Step 3: Find the time period**

$$
T = \frac{2\pi}{\omega} = \frac{2\pi}{1} = 2\pi\text{ s}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Restoring Force | $F = -kx$ | Force toward equilibrium; $k$ in $\text{N/m}$ or $\text{dyne/cm}$ |
| Differential Equation | $\frac{d^2x}{dt^2} + \omega^2 x = 0$ | Standard equation of linear SHM |
| Angular Frequency | $\omega = \sqrt{\frac{k}{m}} = \frac{2\pi}{T} = 2\pi f$ | Rate of phase change in $\text{rad/s}$ |
| General Solution | $x = A\sin(\omega t + \phi)$ | Position at time $t$; $A$ in $\text{m}$, $\phi$ in $\text{rad}$ |
| Path Length (Range) | $2A$ | Distance between $+A$ and $-A$; in $\text{m}$ or $\text{cm}$, $[M^0 L^1 T^0]$ |
| Time Period | $T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{m}{k}}$ | Time for one full oscillation; in $\text{s}$, $[M^0 L^0 T^1]$ |
| Frequency | $f = \frac{1}{T}$ | Oscillations per second; in $\text{Hz}$, $[M^0 L^0 T^{-1}]$ |
| Shifted Mean Position | $x - x_0 = -A\sin(\omega t)$ | SHM centered at $x = x_0$ instead of $0$ |

## Common Mistakes and JEE Traps

1. **Forgetting the minus sign in $F = -kx$:**
   - **Wrong:** Writing $F = +kx$ and concluding any force proportional to $x$ gives SHM.
   - **Right:** A force $F = +kx$ pushes the particle *away* from $x = 0$, never bringing it back. The minus sign is mandatory so the force always points toward the equilibrium position.
2. **Assuming the time from $0$ to $A/2$ is half of the time from $0$ to $A$ ($T/8$):**
   - **Wrong:** Dividing the quarter-period $T/4$ by $2$ to get $t = T/8$.
   - **Right:** Speed is not constant in SHM! The particle moves fastest near $x = 0$, so it covers the first half of the amplitude ($0$ to $A/2$) in only $T/12$, and takes the remaining $T/6$ to go from $A/2$ to $A$.
3. **Misidentifying the equilibrium position in shifted SHM:**
   - **Wrong:** In $x - 4 = 2\cos(t)$, thinking the equilibrium position is $x = 0$ and amplitude is $4 + 2 = 6\text{ m}$.
   - **Right:** Set the oscillating term to zero ($2\cos(t) = 0$) to find the equilibrium position $x = 4\text{ m}$. The coefficient of the trig function ($2\text{ m}$) is the amplitude.

## Quick Check (Try It Yourself)

1. A force $F = -100x\text{ N}$ acts on a $4\text{ kg}$ mass. What is the angular frequency $\omega$ and time period $T$ of its oscillation?

<details>
<summary>Show Answer & Explanation</summary>

Comparing $F = -100x$ with $F = -kx$, we get $k = 100\text{ N/m}$. With $m = 4\text{ kg}$:

$$
\omega = \sqrt{\frac{k}{m}} = \sqrt{\frac{100}{4}} = \sqrt{25} = 5\text{ rad/s}
$$

The time period is:

$$
T = \frac{2\pi}{\omega} = \frac{2\pi}{5}\text{ s}
$$

</details>

2. A particle executes linear SHM with an amplitude of $5\text{ cm}$. What is its total path length (range) in one oscillation, and what are the dimensions of path length?

<details>
<summary>Show Answer & Explanation</summary>

The path length (range) is the distance between the two extreme positions, which is $2A$:

$$
\text{Path length} = 2 \times 5\text{ cm} = 10\text{ cm}
$$

Its dimensions are $[M^0 L^1 T^0]$.

</details>

3. A particle's motion is described by $x - 3 = -4\sin(2t)$ (where $x$ is in meters and $t$ is in seconds). Find its equilibrium position, amplitude, and frequency.

<details>
<summary>Show Answer & Explanation</summary>

Comparing with $x - x_0 = -A\sin(\omega t)$:
- **Equilibrium position:** $x_0 = 3\text{ m}$
- **Amplitude:** $A = 4\text{ m}$
- **Angular frequency:** $\omega = 2\text{ rad/s}$

Using $\omega = 2\pi f$:

$$
f = \frac{\omega}{2\pi} = \frac{2}{2\pi} = \frac{1}{\pi}\text{ Hz}
$$

</details>

