## Introduction

Have you ever wondered how a grandfather clock keeps steady time, or why a playground swing takes the same amount of time to swing back and forth whether you give it a tiny push or a slightly bigger one? Both are everyday examples of **angular simple harmonic motion (angular SHM)**, where an object rocks back and forth around a fixed pivot instead of sliding along a straight line.

Understanding angular SHM and the **simple pendulum** matters because pendulums are not just classroom toys they are precision probes of gravity, reference frames, and thermal expansion. By measuring how fast a pendulum ticks, you can tell whether an elevator is accelerating, whether a clock is on Earth or the Moon, or even how much a metal wire has expanded on a hot day.

Before diving in, you should be comfortable with:
- Basic **linear SHM** ($F = -kx$, $\omega = \sqrt{k/m}$, and $T = 2\pi/\omega$)
- **Torque** ($\tau = r F \sin\theta$) and **moment of inertia** ($I$) for rotational motion
- Basic trigonometry and small-angle approximations ($\sin\theta \approx \theta$ in radians)

---

## Angular SHM Fundamentals

In linear SHM, a particle moves to and fro along a straight line under a restoring force proportional to its linear displacement $x$. In **angular SHM**, a system oscillates angularly to and fro about a fixed axis or equilibrium orientation.

For the motion to be angular SHM, the **restoring torque** $\tau$ (or angular acceleration $\alpha$) acting on the system must always be proportional to the angular displacement $\theta$ from the equilibrium position and directed back toward equilibrium.

Mathematically, this restoring condition is written as:

$$
\tau \propto -\theta \quad \text{or} \quad \alpha \propto -\theta
$$

Introducing the **restoring torque constant** (or torsional constant) $C$, we get:

$$
\tau = -C\theta
$$

Using Newton's second law for rotation, $\tau = I\alpha$ (where $I$ is the moment of inertia about the axis of rotation and $\alpha = \frac{d^2\theta}{dt^2}$ is the angular acceleration):

$$
I\alpha = -C\theta
$$

$$
\alpha = -\frac{C}{I}\theta
$$

Rewriting $\alpha$ as $\frac{d^2\theta}{dt^2}$ gives the **differential equation of angular SHM**:

$$
\frac{d^2\theta}{dt^2} + \frac{C}{I}\theta = 0
$$

Comparing this with the standard SHM form $\frac{d^2\theta}{dt^2} + \omega^2\theta = 0$, we identify the angular frequency $\omega$ and the time period $T$:

$$
\omega = \sqrt{\frac{C}{I}}
$$

$$
T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{I}{C}}
$$

The general solution to this differential equation gives the **angular displacement** at any time $t$:

$$
\theta = \theta_0 \sin(\omega t + \phi)
$$

where $\theta_0$ is the angular amplitude (maximum angular displacement) and $\phi$ is the initial phase. Differentiating with respect to time gives the **angular velocity** and **angular acceleration**:

$$
\frac{d\theta}{dt} = \theta_0 \omega \cos(\omega t + \phi)
$$

$$
\alpha = \frac{d^2\theta}{dt^2} = -\theta_0 \omega^2 \sin(\omega t + \phi) = -\omega^2\theta
$$

### Linear SHM vs. Angular SHM

Every linear SHM quantity has a direct rotational analogue. Force becomes torque, mass becomes moment of inertia, and spring constant becomes restoring torque constant.

| Property | Linear SHM | Angular SHM |
| :--- | :--- | :--- |
| Restoring law | $F = -kx$ ($k$ = force constant) | $\tau = -C\theta$ ($C$ = restoring torque constant) |
| Acceleration | $a = -\frac{k}{m}x$ | $\alpha = -\frac{C}{I}\theta$ |
| Differential equation | $\frac{d^2 x}{dt^2} + \frac{k}{m}x = 0$ | $\frac{d^2\theta}{dt^2} + \frac{C}{I}\theta = 0$ |
| Displacement equation ($\phi = 0$) | $x = A\sin\omega t$ | $\theta = \theta_0\sin\omega t$ |
| Acceleration-displacement relation | $a = -\omega^2 x$ | $\alpha = -\omega^2\theta$ |
| Angular frequency ($\omega$) | $\omega = \sqrt{\frac{k}{m}} = \frac{2\pi}{T} = 2\pi n$ | $\omega = \sqrt{\frac{C}{I}} = \frac{2\pi}{T} = 2\pi n$ |
| Time period ($T$) | $T = 2\pi\sqrt{\frac{m}{k}}$ | $T = 2\pi\sqrt{\frac{I}{C}}$ |
| Frequency ($n$) | $n = \frac{1}{2\pi}\sqrt{\frac{k}{m}}$ | $n = \frac{1}{2\pi}\sqrt{\frac{C}{I}}$ |

---

## The Simple Pendulum

A **simple pendulum** consists of a heavy point mass (called the **bob**) suspended by a weightless, inextensible string of length $l$ from a rigid support. When displaced slightly to one side and released, gravity pulls it back toward the lowest (mean) position, causing it to oscillate in a vertical plane.

![Diagram of an ideal simple gravity pendulum showing a bob of mass m suspended by a rod of length l at angle theta from the vertical.](content/jee/physics/thermal-properties-of-matter/assets/simple-pendulum.webp)
*Figure: Ideal simple pendulum model: a point mass suspended by a weightless, inextensible string from a fixed pivot.*

We can derive its time period in two equivalent ways: by analyzing the linear restoring force along the arc, or by analyzing the restoring torque about the point of suspension.

### Method-I: Force Method

When the bob of mass $m$ is displaced by a small angle $\theta$ from the vertical, two forces act on it: tension along the string and weight $mg$ vertically downward. Resolving $mg$ along and perpendicular to the string:
- $mg\cos\theta$ balances the radial component (with tension).
- $mg\sin\theta$ acts tangentially toward the equilibrium position, providing the restoring force:

![Free-body diagram of a simple pendulum showing weight mg resolved into mg cos(theta) along the string and the restoring force mg sin(theta) tangent to the arc.](assets/pendulum-forces.webp)
*Figure: Forces acting on the pendulum bob: the tangential component mg sin(theta) provides the restoring force toward equilibrium.*

$$
F = -mg\sin\theta
$$

For a small angle $\theta$, the arc length and horizontal displacement $y$ are nearly equal, so $\sin\theta \approx \frac{y}{l}$. Substituting this into the force equation:

$$
ma = -mg\frac{y}{l}
$$

$$
a = -\left(\frac{g}{l}\right)y
$$

Since $a$ is proportional to $-y$, the motion is SHM for small displacements. Comparing with $|a| = \omega^2 y$:

$$
\omega = \sqrt{\frac{g}{l}}
$$

$$
T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{l}{g}}
$$

### Method-II: Torque Method

The bob moves along a circular arc of radius $l$ in a vertical plane about the point of suspension. Gravity produces a restoring torque about the pivot:

$$
\tau = -(mg)(l\sin\theta)
$$

The negative sign shows that the torque opposes the angular displacement $\theta$. For small angular displacements, $\sin\theta \approx \theta$, so:

$$
\tau = -mgl\theta
$$

Applying $\tau = I\alpha$, where the moment of inertia of the point-mass bob about the point of suspension is $I = ml^2$:

$$
I\alpha = -mgl\theta
$$

$$
\alpha = -\frac{mgl}{I}\theta = -\frac{mgl}{ml^2}\theta = -\frac{g}{l}\theta
$$

Writing this as a differential equation:

$$
\frac{d^2\theta}{dt^2} + \frac{g}{l}\theta = 0
$$

Comparing with the standard angular SHM equation $\frac{d^2\theta}{dt^2} + \omega^2\theta = 0$, we obtain $\omega = \sqrt{\frac{g}{l}}$ and:

$$
T = 2\pi\sqrt{\frac{l}{g}}
$$

**Key Physical Insights:**
- A simple pendulum performs SHM **only when its angular displacement $\theta$ is very small**.
- The time period $T$ is **independent of the mass** of the bob, but depends on the **effective length** $l$ (the distance from the point of suspension to the centre of mass of the bob). Thus, replacing a solid iron bob with a light aluminium bob of the same radius leaves $T$ unchanged.
- Since $T \propto \sqrt{l}$, if a person sitting on an oscillating swing stands up, the centre of mass rises, $l$ decreases, $T$ decreases, and the swing oscillates faster.
- If a hollow spherical bob filled with water has a small hole at the bottom, as water drains out, the centre of mass first lowers ($l$ increases, so $T$ increases), then rises back up ($T$ decreases), and finally returns to the original value $T$ when the sphere is empty.

---

## Second's Pendulum

A **second's pendulum** is a simple pendulum whose time period is exactly $2\text{ s}$. Because a full oscillation takes $2\text{ s}$, it takes $1\text{ s}$ to swing from one extreme position to the other.

Setting $T = 2\text{ s}$ in $T = 2\pi\sqrt{\frac{l}{g}}$:

$$
2 = 2\pi\sqrt{\frac{l}{g}}
$$

At the surface of Earth, $g = 9.8\text{ m/s}^2 \approx \pi^2$, which gives:

$$
l \approx 1\text{ m}
$$

Because $T \propto \frac{1}{\sqrt{g}}$, shifting a pendulum clock to the poles, equator, hills, or another celestial body changes its time period. On the Moon, $g_M = \frac{g_E}{6}$, so:

$$
T_M = \sqrt{6}\,T_E
$$

Since the time period increases by a factor of $\sqrt{6}$, a pendulum clock taken from Earth to the Moon **runs slow**.

---

## Very Long Pendulum and Infinite Length Limit

The familiar formula $T = 2\pi\sqrt{l/g}$ assumes that the length $l$ of the pendulum is negligible compared to the radius of Earth ($l \ll R_e$), so that gravity remains parallel and uniform everywhere along the swing.

When $l$ is comparable to the radius of Earth $R_e$, the restoring force must account for Earth's curvature. The exact time period is:

$$
T = 2\pi\sqrt{\frac{R_e}{g\left(1 + \frac{R_e}{l}\right)}}
$$

When $l \ll R_e$, the term $\frac{R_e}{l}$ dominates over $1$, and this formula smoothly reduces to $T = 2\pi\sqrt{l/g}$.

### Infinite Length Limit

If the pendulum is made infinitely long ($l \to \infty$), then $\frac{R_e}{l} \to 0$, and the time period approaches its maximum possible value:

$$
T_{\max} = 2\pi\sqrt{\frac{R_e}{g}} = 84.6\text{ minutes} \approx 1\frac{1}{2}\text{ hours}
$$

---

## Simple Pendulum in a Liquid

When a pendulum bob of density $\rho$ oscillates inside a liquid of density $\sigma$ (with $\rho > \sigma$), the liquid exerts an upward buoyant force on the bob. This reduces the net downward pull, effectively reducing the acceleration due to gravity to $g_{\text{eff}} = g\left(1 - \frac{\sigma}{\rho}\right)$.

As a result, the time period **increases** compared to its value in air:

$$
T = 2\pi\sqrt{\frac{l}{\left(1 - \frac{\sigma}{\rho}\right)g}}
$$

---

## Pendulum in Non-Inertial Reference Frames

When a simple pendulum is mounted inside an accelerating vehicle or elevator (a non-inertial frame), a pseudo force acts on the bob in the direction opposite to the frame's acceleration. Combining gravity with this pseudo-acceleration gives an **effective gravity** $g_{\text{eff}}$, and the time period becomes:

$$
T = 2\pi\sqrt{\frac{l}{g_{\text{eff}}}}
$$

### Case 1: Lift Moving at Constant Velocity

If the lift moves with constant velocity ($a = 0$), there is no pseudo force, so $g_{\text{eff}} = g$:

$$
T = 2\pi\sqrt{\frac{l}{g}}
$$

### Case 2: Lift Accelerating Upward

If the lift accelerates upward with acceleration $a$, the downward pseudo force adds to weight, giving $g_{\text{eff}} = g + a$:

$$
T = 2\pi\sqrt{\frac{l}{g + a}}
$$

Here, $T$ **decreases** (the pendulum swings faster).

### Case 3: Lift Accelerating Downward

If the lift accelerates downward with acceleration $a$ ($a < g$), the upward pseudo force opposes weight, giving $g_{\text{eff}} = g - a$:

$$
T = 2\pi\sqrt{\frac{l}{g - a}}
$$

Here, $T$ **increases** (the pendulum swings slower).

### Case 4: Freely Falling Lift

If the lift falls freely under gravity ($a = g$ downward), then $g_{\text{eff}} = g - g = 0$:

$$
T = \infty
$$

The simple pendulum **will not oscillate** at all.

### Case 5: Pendulum Mounted on a Moving Truck

- If the truck moves with **constant velocity**, no pseudo force acts on the bob, so $T = 2\pi\sqrt{\frac{l}{g}}$.
- If the truck **accelerates forward** with horizontal acceleration $a$, a horizontal pseudo force acts backward. Since $g$ acts vertically downward and $a$ acts horizontally backward (perpendicular to $g$), the magnitude of the effective gravity is:

$$
g_{\text{eff}} = \sqrt{g^2 + a^2}
$$

The new time period is:

$$
T' = 2\pi\sqrt{\frac{l}{\sqrt{g^2 + a^2}}}
$$

Because $g_{\text{eff}} > g$, the time period $T'$ **decreases**.

---

## Thermal Expansion and Percentage Change in Time Period

If a pendulum bob is suspended by a metallic wire with coefficient of linear expansion $\alpha$, a temperature change $d\theta$ changes the effective length to:

$$
l' = l(1 + \alpha\,d\theta)
$$

Since $T \propto \sqrt{l}$, the ratio of the new time period $T'$ to the original time period $T$ is:

$$
\frac{T'}{T} = \sqrt{\frac{l'}{l}} = (1 + \alpha\,d\theta)^{1/2}
$$

Because $\alpha\,d\theta$ is very small, we use the binomial approximation $(1 + x)^{1/2} \approx 1 + \frac{1}{2}x$:

$$
\frac{T'}{T} \approx 1 + \frac{1}{2}\alpha\,d\theta
$$

For any small fractional change in length $\frac{\Delta l}{l}$, the fractional change in time period is:

$$
\frac{\Delta T}{T} = \frac{1}{2}\frac{\Delta l}{l}
$$

Therefore, the **percentage increase in time period** due to thermal expansion is:

$$
\frac{T' - T}{T} \times 100 = \left(1 + \frac{1}{2}\alpha\,d\theta - 1\right) \times 100 = 50\alpha\,d\theta\%
$$

---

## Worked Examples

### Example 1: Equation of Angular Motion from Release

A bob is released from rest at $t = 0$, making an angle of $3^\circ$ from the vertical. Given the length of the pendulum is $l = 2\text{ m}$ and $g = 10\text{ m/s}^2$, find its angular displacement at any time $t$.

**Idea / Strategy:** Use the standard angular SHM equation $\theta = \theta_0 \sin(\omega t + \phi)$. Find $\omega$ from $\sqrt{g/l}$, set $\theta_0 = 3^\circ$, and determine the phase constant $\phi$ from the initial condition at $t = 0$.

1. Calculate the angular frequency $\omega$:

$$
\omega = \sqrt{\frac{g}{l}} = \sqrt{\frac{10}{2}} = \sqrt{5}\text{ rad/s}
$$

2. At $t = 0$, the bob is at its extreme position ($\theta = +3^\circ$, taking the initial displaced side as positive). Substituting into $\theta = \theta_0\sin(\omega t + \phi)$:

$$
3^\circ = 3^\circ \sin(\phi) \implies \sin\phi = 1 \implies \phi = \frac{\pi}{2}
$$

3. Write the angular displacement as a function of time $t$:

$$
\theta = 3^\circ \sin\left(\sqrt{5}\,t + \frac{\pi}{2}\right)
$$

---

### Example 2: Pendulum in a Car on a Circular Track

A simple pendulum of length $L$ and mass $M$ is suspended in a car moving on a circular track of radius $R$ with uniform speed $v$. If the pendulum makes small oscillations in a radial direction about its equilibrium position, calculate its time period.

**Idea / Strategy:** In the car's rotating frame, an outward centrifugal (pseudo) acceleration $a_c = v^2/R$ acts horizontally, perpendicular to the downward acceleration $g$. Combine them to find $g_{\text{eff}}$.

1. The two perpendicular components of effective gravity are:
   - Vertical: $g$
   - Horizontal (radially outward): $a_c = \frac{v^2}{R}$

2. Find the magnitude of the effective acceleration $g_{\text{eff}}$:

$$
g_{\text{eff}} = \sqrt{g^2 + \left(\frac{v^2}{R}\right)^2} = \sqrt{g^2 + \frac{v^4}{R^2}}
$$

3. Substitute $g_{\text{eff}}$ into the pendulum time period formula:

$$
T = 2\pi\sqrt{\frac{L}{g_{\text{eff}}}} = 2\pi\sqrt{\frac{L}{\sqrt{g^2 + \frac{v^4}{R^2}}}}
$$

---

### Example 3: Small Percentage Change in Length (2%)

The length of a simple pendulum is increased by $2\%$. Find the percentage change in its time period.

**Idea / Strategy:** Since $2\%$ is a small change, apply the differential approximation $\frac{\Delta T}{T} \times 100 = \frac{1}{2}\left(\frac{\Delta l}{l} \times 100\right)$.

1. Given $\frac{\Delta l}{l} \times 100 = 2\%$:

$$
\frac{\Delta T}{T} \times 100 = \frac{1}{2} \times 2\% = 1\%
$$

The time period increases by **$1\%$**.

---

### Example 4: Large Percentage Change in Length (21%)

If the length of a simple pendulum is increased by $21\%$, find the percentage change in its time period.

**Idea / Strategy:** A $21\%$ change is too large for the small-change approximation. Compute the exact ratio $T_2/T_1 = \sqrt{l_2/l_1}$ directly.

1. Let the initial length be $l_1 = l$. The new length is:

$$
l_2 = l + \frac{21}{100}l = \frac{121}{100}l = 1.21\,l
$$

2. Take the ratio of time periods:

$$
\frac{T_1}{T_2} = \sqrt{\frac{l_1}{l_2}} = \sqrt{\frac{100}{121}} = \frac{10}{11} \implies T_2 = \frac{11}{10}T_1
$$

3. Calculate the percentage change:

$$
\frac{T_2 - T_1}{T_1} \times 100 = \left(\frac{11}{10} - 1\right) \times 100 = \frac{1}{10} \times 100 = 10\%
$$

The time period increases by **$10\%$**.

---

### Example 5: Length of a Second's Pendulum on Earth and Moon

Find the length of a second's pendulum (i) on Earth and (ii) on the Moon (where $g_M = g/6$).

**Idea / Strategy:** A second's pendulum has $T = 2\text{ s}$. Use $T = 2\pi\sqrt{l/g_{\text{planet}}}$ and the approximation $g \approx \pi^2\text{ m/s}^2$ on Earth.

1. **On Earth:**

$$
T = 2\pi\sqrt{\frac{l}{g}} \implies 2 = 2\pi\sqrt{\frac{l}{g}}
$$

$$
4 = 4\pi^2\left(\frac{l}{g}\right) \implies l = \frac{g}{\pi^2} \approx 1\text{ m}
$$

2. **On the Moon** (with $g_M = g/6$):

$$
T = 2\pi\sqrt{\frac{l_M}{g/6}} = 2\pi\sqrt{\frac{6\,l_M}{g}}
$$

$$
2 = 2\pi\sqrt{\frac{6\,l_M}{g}} \implies 4 = 4\pi^2\left(\frac{6\,l_M}{g}\right)
$$

$$
l_M = \frac{g}{6\pi^2} \approx \frac{1}{6}\text{ m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Angular SHM restoring torque | $\tau = -C\theta$ | $C$: restoring torque constant ($\text{N}\cdot\text{m/rad}$) |
| Angular SHM time period | $T = 2\pi\sqrt{\frac{I}{C}}$ | $I$: moment of inertia ($\text{kg}\cdot\text{m}^2$), $T$ in $\text{s}$ |
| Simple pendulum time period | $T = 2\pi\sqrt{\frac{l}{g}}$ | Valid for small $\theta$ and $l \ll R_e$ ($T$ in $\text{s}$) |
| Very long pendulum ($l \sim R_e$) | $T = 2\pi\sqrt{\frac{R_e}{g(1 + R_e/l)}}$ | $R_e$: radius of Earth ($\text{m}$) |
| Infinite-length pendulum | $T_{\max} = 2\pi\sqrt{\frac{R_e}{g}}$ | Maximum period $\approx 84.6\text{ min}$ |
| Pendulum in liquid ($\sigma < \rho$) | $T = 2\pi\sqrt{\frac{l}{(1 - \sigma/\rho)g}}$ | $\sigma$: liquid density, $\rho$: bob density |
| Non-inertial frame pendulum | $T = 2\pi\sqrt{\frac{l}{g_{\text{eff}}}}$ | $g_{\text{eff}}$: effective gravity ($\text{m/s}^2$) |
| Thermal expansion change | $\frac{\Delta T}{T} \times 100 = 50\alpha\,d\theta\%$ | $\alpha$: linear expansion coeff. ($^\circ\text{C}^{-1}$) |

---

## Common Mistakes and JEE Traps

1. **Using $\frac{\Delta T}{T} = \frac{1}{2}\frac{\Delta l}{l}$ for large percentage changes:**
   - **Wrong:** Saying a $21\%$ increase in length gives a $10.5\%$ increase in $T$.
   - **Right:** The binomial approximation only holds for small changes (around $\le 5\%$). For $21\%$, use the exact ratio $\sqrt{1.21} = 1.1$, giving $10\%$.

2. **Thinking a heavier bob changes the pendulum's time period:**
   - **Wrong:** Replacing an iron bob with a lighter aluminium bob of the same radius decreases $T$.
   - **Right:** $T = 2\pi\sqrt{l/g}$ is independent of mass. As long as the radius (and hence the centre-of-mass position $l$) is the same, $T$ stays unchanged.

3. **Subtracting instead of adding horizontal acceleration in $g_{\text{eff}}$:**
   - **Wrong:** Writing $g_{\text{eff}} = g + a$ or $g - a$ for a forward-accelerating truck.
   - **Right:** Gravity is vertical and the pseudo-acceleration is horizontal, so they are perpendicular: $g_{\text{eff}} = \sqrt{g^2 + a^2}$.

4. **Confusing "clock runs slow" with "time period decreases":**
   - **Wrong:** Thinking a clock on the Moon runs fast because gravity is weaker.
   - **Right:** Lower $g$ means a **larger** time period ($T_M = \sqrt{6}\,T_E$). Each tick takes longer, so the clock **runs slow**.

---

## Quick Check (Try It Yourself)

1. A simple pendulum is suspended from the ceiling of a lift. When the lift is at rest, its time period is $T$. With what upward acceleration should the lift move so that the time period reduces to $\frac{T}{3}$?

<details>
<summary>Show Answer & Explanation</summary>

The upward acceleration must be **$8g$**.

In the stationary lift:

$$T = 2\pi\sqrt{\frac{l}{g}}$$

In the lift accelerating upward with acceleration $a$, $g_{\text{eff}} = g + a$:

$$T' = \frac{T}{3} = 2\pi\sqrt{\frac{l}{g + a}}$$

Dividing the first equation by the second:

$$3 = \sqrt{\frac{g + a}{g}} \implies 9 = \frac{g + a}{g} \implies g + a = 9g \implies a = 8g$$

</details>

2. A pendulum bob of density $8\text{ g/cm}^3$ oscillates in air with time period $T$. If it is completely immersed in a liquid of density $2\text{ g/cm}^3$, what is its new time period in terms of $T$?

<details>
<summary>Show Answer & Explanation</summary>

The new time period is **$\frac{2}{\sqrt{3}}T$**.

Using the liquid pendulum formula with $\rho = 8\text{ g/cm}^3$ and $\sigma = 2\text{ g/cm}^3$:

$$T' = 2\pi\sqrt{\frac{l}{\left(1 - \frac{\sigma}{\rho}\right)g}} = \frac{T}{\sqrt{1 - \frac{2}{8}}} = \frac{T}{\sqrt{\frac{3}{4}}} = \frac{2}{\sqrt{3}}T$$

</details>

3. A simple pendulum has a time period $T_0$ in vacuum. If a small air resistance acts on the bob as it oscillates, how does the time period compare to $T_0$?

<details>
<summary>Show Answer & Explanation</summary>

The time period is **greater than $T_0$** and **remains constant**.

With damping factor $\lambda > 0$, the damped angular frequency is $\omega = \sqrt{\omega_0^2 - \lambda^2} < \omega_0$, so:

$$T = \frac{2\pi}{\sqrt{\omega_0^2 - \lambda^2}} > \frac{2\pi}{\omega_0} = T_0$$

Since $\omega_0$ and $\lambda$ are constants, the new time period remains constant over time.

</details>

