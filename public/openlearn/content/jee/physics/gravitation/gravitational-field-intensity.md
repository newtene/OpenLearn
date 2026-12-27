## Introduction

Why does an apple fall toward the Earth even though nothing is physically touching it, and how does the Earth keep the Moon in orbit across hundreds of thousands of kilometres of empty space? To explain action at a distance, physicists introduce the concept of a **gravitational field** an invisible region of influence surrounding any mass.

Think of a heavy bowling ball placed on a stretched trampoline: even before you roll a marble onto the mat, the bowling ball has already curved the surface around it. Any marble placed nearby immediately feels a pull toward the bowling ball because of the local slope of the mat. In the same way, every mass modifies the space around it, and **gravitational field intensity** measures the strength and direction of that pull at any given location.

Before diving in, make sure you are comfortable with:
- Newton's law of universal gravitation ($F = \frac{Gm_1 m_2}{r^2}$)
- Basic vector addition and resolving vectors into components ($\cos\theta$, $\sin\theta$)
- Elementary definite integration (especially $u$-substitution)

---

## What Is Gravitational Field Intensity?

The space surrounding a body within which its gravitational force of attraction is experienced by other bodies is called its **gravitational field**. This concept is directly analogous to the electric field in electrostatics, where charge $q$ is replaced by mass $m$ and the electrostatic constant $K$ is replaced by the universal gravitational constant $G$.

The **gravitational field intensity** $\vec{E}$ at a point is defined as the gravitational force experienced by a unit test mass placed at that point:

$$
\vec{E} = \frac{\vec{F}}{m}
$$

In magnitude, $E = \frac{F}{m}$. Because gravitational force is always attractive, the gravitational field intensity always points toward the source mass creating the field.

### Units and Dimensional Formula

From the defining relation $E = \frac{F}{m}$:
- **SI Unit:** $\text{N kg}^{-1}$ (or $\text{N/kg}$), which is dimensionally equivalent to $\text{m s}^{-2}$.
- **Dimensional Formula:**

$$
[E] = \frac{[F]}{[m]} = \frac{[M L T^{-2}]}{[M]} = [M^0 L T^{-2}]
$$

### Intensity Due to a Point Mass

Consider a point mass $M$ placed at the origin, and a small test mass $m_0$ placed at a point $P$ at distance $r$ from $M$. By Newton's law of gravitation, the magnitude of the gravitational force on $m_0$ is:

![Radial inward gravitational field lines pointing toward a spherical mass](assets/point-mass-field-lines.webp)
*Figure: Gravitational field lines around a spherical or point mass point radially inward toward the centre and become denser closer to the mass.*

$$
F = \frac{G M m_0}{r^2}
$$

Dividing by the test mass $m_0$ gives the magnitude of the gravitational field intensity at $P$:

$$
E = \frac{F}{m_0} = \frac{G M}{r^2}
$$

Since the force on $m_0$ is always directed toward the source mass $M$ (opposite to the outward radial unit vector $\hat{r}$), the vector form is:

$$
\vec{E} = -\frac{G M}{r^2}\hat{r}
$$

---

## Gravitational Field of Continuous Mass Distributions

In real problems, mass is often spread out over rings, discs, or spheres rather than concentrated at a single point. To find the net gravitational field, we break the continuous body into tiny elements of mass $dm$, treat each element as a point mass, and integrate its contribution over the entire body.

### Uniform Circular Ring (On Its Axis)

Imagine a thin, uniform circular ring of mass $M$ and radius $R$. We want to find the gravitational field intensity at a point $P$ on its axis at a distance $x$ from the centre $O$.

By symmetry, for every small mass element $dm$ on the ring, there is an identical element diametrically opposite to it. When we resolve their gravitational field vectors $d\vec{E}$ along and perpendicular to the axis, the perpendicular components cancel out in pairs, while the axial components add up.

1. Consider a small element of mass $dm$ at point $A$ on the ring. Its distance from point $P$ is $r = \sqrt{R^2 + x^2}$.
2. The magnitude of the field at $P$ due to $dm$ is:

$$
dE = \frac{G\,dm}{r^2} = \frac{G\,dm}{R^2 + x^2}
$$

3. If $\theta$ is the angle between $PA$ and the axis $PO$, then $\cos\theta = \frac{x}{r} = \frac{x}{\sqrt{R^2 + x^2}}$. The component along the axis $PO$ (toward the centre of the ring) is:

$$
dE_{\text{axis}} = dE\cos\theta = \frac{G\,dm}{r^2}\cos\theta
$$

4. Since $r$ and $\theta$ are the same for every element $dm$ on the ring, we can pull $\frac{G\cos\theta}{r^2}$ outside the integral:

$$
E = \int \frac{G\,dm}{r^2}\cos\theta = \frac{G\cos\theta}{r^2}\int dm = \frac{G M \cos\theta}{r^2}
$$

5. Substituting $r = \sqrt{R^2 + x^2}$ and $\cos\theta = \frac{x}{\sqrt{R^2 + x^2}}$ gives:

$$
E = \frac{G M x}{(R^2 + x^2)^{3/2}} \quad (\text{towards the centre of the ring})
$$

Notice two useful checks: at the centre ($x = 0$), $E = 0$ because all pulls cancel symmetrically; far away ($x \gg R$), $E \approx \frac{GM}{x^2}$, so the ring behaves like a point mass.

### Uniform Circular Disc (On Its Axis)

A uniform disc of mass $M$ and radius $R$ can be built by stacking thin concentric rings from radius $r = 0$ to $r = R$. Since we already know the axial field of a single ring, we can integrate the contributions of all these elemental rings.

1. Consider an elemental ring of radius $r$ and thickness $dr$ concentric with the disc.
2. The surface mass density of the disc is $\sigma = \frac{M}{\pi R^2}$, and the area of the elemental ring is $2\pi r\,dr$. Therefore, the mass of the elemental ring is:

$$
dM = \frac{M}{\pi R^2}(2\pi r\,dr) = \frac{2M}{R^2}r\,dr
$$

3. Using the ring formula, the gravitational field at point $P$ (at distance $x$ on the axis) due to this elemental ring is:

$$
dE = \frac{G(dM)x}{(x^2 + r^2)^{3/2}} = \frac{2GMx}{R^2} \frac{r\,dr}{(x^2 + r^2)^{3/2}}
$$

4. Integrating from $r = 0$ to $r = R$:

$$
E = \int_0^R \frac{2GMx}{R^2} \frac{r\,dr}{(x^2 + r^2)^{3/2}}
$$

5. Let $t = x^2 + r^2$, so $dt = 2r\,dr$ (or $r\,dr = \frac{dt}{2}$). When $r = 0$, $t = x^2$; when $r = R$, $t = x^2 + R^2$:

$$
E = \frac{GMx}{R^2} \int_{x^2}^{x^2+R^2} t^{-3/2}\,dt = \frac{GMx}{R^2} \left[ -\frac{2}{\sqrt{t}} \right]_{x^2}^{x^2+R^2} = \frac{2GMx}{R^2} \left[ \frac{1}{x} - \frac{1}{\sqrt{x^2 + R^2}} \right]
$$

6. Distributing $x$ inside the brackets gives the standard formula:

$$
E = \frac{2GM}{R^2} \left[ 1 - \frac{x}{\sqrt{x^2 + R^2}} \right] \quad (\text{towards the centre of the disc})
$$

### Uniform Spherical Shell

A thin, uniform spherical shell of mass $M$ and radius $R$ has a remarkable property: outside the shell, it pulls just like a point mass at its centre, whereas inside the shell, the gravitational field is zero everywhere! Let us derive this by slicing the shell into elemental rings.

![Diagram showing zero gravitational field inside a hollow spherical shell and inward gravity outside](assets/spherical-shell-gravity.webp)
*Figure: Inside a uniform spherical shell the gravitational field is zero, while outside it behaves like a point mass at the centre.*

1. Consider a point $P$ at a distance $r$ from the centre $O$ of the shell. Slice the shell into thin circular rings perpendicular to the line $OP$, where a ring at polar angle $\theta$ has angular width $d\theta$.
2. The radius of this elemental ring is $R\sin\theta$, its width along the shell surface is $R\,d\theta$, and its area is $(2\pi R\sin\theta)(R\,d\theta)$. Thus, its mass is:

$$
dM = \frac{M}{4\pi R^2} \times 2\pi R\sin\theta \times R\,d\theta = \frac{M}{2}\sin\theta\,d\theta
$$

3. Let $\ell$ be the slant distance from any point on this ring to $P$, and let $\alpha$ be the angle between this slant line and $OP$. By symmetry, only the axial component $dE\cos\alpha$ survives:

$$
dE = \frac{G\,dM}{\ell^2}\cos\alpha = \frac{GM\sin\theta\cos\alpha\,d\theta}{2\ell^2}
$$

4. To express everything in terms of a single variable $\ell$, apply the law of cosines to the triangle formed by the centre $O$, a point on the ring, and $P$:

$$
\ell^2 = R^2 + r^2 - 2rR\cos\theta
$$

$$
R^2 = \ell^2 + r^2 - 2\ell r\cos\alpha \implies \cos\alpha = \frac{\ell^2 + r^2 - R^2}{2\ell r}
$$

5. Differentiating $\ell^2 = R^2 + r^2 - 2rR\cos\theta$ (with $R$ and $r$ constant) gives:

$$
2\ell\,d\ell = 2rR\sin\theta\,d\theta \implies \sin\theta\,d\theta = \frac{\ell\,d\ell}{rR}
$$

6. Substituting $\sin\theta\,d\theta$ and $\cos\alpha$ into $dE$:

$$
dE = \frac{GM}{2\ell^2} \left( \frac{\ell\,d\ell}{rR} \right) \left( \frac{\ell^2 + r^2 - R^2}{2\ell r} \right) = \frac{GM}{4Rr^2} \left( 1 + \frac{r^2 - R^2}{\ell^2} \right) d\ell
$$

Now we evaluate the integral for the two regions:

**Case 1: Point outside or on the shell ($r \ge R$)**

Here $\theta$ goes from $0$ to $\pi$, so $\ell$ varies from $r - R$ to $r + R$:

$$
E = \frac{GM}{4Rr^2} \left[ \int_{r-R}^{r+R} d\ell + (r^2 - R^2)\int_{r-R}^{r+R} \frac{d\ell}{\ell^2} \right]
$$

$$
E = \frac{GM}{4Rr^2} \left[ 2R + (r^2 - R^2)\left( \frac{1}{r-R} - \frac{1}{r+R} \right) \right] = \frac{GM}{4Rr^2} [2R + 2R] = \frac{GM}{r^2}
$$

**Case 2: Point inside the shell ($r < R$)**

Here $\ell$ varies from $R - r$ to $R + r$:

$$
E = \frac{GM}{4Rr^2} \left[ \int_{R-r}^{R+r} d\ell + (r^2 - R^2)\int_{R-r}^{R+r} \frac{d\ell}{\ell^2} \right]
$$

$$
E = \frac{GM}{4Rr^2} \left[ 2r + (r^2 - R^2)\left( \frac{1}{R-r} - \frac{1}{R+r} \right) \right] = \frac{GM}{4Rr^2} [2r - 2r] = 0
$$

So for a uniform spherical shell:
- For $r \ge R$: $E = \frac{GM}{r^2}$ (directed toward the centre)
- For $r < R$: $E = 0$

### Uniform Solid Sphere

Think of a uniform solid sphere of mass $M$, radius $R$, and uniform density $\rho = \frac{M}{\frac{4}{3}\pi R^3}$ as an onion made of infinitely many concentric thin spherical shells.

![Graph of gravitational field strength versus distance from the centre of a uniform solid sphere](assets/grav-field-solid-sphere.webp)
*Figure: Gravitational field strength increases linearly from zero at the centre to a maximum at the surface, then falls off as an inverse-square curve outside.*

- **Outside the sphere ($r > R$):** Every shell lies inside radius $r$, so each shell acts as if its mass were at the centre. Summing them all gives:

$$
g = \frac{GM}{r^2} \quad (r > R)
$$

- **Inside the sphere ($r < R$):** Any shell at radius greater than $r$ encloses the point $P$, so by the shell theorem, those outer shells contribute **zero** field at $P$. Only the inner solid sphere of radius $r$ contributes! Its enclosed mass is:

$$
M_{\text{in}} = \rho \left(\frac{4}{3}\pi r^3\right) = \frac{M}{\frac{4}{3}\pi R^3}\left(\frac{4}{3}\pi r^3\right) = M\frac{r^3}{R^3}
$$

Treating this enclosed mass as concentrated at the centre gives:

$$
g = \frac{G M_{\text{in}}}{r^2} = \frac{G M r}{R^3} = \frac{4}{3}\pi G \rho r \quad (r < R)
$$

Notice how $g$ varies with distance $r$ from the centre:
- Inside ($r < R$): $g \propto r$ (increases linearly from $0$ at the centre to $\frac{GM}{R^2}$ at the surface).
- Outside ($r > R$): $g \propto \frac{1}{r^2}$ (decreases with the inverse square of distance).

---

## Worked Examples

### Example 1: Null Gravitational Field Point Between Earth and Moon

Find the distance of a point from the Earth's centre where the resultant gravitational field due to the Earth and the Moon is zero. Given: mass of Earth $M_e = 6.0 \times 10^{24}\text{ kg}$, mass of Moon $M_m = 7.4 \times 10^{22}\text{ kg}$, and distance between Earth and Moon $d = 4.0 \times 10^5\text{ km}$.

![Gravitational field lines of the Earth-Moon system showing the null point between them](assets/earth-moon-field.webp)
*Figure: Gravitational field lines of the Earth and Moon, illustrating the null point along the line joining their centres where their pulls cancel.*

**Idea / Strategy:** Because gravity is always attractive, the two field vectors point in opposite directions only along the line segment *between* the two bodies. Set the magnitudes of the two fields equal to find the null point.

**Solution:**

Let the null point be at a distance $x$ from the Earth's centre. Then its distance from the Moon's centre is $(4.0 \times 10^5\text{ km} - x)$.

The magnitude of the gravitational field due to the Earth is:

$$
E_1 = \frac{G M_e}{x^2} = \frac{G \times 6.0 \times 10^{24}\text{ kg}}{x^2}
$$

The magnitude of the gravitational field due to the Moon is:

$$
E_2 = \frac{G M_m}{(4.0 \times 10^5\text{ km} - x)^2} = \frac{G \times 7.4 \times 10^{22}\text{ kg}}{(4.0 \times 10^5\text{ km} - x)^2}
$$

For the resultant field to be zero, $E_1 = E_2$:

$$
\frac{G \times 6.0 \times 10^{24}}{x^2} = \frac{G \times 7.4 \times 10^{22}}{(4.0 \times 10^5\text{ km} - x)^2}
$$

Taking the square root of both sides:

$$
\frac{x}{4.0 \times 10^5\text{ km} - x} = \sqrt{\frac{6.0 \times 10^{24}}{7.4 \times 10^{22}}} \approx \sqrt{81.08} \approx 9
$$

Solving for $x$:

$$
x = 9(4.0 \times 10^5\text{ km} - x) \implies 10x = 36 \times 10^5\text{ km} \implies x = 3.6 \times 10^5\text{ km}
$$

So the null point lies $3.6 \times 10^5\text{ km}$ from the Earth's centre.

### Example 2: Gravitational Field on the Axis of a Uniform Ring

Calculate the gravitational field intensity due to a uniform ring of mass $M$ and radius $R$ at a distance $x$ on its axis from the centre of the ring, and find its value when $x = R$.

**Idea / Strategy:** Sum the axial components $dE\cos\theta$ of all mass elements $dm$ on the ring, noting that perpendicular components cancel by symmetry. Then substitute $x = R$.

**Solution:**

1. Consider a particle of mass $dm$ on the ring at point $A$. Its distance from the axial point $P$ is $r = \sqrt{x^2 + R^2}$.
2. The gravitational field at $P$ due to $dm$ is $dE = \frac{G\,dm}{r^2}$ along $PA$.
3. Its component along the axis $PO$ is $dE\cos\theta = \frac{G\,dm}{r^2}\cos\theta$.
4. Integrating over the whole ring (with $r$, $\theta$ constant for all elements):

$$
E = \int \frac{G\,dm}{r^2}\cos\theta = \frac{G\cos\theta}{r^2}\int dm = \frac{GM}{r^2}\left(\frac{x}{r}\right) = \frac{GMx}{(R^2 + x^2)^{3/2}}
$$

The direction is toward the centre of the ring.

5. Substituting $x = R$:

$$
E = \frac{GMR}{(R^2 + R^2)^{3/2}} = \frac{GMR}{(2R^2)^{3/2}} = \frac{GM}{2\sqrt{2}\,R^2}
$$

### Example 3: Gravitational Field on the Axis of a Uniform Disc

A uniform circular disc of mass $M$ and radius $R$ lies in a plane. Find the gravitational field intensity at a point $P$ on its axis at a distance $x = \sqrt{3}\,R$ from its centre.

**Idea / Strategy:** Use the disc axis formula derived by integrating elemental rings, and substitute $x = \sqrt{3}\,R$.

**Solution:**

The gravitational field on the axis of a uniform disc of mass $M$ and radius $R$ at distance $x$ is:

$$
E = \frac{2GM}{R^2}\left[ 1 - \frac{x}{\sqrt{x^2 + R^2}} \right]
$$

Substitute $x = \sqrt{3}\,R$:

$$
\sqrt{x^2 + R^2} = \sqrt{3R^2 + R^2} = \sqrt{4R^2} = 2R
$$

Therefore:

$$
E = \frac{2GM}{R^2}\left[ 1 - \frac{\sqrt{3}\,R}{2R} \right] = \frac{2GM}{R^2}\left( 1 - \frac{\sqrt{3}}{2} \right) = \frac{GM}{R^2}(2 - \sqrt{3})
$$

The field is directed toward the centre of the disc.

### Example 4: Comparing Surface Gravitational Fields of Two Planets

Find the relation between the gravitational field intensities $E_A$ and $E_B$ on the surfaces of two planets $A$ and $B$ of masses $m_A, m_B$ and radii $R_A, R_B$ respectively, if:
(i) they have equal mass ($m_A = m_B$)
(ii) they have equal uniform density ($\rho_A = \rho_B$)

**Idea / Strategy:** Express the surface field of a uniform spherical planet in terms of mass $m$ and radius $R$ for part (i), and in terms of density $\rho$ and radius $R$ for part (ii).

**Solution:**

On the surface of a planet of mass $m$, radius $R$, and uniform density $\rho$:

$$
E = \frac{Gm}{R^2} = \frac{G\left(\frac{4}{3}\pi R^3 \rho\right)}{R^2} = \frac{4}{3}\pi G \rho R
$$

Thus, for planets $A$ and $B$:

$$
E_A = \frac{Gm_A}{R_A^2} = \frac{4}{3}\pi G \rho_A R_A, \qquad E_B = \frac{Gm_B}{R_B^2} = \frac{4}{3}\pi G \rho_B R_B
$$

**(i) Equal mass ($m_A = m_B$):**

$$
\frac{E_A}{E_B} = \frac{Gm_A / R_A^2}{Gm_B / R_B^2} = \frac{R_B^2}{R_A^2}
$$

**(ii) Equal uniform density ($\rho_A = \rho_B$):**

$$
\frac{E_A}{E_B} = \frac{\frac{4}{3}\pi G \rho_A R_A}{\frac{4}{3}\pi G \rho_B R_B} = \frac{R_A}{R_B}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Gravitational field intensity | $\vec{E} = \frac{\vec{F}}{m}$ | Force per unit mass ($\text{N kg}^{-1}$, $[M^0 L T^{-2}]$) |
| Field due to a point mass | $E = \frac{GM}{r^2}$, $\vec{E} = -\frac{GM}{r^2}\hat{r}$ | $M$: source mass, $r$: distance ($\text{N kg}^{-1}$) |
| Field on axis of a uniform ring | $E = \frac{GMx}{(R^2 + x^2)^{3/2}}$ | Directed toward centre; $R$: radius, $x$: axial distance |
| Field on axis of a uniform disc | $E = \frac{2GM}{R^2}\left[1 - \frac{x}{\sqrt{x^2 + R^2}}\right]$ | Directed toward centre; $R$: radius, $x$: axial distance |
| Field of a uniform spherical shell | $E = \frac{GM}{r^2}$ ($r \ge R$); $E = 0$ ($r < R$) | Zero everywhere inside the hollow shell |
| Field of a uniform solid sphere | $g = \frac{GM}{r^2}$ ($r > R$); $g = \frac{GMr}{R^3} = \frac{4}{3}\pi G\rho r$ ($r < R$) | Linear inside, inverse-square outside |

---

## Common Mistakes and JEE Traps

1. **Treating a solid sphere's interior like a shell:**
   - *Wrong:* Assuming $g = 0$ inside a uniform solid sphere just like inside a hollow shell.
   - *Right:* Inside a hollow shell ($r < R$), $E = 0$; inside a uniform solid sphere ($r < R$), only the outer shells cancel, leaving $g = \frac{GMr}{R^3} = \frac{4}{3}\pi G\rho r$ due to the enclosed inner mass.

2. **Ignoring the direction of $\vec{E}$ in vector form:**
   - *Wrong:* Writing $\vec{E} = \frac{GM}{r^2}\hat{r}$ by copying electrostatics for a positive charge.
   - *Right:* Gravity is always attractive, so $\vec{E} = -\frac{GM}{r^2}\hat{r}$ (pointing toward the source mass, opposite to $\hat{r}$).

3. **Confusing equal-mass and equal-density planet comparisons:**
   - *Wrong:* Assuming surface gravity always scales as $1/R^2$ even when two planets have the same density.
   - *Right:* At constant mass, $E \propto \frac{1}{R^2}$; at constant density, $M \propto R^3$, so $E \propto R$.

4. **Using the point-mass formula on the axis of a ring or disc:**
   - *Wrong:* Writing $E = \frac{GM}{x^2}$ for a ring or disc at small $x$.
   - *Right:* Use $E = \frac{GMx}{(R^2+x^2)^{3/2}}$ for a ring and $E = \frac{2GM}{R^2}\left[1 - \frac{x}{\sqrt{x^2+R^2}}\right]$ for a disc; they reduce to $\frac{GM}{x^2}$ only when $x \gg R$.

---

## Quick Check (Try It Yourself)

1. What is the gravitational field intensity at a distance $r = R/2$ from the centre of a uniform spherical shell of mass $M$ and radius $R$?

<details>
<summary>Show Answer & Explanation</summary>

The gravitational field intensity is **$0$**.

Inside a uniform spherical shell ($r < R$), the gravitational contributions from all elemental rings around the point cancel out completely, so $E = 0$ everywhere inside the shell.

</details>

2. A uniform solid sphere has surface gravitational field $g_0$. What is the gravitational field intensity at a distance $r = R/2$ from its centre?

<details>
<summary>Show Answer & Explanation</summary>

The gravitational field intensity is **$\frac{g_0}{2}$**.

Inside a uniform solid sphere ($r < R$), $g = \frac{GMr}{R^3}$. Since $g_0 = \frac{GM}{R^2}$ at the surface, we have:

$$
g = g_0 \frac{r}{R} = g_0 \frac{R/2}{R} = \frac{g_0}{2}
$$

</details>

3. Two planets $A$ and $B$ have the same uniform density, and the radius of planet $A$ is twice the radius of planet $B$ ($R_A = 2R_B$). What is the ratio $E_A / E_B$ of their surface gravitational fields?

<details>
<summary>Show Answer & Explanation</summary>

The ratio is **$E_A / E_B = 2$**.

For uniform density $\rho$, the surface gravitational field is $E = \frac{4}{3}\pi G \rho R$, so $E \propto R$. Therefore:

$$
\frac{E_A}{E_B} = \frac{R_A}{R_B} = 2
$$

</details>

