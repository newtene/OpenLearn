## Introduction

Imagine you need a strong, steady, and uniform magnetic field inside a lab instrument, an electromagnet, or an MRI-style coil. A single circular loop of wire creates a magnetic field that is strong only right at its center and drops off rapidly as you move away along its axis. By stacking hundreds or thousands of identical circular turns side by side along a cylinder, their individual axial fields add together to produce a nearly uniform magnetic field over a long region. This device is called a **solenoid**.

Think of a solenoid like a long, tightly wound spiral staircase or a Slinky stretched along a tube: each turn contributes a small push to the magnetic field along the central axis, and together they channel the field lines straight through the core.

Before diving into the derivation, make sure you are comfortable with:
- The magnetic field on the axis of a single circular current-carrying loop
- The right-hand thumb rule for finding the direction of magnetic field
- Basic definite integration and trigonometric substitutions

## What Is a Solenoid?

A **solenoid** consists of a large number of circular loops of conducting wire wrapped tightly in the form of a helix around a non-conducting cylinder (which may be either hollow or solid). To work properly as a solenoid, its construction follows three key conditions:

![Helical coil of wire forming a solenoid with current direction](assets/solenoid-construction.webp)
*Figure: A solenoid constructed from closely wound helical turns carrying current.*

- **Uniform winding:** The wire is wound uniformly so that the direction of the magnetic field is the same at all points along the central axis.
- **Closely spaced turns:** Adjacent turns are placed very close to one another.
- **Electrical insulation:** All adjacent turns are electrically insulated from each other so current flows strictly along the helical path rather than shorting across turns.

Because the turns are tightly packed and coaxial, the magnetic field at any point on the axis of the solenoid is the superposition of the magnetic fields produced by all the individual circular turns. Using the right-hand rule (curling the fingers of your right hand in the direction of the current), your extended thumb points in the direction of the axial magnetic field just as it does for a single circular loop.

## Deriving the Axial Magnetic Field of a Finite Solenoid

To find the magnetic field at any point $P$ on the axis of a finite solenoid, we slice the solenoid into thin circular ring elements, write the field contribution $dB$ of one slice, and integrate over the entire length of the solenoid.

### Step 1: Set Up the Geometry and Ring Element

Consider a solenoid of radius $R$ with $n$ turns per unit length, carrying a steady current $i$. Let point $P$ lie on the axis of the solenoid at a distance $\ell_1$ from the right end and $\ell_2$ from the left end.

Take a thin cylindrical element of width $dx$ at an axial distance $x$ from point $P$. Since there are $n$ turns per unit length, the number of turns in this element is:

$$
dn = n\,dx
$$

### Step 2: Magnetic Field Due to the Element

Because the turns are closely wound, this thin slice behaves like a circular coil of radius $R$ with $dn$ turns, carrying current $i$ at an axial distance $x$ from point $P$. From the Biot-Savart law result for a circular loop on its axis, the elemental magnetic field $dB$ at $P$ is:

$$
dB = \frac{\mu_0 i R^2}{2(R^2 + x^2)^{3/2}}\,n\,dx
$$

Every element along the solenoid produces a field in the **same** direction along the axis, so we can integrate the magnitudes directly.

### Step 3: Integrate Over the Length of the Solenoid

Taking $P$ as the origin ($x = 0$), the solenoid extends from $x = -\ell_1$ to $x = \ell_2$ (or equivalently, integrating over the two sides from $0$ to $\ell_1$ and $0$ to $\ell_2$). Integrating $dB$ across the full length gives:

$$
B = \int_{-\ell_1}^{\ell_2} \frac{\mu_0 i R^2 n\,dx}{2(R^2 + x^2)^{3/2}}
$$

Evaluating the standard integral $\int \frac{R^2\,dx}{(R^2 + x^2)^{3/2}} = \frac{x}{\sqrt{R^2 + x^2}}$ between the limits $-\ell_1$ and $\ell_2$:

$$
B = \frac{\mu_0 n i}{2}\left[\frac{\ell_1}{\sqrt{\ell_1^2 + R^2}} + \frac{\ell_2}{\sqrt{\ell_2^2 + R^2}}\right]
$$

### Step 4: Express the Result in Terms of End Angles

In practice, it is often easier to read the angles subtended by the two ends of the solenoid at point $P$. Let $\theta_1$ be the acute angle between the axis and the line joining $P$ to the right rim, and let $\theta_2$ be the angle measured from the same positive axis direction to the line joining $P$ to the left rim (so $\beta = \pi - \theta_2$ is the acute angle at the left end). From right-triangle geometry:

$$
\cos\theta_1 = \frac{\ell_1}{\sqrt{\ell_1^2 + R^2}}, \qquad \cos\beta = \frac{\ell_2}{\sqrt{\ell_2^2 + R^2}} = -\cos\theta_2
$$

Substituting these into the integrated expression yields the general axial magnetic field formula for a finite solenoid:

$$
B = \frac{\mu_0 n i}{2}(\cos\theta_1 - \cos\theta_2) = \frac{\mu_0 n i}{2}(\cos\theta_1 + \cos\beta)
$$

## Ideal Solenoid Limit ($\ell \gg R$)

An **ideal solenoid** is one whose length $\ell$ is very large compared to its radius $R$ ($\ell \gg R$, or mathematically $\ell \to \infty$). Under this condition, the general angle formula simplifies dramatically at both the midpoint and the ends.

### Field at the Midpoint

At the center of an infinitely long solenoid ($\ell \gg R$), the ends are very far away, so the angles approach:

$$
\theta_1 \to 0^\circ \implies \cos\theta_1 \to 1
$$

$$
\theta_2 \to \pi \implies \cos\theta_2 \to -1
$$

Substituting these limits into $B = \frac{\mu_0 n i}{2}(\cos\theta_1 - \cos\theta_2)$:

$$
B = \frac{\mu_0 n i}{2}[1 - (-1)] = \mu_0 n i
$$

Notice that the field at the center of an ideal solenoid depends only on the turn density $n$ and the current $i$ it does not depend on the radius $R$ or the position inside the central region.

### Effect of a Magnetic Core ($\mu_r$)

If the solid non-conducting cylinder inside the solenoid is made of a material with relative permeability $\mu_r$, the magnetic field inside is scaled by $\mu_r$:

$$
B = \mu_0 \mu_r n i
$$

### Field at the Ends

At either end of a very long solenoid ($\ell \gg R$), one end is right at point $P$ ($\theta_2 = 90^\circ$, so $\cos\theta_2 = 0$), while the other end is very far away ($\theta_1 \to 0^\circ$, so $\cos\theta_1 \to 1$). Thus:

$$
B_{\text{end}} = \frac{\mu_0 n i}{2}(1 - 0) = \frac{\mu_0 n i}{2}
$$

The magnetic field at the ends of a long solenoid is exactly **half** the magnetic field at its midpoint.

## Comparing Ideal and Real Solenoids ($B$ vs $x$ Behavior)

How does the axial magnetic field vary with distance $x$ measured from the center of a solenoid (where the ends are at $x = -\ell/2$ and $x = +\ell/2$)?

![Magnetic field lines inside and outside a finite solenoid](content/jee/physics/electromagnetic-induction/assets/solenoid-magnetic-field.webp)
*Figure: Computed magnetic field lines of a finite solenoid showing nearly uniform field inside the central region and fringing at the ends.*

- **Ideal solenoid ($\ell \gg R$):** Inside the solenoid ($-\ell/2 < x < \ell/2$), the field is completely uniform and flat at $B = \mu_0 n i$. Outside, it is treated as zero.
- **Real (finite) solenoid:** The field reaches its maximum value at the center ($x = 0$), remains fairly steady near the middle if $\ell$ is reasonably larger than $R$, and bends downward as you approach the ends. At $x = \pm \ell/2$ (for a long real solenoid), $B$ drops to approximately $\frac{\mu_0 n i}{2}$, and outside the ends it decays smoothly toward zero rather than dropping abruptly.

| Feature | Ideal Solenoid ($\ell \gg R$) | Real (Finite) Solenoid |
| :--- | :--- | :--- |
| Interior field ($-\ell/2 < x < \ell/2$) | Perfectly uniform at $B = \mu_0 n i$ | Maximum at $x = 0$; decreases toward ends |
| Field at the ends ($x = \pm \ell/2$) | Abrupt step down | Smoothly drops to $\approx \frac{\mu_0 n i}{2}$ (when $\ell \gg R$) |
| Field outside ($|x| > \ell/2$) | Zero | Non-zero fringing field decaying to $0$ |

## Worked Examples

### Example 1: Magnetic Field at the Middle and Ends of a Finite Solenoid

A solenoid of length $0.4\text{ m}$ and diameter $0.6\text{ m}$ consists of a single layer of $1000$ turns of fine wire carrying a current of $5.0 \times 10^{-3}\text{ A}$. Find the magnetic field on the axis at the middle and at the ends of the solenoid. (Given $\mu_0 = 4\pi \times 10^{-7}\text{ (V-s)/(A-m)}$.)

**Idea / Strategy:** Check the ratio of length to radius first. Here $\ell = 0.4\text{ m}$ and $R = 0.3\text{ m}$, so $\ell$ is NOT much greater than $R$. We must use the exact finite-solenoid formula $B = \frac{\mu_0 n i}{2}(\cos\theta_1 - \cos\theta_2)$ rather than the ideal solenoid approximation.

First, compute the number of turns per unit length $n$:

$$
n = \frac{N}{\ell} = \frac{1000}{0.4\text{ m}} = 2500\text{ m}^{-1}
$$

We are given $i = 5.0 \times 10^{-3}\text{ A}$ and $R = \frac{0.6\text{ m}}{2} = 0.3\text{ m}$.

**Part 1: At the middle of the solenoid**

At the midpoint, $\ell_1 = 0.2\text{ m}$ and $\ell_2 = 0.2\text{ m}$. Using the right-triangle geometry:

$$
\cos\theta_1 = \frac{0.2}{\sqrt{(0.3)^2 + (0.2)^2}} = \frac{0.2}{\sqrt{0.13}}
$$

$$
\cos\theta_2 = -\frac{0.2}{\sqrt{0.13}}
$$

Substitute into $B = \frac{1}{2}\mu_0 n i (\cos\theta_1 - \cos\theta_2)$:

$$
B_{\text{mid}} = \frac{1}{2} \times (4\pi \times 10^{-7}) \times 2500 \times (5 \times 10^{-3}) \times \left(\frac{0.2}{\sqrt{0.13}} - \left(-\frac{0.2}{\sqrt{0.13}}\right)\right)
$$

$$
B_{\text{mid}} = 2.5\pi \times 10^{-6} \times \frac{0.4}{\sqrt{0.13}} = \frac{\pi \times 10^{-6}}{\sqrt{0.13}} = \frac{\pi \times 10^{-5}}{\sqrt{13}}\text{ T}
$$

**Part 2: At the ends of the solenoid**

At either end, $\ell_1 = 0.4\text{ m}$ and $\ell_2 = 0\text{ m}$. Therefore:

$$
\cos\theta_1 = \frac{0.4}{\sqrt{(0.3)^2 + (0.4)^2}} = \frac{0.4}{0.5} = 0.8
$$

$$
\cos\theta_2 = \cos 90^\circ = 0
$$

Substitute into $B = \frac{1}{2}\mu_0 n i (\cos\theta_1 - \cos\theta_2)$:

$$
B_{\text{end}} = \frac{1}{2} \times (4\pi \times 10^{-7}) \times 2500 \times (5 \times 10^{-3}) \times (0.8 - 0) = 2\pi \times 10^{-6}\text{ Wb/m}^2
$$

### Example 2: Ideal Solenoid with a Magnetic Core

A very long solenoid has $1000$ turns per metre and carries a current of $2.0\text{ A}$. What is the magnetic field at its midpoint if the interior is empty, and what does it become if the core is filled with a material of relative permeability $\mu_r = 400$?

**Idea / Strategy:** Because the solenoid is very long ($\ell \gg R$), use the ideal solenoid midpoint formula $B = \mu_0 n i$ for an empty core, and multiply by $\mu_r$ when the core material is present.

For the empty solenoid ($n = 1000\text{ m}^{-1}$, $i = 2.0\text{ A}$):

$$
B_0 = \mu_0 n i = (4\pi \times 10^{-7}\text{ T-m/A}) \times 1000\text{ m}^{-1} \times 2.0\text{ A} = 8\pi \times 10^{-4}\text{ T} \approx 2.51 \times 10^{-3}\text{ T}
$$

With a core of relative permeability $\mu_r = 400$:

$$
B = \mu_0 \mu_r n i = 400 \times (8\pi \times 10^{-4}\text{ T}) = 0.32\pi\text{ T} \approx 1.0\text{ T}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Turn density | $n = \frac{N}{\ell}$ | Number of turns per unit length ($\text{m}^{-1}$) |
| Ring element field | $dB = \frac{\mu_0 i R^2}{2(R^2 + x^2)^{3/2}} n\,dx$ | Axial field from slice of width $dx$ ($\text{T}$) |
| Finite solenoid (general) | $B = \frac{\mu_0 n i}{2}(\cos\theta_1 - \cos\theta_2)$ | Axial field at any point $P$ ($\text{T}$) |
| Finite solenoid (acute angles) | $B = \frac{\mu_0 n i}{2}(\cos\theta_1 + \cos\beta)$ | $\beta = \pi - \theta_2$ ($\text{T}$) |
| Ideal solenoid (midpoint) | $B = \mu_0 n i$ | Valid for $\ell \gg R$ ($\text{T}$) |
| Ideal solenoid with core | $B = \mu_0 \mu_r n i$ | $\mu_r$ is relative permeability ($\text{T}$) |
| Ideal solenoid (ends) | $B = \frac{\mu_0 n i}{2}$ | Half the midpoint field ($\text{T}$) |

## Common Mistakes and JEE Traps

1. **Using $B = \mu_0 n i$ for a short solenoid:**
   - **Wrong:** Applying $B = \mu_0 n i$ when $\ell$ is comparable to $R$ (such as $\ell = 0.4\text{ m}$ and $R = 0.3\text{ m}$).
   - **Right:** Check whether $\ell \gg R$. If not, you must use $B = \frac{\mu_0 n i}{2}(\cos\theta_1 - \cos\theta_2)$.
2. **Sign error with $\theta_2$:**
   - **Wrong:** Writing $B = \frac{\mu_0 n i}{2}(\cos\theta_1 + \cos\theta_2)$ when $\theta_2$ is obtuse.
   - **Right:** When $\theta_1$ and $\theta_2$ are measured from the same axial direction, $\theta_2$ is obtuse and $\cos\theta_2$ is negative, so the formula is $\cos\theta_1 - \cos\theta_2$. If you use the acute angle $\beta = \pi - \theta_2$ on the other side, then it becomes $\cos\theta_1 + \cos\beta$.
3. **Confusing total turns $N$ with turn density $n$:**
   - **Wrong:** Plugging total turns $N$ directly into $B = \mu_0 n i$.
   - **Right:** Always convert total turns to turns per unit length using $n = N / \ell$ before substituting.
4. **Assuming the end field equals the midpoint field:**
   - **Wrong:** Taking $B_{\text{end}} = \mu_0 n i$ for a long solenoid.
   - **Right:** At the end of an ideal solenoid, $\theta_2 = 90^\circ$ ($\cos\theta_2 = 0$), so $B_{\text{end}} = \frac{\mu_0 n i}{2}$.

## Quick Check (Try It Yourself)

1. Why must adjacent turns of wire in a solenoid be electrically insulated from each other?

<details>
<summary>Show Answer & Explanation</summary>

Adjacent turns must be electrically insulated so that the current is forced to travel around every circular loop in a helical path. Without insulation, the current would short-circuit directly along the cylinder wall from one turn to the next instead of looping around the axis.

</details>

2. A long solenoid ($\ell \gg R$) has $n = 2000\text{ m}^{-1}$ and carries a current $i = 1.5\text{ A}$. Find the magnetic field at its midpoint and at one of its ends. (Leave your answer in terms of $\pi$.)

<details>
<summary>Show Answer & Explanation</summary>

Since $\ell \gg R$, we can use the ideal solenoid formulas.

At the midpoint:

$$
B_{\text{mid}} = \mu_0 n i = (4\pi \times 10^{-7})(2000)(1.5) = 1.2\pi \times 10^{-3}\text{ T}
$$

At either end:

$$
B_{\text{end}} = \frac{\mu_0 n i}{2} = 0.6\pi \times 10^{-3}\text{ T}
$$

</details>

3. At a point $P$ on the axis of a finite solenoid, the right end subtends an acute angle $\theta_1 = 60^\circ$ and the left end subtends an acute angle $\beta = 60^\circ$ (so $\theta_2 = 120^\circ$). Express the magnetic field at $P$ as a fraction of the ideal midpoint field $B_0 = \mu_0 n i$.

<details>
<summary>Show Answer & Explanation</summary>

Using the finite solenoid formula with $\theta_1 = 60^\circ$ and $\theta_2 = 120^\circ$:

$$
B = \frac{\mu_0 n i}{2}(\cos 60^\circ - \cos 120^\circ) = \frac{B_0}{2}\left(\frac{1}{2} - \left(-\frac{1}{2}\right)\right) = \frac{B_0}{2}(1) = \frac{B_0}{2}
$$

The magnetic field at $P$ is $\frac{1}{2} B_0$.

</details>

