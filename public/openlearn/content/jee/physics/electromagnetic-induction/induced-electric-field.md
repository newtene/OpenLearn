## Introduction

Imagine placing a copper ring on a wooden table inside a magnetic field. At first, the magnetic field is steady, and nothing happens the free electrons in the copper ring just sit there with zero net drift. Now suppose you suddenly start increasing the strength of the magnetic field at $t = 0$. Immediately, an electric current begins to flow around the stationary ring.

Wait how did those stationary electrons start moving? A magnetic field can only push on *moving* charges ($\vec{F}_m = q(\vec{v} \times \vec{B})$), so it cannot exert any force on electrons that are at rest! To get the current started, there *must* be an electric field pushing the electrons. This newly discovered field is the **induced electric field**, and it is fundamentally different from the static electric field produced by stationary charges.

**Everyday analogy:** Think of water in a circular trough. You can make the water flow by tilting the trough (like a battery or electrostatic potential difference pushing charges from high to low potential), or you can stir the water in a circle with a paddle so it keeps flowing around and around with no "high end" or "low end." A changing magnetic field acts like an invisible paddle that stirs electric field lines into closed loops.

**Prerequisites:** Before starting, you should be comfortable with:
- Magnetic flux ($\phi = \int \vec{B} \cdot d\vec{A}$) and Faraday's law of electromagnetic induction ($\varepsilon = -\frac{d\phi}{dt}$)
- Lenz's law for finding the direction of induced current
- Basic line integrals ($\int \vec{E} \cdot d\vec{l}$) and the magnetic field inside a long solenoid ($B = \mu_0 n I$)

---

## Origin of the Induced Electric Field

Consider a conducting loop placed at rest in a magnetic field $\vec{B}$. Suppose the field is constant until $t = 0$, and then begins to change with time. At $t = 0$, an induced current starts in the loop.

Let us trace what happens to the free electrons in the conductor at $t = 0$:
1. Before $t = 0$, the free electrons have no net drift velocity (ignoring their random thermal motion).
2. Because the electrons are at rest, the magnetic field cannot exert a magnetic force on them.
3. Electrons can be forced to move from rest only by an **electric field**. Therefore, an electric field must appear at $t = 0$ the moment $\vec{B}$ starts changing.

Crucially, **the presence of a conducting loop is not necessary** for an induced electric field to exist. As long as $\vec{B}$ keeps changing, the induced electric field is present in space. If a conducting loop happens to be placed there, the free electrons drift under this field, producing an induced current.

---

## Electrostatic vs. Induced Electric Field

An induced electric field is created by a **changing magnetic field**, not by any stationary electric charges according to Coulomb's law or Gauss's law. Because of this different origin, its properties are strikingly different from those of an electrostatic (Coulomb) field:

![Electrostatic field lines between a positive and negative point charge](assets/electrostatic-dipole-field-lines.webp)
*Figure: Electrostatic electric field lines originate on positive charges and terminate on negative charges, unlike induced electric field lines that form closed loops.*

- **Non-electrostatic and non-conservative:** In a conservative field (like gravity or a Coulomb electric field), "uphills" are balanced by "downhills," so the net work done on a particle moving around any closed path is zero. In an induced electric field, a charge moving around a closed loop is pushed in the *same* direction all the way around by $\vec{F} = q\vec{E}$. There is never any negative work to cancel the positive work, so the net work around a closed path is **not zero**.
- **Closed field lines:** Coulomb field lines start on positive charges and terminate on negative charges. Without source charges, induced electric field lines form **closed curves** with no starting or terminating points.
- **No scalar electric potential:** We can associate a scalar electric potential ($V$) only with a conservative field. Because the induced electric field is non-conservative, **we cannot define an electric potential** corresponding to it.

| Property | Electrostatic (Coulomb) Field | Induced Electric Field |
| --- | --- | --- |
| **Source** | Stationary electric charges | Time-varying magnetic field ($\frac{d\vec{B}}{dt}$) |
| **Nature** | Conservative | Non-electrostatic and non-conservative |
| **Field lines** | Start on positive charges, end on negative charges | Closed loops with no start or end points |
| **Work in a closed loop** | $\oint \vec{E} \cdot d\vec{l} = 0$ | $\oint \vec{E} \cdot d\vec{l} \neq 0$ (when $\frac{d\phi}{dt} \neq 0$) |
| **Scalar electric potential** | Well-defined ($V$) | Cannot be defined |

---

## Faraday's Law in Terms of Induced Electric Field

**Intuition:** When a charge $q$ moves through a small displacement $d\vec{l}$ (or $d\vec{s}$) in an induced electric field $\vec{E}$, the force on it is $\vec{F} = q\vec{E}$, and the small amount of work done is $dW = \vec{F} \cdot d\vec{s} = q\vec{E} \cdot d\vec{s}$.

![Diagram of a closed loop bounding a surface penetrated by magnetic flux](assets/faraday-law-closed-loop-area.webp)
*Figure: A closed loop bounding a surface pierced by a changing magnetic field illustrates how the line integral of the induced electric field equals the rate of change of magnetic flux.*

As the charge completes a closed curve through which the magnetic flux $\phi$ is changing, the total work done by the induced electric field is:

$$
W_{\text{closed curve}} = q \oint \vec{E} \cdot d\vec{s}
$$

Since electromotive force (emf) is defined as the work done per unit charge ($\varepsilon = \frac{W}{q}$), the emf around the closed curve is:

$$
\varepsilon = \frac{W_{\text{closed curve}}}{q} = \oint \vec{E} \cdot d\vec{l}
$$

Combining this with Faraday's law of induction ($\varepsilon = -\frac{d\phi}{dt}$) gives the general form of Faraday's law in terms of the induced electric field:

$$
\varepsilon = \oint \vec{E} \cdot d\vec{l} = -\frac{d\phi}{dt}
$$

If we restrict ourselves to situations where a loop of area $A$ is perpendicular to the magnetic field $\vec{B}$ and only the magnitude $B$ is changing ($\phi_m = BA$), the magnitude of the emf is $\varepsilon = \left|\frac{d\phi_m}{dt}\right| = A\left|\frac{dB}{dt}\right|$, which gives:

$$
\oint \vec{E} \cdot d\vec{s} = A\left|\frac{dB}{dt}\right|
$$

---

## Induced Electric Field Inside and Outside a Solenoid or Cylindrical Region

### Direction and Symmetry

Consider a long solenoid carrying an increasing current $I$, which produces an increasing magnetic field $\vec{B}$ along its axis. Looking from the top into the solenoid (with $\vec{B}$ pointing out of the page and increasing), Lenz's law tells us that if a conducting loop were placed inside, the induced current would flow **clockwise** to oppose the increasing outward flux.

![Diagram of a solenoid producing a changing magnetic field and circular induced electric field lines](assets/induced-electric-field-solenoid.webp)
*Figure: A time-varying magnetic field inside a solenoid induces concentric, circular electric field lines around the magnetic flux.*

By cylindrical symmetry, the induced electric field $\vec{E}$ must also circulate **clockwise** in concentric circles around the magnetic field lines, everywhere tangent to a circle of radius $r$.

### Derivation Inside the Region ($r \le R$)

Choose a concentric circular integration curve of radius $r$ ($r \le R$). Because $\vec{E}$ is everywhere tangent to the curve and has constant magnitude along it, the line integral is:

$$
\oint \vec{E} \cdot d\vec{s} = E l = 2\pi r E
$$

The magnetic flux passes through the circular area $A = \pi r^2$ enclosed by this curve. Substituting into $\oint \vec{E} \cdot d\vec{s} = A\left|\frac{dB}{dt}\right|$:

$$
2\pi r E = \pi r^2 \left|\frac{dB}{dt}\right|
$$

$$
E = \frac{r}{2} \left|\frac{dB}{dt}\right| \quad (r \le R)
$$

Notice that inside the region, **$E \propto r$** the graph of $E$ versus $r$ is a straight line passing through the origin, reaching its maximum value $E = \frac{R}{2}\left|\frac{dB}{dt}\right|$ at the boundary $r = R$.

### Derivation Outside the Region ($r \ge R$)

Now choose a concentric circular curve of radius $r \ge R$ outside the cylindrical magnetic field region of radius $R$. The magnetic field exists only inside radius $R$, so the enclosed area carrying changing flux is fixed at $A = \pi R^2$:

$$
2\pi r E = \pi R^2 \left|\frac{dB}{dt}\right|
$$

$$
E = \frac{R^2}{2r} \left|\frac{dB}{dt}\right| \quad (r \ge R)
$$

Outside the region, **$E \propto \frac{1}{r}$**. Even though the magnetic field itself is zero outside the cylinder, the induced electric field is *not* zero!

### Special Case: Solenoid with Alternating Current

Inside a solenoid with $n$ turns per unit length carrying current $I = I_0 \sin(\omega t)$, the magnetic field is $B = \mu_0 n I = \mu_0 n I_0 \sin(\omega t)$.

Substituting into $E = \frac{r}{2}\frac{dB}{dt}$ at radius $r \le R$:

$$
E = \frac{r}{2} \frac{d}{dt}\left(\mu_0 n I_0 \sin(\omega t)\right) = \frac{1}{2} \mu_0 n r \omega I_0 \cos(\omega t)
$$

The induced electric field reaches its maximum strength at the maximum radius ($r = R$) and at instants when $\cos(\omega t) = 1$:

$$
E_{\max} = \frac{1}{2} \mu_0 n R \omega I_0
$$

---

## Progressive Worked Examples

### Example 1: Maximum Induced Electric Field in an AC Solenoid

A $4\text{ cm}$ diameter solenoid is wound with $2000\text{ turns/m}$. The current through the solenoid oscillates at $60\text{ Hz}$ with an amplitude of $2\text{ A}$. Find the maximum strength of the induced electric field inside the solenoid.

**Idea / Strategy:** Use the sinusoidal-current solenoid formula $E_{\max} = \frac{1}{2}\mu_0 n R \omega I_0$ at $r = R$, converting diameter to radius and frequency $f$ to angular frequency $\omega = 2\pi f$.

1. Identify the given values:
   - Radius: $R = \frac{4\text{ cm}}{2} = 2\text{ cm} = 0.02\text{ m}$
   - Turns per unit length: $n = 2000\text{ m}^{-1}$
   - Peak current: $I_0 = 2\text{ A}$
   - Angular frequency: $\omega = 2\pi(60\text{ Hz}) = 377\text{ rad/s}$
   - Permeability of free space: $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$

2. Substitute into the expression for $E_{\max}$:

$$
E_{\max} = \frac{1}{2} \mu_0 n R \omega I_0 = \frac{1}{2} (4\pi \times 10^{-7})(2000)(0.02)(377)(2) = 0.019\text{ V/m}
$$

---

### Example 2: Electron Force and Induced Electric Field Inside and Outside a Cylinder

A uniform magnetic field $\vec{B}$ directed into the page ($\otimes$) exists inside a cylindrical region of radius $R = 2.5\text{ cm}$ and varies with time as $B = 2t^3 - 4t^2 + 0.8\text{ T}$.
(a) Calculate the force on an electron located at $P_2$ at distance $r_2 = 2R = 5\text{ cm}$ from the center at $t = 2\text{ s}$.
(b) Find the magnitude and direction of the electric field at $P_1$ at distance $r_1 = 0.02\text{ m}$ from the center at $t = 3\text{ s}$.

**Idea / Strategy:** Point $P_2$ lies outside the field region ($r_2 > R$), so use $E = \frac{R^2}{2r_2}\left|\frac{dB}{dt}\right|$ and $\vec{F} = -e\vec{E}$. Point $P_1$ lies inside ($r_1 < R$), so use $E = \frac{r_1}{2}\left|\frac{dB}{dt}\right|$.

**Part (a):**
1. Differentiate $B(t)$ with respect to time:

$$
\frac{dB}{dt} = \frac{d}{dt}(2t^3 - 4t^2 + 0.8) = 6t^2 - 8t
$$

2. For $P_2$ outside the cylinder ($r_2 = 5 \times 10^{-2}\text{ m}$, $R = 2.5 \times 10^{-2}\text{ m}$):

$$
E = \frac{\pi R^2}{2\pi r_2} \frac{dB}{dt} = \frac{R^2}{2r_2}(6t^2 - 8t)
$$

3. At $t = 2\text{ s}$, the magnitude of the force on an electron ($e = 1.6 \times 10^{-19}\text{ C}$) is $F = eE$:

$$
F = \frac{1.6 \times 10^{-19} \times (2.5 \times 10^{-2})^2}{2 \times (5 \times 10^{-2})} \left[6(2)^2 - 8(2)\right] = \frac{1.6}{4} \times 2.5 \times 10^{-21} \times (24 - 16) = 8 \times 10^{-21}\text{ N}
$$

4. At $t = 2\text{ s}$, $\frac{dB}{dt} = 8\text{ T/s} > 0$, so the inward magnetic field is increasing. By Lenz's law, the induced electric field $\vec{E}$ circulates **anticlockwise** (pointing upward at the rightmost point $P_2$). Because the electron has charge $-e$, the force $\vec{F} = -e\vec{E}$ acts **downward**, perpendicular to $r_2$.

**Part (b):**
1. For $P_1$ inside the cylinder ($r_1 = 0.02\text{ m} < R$) at $t = 3\text{ s}$:

$$
E = \frac{\pi r_1^2}{2\pi r_1} \frac{dB}{dt} = \frac{r_1}{2}(6t^2 - 8t) = \frac{0.02}{2}\left[6(3)^2 - 8(3)\right] = 0.01 \times (54 - 24) = 0.3\text{ V/m}
$$

2. At $t = 3\text{ s}$, $\frac{dB}{dt} = 30\text{ T/s} > 0$, so $B$ is still increasing inward. Thus $\vec{E}$ again circulates **anticlockwise**, pointing perpendicular to $r_1$ in the upward-left direction.

---

### Example 3: Line Integral of Induced Electric Field Across a Straight Segment $PQ$

A uniform magnetic field $\vec{B}$ directed into the page ($\otimes$) fills all space and varies with time as $B = kt$ (where $k > 0$ is a constant). A straight segment $PQ$ of length $\ell$ is placed at a perpendicular distance $y$ from the center of symmetry $O$. Find the induced emf $\varepsilon_{PQ} = \int_P^Q \vec{E} \cdot d\vec{l}$ across $PQ$ using two methods.

**Idea / Strategy:** Either integrate the tangential component of $\vec{E}$ directly along $PQ$ (Method 1), or close the loop $OPQ$ with two radial lines $OP$ and $QO$ where $\vec{E} \perp d\vec{l}$ and apply Faraday's law to the triangle's area (Method 2).

#### Method 1: Direct Integration

1. At a point on $PQ$ at distance $r$ from $O$ making angle $\theta$ with the perpendicular $y$, the induced electric field magnitude is $E = \frac{kr}{2}$, directed perpendicular to $\vec{r}$.
2. For a small element $dx$ along $PQ$, the component of $\vec{E}$ along $PQ$ is $E \cos\theta$:

$$
d\varepsilon = \vec{E} \cdot d\vec{x} = \frac{k}{2}(r \cos\theta)\,dx
$$

3. From geometry, $r \cos\theta = y$ is constant along $PQ$. Integrating from $x = 0$ to $x = \ell$:

$$
\varepsilon_{PQ} = \int_0^\ell \frac{ky}{2}\,dx = \frac{ky\ell}{2}
$$

#### Method 2: Closed-Loop Flux

1. Form the closed triangular loop $OPQ$. Its area is $A = \frac{1}{2}\ell y$, so the magnetic flux is $\phi_{OPQ} = B \left(\frac{1}{2}\ell y\right)$.
2. By Faraday's law, the total emf around the closed loop $OPQ$ is:

$$
\varepsilon_{OPQ} = \frac{d\phi_{OPQ}}{dt} = \frac{k\ell y}{2}
$$

3. Splitting the loop integral into three segments:

$$
\varepsilon_{OP} + \varepsilon_{PQ} + \varepsilon_{QO} = \frac{ky\ell}{2}
$$

4. Along the radial lines $OP$ and $QO$, the circular induced electric field $\vec{E}$ is perpendicular to $d\vec{l}$, so $\varepsilon_{OP} = \varepsilon_{QO} = 0$. Therefore:

$$
\varepsilon_{PQ} = \frac{ky\ell}{2}
$$

---

### Example 4: Induced EMF Across a Quarter-Circle Arc $PQ$

In the same time-varying magnetic field $B = kt$ ($\otimes$), a quarter-circle arc $PQ$ of radius $R$ is centered at $O$, with radial segments $OP = OQ = R$. Find the induced emf $\varepsilon_{PQ} = \int_P^Q \vec{E} \cdot d\vec{l}$ across the arc $PQ$.

**Idea / Strategy:** Close the quarter-circle sector $OPQ$ using the two radial lines $OP$ and $QO$. Since $\vec{E}$ is perpendicular to radial lines, their contributions vanish, leaving the arc emf equal to the total loop emf.

1. The area of the quarter-circle sector $OPQ$ is $A = \frac{\pi R^2}{4}$.
2. Using $\varepsilon = \frac{d\phi}{dt} = A\frac{dB}{dt}$ around the closed sector $OPQ$:

$$
\varepsilon_{OP} + \varepsilon_{PQ} + \varepsilon_{QO} = k \times \frac{\pi R^2}{4}
$$

3. Since $OP$ and $QO$ are radial from $O$, $\vec{E} \perp d\vec{l}$ along both segments, giving $\varepsilon_{OP} = \varepsilon_{QO} = 0$.
4. Thus, the induced emf across the quarter-circle arc $PQ$ is:

$$
\varepsilon_{PQ} = \frac{k\pi R^2}{4}
$$

*(Check via direct integration: Along the arc of radius $R$, $E = \frac{kR}{2}$ is everywhere tangent to the arc of length $\frac{\pi R}{2}$, so $\varepsilon_{PQ} = \left(\frac{kR}{2}\right)\left(\frac{\pi R}{2}\right) = \frac{k\pi R^2}{4}$.)*

---

### Example 5: Angular Acceleration of a Charged Non-Conducting Ring

A non-conducting ring of mass $m$, radius $R$, and uniformly distributed charge $Q$ is placed horizontally in a region where a vertical magnetic field varies as $B = kt$ ($\otimes$). Find the angular acceleration $\alpha$ of the ring.

**Idea / Strategy:** The changing magnetic field creates a tangential induced electric field $E$ along the ring's circumference. This field exerts a tangential force on each charge element $dQ$, producing a net torque $\tau = I\alpha$.

1. Find the induced electric field $E$ at radius $R$ using $\oint \vec{E} \cdot d\vec{s} = A\frac{dB}{dt}$:

$$
E(2\pi R) = \pi R^2 (k) \implies E = \frac{kR}{2}
$$

2. Consider a small charge element $dQ$ on the ring. The tangential force is $E\,dQ$, so the torque about the center is $d\tau = E R\,dQ$. Integrating over the entire ring:

$$
\tau = \int E R\,dQ = E Q R
$$

3. The moment of inertia of the ring about its axis is $I = mR^2$. Setting $\tau = I\alpha$:

$$
\alpha = \frac{E Q R}{m R^2} = \frac{\left(\frac{kR}{2}\right) Q R}{m R^2} = \frac{kQ}{2m}
$$

Notice that the radius $R$ cancels out completely!

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| --- | --- | --- |
| **Faraday's law (general)** | $\varepsilon = \oint \vec{E} \cdot d\vec{l} = -\frac{d\phi}{dt}$ | Induced emf ($\text{V}$) around a closed loop |
| **Work in a closed curve** | $W_{\text{closed curve}} = q\oint \vec{E} \cdot d\vec{s}$ | Non-zero work ($\text{J}$) done on charge $q$ |
| **Perpendicular uniform field** | $\oint \vec{E} \cdot d\vec{s} = A\left\|\frac{dB}{dt}\right\|$ | Magnitude form when loop is $\perp$ to $\vec{B}$ |
| **Inside cylinder / solenoid ($r \le R$)** | $E = \frac{r}{2}\left\|\frac{dB}{dt}\right\|$ | Induced electric field ($\text{V/m}$), $E \propto r$ |
| **Outside cylinder ($r \ge R$)** | $E = \frac{R^2}{2r}\left\|\frac{dB}{dt}\right\|$ | Induced electric field ($\text{V/m}$), $E \propto \frac{1}{r}$ |
| **AC solenoid ($I = I_0 \sin \omega t$)** | $E = \frac{1}{2}\mu_0 n r \omega I_0 \cos(\omega t)$ | Field inside at radius $r$ ($\text{V/m}$) |
| **Max field in AC solenoid** | $E_{\max} = \frac{1}{2}\mu_0 n R \omega I_0$ | Peak field at $r = R$ ($\text{V/m}$) |

---

## Common Mistakes and JEE Traps

1. **Treating induced $\vec{E}$ as conservative or defining potential $V$:**
   - **Wrong:** Writing $V_P - V_Q = \int_P^Q \vec{E} \cdot d\vec{l}$ and assuming the integral is path-independent.
   - **Right:** Induced electric fields are non-conservative. The line integral $\int_P^Q \vec{E} \cdot d\vec{l}$ depends on the path taken between $P$ and $Q$, and no scalar potential exists.

2. **Assuming $E = 0$ outside a solenoid or cylindrical field region where $B = 0$:**
   - **Wrong:** Saying $E = 0$ for $r > R$ because the local magnetic field $B = 0$ there.
   - **Right:** The line integral $\oint \vec{E} \cdot d\vec{s}$ depends on the total changing flux *enclosed* by the loop ($\pi R^2$), so $E = \frac{R^2}{2r}\left|\frac{dB}{dt}\right| \neq 0$ for $r > R$.

3. **Thinking a conducting wire is needed for an induced electric field to exist:**
   - **Wrong:** Believing $\vec{E}$ appears only inside metal loops.
   - **Right:** An induced electric field exists in empty space (or on a non-conducting ring) whenever $\vec{B}$ changes with time.

4. **Using $\pi r^2$ instead of $\pi R^2$ for $r > R$:**
   - **Wrong:** Writing $E(2\pi r) = \pi r^2 \frac{dB}{dt}$ when $r > R$.
   - **Right:** Only the area $\pi R^2$ contains the changing magnetic field, so $E(2\pi r) = \pi R^2 \frac{dB}{dt}$ for $r \ge R$.

---

## Quick Check (Try It Yourself)

1. A cylindrical region of radius $R$ has a uniform magnetic field increasing at a constant rate $\frac{dB}{dt} = \alpha$. Compare the magnitude of the induced electric field at $r = \frac{R}{2}$ with that at $r = 2R$.

<details>
<summary>Show Answer & Explanation</summary>

The magnitudes are **equal** (ratio $1:1$).

- Inside at $r = \frac{R}{2}$:

$$E_1 = \frac{r\alpha}{2} = \frac{(R/2)\alpha}{2} = \frac{R\alpha}{4}$$

- Outside at $r = 2R$:

$$E_2 = \frac{\alpha R^2}{2r} = \frac{\alpha R^2}{2(2R)} = \frac{R\alpha}{4}$$

</details>

2. Why can a magnetic field alone never start an induced current in a stationary conducting loop at $t = 0$?

<details>
<summary>Show Answer & Explanation</summary>

Before $t = 0$, the free electrons have zero net drift velocity. Since the magnetic Lorentz force is $\vec{F}_m = -e(\vec{v} \times \vec{B})$, it is zero when $\vec{v} = 0$. Only an **induced electric field** appearing at $t = 0$ due to the changing magnetic field can exert a force $-e\vec{E}$ on stationary electrons to start the current.

</details>

3. A non-conducting ring of mass $m$, charge $Q$, and radius $2R$ is placed in a uniform perpendicular magnetic field $B = kt$. How does its angular acceleration $\alpha$ compare to that of a ring of the same mass $m$ and charge $Q$ but radius $R$?

<details>
<summary>Show Answer & Explanation</summary>

The angular acceleration is **the same**, $\alpha = \frac{kQ}{2m}$.

Although the induced electric field at radius $2R$ is doubled ($E = \frac{k(2R)}{2} = kR$) and the torque $\tau = E Q (2R) = 2kQR^2$ is four times larger, the moment of inertia $I = m(2R)^2 = 4mR^2$ is also four times larger, so $\alpha = \frac{\tau}{I} = \frac{kQ}{2m}$ is independent of the radius.

</details>

