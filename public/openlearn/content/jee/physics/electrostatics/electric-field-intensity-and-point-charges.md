## Introduction

Imagine placing a small compass needle on a table: even without touching anything, it swings to point in a specific direction because of the invisible magnetic influence filling the room. In electrostatics, an electric charge creates a similar invisible influence in the space around it an **electric field**. Understanding electric field intensity lets us map out the electrical environment created by any arrangement of charges and immediately predict the force that another charge will feel at any location.

Before diving in, make sure you are comfortable with **Coulomb's law** for the electrostatic force between two point charges, basic **vector addition**, and **unit vectors** ($\hat{i}, \hat{j}, \hat{k}$) in three dimensions.

---

## What Is an Electric Field and Electric Field Intensity?

An **electric field** is the region in space in which a charged particle experiences an electric force. Specifically, an **electrostatic field** is the region around a charged particle or charged body in which, if another charge is placed, it experiences an electrostatic force.

To measure how strong this field is at a particular point and which way it pushes we imagine placing a tiny positive charge, called a **test charge** ($q_0$), at that point and measuring the force $\vec{F}$ acting on it. **Electric field intensity** ($\vec{E}$) at a point is defined as the electrostatic force experienced by a unit positive point charge, both in magnitude and direction:

$$
\vec{E} = \frac{\vec{F}}{q_0}
$$

### Why the Test Charge Must Be Tiny (Test Charge Disturbance)

In theory, $\vec{E}$ is a property of the **source charges** alone. Practically, however, if the test charge $q_0$ is not sufficiently small, it will exert its own force on the source charges, shifting their positions or altering the charge distribution on the source. That modifies the very field we are trying to measure!

Consider a positively charged ball hanging from a long silk thread. Suppose we want to measure $\vec{E}$ at a point $P$ in the same horizontal plane as the hanging ball by placing a positive test charge $q_0$ at $P$ and measuring $F/q_0$. Because $q_0$ and the hanging ball both carry positive charge, $q_0$ repels the suspended ball, pushing it farther away from $P$. As a result, the force $F$ decreases, and the measured value is smaller than the true undisturbed field:

$$
E_{\text{measured}} = \frac{F}{q_0} < E_{\text{actual}}
$$

To avoid disturbing the source charge distribution, $q_0$ must be made vanishingly small.

---

## Physical Significance of the Electric Field

You might wonder why we introduce the electric field at all when Coulomb's law and the superposition principle already let us compute the force on any charge directly.

In **electrostatics**, the electric field is a convenient though not strictly necessary way of characterizing the electrical environment of a system of charges. A **field** in physics is a quantity defined at every point in space that may vary from point to point. At any location around a system of charges, $\vec{E}$ tells you the force a unit positive test charge would experience if placed there without disturbing the system. It is a characteristic of the source charges alone and is independent of the test charge.

The true physical significance of the electric field emerges when we move beyond electrostatics to **time-dependent electromagnetic phenomena**. Suppose two distant charges $q_1$ and $q_2$ are in accelerated motion. Because the maximum speed with which any signal or information can travel from one point to another is the speed of light $c$, any change in the motion of $q_1$ cannot affect $q_2$ instantaneously there is always a time delay between the cause (motion of $q_1$) and the effect (force on $q_2$).

The field picture explains this naturally: the accelerated motion of $q_1$ produces **electromagnetic waves**, which propagate outward at speed $c$, reach $q_2$, and exert a force on it. Even though electric and magnetic fields are detected only through the forces they exert on charges, they are real **physical entities**, not mere mathematical constructs. First introduced by Faraday, fields have their own independent dynamics and can **transport energy**: a time-dependent source switched on briefly and then turned off leaves behind propagating electromagnetic fields carrying energy through space.

---

## Properties of Electric Field Intensity

### Vector Nature and Direction

Electric field intensity $\vec{E}$ is a **vector quantity**. Its direction at any point is the same as the direction of the force experienced by a positive charge placed at that point. Consequently, the electric field due to a **positive charge** always points **away** from it, while the electric field due to a **negative charge** always points **towards** it.

![Electric field around an isolated positive point charge pointing outward and an isolated negative point charge pointing inward](assets/point-charge-field-direction.webp)
*Figure: Comparison of the electric field around an isolated positive point charge (pointing radially outward) and an isolated negative point charge (pointing radially inward).*

### SI Unit and Dimensional Formula

From $\vec{E} = \vec{F}/q_0$, the SI unit of electric field intensity is **Newton per Coulomb** ($\text{N/C}$). We can derive its dimensional formula step by step from force ($[F] = [M L T^{-2}]$) and charge ($[q] = [\text{Current} \times \text{Time}] = [A T]$):

$$
[E] = \frac{[F]}{[q]} = \frac{[M L T^{-2}]}{[A T]} = [M L T^{-3} A^{-1}]
$$

### Force on Any Charge in an Electric Field

Once $\vec{E}$ at a point is known, the electric force on any charge $q$ placed at that point is:

$$
\vec{F} = q\vec{E}
$$

For a **positive** charge ($q > 0$), $\vec{F}$ points in the **same direction** as $\vec{E}$. For a **negative** charge ($q < 0$), $\vec{F}$ points in the **opposite direction** to $\vec{E}$.

### Superposition Principle

Electric field intensity obeys the **superposition principle**: the net electric field intensity at a point due to a system of charges is the vector sum of the electric field intensities produced by each individual point charge at that point:

$$
\vec{E} = \vec{E}_1 + \vec{E}_2 + \vec{E}_3 + \dots
$$

### Dependence Only on Source Charges

The electric field at a point is produced entirely by the source charges. Unless we change or disturb the distribution of the source charges, $\vec{E}$ at that point remains fixed regardless of what test charge we later place there.

---

## Electric Field Due to a Point Charge in Vector Form

To find the electric field intensity at a point due to a single point charge $Q$, imagine placing a positive test charge $q_0$ at a position vector $\vec{r}$ relative to $Q$. By Coulomb's law (in vacuum or air, where $\varepsilon_r \approx 1$), the force on $q_0$ is:

![Point charge q placed in the electric field produced by source charge Q](assets/point-charge-in-electric-field.webp)
*Figure: A test charge q placed at a distance from a source charge Q experiences an electric field directed along the displacement vector from Q to q.*

$$
\vec{F} = \frac{1}{4\pi\varepsilon_0} \frac{Q q_0}{|\vec{r}|^3} \vec{r} = \frac{k Q q_0}{|\vec{r}|^3} \vec{r}
$$

where $k = \frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N m}^2\text{C}^{-2}$. Dividing both sides by $q_0$ gives the electric field intensity due to the point charge $Q$:

$$
\vec{E} = \frac{k Q}{|\vec{r}|^3} \vec{r} = \frac{k Q}{|\vec{r}|^2} \hat{r}
$$

Here, $\vec{r}$ is the **position vector of the field point with respect to the source charge** ($\vec{r} = \vec{r}_{\text{point}} - \vec{r}_{\text{source}}$), $\hat{r} = \vec{r}/|\vec{r}|$ is the unit vector along $\vec{r}$, and $Q$ must always be substituted **with its sign**.

---

## Worked Examples

### Example 1: Finding Field from Force and Reusing It for a New Charge

The electrostatic force experienced by a $-3\text{ }\mu\text{C}$ charge placed at point $P$ due to a system $S$ of fixed point charges is $\vec{F} = (21\hat{i} + 9\hat{j})\text{ }\mu\text{N}$.

1. Find the electric field intensity at point $P$ due to $S$.
2. If the $-3\text{ }\mu\text{C}$ charge is removed and a $+2\text{ }\mu\text{C}$ charge is placed at $P$, find the force experienced by it.

**Idea / Strategy:** Use $\vec{F} = q\vec{E}$ with the sign of $q$ to extract $\vec{E}$ at $P$. Since the fixed source charges in $S$ are undisturbed, $\vec{E}$ at $P$ stays the same when we swap the test charge.

**Step 1: Find $\vec{E}$ at point $P$**

Substitute $q = -3\text{ }\mu\text{C} = -3 \times 10^{-6}\text{ C}$ and $\vec{F} = (21\hat{i} + 9\hat{j}) \times 10^{-6}\text{ N}$ into $\vec{F} = q\vec{E}$:

$$
\vec{E} = \frac{\vec{F}}{q} = \frac{(21\hat{i} + 9\hat{j}) \times 10^{-6}}{-3 \times 10^{-6}} = (-7\hat{i} - 3\hat{j})\text{ N/C}
$$

**Step 2: Find the force $\vec{F}'$ on the $+2\text{ }\mu\text{C}$ charge**

Since the source charges are undisturbed, $\vec{E}$ at $P$ is unchanged:

$$
\vec{F}' = q'\vec{E} = (+2\text{ }\mu\text{C})(-7\hat{i} - 3\hat{j})\text{ N/C} = (-14\hat{i} - 6\hat{j})\text{ }\mu\text{N}
$$

---

### Example 2: 3D Position Vector Electric Field Calculation

Find the electric field intensity at point $A(0, 1\text{ m}, 2\text{ m})$ due to a point charge $Q = -20\text{ }\mu\text{C}$ situated at point $B(2\text{ m}, 0, 1\text{ m})$.

**Idea / Strategy:** Compute the displacement vector $\vec{r}$ from the source charge ($B$) to the field point ($A$), find its magnitude $|\vec{r}|$, and apply the vector formula $\vec{E} = \frac{kQ}{|\vec{r}|^3}\vec{r}$ with $Q$ substituted with its negative sign.

**Step 1: Find the position vector $\vec{r}$ of $A$ with respect to $B$**

$$
\vec{r} = \vec{r}_A - \vec{r}_B = (0 - 2)\hat{i} + (1 - 0)\hat{j} + (2 - 1)\hat{k} = (-2\hat{i} + \hat{j} + \hat{k})\text{ m}
$$

**Step 2: Find the magnitude $|\vec{r}|$**

$$
|\vec{r}| = \sqrt{(-2)^2 + (1)^2 + (1)^2} = \sqrt{4 + 1 + 1} = \sqrt{6}\text{ m}
$$

So $|\vec{r}|^3 = (\sqrt{6})^3 = 6\sqrt{6}\text{ m}^3$.

**Step 3: Substitute into $\vec{E} = \frac{kQ}{|\vec{r}|^3}\vec{r}$**

Using $k = 9 \times 10^9\text{ N m}^2\text{C}^{-2}$ and $Q = -20 \times 10^{-6}\text{ C}$:

$$
\vec{E} = \frac{9 \times 10^9 \times (-20 \times 10^{-6})}{6\sqrt{6}} (-2\hat{i} + \hat{j} + \hat{k})
$$

$$
\vec{E} = -\frac{180 \times 10^3}{6\sqrt{6}} (-2\hat{i} + \hat{j} + \hat{k}) = -\frac{30 \times 10^3}{\sqrt{6}} (-2\hat{i} + \hat{j} + \hat{k})\text{ N/C}
$$

Rationalizing $\frac{30}{\sqrt{6}} = 5\sqrt{6}$:

$$
\vec{E} = -5\sqrt{6} \times 10^3 (-2\hat{i} + \hat{j} + \hat{k})\text{ N/C}
$$

---

### Example 3: Electric Field at Axial and Equatorial Points C and D

Two point charges $+2\text{ }\mu\text{C}$ and $-2\text{ }\mu\text{C}$ are placed at points $A(-\sqrt{2}, 0)$ and $B(\sqrt{2}, 0)$, respectively (all coordinates in meters). Find the electric field intensity at:

1. Axial point $C(2\sqrt{2}, 0)$
2. Equatorial point $D(0, \sqrt{2})$

**Idea / Strategy:** Use the superposition principle $\vec{E}_{\text{net}} = \vec{E}_A + \vec{E}_B$. At each point, determine the direction of $\vec{E}_A$ (away from $+2\text{ }\mu\text{C}$) and $\vec{E}_B$ (towards $-2\text{ }\mu\text{C}$), then add them as vectors.

**Part 1: Electric field at axial point $C(2\sqrt{2}, 0)$**

- Distance from $A(-\sqrt{2}, 0)$ to $C(2\sqrt{2}, 0)$ is $r_A = 2\sqrt{2} - (-\sqrt{2}) = 3\sqrt{2}\text{ m}$. Because $A$ holds $+2\text{ }\mu\text{C}$, $\vec{E}_A$ points away from $A$, along $+\hat{i}$.
- Distance from $B(\sqrt{2}, 0)$ to $C(2\sqrt{2}, 0)$ is $r_B = 2\sqrt{2} - \sqrt{2} = \sqrt{2}\text{ m}$. Because $B$ holds $-2\text{ }\mu\text{C}$, $\vec{E}_B$ points towards $B$, along $-\hat{i}$.

Since $r_B < r_A$ and both charges have magnitude $2\text{ }\mu\text{C}$, we have $E_B > E_A$. Thus $\vec{E}_{\text{net}}$ points along the negative $x$-axis ($-\hat{i}$):

$$
E_{\text{net}} = E_B - E_A = \frac{k(2\text{ }\mu\text{C})}{(\sqrt{2})^2} - \frac{k(2\text{ }\mu\text{C})}{(3\sqrt{2})^2}
$$

Substitute $k = 9 \times 10^9\text{ N m}^2\text{C}^{-2}$ and $2\text{ }\mu\text{C} = 2 \times 10^{-6}\text{ C}$:

$$
E_{\text{net}} = \frac{9 \times 10^9 \times 2 \times 10^{-6}}{2} - \frac{9 \times 10^9 \times 2 \times 10^{-6}}{18} = 9000 - 1000 = 8000\text{ N/C}
$$

$$
\vec{E}_C = 8000(-\hat{i})\text{ N/C}
$$

**Part 2: Electric field at equatorial point $D(0, \sqrt{2})$**

- Distance $AD = \sqrt{(0 - (-\sqrt{2}))^2 + (\sqrt{2} - 0)^2} = \sqrt{2 + 2} = 2\text{ m}$.
- Distance $BD = \sqrt{(0 - \sqrt{2})^2 + (\sqrt{2} - 0)^2} = \sqrt{2 + 2} = 2\text{ m}$.

Because $|q_A| = |q_B| = 2\text{ }\mu\text{C}$ and $AD = BD = 2\text{ m}$, the magnitudes are equal: $E_A = E_B$.

The line $AD$ makes an angle $\theta$ with the $x$-axis where $\tan\theta = \frac{\sqrt{2}}{\sqrt{2}} = 1$, so $\theta = 45^\circ$. By symmetry, $BD$ also makes an angle $\theta = 45^\circ$ with the $x$-axis.

- $\vec{E}_A$ points away from $A$ (up and right at $45^\circ$ above the $+x$-axis).
- $\vec{E}_B$ points towards $B$ (down and right at $45^\circ$ below the $+x$-axis).

The vertical components ($E_A \sin 45^\circ$ upward and $E_B \sin 45^\circ$ downward) cancel each other completely, while the horizontal components add along $+\hat{i}$:

$$
E_{\text{net}} = 2 E_A \cos 45^\circ = 2 \left(\frac{k(2\text{ }\mu\text{C})}{2^2}\right) \cos 45^\circ
$$

$$
E_{\text{net}} = 2 \left(\frac{9 \times 10^9 \times 2 \times 10^{-6}}{4}\right) \frac{1}{\sqrt{2}} = \frac{9000}{\sqrt{2}}\text{ N/C}
$$

$$
\vec{E}_D = \frac{9000}{\sqrt{2}}\hat{i}\text{ N/C}
$$

---

![Electric dipole axial and equatorial field problem](assets/electric-dipole-axial-equatorial.webp)
*Figure: Electric dipole geometry showing the axial and equatorial field points and component directions.*

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Electric field intensity | $\vec{E} = \frac{\vec{F}}{q_0}$ | Force per unit positive test charge ($\text{N/C}$) |
| Dimensional formula of $\vec{E}$ | $[M L T^{-3} A^{-1}]$ | Derived from $[F]/[q]$ |
| Force on a charge in $\vec{E}$ | $\vec{F} = q\vec{E}$ | Along $\vec{E}$ if $q > 0$, opposite if $q < 0$ ($\text{N}$) |
| Superposition principle | $\vec{E} = \vec{E}_1 + \vec{E}_2 + \vec{E}_3 + \dots$ | Vector sum of fields from individual charges |
| Point charge field (vector) | $\vec{E} = \frac{kQ}{|\vec{r}|^3}\vec{r} = \frac{kQ}{|\vec{r}|^2}\hat{r}$ | $\vec{r} = \vec{r}_{\text{point}} - \vec{r}_{\text{source}}$, $Q$ with sign ($\text{N/C}$) |

---

## Common Mistakes and JEE Traps

1. **Wrong direction for $\vec{r}$ in $\vec{E} = \frac{kQ}{|\vec{r}|^3}\vec{r}$:**
   - **Wrong:** Writing $\vec{r} = \vec{r}_{\text{source}} - \vec{r}_{\text{point}}$, which flips the direction of $\vec{E}$ backwards.
   - **Right:** Always use $\vec{r} = \vec{r}_{\text{point}} - \vec{r}_{\text{source}}$ (from the source charge to the field point) and substitute $Q$ with its algebraic sign.

2. **Using $|\vec{r}|^2$ instead of $|\vec{r}|^3$ with $\vec{r}$:**
   - **Wrong:** Writing $\vec{E} = \frac{kQ}{|\vec{r}|^2}\vec{r}$. Because $\vec{r}$ is not a unit vector, this has an extra factor of length.
   - **Right:** Use $|\vec{r}|^3$ in the denominator when multiplying by $\vec{r}$, or $|\vec{r}|^2$ when multiplying by the unit vector $\hat{r}$.

3. **Assuming a finite test charge never affects the measurement:**
   - **Wrong:** Assuming $F/q_0$ always equals $E_{\text{actual}}$ regardless of the size of $q_0$.
   - **Right:** A finite test charge repels or attracts mobile/suspended source charges, disturbing their configuration for example, $E_{\text{measured}} < E_{\text{actual}}$ when a positive $q_0$ repels a suspended positive source charge.

4. **Adding field magnitudes algebraically instead of as vectors:**
   - **Wrong:** Computing $E_{\text{net}} = E_A + E_B$ at point $D$ in Example 3 without resolving components.
   - **Right:** Always resolve $\vec{E}_A$ and $\vec{E}_B$ into components (or use vector addition) because electric field intensity is a vector.

---

## Quick Check (Try It Yourself)

1. A charge of $-4\text{ }\mu\text{C}$ placed at a point $P$ experiences an electrostatic force $\vec{F} = (12\hat{i} - 8\hat{j})\text{ }\mu\text{N}$. What is the electric field intensity $\vec{E}$ at $P$, and what force would a $+5\text{ }\mu\text{C}$ charge experience if placed at $P$ (with the $-4\text{ }\mu\text{C}$ charge removed and the source charges undisturbed)?

<details>
<summary>Show Answer & Explanation</summary>

First, find the electric field intensity at $P$ using $\vec{E} = \frac{\vec{F}}{q}$:

$$\vec{E} = \frac{(12\hat{i} - 8\hat{j}) \times 10^{-6}\text{ N}}{-4 \times 10^{-6}\text{ C}} = (-3\hat{i} + 2\hat{j})\text{ N/C}$$

Because the source charges are undisturbed, $\vec{E}$ at $P$ remains $(-3\hat{i} + 2\hat{j})\text{ N/C}$. The force on $+5\text{ }\mu\text{C}$ is:

$$\vec{F}' = q'\vec{E} = (5\text{ }\mu\text{C})(-3\hat{i} + 2\hat{j})\text{ N/C} = (-15\hat{i} + 10\hat{j})\text{ }\mu\text{N}$$

</details>

2. Find the electric field intensity at $(3\text{ m}, 4\text{ m}, 1\text{ m})$ due to a point charge $Q = +10\text{ }\mu\text{C}$ located at $(1\text{ m}, 2\text{ m}, 0)$.

<details>
<summary>Show Answer & Explanation</summary>

The position vector of the field point with respect to the source charge is:

$$\vec{r} = (3 - 1)\hat{i} + (4 - 2)\hat{j} + (1 - 0)\hat{k} = (2\hat{i} + 2\hat{j} + \hat{k})\text{ m}$$

Its magnitude is $|\vec{r}| = \sqrt{2^2 + 2^2 + 1^2} = \sqrt{9} = 3\text{ m}$, so $|\vec{r}|^3 = 27\text{ m}^3$. Applying $\vec{E} = \frac{kQ}{|\vec{r}|^3}\vec{r}$:

$$\vec{E} = \frac{9 \times 10^9 \times 10 \times 10^{-6}}{27}(2\hat{i} + 2\hat{j} + \hat{k}) = \frac{10^4}{3}(2\hat{i} + 2\hat{j} + \hat{k})\text{ N/C}$$

</details>

3. Why is the electric field considered a physical entity rather than just a mathematical convenience when two distant charges accelerate?

<details>
<summary>Show Answer & Explanation</summary>

No signal or information can travel faster than the speed of light $c$, so the effect of one charge's acceleration on another distant charge cannot be instantaneous. Instead, the accelerating charge produces electromagnetic waves that propagate at speed $c$ through space and exert a force on the second charge after a time delay. Because these propagating fields evolve according to their own laws and transport energy even after the source is switched off, they are real physical entities.

</details>

