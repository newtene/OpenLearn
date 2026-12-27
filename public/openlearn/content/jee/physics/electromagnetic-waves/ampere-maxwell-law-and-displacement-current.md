# Ampere-Maxwell Law and Displacement Current

## Introduction

When you charge a battery-powered device or send a radio signal across a room, electric charges flow through metal wires but they cannot jump across the empty gap inside a capacitor or through empty space. Yet, a magnetic field still appears around that gap, and electromagnetic waves still travel through vacuum. Why? Because a **changing electric field** acts just like an electric current when it comes to creating a magnetic field.

To picture this, imagine water flowing through a pipe that is blocked in the middle by a flexible rubber membrane. Water molecules cannot pass through the membrane, so there is no actual water flow across the barrier. However, as water pushes into one side, the membrane stretches and pushes water out of the other side transmitting the motion seamlessly across the gap. In an electric circuit with a capacitor, the **conduction current** ($I$) is like the water flowing in the pipe, while the **displacement current** ($I_d$) is like the stretching of the membrane: no charges cross the gap, yet the changing electric flux across the gap produces the exact same magnetic effect.

**Prerequisites:** Before starting, you should be comfortable with the concept of electric flux ($\Phi_E$), the original form of Ampere's circuital law for steady currents ($\oint \vec{B} \cdot d\vec{l} = \mu_0 I$), and basic time derivatives ($\frac{d}{dt}$).

---

## Why Ampere's Law Needed a Modification

In magnetostatics, Ampere's circuital law states that the line integral of the magnetic field $\vec{B}$ around any closed loop equals $\mu_0$ times the steady conduction current $I$ passing through a surface bounded by that loop. However, when currents and electric fields vary with time, this original law runs into a contradiction.

### The Consistency Problem with Surface $S_1$ and Surface $S_2$

Suppose a wire carries a time-varying charging current $I$ into a parallel-plate capacitor. Draw a closed circular Amperian loop $C$ around the wire just outside the capacitor. Because Ampere's law applies to *any* open surface bounded by the loop $C$, we can choose two different surfaces sharing the exact same boundary $C$:

![Diagram of a charging capacitor with an Amperian loop, flat surface S1 cutting the wire, and bulging surface S2 passing between the plates](assets/displacement-current-surfaces.webp)
*Figure: A charging capacitor showing conduction current I through flat surface S1 and changing electric field E through bulging surface S2 bounded by the same Amperian loop with magnetic field B.*

1. **Flat surface $S_1$:** A flat circular disc bounded by loop $C$ that cuts directly across the conducting wire. The conduction current piercing $S_1$ is $I$, and there is no changing electric flux through $S_1$.
2. **Bulging surface $S_2$:** A pot-shaped (or balloon-shaped) surface bounded by the *same* loop $C$, but bulging inward so that it passes *between* the two capacitor plates without touching the wire.

If we apply the original Ampere's law to both surfaces, we get two conflicting answers for the exact same loop $C$:

- Using surface $S_1$: $\oint \vec{B} \cdot d\vec{l} = \mu_0 I$
- Using surface $S_2$: $\oint \vec{B} \cdot d\vec{l} = \mu_0 (0) = 0$, because no conduction current crosses the gap between the plates.

A physical law cannot give two different magnetic fields for the same loop just because we chose a different mathematical surface! By considering surface $S_2$, we notice that while the conduction current through $S_2$ is zero, the **electric flux** $\Phi_E$ through $S_2$ is changing with time as charge builds up on the capacitor plates. This identifies **displacement current** as a genuine source of the magnetic field.

---

## Displacement Current

### Intuition and Definition

**Displacement current** ($I_d$) is not an actual flow of moving charges through a conductor. Instead, it is an effective current associated with a **time-varying electric field** passing through a surface. Whenever the electric flux $\Phi_E$ through any surface changes with time, a displacement current exists across that surface and generates a magnetic field just as a conduction current does.

### Formula for Displacement Current

The displacement current $I_d$ through any surface is directly proportional to the rate of change of electric flux $\Phi_E$ through that surface:

$$
I_d = \varepsilon_0 \frac{d\Phi_E}{dt}
$$

Here:
- $I_d$ is the displacement current (in amperes, $\text{A}$).
- $\varepsilon_0 \approx 8.85 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)$ is the permittivity of free space.
- $\Phi_E$ is the electric flux through the surface (in $\text{N}\cdot\text{m}^2/\text{C}$ or $\text{V}\cdot\text{m}$).
- $\frac{d\Phi_E}{dt}$ is the rate of change of electric flux with respect to time $t$.

### Step-by-Step Verification in a Charging Capacitor

Let us check that $I_d$ through surface $S_2$ (between the plates of a charging parallel-plate capacitor) equals the conduction current $I$ in the connecting wire:

1. Suppose at time $t$, the charge on the positive plate is $q$ and the plate area is $A$. The uniform electric field between the plates is:

$$
E = \frac{q}{\varepsilon_0 A}
$$

2. Since the electric field is perpendicular to the plates, the electric flux $\Phi_E$ passing through surface $S_2$ between the plates is:

$$
\Phi_E = E A = \left(\frac{q}{\varepsilon_0 A}\right) A = \frac{q}{\varepsilon_0}
$$

3. Differentiating both sides with respect to time $t$:

$$
\frac{d\Phi_E}{dt} = \frac{1}{\varepsilon_0} \frac{dq}{dt}
$$

4. Multiplying by $\varepsilon_0$ gives the displacement current:

$$
I_d = \varepsilon_0 \frac{d\Phi_E}{dt} = \frac{dq}{dt} = I
$$

Thus, the displacement current inside the capacitor gap is **equal** to the conduction current in the wire, resolving the contradiction between surfaces $S_1$ and $S_2$.

---

## The Ampere-Maxwell Law (General Form of Ampere's Law)

### Intuition Behind Combining Both Currents

In general, a surface bounded by an Amperian loop might have *both* moving charges (conduction current $I$) and a changing electric field (displacement current $I_d$) passing through it. Maxwell generalized Ampere's law by adding the displacement current $I_d$ to the conduction current $I$, treating the sum $(I + I_d)$ as the total current sourcing the magnetic field.

![Diagram showing current continuity in a capacitor using displacement current between the plates](assets/current-continuity-capacitor.webp)
*Figure: Current continuity across a charging parallel-plate capacitor, illustrating how conduction current in the wires connects to displacement current through the changing electric field between the plates.*

### General Equation

The general form of Ampere's law known as the **Ampere-Maxwell law** is:

$$
\oint \vec{B} \cdot d\vec{l} = \mu_0 (I + I_d) = \mu_0 \left(I + \varepsilon_0 \frac{d\Phi_E}{dt}\right)
$$

where:
- $\oint \vec{B} \cdot d\vec{l}$ is the closed line integral of the magnetic field around the Amperian loop.
- $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$ is the permeability of free space.
- $I$ is the conduction current piercing the surface.
- $I_d = \varepsilon_0 \frac{d\Phi_E}{dt}$ is the displacement current through the surface.

### Comparison: Conduction Current vs. Displacement Current

| Property | Conduction Current ($I$) | Displacement Current ($I_d$) |
| :--- | :--- | :--- |
| **Physical Origin** | Actual flow of free electric charges | Time-varying electric flux ($\frac{d\Phi_E}{dt}$) |
| **Formula** | $I = \frac{dq}{dt}$ | $I_d = \varepsilon_0 \frac{d\Phi_E}{dt}$ |
| **Medium Required** | Requires a conducting medium (charges) | Can exist in vacuum as well as in a medium |
| **Magnetic Field** | Produces a magnetic field | Produces a magnetic field |

---

## Worked Examples

### Example 1: Calculating Displacement Current from Changing Electric Flux (Easy)

The electric flux through a flat surface varies with time according to $\Phi_E(t) = (5t^2 + 2t) \times 10^9\text{ N}\cdot\text{m}^2/\text{C}$, where $t$ is in seconds. Find the displacement current through the surface at $t = 1\text{ s}$. (Take $\varepsilon_0 = 8.85 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)$.)

**Idea / Strategy:** Displacement current depends on the *rate of change* of electric flux, so differentiate $\Phi_E(t)$ with respect to $t$, evaluate at $t = 1\text{ s}$, and multiply by $\varepsilon_0$.

1. Differentiate $\Phi_E(t)$ with respect to $t$:

$$
\frac{d\Phi_E}{dt} = \frac{d}{dt}\left[(5t^2 + 2t) \times 10^9\right] = (10t + 2) \times 10^9\text{ N}\cdot\text{m}^2/(\text{C}\cdot\text{s})
$$

2. Substitute $t = 1\text{ s}$:

$$
\left.\frac{d\Phi_E}{dt}\right|_{t=1\text{ s}} = (10(1) + 2) \times 10^9 = 12 \times 10^9\text{ N}\cdot\text{m}^2/(\text{C}\cdot\text{s})
$$

3. Apply $I_d = \varepsilon_0 \frac{d\Phi_E}{dt}$:

$$
I_d = (8.85 \times 10^{-12}) \times (12 \times 10^9) = 106.2 \times 10^{-3}\text{ A} = 0.1062\text{ A}
$$

The displacement current at $t = 1\text{ s}$ is **$0.1062\text{ A}$** (or $106.2\text{ mA}$).

---

### Example 2: Magnetic Field Inside a Charging Parallel-Plate Capacitor (Medium)

A parallel-plate capacitor has circular plates of radius $R$ and is being charged by a steady current $I$ in the connecting wires. Find the magnitude of the magnetic field $B$ at a point between the plates at a radial distance $r < R$ from the central axis.

**Idea / Strategy:** Draw a circular Amperian loop of radius $r < R$ centered on the axis between the plates, and choose a flat surface $S_2$ bounded by this loop. Since $I = 0$ between the plates, only the displacement current enclosed by the loop of radius $r$ contributes to $\oint \vec{B} \cdot d\vec{l}$.

1. Because the total displacement current across the entire plate area $\pi R^2$ equals the charging current $I$, the rate of change of the uniform electric field $E$ between the plates satisfies:

$$
I = \varepsilon_0 \frac{d(E \pi R^2)}{dt} = \varepsilon_0 \pi R^2 \frac{dE}{dt} \implies \varepsilon_0 \frac{dE}{dt} = \frac{I}{\pi R^2}
$$

2. The electric flux through the smaller circular surface $S_2$ of radius $r$ is $\Phi_{E,r} = E (\pi r^2)$. Therefore, the displacement current enclosed by the loop of radius $r$ is:

$$
I_{d,\text{enc}} = \varepsilon_0 \frac{d\Phi_{E,r}}{dt} = \varepsilon_0 \pi r^2 \frac{dE}{dt} = \pi r^2 \left(\frac{I}{\pi R^2}\right) = I \frac{r^2}{R^2}
$$

3. Apply the Ampere-Maxwell law around the circular loop of radius $r$ (where $I = 0$ and $\vec{B}$ is tangent to the loop by symmetry):

$$
\oint \vec{B} \cdot d\vec{l} = \mu_0 (0 + I_{d,\text{enc}})
$$

$$
B (2\pi r) = \mu_0 I \frac{r^2}{R^2}
$$

4. Solve for $B$:

$$
B = \frac{\mu_0 I r}{2\pi R^2}
$$

Notice that inside the capacitor ($r < R$), $B$ increases linearly with distance $r$ from the axis.

---

### Example 3: Maximum Magnetic Circulation from an Alternating Electric Field (JEE Level)

A parallel-plate capacitor with circular plates of area $A = 0.02\text{ m}^2$ is connected to an AC source such that the uniform electric field between the plates varies as $E(t) = E_0 \sin(\omega t)$, where $E_0 = 1.0 \times 10^6\text{ V/m}$ and $\omega = 500\text{ rad/s}$. Considering a surface $S_2$ passing completely between the plates and bounded by a loop enclosing the entire plate area:
(a) Find the maximum displacement current $I_{d,\max}$ through $S_2$.
(b) Find the maximum value of $\oint \vec{B} \cdot d\vec{l}$ around the loop.

**Idea / Strategy:** Express the electric flux $\Phi_E(t) = E(t)A$ as a function of time, differentiate to get $I_d(t)$, and use the Ampere-Maxwell law on surface $S_2$ (where $I = 0$) to find the maximum magnetic circulation.

**(a) Maximum displacement current:**

1. Write the electric flux through $S_2$:

$$
\Phi_E(t) = E(t) A = E_0 A \sin(\omega t)
$$

2. Differentiate with respect to $t$ and multiply by $\varepsilon_0$:

$$
I_d(t) = \varepsilon_0 \frac{d\Phi_E}{dt} = \varepsilon_0 E_0 A \omega \cos(\omega t)
$$

3. The maximum value occurs when $|\cos(\omega t)| = 1$:

$$
I_{d,\max} = \varepsilon_0 E_0 A \omega = (8.85 \times 10^{-12})(1.0 \times 10^6)(0.02)(500) = 8.85 \times 10^{-5}\text{ A} = 88.5\text{ }\mu\text{A}
$$

**(b) Maximum value of $\oint \vec{B} \cdot d\vec{l}$:**

1. Apply the Ampere-Maxwell law to surface $S_2$ (where conduction current $I = 0$):

$$
\oint \vec{B} \cdot d\vec{l} = \mu_0 (0 + I_d(t)) = \mu_0 I_d(t)
$$

2. Substitute $I_{d,\max} = 8.85 \times 10^{-5}\text{ A}$ and $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$:

$$
\left(\oint \vec{B} \cdot d\vec{l}\right)_{\max} = (4\pi \times 10^{-7})(8.85 \times 10^{-5}) \approx 1.11 \times 10^{-10}\text{ T}\cdot\text{m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| **Displacement Current** | $I_d = \varepsilon_0 \frac{d\Phi_E}{dt}$ | Effective current from changing electric flux; unit: $\text{A}$ |
| **Electric Flux (Uniform $\vec{E}$)** | $\Phi_E = E A \cos\theta$ | Electric flux through area $A$; unit: $\text{N}\cdot\text{m}^2/\text{C}$ or $\text{V}\cdot\text{m}$ |
| **Ampere-Maxwell Law** | $\oint \vec{B} \cdot d\vec{l} = \mu_0 (I + I_d) = \mu_0 \left(I + \varepsilon_0 \frac{d\Phi_E}{dt}\right)$ | General form of Ampere's law; $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$ |

---

## Common Mistakes and JEE Traps

- **Trap 1: Assuming $I_d = 0$ inside a capacitor because no charges cross the gap.**
  - *Wrong:* "There is vacuum between the capacitor plates, so no current exists there and $B = 0$."
  - *Right:* Conduction current $I = 0$ in the gap, but as long as the capacitor is charging or discharging, $\frac{d\Phi_E}{dt} \neq 0$, so $I_d = \varepsilon_0 \frac{d\Phi_E}{dt} \neq 0$ and a magnetic field is produced.

- **Trap 2: Confusing a strong electric field with a changing electric field.**
  - *Wrong:* "A very large, constant electric field produces a large displacement current."
  - *Right:* Displacement current depends on the **time derivative** $\frac{d\Phi_E}{dt}$, not on $\Phi_E$ itself. For a steady (constant) electric field, $\frac{d\Phi_E}{dt} = 0$, so $I_d = 0$.

- **Trap 3: Using the total plate area instead of the Amperian loop area when $r < R$.**
  - *Wrong:* Plugging the full current $I$ into $B(2\pi r) = \mu_0 I$ for a point *inside* a circular capacitor ($r < R$).
  - *Right:* Only the electric flux passing through the Amperian loop of radius $r$ contributes to $I_{d,\text{enc}}$, which scales down the enclosed current by $\frac{r^2}{R^2}$.

---

## Quick Check (Try It Yourself)

1. **Constant Electric Flux:** A uniform electric field of magnitude $E = 10^5\text{ V/m}$ passes perpendicularly through a fixed loop of area $0.5\text{ m}^2$ and does not change with time. What is the displacement current through the loop?

<details>
<summary>Show Answer & Explanation</summary>

The displacement current is **$0\text{ A}$**.

Because the electric field and area are both constant in time, the electric flux $\Phi_E = EA$ is constant, so $\frac{d\Phi_E}{dt} = 0$. Therefore:

$$
I_d = \varepsilon_0 \frac{d\Phi_E}{dt} = 0
$$

</details>

2. **Surface $S_2$ Identification:** In the charging capacitor setup, why does considering surface $S_2$ (which passes between the plates without intersecting the wire) prove that displacement current is a source of the magnetic field?

<details>
<summary>Show Answer & Explanation</summary>

Through surface $S_2$, the conduction current is zero ($I = 0$), yet the magnetic field along the boundary loop $C$ is non-zero. By the Ampere-Maxwell law:

$$
\oint \vec{B} \cdot d\vec{l} = \mu_0 \left(0 + \varepsilon_0 \frac{d\Phi_E}{dt}\right) = \mu_0 I_d
$$

This shows that the changing electric flux (displacement current $I_d$) through $S_2$ is directly responsible for producing the magnetic field along loop $C$.

</details>

3. **Linear Flux Increase:** The electric flux through a surface increases uniformly at a rate of $2.0 \times 10^{11}\text{ N}\cdot\text{m}^2/(\text{C}\cdot\text{s})$. Calculate the displacement current through the surface. (Use $\varepsilon_0 = 8.85 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)$.)

<details>
<summary>Show Answer & Explanation</summary>

Using $I_d = \varepsilon_0 \frac{d\Phi_E}{dt}$:

$$
I_d = (8.85 \times 10^{-12}) \times (2.0 \times 10^{11}) = 1.77\text{ A}
$$

</details>

