## Introduction

Imagine lifting a heavy backpack from the ground onto a high shelf. You have to do work against Earth's gravity, and that effort is stored as gravitational potential energy. Now imagine asking a cleaner, mass-independent question: *how much work does it take per kilogram of mass to bring an object from infinitely far away to a particular spot in space?* That quantity is **gravitational potential**.

Why does this matter? Gravitational force and gravitational field are vectors, which means adding them up from multiple planets, rings, or spheres requires resolving components along $x$, $y$, and $z$. Gravitational potential, by contrast, is a **scalar**. You can simply add numbers algebraically and once you know the potential everywhere, you can recover the gravitational field by taking a derivative. Even better, almost every formula you learn in electrostatics translates directly into gravitation by swapping charge $q$ for mass $m$ and the electrostatic constant $k$ for $-G$ (or $G$ with an attractive sign).

**Prerequisites:** Before diving in, you should be comfortable with Newton's law of gravitation ($F = \frac{GMm}{r^2}$), basic integration and partial differentiation, and the concept of electric field and electric potential from electrostatics.

## Definition of Gravitational Potential

The **gravitational potential** $V$ at a point in a gravitational field is defined as the amount of work done by an external agent in bringing a body of **unit mass** from infinity to that point **slowly** (with no change in kinetic energy):

$$
V = \frac{W_{\text{ext}}}{m} \quad \text{(for } m = 1\text{ kg brought slowly from } \infty\text{)}
$$

Because gravity is always attractive, as a unit mass moves from infinity toward a gravitating body, gravity pulls it inward. To move it *slowly* without speeding up, the external agent must pull outward opposite to the displacement doing **negative** work. Therefore, gravitational potential is always negative (taking $V = 0$ at infinity).

- **SI Unit:** $\text{J kg}^{-1}$ (joules per kilogram)
- **Dimensional Formula:**

$$
[V] = \frac{[\text{Work}]}{[\text{Mass}]} = \frac{[M L^2 T^{-2}]}{[M]} = [M^0 L^2 T^{-2}]
$$

### Gravitational Potential Due to a Point Mass

Consider a point mass $M$ fixed at the origin. We want to find the gravitational potential at a point $P$ at distance $r$ from $M$.

Let a unit mass ($1\text{ kg}$) be displaced through an infinitesimal distance $dr$ towards mass $M$. The work done during this small displacement is:

$$
dW = F \, dr = \frac{GM}{r^2} \, dr
$$

Integrating from infinity to $r$ gives the total work done in bringing the unit mass from infinity to point $P$:

$$
W = \int_{\infty}^{r} \frac{GM}{r^2} \, dr = -\frac{GM}{r}
$$

Thus, the gravitational potential due to a point mass $M$ at distance $r$ is:

$$
V = -\frac{GM}{r}
$$

### Potential on the Axis of a Uniform Ring

Consider a uniform circular ring of mass $M$ and radius $R$. We want the gravitational potential at a point $P$ on its axis at a distance $x$ from the centre.

Imagine breaking the ring into a large number of tiny point masses $m_1, m_2, m_3, \dots$ such that $m_1 + m_2 + m_3 + \dots = M$. Every single element on the ring lies at the exact same distance $\sqrt{R^2 + x^2}$ from point $P$. Because potential is a scalar, we simply add the contributions of all elements:

$$
V_P = -\frac{Gm_1}{\sqrt{R^2 + x^2}} - \frac{Gm_2}{\sqrt{R^2 + x^2}} - \dots = -\frac{G}{\sqrt{R^2 + x^2}}(m_1 + m_2 + \dots)
$$

$$
V_P = -\frac{GM}{\sqrt{R^2 + x^2}}
$$

At the **centre** of the ring ($x = 0$), the distance to every element is $R$, so:

$$
V_{\text{centre}} = -\frac{GM}{R}
$$

## Relation Between Gravitational Field and Potential

Suppose a unit mass is moved slowly by an external agent through an infinitesimal displacement $dr$ in the direction of the gravitational field $E$. Because the gravitational force on unit mass is $E$ in the direction of the field, the external agent must apply an equal and opposite force $-E$. Therefore, the work done by the external agent which equals the change in potential $dV$ is:

![Radial gravitational field lines pointing inward and concentric equipotential surfaces around a spherical mass](assets/grav-field-equipotentials.webp)
*Figure: Gravitational field lines point radially inward while equipotential surfaces form concentric spheres perpendicular to the field.*

$$
dV = -E \, dr
$$

Rearranging gives the magnitude of the gravitational field along that direction:

$$
E = -\frac{dV}{dr}
$$

In three dimensions, the gravitational field vector $\vec{E}$ at any point is equal to the **negative gradient** of the gravitational potential $V$ at that point:

$$
\vec{E} = -\nabla V = -\left(\frac{\partial V}{\partial x}\hat{i} + \frac{\partial V}{\partial y}\hat{j} + \frac{\partial V}{\partial z}\hat{k}\right)
$$

**Key physical takeaway:** Just like electric potential, gravitational potential **increases** as you move opposite to the direction of the gravitational field.

## Analogy Between Electrostatics and Gravitation

Electrostatics and gravitation share the same inverse-square mathematical structure. Notice one crucial difference: electric charges can be positive or negative (repulsive or attractive), whereas mass is always positive and gravity is always **attractive**, making gravitational potential negative.

| Mass / Charge Distribution | Electrostatics ($E$, $V$) | Gravitation ($g$, $V_G$) |
| :--- | :--- | :--- |
| **Point charge / Point mass** | $E = \frac{kQ}{r^2}$, $V = \frac{kQ}{r}$ | $g = \frac{GM}{r^2}$, $V_G = -\frac{GM}{r}$ |
| **Uniform ring** (axis at distance $x$, radius $r$) | $E = \frac{kQx}{(r^2 + x^2)^{3/2}}$ ($E_{\max}$ at $x = \frac{r}{\sqrt{2}}$), $V = \frac{kQ}{\sqrt{r^2 + x^2}}$ (centre: $\frac{kQ}{r}$) | $g = \frac{GMx}{(r^2 + x^2)^{3/2}}$ ($g_{\max}$ at $x = \frac{r}{\sqrt{2}}$), $V_G = -\frac{GM}{\sqrt{r^2 + x^2}}$ (centre: $-\frac{GM}{r}$) |
| **Uniform finite linear rod** (perpendicular distance $r$, angles $\alpha, \beta$) | $E_x = \frac{k\lambda}{r}\sin(\alpha + \beta)$, $E_y = \frac{k\lambda}{r}(\cos\beta - \cos\alpha)$ | Components: $\frac{G\lambda}{r}(\sin\alpha - \sin\beta)$ and $\frac{G\lambda}{r}(\cos\beta + \cos\alpha)$ |
| **Infinite linear charge / mass** | $E = \frac{2k\lambda}{r}$, $V_B - V_A = -2k\lambda \ln\left(\frac{r_2}{r_1}\right)$ | $g = \frac{2G\lambda}{r}$, $V_B - V_A = 2G\lambda \ln\left(\frac{r_2}{r_1}\right)$ |
| **Infinite sheet** (surface density $\sigma$) | $E = \frac{\sigma}{2\varepsilon_0} = 2\pi k \sigma$ | $g = 2\pi G \sigma$ |

### Uniformly Massed Hollow Sphere (Thin Spherical Shell)

For a thin spherical shell of mass $M$ and radius $R$ at distance $r$ from the centre:

- **Outside ($r > R$):** The shell behaves as if all its mass were concentrated at the centre:

$$
g = \frac{GM}{r^2}, \qquad V_G = -\frac{GM}{r}
$$

- **Inside ($r < R$):** Gravitational field is zero everywhere inside, so the potential remains constant at its surface value:

$$
g = 0, \qquad V_G = -\frac{GM}{R}
$$

- **Gravitational Self-Energy:** By analogy with $\frac{kQ^2}{2R}$, the energy required to assemble a uniform thin spherical shell from infinity is:

$$
U = -\frac{GM^2}{2R}
$$

### Uniform Solid Sphere

For a uniform solid sphere of mass $M$ and radius $R$ at distance $r$ from the centre:

![Graph of gravitational potential inside and outside a uniform spherical body](assets/gravity-potential-curve.webp)
*Figure: Gravitational potential is negative everywhere, reaching its deepest value at the centre of a uniform solid sphere and approaching zero at infinity.*

![Graph of gravitational field strength versus radial distance inside and outside a uniform solid sphere](assets/grav-field-solid-sphere.webp)
*Figure: Gravitational field strength increases linearly inside a uniform solid sphere and decreases as an inverse-square law outside.*

- **Outside ($r > R$):**

$$
g = \frac{GM}{r^2}, \qquad V_G = -\frac{GM}{r}
$$

- **Inside ($r < R$):** Only the mass enclosed within radius $r$ contributes to the field, which grows linearly with $r$:

$$
g = \frac{GMr}{R^3}, \qquad V_G = -\frac{GM}{2R^3}(3R^2 - r^2)
$$

- **Gravitational Self-Energy:** By analogy with $\frac{3kQ^2}{5R}$, the gravitational self-energy of a uniform solid sphere is:

$$
U = -\frac{3GM^2}{5R}
$$

## Worked Examples

### Example 1: Potential and Work in a Two-Mass System

Two point masses, each of mass $m$, are placed at points $1$ and $2$ separated by distance $\ell$. Point $Q$ is the midpoint between them (distance $\ell/2$ from each), and point $P$ lies at distance $\ell$ from each mass. Find:
1. The gravitational potential at $P$ and $Q$.
2. The work done by an external agent in bringing a unit mass slowly from $P$ to $Q$.
3. The work done by the gravitational force during this process.

**Idea / Strategy:** Potential is a scalar, so add the potentials from each mass algebraically at $P$ and $Q$. Then use $W_{\text{ext}} = m_0(V_Q - V_P)$ and $W_{\text{grav}} = -W_{\text{ext}}$.

**Step 1: Potential at $P$**

The distance from each mass $m$ to $P$ is $\ell$:

$$
V_{P1} = -\frac{Gm}{\ell}, \qquad V_{P2} = -\frac{Gm}{\ell}
$$

$$
V_P = V_{P1} + V_{P2} = -\frac{2Gm}{\ell}
$$

**Step 2: Potential at $Q$**

The distance from each mass $m$ to the midpoint $Q$ is $\ell/2$:

$$
V_{Q1} = -\frac{Gm}{\ell/2} = -\frac{2Gm}{\ell}, \qquad V_{Q2} = -\frac{Gm}{\ell/2} = -\frac{2Gm}{\ell}
$$

$$
V_Q = V_{Q1} + V_{Q2} = -\frac{4Gm}{\ell}
$$

(Note that the net gravitational force at $Q$ is zero because the two equal masses pull in opposite directions.)

**Step 3: Work done by external agent and by gravity**

For a unit mass ($1\text{ kg}$) moved from $P$ to $Q$:

$$
W_{\text{ext}} = (V_Q - V_P) \times 1 = -\frac{4Gm}{\ell} - \left(-\frac{2Gm}{\ell}\right) = -\frac{2Gm}{\ell}
$$

$$
W_{\text{grav}} = V_P - V_Q = \frac{2Gm}{\ell}
$$

---

### Example 2: Potential on the Axis of a Uniform Ring

Find the gravitational potential at a point $P$ on the axis of a uniform ring of mass $M$ and radius $R$ at distance $x$ from its centre, and deduce the potential at the centre.

**Idea / Strategy:** Divide the ring into infinitesimal point masses $m_1, m_2, \dots$ and sum their scalar potentials, since every element is equidistant from $P$.

**Step 1: Distance from any element to $P$**

By the Pythagorean theorem, each element $m_i$ on the ring is at distance $\sqrt{R^2 + x^2}$ from $P$.

**Step 2: Sum the potentials**

$$
V_P = -\frac{Gm_1}{\sqrt{R^2 + x^2}} - \frac{Gm_2}{\sqrt{R^2 + x^2}} - \dots = -\frac{G}{\sqrt{R^2 + x^2}}(m_1 + m_2 + \dots) = -\frac{GM}{\sqrt{R^2 + x^2}}
$$

**Step 3: Potential at the centre**

Set $x = 0$:

$$
V_{\text{centre}} = -\frac{GM}{R}
$$

---

### Example 3: Potential and Work from a Uniform Gravitational Field

The gravitational field in a region is given by $\vec{E} = 20(\hat{i} + \hat{j})\text{ N/kg}$.
1. Find the gravitational potential at the origin $(0, 0)$ (in $\text{J/kg}$).
2. Find the gravitational potential at $(5, 4)$ (in $\text{J/kg}$).
3. Find the work done in shifting a particle of mass $1\text{ kg}$ from $(0, 0)$ to $(5, 4)$ (in $\text{J}$).

**Idea / Strategy:** Integrate the field components to obtain the potential function $V(x, y)$, evaluate at the given coordinates, and use $W = m(V_f - V_i)$.

**Step 1: Potential function and value at the origin**

Using $V = -\int \vec{E}\cdot d\vec{r}$ with the field components $E_x = 20\text{ N/kg}$ and $E_y = 20\text{ N/kg}$:

$$
V = 20x + 20y
$$

At the origin $(0, 0)$:

$$
V(0, 0) = 0\text{ J/kg}
$$

**Step 2: Potential at $(5, 4)$**

Substitute $x = 5$ and $y = 4$:

$$
V(5, 4) = 20(5) + 20(4) = 180\text{ J/kg}
$$

**Step 3: Work done for $m = 1\text{ kg}$**

$$
W = m(V_f - V_i) = 1(180 - 0) = 180\text{ J}
$$

---

### Example 4: Finding Gravitational Field from Potential

Given the gravitational potential $V = 2x^2 + 3y^2 + zx$, find the gravitational field $\vec{E}$ at a point $(x, y, z)$.

**Idea / Strategy:** Apply $\vec{E} = -\nabla V$ by taking partial derivatives of $V$ with respect to $x$, $y$, and $z$ one at a time.

**Step 1: Compute each component**

$$
E_x = -\frac{\partial V}{\partial x} = -(4x + z)
$$

$$
E_y = -\frac{\partial V}{\partial y} = -6y
$$

$$
E_z = -\frac{\partial V}{\partial z} = -x
$$

**Step 2: Combine into vector form**

$$
\vec{E} = -\left[(4x + z)\hat{i} + 6y\hat{j} + x\hat{k}\right]
$$

---

### Example 5: Uniform Field Inside an Off-Centre Spherical Cavity

A uniform solid sphere of density $\rho$ and radius $R$ has a spherical cavity of radius $r$ inside it, with $O$ as the centre of the big sphere and $C$ as the centre of the cavity. Find the gravitational field at:
(a) $O$, (b) $C$, and (c) an arbitrary point $P$ inside the cavity (prove that the field inside the cavity is uniform).

**Idea / Strategy:** Use **negative-density superposition**: model the sphere with a cavity as a complete solid sphere of density $+\rho$ (centre $O_1 = O$) superimposed with a smaller solid sphere of density $-\rho$ (centre $O_2 = C$).

**Step 1: Field inside a uniform solid sphere**

At any point inside a uniform sphere of density $\rho$ at position vector $\vec{r}$ from its centre:

$$
\vec{g} = \frac{GM}{R^3}\vec{r} = \frac{G\left(\frac{4}{3}\pi R^3 \rho\right)}{R^3}\vec{r} = \frac{4}{3}\pi G \rho \, \vec{r}
$$

**Step 2: Superimpose at an arbitrary point $P$ inside the cavity**

Let $\vec{g}_1$ be the field due to the full sphere $(+\rho)$ and $\vec{g}_2$ be the field due to the cavity sphere $(-\rho)$:

$$
\vec{g} = \vec{g}_1 + \vec{g}_2 = \frac{4}{3}\pi G \rho \, \overrightarrow{O_1 P} + \frac{4}{3}\pi G \rho \, \overrightarrow{P O_2} = \frac{4}{3}\pi G \rho \, \overrightarrow{O_1 O_2}
$$

Since $O_1 O_2 = OC$, the magnitude is:

$$
g_P = \frac{4}{3}\pi G \rho \, OC
$$

This result is **independent of the position of $P$**, proving that the gravitational field inside the spherical cavity is completely **uniform**!

**Step 3: Fields at $C$ and $O$**

- **(b) At $C$:** Since $C$ is inside the cavity, $g_C = \frac{4}{3}\pi G \rho \, OC$.
- **(a) At $O$:** The full sphere produces zero field at its own centre $O$. The cavity $(-\rho)$ has mass $\frac{4}{3}\pi r^3 \rho$ at distance $OC$ from $O$, so the field at $O$ is:

$$
g_O = \frac{G\left(\frac{4}{3}\pi r^3 \rho\right)}{(OC)^2} \quad \text{along } \overrightarrow{CO}
$$

---

### Example 6: Null Field Point and Potential for Two Masses ($M$ and $16M$)

Two point masses $M$ and $16M$ are separated by a distance $D$.
1. Find the point $P$ on the line joining them where the gravitational field intensity is zero.
2. Find the gravitational potential at point $P$.

**Idea / Strategy:** At the null point $P$ (at distance $x$ from $M$), the gravitational pulls of $M$ and $16M$ are equal in magnitude and opposite in direction. Then add the scalar potentials from both masses at $P$.

**Step 1: Locate the null field point**

$$
\frac{GM}{x^2} = \frac{G(16M)}{(D - x)^2}
$$

Taking the square root of both sides (since $0 < x < D$):

$$
4 = \frac{D - x}{x} \implies 4x = D - x \implies x = \frac{D}{5}
$$

So $P$ is at distance $\frac{D}{5}$ from $M$ and $\frac{4D}{5}$ from $16M$.

**Step 2: Calculate the potential at $P$**

$$
V_P = -\frac{GM}{D/5} + \left(-\frac{G(16M)}{4D/5}\right) = -\frac{5GM}{D} - \frac{20GM}{D} = -\frac{25GM}{D}
$$

---

### Example 7: Gravitational Field at an External Point for a Sphere with an $R/2$ Cavity

A uniform solid sphere of radius $R$ and density $\rho$ (mass $M = \rho \frac{4}{3}\pi R^3$) has a spherical cavity of radius $R/2$ touching its right edge. Find the gravitational field intensity at an external point $P$ on the line of centres at a distance $R$ outside the right edge of the sphere.

**Idea / Strategy:** Use negative-density superposition. Treat the cavity as a sphere of mass $M' = -\rho \frac{4}{3}\pi \left(\frac{R}{2}\right)^3 = -\frac{M}{8}$ centred at $R/2$ to the right of the main sphere's centre.

**Step 1: Find distances from both centres to $P$**

- Distance from the main sphere's centre to $P$: $r_1 = R + R = 2R$.
- Distance from the cavity's centre to $P$: $r_2 = \frac{R}{2} + R = \frac{3R}{2}$.

**Step 2: Apply superposition**

$$
E_P = \frac{GM}{(2R)^2} + \frac{GM'}{(3R/2)^2}
$$

Substitute $M' = -\frac{M}{8}$:

$$
E_P = \frac{GM}{4R^2} - \frac{G(M/8)}{9R^2/4} = \frac{GM}{4R^2} - \frac{GM}{18R^2} = \frac{9GM - 2GM}{36R^2} = \frac{7GM}{36R^2}
$$

---

### Example 8: SHM of a Particle in Diameter and Chord Tunnels Across Earth

A particle of mass $m$ is released from rest in a smooth straight tunnel dug across a uniform Earth of mass $M_e$ and radius $R$:
(a) Along a diameter, at distance $x$ from the centre.
(b) Along an arbitrary straight chord, at distance $x$ from the midpoint of the chord.
Show that in both cases the particle performs Simple Harmonic Motion (SHM) and find the time period $T$.

**Idea / Strategy:** Inside a uniform solid sphere, the gravitational field at distance $r$ from the centre is $g = \frac{GM_e r}{R^3}$ directed towards the centre. Resolve the force along the tunnel to see if $a = -\omega^2 x$.

**Case (a): Diameter tunnel**

At displacement $x$ from the centre, the restoring force is:

$$
F = m \times g = m\left(\frac{GM_e x}{R^3}\right)
$$

Thus:

$$
ma = m\left(\frac{GM_e}{R^3}\right)x \implies a = \left(\frac{GM_e}{R^3}\right)x = \omega^2 x
$$

Since the restoring acceleration is proportional to displacement $x$ and directed towards the centre, the particle executes SHM with $\omega^2 = \frac{GM_e}{R^3}$, giving:

$$
T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{R^3}{GM_e}}
$$

**Case (b): Chord tunnel**

At displacement $x$ from the midpoint of the chord, let the particle be at radial distance $r$ from Earth's centre, making angle $\theta$ with the perpendicular from Earth's centre to the chord, so $x = r\sin\theta$.

The component of gravitational force along the tunnel is:

$$
F_x = m\left(\frac{GM_e r}{R^3}\right)\sin\theta = m\left(\frac{GM_e}{R^3}\right)x
$$

Therefore:

$$
a = \left(\frac{GM_e}{R^3}\right)x = \omega^2 x
$$

Again, $\omega^2 = \frac{GM_e}{R^3}$, so the time period is **identical** for any straight chord tunnel:

$$
T = 2\pi\sqrt{\frac{R^3}{GM_e}}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Gravitational potential (point mass)** | $V = -\frac{GM}{r}$ | Potential at distance $r$ from mass $M$ ($\text{J kg}^{-1}$) |
| **Ring potential (axis / centre)** | $V = -\frac{GM}{\sqrt{R^2 + x^2}}$, $V_{\text{centre}} = -\frac{GM}{R}$ | Ring of mass $M$, radius $R$ ($\text{J kg}^{-1}$) |
| **Field–potential relation** | $E = -\frac{dV}{dr}$, $\vec{E} = -\nabla V$ | Field is negative gradient of potential ($\text{N kg}^{-1}$) |
| **Infinite linear mass** | $g = \frac{2G\lambda}{r}$, $V_B - V_A = 2G\lambda \ln\left(\frac{r_2}{r_1}\right)$ | $\lambda$: linear mass density ($\text{kg m}^{-1}$) |
| **Infinite sheet of mass** | $g = 2\pi G\sigma$ | $\sigma$: surface mass density ($\text{kg m}^{-2}$) |
| **Hollow sphere (shell)** | $r > R$: $g = \frac{GM}{r^2}, V = -\frac{GM}{r}$; $r < R$: $g = 0, V = -\frac{GM}{R}$ | Self-energy $U = -\frac{GM^2}{2R}$ ($\text{J}$) |
| **Uniform solid sphere** | $r > R$: $g = \frac{GM}{r^2}, V = -\frac{GM}{r}$; $r < R$: $g = \frac{GMr}{R^3}, V = -\frac{GM(3R^2 - r^2)}{2R^3}$ | Self-energy $U = -\frac{3GM^2}{5R}$ ($\text{J}$) |
| **Field inside spherical cavity** | $g = \frac{4}{3}\pi G\rho \, OC$ | Uniform field; $O$: sphere centre, $C$: cavity centre |
| **Earth tunnel SHM period** | $T = 2\pi\sqrt{\frac{R^3}{GM_e}}$ | Same for diameter and any chord tunnel ($\text{s}$) |

## Common Mistakes and JEE Traps

1. **Forgetting the minus sign in gravitational potential**
   - **Wrong:** Writing $V = +\frac{GM}{r}$ by blindly copying $V = +\frac{kQ}{r}$ from electrostatics.
   - **Right:** Always include the negative sign, $V = -\frac{GM}{r}$, because gravity is attractive and $V(\infty) = 0$.

2. **Assuming potential inside a hollow shell is zero just because $g = 0$**
   - **Wrong:** Concluding $V = 0$ inside a spherical shell since $g_{\text{inside}} = 0$.
   - **Right:** $g = -\frac{dV}{dr} = 0$ means $V$ is **constant**, not zero! Inside a shell of radius $R$, $V = -\frac{GM}{R}$ everywhere.

3. **Thinking a chord tunnel has a shorter period than a diameter tunnel**
   - **Wrong:** Assuming a shorter chord tunnel means a smaller time period $T$.
   - **Right:** Both the path length and the restoring force component scale with $\sin\theta$, so $\omega = \sqrt{\frac{GM_e}{R^3}}$ and $T = 2\pi\sqrt{\frac{R^3}{GM_e}}$ remain identical for every straight tunnel.

4. **Using $\Delta V$ with the wrong sign for work done**
   - **Wrong:** Confusing work done by gravity with work done by an external agent.
   - **Right:** For slow motion, $W_{\text{ext}} = m(V_f - V_i)$ and $W_{\text{grav}} = -W_{\text{ext}} = m(V_i - V_f)$.

## Quick Check (Try It Yourself)

1. What is the gravitational potential at the centre of a uniform solid sphere of mass $M$ and radius $R$?

<details>
<summary>Show Answer & Explanation</summary>

Using the solid sphere potential formula for $r < R$:

$$V = -\frac{GM}{2R^3}(3R^2 - r^2)$$

Setting $r = 0$ at the centre gives:

$$V_{\text{centre}} = -\frac{3GM}{2R}$$

Notice that this is $1.5$ times the surface potential $-\frac{GM}{R}$.

</details>

2. Two point masses $m$ and $9m$ are separated by a distance $D$. At what distance from mass $m$ is the gravitational field intensity zero?

<details>
<summary>Show Answer & Explanation</summary>

Equating the magnitudes of the fields from both masses at distance $x$ from $m$:

$$\frac{Gm}{x^2} = \frac{G(9m)}{(D - x)^2} \implies \frac{D - x}{x} = 3 \implies D - x = 3x \implies x = \frac{D}{4}$$

</details>

3. A uniform solid sphere of density $\rho$ and radius $R$ has a spherical cavity of radius $R/4$ whose centre is at distance $R/2$ from the centre of the sphere. What is the magnitude of the gravitational field at any point inside the cavity?

<details>
<summary>Show Answer & Explanation</summary>

By negative-density superposition, the field inside a spherical cavity is uniform and depends only on the distance $OC$ between the sphere centre $O$ and cavity centre $C$:

$$g = \frac{4}{3}\pi G\rho \, OC = \frac{4}{3}\pi G\rho \left(\frac{R}{2}\right) = \frac{2}{3}\pi G\rho R$$

</details>

