## Introduction

When you pluck a guitar string or blow across the top of a bottle, you do not see ripples racing away endlessly instead, the string or air column vibrates in place with a steady, stationary pattern. These patterns are **standing waves** (or stationary waves), and they are the foundation of musical instruments, acoustic resonance, and wave behavior in bounded media.

Think of two people holding opposite ends of a jump rope and shaking it with the exact same rhythm. Waves travel from both ends toward the center, overlap, and combine into loops that appear to oscillate up and down in place rather than moving left or right.

Before diving in, make sure you are comfortable with:
- The equation of a plane progressive wave: $y = A \sin(\omega t - kx)$
- Wave parameters: angular frequency $\omega = 2\pi f = \frac{2\pi}{T}$, wave number $k = \frac{2\pi}{\lambda}$, and wave speed $v = \frac{\omega}{k} = f\lambda$
- The principle of superposition: $y(x, t) = y_1(x, t) + y_2(x, t)$

---

## Formation of Standing Waves by Superposition

A standing wave is formed when **two identical waves** (same frequency, speed, and amplitude) travelling in **opposite directions** along the same line interfere.

![Two opposing waves interfering to form a standing wave](assets/standing-waves-superposition-svg.webp)
*Figure: Superposition of two identical waves travelling in opposite directions produces a stationary standing wave pattern.*

Consider two such waves travelling along a string:
- A wave travelling in the positive $x$-direction:

$$
y_1 = A \sin(\omega t - kx)
$$

- An identical wave travelling in the negative $x$-direction:

$$
y_2 = A \sin(\omega t + kx)
$$

By the principle of superposition, the resultant displacement $y(x, t)$ at any position $x$ and time $t$ is the sum of the two individual displacements:

$$
y = y_1 + y_2 = A \sin(\omega t - kx) + A \sin(\omega t + kx)
$$

### Step-by-Step Derivation

Using the trigonometric identity $\sin(C - D) + \sin(C + D) = 2 \sin C \cos D$ with $C = \omega t$ and $D = kx$, we combine the two terms:

$$
y = 2A \cos(kx) \sin(\omega t)
$$

Similarly, if the two opposing waves are written as $y_1 = A \sin(kx - \omega t)$ and $y_2 = A \sin(kx + \omega t)$ (or with an appropriate phase shift), their superposition yields the equivalent standing wave form:

$$
y = 2A \sin(kx) \cos(\omega t)
$$

Notice what happened to the variables $x$ and $t$: they are now **separated** into a spatial factor $\cos(kx)$ (or $\sin(kx)$) and a time factor $\sin(\omega t)$ (or $\cos(\omega t)$).

---

## Verification of the Differential Wave Equation

Does a standing wave still count as a wave? To check, we test whether $y = 2A \cos(kx) \sin(\omega t)$ satisfies the one-dimensional differential wave equation:

$$
\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}
$$

### Differentiating with Respect to Time

Taking the first and second partial derivatives of $y = 2A \cos(kx) \sin(\omega t)$ with respect to $t$ (treating $x$ as constant):

$$
\frac{\partial y}{\partial t} = 2A \omega \cos(kx) \cos(\omega t)
$$

$$
\frac{\partial^2 y}{\partial t^2} = -2A \omega^2 \cos(kx) \sin(\omega t) = -\omega^2 y
$$

### Differentiating with Respect to Position

Taking the first and second partial derivatives with respect to $x$ (treating $t$ as constant):

$$
\frac{\partial y}{\partial x} = -2A k \sin(kx) \sin(\omega t)
$$

$$
\frac{\partial^2 y}{\partial x^2} = -2A k^2 \cos(kx) \sin(\omega t) = -k^2 y
$$

### Comparing Both Sides

Substituting into the wave equation using $v = \frac{\omega}{k}$ (so $\omega^2 = v^2 k^2$):

$$
v^2 \frac{\partial^2 y}{\partial x^2} = v^2 (-k^2 y) = -(v k)^2 y = -\omega^2 y = \frac{\partial^2 y}{\partial t^2}
$$

Because $y(x, t)$ satisfies $\frac{\partial^2 y}{\partial x^2} = \frac{1}{v^2} \frac{\partial^2 y}{\partial t^2}$, it **does represent a wave**. However, because it cannot be written in the travelling-wave form $f(ax \pm bt)$, the wave profile does not propagate through space it is a **standing (stationary) wave**.

---

## Position-Dependent Amplitude, Nodes, and Antinodes

In a travelling wave, every particle oscillates with the same amplitude $A$. In a standing wave $y = [2A \cos(kx)] \sin(\omega t)$, the amplitude depends on position $x$:

![Standing wave diagram showing nodes, antinodes, and wavelength](assets/standing-wave-nodes-antinodes.webp)
*Figure: A standing wave showing nodes (points of zero displacement) and antinodes (points of maximum displacement) along with their spacing.*

$$
A_s(x) = 2A \cos(kx)
$$

This amplitude varies periodically with **position** $x$ (unlike beats, where amplitude varies with time). Depending on the value of $\cos(kx)$, some points never move at all while others oscillate with double the individual wave amplitude.

### Nodes (Points of Zero Amplitude)

Points where the amplitude is always minimum ($A_{\min} = 0$) are called **nodes**. For $y = 2A \cos(kx) \sin(\omega t)$, nodes occur where:

$$
\cos(kx) = 0 \implies kx = \frac{\pi}{2}, \frac{3\pi}{2}, \frac{5\pi}{2}, \dots
$$

Substituting $k = \frac{2\pi}{\lambda}$ gives the node positions:

$$
x = \frac{\lambda}{4}, \frac{3\lambda}{4}, \frac{5\lambda}{4}, \dots
$$

Key properties of nodes:
- **Equal spacing:** The distance between any two adjacent nodes is $\frac{\lambda}{2}$.
- **Permanently at rest:** Because $A_s = 0$, the displacement $y = 0$ and particle velocity $\frac{\partial y}{\partial t} = 0$ for all values of time $t$, even though the medium is not physically clamped at these points.

### Antinodes (Points of Maximum Amplitude)

Points where the amplitude is maximum ($A_{\max} = \pm 2A$) are called **antinodes**. For $y = 2A \cos(kx) \sin(\omega t)$, antinodes occur where:

$$
\cos(kx) = \pm 1 \implies kx = 0, \pi, 2\pi, 3\pi, \dots
$$

Substituting $k = \frac{2\pi}{\lambda}$ gives the antinode positions:

$$
x = 0, \frac{\lambda}{2}, \lambda, \frac{3\lambda}{2}, \dots
$$

Key properties of antinodes:
- **Equal spacing:** Like nodes, adjacent antinodes are separated by $\frac{\lambda}{2}$.
- **Alternating pattern:** Nodes and antinodes alternate along the medium, with the distance between a node and its adjacent antinode equal to $\frac{\lambda}{4}$.
- **Maximum velocity:** Since antinodes have the largest displacement amplitude $2A$, their maximum speed $A_{\max}\omega = 2A\omega$ is also the largest in the medium.

*(Note: If the standing wave equation is written as $y = 2A \sin(kx) \cos(\omega t)$, the roles of $\sin$ and $\cos$ swap: nodes are at $x = 0, \frac{\lambda}{2}, \lambda, \dots$ and antinodes are at $x = \frac{\lambda}{4}, \frac{3\lambda}{4}, \frac{5\lambda}{4}, \dots$, while all spacings $\frac{\lambda}{2}$ between consecutive nodes/antinodes and $\frac{\lambda}{4}$ between a node and adjacent antinode remain identical.)*

---

## Segment Phase Behavior and Time Snapshots

The nodes divide the medium into distinct **segments** (or **loops**), each of length $\frac{\lambda}{2}$.

![Incident and reflected waves forming nodes and antinodes](assets/incident-reflected-standing-wave-jpg.webp)
*Figure: Resonance between an incident wave and a reflected wave showing how constructive and destructive interference create nodes and antinodes.*

- **Within a single segment:** All particles vibrate **in the same phase** they reach their positive extremes together, pass through the mean position together, and reach their negative extremes together.
- **Across adjacent segments:** Particles in one segment vibrate in **opposite phase** ($\pi$ radians out of phase) compared to particles in the neighbouring segment.
- **Twice per period:** All particles in the medium pass through their mean position ($y = 0$) simultaneously with their maximum speed $A_s \omega$, reversing their direction of motion after each half-cycle.

### Snapshots Over One Time Period $T$

Consider a standing wave oscillating as $y(x, t) = 2A \sin(kx) \cos(\omega t)$ (or $2A \cos(kx) \cos(\omega t)$) over one complete time period $T = \frac{2\pi}{\omega}$:

| Instant $t$ | Time Factor $\cos(\omega t)$ | Shape & Motion of the Medium |
| :--- | :--- | :--- |
| $t = 0$ | $+1$ | All particles are at their **extreme positions** ($\pm A_s$); instantaneous velocity is zero everywhere. |
| $t = \frac{T}{4}$ | $0$ | All particles pass simultaneously through their **mean position** ($y = 0$, flat line) with **maximum speed** $A_s \omega$. |
| $t = \frac{T}{2}$ | $-1$ | All particles reach the **opposite extreme positions** ($\mp A_s$); every loop has inverted relative to $t = 0$. |
| $t = \frac{3T}{4}$ | $0$ | All particles again pass simultaneously through their **mean position** ($y = 0$) with **maximum speed**, moving in the opposite direction to $t = \frac{T}{4}$. |
| $t = T$ | $+1$ | All particles return to their initial extreme positions at $t = 0$, completing one full oscillation cycle. |

---

## Longitudinal Standing Waves: Displacement vs. Pressure

Standing waves can be either **transverse** (such as waves on a stretched string) or **longitudinal** (such as sound waves in an organ pipe or longitudinal vibrations in a metal rod).

In a longitudinal wave, the pressure variation $p$ is related to the spatial gradient of displacement $y$:

$$
p = -B \frac{\partial y}{\partial x}
$$

where $B$ is the bulk modulus of the medium. Because $\frac{\partial}{\partial x}$ turns a sine into a cosine (and vice versa), the **pressure wave and displacement wave have a phase difference of $\frac{\pi}{2}$**.

This $\frac{\pi}{2}$ phase shift leads to a crucial reversal between displacement and pressure:
- **Displacement nodes = Pressure antinodes:** At points where particle displacement is permanently zero (minimum displacement), particles from both sides compress and rarefy against that point, producing **maximum pressure variation**.
- **Displacement antinodes = Pressure nodes:** At points where particle displacement is maximum, particles move freely together without bunching up, so the pressure remains at its normal equilibrium value (**minimum pressure variation**).

---

## Energy Confinement and KE–PE Oscillation

In a travelling wave, energy flows continuously from one region of the medium to another. In a standing wave, however, **no energy can be transmitted across the nodes** because the particles at the nodes are permanently at rest.

Instead, the energy remains **confined within each segment** between two consecutive nodes and continuously transforms back and forth between kinetic energy (KE) and elastic potential energy (PE):
- **At extreme positions ($t = 0, \frac{T}{2}$):** All particles momentarily stop. **Kinetic energy is minimum (zero)**, and **elastic potential energy is maximum**.
- **At the mean position ($t = \frac{T}{4}, \frac{3T}{4}$):** All particles pass through equilibrium simultaneously at maximum speed. **Kinetic energy is maximum**, and **elastic potential energy is minimum**.
- **Conservation within a segment:** At every instant, the total mechanical energy ($\text{KE} + \text{elastic PE}$) confined inside each segment remains constant.

---

## Partially Standing Waves and Standing Wave Ratio (SWR)

What happens if the two opposing waves have **unequal amplitudes**, say $A_1$ and $A_2$ with $A_1 \neq A_2$?

In this case, destructive interference at the nodes is incomplete:

$$
A_{\min} = |A_1 - A_2| \neq 0
$$

Because the nodes are no longer permanently at rest, **some energy passes across the nodes**, and the resulting wave is called a **partially standing wave**. At the antinodes, constructive interference still gives the maximum amplitude:

$$
A_{\max} = A_1 + A_2
$$

To measure how close a wave is to a pure standing wave, we define the **Standing Wave Ratio (SWR)**:

$$
\text{SWR} = \frac{A_{\max}}{A_{\min}} = \frac{A_1 + A_2}{|A_1 - A_2|}
$$

Special cases of SWR:
- **Purely progressive wave ($A_2 = 0$):** $\text{SWR} = \frac{A_1}{A_1} = 1$ (minimum possible value).
- **Perfectly standing wave ($A_1 = A_2$):** $\text{SWR} = \frac{2A_1}{0} = \infty$ (maximum possible value).
- **Partially standing wave ($A_1 \neq A_2$, both nonzero):** $1 < \text{SWR} < \infty$.

---

## Comparison: Travelling Waves vs. Standing Waves

The table below summarizes the six fundamental differences between a travelling (progressive) wave and a standing (stationary) wave:

| Property | Travelling Wave | Standing Wave |
| :--- | :--- | :--- |
| **1. Propagation of disturbance** | The disturbance propagates through the medium with a definite velocity $v$. | The disturbance is confined to the region where it is produced. |
| **2. Particle amplitude** | All particles oscillate with the same amplitude $A$. | Different particles oscillate with different position-dependent amplitudes $A_s(x)$. |
| **3. Points permanently at rest** | No particle remains permanently at rest. | Particles at nodes always remain at rest. |
| **4. Crossing mean position** | There is no instant when all particles are at the mean position together. | All particles cross their mean position simultaneously twice in each period. |
| **5. Phase of nearby particles** | Phases of adjacent particles are continuously different. | All particles between two successive nodes move in the same phase (reaching extremes together). |
| **6. Energy transmission** | Energy is transmitted from one region of space to another. | Energy is confined within each segment and does not cross nodes. |

---

## Worked Examples

### Example 1: Standing Wave on a Fixed String

The vibrations of a string of length $60\text{ cm}$ fixed at both ends are represented by the equation:

$$
y = 4 \sin\left(\frac{\pi x}{15}\right) \cos(96\pi t)
$$

where $x$ and $y$ are in $\text{cm}$ and $t$ is in seconds. Find:
(a) the maximum displacement at $x = 5\text{ cm}$,
(b) the locations of the nodes along the string,
(c) the velocity of the particle at $x = 7.5\text{ cm}$ and $t = 0.25\text{ s}$, and
(d) the equations of the component waves whose superposition gives this standing wave.

**Idea / Strategy:** Compare the given equation with the standard standing wave form $y = A_s(x) \cos(\omega t)$ to extract the position-dependent amplitude $A_s(x) = 4 \sin\left(\frac{\pi x}{15}\right)$ and angular frequency $\omega = 96\pi\text{ rad/s}$. Use $A_s(x) = 0$ for nodes, $\frac{\partial y}{\partial t}$ for particle velocity, and the product-to-sum identity $2 \sin A \cos B = \sin(A + B) + \sin(A - B)$ to split the wave into two opposing travelling waves.

**Step-by-step solution:**

**(a) Maximum displacement at $x = 5\text{ cm}$:**
Substitute $x = 5\text{ cm}$ into the equation:

$$
y = 4 \sin\left(\frac{5\pi}{15}\right) \cos(96\pi t) = 4 \sin\left(\frac{\pi}{3}\right) \cos(96\pi t) = 4 \left(\frac{\sqrt{3}}{2}\right) \cos(96\pi t) = 2\sqrt{3} \cos(96\pi t)\text{ cm}
$$

The displacement $y$ is maximum when $\cos(96\pi t) = 1$:

$$
(y_{\max})_{x = 5\text{ cm}} = 2\sqrt{3}\text{ cm}
$$

**(b) Locations of the nodes:**
At nodes, the amplitude of the wave is zero:

$$
4 \sin\left(\frac{\pi x}{15}\right) = 0 \implies \frac{\pi x}{15} = 0, \pi, 2\pi, 3\pi, 4\pi, \dots
$$

Solving for $x$ within the string length $0 \le x \le 60\text{ cm}$:

$$
x = 0, 15, 30, 45, 60\text{ cm}
$$

**(c) Particle velocity at $x = 7.5\text{ cm}$ and $t = 0.25\text{ s}$:**
Differentiate $y$ with respect to $t$ keeping $x$ constant:

$$
v_p = \frac{\partial y}{\partial t} = -4 \sin\left(\frac{\pi x}{15}\right) \sin(96\pi t) \times 96\pi = -384\pi \sin\left(\frac{\pi x}{15}\right) \sin(96\pi t)
$$

Substitute $x = 7.5\text{ cm}$ and $t = 0.25\text{ s}$:

$$
v_p = -384\pi \sin\left(\frac{7.5\pi}{15}\right) \sin(96\pi \times 0.25) = -384\pi \sin\left(\frac{\pi}{2}\right) \sin(24\pi)
$$

Since $\sin(24\pi) = 0$:

$$
v_p = 0
$$

**(d) Equations of the component waves:**
Using $2 \sin A \cos B = \sin(A + B) + \sin(A - B)$:

$$
y = 4 \sin\left(\frac{\pi x}{15}\right) \cos(96\pi t) = 2 \left[ \sin\left(\frac{\pi x}{15} + 96\pi t\right) + \sin\left(\frac{\pi x}{15} - 96\pi t\right) \right]
$$

Using $\sin(-\theta) = -\sin\theta$ on the second term:

$$
y = 2 \sin\left(96\pi t + \frac{\pi x}{15}\right) - 2 \sin\left(96\pi t - \frac{\pi x}{15}\right)
$$

Thus, $y = y_1 + y_2$ with component waves:

$$
y_1 = -2 \sin\left(96\pi t - \frac{\pi x}{15}\right)\text{ cm}, \qquad y_2 = 2 \sin\left(96\pi t + \frac{\pi x}{15}\right)\text{ cm}
$$

---

### Example 2: Longitudinal Standing Waves in a Clamped Metallic Rod

A metallic rod of length $L = 1\text{ m}$ is rigidly clamped at its midpoint ($x = L/2 = 0.5\text{ m}$). Longitudinal stationary waves are set up in the rod such that there are two nodes on either side of the midpoint. The amplitude of an antinode is $2 \times 10^{-6}\text{ m}$. Write the equation of motion at a point $2\text{ cm}$ from the midpoint and the equations of the constituent waves in the rod. (Given: Young's modulus $Y = 2 \times 10^{11}\text{ N/m}^2$ and density $\rho = 8 \times 10^3\text{ kg/m}^3$.)

**Idea / Strategy:** A rigidly clamped point is always a displacement node, while a free end is always a displacement antinode. Count the node-to-node ($\lambda/2$) and node-to-antinode ($\lambda/4$) segments along the rod to find $\lambda$, compute the longitudinal wave speed $v = \sqrt{Y/\rho}$, and apply the boundary condition at $x = 0$ (antinode) to write the standing wave equation and split it into constituent waves.

**Step-by-step solution:**

**Step 1: Find the wavelength $\lambda$ from the boundary conditions.**
The midpoint ($x = 0.5\text{ m}$) is a node, and there are two more nodes on each side of it (making 5 nodes in total), while both free ends ($x = 0$ and $x = 1\text{ m}$) are antinodes.
- Between the 5 nodes, there are 4 node-to-node intervals, each of length $\frac{\lambda}{2}$.
- At each end, there is 1 node-to-antinode interval of length $\frac{\lambda}{4}$.

Summing the segments across the total length $L = 1\text{ m}$:

$$
4\left(\frac{\lambda}{2}\right) + 2\left(\frac{\lambda}{4}\right) = L \implies \frac{5\lambda}{2} = 1\text{ m} \implies \lambda = \frac{2}{5} = 0.4\text{ m}
$$

**Step 2: Find the wave speed $v$ and frequency $f$.**
The speed of longitudinal waves in a solid rod is:

$$
v = \sqrt{\frac{Y}{\rho}} = \sqrt{\frac{2 \times 10^{11}}{8 \times 10^3}} = \sqrt{2.5 \times 10^7} = 5000\text{ m/s}
$$

Using $v = f\lambda$:

$$
f = \frac{v}{\lambda} = \frac{5000}{0.4} = 12500\text{ Hz}
$$

**Step 3: Formulate the standing wave equation.**
Let the incident and reflected waves be $y_1 = A \sin(\omega t - kx)$ and $y_2 = A \sin(\omega t + kx + \phi)$. Their resultant is:

$$
y = y_1 + y_2 = 2A \cos\left(kx + \frac{\phi}{2}\right) \sin\left(\omega t + \frac{\phi}{2}\right)
$$

Since the free end at $x = 0$ is an antinode, the amplitude is maximum at $x = 0$:

$$
\cos\left(k(0) + \frac{\phi}{2}\right) = 1 \implies \phi = 0
$$

Given $A_{\max} = 2A = 2 \times 10^{-6}\text{ m}$, we have:

$$
k = \frac{2\pi}{\lambda} = \frac{2\pi}{0.4} = 5\pi\text{ m}^{-1}, \qquad \omega = 2\pi f = 2\pi (12500) = 25000\pi\text{ rad/s}
$$

Thus, the general standing wave equation in the rod is:

$$
y = 2 \times 10^{-6} \cos(5\pi x) \sin(25000\pi t)\text{ m}
$$

**Step 4: Equation of motion at $2\text{ cm}$ ($0.02\text{ m}$) from the midpoint.**
Since the midpoint is at $0.50\text{ m}$, a point $2\text{ cm}$ away is at $x = 0.50 \pm 0.02\text{ m}$:

$$
y = 2 \times 10^{-6} \cos[5\pi (0.50 \pm 0.02)] \sin(25000\pi t)\text{ m}
$$

**Step 5: Equations of the constituent waves.**
Using $2 \cos A \sin B = \sin(A + B) - \sin(A - B)$:

$$
y = 10^{-6} [\sin(5\pi x + 25000\pi t) - \sin(5\pi x - 25000\pi t)]
$$

Using $-\sin(-\theta) = \sin\theta$:

$$
y = 10^{-6} \sin(25000\pi t + 5\pi x) + 10^{-6} \sin(25000\pi t - 5\pi x)
$$

Hence, the constituent waves are:

$$
y_1 = 10^{-6} \sin(25000\pi t + 5\pi x)\text{ m}, \qquad y_2 = 10^{-6} \sin(25000\pi t - 5\pi x)\text{ m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Standing wave equation** | $y = 2A \cos(kx) \sin(\omega t)$ or $2A \sin(kx) \cos(\omega t)$ | Resultant displacement ($\text{m}$); $A$ is component amplitude |
| **Position-dependent amplitude** | $A_s(x) = 2A \cos(kx)$ | Spatial amplitude envelope ($\text{m}$) |
| **Node-to-node / Antinode-to-antinode spacing** | $\Delta x = \frac{\lambda}{2}$ | Distance between two consecutive nodes or antinodes ($\text{m}$) |
| **Node-to-antinode spacing** | $\Delta x = \frac{\lambda}{4}$ | Distance between a node and the nearest antinode ($\text{m}$) |
| **Standing Wave Ratio (SWR)** | $\text{SWR} = \frac{A_{\max}}{A_{\min}} = \frac{A_1 + A_2}{\|A_1 - A_2\|}$ | Dimensionless ratio ($1 \le \text{SWR} \le \infty$) |
| **Longitudinal wave speed in a solid rod** | $v = \sqrt{\frac{Y}{\rho}}$ | Speed ($\text{m/s}$); $Y$ = Young's modulus, $\rho$ = density |

---

## Common Mistakes and JEE Traps

- **Wrong:** Thinking that nodes in a standing wave have zero *pressure* variation in a sound wave.
  **Right:** Displacement and pressure waves are $\frac{\pi}{2}$ out of phase. A **displacement node** is a **pressure antinode** (maximum pressure variation), while a **displacement antinode** is a **pressure node**.
- **Wrong:** Assuming energy flows from one loop to the next in a perfectly standing wave.
  **Right:** Because nodes are permanently at rest in a perfectly standing wave ($A_1 = A_2$), **zero energy crosses any node**. Energy only crosses nodes in a *partially* standing wave ($A_1 \neq A_2$).
- **Wrong:** Confusing the spacing between a node and an adjacent antinode ($\frac{\lambda}{4}$) with the spacing between two consecutive nodes ($\frac{\lambda}{2}$).
  **Right:** One complete loop (node to node) is $\frac{\lambda}{2}$, while half a loop (node to antinode) is $\frac{\lambda}{4}$.

---

## Quick Check (Try It Yourself)

1. A standing wave is represented by $y = 10 \sin\left(\frac{\pi x}{4}\right) \cos(20\pi t)$, where $x$ and $y$ are in $\text{cm}$ and $t$ is in seconds. What is the distance between two consecutive nodes?

<details>
<summary>Show Answer & Explanation</summary>

Comparing with $y = 2A \sin(kx) \cos(\omega t)$, we have $k = \frac{\pi}{4}\text{ cm}^{-1}$. Since $k = \frac{2\pi}{\lambda}$:

$$
\lambda = \frac{2\pi}{k} = \frac{2\pi}{\pi / 4} = 8\text{ cm}
$$

The distance between two consecutive nodes is:

$$
\frac{\lambda}{2} = \frac{8}{2} = 4\text{ cm}
$$

</details>

2. Two opposing waves of amplitudes $6\text{ mm}$ and $2\text{ mm}$ interfere to form a partially standing wave. Calculate the Standing Wave Ratio (SWR).

<details>
<summary>Show Answer & Explanation</summary>

Using $\text{SWR} = \frac{A_1 + A_2}{|A_1 - A_2|}$ with $A_1 = 6\text{ mm}$ and $A_2 = 2\text{ mm}$:

$$
\text{SWR} = \frac{6 + 2}{|6 - 2|} = \frac{8}{4} = 2
$$

</details>

3. At $t = \frac{T}{4}$ in a standing wave $y = 2A \cos(kx) \cos(\omega t)$, what is the state of kinetic energy and elastic potential energy in each segment?

<details>
<summary>Show Answer & Explanation</summary>

At $t = \frac{T}{4}$, $\omega t = \frac{2\pi}{T} \cdot \frac{T}{4} = \frac{\pi}{2}$ (Wait: $\omega t = \frac{\pi}{2}$), so $\cos(\omega t) = 0$ and all particles pass simultaneously through their mean position ($y = 0$) with maximum speed. Therefore, **kinetic energy is maximum** and **elastic potential energy is minimum**.

</details>

