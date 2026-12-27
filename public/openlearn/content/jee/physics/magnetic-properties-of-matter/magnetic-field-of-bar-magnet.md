## Introduction

If you have ever held two bar magnets near each other, you have felt an invisible push or pull that grows dramatically stronger as they get closer. Unlike a single electric charge, a bar magnet always comes with two opposite poles North and South locked together. Understanding how a bar magnet shapes the magnetic field around it, and how two magnets exert forces on each other, is the foundation for analyzing compasses, magnetic sensors, and dipole interactions in physics.

Think of a bar magnet like a tiny electric dipole: just as an electric dipole has $+q$ and $-q$ separated by a small distance, a bar magnet acts as a magnetic dipole with pole strengths $+m$ (North) and $-m$ (South) separated by a magnetic length $2a$ (also written as $2l$). Its magnetic dipole moment $\vec{M}$ is a vector pointing from South to North with magnitude $M = m(2a)$. Because magnetic field lines from a dipole weaken rapidly with distance, knowing the exact field at any point on the axis, on the perpendicular bisector, or at a general angle lets us predict both the field strength and the force on another magnet placed nearby.

**Prerequisites:** You should be familiar with vector addition, basic trigonometry, the binomial approximation $(1 + x)^n \approx 1 + nx$ for $|x| \ll 1$, and the concept of magnetic field $\vec{B}$ (measured in Tesla, $\text{T}$, or $\text{Wb/m}^2$) defined by the force $\vec{F} = m\vec{B}$ on a magnetic pole of strength $m$.

---

## Magnetic Field Due to a Single Pole and a Bar Magnet

Before analyzing a full bar magnet, it helps to look at the magnetic field of a single isolated pole (a theoretical building block, since isolated magnetic poles are never found alone in nature).

A single pole of strength $m$ produces a magnetic field at distance $r$ whose magnitude is:

$$
B = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^2}
$$

In vector form, if $\vec{r}$ is the position vector of the test point with respect to the pole, the field is:

$$
\vec{B} = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^3}\vec{r}
$$

Here, $m$ is taken with its sign ($+m$ for a North pole, so $\vec{B}$ points radially outward; $-m$ for a South pole, so $\vec{B}$ points radially inward), and $\frac{\mu_0}{4\pi} = 10^{-7}\text{ T m/A}$.

A real bar magnet always has both $+m$ and $-m$ separated by magnetic length $2a$ (or $2l$, where the magnetic length $\ell_m$ is slightly less than the geometric length $\ell_g$, with $\ell_m / \ell_g \approx 0.84$, though we often take $\ell_m = \ell_g$ in calculations unless stated otherwise). By superposing the fields of both poles, we can find the magnetic field at any point around the bar magnet.

---

## Axial (End-On) Position

Consider a bar magnet of magnetic length $2l$ (or $2a$) and dipole moment $M = m(2l)$, with its South pole ($-m$) and North pole ($+m$) lying along the horizontal axis. Let a point $P$ lie on the axis of the magnet at a distance $d$ from its center, on the side of the North pole.

![Diagram of a magnetic dipole showing axial and equatorial field positions](assets/magnetic-dipole-field-geometry.webp)
*Figure: Schematic of a magnetic dipole with North and South poles illustrating the geometry for determining the magnetic field along the axial and equatorial lines.*

- The North pole is closer to $P$, at a distance $(d - l)$, and produces a field $B_N$ pointing away from the magnet (in the direction of $\vec{M}$).
- The South pole is farther from $P$, at a distance $(d + l)$, and produces a weaker field $B_S$ pointing toward the magnet (opposite to $\vec{M}$).

### Step-by-Step Derivation of the Exact Axial Formula

Because $B_N$ and $B_S$ act along the same line in opposite directions, the net magnetic field at $P$ is:

$$
B_{\text{axial}} = B_N - B_S = \frac{\mu_0}{4\pi}\frac{m}{(d - l)^2} - \frac{\mu_0}{4\pi}\frac{m}{(d + l)^2}
$$

Combine the two fractions over a common denominator:

$$
B_{\text{axial}} = \frac{\mu_0 m}{4\pi}\left[\frac{(d + l)^2 - (d - l)^2}{(d^2 - l^2)^2}\right]
$$

Expand the numerator using $(d + l)^2 - (d - l)^2 = 4dl$:

$$
B_{\text{axial}} = \frac{\mu_0}{4\pi}\frac{4mld}{(d^2 - l^2)^2}
$$

Since the magnetic dipole moment is $M = m(2l)$, we have $4ml = 2M$, which gives the **exact axial formula**:

$$
B_{\text{axial}} = \left(\frac{\mu_0}{4\pi}\right)\frac{2Md}{(d^2 - l^2)^2}
$$

### Short Bar Magnet Approximation ($a \ll r$)

When the observation point is very far from the magnet compared to its half-length (replacing $d$ with $r$ and $l$ with $a$, where $a \ll r$), $a^2$ is negligible compared to $r^2$:

$$
(r^2 - a^2)^2 \approx r^4
$$

Substituting this into the exact formula yields the **short-dipole axial field**:

$$
B_{\text{axial}} = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3} \quad (\text{for } a \ll r)
$$

Notice the direction: $\vec{B}_{\text{axial}}$ points in the **same direction** as the magnetic dipole moment $\vec{M}$ (from South to North along the axis).

---

## Equatorial (Broadside-On) Position

Now suppose the point $P$ lies on the perpendicular bisector (equatorial line) of the short bar magnet at a distance $r$ from its center ($a \ll r$).

Here, $P$ is equidistant from both the North pole and the South pole, at distance $\sqrt{r^2 + a^2}$ from each.

- The North pole pushes the field radially away from $+m$, while the South pole pulls the field radially toward $-m$.
- By symmetry, the components of these two fields perpendicular to the magnet's axis are equal and opposite, so they cancel out.
- The components parallel to the magnet's axis both point in the direction **opposite** to $\vec{M}$ (from North to South) and add together.

For a short bar magnet ($a \ll r$), this gives the **equatorial (broadside-on) magnetic field**:

$$
B_{\text{eq}} = -\left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3} \quad (\text{for } a \ll r)
$$

The minus sign indicates that $\vec{B}_{\text{eq}}$ is directed **antiparallel** to the magnetic dipole moment $\vec{M}$. Comparing magnitudes at the same distance $r \gg a$, the axial field is **twice** as strong as the equatorial field:

$$
|B_{\text{axial}}| = 2|B_{\text{eq}}|
$$

---

## Magnetic Field at a General Point $(r, \theta)$

What if the point $P$ is neither on the axis nor on the equatorial line, but at a general position $(r, \theta)$ where $r$ is the distance from the center of a short bar magnet ($a \ll r$) and $\theta$ is the angle between the position vector $\vec{r}$ and the dipole moment $\vec{M}$?

**Intuition:** Because $\vec{M}$ is a vector, we can resolve $\vec{M}$ into two perpendicular components relative to the line joining the magnet's center to $P$:

1. A **radial component** of the dipole moment, $M \cos\theta$, directed along $\vec{r}$. For this component, point $P$ lies in the **axial (end-on)** position.
2. A **transverse component** of the dipole moment, $M \sin\theta$, directed perpendicular to $\vec{r}$. For this component, point $P$ lies in the **equatorial (broadside-on)** position.

### Radial and Transverse Field Components

Applying the axial formula to $M\cos\theta$ gives the **radial component** $B_r$ along $\vec{r}$:

$$
B_r = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M\cos\theta}{r^3}
$$

Applying the equatorial formula to $M\sin\theta$ gives the **transverse component** $B_n$ perpendicular to $\vec{r}$ (in the direction of increasing $\theta$):

$$
B_n = \left(\frac{\mu_0}{4\pi}\right)\frac{M\sin\theta}{r^3}
$$

### Resultant Field Magnitude and Direction

Since $B_r$ and $B_n$ are mutually perpendicular, the magnitude of the resultant magnetic field $B_{\text{res}}$ is found using the Pythagorean theorem:

$$
B_{\text{res}} = \sqrt{B_r^2 + B_n^2} = \left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3}\sqrt{(2\cos\theta)^2 + (\sin\theta)^2}
$$

Using $\sin^2\theta = 1 - \cos^2\theta$, we simplify inside the square root:

$$
4\cos^2\theta + \sin^2\theta = 4\cos^2\theta + 1 - \cos^2\theta = 1 + 3\cos^2\theta
$$

Thus, the resultant magnetic field at a general point $(r, \theta)$ is:

$$
B_{\text{res}} = \frac{\mu_0 M}{4\pi r^3}\sqrt{1 + 3\cos^2\theta}
$$

If the resultant field $\vec{B}_{\text{res}}$ makes an angle $\phi$ with the radial line ($\vec{B}_r$), its direction is given by:

$$
\tan\phi = \frac{B_n}{B_r} = \frac{\left(\frac{\mu_0}{4\pi}\right)\frac{M\sin\theta}{r^3}}{2\left(\frac{\mu_0}{4\pi}\right)\frac{M\cos\theta}{r^3}} = \frac{\tan\theta}{2}
$$

Notice how this general formula unifies both special cases:

| Position | Angle $\theta$ | $B_{\text{res}}$ | Angle $\phi$ with $\vec{r}$ |
| :--- | :--- | :--- | :--- |
| Axial (end-on) | $0^\circ$ | $2\left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3}$ | $0^\circ$ (along $\vec{M}$) |
| Equatorial (broadside-on) | $90^\circ$ | $\left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3}$ | $90^\circ$ (antiparallel to $\vec{M}$) |

---

## Magnetic Lines of Force of a Bar Magnet

Magnetic field lines give us a visual map of $\vec{B}$ around a bar magnet:

![Magnetic B-field lines inside and outside a cylindrical bar magnet forming closed loops](assets/bar-magnet-field-lines.webp)
*Figure: Magnetic field lines of a cylindrical bar magnet emerging from the North pole, curving into the South pole outside, and continuing back from South to North inside to form closed continuous loops.*

- **Outside the magnet:** Magnetic lines of force emerge from the **North (N) pole** and curve around to enter the **South (S) pole**.
- **Inside the magnet:** Unlike electric field lines (which start on $+q$ and end on $-q$), magnetic field lines do not stop at the poles. Inside the bar magnet, they continue from the **South (S) pole back to the North (N) pole**.
- **Closed continuous loops:** Because North and South poles always exist together, every magnetic line of force forms a closed, continuous loop.
- **Along the axis:** On the axis outside the magnet, the field line points straight outward from the North pole and straight inward into the South pole.

---

## Force Between Two Short Collinear Bar Magnets

Suppose two short bar magnets with magnetic dipole moments $M_1$ and $M_2$ are placed collinearly along the same axis, separated by a center-to-center distance $r$ ($a \ll r$). Let magnet $M_1$ be oriented with its South pole on the left and North pole on the right, and magnet $M_2$ be oriented with its North pole ($+m$) on the left and South pole ($-m$) on the right.

![Diagram showing attractive and repulsive force vectors between the N and S poles of two bar magnets](assets/bar-magnets-pole-forces.webp)
*Figure: Force vectors acting between the North (N) and South (S) poles of two bar magnets, illustrating how individual pole-to-pole attractions and repulsions combine into a net force.*

**Intuition:** Magnet $M_1$ creates an axial magnetic field that decreases with distance ($B \propto 1/r^3$). Because the two poles of $M_2$ sit at slightly different distances from $M_1$, they experience slightly different field strengths! The closer pole ($+m$) feels a stronger push than the farther pole ($-m$) feels a pull, leaving a net force.

We can derive this net force in two independent ways.

### Method 1: Pole Forces with Binomial Expansion

Let the magnetic length of $M_2$ be $2a$ and its pole strengths be $+m$ (at distance $r - a$ from the center of $M_1$) and $-m$ (at distance $r + a$ from the center of $M_1$).

The axial magnetic field due to $M_1$ at $+m$ and $-m$ produces forces $F_1$ (to the right) and $F_2$ (to the left):

$$
F_1 = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M_1}{(r - a)^3} m \quad \text{and} \quad F_2 = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M_1}{(r + a)^3} m
$$

The resultant force $F_{\text{res}} = F_1 - F_2$ is:

$$
F_{\text{res}} = 2\left(\frac{\mu_0}{4\pi}\right)M_1 m\left[\frac{1}{(r - a)^3} - \frac{1}{(r + a)^3}\right]
$$

Factor out $r^3$ from the denominators:

$$
F_{\text{res}} = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 m}{r^3}\left[\left(1 - \frac{a}{r}\right)^{-3} - \left(1 + \frac{a}{r}\right)^{-3}\right]
$$

Since $a \ll r$, apply the binomial expansion $(1 \mp x)^n \approx 1 \mp nx$ (with $n = -3$ and $x = a/r$), neglecting higher-power terms:

$$
\left(1 - \frac{a}{r}\right)^{-3} \approx 1 + \frac{3a}{r}, \qquad \left(1 + \frac{a}{r}\right)^{-3} \approx 1 - \frac{3a}{r}
$$

Substitute these approximations back into $F_{\text{res}}$:

$$
F_{\text{res}} = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 m}{r^3}\left[\left(1 + \frac{3a}{r}\right) - \left(1 - \frac{3a}{r}\right)\right] = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 m}{r^3}\left(\frac{6a}{r}\right)
$$

Recognize that $2am = M_2$ (the dipole moment of the second magnet), so $6am = 3M_2$:

$$
F_{\text{res}} = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 (3M_2)}{r^4} = 6\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 M_2}{r^4}
$$

With the North poles facing each other as described, $F_{\text{res}}$ is directed to the right (repulsive).

### Method 2: Alternative Calculus Method ($F = -M_2 \frac{dB}{dr}$)

Because $M_2$ is a short dipole aligned along the axis in a non-uniform field $B(r)$ produced by $M_1$, we can differentiate the axial field directly:

$$
B = \frac{\mu_0}{4\pi}\frac{2M_1}{r^3} \implies \frac{dB}{dr} = -\frac{\mu_0}{4\pi}\frac{6M_1}{r^4}
$$

Using the dipole force relation $F = -M_2 \frac{dB}{dr}$:

$$
F = -M_2 \left(-\frac{\mu_0}{4\pi}\frac{6M_1}{r^4}\right) = 6\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 M_2}{r^4}
$$

Both methods give the exact same inverse-fourth-power law: the force between two short collinear dipoles scales as $1/r^4$.

---

## Progressive Worked Examples

### Example 1: Force Between Two Short Collinear Magnets

**Problem:** Two short bar magnets of magnetic dipole moments $M_1 = 2.0\text{ A m}^2$ and $M_2 = 1.5\text{ A m}^2$ are placed collinearly on a smooth horizontal table with their North poles facing each other and their centers separated by $r = 0.2\text{ m}$. Find the magnitude and nature of the magnetic force on $M_2$ due to $M_1$.

**Idea / Strategy:** Since both magnets are short ($a \ll r$) and collinear, apply the dipole-dipole interaction formula $F_{\text{res}} = 6\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 M_2}{r^4}$ directly. Because like poles (North-North) face each other, the force is repulsive.

**Step 1:** List the given values in SI units:
- $M_1 = 2.0\text{ A m}^2$
- $M_2 = 1.5\text{ A m}^2$
- $r = 0.2\text{ m}$
- $\frac{\mu_0}{4\pi} = 10^{-7}\text{ T m/A}$

**Step 2:** Substitute into the collinear dipole force formula:

$$
F_{\text{res}} = 6\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 M_2}{r^4} = 6 \times 10^{-7} \times \frac{2.0 \times 1.5}{(0.2)^4}
$$

**Step 3:** Compute the denominator and simplify:

$$
(0.2)^4 = 0.0016 = 1.6 \times 10^{-3}\text{ m}^4
$$

$$
F_{\text{res}} = \frac{6 \times 10^{-7} \times 3.0}{1.6 \times 10^{-3}} = \frac{18 \times 10^{-7}}{1.6 \times 10^{-3}} = 1.125 \times 10^{-3}\text{ N}
$$

**Answer:** The magnetic force on $M_2$ due to $M_1$ is $1.125 \times 10^{-3}\text{ N}$ (repulsive, pushing $M_2$ away from $M_1$).

---

### Example 2: Exact Axial Magnetic Field of a Finite Bar Magnet

**Problem:** A magnet is $10\text{ cm}$ long and its pole strength is $120\text{ CGS units}$ ($1\text{ CGS unit of pole strength} = 0.1\text{ A m}$). Find the magnitude of the magnetic field $B$ at a point on its axis at a distance $20\text{ cm}$ from its center.

**Idea / Strategy:** Here the half-length $l = 5\text{ cm}$ is a noticeable fraction of the axial distance $d = 20\text{ cm}$ ($l/d = 0.25$), so we should use the **exact axial formula** $B = \frac{\mu_0}{4\pi}\frac{2Md}{(d^2 - l^2)^2} = \frac{\mu_0}{4\pi}\frac{4mld}{(d^2 - l^2)^2}$ rather than the short-dipole approximation.

**Step 1:** Convert all quantities to SI units:
- Pole strength: $m = 120 \times 0.1\text{ A m} = 12\text{ A m}$
- Magnetic length: $2l = 10\text{ cm} \implies l = 5\text{ cm} = 0.05\text{ m}$
- Axial distance from center: $d = 20\text{ cm} = 0.2\text{ m}$

**Step 2:** Substitute into the exact end-on (axial) formula:

$$
B = \frac{\mu_0}{4\pi}\frac{4mld}{(d^2 - l^2)^2}
$$

$$
B = \left(10^{-7}\text{ T m/A}\right)\frac{4 \times (12\text{ A m}) \times (0.05\text{ m}) \times (0.2\text{ m})}{\left[(0.2\text{ m})^2 - (0.05\text{ m})^2\right]^2}
$$

**Step 3:** Evaluate numerator and denominator:
- Numerator: $4 \times 12 \times 0.05 \times 0.2 = 0.48$
- Denominator: $(0.04 - 0.0025)^2 = (0.0375)^2 = 1.40625 \times 10^{-3}$

$$
B = 10^{-7} \times \frac{0.48}{1.40625 \times 10^{-3}} \approx 3.41 \times 10^{-5}\text{ T} \approx 3.4 \times 10^{-5}\text{ T}
$$

**Answer:** The magnitude of the magnetic field on the axis is $3.4 \times 10^{-5}\text{ T}$.

---

### Example 3: Magnetic Field at a General Point $(r, \theta)$

**Problem:** Find the magnetic field due to a dipole of magnetic moment $1.2\text{ A m}^2$ at a point $1\text{ m}$ away from it in a direction making an angle of $60^\circ$ with the dipole axis.

**Idea / Strategy:** Because the point is at a general angle $\theta = 60^\circ$ from the dipole axis, use the general-point resultant magnitude formula $B_{\text{res}} = \frac{\mu_0 M}{4\pi r^3}\sqrt{1 + 3\cos^2\theta}$ and direction formula $\tan\alpha = \frac{\tan\theta}{2}$.

**Step 1:** List the given values:
- $M = 1.2\text{ A m}^2$
- $r = 1\text{ m}$
- $\theta = 60^\circ$

**Step 2:** Calculate the magnitude of the magnetic field:

$$
B = \frac{\mu_0 M}{4\pi r^3}\sqrt{1 + 3\cos^2\theta}
$$

$$
B = \left(10^{-7}\text{ T m/A}\right)\frac{1.2\text{ A m}^2}{(1\text{ m})^3}\sqrt{1 + 3\cos^2 60^\circ}
$$

Since $\cos 60^\circ = \frac{1}{2}$, we have $\cos^2 60^\circ = \frac{1}{4}$:

$$
B = 1.2 \times 10^{-7}\sqrt{1 + \frac{3}{4}} = 1.2 \times 10^{-7}\frac{\sqrt{7}}{2} \approx 1.6 \times 10^{-7}\text{ T}
$$

**Step 3:** Find the direction of the field (angle $\alpha$ with the radial line):

$$
\tan\alpha = \frac{\tan\theta}{2} = \frac{\tan 60^\circ}{2} = \frac{\sqrt{3}}{2}
$$

**Answer:** The magnetic field has magnitude $1.6 \times 10^{-7}\text{ T}$ and makes an angle $\alpha = \tan^{-1}\left(\frac{\sqrt{3}}{2}\right)$ with the radial line.

---

### Example 4: Resultant Field Between Two Perpendicular Dipoles

**Problem:** Two identical magnetic dipoles $a$ and $b$ of magnetic moments $M$ each are placed at a separation $d$, with their axes perpendicular to each other (dipole $a$ points along the line joining their centers, and dipole $b$ points perpendicular to that line). Find the magnetic field at the point $P$ midway between the dipoles.

**Idea / Strategy:** Apply the principle of superposition at the midpoint $P$ (distance $d/2$ from each dipole). Recognize that $P$ lies in the **end-on (axial)** position for dipole $a$ and in the **broadside-on (equatorial)** position for dipole $b$, making $\vec{B}_a$ and $\vec{B}_b$ perpendicular to each other.

**Step 1:** Find the field $\vec{B}_a$ at $P$ due to dipole $a$ (end-on position at distance $r = d/2$):

$$
B_a = \frac{\mu_0}{4\pi}\frac{2M}{(d/2)^3}
$$

This field points along the axis of dipole $a$.

**Step 2:** Find the field $\vec{B}_b$ at $P$ due to dipole $b$ (broadside-on position at distance $r = d/2$):

$$
B_b = \frac{\mu_0}{4\pi}\frac{M}{(d/2)^3}
$$

This field points parallel to the axis of dipole $b$ (opposite to $\vec{M}_b$).

**Step 3:** Combine $\vec{B}_a$ and $\vec{B}_b$ as perpendicular vectors:

$$
B = \sqrt{B_a^2 + B_b^2} = \frac{\mu_0 M}{4\pi (d/2)^3}\sqrt{2^2 + 1^2} = \frac{\mu_0 M}{4\pi (d^3/8)}\sqrt{5}
$$

Simplify the fraction:

$$
B = \frac{8\sqrt{5}\mu_0 M}{4\pi d^3} = \frac{2\sqrt{5}\mu_0 M}{\pi d^3}
$$

**Step 4:** Find the angle $\alpha$ that the resultant field makes with $\vec{B}_a$:

$$
\tan\alpha = \frac{B_b}{B_a} = \frac{1}{2}
$$

**Answer:** The resultant magnetic field at $P$ is $\frac{2\sqrt{5}\mu_0 M}{\pi d^3}$, directed at an angle $\alpha = \tan^{-1}(1/2)$ with $\vec{B}_a$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Magnetic dipole moment | $M = m(2a)$ | $m$: pole strength ($\text{A m}$), $2a$: magnetic length ($\text{m}$); $M$ in $\text{A m}^2$ (from S to N) |
| Field of a single pole | $B = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^2}$ | Magnitude at distance $r$; $B$ in Tesla ($\text{T}$) |
| Exact axial field | $B_{\text{axial}} = \left(\frac{\mu_0}{4\pi}\right)\frac{2Md}{(d^2 - l^2)^2}$ | On axis at distance $d$ from center; half-length $l$ |
| Short-dipole axial field | $B_{\text{axial}} = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3}$ | For $a \ll r$; directed along $\vec{M}$ |
| Short-dipole equatorial field | $B_{\text{eq}} = -\left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3}$ | For $a \ll r$; directed opposite to $\vec{M}$ |
| General point radial component | $B_r = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M\cos\theta}{r^3}$ | Component along $\vec{r}$ at $(r, \theta)$ |
| General point transverse component | $B_n = \left(\frac{\mu_0}{4\pi}\right)\frac{M\sin\theta}{r^3}$ | Component perpendicular to $\vec{r}$ at $(r, \theta)$ |
| General point resultant field | $B_{\text{res}} = \frac{\mu_0 M}{4\pi r^3}\sqrt{1 + 3\cos^2\theta}$ | Magnitude at $(r, \theta)$; direction $\tan\phi = \frac{B_n}{B_r} = \frac{\tan\theta}{2}$ |
| Force between collinear dipoles | $F_{\text{res}} = 6\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 M_2}{r^4}$ | Force between short collinear magnets separated by $r$ ($\text{N}$) |

---

## Common Mistakes and JEE Traps

1. **Using the short-dipole formula when $l$ is not negligible:**
   - **Wrong:** Using $B = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M}{d^3}$ when a $10\text{ cm}$ magnet is measured at $d = 20\text{ cm}$.
   - **Right:** Check the ratio $l/d$. Here $l/d = 5/20 = 0.25$, which is not negligible, so use the exact axial formula $B = \frac{\mu_0}{4\pi}\frac{2Md}{(d^2 - l^2)^2}$.

2. **Confusing the direction of the equatorial field with the axial field:**
   - **Wrong:** Assuming $\vec{B}$ points in the same direction as $\vec{M}$ on both the axis and the equator.
   - **Right:** On the axis, $\vec{B}_{\text{axial}}$ is parallel to $\vec{M}$ (from S to N); on the equatorial line, $\vec{B}_{\text{eq}}$ is antiparallel to $\vec{M}$ (from N to S).

3. **Confusing $\theta$ and $\phi$ in the general-point formula:**
   - **Wrong:** Treating $\phi$ in $\tan\phi = \frac{\tan\theta}{2}$ as the angle between $\vec{B}_{\text{res}}$ and the dipole axis $\vec{M}$.
   - **Right:** $\theta$ is the angle between $\vec{r}$ and $\vec{M}$, while $\phi$ is the angle between $\vec{B}_{\text{res}}$ and the **radial line** $\vec{r}$ (so the angle with $\vec{M}$ is $\theta + \phi$).

4. **Using $1/r^3$ instead of $1/r^4$ for dipole-dipole force:**
   - **Wrong:** Assuming the force between two bar magnets scales as $1/r^2$ (like single poles) or $1/r^3$ (like the field of one dipole).
   - **Right:** Because the force depends on the field gradient $\frac{dB}{dr}$, the force between two short collinear dipoles scales as $1/r^4$: $F = 6\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 M_2}{r^4}$.

---

## Quick Check (Try It Yourself)

1. A short bar magnet produces a magnetic field of $4.0 \times 10^{-5}\text{ T}$ at a point on its axis at distance $r$. What is the magnitude of the magnetic field at a point on its equatorial line at the same distance $r$?

<details>
<summary>Show Answer & Explanation</summary>

For a short bar magnet ($a \ll r$) at the same distance $r$:

$$|B_{\text{axial}}| = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3}, \qquad |B_{\text{eq}}| = \left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3}$$

Therefore, $|B_{\text{eq}}| = \frac{1}{2}|B_{\text{axial}}| = \frac{4.0 \times 10^{-5}\text{ T}}{2} = 2.0 \times 10^{-5}\text{ T}$.

</details>

2. At what angle $\theta$ from the dipole axis of a short bar magnet is the radial component $B_r$ equal in magnitude to the transverse component $B_n$?

<details>
<summary>Show Answer & Explanation</summary>

We want $B_r = B_n$, which means $\tan\phi = \frac{B_n}{B_r} = 1$. Using $\tan\phi = \frac{\tan\theta}{2}$:

$$\frac{\tan\theta}{2} = 1 \implies \tan\theta = 2 \implies \theta = \tan^{-1}(2) \approx 63.4^\circ$$

</details>

3. Two short collinear bar magnets separated by distance $r$ exert a magnetic force $F$ on each other. If the distance between their centers is doubled to $2r$, what is the new force between them?

<details>
<summary>Show Answer & Explanation</summary>

The force between two short collinear dipoles is:

$$F = 6\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 M_2}{r^4} \propto \frac{1}{r^4}$$

When $r$ is doubled to $2r$, the new force becomes:

$$F' = \frac{F}{2^4} = \frac{F}{16}$$

</details>

