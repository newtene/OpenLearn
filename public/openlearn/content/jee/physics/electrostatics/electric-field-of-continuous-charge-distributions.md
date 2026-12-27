## Introduction

Until now, you have calculated electric fields by adding up contributions from a handful of isolated point charges. In the real world, however, charge is rarely concentrated at a single mathematical point it is spread smoothly along charged wires, across circular rings and discs, and throughout solid slabs.

Think of the difference between counting individual raindrops hitting a tin roof and measuring the steady roar of a continuous downpour. When billions of electrons are packed along a wire or across a plate, summing them one by one is impossible. Instead, we slice the charged object into tiny, point-like pieces of charge $dq$, find the tiny electric field $dE$ each piece produces, and add them all together using integration.

Before diving in, make sure you are comfortable with:
- **Coulomb's law** for the electric field of a point charge, $E = \frac{kq}{r^2}$
- **Vector resolution** into $x$-, $y$-, and $z$-components using $\sin\theta$ and $\cos\theta$
- **Basic definite integration** (especially substituting $x = r\tan\theta$ and power-rule integrals)

To describe how charge is spread out, we use three charge densities:
- **Linear charge density** $\lambda = \frac{dq}{dl}$ (in $\text{C/m}$) for 1D wires and rings
- **Surface charge density** $\sigma = \frac{dq}{dA}$ (in $\text{C/m}^2$) for 2D discs and sheets
- **Volume charge density** $\rho = \frac{dq}{dV}$ (in $\text{C/m}^3$) for 3D slabs

---

## Electric Field of a Line Charge

### Finite Line Charge of Uniform Linear Density $\lambda$

Consider a straight wire carrying a uniform linear charge density $\lambda$. We want to find the electric field at a point $P$ located at a perpendicular distance $r$ from the wire. Draw a perpendicular from $P$ to the wire meeting it at point $A$. Suppose the lines joining $P$ to the two ends of the wire make angles $\theta_1$ (above $PA$) and $\theta_2$ (below $PA$) with the perpendicular line $PA$.

![Diagram showing integration along a straight line charge to find the electric field at an off-axis point](assets/line-charge-integration.webp)
*Figure: Geometry for integrating the differential electric field contributions from small charge elements along a straight line charge to a field point at a perpendicular distance from the wire.*

Take a small element of length $dx$ on the wire at a distance $x$ above $A$. Because $dx$ is tiny, it behaves like a point charge $dq = \lambda\,dx$ at a distance $\sqrt{r^2 + x^2}$ from $P$. The magnitude of the electric field $dE$ it produces at $P$ is:

$$
dE = \frac{k\,dq}{r^2 + x^2} = \frac{k\lambda\,dx}{r^2 + x^2}
$$

If the line joining this element to $P$ makes an angle $\theta$ with the perpendicular $PA$, we can resolve $dE$ into two perpendicular components:
- $dE_x = dE\cos\theta$ (perpendicular to the wire, away from it)
- $dE_y = dE\sin\theta$ (parallel to the wire)

To integrate cleanly over $\theta$, we express $x$ and $dx$ in terms of $\theta$. From the right triangle formed by $r$, $x$, and the line to the element:

$$
x = r\tan\theta \implies dx = r\sec^2\theta\,d\theta
$$

Also, $r^2 + x^2 = r^2(1 + \tan^2\theta) = r^2\sec^2\theta$. Substituting these into $dE_x$ and integrating from $\theta = -\theta_2$ to $\theta = +\theta_1$:

$$
E_x = \int_{-\theta_2}^{+\theta_1} \frac{k\lambda (r\sec^2\theta\,d\theta)}{r^2\sec^2\theta}\cos\theta = \frac{k\lambda}{r}\int_{-\theta_2}^{+\theta_1} \cos\theta\,d\theta
$$

$$
E_x = \frac{k\lambda}{r}\left(\sin\theta_1 + \sin\theta_2\right)
$$

Similarly, for the component parallel to the wire:

$$
E_y = \int_{-\theta_2}^{+\theta_1} \frac{k\lambda}{r}\sin\theta\,d\theta = \frac{k\lambda}{r}\left[-\cos\theta\right]_{-\theta_2}^{+\theta_1}
$$

$$
E_y = \frac{k\lambda}{r}\left(\cos\theta_2 - \cos\theta_1\right)
$$

Since $E_x$ and $E_y$ are perpendicular to each other, the magnitude of the net electric field at $P$ is:

$$
E_{\text{net}} = \sqrt{E_x^2 + E_y^2}
$$

### Infinitely Long Line Charge

When the wire extends to infinity in both directions, the lines from $P$ to both ends become parallel to the wire, so $\theta_1 = \theta_2 = 90^\circ$.

Substituting $\theta_1 = \theta_2 = 90^\circ$ into our finite-wire formulas:

$$
E_x = \frac{k\lambda}{r}(\sin 90^\circ + \sin 90^\circ) = \frac{2k\lambda}{r}
$$

$$
E_y = \frac{k\lambda}{r}(\cos 90^\circ - \cos 90^\circ) = 0
$$

By symmetry, every element above $A$ has a matching element below $A$ that cancels its $y$-component, leaving a purely perpendicular field:

$$
E_{\text{net}} = \frac{2k\lambda}{r} = \frac{\lambda}{2\pi\varepsilon_0 r}
$$

This shows that for an infinitely long line charge, $E \propto \frac{1}{r}$: as you move farther away, $E$ decreases hyperbolically, approaching zero as $r \to \infty$ and growing without bound as $r \to 0$.

| Distance $r$ | Electric Field $E = \frac{2k\lambda}{r}$ | Trend |
| :--- | :--- | :--- |
| $r \to 0$ | $E \to \infty$ | Steeply increases near the wire |
| $r = r_0$ | $E_0 = \frac{2k\lambda}{r_0}$ | Reference value |
| $r = 2r_0$ | $\frac{E_0}{2}$ | Halves when distance doubles |
| $r \to \infty$ | $E \to 0$ | Asymptotically approaches zero |

### Semi-Infinite Line Charge

If the wire starts at point $A$ (directly opposite $P$) and extends to infinity on one side only, then $\theta_1 = 90^\circ$ and $\theta_2 = 0^\circ$.

$$
E_x = \frac{k\lambda}{r}(\sin 90^\circ + \sin 0^\circ) = \frac{k\lambda}{r}
$$

$$
E_y = \frac{k\lambda}{r}(\cos 0^\circ - \cos 90^\circ) = \frac{k\lambda}{r}
$$

Here, $E_x$ and $E_y$ are equal in magnitude, so the net field $E_{\text{net}} = \frac{\sqrt{2}k\lambda}{r}$ points at $45^\circ$ to the perpendicular line.

---

### Example 1: Electric Field of an Asymmetric Long Wire

A long straight wire with uniform linear charge density $\lambda$ extends to $+\infty$ at its upper end, while its lower end stops above the horizontal line through point $P$ such that the line joining the lower end to $P$ makes an angle of $37^\circ$ with the perpendicular $r$ from $P$ to the line of the wire. Find $E_x$ and $E_y$ at $P$.

**Idea / Strategy:** Identify the angles $\theta_1$ and $\theta_2$ carefully with respect to the perpendicular from $P$ to the line of the wire, noting that both ends lie on the same side of the perpendicular.

Since the upper end goes to $+\infty$, $\theta_1 = 90^\circ$. Because the lower end does not cross the perpendicular line, its angle measured in the opposite sense is $\theta_2 = -37^\circ$ (or equivalently $360^\circ - 37^\circ$).

Substitute $\theta_1 = 90^\circ$ and $\theta_2 = -37^\circ$ into the finite-wire formulas:

$$
E_x = \frac{k\lambda}{r}\left[\sin 90^\circ + \sin(-37^\circ)\right] = \frac{k\lambda}{r}\left(1 - \frac{3}{5}\right) = \frac{2k\lambda}{5r}
$$

$$
E_y = \frac{k\lambda}{r}\left[\cos(-37^\circ) - \cos 90^\circ\right] = \frac{k\lambda}{r}\left(\frac{4}{5} - 0\right) = \frac{4k\lambda}{5r}
$$

---

## Electric Field of a Charged Ring

### Uniformly Charged Circular Ring on Its Axis

Imagine a circular ring of radius $R$ carrying a total charge $Q$ distributed uniformly around its circumference. We want the electric field at a point $P$ on the central axis at a distance $x$ from the centre of the ring.

![Diagram of a uniformly charged circular ring and the electric field vector along its central axis](assets/charged-ring-axial-field.webp)
*Figure: A uniformly charged circular ring producing an electric field along its central axis as symmetric charge elements cancel perpendicular components and reinforce along the axis.*

Every small element $dq$ on the ring is at the exact same distance $\sqrt{R^2 + x^2}$ from $P$, and the angle $\theta$ between the line from $dq$ to $P$ and the axis satisfies $\cos\theta = \frac{x}{\sqrt{R^2 + x^2}}$.

The field $dE$ due to $dq$ has two components:
- An axial component $dE_x = dE\cos\theta$ along the axis
- A radial (perpendicular) component $dE_y = dE\sin\theta$

For every element $dq$ on one side of the ring, there is an identical element directly opposite it whose perpendicular component $dE_y$ points in the exact opposite direction. All perpendicular components cancel out in pairs, leaving only the axial component:

$$
E_{\text{net}} = \int dE_x = \int dE\cos\theta = \int_0^Q \frac{k\,dq}{R^2 + x^2} \cdot \frac{x}{\sqrt{R^2 + x^2}}
$$

Since $k$, $x$, and $(R^2 + x^2)^{3/2}$ are constant for all elements around the ring, they pull right out of the integral:

$$
E_{\text{net}} = \frac{kx}{(R^2 + x^2)^{3/2}} \int_0^Q dq = \frac{kQx}{(R^2 + x^2)^{3/2}}
$$

Notice two important features of this formula:
1. At the centre ($x = 0$), $E = 0$ by symmetry.
2. Setting $\frac{dE}{dx} = 0$ shows that the field reaches its maximum magnitude at $x = \pm \frac{R}{\sqrt{2}}$, where:

$$
E_{\text{max}} = \frac{2kQ}{3\sqrt{3}R^2}
$$

Now consider the two extreme distance limits:
- **Far from the ring ($x \gg R$):** $R^2$ is negligible compared to $x^2$, so $(R^2 + x^2)^{3/2} \approx x^3$, giving $E \approx \frac{kQ}{x^2}$. From far away, the ring behaves just like a point charge.
- **Very close to the centre ($x \ll R$):** $x^2$ is negligible compared to $R^2$, so $(R^2 + x^2)^{3/2} \approx R^3$, giving:

$$
E \approx \frac{kQx}{R^3}
$$

### SHM of a Negative Charge on the Axis of a Positive Ring

Suppose a positive charge $Q$ is uniformly distributed over a circular ring of radius $a$. A point particle of mass $m$ and negative charge $-q$ is placed on the axis at a small distance $x$ ($x \ll a$) from the centre and released (neglecting gravity).

Because the particle is negatively charged, the electric force $F_E$ pulls it back toward the centre of the positively charged ring:

$$
F_E = qE = q\left[\frac{kQx}{(a^2 + x^2)^{3/2}}\right]
$$

For small displacements ($x \ll a$), $a^2 + x^2 \approx a^2$, so:

$$
F_E = \frac{1}{4\pi\varepsilon_0}\frac{Qqx}{a^3} \quad (\text{towards the centre})
$$

Since the restoring force is directly proportional to the displacement ($F_E \propto x$) and always points toward the equilibrium position ($x = 0$), the particle executes **Simple Harmonic Motion (SHM)** with effective force constant $k_{\text{eff}} = \frac{Qq}{4\pi\varepsilon_0 a^3}$.

The time period of oscillation is:

$$
T = 2\pi\sqrt{\frac{m}{k_{\text{eff}}}} = 2\pi\sqrt{\frac{m}{\frac{Qq}{4\pi\varepsilon_0 a^3}}} = \sqrt{\frac{16\pi^3\varepsilon_0 m a^3}{Qq}}
$$

*(Note: Bringing $2\pi$ inside the square root gives $(2\pi)^2 \cdot 4\pi = 16\pi^3$, which is why $T = \sqrt{\frac{16\pi^3\varepsilon_0 m a^3}{Qq}}$.)*

### Half-Ring Axial Electric Field

What happens if we remove half of the ring, leaving a uniformly charged semicircular arc of radius $R$ and total charge $Q$ (so $\lambda = \frac{Q}{\pi R}$)? Now the perpendicular components no longer cancel completely!

Place the half-ring in the $xy$-plane (from $\phi = 0$ to $\phi = \pi$) with its centre at $(0, 0, 0)$, and place the field point $P$ on the $z$-axis at $(0, 0, x)$.

An element of angular width $d\phi$ at angle $\phi$ has charge $dq = \lambda R\,d\phi$ and coordinates $(R\cos\phi, R\sin\phi, 0)$. The displacement vector from the element to $P(0, 0, x)$ is:

$$
\vec{r} = -R\cos\phi\,\hat{i} - R\sin\phi\,\hat{j} + x\,\hat{k}
$$

Its magnitude is $|\vec{r}| = \sqrt{R^2\cos^2\phi + R^2\sin^2\phi + x^2} = \sqrt{R^2 + x^2}$. Therefore, the electric field vector $d\vec{E}$ due to $dq$ is:

$$
d\vec{E} = \frac{k(\lambda R\,d\phi)\left(-R\cos\phi\,\hat{i} - R\sin\phi\,\hat{j} + x\,\hat{k}\right)}{(R^2 + x^2)^{3/2}}
$$

Integrating each component from $\phi = 0$ to $\phi = \pi$:

1. **$x$-component:**

$$
E_x = \int_0^\pi dE_x = -\int_0^\pi \frac{k\lambda R^2 \cos\phi\,d\phi}{(R^2 + x^2)^{3/2}} = 0
$$

2. **$y$-component** (using $\int_0^\pi \sin\phi\,d\phi = 2$ and $\lambda = \frac{Q}{\pi R}$):

$$
E_y = \int_0^\pi dE_y = -\int_0^\pi \frac{k\lambda R^2 \sin\phi\,d\phi}{(R^2 + x^2)^{3/2}} = -\frac{2k\lambda R^2}{(R^2 + x^2)^{3/2}} = -\frac{2kQR}{\pi(R^2 + x^2)^{3/2}}
$$

(In magnitude, $E_y = \frac{2kQR}{\pi(R^2+x^2)^{3/2}}$.)

3. **$z$-component** (along the axis):

$$
E_z = \int_0^\pi dE_z = \int_0^\pi \frac{k\lambda R x\,d\phi}{(R^2 + x^2)^{3/2}} = \frac{k\lambda \pi R x}{(R^2 + x^2)^{3/2}} = \frac{kQx}{(R^2 + x^2)^{3/2}}
$$

Notice that $E_z$ has the exact same form as a full ring, while $E_y$ is non-zero because the half-ring is asymmetric along the $y$-axis. The net magnitude is:

$$
E_{\text{net}} = \sqrt{E_x^2 + E_y^2 + E_z^2} = \frac{kQ}{(R^2 + x^2)^{3/2}}\sqrt{\frac{4R^2}{\pi^2} + x^2}
$$

---

## Electric Field of a Uniformly Charged Disc and Annular Disc

### Uniformly Charged Solid Disc

A solid circular disc of radius $R$ and uniform surface charge density $\sigma$ can be thought of as a stack of thin concentric rings. Consider an elemental ring of radius $y$ and width $dy$ ($0 < y < R$). Its area is $2\pi y\,dy$, so its charge is $dq = \sigma(2\pi y\,dy)$.

![Diagram showing a uniformly charged circular disc divided into concentric ring elements for axial electric field integration](assets/charged-disc-axial-field.webp)
*Figure: A uniformly charged circular disc decomposed into a thin concentric ring element to integrate the net electric field at a point along its central axis.*

Using the ring formula, the axial field at distance $x$ due to this single ring is:

$$
dE = \frac{k(dq)x}{(x^2 + y^2)^{3/2}} = \frac{kx\cdot \sigma(2\pi y\,dy)}{(x^2 + y^2)^{3/2}}
$$

Integrating from $y = 0$ to $y = R$ (with substitution $x^2 + y^2 = t$, so $2y\,dy = dt$):

$$
E = \pi k \sigma x \int_{x^2}^{x^2 + R^2} t^{-3/2}\,dt = 2\pi k \sigma x \left[\frac{1}{x} - \frac{1}{\sqrt{R^2 + x^2}}\right]
$$

Since $k = \frac{1}{4\pi\varepsilon_0}$, we have $2\pi k = \frac{1}{2\varepsilon_0}$, giving:

$$
E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{x}{\sqrt{R^2 + x^2}}\right)
$$

Let us check the two physical limits:
- **Far from the disc ($x \gg R$):** Using $\left(1 + \frac{R^2}{x^2}\right)^{-1/2} \approx 1 - \frac{R^2}{2x^2}$, we get $E \approx \frac{\sigma R^2}{4\varepsilon_0 x^2} = \frac{Q}{4\pi\varepsilon_0 x^2}$. The disc acts like a point charge $Q = \sigma\pi R^2$.
- **Very close to the disc ($x \ll R$):** The term $\frac{x}{\sqrt{R^2+x^2}} \to 0$, so:

$$
E = \frac{\sigma}{2\varepsilon_0} \quad (\text{towards the normal direction})
$$

The disc behaves just like an infinite charged sheet!

### Annular Disc with a Concentric Hole

Now suppose the disc of outer radius $R$ and surface charge density $\sigma$ has a concentric circular hole of inner radius $r$ cut out of its centre. We can find the axial field at distance $x$ in two ways.

#### Method 1: Direct Integration

Integrate the elemental ring contribution $dE$ from $y = r$ to $y = R$ instead of $0$ to $R$. Substituting $x^2 + y^2 = t$ and $2y\,dy = dt$:

$$
E_{\text{net}} = \int_r^R \frac{kx\sigma(2\pi y\,dy)}{(x^2 + y^2)^{3/2}} = \frac{2\pi\sigma k x}{2}\int_{x^2 + r^2}^{x^2 + R^2} \frac{dt}{t^{3/2}}
$$

$$
E_{\text{net}} = \frac{\sigma x}{2\varepsilon_0}\left(\frac{1}{\sqrt{x^2 + r^2}} - \frac{1}{\sqrt{x^2 + R^2}}\right) \quad (\text{away from centre})
$$

#### Method 2: Superposition Principle

Instead of integrating, imagine the annular disc as the superposition of:
1. A complete solid disc of radius $R$ with charge density $+\sigma$
2. A smaller concentric solid disc of radius $r$ in the same plane with charge density $-\sigma$

Adding their axial fields directly:

$$
E_{\text{net}} = E_R + E_r = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{x}{\sqrt{x^2 + R^2}}\right) - \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{x}{\sqrt{x^2 + r^2}}\right)
$$

$$
E_{\text{net}} = \frac{\sigma x}{2\varepsilon_0}\left(\frac{1}{\sqrt{x^2 + r^2}} - \frac{1}{\sqrt{x^2 + R^2}}\right)
$$

Both methods give the exact same result, and superposition saves you from doing an integral!

---

## Infinite Sheets, Thick Slabs, and Finite-Width Strips

### Uniformly Charged Infinite Sheet and Two-Sided Sheet

From the $x \ll R$ limit of a charged disc, the electric field of a uniformly charged infinite non-conducting sheet of surface charge density $\sigma$ is uniform everywhere and points normal to the sheet:

$$
E = \frac{\sigma}{2\varepsilon_0}
$$

Now consider an isolated infinite sheet of area $A$ that carries charge $Q_1$ on one face and charge $Q_2$ on the other face. At a point $P$ in front of the sheet, the fields due to the two faces point in the same normal direction $\hat{n}$:

$$
\vec{E} = \vec{E}_{Q_1} + \vec{E}_{Q_2} = \frac{Q_1}{2A\varepsilon_0}\hat{n} + \frac{Q_2}{2A\varepsilon_0}\hat{n} = \frac{Q_1 + Q_2}{2A\varepsilon_0}\hat{n}
$$

If $Q = Q_1 + Q_2$ is the total charge on the sheet, then:

$$
E = \frac{Q_1 + Q_2}{2A\varepsilon_0} = \frac{Q}{2A\varepsilon_0}
$$

This shows an important result: the resultant field due to an infinite sheet depends only on the **total charge** of the sheet, not on how that charge is split between its two surfaces.

### Thick Infinite Slab of Thickness $t$

Consider an infinitely large non-conducting slab of thickness $t$ and uniform volume charge density $\rho$. We want the electric field as a function of perpendicular distance $x$ from its central symmetry plane.

#### Case (a): Inside the Slab ($x \le \frac{t}{2}$)

We can split the slab at the point $P$ into two thinner slabs: one to the left of $P$ with thickness $\left(\frac{t}{2} + x\right)$ and one to the right of $P$ with thickness $\left(\frac{t}{2} - x\right)$. Their fields at $P$ point in opposite directions:

$$
E = E_1 - E_2 = \frac{Q_1}{2A\varepsilon_0} - \frac{Q_2}{2A\varepsilon_0} = \frac{A\rho\left(\frac{t}{2} + x\right) - A\rho\left(\frac{t}{2} - x\right)}{2A\varepsilon_0} = \frac{\rho x}{\varepsilon_0}
$$

Alternatively, slicing the slab into thin sheets of width $dx$ (each with $\sigma = \rho\,dx$ and $dE = \frac{\rho\,dx}{2\varepsilon_0}$) and integrating from $-t/2$ to $x$ minus $x$ to $t/2$ gives the same linear relation:

$$
E = \int_{-t/2}^{x} \frac{\rho\,dx}{2\varepsilon_0} - \int_{x}^{t/2} \frac{\rho\,dx}{2\varepsilon_0} = \frac{\rho x}{\varepsilon_0}
$$

#### Case (b): Outside the Slab ($x > \frac{t}{2}$)

Every elementary thin sheet lies on the same side of $P$, so all their fields add up in the same direction:

$$
E = \int_{-t/2}^{+t/2} \frac{\rho\,dx}{2\varepsilon_0} = \frac{\rho t}{2\varepsilon_0}
$$

On a graph of $E$ versus distance $r$ (measured from the symmetry plane, with sign indicating direction):
- For $|r| \le \frac{t}{2}$, $E$ increases linearly with $r$ along a straight line through the origin with slope $\tan\theta = \frac{\rho}{\varepsilon_0}$.
- For $|r| > \frac{t}{2}$, $E$ remains constant at magnitude $\frac{\rho t}{2\varepsilon_0}$.

### Finite-Width Infinite Strip

Suppose a thin strip has infinite length, finite width $w$, and uniform surface charge density $\sigma$. We can slice it along its length into infinitely long thin wires of width $dx$, each having linear charge density $\lambda = \sigma\,dx$ and producing a field $dE = \frac{2k\lambda}{x} = \frac{\sigma\,dx}{2\pi\varepsilon_0 x}$.

1. **Point in the same plane at distance $d$ from one edge:** All strips lie on the same side of $P$ at distances from $x = d$ to $x = d + w$:

$$
E_{\text{net}} = \int_d^{d+w} \frac{\sigma\,dx}{2\pi\varepsilon_0 x} = \frac{\sigma}{2\pi\varepsilon_0}\ln\left(\frac{d + w}{d}\right)
$$

2. **Point on the symmetry plane at perpendicular distance $d$:** Taking symmetric pairs of strips at $\pm x$ from the centre ($0 \le x \le \frac{w}{2}$), the components parallel to the strip cancel and the perpendicular components add as $2\,dE\cos\theta$, where $\cos\theta = \frac{d}{\sqrt{d^2 + x^2}}$:

$$
E_p = 2\int_0^{w/2} \frac{\sigma\,dx}{2\pi\varepsilon_0\sqrt{d^2 + x^2}}\cdot\frac{d}{\sqrt{d^2 + x^2}} = \frac{\sigma d}{\pi\varepsilon_0}\int_0^{w/2} \frac{dx}{d^2 + x^2} = \frac{\sigma}{\pi\varepsilon_0}\tan^{-1}\left(\frac{w}{2d}\right)
$$

---

## Motion of a Charged Particle in a Sheet's Uniform Field

### Example 2: Projectile Motion Near a Charged Plate

An infinitely large plate with surface charge density $+\sigma$ lies in the horizontal $xy$-plane. A particle of charge $-q_0$ and mass $m$ is projected from the plate with speed $u$ at an angle $\theta$ to the sheet. Neglecting gravity, find (i) the time to return to the plate, (ii) the maximum height, and (iii) the horizontal range.

**Idea / Strategy:** The infinite sheet produces a uniform electric field $E = \frac{\sigma}{2\varepsilon_0}$ perpendicular to the plate, giving the particle a constant downward acceleration $a$ just like $g_{\text{eff}}$ in projectile motion.

The downward electric force is $F_e = q_0 E = \frac{q_0 \sigma}{2\varepsilon_0}$, so the constant downward acceleration is:

$$g_{\text{eff}} = a = \frac{q_0 \sigma}{2\varepsilon_0 m}$$

Using standard projectile motion equations with $g_{\text{eff}}$:

1. **Time of flight:**

$$T = \frac{2u\sin\theta}{g_{\text{eff}}} = \frac{2u\sin\theta}{\frac{q_0\sigma}{2\varepsilon_0 m}}$$

2. **Maximum height:**

$$H = \frac{u^2\sin^2\theta}{2g_{\text{eff}}} = \frac{u^2\sin^2\theta}{2\left(\frac{q_0\sigma}{2\varepsilon_0 m}\right)}$$

3. **Horizontal range:**

$$R = \frac{u^2\sin 2\theta}{g_{\text{eff}}} = \frac{u^2\sin 2\theta}{\frac{q_0\sigma}{2\varepsilon_0 m}}$$

### Example 3: Oscillatory (Non-SHM) Motion of a Block Colliding with a Charged Sheet

A block of mass $m$ and positive charge $Q$ rests on a frictionless horizontal plane at a distance $d$ from a fixed, large, non-conducting infinite sheet of uniform surface charge density $-\sigma$. Assuming the collision of the block with the sheet is perfectly elastic, find the time period of oscillatory motion of the block. Is this motion SHM?

**Idea / Strategy:** The negatively charged sheet attracts the positively charged block with a constant force $QE$. Use constant-acceleration kinematics for the trip to the sheet and back.

The uniform electric field due to the sheet is $E = \frac{\sigma}{2\varepsilon_0}$ directed toward the sheet. This produces a constant acceleration:

$$a = \frac{F}{m} = \frac{QE}{m} = \frac{Q\sigma}{2m\varepsilon_0}$$

Since the block starts from rest at distance $d$ with constant acceleration, the time $t$ taken to reach the sheet is given by $d = \frac{1}{2}at^2$:

$$t = \sqrt{\frac{2d}{a}} = \sqrt{\frac{2md}{QE}} = \sqrt{\frac{4md\varepsilon_0}{Q\sigma}}$$

Because the collision with the sheet is perfectly elastic, the block rebounds with the same speed and decelerates at the same rate $a$, coming to rest at its starting point (distance $d$) in the exact same time $t$. Thus, the total time period of one complete oscillation is:

$$T = 2t = 2\sqrt{\frac{2md}{QE}} = 2\sqrt{\frac{4md\varepsilon_0}{Q\sigma}}$$

**Is it SHM?** No. Although the motion is periodic and oscillatory with span $d$, the restoring force $F = QE$ is **constant** and is not proportional to the displacement $x$ from an equilibrium position. Therefore, it is **not** simple harmonic motion.

---

![Electric field lines of a uniformly charged infinite sheet](content/jee/physics/capacitance/assets/charged-sheet-electric-field.webp)
*Figure: Uniform electric field lines emerging perpendicularly from both sides of a charged infinite sheet.*

## Quick Formula Summary

| Quantity / Configuration | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Finite line charge ($x$-component) | $E_x = \frac{k\lambda}{r}(\sin\theta_1 + \sin\theta_2)$ | Field perpendicular to wire ($\text{N/C}$) |
| Finite line charge ($y$-component) | $E_y = \frac{k\lambda}{r}(\cos\theta_2 - \cos\theta_1)$ | Field parallel to wire ($\text{N/C}$) |
| Infinite line charge | $E = \frac{2k\lambda}{r} = \frac{\lambda}{2\pi\varepsilon_0 r}$ | Radial field ($E \propto 1/r$) ($\text{N/C}$) |
| Semi-infinite wire | $E_x = E_y = \frac{k\lambda}{r}$ | Equal perpendicular and parallel components ($\text{N/C}$) |
| Charged ring (on axis) | $E = \frac{kQx}{(R^2 + x^2)^{3/2}}$ | Axial field at distance $x$; max at $x = \pm R/\sqrt{2}$ ($\text{N/C}$) |
| Charged ring ($x \ll R$) | $E = \frac{kQx}{R^3}$ | Linear restoring field near centre ($\text{N/C}$) |
| SHM of $-q$ on positive ring axis | $T = \sqrt{\frac{16\pi^3\varepsilon_0 m a^3}{Qq}}$ | Time period for $x \ll a$ ($\text{s}$) |
| Half-ring (on axis) | $E_x = 0$, $E_y = \frac{2kQR}{\pi(R^2+x^2)^{3/2}}$, $E_z = \frac{kQx}{(R^2+x^2)^{3/2}}$ | 3D components at $(0,0,x)$ ($\text{N/C}$) |
| Uniformly charged disc (on axis) | $E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{x}{\sqrt{R^2 + x^2}}\right)$ | Approaches $\frac{\sigma}{2\varepsilon_0}$ for $x \ll R$ ($\text{N/C}$) |
| Annular disc (inner $r$, outer $R$) | $E = \frac{\sigma x}{2\varepsilon_0}\left(\frac{1}{\sqrt{x^2+r^2}} - \frac{1}{\sqrt{x^2+R^2}}\right)$ | Axial field at distance $x$ ($\text{N/C}$) |
| Infinite non-conducting sheet | $E = \frac{\sigma}{2\varepsilon_0}$ | Uniform normal field ($\text{N/C}$) |
| Two-sided infinite sheet | $E = \frac{Q_1 + Q_2}{2A\varepsilon_0}$ | Depends only on total charge ($\text{N/C}$) |
| Thick infinite slab (thickness $t$) | $E = \frac{\rho x}{\varepsilon_0}$ ($x < \frac{t}{2}$), $E = \frac{\rho t}{2\varepsilon_0}$ ($x > \frac{t}{2}$) | Linear inside, constant outside ($\text{N/C}$) |
| Finite-width infinite strip (width $w$) | $E = \frac{\sigma}{2\pi\varepsilon_0}\ln\left(\frac{d+w}{d}\right)$ (in plane); $E = \frac{\sigma}{\pi\varepsilon_0}\tan^{-1}\left(\frac{w}{2d}\right)$ (axis) | Field at distance $d$ ($\text{N/C}$) |
| Block oscillating against $-\sigma$ sheet | $T = 2\sqrt{\frac{4md\varepsilon_0}{Q\sigma}}$ | Non-SHM periodic time ($\text{s}$) |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Physics (Right) |
| :--- | :--- |
| Using $E = \frac{\sigma}{\varepsilon_0}$ for a thin non-conducting infinite sheet | A thin non-conducting sheet has $E = \frac{\sigma}{2\varepsilon_0}$; only just outside a **conductor** is the field $\frac{\sigma}{\varepsilon_0}$. |
| Treating the oscillatory motion of a block bouncing elastically off a charged sheet as SHM | The force $QE$ is **constant**, not proportional to displacement $x$, so it is oscillatory but **not** SHM; use $d = \frac{1}{2}at^2$, not $T = 2\pi\sqrt{m/k}$. |
| Assuming $E_y = 0$ on the axis of a half-ring | Only a **full** ring cancels $E_y$ by symmetry; a half-ring has $E_y = \frac{2kQR}{\pi(R^2+x^2)^{3/2}}$ in addition to $E_z$. |
| Taking both angles $\theta_1$ and $\theta_2$ as positive when both ends of a finite wire lie on the same side of the perpendicular | If an end does not cross the perpendicular from $P$, its angle enters with a negative sign in $\sin\theta_1 + \sin\theta_2$ (for example, $\theta_2 = -37^\circ$). |

---

## Quick Check (Try It Yourself)

1. For a uniformly charged ring of radius $R$ and total charge $Q$, at what distance $x$ along its axis is the electric field magnitude maximum?

<details>
<summary>Show Answer & Explanation</summary>

The electric field on the axis of a ring is:

$$E = \frac{kQx}{(R^2 + x^2)^{3/2}}$$

Setting $\frac{dE}{dx} = 0$ yields $x = \pm \frac{R}{\sqrt{2}}$, where $E_{\text{max}} = \frac{2kQ}{3\sqrt{3}R^2}$.

</details>

2. An annular disc of surface charge density $\sigma$ has inner radius $r = 3\text{ cm}$ and outer radius $R = 4\text{ cm}$. What is the electric field on its axis at $x = 4\text{ cm}$?

<details>
<summary>Show Answer & Explanation</summary>

Using the annular disc formula:

$$E = \frac{\sigma x}{2\varepsilon_0}\left(\frac{1}{\sqrt{x^2 + r^2}} - \frac{1}{\sqrt{x^2 + R^2}}\right)$$

Substitute $x = 4\text{ cm}$, $r = 3\text{ cm}$, and $R = 4\text{ cm}$:
- $\sqrt{x^2 + r^2} = \sqrt{4^2 + 3^2} = 5\text{ cm}$
- $\sqrt{x^2 + R^2} = \sqrt{4^2 + 4^2} = 4\sqrt{2}\text{ cm}$

Therefore:

$$E = \frac{\sigma}{2\varepsilon_0}\left(\frac{4}{5} - \frac{1}{\sqrt{2}}\right)$$

</details>

3. An infinitely large non-conducting slab of thickness $t$ has uniform volume charge density $\rho$. What is the slope of the $E$ versus $x$ graph inside the slab ($x < t/2$)?

<details>
<summary>Show Answer & Explanation</summary>

Inside the slab ($x < t/2$), the electric field is:

$$E = \frac{\rho x}{\varepsilon_0}$$

Since $E$ is directly proportional to $x$, the graph is a straight line passing through the origin with slope $\tan\theta = \frac{\rho}{\varepsilon_0}$.

</details>

