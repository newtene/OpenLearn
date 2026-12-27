## Introduction

Every time you use an electric motor, a loudspeaker, or a magnetic resonance imaging (MRI) scanner, you are relying on a fundamental link between electricity and magnetism: **moving electric charges create magnetic fields**. For centuries, electricity and magnetism were thought to be completely separate forces of nature. That changed in 1820 when Hans Christian Oersted noticed a simple compass needle twitching near a wire carrying an electric current.

Think of a calm pond. A pebble sitting motionless on the water's surface creates no ripples. The moment you drag the pebble across the surface, a wake spreads outward around it. In a similar way, a stationary electric charge produces only an electric field, whereas a **moving** electric charge generates a magnetic field in the surrounding space.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic electric charge $q$ and electric current $I$
- Vectors, unit vectors ($\hat{i}, \hat{j}, \hat{k}$), and the vector cross product ($\vec{A} \times \vec{B}$)
- Right-hand rule for the direction of a cross product

---

## Oersted's Observation: Current Creates Magnetism

Oersted observed that a **current-carrying wire produces a magnetic field** in the space near it. You can test this directly by placing a small magnet (such as a compass needle) near the wire: as soon as current flows, the magnet shows movement and deflects from its rest position.

![Diagram of Oersted's experiment showing a wire suspended above a compass needle](assets/oersted-experiment.webp)
*Figure: Oersted's experiment: passing an electric current through a wire creates a magnetic field that deflects a nearby compass needle.*

Why does a current-carrying wire do this? An electric current in a metal wire consists of electric charges (free electrons) drifting through the conductor. Therefore, Oersted's observation reveals a deeper physical truth: **an electric current, or any moving charge, produces a magnetic field**.

---

## Frame Dependence vs. Frame Independence of $\vec{B}$

Motion is always relative whether an object is moving or at rest depends on who is watching. Because magnetic fields are produced by moving charges, this raises a crucial question: *Does the magnetic field $\vec{B}$ depend on the reference frame of the observer?* The answer depends on whether you are looking at a **single moving point charge** or a **current-carrying wire**.

### Case 1: Magnetic Field of a Moving Point Charge Is Frame-Dependent

Suppose a point charge $q$ is observed by three different observers $O_1$, $O_2$, and $O_3$:
- With respect to observer $O_1$ (who moves along with the charge), the charge appears **at rest** ($v = 0$). Therefore, the magnetic field $\vec{B}$ measured by $O_1$ is **zero**.
- With respect to observer $O_2$, the charge moves with velocity $\vec{v}_1$, so $O_2$ measures a nonzero magnetic field $\vec{B}_1$.
- With respect to observer $O_3$, the charge moves with a different velocity $\vec{v}_2$, so $O_3$ measures a different magnetic field $\vec{B}_2$.

Because velocity is relative, **the magnetic field $\vec{B}$ due to a single moving charge depends on the reference frame** of the observer.

### Case 2: Magnetic Field of a Current-Carrying Wire Is Frame-Independent

Now consider a metallic current-carrying wire that is at rest with respect to the ground. Inside the wire:
- Free **electrons** drift with speed $v_d$ in the direction **opposite** to the conventional current $I$.
- Positive metal **ions** are **static** with respect to the wire.
- The number density $n$ of positive ions equals the number density of free electrons, and their charges have the same magnitude ($e$).

What happens if an observer $O_1$ moves with velocity $v_d$ in the exact same direction as the drifting electrons?
- With respect to $O_1$, the electrons have **zero velocity**, so the electrons produce **zero magnetic field**.
- However, with respect to $O_1$, the positive ions appear to move in the **opposite** direction (downward if the electrons were drifting upward, or vice versa) with speed $v_d$.
- Because the positive ions have the opposite sign of charge *and* move in the opposite direction relative to $O_1$, the effective current and thus the magnetic field $\vec{B}$ produced by the positive ions is **exactly the same** as the field produced by the electrons in the ground frame!

This holds true for **any** velocity of the observer: **the magnetic field $\vec{B}$ due to a current-carrying wire does not depend on the reference frame**.

| Source of Magnetic Field | Effect of Changing Observer Frame | Reason |
| :--- | :--- | :--- |
| **Single moving point charge** | **Frame-dependent** ($\vec{B}$ changes; $\vec{B} = \vec{0}$ in rest frame) | Charge velocity $\vec{v}$ changes with the observer's frame |
| **Current-carrying wire** | **Frame-independent** ($\vec{B}$ stays the same for any observer velocity) | Equal densities and charge magnitudes of electrons and $+ve$ ions keep net current unchanged |

```mermaid
flowchart TD
    A["What is the source of the magnetic field?"] --> B["Single Point Charge q"]
    A --> C["Current-Carrying Wire"]
    B --> D["Observer O1 at rest w.r.t. charge: B = 0"]
    B --> E["Observers O2, O3 see velocities v1, v2: B1 != B2"]
    C --> F["Ground frame: electrons drift at vd, +ve ions static"]
    C --> G["Observer O1 moves at vd with electrons: electrons static, +ve ions move at -vd"]
    F --> H["Net magnetic field B is identical in all frames"]
    G --> H
```

---

## Magnetic Field Due to a Moving Point Charge

Before writing the formula, let's build intuition for what should control the strength of the magnetic field $\vec{B}$ at an observation point $P$ due to a point charge $q$ located at position $A$ and moving with velocity $\vec{v}$:
1. **Charge and speed ($q$ and $v$):** A larger charge moving faster represents a larger flow of charge, so $B$ is directly proportional to $qv$.
2. **Distance ($r$):** Just like gravity and electrostatics, the field weakens with the inverse square of the distance $r$ from the charge to point $P$, so $B \propto \frac{1}{r^2}$.
3. **Angle ($\theta$):** The magnetic field vanishes directly ahead of or behind the moving charge ($\theta = 0^\circ$ or $180^\circ$) and is strongest directly to the side ($\theta = 90^\circ$), giving a factor of $\sin\theta$.

### Scalar Formula for Magnitude $B$

Let $\vec{r}$ be the position vector of the observation point $P$ **with respect to** the instantaneous position $A$ of the charge ($\vec{r} = \vec{r}_P - \vec{r}_A$), and let $\theta$ be the angle between $\vec{v}$ and $\vec{r}$. The magnitude of the magnetic field at $P$ is:

$$
B = \left(\frac{\mu_0}{4\pi}\right) \frac{q v \sin\theta}{r^2}
$$

Here, $\frac{\mu_0}{4\pi} = 10^{-7}\text{ T m/A}$ (where $\mu_0 = 4\pi \times 10^{-7}\text{ T m/A}$ is the permeability of free space). Note that if $q$ is negative, we use $|q|$ for the magnitude $B$ and let the sign of $q$ reverse the direction in the vector form.

### Vector Form of $\vec{B}$

To include both magnitude and direction in a single compact equation, we recall that $|\vec{v} \times \vec{r}| = v r \sin\theta$. Multiplying the numerator and denominator of the scalar formula by $r$ gives:

$$
B = \left(\frac{\mu_0}{4\pi}\right) \frac{q v r \sin\theta}{r^3}
$$

Replacing $v r \sin\theta$ with the cross product $\vec{v} \times \vec{r}$ yields the full vector form:

$$
\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \vec{r})}{r^3}
$$

Alternatively, using the unit vector $\hat{r} = \frac{\vec{r}}{r}$, this is equivalent to $\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \hat{r})}{r^2}$.

### Vector-Product Direction Rule and Perpendicularity

By definition of the vector cross product $\vec{v} \times \vec{r}$, the resulting vector $\vec{B}$ is always perpendicular to the plane containing $\vec{v}$ and $\vec{r}$. This gives two essential perpendicularity conditions:

![Right-hand rule diagram for the vector cross product](assets/cross-product-right-hand-rule-svg.webp)
*Figure: Right-hand rule for the vector product: curling the fingers from the first vector toward the second vector gives the direction of the perpendicular cross-product vector.*

$$
\vec{B} \perp \vec{v} \quad \text{and} \quad \vec{B} \perp \vec{r}
$$

To find the exact direction of $\vec{B}$:
1. Curl the fingers of your **right hand** from the first vector $\vec{v}$ toward the second vector $\vec{r}$ through the smaller angle $\theta$.
2. Your extended **right thumb** points in the direction of $\vec{v} \times \vec{r}$.
3. If $q > 0$, $\vec{B}$ points in the same direction as $\vec{v} \times \vec{r}$. If $q < 0$, $\vec{B}$ points in the **opposite** direction to $\vec{v} \times \vec{r}$.

---

## Progressive Worked Examples

### Example 1: Finding the Magnitude of $\vec{B}$ from Speed and Angle

A point charge $q = +2.0\ \mu\text{C}$ moves with speed $v = 3.0 \times 10^{6}\text{ m/s}$ along the $+x$-axis. Find the magnitude of the magnetic field $\vec{B}$ at a point $P$ located at a distance $r = 0.20\text{ m}$ from the charge along a line making an angle $\theta = 30^\circ$ with the velocity vector.

**Idea / Strategy:** We are given $q$, $v$, $r$, and the angle $\theta$ between $\vec{v}$ and $\vec{r}$, so we can apply the scalar formula $B = \left(\frac{\mu_0}{4\pi}\right) \frac{q v \sin\theta}{r^2}$ directly after converting $\mu\text{C}$ to $\text{C}$.

1. Convert the given values to SI units:
   - $q = 2.0\ \mu\text{C} = 2.0 \times 10^{-6}\text{ C}$
   - $v = 3.0 \times 10^{6}\text{ m/s}$
   - $r = 0.20\text{ m}$, so $r^2 = 0.04\text{ m}^2 = 4.0 \times 10^{-2}\text{ m}^2$
   - $\sin 30^\circ = 0.5$

2. Substitute into the scalar formula:

$$
B = \left(10^{-7}\text{ T m/A}\right) \frac{(2.0 \times 10^{-6}\text{ C})(3.0 \times 10^{6}\text{ m/s})(0.5)}{4.0 \times 10^{-2}\text{ m}^2}
$$

3. Simplify the numerator and divide:

$$
B = \frac{10^{-7} \times 3.0}{4.0 \times 10^{-2}} = 7.5 \times 10^{-6}\text{ T}
$$

**Answer:** The magnitude of the magnetic field at point $P$ is $7.5 \times 10^{-6}\text{ T}$.

---

### Example 2: Using the Vector Form and Checking Perpendicularity

At a given instant, a point charge $q = +4.0\ \mu\text{C}$ is at the origin $A(0, 0, 0)$ moving with velocity $\vec{v} = 2.0 \times 10^{5}\ \hat{i}\text{ m/s}$. Find the magnetic field vector $\vec{B}$ at point $P(0.30\text{ m}, 0.40\text{ m}, 0)$ and verify that $\vec{B} \perp \vec{v}$ and $\vec{B} \perp \vec{r}$.

**Idea / Strategy:** Use the vector formula $\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \vec{r})}{r^3}$. First find $\vec{r}$ from the charge to $P$, compute $r$ and $r^3$, evaluate $\vec{v} \times \vec{r}$, and finally check the dot products $\vec{B} \cdot \vec{v}$ and $\vec{B} \cdot \vec{r}$.

1. Write the position vector $\vec{r}$ of $P$ with respect to $A$:

$$
\vec{r} = (0.30 - 0)\hat{i} + (0.40 - 0)\hat{j} = (0.30\hat{i} + 0.40\hat{j})\text{ m}
$$

2. Find the distance $r$ and $r^3$:

$$
r = \sqrt{0.30^2 + 0.40^2} = \sqrt{0.09 + 0.16} = \sqrt{0.25} = 0.50\text{ m}
$$

$$
r^3 = (0.50)^3 = 0.125\text{ m}^3
$$

3. Compute the cross product $\vec{v} \times \vec{r}$:

$$
\vec{v} \times \vec{r} = (2.0 \times 10^{5}\ \hat{i}) \times (0.30\hat{i} + 0.40\hat{j})
$$

Since $\hat{i} \times \hat{i} = \vec{0}$ and $\hat{i} \times \hat{j} = \hat{k}$:

$$
\vec{v} \times \vec{r} = (2.0 \times 10^{5})(0.40)\hat{k} = 8.0 \times 10^{4}\ \hat{k}\text{ m}^2\text{/s}
$$

4. Substitute into the vector formula with $q = 4.0 \times 10^{-6}\text{ C}$:

$$
\vec{B} = \left(10^{-7}\right) \frac{(4.0 \times 10^{-6})(8.0 \times 10^{4}\ \hat{k})}{0.125} = \left(10^{-7}\right) \frac{0.32\ \hat{k}}{0.125} = 2.56 \times 10^{-7}\ \hat{k}\text{ T}
$$

5. Verify perpendicularity using dot products:
   - $\vec{B} \cdot \vec{v} = (2.56 \times 10^{-7}\ \hat{k}) \cdot (2.0 \times 10^{5}\ \hat{i}) = 0$, so $\vec{B} \perp \vec{v}$.
   - $\vec{B} \cdot \vec{r} = (2.56 \times 10^{-7}\ \hat{k}) \cdot (0.30\hat{i} + 0.40\hat{j}) = 0$, so $\vec{B} \perp \vec{r}$.

**Answer:** $\vec{B} = 2.56 \times 10^{-7}\ \hat{k}\text{ T}$, which is perpendicular to both $\vec{v}$ and $\vec{r}$.

---

### Example 3: Negative Charge, 3D Position Vector, and Observer Frames

An electron ($q = -1.6 \times 10^{-19}\text{ C}$) is at position $A(1\text{ m}, 0, 0)$ moving with velocity $\vec{v} = 1.0 \times 10^{6}\ \hat{j}\text{ m/s}$ as measured by observer $O_2$. Find the magnetic field $\vec{B}$ at point $P(1\text{ m}, 1\text{ m}, 1\text{ m})$ according to:
- (a) observer $O_2$, and
- (b) observer $O_1$, who moves alongside the electron with the same velocity $\vec{v}$.

**Idea / Strategy:** For part (a), compute $\vec{r} = \vec{r}_P - \vec{r}_A$ carefully (do not confuse $\vec{r}_P$ with $\vec{r}$!), and keep the negative sign of $q$ in $\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \vec{r})}{r^3}$. For part (b), use frame dependence of $\vec{B}$ for a moving point charge.

1. For observer $O_2$, find the relative position vector $\vec{r}$ from $A$ to $P$:

$$
\vec{r} = \vec{r}_P - \vec{r}_A = (1 - 1)\hat{i} + (1 - 0)\hat{j} + (1 - 0)\hat{k} = (\hat{j} + \hat{k})\text{ m}
$$

2. Find $r$ and $r^3$:

$$
r = \sqrt{1^2 + 1^2} = \sqrt{2}\text{ m}, \qquad r^3 = 2\sqrt{2}\text{ m}^3
$$

3. Compute $\vec{v} \times \vec{r}$:

$$
\vec{v} \times \vec{r} = (1.0 \times 10^{6}\ \hat{j}) \times (\hat{j} + \hat{k}) = 1.0 \times 10^{6}\ (\hat{j} \times \hat{k}) = 1.0 \times 10^{6}\ \hat{i}\text{ m}^2\text{/s}
$$

4. Substitute $q = -1.6 \times 10^{-19}\text{ C}$ into the vector formula:

$$
\vec{B} = \left(10^{-7}\right) \frac{(-1.6 \times 10^{-19})(1.0 \times 10^{6}\ \hat{i})}{2\sqrt{2}} = -\frac{0.8}{\sqrt{2}} \times 10^{-20}\ \hat{i} = -4\sqrt{2} \times 10^{-21}\ \hat{i}\text{ T}
$$

5. For observer $O_1$, who moves at velocity $\vec{v}$ alongside the electron, the electron's relative velocity is $\vec{v}_{O_1} = \vec{0}$. Therefore, the magnetic field measured by $O_1$ is:

$$
\vec{B}_{O_1} = \vec{0}
$$

**Answer:** (a) $\vec{B} = -4\sqrt{2} \times 10^{-21}\ \hat{i}\text{ T}$ for observer $O_2$; (b) $\vec{B}_{O_1} = \vec{0}$ for observer $O_1$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Magnetic constant** | $\frac{\mu_0}{4\pi} = 10^{-7}$ | Proportionality constant in $\text{T m/A}$ |
| **Scalar field of moving charge** | $B = \left(\frac{\mu_0}{4\pi}\right) \frac{q v \sin\theta}{r^2}$ | Magnitude of $\vec{B}$ in tesla ($\text{T}$); $\theta$ is angle between $\vec{v}$ and $\vec{r}$ |
| **Vector field of moving charge** | $\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \vec{r})}{r^3}$ | Full vector $\vec{B}$ in $\text{T}$; $\vec{r} = \vec{r}_P - \vec{r}_{\text{charge}}$ |
| **Perpendicularity conditions** | $\vec{B} \perp \vec{v}$ and $\vec{B} \perp \vec{r}$ | $\vec{B}$ is always perpendicular to both $\vec{v}$ and $\vec{r}$ |

---

## Common Mistakes and JEE Traps

1. **Using $r^2$ in the denominator of the vector formula instead of $r^3$**
   - **Wrong:** Writing $\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \vec{r})}{r^2}$.
   - **Right:** Because $\vec{r}$ in the numerator already carries a factor of $r$, the denominator must be $r^3$: $\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \vec{r})}{r^3}$. Only use $r^2$ in the denominator when the numerator has the unit vector $\hat{r}$ or the scalar $\sin\theta$.

2. **Reversing the cross product order or forgetting the sign of $q$**
   - **Wrong:** Computing $\vec{r} \times \vec{v}$ instead of $\vec{v} \times \vec{r}$, or ignoring the minus sign for an electron ($q < 0$).
   - **Right:** Always evaluate $\vec{v} \times \vec{r}$ (velocity first, position vector second) and substitute $q$ with its algebraic sign.

3. **Thinking $\vec{B}$ due to a current-carrying wire disappears for an observer moving at $v_d$**
   - **Wrong:** Assuming that if an observer $O_1$ moves with the drift speed $v_d$ of the electrons, the magnetic field around the wire becomes zero.
   - **Right:** For $O_1$, the electrons are stationary (producing zero field), **but** the positive metal ions now move in the opposite direction at speed $v_d$ and produce the exact same $\vec{B}$. Thus, $\vec{B}$ due to a current-carrying wire is **frame-independent**.

4. **Using $\vec{r}_P$ instead of $\vec{r} = \vec{r}_P - \vec{r}_A$ when the charge is not at the origin**
   - **Wrong:** Plugging the coordinates of point $P$ directly as $\vec{r}$ when the charge is at $A \neq (0,0,0)$.
   - **Right:** $\vec{r}$ is always the position vector of $P$ **relative to the instantaneous position of the charge** ($\vec{r} = \vec{r}_P - \vec{r}_A$).

---

## Quick Check (Try It Yourself)

**Question 1:** A proton moves along the $+x$-axis with speed $v$. What is the magnetic field $\vec{B}$ at a point located further ahead on the $+x$-axis at distance $r$ from the proton?

<details>
<summary>Show Answer & Explanation</summary>

The magnetic field is **zero** ($\vec{B} = \vec{0}$).

Here $\vec{v}$ and $\vec{r}$ both point along the $+x$-axis, so the angle between them is $\theta = 0^\circ$. Since $\sin 0^\circ = 0$ (or equivalently $\vec{v} \times \vec{r} = \vec{0}$), we get:

$$B = \left(\frac{\mu_0}{4\pi}\right) \frac{q v \sin 0^\circ}{r^2} = 0$$

</details>

**Question 2:** Observer $O_1$ sits at rest relative to a long straight copper wire carrying a steady current $I$, while observer $O_2$ moves parallel to the wire at the electron drift speed $v_d$ in the direction of electron motion. How does the magnetic field $\vec{B}$ measured by $O_2$ compare to that measured by $O_1$?

<details>
<summary>Show Answer & Explanation</summary>

They measure the **exact same magnetic field $\vec{B}$**.

For $O_2$, the free electrons are at rest and produce zero magnetic field, but the positive metal ions (which have the same number density $n$ and same charge magnitude as the electrons) move in the opposite direction at speed $v_d$ and produce the exact same $\vec{B}$. Hence $\vec{B}$ due to a current-carrying wire is independent of the reference frame.

</details>

**Question 3:** A charge $q = +5.0\ \mu\text{C}$ at the origin moves with $\vec{v} = 4.0 \times 10^{5}\ \hat{j}\text{ m/s}$. Find $\vec{B}$ at $P(0, 0, 0.50\text{ m})$.

<details>
<summary>Show Answer & Explanation</summary>

The position vector from the origin to $P$ is $\vec{r} = 0.50\ \hat{k}\text{ m}$, so $r = 0.50\text{ m}$ and $r^3 = 0.125\text{ m}^3$.

Computing the cross product:

$$\vec{v} \times \vec{r} = (4.0 \times 10^{5}\ \hat{j}) \times (0.50\ \hat{k}) = 2.0 \times 10^{5}\ \hat{i}\text{ m}^2\text{/s}$$

Substituting into the vector formula:

$$\vec{B} = \left(10^{-7}\right) \frac{(5.0 \times 10^{-6})(2.0 \times 10^{5}\ \hat{i})}{0.125} = \frac{1.0 \times 10^{-7}}{0.125}\ \hat{i} = 8.0 \times 10^{-7}\ \hat{i}\text{ T}$$

</details>

