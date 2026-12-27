## Introduction

When we place a charge in space, it alters the space around it by creating an **electric field** $\vec{E}$ at every point. Because an electric field is a vector defined everywhere in three-dimensional space, trying to draw arrows at every single point would quickly turn any diagram into an unreadable clutter. **Electric field lines** (also called **electric lines of force**) solve this problem by turning invisible vector fields into clean, intuitive visual maps.

Think of electric field lines like **streamlines in flowing water**. If you drop a tiny leaf on a river, the tangent to the streamline tells you which way the water pushes at that spot, and where the streamlines squeeze together through a narrow gorge, the current is fastest. In the exact same way, electric field lines show both the **direction** and the **relative strength** of the electric field at a glance.

### Prerequisites

Before diving in, make sure you are comfortable with:
- The definition of **electric field intensity**: $\vec{E} = \frac{\vec{F}}{q_0}$, where $q_0$ is a small positive test charge.
- The **direction of electric force**: $\vec{F} = q\vec{E}$ points along $\vec{E}$ for a positive charge and opposite to $\vec{E}$ for a negative charge.
- Basic **electrostatic induction** in conductors (free electrons redistribute until the electric field inside a conductor becomes zero).

---

## What Are Electric Field Lines?

An **electric line of force** is an imaginary curve drawn in an electric field such that:
1. The **tangent** to the curve at any point gives the **direction of the electric field** $\vec{E}$ at that point.
2. The **field line density** the number of field lines passing perpendicularly through a unit cross-sectional area is proportional to the **magnitude of the electric field** $|\vec{E}|$ in that region.

Because $\vec{E}$ tells us the force per unit positive charge, a single electric field line map immediately tells you both where a positive charge would be pushed and how strongly it would be pushed.

---

## Seven Fundamental Properties of Electric Field Lines

Every valid electric field line diagram in electrostatics obeys seven strict rules. Understanding *why* each rule holds will help you sketch and critique any field pattern.

### 1. Originate on Positive Charges and Terminate on Negative Charges

Electric field lines always start on a **positive charge** and end on a **negative charge**.
- For an **isolated positive charge** ($+q$), the lines start at $+q$ and extend radially outward to **infinity** ($\infty$).
- For an **isolated negative charge** ($-q$), the lines come radially inward from **infinity** ($\infty$) and terminate at $-q$.

![Electric field lines radiating outward from a positive charge and inward toward a negative charge](assets/isolated-positive-negative-charges.webp)
*Figure: Electric field lines originate radially outward from an isolated positive charge and terminate radially inward on an isolated negative charge, with higher line density closer to each charge.*

### 2. Two Electric Field Lines Never Intersect

If two electric field lines were to cross at a point $P$, you could draw two different tangents at $P$. That would mean the electric field $\vec{E}$ has **two different directions at the same point**, which is physically impossible because the net electric field at any point is a single unique vector.

### 3. Electrostatic Field Lines Do Not Form Closed Loops

Static charges produce a **conservative** electric field. If an electric field line formed a closed loop, moving a positive charge $+q$ once around that loop along the field line would result in a **non-zero** net work done by the electric field. In a conservative field, the work done around any closed path must be zero:

$$
\oint \vec{E} \cdot d\vec{r} = 0
$$

Therefore, electric field lines produced by static charges can never form closed loops.

### 4. Line Density Is Proportional to Field Magnitude ($|\vec{E}|$)

Where field lines are crowded together (high line density), the electric field $|\vec{E}|$ is **strong**. Where field lines are spread far apart (low line density), $|\vec{E}|$ is **weak**.
- If two points $A$ and $B$ lie in regions where lines are denser at $A$ than at $B$, then $E_A > E_B$.
- At any point where the net electric field is zero ($E = 0$), **no electric field lines** are found.

### 5. Number of Lines Is Proportional to Charge Magnitude ($|q|$)

The total number of electric field lines $N$ originating from a positive charge or terminating on a negative charge is directly proportional to the magnitude of that charge:

$$
N \propto |q|
$$

For example, if a charge $+q$ emits $8$ lines, then a charge $-2q$ must have $16$ lines terminating on it.

### 6. Start and End Perpendicularly on Conductor Surfaces

In electrostatics, the surface of a conductor is an **equipotential surface** (there is no potential difference between any two points on it). If an electric field line met a conductor at an oblique angle, $\vec{E}$ would have a tangential component along the surface, which would push free charges along the surface and contradict electrostatic equilibrium. Hence, electric field lines always **start or end at $90^\circ$** to the surface of a conductor.

### 7. Never Enter Conductors

In an electrostatic situation, the electric field inside the material of a conductor is always **zero** ($\vec{E}_{\text{inside}} = \vec{0}$). Since no field lines can exist where $E = 0$, electric field lines **never enter** the interior of a conductor.

```mermaid
flowchart TD
    A["Checking an Electric Field Line Diagram"] --> B{"Do lines start on + and end on - (or infinity)?"}
    B -- No --> X1["Invalid: Check charge signs"]
    B -- Yes --> C{"Do any lines cross or form closed loops?"}
    C -- Yes --> X2["Invalid: Unique E and conservative field violated"]
    C -- No --> D{"Are lines perpendicular to conductors and absent inside?"}
    D -- No --> X3["Invalid: Conductor boundary condition violated"]
    D -- Yes --> E["Valid Electrostatic Field Line Map"]
```

---

## Standard Electric Field Line Patterns

The table below summarizes the four classic charge configurations and what their field line maps look like.

![Electric field lines from two equal positive charges bending away from each other with an empty midpoint region](assets/two-positive-charges-field-lines.webp)
*Figure: Electric field lines from two equal positive charges bend away from one another toward infinity, leaving a field-free null point at the exact midpoint where the two fields cancel.*

![Curved electric field lines originating on a positive charge and terminating on an equal negative charge](assets/electric-dipole-field-lines.webp)
*Figure: Electric field lines between two equal and opposite point charges arch symmetrically from the positive charge to the negative charge, with the highest line density along the axis between them.*

| Configuration | Where Lines Start and End | Key Visual Features |
| :--- | :--- | :--- |
| Isolated $+q$ | Start at $+q$, end at $\infty$ | Straight radial lines pointing outward; spacing increases with distance as $E$ weakens |
| Isolated $-q$ | Start at $\infty$, end at $-q$ | Straight radial lines pointing inward; spacing decreases toward $-q$ as $E$ strengthens |
| Equal opposite charges ($+q, -q$) | Start on $+q$, end on $-q$ (plus lines to/from $\infty$) | Symmetric curved lines arching from $+q$ to $-q$; densest along the axis between them |
| Two equal positive charges ($+q, +q$) | Start on both $+q$ charges, end at $\infty$ | Lines from the two charges bend away from each other; no lines pass through the midpoint where $E = 0$ |

Notice an important trap in the two-equal-positive-charges case ($+q, +q$): lines can **never** go from one $+q$ to the other $+q$ (that would be impossible because lines only terminate on negative charges or $\infty$). Also, at the exact midpoint between $+q$ and $+q$, the two fields cancel out ($E = 0$), so that region is completely free of field lines.

---

## Trajectory of a Released Charge in an Electric Field

Suppose a small positive charge $+q_0$ is released from rest in an electric field. **Will it always follow an electric field line?** The answer depends on whether the field lines are straight and parallel or curved.

### Case I: Uniform Electric Field (Parallel Field Lines)

In a uniform electric field, the field lines are straight, parallel, and equally spaced, so $\vec{E}$ is constant in both magnitude and direction everywhere. When $+q_0$ is released from rest, the force $\vec{F} = q_0\vec{E}$ always points in the same fixed direction along the field line. Since the initial velocity is zero and the acceleration $\vec{a} = \frac{q_0\vec{E}}{m}$ is constant in direction, the charge moves in a **straight line along the field line**.

![Straight parallel electric field lines pointing from a positively charged plate to a negatively charged plate](assets/uniform-electric-field-parallel-plates.webp)
*Figure: A uniform electric field between two oppositely charged parallel plates is represented by straight, parallel, and equally spaced field lines pointing from the positive plate to the negative plate.*

### Case II: Non-Uniform Curved Electric Field

In a non-uniform field with curved field lines, the direction of $\vec{E}$ changes from point to point.
- At the instant of release, the force $\vec{F} = q_0\vec{E}$ (and acceleration $\vec{a}$) is **tangent** to the curved field line at the starting point, so the charge begins moving along that tangent.
- A moment later, the field line curves away, while the charge's inertia keeps it moving along its current velocity $\vec{v}$. The new force $\vec{F} = q_0\vec{E}$ pulls it toward the curve, but because $\vec{v}$ and $\vec{a}$ do not point along the same curve, the charge's path lags behind the bending field line.

Therefore, in a **curved** non-uniform electric field, a released charge **does not follow the electric field lines**.

---

## Field Lines for $+Q$ Near an Infinite Metal Plate

Consider a point charge $+Q$ fixed at a distance $d$ in front of an infinite, uncharged conducting (metal) plate. To sketch the field lines accurately, combine **electrostatic induction** with the conductor properties:

![Electric field lines from a positive point charge curving to meet a flat conducting metal surface at right angles](assets/point-charge-near-metal-plate.webp)
*Figure: Electric field lines from a positive point charge bend toward a flat conducting metal surface and terminate perpendicularly on the surface, with no field lines entering the conductor interior.*

1. **Charge induction:** The electric field of $+Q$ attracts free electrons in the metal toward the near (left) face, inducing a **negative charge** on the left surface and leaving an equal **positive charge** on the far (right) surface.
2. **Between $+Q$ and the plate:** Electric field lines originate radially from $+Q$ and bend toward the near face of the plate, terminating **perpendicularly** on the induced negative charges. (Some lines pointing away from the plate go off toward $\infty$.)
3. **Inside the plate:** There are **zero field lines** inside the metal because $E = 0$ inside a conductor.
4. **Beyond the plate:** New electric field lines originate **perpendicularly** from the induced positive charges on the far (right) surface and travel straight outward to $\infty$.

---

## Progressive Worked Examples

### Example 1: Counting Field Lines Using Charge Proportionality

**Idea / Strategy:** Use the property that the number of electric field lines originating from or terminating on a charge is directly proportional to $|q|$.

Suppose $12$ electric field lines originate from a point charge $q_1 = +2\,\mu\text{C}$.
1. How many field lines terminate on a point charge $q_2 = -6\,\mu\text{C}$?
2. If $q_1$ and $q_2$ are placed near each other, can all $12$ lines from $q_1$ terminate on $q_2$, and what happens to the remaining lines needed by $q_2$?

**Solution:**

Step 1: Set up the proportionality $N \propto |q|$:

$$
\frac{N_2}{N_1} = \frac{|q_2|}{|q_1|}
$$

Step 2: Substitute $N_1 = 12$, $|q_1| = 2\,\mu\text{C}$, and $|q_2| = 6\,\mu\text{C}$:

$$
N_2 = 12 \times \frac{6\,\mu\text{C}}{2\,\mu\text{C}} = 36
$$

So **$36$ field lines** must terminate on $q_2$.

Step 3: Analyze the pair together. Since $q_1$ only emits $12$ lines, at most $12$ lines can travel from $q_1$ to $q_2$. Because $q_2$ requires $36$ terminating lines in total, the remaining $36 - 12 = 24$ lines must come in from **infinity** ($\infty$) and terminate on $q_2$.

---

### Example 2: Comparing Field Strength and Identifying Null Points

**Idea / Strategy:** Use line density to compare $|\vec{E}|$ and recall that $E = 0$ corresponds to a region with no field lines.

Consider two identical positive charges $+q$ and $+q$ separated by a distance $2a$.
1. Point $A$ is very close to one of the charges, while point $B$ is far away along the perpendicular bisector. How do $E_A$ and $E_B$ compare in terms of field line density?
2. What does the field line pattern look like at the exact midpoint $M$ between the two charges?

**Solution:**

Step 1: Near either $+q$ charge (at point $A$), the field lines are tightly packed together, whereas far away (at point $B$), the lines have spread apart. Because field magnitude is proportional to line density, $E_A > E_B$.

Step 2: At the midpoint $M$, the electric fields from the two $+q$ charges have equal magnitude $\frac{kq}{a^2}$ and opposite directions, so the net field is:

$$
\vec{E}_M = \vec{0}
$$

Because $E = 0$ at $M$, **no electric field lines** pass through the midpoint; instead, the lines from each $+q$ curve away symmetrically toward $\infty$.

---

### Example 3: Trajectory of a Released Charge in Uniform vs. Curved Fields

**Idea / Strategy:** Compare the direction of the electrostatic force $\vec{F} = q_0\vec{E}$ with the particle's velocity vector $\vec{v}$ over time.

A small particle of mass $m$ and charge $+q_0$ is released from rest in:
1. A uniform electric field $\vec{E} = E_0 \hat{i}$.
2. A non-uniform electric field whose field lines curve downward as you move to the right.

In which case does the particle follow an electric field line?

**Solution:**

Step 1 (Uniform field): The force on the particle is $\vec{F} = q_0 E_0 \hat{i}$, which gives a constant acceleration $\vec{a} = \frac{q_0 E_0}{m}\hat{i}$. Starting from rest ($\vec{v}_0 = \vec{0}$), its velocity at time $t$ is:

$$
\vec{v}(t) = \frac{q_0 E_0}{m}t\,\hat{i}
$$

The velocity always points along $+\hat{i}$, which is the exact direction of the parallel field lines. Thus, the particle **follows the field line** in a straight path.

Step 2 (Non-uniform curved field): At $t = 0$, the particle accelerates along the initial tangent to the field line. As it gains speed along that tangent, the field line bends downward beneath it. Because the particle already has horizontal velocity, the downward-curving force deflects it into a **new curved trajectory** that does not coincide with the field line itself. Thus, it **does not follow the field line**.

---

### Example 4: Field Lines for $+Q$ Near an Infinite Metal Plate

**Idea / Strategy:** Apply conductor properties (zero field inside, perpendicular lines at the surface) together with induced charges.

A point charge $+Q$ is fixed at a distance $d$ to the left of an infinite, uncharged, flat metal plate. Describe the complete electric field line pattern in all three regions: left of the plate, inside the plate, and right of the plate.

**Solution:**

Step 1: **Left of the plate:** The charge $+Q$ induces negative charge on the left face of the plate. Field lines originate from $+Q$. The lines directed toward the plate bend and strike the left face **perpendicularly** ($90^\circ$), terminating on the induced negative charges.

Step 2: **Inside the plate:** Since the plate is a conductor in electrostatic equilibrium, $E = 0$ everywhere inside it. Therefore, **no field lines enter** the metal plate.

Step 3: **Right of the plate:** An equal amount of positive charge is induced on the right face of the plate. Field lines **start perpendicularly** from the right face and point straight to the right toward infinity ($\infty$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Electric force on a charge | $\vec{F} = q\vec{E}$ | Force on charge $q$ in field $\vec{E}$; $\text{N}$ |
| Number of field lines | $N \propto \|q\|$ | Lines starting on $+q$ or ending on $-q$; dimensionless count |
| Conservative field condition | $\oint \vec{E} \cdot d\vec{r} = 0$ | Work done over any closed loop is zero (no closed field lines); $\text{J/C}$ or $\text{V}$ |
| Electric flux (lines crossing surface) | $\phi = \int_S \vec{E} \cdot d\vec{S}$ | Total lines crossing surface $S$; $\text{N}\cdot\text{m}^2/\text{C}$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Physics (Right) |
| :--- | :--- |
| Thinking a charge released from rest always travels along an electric field line. | A released charge follows a field line **only** when the field lines are straight (such as a uniform field). In a curved field, it does **not** follow the field line. |
| Drawing electric field lines passing straight through a metal plate or inside a conductor. | Electric field lines **never enter** a conductor in electrostatics because $E = 0$ inside; they terminate perpendicularly on one face and re-emerge perpendicularly from the other. |
| Drawing field lines connecting two $+q$ charges, or passing through the midpoint between them. | Lines never connect like charges. At the midpoint between two equal $+q$ charges, $E = 0$, so there are **no field lines** there. |
| Drawing field lines meeting a conducting surface at an arbitrary slant angle. | Field lines must always meet a conductor surface at **$90^\circ$** (perpendicularly). |

---

## Quick Check (Try It Yourself)

1. Can two electric field lines ever intersect at a point in space? Explain why or why not.

<details>
<summary>Show Answer & Explanation</summary>

No, two electric field lines can never intersect. At any point, the tangent to a field line gives the direction of the electric field $\vec{E}$. If two lines crossed at a point, there would be two different tangents meaning two different directions of $\vec{E}$ at the exact same point which is impossible.

</details>

2. A small negative charge $-q$ is released from rest in a uniform electric field pointing horizontally to the right. Does it move along the field lines, and in which direction?

<details>
<summary>Show Answer & Explanation</summary>

Yes, it moves in a straight line along the line of force, **to the left** (opposite to $\vec{E}$). Because the field is uniform, the force $\vec{F} = -q\vec{E}$ has a constant direction (to the left) at all points, so the charge moves in a straight path opposite to the field arrows.

</details>

3. If $15$ electric field lines originate from a charge $+q$, how many electric field lines terminate on a charge $-3q$?

<details>
<summary>Show Answer & Explanation</summary>

Since the number of field lines originating from or terminating on a charge is proportional to $|q|$:

$$
N = 15 \times \frac{|-3q|}{|+q|} = 45
$$

So **$45$ electric field lines** terminate on $-3q$.

</details>

