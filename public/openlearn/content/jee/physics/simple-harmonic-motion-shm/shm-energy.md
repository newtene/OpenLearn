## Introduction

Imagine pulling a playground swing back and letting it go. At the highest point, the swing pauses for a split second all of its motion is gone, yet it holds the promise of speed. As it swoops through the bottom, it moves fastest, and then slows down again as it climbs the opposite side. Throughout this back-and-forth dance, energy is not being created or destroyed; it is simply changing costumes between stored energy and energy of motion.

In Simple Harmonic Motion (SHM), tracking how **potential energy**, **kinetic energy**, and **total mechanical energy** behave gives us a powerful alternative to Newton's laws. Instead of wrestling with forces and vectors at every instant, energy lets us connect position and speed directly, find where a particle oscillates fastest, and even determine the time period of complex systems.

**Prerequisites:** Before starting this lesson, you should be familiar with the basic equations of SHM displacement $x = A\sin(\omega t + \phi)$, velocity $v = A\omega\cos(\omega t + \phi) = \omega\sqrt{A^2 - x^2}$, and the restoring force $F = -kx$ with $\omega = \sqrt{k/m}$.

---

## Potential Energy in SHM

A restoring force $F = -kx$ always pulls a particle back toward its equilibrium (mean) position $x = 0$. Because this force depends only on position $x$, it is a **conservative force**, meaning we can associate a potential energy $U(x)$ with it.

### Deriving Potential Energy from Force

To move a particle against the restoring force by a tiny displacement $dx$, an external agent does work $dW = -F\,dx$, which gets stored as potential energy $dU$:

$$
F = -\frac{dU}{dx} = -kx
$$

Rearranging gives:

$$
dU = kx\,dx
$$

Now we integrate both sides from the mean position $x = 0$ (where we call the potential energy $U_0$) to an arbitrary displacement $x$ (where the potential energy is $U$):

$$
\int_{U_0}^{U} dU = \int_{0}^{x} kx\,dx
$$

$$
U - U_0 = \frac{1}{2}kx^2
$$

$$
U(x) = \frac{1}{2}kx^2 + U_0
$$

Here, $U_0$ is the potential energy at the mean position ($x = 0$). In most problems, we choose the reference level so that $U_0 = 0$ at $x = 0$, which simplifies the formula to:

$$
U(x) = \frac{1}{2}kx^2 = \frac{1}{2}m\omega^2 x^2
$$

Let us check the extreme values of potential energy:

- **At the mean position ($x = 0$):** Potential energy is at its minimum, $U_{\min} = U_0$ (or $0$ when $U_0 = 0$).
- **At the extreme positions ($x = \pm A$):** Potential energy reaches its maximum, $U_{\max} = \frac{1}{2}kA^2$ (or $\frac{1}{2}kA^2 + U_0$ in general).

### Potential Energy as a Function of Time

Since displacement in SHM varies with time as $x = A\sin(\omega t + \phi)$, substituting this into $U = \frac{1}{2}kx^2$ (taking $U_0 = 0$) gives:

$$
U(t) = \frac{1}{2}kA^2 \sin^2(\omega t + \phi) = \frac{1}{2}m\omega^2 A^2 \sin^2(\omega t + \phi)
$$

If the initial phase $\phi = 0$ (meaning the particle starts at the mean position at $t = 0$), this becomes $U(t) = \frac{1}{2}m\omega^2 A^2 \sin^2(\omega t)$.

### Potential Energy vs. Displacement: The Parabolic Well

Because $U(x) = \frac{1}{2}kx^2 + U_0$ is quadratic in $x$, plotting $U$ against $x$ produces an upward-opening **parabola** centered at the equilibrium position $x = 0$. Near $x = 0$ the curve is flat (zero slope, meaning zero force $F = -dU/dx$), and as the particle moves toward $+A$ or $-A$, the curve steepens symmetrically, climbing to $U_{\max} = \frac{1}{2}kA^2$.

![Parabolic potential energy curve of a simple harmonic oscillator as a function of displacement](assets/shm-potential-parabola.webp)
*Figure: Parabolic potential energy well of a harmonic oscillator showing how potential energy rises symmetrically on both sides of the equilibrium position.*

---

## Kinetic Energy in SHM

Kinetic energy measures the energy of motion. Where a particle moves fastest (at the mean position), kinetic energy is maximum; where it momentarily stops to turn around (at the extremes), kinetic energy drops to zero.

### Kinetic Energy in Terms of Displacement

For a particle of mass $m$ in SHM, the speed at displacement $x$ is $v = \omega\sqrt{A^2 - x^2}$. Substituting this into $K = \frac{1}{2}mv^2$ gives:

$$
K(x) = \frac{1}{2}m\omega^2(A^2 - x^2)
$$

Using $k = m\omega^2$, we can write this neatly in terms of the force constant $k$:

$$
K(x) = \frac{1}{2}k(A^2 - x^2)
$$

From this expression:

- **At the mean position ($x = 0$):** Kinetic energy is maximum, $K_{\max} = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2$.
- **At the extreme positions ($x = \pm A$):** Kinetic energy is zero, $K_{\min} = 0$.

### Kinetic Energy in Terms of Time

Using the velocity-time relation $v = A\omega\cos(\omega t + \phi)$, the kinetic energy at any instant $t$ is:

$$
K(t) = \frac{1}{2}mv^2 = \frac{1}{2}m\omega^2 A^2 \cos^2(\omega t + \phi)
$$

When the initial phase $\phi = 0$, this simplifies to $K(t) = \frac{1}{2}m\omega^2 A^2 \cos^2(\omega t)$. Notice that while $x$ and $v$ oscillate with period $T$, $\sin^2(\omega t)$ and $\cos^2(\omega t)$ repeat twice every cycle so both $U$ and $K$ oscillate with a period of $T/2$ (and frequency $2f$).

---

## Total Mechanical Energy in SHM

If no friction or damping acts on the oscillator, mechanical energy is conserved. As potential energy rises, kinetic energy falls by the exact same amount so their sum never changes.

### Constancy with Respect to Position

Adding $U(x)$ and $K(x)$ (with $U_0 = 0$) at any position $x$:

$$
E = U + K = \frac{1}{2}kx^2 + \frac{1}{2}k(A^2 - x^2)
$$

$$
E = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2 = \text{constant}
$$

The $x^2$ terms cancel out completely, proving that total energy does not depend on position $x$.

### Constancy with Respect to Time

Adding $U(t)$ and $K(t)$ at any time $t$:

$$
E = U + K = \frac{1}{2}m\omega^2 A^2 \sin^2(\omega t + \phi) + \frac{1}{2}m\omega^2 A^2 \cos^2(\omega t + \phi)
$$

Factoring out $\frac{1}{2}m\omega^2 A^2$ and using the identity $\sin^2\theta + \cos^2\theta = 1$:

$$
E = \frac{1}{2}m\omega^2 A^2 \left[\sin^2(\omega t + \phi) + \cos^2(\omega t + \phi)\right] = \frac{1}{2}m\omega^2 A^2 = \frac{1}{2}kA^2 = \text{constant}
$$

If the potential energy at the mean position is a non-zero constant $U_0$, then the total energy is simply shifted by that constant:

$$
E = \frac{1}{2}kA^2 + U_0
$$

Notice also that total energy is proportional to the square of the amplitude ($E \propto A^2$). Doubling the amplitude of oscillation quadruples the total energy!

---

## Energy Graphs in SHM

Visualizing how $K$, $U$, and $E$ change with both time ($\omega t$) and displacement ($x$) makes the energy trade-off immediately clear.

### Energy vs. Time (or $\omega t$)

When $\phi = 0$, the particle starts at $x = 0$ with maximum speed:

![Graph of potential energy, kinetic energy, and total energy versus time for simple harmonic motion](assets/shm-energy-vs-time.webp)
*Figure: Variation of kinetic energy, potential energy, and constant total mechanical energy over time in simple harmonic motion.*

- At $\omega t = 0$ ($t = 0$): $K = E$ (maximum) and $U = 0$.
- At $\omega t = \pi/4$ ($t = T/8$): $K = U = E/2$. The curves cross!
- At $\omega t = \pi/2$ ($t = T/4$): $K = 0$ and $U = E$ (maximum).
- At $\omega t = \pi$ ($t = T/2$): $K = E$ and $U = 0$ again.
- The total energy $E = \frac{1}{2}kA^2$ remains a flat horizontal line at all times.

### Energy vs. Displacement ($x$)

Plotting energy against displacement $x$ between $-A$ and $+A$:

- **Potential Energy ($U = \frac{1}{2}kx^2$):** An upward-opening parabola, $0$ at $x = 0$ and $\frac{1}{2}kA^2$ at $x = \pm A$.
- **Kinetic Energy ($K = \frac{1}{2}k(A^2 - x^2)$):** A downward-opening (inverted) parabola, $\frac{1}{2}kA^2$ at $x = 0$ and $0$ at $x = \pm A$.
- **Total Energy ($E = \frac{1}{2}kA^2$):** A horizontal straight line.
- **Intersection Point:** Setting $K = U$ gives $\frac{1}{2}k(A^2 - x^2) = \frac{1}{2}kx^2 \implies 2x^2 = A^2 \implies x = \pm \frac{A}{\sqrt{2}}$. At these two positions, kinetic energy equals potential energy, and each equals half the total energy ($\frac{1}{4}kA^2$).

---

## Average Energy in SHM: Time Average vs. Position Average

When someone asks for the "average" energy of an oscillator, you must ask: *averaged over time, or averaged over position?* Those two averages give **different** answers! Here is why: the particle moves fast through the center and lingers near the turning points, so it spends more *time* where potential energy is high than where kinetic energy is high.

### Time-Average Energy Over One Cycle

Over one complete cycle ($t = 0$ to $t = T$), the average value of both $\cos^2(\omega t)$ and $\sin^2(\omega t)$ is $\frac{1}{2}$. Assuming $U_0 = 0$:

$$
\langle KE \rangle_t = \left\langle \frac{1}{2}m\omega^2 A^2 \cos^2(\omega t) \right\rangle_t = \frac{1}{2}m\omega^2 A^2 \left(\frac{1}{2}\right) = \frac{1}{4}m\omega^2 A^2 = \frac{1}{4}kA^2
$$

$$
\langle PE \rangle_t = \left\langle \frac{1}{2}m\omega^2 A^2 \sin^2(\omega t) \right\rangle_t = \frac{1}{2}m\omega^2 A^2 \left(\frac{1}{2}\right) = \frac{1}{4}m\omega^2 A^2 = \frac{1}{4}kA^2
$$

$$
\langle TE \rangle_t = \left\langle \frac{1}{2}m\omega^2 A^2 \right\rangle_t = \frac{1}{2}m\omega^2 A^2 = \frac{1}{2}kA^2
$$

Over time, kinetic and potential energy share the total energy equally: each averages to **half** of the total energy ($\frac{1}{4}kA^2$ each).

### Position-Average Energy Between $x = -A$ and $x = +A$

To average a quantity $f(x)$ over position from $x = -A$ to $x = +A$, we integrate $f(x)\,dx$ over the path length $2A$:

$$
\langle KE \rangle_x = \frac{\int_{-A}^{A} \frac{1}{2}m\omega^2(A^2 - x^2)\,dx}{\int_{-A}^{A} dx} = \frac{\frac{1}{2}m\omega^2 \left[A^2 x - \frac{x^3}{3}\right]_{-A}^{A}}{2A} = \frac{\frac{1}{2}m\omega^2 \left(\frac{4A^3}{3}\right)}{2A} = \frac{1}{3}kA^2
$$

$$
\langle PE \rangle_x = \frac{\int_{-A}^{A} \frac{1}{2}kx^2\,dx}{\int_{-A}^{A} dx} = \frac{\frac{1}{2}k \left[\frac{x^3}{3}\right]_{-A}^{A}}{2A} = \frac{\frac{1}{2}k \left(\frac{2A^3}{3}\right)}{2A} = \frac{1}{6}kA^2
$$

$$
\langle TE \rangle_x = \frac{\int_{-A}^{A} \frac{1}{2}kA^2\,dx}{\int_{-A}^{A} dx} = \frac{1}{2}kA^2
$$

Notice that $\langle KE \rangle_x + \langle PE \rangle_x = \frac{1}{3}kA^2 + \frac{1}{6}kA^2 = \frac{1}{2}kA^2 = \langle TE \rangle_x$.

| Averaging Method | $\langle KE \rangle$ | $\langle PE \rangle$ | $\langle TE \rangle$ | Ratio $\langle KE \rangle : \langle PE \rangle$ |
|---|---|---|---|---|
| **Time average** (one cycle) | $\frac{1}{4}kA^2$ | $\frac{1}{4}kA^2$ | $\frac{1}{2}kA^2$ | $1 : 1$ |
| **Position average** ($-A$ to $+A$) | $\frac{1}{3}kA^2$ | $\frac{1}{6}kA^2$ | $\frac{1}{2}kA^2$ | $2 : 1$ |

---

## Progressive Worked Examples

### Example 1: Finding Total Energy from Potential Energy at Half Amplitude

**Problem:** The potential energy of a particle in SHM is $2.5\text{ J}$ when its displacement is half of the amplitude ($x = A/2$). Determine the total energy of the particle (assuming $U_0 = 0$).

**Idea / Strategy:** Express both potential energy and total energy in terms of $\frac{1}{2}kA^2$, then use the ratio to solve directly without needing $k$ or $A$.

**Step 1:** Write the formulas for total energy and potential energy at displacement $x$:

$$
\text{T.E.} = \frac{1}{2}kA^2, \qquad \text{P.E.} = \frac{1}{2}kx^2
$$

**Step 2:** Substitute $x = \frac{A}{2}$ and $\text{P.E.} = 2.5\text{ J}$:

$$
2.5 = \frac{1}{2}k\left(\frac{A}{2}\right)^2 = \frac{1}{4}\left(\frac{1}{2}kA^2\right)
$$

**Step 3:** Solve for $\frac{1}{2}kA^2$:

$$
\text{T.E.} = \frac{1}{2}kA^2 = 4 \times 2.5\text{ J} = 10\text{ J}
$$

---

### Example 2: Total Energy with Non-Zero Potential Energy at Mean Position

**Problem:** The potential energy at the mean position of a particle executing SHM is $3\text{ J}$. If its mean kinetic energy over time is $4\text{ J}$, find its total energy.

**Idea / Strategy:** When $U_0 \neq 0$, total energy equals the oscillation energy $\frac{1}{2}kA^2$ plus the baseline potential energy $U_0$. Use the time-averaged kinetic energy $\langle KE \rangle_t = \frac{1}{4}kA^2$ to find $\frac{1}{2}kA^2$ first.

**Step 1:** Identify the given values:

$$
U_0 = 3\text{ J}, \qquad \langle KE \rangle_t = \frac{1}{4}kA^2 = 4\text{ J}
$$

**Step 2:** Find the oscillation energy $\frac{1}{2}kA^2$:

$$
\frac{1}{2}kA^2 = 2 \times \left(\frac{1}{4}kA^2\right) = 2 \times 4\text{ J} = 8\text{ J}
$$

**Step 3:** Add $U_0$ to get the total mechanical energy:

$$
\text{T.E.} = \frac{1}{2}kA^2 + U_0 = 8\text{ J} + 3\text{ J} = 11\text{ J}
$$

---

### Example 3: Analyzing a Quadratic Potential Energy Function

**Problem:** The potential energy of a particle of mass $0.1\text{ kg}$ moving along the $x$-axis is given by $U = 5x(x - 4)\text{ J}$, where $x$ is in meters. Analyze the motion: find the force, equilibrium position, where speed is maximum, and the angular frequency $\omega$.

**Idea / Strategy:** Differentiate $U(x)$ using $F = -dU/dx$ to test whether the force is linear and restoring, then read off the equilibrium position, force constant $k$, and $\omega = \sqrt{k/m}$.

**Step 1:** Expand $U(x)$ and compute the force $F = -\frac{dU}{dx}$:

$$
U(x) = 5x^2 - 20x\text{ J}
$$

$$
F = -\frac{dU}{dx} = -(10x - 20) = -10x + 20 = -10(x - 2)\text{ N}
$$

**Step 2:** Identify the equilibrium position and nature of motion:
Setting $F = 0$ gives $x = 2\text{ m}$ as the equilibrium (mean) position. Because $F = -10(x - 2)$ is proportional to the displacement $(x - 2)$ from equilibrium and directed toward $x = 2\text{ m}$, the particle executes SHM with force constant $k = 10\text{ N/m}$. The speed of the particle is maximum at the mean position $x = 2\text{ m}$.

**Step 3:** Calculate the acceleration and angular frequency $\omega$:

$$
a = \frac{F}{m} = -\frac{10(x - 2)}{0.1} = -100(x - 2)\text{ m/s}^2
$$

Comparing with the standard SHM equation $a = -\omega^2(x - 2)$:

$$
\omega = \sqrt{\frac{10}{0.1}} = \sqrt{100} = 10\text{ s}^{-1}
$$

---

### Example 4: Time Period of Small Oscillations from a Cosine Potential

**Problem:** A particle of mass $m$ is located in a potential field given by $U(x) = U_0(1 - \cos(ax))$, where $U_0$ and $a$ are positive constants. Find the time period $T$ of small oscillations about $x = 0$.

**Idea / Strategy:** Compute the restoring force $F = -dU/dx$, apply the small-angle approximation $\sin(ax) \approx ax$ for small $ax$, identify the effective force constant $k_{\text{eff}}$, and use $T = 2\pi\sqrt{m/k_{\text{eff}}}$.

**Step 1:** Differentiate $U(x)$ to find the force:

$$
F = -\frac{dU}{dx} = -U_0\left[0 - (-\sin(ax))\cdot a\right] = -U_0 a \sin(ax)
$$

**Step 2:** Apply the small-oscillation approximation:
For small amplitudes, $ax$ is very small, so $\sin(ax) \approx ax$:

$$
F \approx -U_0 a(ax) = -U_0 a^2 x
$$

**Step 3:** Read off the effective force constant $k_{\text{eff}} = U_0 a^2$ and find the time period:

$$
T = 2\pi\sqrt{\frac{m}{k_{\text{eff}}}} = 2\pi\sqrt{\frac{m}{U_0 a^2}}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
|---|---|---|
| Potential energy (position) | $U(x) = \frac{1}{2}kx^2 + U_0$ | Energy due to position; $U_0 = U(0)$, SI unit: $\text{J}$ |
| Potential energy (time) | $U(t) = \frac{1}{2}m\omega^2 A^2 \sin^2(\omega t + \phi)$ | Assumes $U_0 = 0$; oscillates with period $T/2$ ($\text{J}$) |
| Kinetic energy (position) | $K(x) = \frac{1}{2}k(A^2 - x^2)$ | Energy of motion; max at $x = 0$, zero at $x = \pm A$ ($\text{J}$) |
| Kinetic energy (time) | $K(t) = \frac{1}{2}m\omega^2 A^2 \cos^2(\omega t + \phi)$ | Oscillates with period $T/2$ ($\text{J}$) |
| Total mechanical energy | $E = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2$ | Constant in $x$ and $t$ (add $U_0$ if $U_0 \neq 0$) ($\text{J}$) |
| Time-averaged energies | $\langle KE \rangle_t = \langle PE \rangle_t = \frac{1}{4}kA^2$ | Mean over one full cycle $T$ (with $U_0 = 0$) ($\text{J}$) |
| Position-averaged energies | $\langle KE \rangle_x = \frac{1}{3}kA^2$, $\langle PE \rangle_x = \frac{1}{6}kA^2$ | Mean over $-A \le x \le +A$ (with $U_0 = 0$) ($\text{J}$) |
| Time period from $U(x)$ | $T = 2\pi\sqrt{\frac{m}{k_{\text{eff}}}}$ | From small-oscillation restoring force $F \approx -k_{\text{eff}}x$ ($\text{s}$) |

---

## Common Mistakes and JEE Traps

- **Wrong:** Assuming $U = 0$ at the mean position in every problem, so $\text{T.E.} = \frac{1}{2}kA^2$ always.
  **Right:** Always check whether a baseline $U_0$ is given at the mean position. If $U(0) = U_0 \neq 0$, then $\text{T.E.} = \frac{1}{2}kA^2 + U_0$ and $\langle PE \rangle_t = \frac{1}{4}kA^2 + U_0$.

- **Wrong:** Using $\frac{1}{4}kA^2$ for *both* time-average and position-average kinetic/potential energy.
  **Right:** Time-averages give $\langle KE \rangle_t = \langle PE \rangle_t = \frac{1}{4}kA^2$, whereas position-averages between $-A$ and $+A$ give $\langle KE \rangle_x = \frac{1}{3}kA^2$ and $\langle PE \rangle_x = \frac{1}{6}kA^2$.

- **Wrong:** Thinking kinetic energy and potential energy oscillate with the same frequency $f$ as displacement $x$.
  **Right:** Because $U \propto \sin^2(\omega t)$ and $K \propto \cos^2(\omega t)$, both $U$ and $K$ complete two full cycles in one SHM period $T$, so their frequency is $2f$ (period $T/2$).

- **Wrong:** Concluding that $K = U$ occurs at half the amplitude ($x = \pm A/2$).
  **Right:** At $x = A/2$, $U = \frac{1}{4}E$ and $K = \frac{3}{4}E$. Equality $K = U = E/2$ occurs at $x = \pm \frac{A}{\sqrt{2}}$ (and at $t = \frac{T}{8}$ when starting from $x = 0$).

---

## Quick Check (Try It Yourself)

1. A particle in SHM has a total mechanical energy of $16\text{ J}$ (with $U_0 = 0$). What are its potential energy and kinetic energy when its displacement is $x = A/2$?

<details>
<summary>Show Answer & Explanation</summary>

At $x = A/2$, the potential energy is:

$$U = \frac{1}{2}k\left(\frac{A}{2}\right)^2 = \frac{1}{4}\left(\frac{1}{2}kA^2\right) = \frac{16\text{ J}}{4} = 4\text{ J}$$

Since total energy is $E = U + K = 16\text{ J}$, the kinetic energy is:

$$K = 16\text{ J} - 4\text{ J} = 12\text{ J}$$

</details>

2. Starting from the mean position ($x = 0$ at $t = 0$), after what minimum time (in terms of $T$) does the kinetic energy of a particle in SHM become equal to its potential energy?

<details>
<summary>Show Answer & Explanation</summary>

Setting $KE = PE$ (with $U_0 = 0$):

$$\frac{1}{2}k(A^2 - x^2) = \frac{1}{2}kx^2 \implies 2x^2 = A^2 \implies x = \pm\frac{A}{\sqrt{2}}$$

Since $x = A\sin(\omega t)$, the minimum phase covered is $\omega t = \frac{\pi}{4}$:

$$\frac{2\pi}{T}t = \frac{\pi}{4} \implies t = \frac{T}{8}$$

</details>

3. What is the ratio of the position-averaged potential energy $\langle PE \rangle_x$ (between $-A$ and $+A$) to the time-averaged potential energy $\langle PE \rangle_t$ (over one cycle) for an SHM with $U_0 = 0$?

<details>
<summary>Show Answer & Explanation</summary>

The position-averaged potential energy is $\langle PE \rangle_x = \frac{1}{6}kA^2$, and the time-averaged potential energy is $\langle PE \rangle_t = \frac{1}{4}kA^2$. Their ratio is:

$$\frac{\langle PE \rangle_x}{\langle PE \rangle_t} = \frac{\frac{1}{6}kA^2}{\frac{1}{4}kA^2} = \frac{4}{6} = \frac{2}{3}$$

</details>

