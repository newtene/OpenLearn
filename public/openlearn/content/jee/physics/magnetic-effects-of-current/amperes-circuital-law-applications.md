## Introduction

Imagine you are trying to measure the total water flowing through a cluster of pipes passing beneath a bridge. You could measure each pipe individually and add up their effects from every angle or, if the pipes are arranged symmetrically, you could simply walk around the perimeter of the bridge, measure the swirl of the water along your path, and immediately deduce the total current inside.

In electromagnetism, **Biot-Savart's law** is the pipe-by-pipe method: it works for any wire shape, but it often requires tough vector integration. **Ampere's circuital law** is the perimeter-walk method. Whenever a current distribution has high symmetry such as an infinitely long wire, a hollow or solid cylinder, a coaxial cable, an infinite sheet, or a long solenoid Ampere's law lets us find the magnetic field in just a few lines of algebra.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- The vector dot product $\vec{A} \cdot \vec{B} = AB\cos\theta$ and cross product $\vec{A} \times \vec{B}$.
- The concept of current $I$ and volume current density $J = \frac{I}{A}$.
- Basic definite integration and the Biot-Savart result for a straight wire.

---

## Ampere's Circuital Law and Circulation

### What Is Circulation of a Magnetic Field?

Think of walking around any closed loop in a magnetic field. At each tiny step $d\vec{l}$ along the loop, you measure how much of the magnetic field $\vec{B}$ points *along* your step by taking the dot product $\vec{B} \cdot d\vec{l}$. Adding up (integrating) these contributions all the way around the closed path gives the **line integral** or **circulation** of $\vec{B}$:

$$
\oint \vec{B} \cdot d\vec{l}
$$

**Ampere's circuital law** states that the circulation $\oint \vec{B} \cdot d\vec{l}$ of the **resultant** magnetic field along any closed, plane curve is equal to $\mu_0$ times the total (net) current crossing the area bounded by the closed curve, provided the electric field inside the loop remains constant:

$$
\oint \vec{B} \cdot d\vec{l} = \mu_0 i_{\text{enc}}
$$

Two crucial subtleties are built into this equation:
1. **Left-hand side ($\vec{B}$):** The magnetic field $\vec{B}$ at each point on the loop is the *resultant* magnetic field produced by **all** currents existing anywhere (both inside and outside the loop).
2. **Right-hand side ($i_{\text{enc}}$):** Only currents that *cross the area bounded by the loop* contribute to $i_{\text{enc}}$. Any current lying outside the loop is excluded from the right-hand side.

### Right-Hand Thumb Sign Convention

Because currents can pierce the bounded area in either direction, we need a consistent rule to decide which currents are positive and which are negative:

![Right-hand grip rule showing thumb along current and curled fingers along magnetic field direction](content/jee/physics/circular-motion/assets/right-hand-grip-rule.webp)
*Figure: Right-hand thumb rule linking the sense of a loop or field lines to the direction of current.*

1. Assign a sense (direction) to the closed curve by drawing an arrow along it (this fixes the direction of $d\vec{l}$).
2. Curl the fingers of your **right hand** along the arrow on the curve. Your stretched **right thumb** points towards the **positive side** of the plane area.
   - *Visual shortcut:* Look straight into the loop along its axis. If the arrow on the loop is **anticlockwise**, the positive side is **towards you** (out of the page, $\odot$). If the arrow is **clockwise**, the positive side is **away from you** (into the page, $\otimes$).
3. Any enclosed current directed towards the positive side is taken as **positive ($+$)**; any enclosed current directed towards the negative side is taken as **negative ($-$)**.

### Equivalence with the Biot-Savart Law

Ampere's law and the Biot-Savart law are **equivalent in scientific content**: Ampere's law can be derived from the Biot-Savart law, and the Biot-Savart law can be derived from Ampere's law. However, under symmetric conditions, Ampere's law turns a difficult 3D integration into simple algebra.

### Simplified Form for Symmetric Amperian Loops

To actually *solve* for $B$ using Ampere's law, we choose an imaginary closed path called an **Amperian loop** that matches the symmetry of the current distribution. Specifically, we choose the loop so that at every point along it, one of three things is true:
1. $\vec{B}$ is **tangential** to the loop and has a constant non-zero magnitude $B$ ($\vec{B} \cdot d\vec{l} = B\,dl$), or
2. $\vec{B}$ is **normal (perpendicular)** to the loop ($\vec{B} \cdot d\vec{l} = 0$), or
3. $\vec{B}$ **vanishes** ($B = 0$).

If $L$ is the total length of the part of the loop where $B$ is tangential and constant, and $I_e$ is the net enclosed current, Ampere's law simplifies to:

$$
B L = \mu_0 I_e
$$

```mermaid
flowchart TD
    A["Identify symmetry of current distribution"] --> B["Choose an Amperian loop where B is tangential & constant, normal, or zero"]
    B --> C["Choose loop sense and apply right-hand thumb rule"]
    C --> D["Find net enclosed current I_e crossing the loop area"]
    D --> E["Evaluate B L = mu_0 I_e and solve for B"]
```

---

## Worked Examples on Line Integrals for Closed Loops

Before calculating fields, let us practice evaluating $\oint \vec{B} \cdot d\vec{l}$ for arbitrary loops enclosing multiple wires.

### Example 1: Three Closed Loops $L_1, L_2, L_3$ with Four Currents

**Idea / Strategy:** Look at the sense of $d\vec{\ell}$ for each loop, use the right-hand thumb rule to determine which direction of current is positive, and count only the currents passing through the interior of each loop.

Consider four long wires carrying currents $I_1, I_2, I_3,$ and $I_4$, and three closed loops $L_1, L_2,$ and $L_3$:
- Seen from the top, the sense of $d\vec{\ell}$ on $L_1, L_2,$ and $L_3$ is **anticlockwise**.
- By the right-hand thumb rule, curling your right-hand fingers anticlockwise makes your thumb point **upwards**. Thus, upward currents are **positive** and downward currents are **negative**.
- $I_1$ and $I_4$ point **upwards** (producing anticlockwise $\vec{B}$ lines as seen from the top), while $I_2$ points **downwards** (producing clockwise $\vec{B}$ lines).
- Loop $L_1$ encloses $I_1$ and $I_2$.
- Loop $L_2$ encloses $I_1, I_2,$ and $I_4$.
- Loop $L_3$ encloses no wires ($I_3$ is outside $L_3$).

**Step-by-step evaluation:**

For loop $L_1$:

$$
\oint_{L_1} \vec{B} \cdot d\vec{\ell} = \mu_0(I_1 - I_2)
$$

For loop $L_2$:

$$
\oint_{L_2} \vec{B} \cdot d\vec{\ell} = \mu_0(I_1 - I_2 + I_4)
$$

For loop $L_3$ (no current enclosed):

$$
\oint_{L_3} \vec{B} \cdot d\vec{\ell} = 0
$$

### Example 2: Planar Closed Loop with Currents $i_1, i_2, i_3, i_4$

**Idea / Strategy:** Identify which currents pierce the area bounded by the closed curve and assign signs according to the right-hand thumb rule for the loop's arrow. Any current outside the loop is ignored.

Consider a closed planar loop in the plane of the page with currents $i_1, i_2, i_3, i_4$ crossing inside the loop (with $i_1$ and $i_3$ directed into/out of the page and $i_2$ and $i_4$ in opposite senses such that $i_2$ and $i_3$ align with the positive side while $i_1$ and $i_4$ oppose it, and any external current $i_5$ lies outside the loop).

**Step-by-step evaluation:**

Summing the signed currents enclosed by the loop (and excluding any current outside):

$$
i_{\text{enc}} = i_2 - i_1 + i_3 - i_4
$$

Applying Ampere's circuital law:

$$
\oint \vec{B} \cdot d\vec{l} = \mu_0(i_2 - i_1 + i_3 - i_4)
$$

---

## Applications to Symmetric Current Distributions

### 1. Infinite Thin Straight Current-Carrying Conductor

**Intuition:** By cylindrical symmetry around an infinitely long straight wire carrying current $i$, the magnetic field lines form concentric circles centered on the wire, and the field magnitude $B$ depends only on the perpendicular distance $R$ from the wire.

![Circular Amperian loop centered on a straight current-carrying wire showing tangential magnetic field](assets/line-integral-straight-wire.webp)
*Figure: Circular Amperian loop around a long straight conductor where the magnetic field is tangential and constant in magnitude.*

**Derivation:**
Choose a circular Amperian loop of radius $R$ centered on the wire and perpendicular to it, with $d\vec{\ell}$ directed along the tangent (parallel to $\vec{B}$, so $\theta = 0^\circ$).

1. Evaluate the circulation:

$$
\oint \vec{B} \cdot d\vec{\ell} = \oint B\,d\ell\cos 0^\circ = B \oint d\ell = B(2\pi R)
$$

2. The enclosed current is $I_e = i$. Applying Ampere's law:

$$
B(2\pi R) = \mu_0 i
$$

$$
B = \frac{\mu_0 i}{2\pi R}
$$

This matches the Biot-Savart result for an infinite straight wire, obtained in two lines.

### 2. Hollow Infinite Current-Carrying Cylinder

**Intuition:** Suppose total current $I$ is distributed uniformly around the thin cylindrical surface of radius $R$. Outside the cylinder ($r \ge R$), all the current $I$ is enclosed, so the cylinder behaves just like a thin wire along its axis. Inside the hollow core ($r < R$), there is no current at all, so a circular loop inside encloses zero current.

**Derivation:**

#### Case (i): Outside or on the surface ($r \ge R$)

Draw a circular Amperian loop of radius $r \ge R$ coaxial with the cylinder. By symmetry, $\vec{B}$ is tangential ($\theta = 0^\circ$) and constant along the circle:

$$
\oint \vec{B} \cdot d\vec{\ell} = B \int_0^{2\pi r} d\ell = B(2\pi r)
$$

The enclosed current is $I_e = I$, so:

$$
B(2\pi r) = \mu_0 I \implies B = \frac{\mu_0 I}{2\pi r}
$$

#### Case (ii): Inside the hollow cylinder ($r < R$)

Draw a circular Amperian loop of radius $r < R$ inside the hollow region. Since no current flows inside the hollow core ($I_e = 0$):

$$
\oint \vec{B} \cdot d\vec{\ell} = B(2\pi r) = 0 \implies B_{\text{in}} = 0
$$

**$B$ vs. $r$ Graph Summary:**
- For $0 \le r < R$: $B = 0$.
- At $r = R$: $B$ jumps to its maximum value $\frac{\mu_0 I}{2\pi R}$.
- For $r > R$: $B \propto \frac{1}{r}$ (hyperbolic decay).

### 3. Solid Infinite Cylinder with Uniform Current Density

**Intuition:** Now the current $I$ is spread uniformly across the entire circular cross-section $\pi R^2$, giving a constant current density:

$$
J = \frac{I}{\pi R^2}
$$

Outside ($r \ge R$), the loop still encloses the full current $I$. Inside ($r \le R$), a smaller circle of radius $r$ encloses only a fraction $\frac{\pi r^2}{\pi R^2}$ of the total current, so $B$ grows linearly with $r$ from the center.

**Derivation:**

#### Case (i): Inside the cylinder ($r \le R$)

Take a circular Amperian loop of radius $r \le R$ centered on the axis. The enclosed current is:

$$
I_e = J(\pi r^2) = I \frac{\pi r^2}{\pi R^2} = I \frac{r^2}{R^2}
$$

Applying Ampere's law:

$$
\oint \vec{B} \cdot d\vec{\ell} = B(2\pi r) = \mu_0 I \frac{\pi r^2}{\pi R^2}
$$

$$
B = \frac{\mu_0 I r}{2\pi R^2} = \frac{\mu_0 J r}{2}
$$

In vector form, since $\vec{B}$ is perpendicular to both $\vec{J}$ and $\vec{r}$ (following the right-hand rule):

$$
\vec{B} = \frac{\mu_0}{2}(\vec{J} \times \vec{r})
$$

#### Case (ii): Outside the cylinder ($r \ge R$)

The circular Amperian loop of radius $r \ge R$ encloses the entire current $I$:

$$
B(2\pi r) = \mu_0 I \implies B = \frac{\mu_0 I}{2\pi r} = \frac{\mu_0 J \pi R^2}{2\pi r}
$$

In vector form:

$$
\vec{B} = \frac{\mu_0 I}{2\pi r}(\hat{J} \times \hat{r})
$$

Notice that at the surface $r = R$, both expressions give the same maximum field $B_{\max} = \frac{\mu_0 I}{2\pi R}$.

### Example 3: Coaxial Cable (Regions $a, b, c$)

**Idea / Strategy:** A coaxial cable is a combination of a solid inner cylinder and a thick hollow outer shell. Draw a circular Amperian loop of radius $x$ for each of the four radial regions and compute the enclosed current $i_{\text{net}}$ by multiplying the uniform current density of each conductor by its enclosed cross-sectional area.

**Problem:** A coaxial cable consists of an inner solid wire of radius $a$ surrounded by an outer cylindrical shell of inner radius $b$ and outer radius $c$. The inner wire carries current $i_0$ and the outer shell carries an equal current $i_0$ in the **same direction**. Assuming uniform current density in both conductors, find the magnetic field $B$ at a distance $x$ from the axis for:
(a) $x < a$, (b) $a < x < b$, (c) $b < x < c$, and (d) $x > c$.

**Step-by-step solution:**

By cylindrical symmetry, for a circular Amperian loop of radius $x$ centered on the axis, $\oint \vec{B} \cdot d\vec{\ell} = B(2\pi x)$ in all four regions.

#### Region (a): $x < a$ (Inside the inner wire)

The current enclosed within radius $x$ is:

$$
i_{\text{enc}} = \frac{i_0}{\pi a^2}(\pi x^2) = \frac{i_0 x^2}{a^2}
$$

By Ampere's law:

$$
B(2\pi x) = \mu_0 \frac{i_0 x^2}{a^2} \implies B = \frac{\mu_0 i_0 x}{2\pi a^2}
$$

#### Region (b): $a < x < b$ (Between the inner wire and outer shell)

The loop encloses only the full current $i_0$ of the inner wire:

$$
B(2\pi x) = \mu_0 i_0 \implies B = \frac{\mu_0 i_0}{2\pi x}
$$

#### Region (c): $b < x < c$ (Inside the outer shell)

The total cross-sectional area of the outer shell is $\pi c^2 - \pi b^2$, and the area of the outer shell enclosed within radius $x$ is $\pi x^2 - \pi b^2$. Thus, the current contributed by the enclosed portion of the outer shell is:

$$
i_{\text{shell, enc}} = i_0 \frac{x^2 - b^2}{c^2 - b^2}
$$

Since both currents flow in the same direction, the net current enclosed is:

$$
i_{\text{net}} = i_0 + i_0 \frac{x^2 - b^2}{c^2 - b^2} = i_0 \frac{c^2 + x^2 - 2b^2}{c^2 - b^2}
$$

By Ampere's law:

$$
B(2\pi x) = \mu_0 i_0 \frac{c^2 + x^2 - 2b^2}{c^2 - b^2} \implies B = \frac{\mu_0 i_0 (c^2 + x^2 - 2b^2)}{2\pi x (c^2 - b^2)}
$$

#### Region (d): $x > c$ (Outside the entire cable)

The loop encloses both currents in the same direction, so $i_{\text{net}} = i_0 + i_0 = 2i_0$:

$$
B(2\pi x) = \mu_0 (2i_0) \implies B = \frac{\mu_0 i_0}{\pi x}
$$

### 4. Cylindrical Cavity Inside a Solid Cylinder

**Intuition:** A cylinder with an off-axis cylindrical hole breaks circular symmetry, so you cannot draw a single Amperian loop around the cavity. Instead, use the **principle of superposition**: a solid cylinder (axis $O$) with a cavity (axis $O'$) carrying uniform current density $\vec{j}$ is mathematically identical to a **complete solid cylinder** with current density $+\vec{j}$ (axis $O$) plus a **smaller solid cylinder** filling the cavity with opposite current density $-\vec{j}$ (axis $O'$).

**Derivation:**
Let $P$ be any point inside the cavity. Using the vector formula $\vec{B} = \frac{\mu_0}{2}(\vec{j} \times \vec{r})$ for the field inside a uniform solid cylinder:

1. Field at $P$ due to the full cylinder (centered at $O$, current density $+\vec{j}$):

$$
\vec{B}_1 = \frac{\mu_0}{2}(\vec{j} \times \overrightarrow{OP})
$$

2. Field at $P$ due to the cavity-filling cylinder (centered at $O'$, current density $-\vec{j}$):

$$
\vec{B}_2 = \frac{\mu_0}{2}(-\vec{j} \times \overrightarrow{O'P}) = \frac{\mu_0}{2}(\vec{j} \times \overrightarrow{PO'})
$$

3. Adding the two fields by superposition:

$$
\vec{B} = \vec{B}_1 + \vec{B}_2 = \frac{\mu_0}{2}\vec{j} \times (\overrightarrow{OP} + \overrightarrow{PO'})
$$

$$
\vec{B} = \frac{\mu_0}{2}(\vec{j} \times \overrightarrow{OO'})
$$

Notice that $P$ cancels out completely! The magnetic field inside the cylindrical cavity is **completely uniform** in both magnitude and direction, depending only on $\vec{j}$ and the vector $\overrightarrow{OO'}$ joining the two axes.

### 5. Non-Uniform Current Density ($J = \alpha r$)

**Intuition:** When the current density is not constant for example, $J = \alpha r$ where $\alpha$ is a constant we can still use circular Amperian loops because the distribution is still cylindrically symmetric. The only extra step is integrating $J$ over thin concentric rings of area $dA = 2\pi r'\,dr'$ to find $I_{\text{enc}}$.

**Derivation:**
Consider a long cylindrical conductor of radius $R$ carrying current $I$ with $J = \alpha r$. The enclosed current within radius $r$ is:

$$
I_{\text{enc}} = \int J \, dA = \int (\alpha r')(2\pi r' \, dr')
$$

#### Case (i): Inside the conductor ($r < R$)

$$
I_{\text{enc}} = \int_0^r 2\pi \alpha r'^2 \, dr' = \frac{2\pi \alpha r^3}{3}
$$

Applying Ampere's law $\oint \vec{B} \cdot d\vec{s} = \mu_0 I_{\text{enc}}$:

$$
B_1(2\pi r) = \mu_0 \frac{2\pi \alpha r^3}{3} \implies B_1 = \frac{\alpha \mu_0 r^2}{3}
$$

Inside, the magnetic field grows parabolically ($B \propto r^2$).

#### Case (ii): Outside the conductor ($r > R$)

The entire current of the cylinder (radius $R$) is enclosed:

$$
I_{\text{enc}} = \int_0^R 2\pi \alpha r'^2 \, dr' = \frac{2\pi \alpha R^3}{3}
$$

Applying Ampere's law:

$$
B_2(2\pi r) = \mu_0 \frac{2\pi \alpha R^3}{3} \implies B_2 = \frac{\alpha \mu_0 R^3}{3r}
$$

**$B$ vs. $r$ Graph Summary:**
- For $0 \le r \le R$: $B$ rises parabolically ($B \propto r^2$) from $0$ to a peak of $\frac{\alpha \mu_0 R^2}{3}$ at $r = R$.
- For $r > R$: $B$ decreases hyperbolically ($B \propto \frac{1}{r}$).

### 6. Infinite Current Sheet

**Intuition:** Imagine an infinite flat sheet carrying current into the page with a uniform **linear current density** $j$ (measured in $\text{A/m}$, meaning current per unit width). By symmetry, the magnetic field above the sheet is uniform and points parallel to the sheet (say, to the right), while below the sheet it has the exact same magnitude and points in the opposite direction (to the left).

**Derivation:**
Consider a square Amperian loop $abcd$ of side $l$ straddling the sheet, with side $c \to d$ above the sheet, side $a \to b$ below the sheet, and sides $b \to c$ and $d \to a$ perpendicular to the sheet.

1. Evaluate the circulation around the closed loop $a \to b \to c \to d \to a$:

$$
\int_a^b \vec{B} \cdot d\vec{l} + \int_b^c \vec{B} \cdot d\vec{l} + \int_c^d \vec{B} \cdot d\vec{l} + \int_d^a \vec{B} \cdot d\vec{l} = \mu_0 i
$$

2. Along paths $b \to c$ and $d \to a$, $\vec{B} \perp d\vec{l}$, so:

$$
\int_b^c \vec{B} \cdot d\vec{l} = 0, \qquad \int_d^a \vec{B} \cdot d\vec{l} = 0
$$

3. Along paths $a \to b$ and $c \to d$, $\vec{B} \parallel d\vec{l}$ and $B$ is constant, so:

$$
\int_a^b \vec{B} \cdot d\vec{l} + \int_c^d \vec{B} \cdot d\vec{l} = Bl + Bl = 2Bl
$$

4. The current enclosed by the loop of width $l$ is $i = j l$. By Ampere's law:

$$
2Bl = \mu_0 (j l) \implies B = \frac{\mu_0 j}{2}
$$

Remarkably, the magnetic field due to an infinite current sheet is **uniform** and independent of distance from the sheet.

### 7. Long Ideal Solenoid

**Intuition:** A solenoid is a tightly wound helical coil of wire. For an **ideal long solenoid** ($r \ll L$) with $n$ turns per unit length carrying current $i$, the magnetic field in the central interior region is uniform and directed along the axis, while the field outside is negligible.

![Rectangular Amperian loop overlapping the windings of a long solenoid](assets/solenoid-ampere-law.webp)
*Figure: Rectangular Amperian loop used to evaluate the uniform magnetic field inside a long ideal solenoid.*

**Derivation via Ampere's Law:**
Choose a rectangular Amperian loop of length $l$ parallel to the solenoid axis, with one side of length $l$ inside the solenoid, the opposite side outside, and two sides perpendicular to the axis.
- Along the side inside the solenoid, $\vec{B}$ is parallel to $d\vec{l}$ and uniform, contributing $B l$.
- Along the two perpendicular sides, $\vec{B} \perp d\vec{l}$ (contributing $0$).
- Along the outer side, the field is negligible ($0$).
- The number of turns enclosed in length $l$ is $n l$, so the enclosed current is $I_e = n l i$.

Applying Ampere's law:

$$
B l = \mu_0 (n l i) \implies B = \mu_0 n i
$$

If the interior of the solenoid is filled with a material of relative permeability $\mu_r$, the field becomes:

$$
B = \mu_0 \mu_r n i
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Ampere's Circuital Law | $\oint \vec{B} \cdot d\vec{l} = \mu_0 i_{\text{enc}}$ | Circulation of $\vec{B}$ ($\text{T}\cdot\text{m}$); $i_{\text{enc}}$ is net enclosed current ($\text{A}$) |
| Symmetric Amperian Loop | $B L = \mu_0 I_e$ | $L$: tangential loop length ($\text{m}$); $I_e$: enclosed current ($\text{A}$) |
| Infinite Thin Straight Wire | $B = \frac{\mu_0 i}{2\pi R}$ | $R$: perpendicular distance from wire ($\text{m}$); $B$ in $\text{T}$ |
| Hollow Cylinder ($r < R$) | $B_{\text{in}} = 0$ | Zero field inside hollow core |
| Hollow Cylinder ($r \ge R$) | $B = \frac{\mu_0 I}{2\pi r}$ | Same as thin wire on axis; $r$ in $\text{m}$ |
| Solid Cylinder ($r \le R$, uniform $J$) | $B = \frac{\mu_0 I r}{2\pi R^2} = \frac{\mu_0 J r}{2}$ | Vector form: $\vec{B} = \frac{\mu_0}{2}(\vec{J} \times \vec{r})$; $J$ in $\text{A/m}^2$ |
| Solid Cylinder ($r \ge R$) | $B = \frac{\mu_0 I}{2\pi r}$ | Decays as $1/r$ outside |
| Cylindrical Cavity in Solid Cylinder | $\vec{B} = \frac{\mu_0}{2}(\vec{j} \times \overrightarrow{OO'})$ | Uniform field inside cavity; $\overrightarrow{OO'}$ connects axes |
| Non-Uniform Cylinder ($J = \alpha r$, $r < R$) | $B_1 = \frac{\alpha \mu_0 r^2}{3}$ | $\alpha$ in $\text{A/m}^3$; parabolic growth inside |
| Non-Uniform Cylinder ($J = \alpha r$, $r > R$) | $B_2 = \frac{\alpha \mu_0 R^3}{3r}$ | Decays as $1/r$ outside |
| Infinite Current Sheet | $B = \frac{\mu_0 j}{2}$ | $j$: linear current density ($\text{A/m}$); uniform field |
| Ideal Long Solenoid (interior) | $B = \mu_0 n i$ | $n$: turns per unit length ($\text{m}^{-1}$); $\mu_0 \mu_r n i$ with core |

---

## Common Mistakes and JEE Traps

1. **Assuming $\vec{B} = 0$ on a loop just because $i_{\text{enc}} = 0$:**
   - **Wrong:** "No current is enclosed by loop $L_3$, so $\vec{B} = 0$ everywhere on $L_3$."
   - **Right:** Only the *circulation* $\oint \vec{B} \cdot d\vec{l}$ is zero! External currents (like $I_1, I_2, I_3, I_4$) still produce a non-zero $\vec{B}$ on $L_3$, whose positive and negative $\vec{B} \cdot d\vec{l}$ contributions cancel around the closed loop.

2. **Confusing $B \propto r$ (solid cylinder) with $B_{\text{in}} = 0$ (hollow cylinder):**
   - **Wrong:** Using $B = \frac{\mu_0 I}{2\pi r}$ inside a solid or hollow cylinder.
   - **Right:** Inside a hollow cylinder, $B_{\text{in}} = 0$. Inside a solid cylinder with uniform $J$, $B \propto r$ ($B = \frac{\mu_0 I r}{2\pi R^2}$). Inside a non-uniform cylinder with $J = \alpha r$, $B \propto r^2$ ($B = \frac{\alpha \mu_0 r^2}{3}$).

3. **Forgetting the current direction in a coaxial cable:**
   - **Wrong:** Always subtracting the outer shell current from the inner wire current.
   - **Right:** Check whether the outer shell carries current in the *same* or *opposite* direction. In the worked example above, both carry $i_0$ in the same direction, so for $x > c$ the net enclosed current is $2i_0$ ($B = \frac{\mu_0 i_0}{\pi x}$), not zero.

4. **Using $B = \frac{\mu_0 j}{2}$ for a finite-width sheet or wrong units for $j$:**
   - **Wrong:** Treating $j$ as volume current density ($\text{A/m}^2$).
   - **Right:** For an infinite current sheet, $j$ is **linear current density** (current per unit width, in $\text{A/m}$), and $B = \frac{\mu_0 j}{2}$ holds for an infinite sheet.

---

## Quick Check (Try It Yourself)

### Question 1
A long, straight solid conductor of radius $R$ carries a steady current $I$ uniformly distributed over its cross-section. What is the ratio of the magnetic field at $r = \frac{R}{2}$ to the magnetic field at $r = 2R$?

<details>
<summary>Show Answer & Explanation</summary>

The ratio is $1 : 1$ (equal to $1$).

Inside the solid cylinder ($r \le R$), $B_{\text{in}} = \frac{\mu_0 I r}{2\pi R^2}$. At $r = \frac{R}{2}$:

$$
B_1 = \frac{\mu_0 I (R/2)}{2\pi R^2} = \frac{\mu_0 I}{4\pi R}
$$

Outside the solid cylinder ($r \ge R$), $B_{\text{out}} = \frac{\mu_0 I}{2\pi r}$. At $r = 2R$:

$$
B_2 = \frac{\mu_0 I}{2\pi (2R)} = \frac{\mu_0 I}{4\pi R}
$$

Therefore, $\frac{B_1}{B_2} = 1$.

</details>

### Question 2
A long solid cylinder of radius $R$ carries a non-uniform current density $J = \alpha r$, where $\alpha$ is a positive constant. At what distance $r$ from the axis is the magnetic field inside the cylinder equal to one-fourth of its maximum value at the surface $r = R$?

<details>
<summary>Show Answer & Explanation</summary>

The distance is $r = \frac{R}{2}$.

Inside the cylinder ($r < R$), $B_1(r) = \frac{\alpha \mu_0 r^2}{3}$. At the surface ($r = R$), the maximum field is:

$$B_{\max} = \frac{\alpha \mu_0 R^2}{3}$$

Setting $B_1(r) = \frac{1}{4} B_{\max}$:

$$\frac{\alpha \mu_0 r^2}{3} = \frac{1}{4} \left(\frac{\alpha \mu_0 R^2}{3}\right) \implies r^2 = \frac{R^2}{4} \implies r = \frac{R}{2}$$

</details>

### Question 3
A long solid cylinder carrying uniform current density $\vec{j}$ along its axis (center $O$) has a cylindrical cavity drilled parallel to the axis with center $O'$, where $OO' = d$. A student measures the magnetic field at two different points inside the cavity: one at $O'$ and one near the cavity wall. How do the two measurements compare?

<details>
<summary>Show Answer & Explanation</summary>

Both measurements are identical in magnitude and direction.

By superposition, the magnetic field at any point $P$ inside the cavity is:

$$\vec{B} = \frac{\mu_0}{2}(\vec{j} \times \overrightarrow{OO'})$$

Since this expression is independent of the position $P$ inside the cavity, the magnetic field is completely uniform throughout the cavity, with magnitude $B = \frac{\mu_0 j d}{2}$.

</details>

