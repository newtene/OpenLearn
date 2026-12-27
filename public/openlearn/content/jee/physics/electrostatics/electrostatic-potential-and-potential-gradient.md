## Introduction

When you carry a heavy backpack up a hill, your muscles do work against gravity, and that effort gets stored as gravitational potential energy. Moving an electric charge through an electric field works in almost the exact same way except instead of height, we track **electrostatic potential**, a single number at every point in space that tells us how much potential energy a unit positive charge would have there.

Why does this matter? Electric field $\vec{E}$ is a vector, which means adding contributions from multiple charges requires tracking $x$, $y$, and $z$ components separately. Electrostatic potential $V$, by contrast, is a **scalar** just a plain number (with a positive, negative, or zero sign) at each point. Once you know the potential everywhere in space, you can immediately find the electric field using the **potential gradient**, and you can compute the work done or the speed of a released particle using simple energy conservation.

**Prerequisites:** Before starting this lesson, you should be comfortable with Coulomb's law, the definition of electric field $\vec{E}$, basic integration, and partial derivatives (or slopes of graphs).

---

## Defining Electrostatic Potential

Imagine a region of space containing some stationary source charges. If we place a tiny positive test charge $q_0$ at a point, it possesses electrostatic potential energy $U$ due to its interaction with the source charges. However, $U$ depends on how big $q_0$ is. To describe the electrical environment of the source charges independently of the test charge, we divide $U$ by $q_0$.

### Potential as Energy per Unit Charge

The **electrostatic potential** $V$ at any point in an electric field is defined as the electrostatic potential energy per unit test charge:

$$
V = \frac{U}{q_0}
$$

Because potential energy $U$ is a scalar and charge $q_0$ is a scalar, electric potential $V$ is a **scalar quantity**. Its value at a point can be positive, negative, or zero.

- **SI Unit:** $\text{volt (V)} = \text{joule / coulomb (J/C)}$
- **Dimensional Formula:** $[M^1 L^2 T^{-3} I^{-1}]$
- **Superposition Principle:** Because potential is a scalar, the net potential at a point due to multiple charges is simply the algebraic sum of the individual potentials:

$$
V = V_1 + V_2 + V_3 + \dots
$$

### Potential Difference and Work Done

When a test charge $q_0$ moves from point $A$ to point $B$ in an electric field, the change in potential is the change in potential energy per unit charge. Relating this to the work done by the electrostatic force $\vec{F}_e = q_0\vec{E}$ gives the line-integral definition:

$$
\Delta V = V_B - V_A = \frac{\Delta U}{q_0} = -\int_A^B \vec{E} \cdot d\vec{l}
$$

We can also interpret potential physically through the work done by an **external agent**. The electric potential $V_P$ at a point $P$ is the work done by an external agent in slowly bringing a unit positive charge from a reference point (usually taken at infinity, where $V_\infty = 0$) to point $P$ without changing its kinetic energy ($\Delta K = 0$):

$$
V_P = \frac{(W_{\infty \to P})_{\text{ext}}}{q}\bigg|_{\Delta K = 0} = \frac{-(W_{\text{elec}})_{\infty \to P}}{q}
$$

When using this formula, always substitute both $W$ and $q$ with their proper signs. For a point charge $Q$ at the origin (with $V_\infty = 0$), integrating $-\int_\infty^r \vec{E}\cdot d\vec{r}$ gives the familiar point-charge potential:

$$
V = \frac{kQ}{r}, \quad \text{where } k = \frac{1}{4\pi\varepsilon_0}
$$

A positive source charge produces a positive potential everywhere (except at infinity), while a negative source charge produces a negative potential.

---

## Potential Gradient and Electric Field

Knowing how potential changes from point to point lets us recover the electric field. Think of potential as the elevation on a topographic map: the electric field points in the steepest "downhill" direction, and its strength equals how steep the slope is.

### The Gradient Relation

In an electric field, the rate of change of potential with distance is called the **potential gradient**. Potential gradient is a vector quantity whose direction is opposite to that of the electric field. Along any radial or coordinate direction $r$, the component of the electric field is:

$$
E_r = -\frac{dV}{dr}
$$

This relation gives another common SI unit for electric field: **volt per meter ($\text{V/m}$)**. On a $V$-$r$ graph, the negative of the slope equals the electric field intensity along that direction.

In three-dimensional Cartesian space where $V(x, y, z)$ depends on all three coordinates, we write the electric field vector using partial derivatives (the negative gradient of $V$):

$$
\vec{E} = -\nabla V = E_x\hat{i} + E_y\hat{j} + E_z\hat{k}
$$

where:

$$
E_x = -\frac{\partial V}{\partial x}, \quad E_y = -\frac{\partial V}{\partial y}, \quad E_z = -\frac{\partial V}{\partial z}
$$

### The Golden Rule of Potential Direction

Look at the minus sign in $E_r = -dV/dr$: if you move in the direction of $\vec{E}$ ($dr > 0$), then $dV = -E_r\,dr < 0$. This gives one of the most useful rules in electrostatics:

> **Potential always decreases in the direction of the electric field.**

### Uniform Electric Field and Special Cases

When the electric field $\vec{E}$ is uniform (constant in magnitude and direction), the integral $\Delta V = -\int_A^B \vec{E}\cdot d\vec{l}$ simplifies to a dot product:

![Uniform electric field lines between two parallel plates crossed perpendicularly by evenly spaced parallel equipotential lines](assets/equipotential-parallel-plates.webp)
*Figure: In a uniform electric field, equipotential surfaces are parallel planes perpendicular to the electric field lines.*

$$
V_B - V_A = -\vec{E} \cdot \vec{AB} = -|\vec{E}|\,|\vec{AB}|\cos\theta = -Ed
$$

Here, $d = |\vec{AB}|\cos\theta$ is the effective displacement (projection of $\vec{AB}$) along the direction of the electric field. In magnitude form, this is often written as:

$$
E = -\frac{\Delta V}{\Delta d}
$$

Two special cases appear constantly in problems:

### Case 1: Displacement Parallel to Uniform $\vec{E}$

If the line $AB$ is parallel to $\vec{E}$ and points in the same direction with separation $d$ ($\theta = 0^\circ$, $\cos 0^\circ = 1$):

$$
V_B - V_A = -Ed
$$

Point $A$ (upstream) is at a higher potential than point $B$ (downstream) by $Ed$.

### Case 2: Displacement Perpendicular to Uniform $\vec{E}$

If the line $AB$ is perpendicular to $\vec{E}$ ($\theta = 90^\circ$, $\cos 90^\circ = 0$):

$$
V_B - V_A = 0 \implies V_A = V_B
$$

Moving perpendicular to the electric field produces zero change in potential.

---

## Potential Due to Continuous Charge Distributions

To find the potential due to a continuous distribution of charge, we choose one of two strategies:

```mermaid
flowchart TD
    A["Need potential V of a continuous distribution?"] --> B{"Is the electric field E already simple and known?"}
    B -- "Yes (spheres, infinite sheet, infinite wire)" --> C["Integrate E directly: V = -∫ E · dr from ∞ to r"]
    B -- "No (rod, ring, arc)" --> D["Take a small charge element dq, find dV = k dq / r, and integrate V = ∫ dV"]
```

Let us derive the potential for the key continuous geometries step by step.

### 1. Finite Uniformly Charged Rod

Consider a thin rod of length $l$ carrying total charge $q$ uniformly distributed along its length. We want the potential at a point $P$ lying along the axis of the rod at a distance $r$ from its nearer end.

Take a small element of length $dx$ at a distance $x$ from $P$. The linear charge density is $\lambda = q/l$, so the charge on this element is $dq = \frac{q}{l}\,dx$. Since $V$ is a scalar, we integrate $dV = \frac{k\,dq}{x}$ from $x = r$ to $x = r + l$:

$$
V = \int_{x=r}^{x=r+l} \frac{k(q/l)\,dx}{x} = \frac{kq}{l}\left[\ln x\right]_r^{r+l} = \frac{kq}{l}\ln\left(\frac{l+r}{r}\right)
$$

### 2. Charged Ring at Its Center (Uniform and Non-Uniform)

Consider a circular ring of radius $R$ carrying total charge $q$. Every small element $dq$ on the ring lies at the exact same distance $R$ from the center. Therefore, the potential at the center due to $dq$ is $dV = \frac{k\,dq}{R}$. Summing over all elements:

$$
V = \int \frac{k\,dq}{R} = \frac{k}{R}\int dq = \frac{kq}{R}
$$

Notice that we never needed to assume the charge is uniformly distributed! Because potential is a scalar and every piece of the ring is at distance $R$ from the center, $V = \frac{kq}{R}$ holds for **both uniformly and non-uniformly charged rings**, where $q$ is the total net charge on the ring.

### 3. Uniformly Charged Half Ring at Its Center

By the exact same reasoning, every element $dq$ on a semicircular ring (half ring) of radius $R$ and total charge $q$ is at distance $R$ from the center. Since scalar potentials add without vector components cancelling:

$$
V_{\text{half ring at center}} = \frac{kq}{R}
$$

### 4. Charged Ring on Its Axis

Now consider a point $P$ on the central axis of a ring of radius $R$ and total charge $Q$, at a distance $x$ from the center. By the Pythagorean theorem, every element $dq$ on the ring is at the same distance $\sqrt{R^2 + x^2}$ from $P$. Integrating over the entire ring:

$$
V = \int dV = \int \frac{k\,dq}{\sqrt{R^2 + x^2}} = \frac{k}{\sqrt{R^2 + x^2}}\int dq = \frac{kQ}{\sqrt{R^2 + x^2}}
$$

Notice that at the center ($x = 0$), this smoothly reduces to $V = kQ/R$.

### 5. Uniformly Charged Hollow Sphere (Spherical Shell)

For a thin spherical shell of radius $R$ and total charge $Q$, the electric field is easy: $E = \frac{kQ}{r^2}$ outside ($r \ge R$) and $E = 0$ inside ($r < R$).

- **Outside the shell ($r \ge R$):** Integrating $V = -\int_\infty^r \frac{kQ}{r^2}\,dr$ gives the same potential as a point charge at the center:

$$
V_{\text{out}} = \frac{kQ}{r} \quad (r \ge R)
$$

- **Inside the shell ($r \le R$):** Because $E = 0$ everywhere inside, no work is done moving a test charge inside the shell. Thus, the potential is constant throughout the interior and equals the potential at the surface ($r = R$):

$$
V_{\text{in}} = \frac{kQ}{R} \quad (r \le R)
$$

### 6. Uniformly Charged Solid Non-Conducting Sphere

Consider a solid sphere of radius $R$ and total charge $Q$ distributed uniformly throughout its volume. Outside ($r \ge R$), the electric field is again $E = kQ/r^2$, so:

$$
V = \frac{kQ}{r} \quad (r \ge R)
$$

Inside ($r \le R$), the electric field is radial and proportional to $r$: $E = \frac{kQr}{R^3}$. Using $V = -\int_\infty^r \vec{E}\cdot d\vec{r}$ in two steps from $\infty$ to the surface $R$, and then from $R$ to $r$:

$$
V = -\int_\infty^R \frac{kQ}{r'^2}\,dr' - \int_R^r \frac{kQr'}{R^3}\,dr' = \frac{kQ}{R} - \frac{kQ}{2R^3}(r^2 - R^2)
$$

Combining the terms over a common denominator $2R^3$:

$$
V = \frac{kQ}{2R^3}(3R^2 - r^2) \quad (r \le R)
$$

At the center ($r = 0$), the potential reaches its maximum value $V_{\text{center}} = \frac{3kQ}{2R} = 1.5\,V_{\text{surface}}$.

---

## Equipotential Surfaces

![Concentric circular equipotential lines around a positive point charge with radial electric field lines pointing outward](assets/equipotential-point-charge.webp)
*Figure: Equipotential surfaces around a point charge form concentric spheres everywhere perpendicular to the radial electric field lines.*

### Definition

If the electric potential of a surface (either an imaginary mathematical surface or the physical surface of a conductor) is the same at every point on it, it is called an **equipotential surface**.

### Three Key Properties

1. **Zero Work Along the Surface:** When a charge $q$ is moved from one point $A$ to another point $B$ on the same equipotential surface, $V_A = V_B$, so the work done against electrostatic forces is:

$$
W_{\text{ext}} = q(V_B - V_A) = 0
$$

2. **Electric Field Is Always Perpendicular:** For any small displacement $d\vec{l}$ along an equipotential surface, $dV = -\vec{E}\cdot d\vec{l} = 0$. Since neither $\vec{E}$ nor $d\vec{l}$ is zero in general, $\cos\theta = 0$, meaning $\vec{E}$ is always perpendicular to the equipotential surface at every point.
3. **Equipotential Surfaces Never Intersect:** Two equipotential surfaces with different potentials can never cross each other. If they did, the intersection point would simultaneously have two different values of potential (and two different normal directions for $\vec{E}$), which is physically impossible.

### Common Shapes of Equipotential Surfaces

| Charge Distribution | Shape of Equipotential Surfaces | Reason |
| :--- | :--- | :--- |
| Point charge $q$ | Concentric spheres centered at $q$ | $V = kq/r$ depends only on radial distance $r$ |
| Infinite line charge $\lambda$ | Coaxial cylinders around the line | $V$ depends only on perpendicular distance $r$ from the axis |
| Uniform electric field / large charged sheet | Parallel planes perpendicular to $\vec{E}$ | $\Delta V = -Ed$ depends only on coordinate along $\vec{E}$ |

---

## Progressive Worked Examples

### Example 1: Work Done Shifting a Charge

A $1\ \mu\text{C}$ charge is shifted from point $A$ to point $B$, and the work done by an external force against electrostatic forces is $40\ \mu\text{J}$. Find the potential difference $V_A - V_B$.

**Idea / Strategy:** Relate external work directly to potential difference using $(W_{AB})_{\text{ext}} = q(V_B - V_A)$, keeping track of the order of $A$ and $B$.

1. Write the work-potential relation:

$$
(W_{AB})_{\text{ext}} = q(V_B - V_A)
$$

2. Substitute $q = 1\ \mu\text{C}$ and $(W_{AB})_{\text{ext}} = 40\ \mu\text{J}$:

$$
40\ \mu\text{J} = (1\ \mu\text{C})(V_B - V_A) \implies V_B - V_A = 40\text{ V}
$$

3. Reverse the sign to find $V_A - V_B$:

$$
V_A - V_B = -40\text{ V}
$$

---

### Example 2: Potential Difference in a Uniform Field ($E = 5\text{ N/C}$)

A uniform electric field of intensity $5\text{ N/C}$ is present in the positive $x$-direction. Find the potential difference $V_B - V_A$ between points $A(0\text{ m}, 2\text{ m})$ and $B(5\text{ m}, 3\text{ m})$.

**Idea / Strategy:** Use $V_B - V_A = -\vec{E}\cdot \vec{AB}$, where $\vec{AB} = \vec{r}_B - \vec{r}_A$.

1. Express the electric field and displacement vectors:

$$
\vec{E} = 5\hat{i}\text{ N/C}, \quad \vec{AB} = (5 - 0)\hat{i} + (3 - 2)\hat{j} = (5\hat{i} + \hat{j})\text{ m}
$$

2. Compute the dot product:

$$
V_B - V_A = -\vec{E} \cdot \vec{AB} = -(5\hat{i}) \cdot (5\hat{i} + \hat{j}) = -25\text{ V}
$$

Notice that the $y$-displacement ($2\text{ m}$ to $3\text{ m}$) is perpendicular to $\vec{E}$ and contributes nothing to the potential difference.

---

### Example 3: Ordering Potentials in a Uniform Field ($E = 20\text{ N/C}$)

In a uniform electric field $E = 20\text{ N/C}$ pointing to the right, points $A$, $B$, $C$, and $D$ are arranged such that:
- $B$ is $2\text{ cm}$ to the right of $A$ along the field,
- $C$ has a horizontal projection of $2\text{ cm}$ to the right of $B$ along the field,
- $D$ lies directly above $C$ along a line perpendicular to the field.

Find $V_A - V_B$, $V_B - V_C$, $V_C - V_A$, $V_D - V_C$, $V_A - V_D$, and arrange the potentials in decreasing order.

**Idea / Strategy:** Apply $|\Delta V| = E\,\Delta d$ using only the projection $\Delta d$ along $\vec{E}$, and use the rule that potential decreases in the direction of $\vec{E}$.

1. Between $A$ and $B$, $\Delta d = 2\text{ cm} = 2 \times 10^{-2}\text{ m}$ along $\vec{E}$, so $V_A > V_B$:

$$
V_A - V_B = 20 \times (2 \times 10^{-2}) = 0.4\text{ V}
$$

2. Between $B$ and $C$, the effective distance along $\vec{E}$ is $\Delta d = 2\text{ cm} = 2 \times 10^{-2}\text{ m}$, so $V_B > V_C$:

$$
V_B - V_C = 20 \times (2 \times 10^{-2}) = 0.4\text{ V}
$$

3. Between $C$ and $A$, the total distance along $\vec{E}$ is $4\text{ cm} = 4 \times 10^{-2}\text{ m}$ with $A$ upstream:

$$
V_C - V_A = -20 \times (4 \times 10^{-2}) = -0.8\text{ V}
$$

4. Between $D$ and $C$, the displacement is perpendicular to $\vec{E}$, so $\Delta d = 0$:

$$
V_D - V_C = 20 \times 0 = 0\text{ V} \implies V_D = V_C
$$

5. Between $A$ and $D$, the effective distance along $\vec{E}$ is $4\text{ cm} = 4 \times 10^{-2}\text{ m}$:

$$
V_A - V_D = 20 \times (4 \times 10^{-2}) = 0.8\text{ V}
$$

6. Combining these, the order of potentials is:

$$
V_A > V_B > V_C = V_D
$$

---

### Example 4: Potential Difference Between Two Charged Rings

Two coaxial rings have centers $A$ and $B$ separated by distance $R$. Ring 1 (centered at $A$) has radius $R$ and charge $+Q$. Ring 2 (centered at $B$) has radius $2R$ and charge $-\sqrt{5}Q$. Find the potential difference $V_A - V_B$.

**Idea / Strategy:** Use the scalar superposition principle: $V_A$ is the sum of the self-potential at the center of Ring 1 and the axial potential due to Ring 2 at distance $x = R$.

1. Calculate $V_A$ (point $A$ is at the center of Ring 1, and at axial distance $x = R$ from Ring 2 of radius $2R$):

$$
V_A = \frac{kQ}{R} + \frac{k(-\sqrt{5}Q)}{\sqrt{(2R)^2 + R^2}} = \frac{kQ}{R} - \frac{k\sqrt{5}Q}{\sqrt{5}R} = \frac{kQ}{R} - \frac{kQ}{R} = 0
$$

2. Calculate $V_B$ (point $B$ is at the center of Ring 2, and at axial distance $x = R$ from Ring 1 of radius $R$):

$$
V_B = \frac{k(-\sqrt{5}Q)}{2R} + \frac{kQ}{\sqrt{R^2 + R^2}} = \frac{kQ}{R}\left(\frac{1}{\sqrt{2}} - \frac{\sqrt{5}}{2}\right)
$$

3. Subtract to find $V_A - V_B$:

$$
V_A - V_B = 0 - \frac{kQ}{R}\left(\frac{1}{\sqrt{2}} - \frac{\sqrt{5}}{2}\right) = \frac{kQ}{R}\left(\frac{\sqrt{5}}{2} - \frac{1}{\sqrt{2}}\right)
$$

---

### Example 5: Speed of a Charge Released from a Ring's Center

A point charge $q_0$ of mass $m$ (with $Qq_0 > 0$) is placed at the center of a uniformly charged ring of total charge $Q$ and radius $R$. If $q_0$ is slightly displaced with negligible force along the axis of the ring, find its speed when it reaches a large distance.

**Idea / Strategy:** Only the conservative electrostatic force acts on $q_0$, so apply conservation of mechanical energy (or work-energy theorem) between the center $C$ and infinity.

1. At the center $C$, the potential due to the ring is $V_C = \frac{kQ}{R}$, and the charge starts from rest ($K_i = 0$).
2. At a large distance ($\infty$), the potential is $V_\infty = 0$ and kinetic energy is $K_f = \frac{1}{2}mv^2$.
3. By the work-energy theorem, $W_{\text{elec}} = \Delta K$:

$$
(W_{\text{elec}})_{C \to \infty} = q_0(V_C - V_\infty) = q_0\left(\frac{kQ}{R} - 0\right) = \frac{kQq_0}{R}
$$

4. Equating to $\Delta K = \frac{1}{2}mv^2 - 0$:

$$
\frac{1}{2}mv^2 = \frac{kQq_0}{R} \implies v = \sqrt{\frac{2kQq_0}{mR}}
$$

---

### Example 6: Concentric Spherical Shells and Outer-Charge Independence

Two concentric spherical shells of radii $R_1$ and $R_2$ ($R_2 > R_1$) carry uniformly distributed charges $Q_1$ and $Q_2$ respectively.
(a) Find the potential at the center $A$, on the smaller shell $B$, on the larger shell $C$, and in all three radial regions ($r \le R_1$, $R_1 \le r \le R_2$, $r \ge R_2$).
(b) Prove that for two hollow concentric non-conducting spheres of radii $a$ and $b$ ($a > b$) with charges $Q_a$ and $Q_b$, the potential difference between them is independent of the outer charge $Q_a$.

**Idea / Strategy:** Superpose the hollow-sphere potential formulas ($V_{\text{in}} = kQ/R$ and $V_{\text{out}} = kQ/r$) for each shell independently.

**Part (a):**
1. For $r \le R_1$ (which includes center $A$ and surface $B$ of the smaller shell), the point lies inside both shells:

$$
V_A = V_B = V(r \le R_1) = \frac{kQ_1}{R_1} + \frac{kQ_2}{R_2}
$$

2. For $R_1 \le r \le R_2$, the point is outside the inner shell and inside the outer shell:

$$
V(R_1 \le r \le R_2) = \frac{kQ_1}{r} + \frac{kQ_2}{R_2}
$$

3. At surface $C$ ($r = R_2$) and for $r \ge R_2$, the point is outside (or on) both shells:

$$
V_C = \frac{kQ_1}{R_2} + \frac{kQ_2}{R_2}, \quad V(r \ge R_2) = \frac{kQ_1}{r} + \frac{kQ_2}{r}
$$

**Part (b):**
1. Write the potentials of the inner sphere (radius $b$) and outer sphere (radius $a > b$):

$$
V_{\text{inner}} = \frac{kQ_b}{b} + \frac{kQ_a}{a}, \quad V_{\text{outer}} = \frac{kQ_b}{a} + \frac{kQ_a}{a}
$$

2. Subtract to find the potential difference:

$$
\Delta V = V_{\text{inner}} - V_{\text{outer}} = \left(\frac{kQ_b}{b} + \frac{kQ_a}{a}\right) - \left(\frac{kQ_b}{a} + \frac{kQ_a}{a}\right) = kQ_b\left(\frac{1}{b} - \frac{1}{a}\right)
$$

Because the $\frac{kQ_a}{a}$ term cancels out completely, $\Delta V$ is **independent of the charge $Q_a$ on the outer sphere**. Giving extra charge to the outer sphere shifts both $V_{\text{inner}}$ and $V_{\text{outer}}$ by the same constant, so there is **no change** in the potential difference.

---

### Example 7: Electric Field from Tilted Equipotential Surfaces

Parallel equipotential surfaces in the $xy$-plane are tilted at an angle of $37^\circ$ to the positive $x$-axis and cross the $x$-axis at $x = 10\text{ cm}, 20\text{ cm}, 30\text{ cm}, 40\text{ cm}$, with potential increasing from left to right by $\Delta V = 60\text{ V}$ between adjacent surfaces. Find the magnitude and direction of the electric field.

**Idea / Strategy:** The electric field is perpendicular to the equipotential surfaces, points toward decreasing potential, and has magnitude $|\vec{E}| = \Delta V / \Delta d$, where $\Delta d$ is the perpendicular distance between adjacent surfaces.

1. Find the perpendicular distance $\Delta d$ between two adjacent surfaces separated by $\Delta x = 10\text{ cm}$ along the $x$-axis:

$$
\Delta d = \Delta x \sin 37^\circ = (10 \times 10^{-2}\text{ m}) \times \frac{3}{5} = 0.06\text{ m}
$$

2. Calculate the magnitude of the electric field:

$$
|\vec{E}| = \frac{\Delta V}{\Delta d} = \frac{60\text{ V}}{0.06\text{ m}} = 1000\text{ V/m}
$$

3. Determine the direction: $\vec{E}$ must be perpendicular to the surfaces (which are at $37^\circ$ to the $+x$-axis). Of the two perpendicular directions ($37^\circ - 90^\circ = -53^\circ$ pointing down-right toward higher potential, or $37^\circ + 90^\circ = 127^\circ$ pointing up-left toward lower potential), potential decreases in the direction of $\vec{E}$. Therefore, $\vec{E}$ has magnitude **$1000\text{ V/m}$** making an angle of **$127^\circ$ with the positive $x$-axis**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Electric Potential | $V = U / q_0 = (W_{\infty \to P})_{\text{ext}} / q$ | Scalar potential energy per unit charge; $\text{V}$ ($\text{J/C}$) |
| Potential Difference | $V_B - V_A = -\int_A^B \vec{E}\cdot d\vec{l}$ | Negative line integral of $\vec{E}$; $\text{V}$ |
| Field from Potential | $\vec{E} = -\nabla V$, $E_r = -dV/dr$ | Negative potential gradient; $\text{V/m}$ or $\text{N/C}$ |
| Uniform Field $\Delta V$ | $V_B - V_A = -\vec{E}\cdot \vec{AB} = -Ed$ | $d$ is displacement along $\vec{E}$; $\text{V}$ |
| Finite Charged Rod (axial) | $V = \frac{kq}{l}\ln\left(\frac{l+r}{r}\right)$ | Distance $r$ from near end of rod of length $l$; $\text{V}$ |
| Ring / Half Ring (center) | $V = \frac{kq}{R}$ | Valid for uniform and non-uniform charge; $\text{V}$ |
| Ring (on axis) | $V = \frac{kQ}{\sqrt{R^2 + x^2}}$ | Distance $x$ along axis from center; $\text{V}$ |
| Hollow Sphere | $V_{\text{in}} = \frac{kQ}{R}\ (r \le R),\ V_{\text{out}} = \frac{kQ}{r}\ (r \ge R)$ | Constant inside, point-charge outside; $\text{V}$ |
| Solid Sphere (uniform) | $V_{\text{in}} = \frac{kQ}{2R^3}(3R^2 - r^2)\ (r \le R),\ V_{\text{out}} = \frac{kQ}{r}\ (r \ge R)$ | Parabolic inside, $1/r$ outside; $\text{V}$ |

---

## Common Mistakes and JEE Traps

- **Wrong:** Thinking $V = kq/R$ at the center of a ring only works if the charge is uniformly distributed.  
  **Right:** Because potential is a scalar and every element $dq$ is at the same distance $R$ from the center, $V = kq/R$ holds even for a **non-uniformly charged ring** or **half ring**.

- **Wrong:** Using the straight-line distance $AB$ instead of the perpendicular distance $\Delta d$ between tilted equipotential surfaces in $E = \Delta V / \Delta d$.  
  **Right:** Always project the separation onto the direction perpendicular to the equipotential surfaces ($\Delta d = \Delta x \sin\theta$), and remember that $\vec{E}$ points toward **decreasing** potential.

- **Wrong:** Assuming the potential inside a uniformly charged solid sphere is constant like a hollow sphere.  
  **Right:** Only a **hollow sphere** (or conductor) has $E = 0$ and constant potential inside. A uniformly charged **solid non-conducting sphere** has $E \propto r$ inside, so $V(r) = \frac{kQ}{2R^3}(3R^2 - r^2)$ increases toward the center, reaching $\frac{3kQ}{2R}$ at $r = 0$.

- **Wrong:** Forgetting the sign of $q$ or $W$ in $(W_{AB})_{\text{ext}} = q(V_B - V_A)$, or mixing up $V_B - V_A$ with $V_A - V_B$.  
  **Right:** External work from $A$ to $B$ is always $q(V_{\text{final}} - V_{\text{initial}}) = q(V_B - V_A)$.

---

## Quick Check (Try It Yourself)

1. A charge of $2\ \mu\text{C}$ is moved slowly by an external agent from point $A$ (potential $15\text{ V}$) to point $B$ (potential $35\text{ V}$). How much work is done by the external agent, and how much by the electric field?

<details>
<summary>Show Answer & Explanation</summary>

The external work is $(W_{AB})_{\text{ext}} = q(V_B - V_A) = (2 \times 10^{-6}\text{ C})(35\text{ V} - 15\text{ V}) = 40\ \mu\text{J}$. Since $\Delta K = 0$, the work done by the electric field is the negative of the external work:

$$(W_{AB})_{\text{elec}} = -40\ \mu\text{J}$$

</details>

2. A semicircular arc of radius $R$ carries a non-uniform positive charge whose total value is $Q$. What is the electric potential at the center of curvature of the arc?

<details>
<summary>Show Answer & Explanation</summary>

Every infinitesimal element $dq$ on the semicircular arc is at the same distance $R$ from the center. Because electric potential is a scalar, we integrate directly without vector components:

$$V = \int \frac{k\,dq}{R} = \frac{kQ}{R}$$

</details>

3. Two concentric thin spherical shells of radii $a$ and $b$ ($a > b$) carry charges $Q_a$ and $Q_b$. If an extra charge $+q$ is added to the outer shell of radius $a$, by how much does the potential difference $V_b - V_a$ change?

<details>
<summary>Show Answer & Explanation</summary>

Adding $+q$ to the outer shell increases the potential of **both** the inner shell and the outer shell by the exact same amount $\frac{kq}{a}$. Therefore, the potential difference $V_b - V_a = kQ_b\left(\frac{1}{b} - \frac{1}{a}\right)$ changes by **$0$** (it remains completely unchanged).

</details>

