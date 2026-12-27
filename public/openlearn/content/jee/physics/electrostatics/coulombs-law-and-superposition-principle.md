## Introduction

Every time you pull off a wool sweater and hear a crackle, or watch tiny bits of paper leap toward a plastic comb, you are seeing **electrostatics** in action. Electrostatics is the study of electric charges at rest and the forces and phenomena produced by stationary charges. Understanding how stationary charges push and pull on one another is the foundation for everything from atomic structure and chemical bonding to modern electronics and lightning protection.

Think of two charged particles like two people on ice skates tossing a heavy medicine ball back and forth, or like two planets pulling on each other across empty space. Just as Newton's law of gravitation tells us how strongly two masses attract each other based on their masses and separation, **Coulomb's law** tells us how strongly two electric charges attract or repel each other based on their charges, their separation, and the medium between them.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic properties of electric charge (two types: positive and negative; like charges repel, opposite charges attract)
- Units of charge: SI unit is the coulomb ($\text{C}$), and CGS unit is the electrostatic unit ($\text{esu}$), where $1\text{ C} = 3 \times 10^9\text{ esu}$
- Vector addition (resolving vectors into perpendicular components and finding resultant magnitude using the Pythagorean theorem)
- Basic differential calculus (finding maxima and minima by setting a derivative to zero)

---

## Coulomb's Law (Scalar Form) and Point Charges

Before writing down a formula for the force between two charges, we need to be precise about what kind of objects the formula applies to. Real charged objects have size and shape, and charge can spread unevenly across them. To keep things clean, Coulomb's law is stated for **point charges**.

![Diagram of Coulomb's law showing like charges repelling and opposite charges attracting across distance r](assets/coulombs-law-attraction-repulsion.webp)
*Figure: Two point charges separated by distance r exert equal and opposite electrostatic forces along the line joining them, repelling for like charges and attracting for opposite charges.*

**Point charges** are charged bodies whose physical size is very small compared to the distance between them. When two charged spheres are separated by a distance much larger than their radii, we can treat all of their charge as concentrated at a single point.

On the basis of experiments, Charles-Augustin de Coulomb established that the magnitude of the electrostatic force $F$ between two point charges $q_1$ and $q_2$ separated by a distance $r$ is:
- Directly proportional to the product of the magnitudes of the charges: $F \propto q_1 q_2$
- Inversely proportional to the square of the distance between them: $F \propto \frac{1}{r^2}$

Combining these two proportionalities gives the **scalar form of Coulomb's law**:

$$
F = \frac{k q_1 q_2}{r^2}
$$

Here, $k$ is the constant of proportionality (often called the electrostatic constant), and $q_1, q_2$ represent the magnitudes of the charges when calculating the magnitude of the force. Because the force drops off as $\frac{1}{r^2}$, doubling the distance between two charges reduces the force to one-fourth of its original value.

---

## Permittivity of Free Space ($\varepsilon_0$) and the Proportionality Constant ($k$)

The proportionality constant $k$ depends on the system of units and the medium surrounding the charges. In SI units, when the two charges are placed in a **vacuum** (free space), $k$ is written in terms of a fundamental constant called the **permittivity of free space**, denoted by $\varepsilon_0$:

$$
k = \frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N m}^2\text{ C}^{-2}
$$

The numerical value of the permittivity of free space is:

$$
\varepsilon_0 = 8.855 \times 10^{-12}\text{ C}^2 / (\text{N m}^2)
$$

### Dimensional Formula of Permittivity

We can derive the dimensional formula of $\varepsilon_0$ directly from Coulomb's law by rearranging $F = \frac{1}{4\pi\varepsilon_0} \frac{q_1 q_2}{r^2}$:

$$
\varepsilon_0 = \frac{q_1 q_2}{4\pi F r^2}
$$

Since $4\pi$ is dimensionless, we substitute the dimensions of charge $[Q] = [T^1 A^1]$ (or $[T^1 I^1]$), force $[F] = [M^1 L^1 T^{-2}]$, and distance $[r] = [L^1]$:

$$
[\varepsilon_0] = \frac{[T A][T A]}{[M L T^{-2}][L^2]} = \frac{[T^2 A^2]}{[M^1 L^3 T^{-2}]} = [M^{-1} L^{-3} T^4 A^2]
$$

Thus, the dimensional formula of permittivity $\varepsilon$ (and $\varepsilon_0$) is $[M^{-1} L^{-3} T^4 A^2]$.

---

## Effect of Medium and Relative Permittivity ($\varepsilon_r$)

What happens if we take two charges out of a vacuum and submerge them in water, oil, or another insulating material? The surrounding medium responds to the electric charges: charges within the medium shift slightly (a process called polarization), which weakens the net electrostatic force between the two original charges.

To account for this, we replace $\varepsilon_0$ with the **absolute permittivity of the medium**, denoted by $\varepsilon$. The constant of proportionality in that medium becomes $\frac{1}{4\pi\varepsilon}$.

We define the **relative permittivity** (also called the **dielectric constant**) $\varepsilon_r$ of a medium as the ratio of the absolute permittivity of the medium to the permittivity of free space:

$$
\varepsilon_r = \frac{\varepsilon}{\varepsilon_0}
$$

Because $\varepsilon_r$ is a ratio of two quantities with the same units, **$\varepsilon_r$ is a dimensionless quantity**.

If two point charges $q_1$ and $q_2$ are placed in an **infinitely extended medium** of relative permittivity $\varepsilon_r$ at a separation $r$, the electrostatic force on one charge due to the other is:

$$
F = \frac{1}{4\pi\varepsilon_0 \varepsilon_r} \frac{q_1 q_2}{r^2}
$$

Notice that $F_{\text{medium}} = \frac{F_{\text{vacuum}}}{\varepsilon_r}$. A material in which more charge can be induced has a higher value of $\varepsilon_r$, and therefore reduces the force between the two point charges more strongly.

The value of $\varepsilon_r$ is constant for a given medium and can range from $1$ to $\infty$:

| Medium | Relative Permittivity ($\varepsilon_r$) | Notes |
| :--- | :--- | :--- |
| Vacuum | $1$ | Exact by definition |
| Air | $\approx 1$ | Nearly equal to $1$; taken as $1$ in standard calculations |
| Water | $81$ | Strongly reduces electrostatic force between charges |
| Metals | $\infty$ | Maximum possible value; electrostatic force inside an extended metal drops to zero |

---

## Fundamental Properties of Electrostatic Force

Beyond its magnitude, the electrostatic force has three crucial physical properties that govern how charged particles move and interact:

### Action-Reaction Pair Along the Line Joining Charges

The electrostatic force acting on one point charge due to another point charge always acts **along the line joining the two charges**. The forces on the two charges are **equal in magnitude and opposite in direction**, regardless of the medium in which they lie. Even if one charge is much larger than the other (say $100\text{ }\mu\text{C}$ and $1\text{ }\mu\text{C}$), both charges experience the exact same magnitude of force.

### Conservative Nature

The electrostatic force is **conservative in nature**. This means that the work done by the electrostatic force in moving a point charge along a closed loop of any shape is **zero**. Equivalently, the work done in moving a charge from one point to another depends only on the initial and final positions, not on the path taken.

### Central Force and Conservation of Angular Momentum

Because the electrostatic force between two point charges always acts along the line joining them, it is a **central force**. In a two-particle system with no external forces acting on it, the torque of this internal central force about the other particle is zero. Therefore, **the angular momentum of one particle with respect to the other particle is conserved**.

---

## Vector Form of Coulomb's Law

In 2D and 3D problems, knowing only the magnitude of the force is not enough we need both magnitude and direction. Using vectors also automatically tells us whether the force is attractive or repulsive when we include the algebraic signs of the charges.

![Vector diagram of Coulomb's law for two point charges showing position vectors and force vectors](assets/coulombs-law-vector-form.webp)
*Figure: Vector diagram illustrating two point charges, their displacement vector, and the resulting electrostatic force vectors acting along the line joining them.*

Let $\vec{r}$ be the **position vector of the test charge** (the charge on which the force is to be calculated) **with respect to the source charge** (the charge exerting the force). If the source charge is $q_1$ and the test charge is $q_2$, then the vector form of Coulomb's law is:

$$
\vec{F} = \frac{1}{4\pi\varepsilon_0 \varepsilon_r} \frac{q_1 q_2}{|\vec{r}|^3} \vec{r} = \frac{1}{4\pi\varepsilon_0 \varepsilon_r} \frac{q_1 q_2}{|\vec{r}|^2} \hat{r}
$$

Here:
- **$q_1$ and $q_2$ must be substituted with their signs** ($+$ or $-$).
- $\hat{r} = \frac{\vec{r}}{|\vec{r}|}$ is the unit vector pointing from the source charge toward the test charge.
- If $q_1$ and $q_2$ have the **same sign**, $q_1 q_2 > 0$, so $\vec{F}$ points in the same direction as $\vec{r}$ (repulsion, away from the source charge).
- If $q_1$ and $q_2$ have **opposite signs**, $q_1 q_2 < 0$, so $\vec{F}$ points in the direction of $-\vec{r}$ (attraction, toward the source charge).

Notice why $|\vec{r}|^3$ appears in the denominator when $\vec{r}$ is in the numerator: since $\vec{r} = |\vec{r}|\hat{r}$, one factor of $|\vec{r}|$ cancels with the magnitude of $\vec{r}$, leaving the familiar inverse-square dependence $\frac{1}{|\vec{r}|^2}$ along the unit vector $\hat{r}$.

---

## Principle of Superposition

What if there are three, four, or a hundred charges in a region, and we want the total force on one particular test charge $q$?

![Diagram of three point charges illustrating vector addition of individual Coulomb forces](assets/coulombs-law-superposition-three-charges.webp)
*Figure: Three-charge system showing the individual pairwise electrostatic force vectors acting on a target charge and their vector sum by the principle of superposition.*

The electrostatic force is a **two-body interaction**. This means the electrical force between any two point charges is completely independent of the presence or absence of other charges around them. Charge $q_1$ pushes or pulls on $q$ in the exact same way whether $q_2$ is nearby or not.

Because of this independence, the **principle of superposition** holds: the net electrostatic force on a charged particle due to a system of point charges is the **vector sum** of the individual forces exerted on it by each point charge taken one at a time.

$$
\vec{F}_{\text{net}} = \vec{F}_1 + \vec{F}_2 + \vec{F}_3 + \dots
$$

To apply superposition effectively, always:
1. Draw the force vector on the target charge due to each other charge individually (repulsive along the line away for like charges; attractive along the line toward for opposite charges).
2. Calculate the magnitude of each individual force using Coulomb's law.
3. Add all the force vectors together using vector addition (either by resolving into $x$ and $y$ components or by using symmetry).

---

## Worked Examples

### Example 1: Force Between Two $1\text{ C}$ Charges

Find the electrostatic force between two point charges placed in air, each of $+1\text{ C}$, if they are separated by $1\text{ m}$.

**Idea / Strategy:** Use the scalar form of Coulomb's law in air ($\varepsilon_r \approx 1$), where $k = \frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N m}^2\text{ C}^{-2}$.

Substitute $q_1 = 1\text{ C}$, $q_2 = 1\text{ C}$, and $r = 1\text{ m}$ into Coulomb's law:

$$
F_e = \frac{k q_1 q_2}{r^2} = \frac{(9 \times 10^9) \times 1 \times 1}{1^2} = 9 \times 10^9\text{ N}
$$

**Physical Takeaway:** A force of $9 \times 10^9\text{ N}$ is enormous roughly equivalent to the weight of $900{,}000$ metric tons! This shows that $1\text{ C}$ of charge is far too large to realize easily on an isolated body. In nature and everyday lab experiments, charges are usually of the order of microcoulombs ($\mu\text{C}$, $10^{-6}\text{ C}$).

### Example 2: Maximum Net Force Along a Perpendicular Bisector

Two equal charges $Q$ are separated by a distance $d$. A third charge $q$ (of the same sign as $Q$) is placed on the perpendicular bisector of the line joining them at a distance $x$ from the midpoint. Find the value of $x$ for which the third charge experiences the maximum Coulomb force.

**Idea / Strategy:** By symmetry, the two equal charges $Q$ exert forces of equal magnitude $F$ on $q$. Resolve these forces along and perpendicular to the bisector, write $F_{\text{net}}$ as a function of $x$, and set $\frac{dF_{\text{net}}}{dx} = 0$ to find the maximum.

**Step 1: Distance and individual force magnitude.**
Each charge $Q$ is at a distance $\frac{d}{2}$ from the midpoint, and $q$ is at a distance $x$ along the perpendicular bisector. By the Pythagorean theorem, the distance from each $Q$ to $q$ is:

$$
r = \sqrt{x^2 + \frac{d^2}{4}}
$$

The magnitude of the force exerted by each charge $Q$ on $q$ is:

$$
F = \frac{1}{4\pi\varepsilon_0} \frac{Q q}{x^2 + \frac{d^2}{4}}
$$

**Step 2: Resolve forces using symmetry.**
Let $\theta$ be the angle each line joining $Q$ to $q$ makes with the perpendicular bisector. The components of the two forces perpendicular to the bisector are equal and opposite, so they cancel out. The components along the bisector add up:

$$
F_{\text{net}} = 2 F \cos\theta
$$

From the right triangle formed by the midpoint, $Q$, and $q$:

$$
\cos\theta = \frac{x}{\sqrt{x^2 + \frac{d^2}{4}}} = \frac{x}{\left(x^2 + \frac{d^2}{4}\right)^{1/2}}
$$

Substituting $F$ and $\cos\theta$ into $F_{\text{net}}$:

$$
F_{\text{net}} = 2 \cdot \frac{1}{4\pi\varepsilon_0} \frac{Q q}{\left(x^2 + \frac{d^2}{4}\right)} \cdot \frac{x}{\left(x^2 + \frac{d^2}{4}\right)^{1/2}} = \frac{2 Q q x}{4\pi\varepsilon_0 \left(x^2 + \frac{d^2}{4}\right)^{3/2}}
$$

**Step 3: Maximize $F_{\text{net}}$ using calculus.**
For $F_{\text{net}}$ to be maximum, $\frac{dF_{\text{net}}}{dx} = 0$:

$$
\frac{d}{dx} \left[ \frac{2 Q q x}{4\pi\varepsilon_0 \left(x^2 + \frac{d^2}{4}\right)^{3/2}} \right] = 0
$$

Applying the product rule to $x \left(x^2 + \frac{d^2}{4}\right)^{-3/2}$ and setting the derivative to zero:

$$
\left(x^2 + \frac{d^2}{4}\right)^{-3/2} - 3x^2 \left(x^2 + \frac{d^2}{4}\right)^{-5/2} = 0
$$

Factoring out $\left(x^2 + \frac{d^2}{4}\right)^{-5/2}$ (which is never zero):

$$
\left(x^2 + \frac{d^2}{4}\right) - 3x^2 = 0
$$

$$
2x^2 = \frac{d^2}{4} \implies x^2 = \frac{d^2}{8} \implies x = \pm \frac{d}{2\sqrt{2}}
$$

Thus, the net Coulomb force on the third charge is maximum at $x = \pm \frac{d}{2\sqrt{2}}$.

### Example 3: Net Force on a Charge at the Vertex of a Right-Angled Triangle (CGS Units)

$ABC$ is a right-angled triangle in which $AB = 3\text{ cm}$, $BC = 4\text{ cm}$, and $\angle ABC = \frac{\pi}{2}$. Three charges $+15\text{ esu}$, $+12\text{ esu}$, and $-20\text{ esu}$ are placed at $A$, $B$, and $C$ respectively. Find the net electrostatic force acting on the charge at $B$.

**Idea / Strategy:** Since all quantities are given in CGS units ($\text{esu}$, $\text{cm}$), the Coulomb constant in air/vacuum is $k = 1$, giving force directly in $\text{dynes}$ via $F = \frac{q_1 q_2}{r^2}$. Compute the individual forces on $B$ due to $A$ and $C$, determine their directions, and combine them using the Pythagorean theorem since $\angle ABC = 90^\circ$.

**Step 1: Force on $B$ due to the charge at $A$ ($F_A$).**
Charge at $A$ ($+15\text{ esu}$) and charge at $B$ ($+12\text{ esu}$) have the same sign, so $A$ repels $B$ along the line $AB$ (away from $A$). With $r_{AB} = 3\text{ cm}$:

$$
F_A = \frac{15 \times 12}{3^2} = \frac{180}{9} = 20\text{ dyne}
$$

**Step 2: Force on $B$ due to the charge at $C$ ($F_C$).**
Charge at $C$ ($-20\text{ esu}$) and charge at $B$ ($+12\text{ esu}$) have opposite signs, so $C$ attracts $B$ along the line $BC$ (toward $C$). With $r_{BC} = 4\text{ cm}$:

$$
F_C = \frac{12 \times 20}{4^2} = \frac{240}{16} = 15\text{ dyne}
$$

**Step 3: Net force on $B$ by superposition.**
Since $\angle ABC = \frac{\pi}{2}$ ($90^\circ$), the forces $\vec{F}_A$ and $\vec{F}_C$ are perpendicular to each other. Therefore, the magnitude of the net force is:

$$
F_{\text{net}} = \sqrt{F_A^2 + F_C^2} = \sqrt{20^2 + 15^2} = \sqrt{400 + 225} = \sqrt{625} = 25\text{ dyne}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Coulomb's Law (Vacuum, Scalar) | $F = \frac{k q_1 q_2}{r^2} = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2}$ | Magnitude of force between point charges ($\text{N}$) |
| Electrostatic Constant ($k$) | $k = \frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N m}^2\text{ C}^{-2}$ | Proportionality constant in vacuum/air (SI) |
| Permittivity of Free Space ($\varepsilon_0$) | $\varepsilon_0 = 8.855 \times 10^{-12}\text{ C}^2 / (\text{N m}^2)$ | Dimensions: $[M^{-1} L^{-3} T^4 A^2]$ |
| Relative Permittivity ($\varepsilon_r$) | $\varepsilon_r = \frac{\varepsilon}{\varepsilon_0}$ | Dimensionless ratio ($1$ vacuum, $\approx 1$ air, $81$ water, $\infty$ metals) |
| Coulomb's Law (Medium, Scalar) | $F = \frac{1}{4\pi\varepsilon_0 \varepsilon_r}\frac{q_1 q_2}{r^2}$ | Force in an infinitely extended medium ($\text{N}$) |
| Coulomb's Law (Vector Form) | $\vec{F} = \frac{1}{4\pi\varepsilon_0 \varepsilon_r}\frac{q_1 q_2}{\|\vec{r}\|^3}\vec{r}$ | $\vec{r}$ from source to test charge; $q_1, q_2$ with sign ($\text{N}$) |
| Superposition Principle | $\vec{F}_{\text{net}} = \vec{F}_1 + \vec{F}_2 + \vec{F}_3 + \dots$ | Vector sum of individual two-body forces ($\text{N}$) |

---

## Common Mistakes and JEE Traps

- **Wrong:** Dropping a power of $r$ in the vector form by writing $\vec{F} = \frac{k q_1 q_2}{r^2} \vec{r}$.
  **Right:** Either write $\frac{k q_1 q_2}{|\vec{r}|^3} \vec{r}$ (with the full vector $\vec{r}$ in the numerator) or $\frac{k q_1 q_2}{|\vec{r}|^2} \hat{r}$ (with the unit vector $\hat{r}$ in the numerator).

- **Wrong:** Substituting $q_1$ and $q_2$ without signs in the vector form, or plugging signs into the scalar magnitude formula and getting a "negative magnitude."
  **Right:** Always use magnitudes ($|q_1|, |q_2|$) in the scalar formula $F = \frac{k |q_1| |q_2|}{r^2}$ and determine direction physically (like charges repel, opposite charges attract). Only include algebraic signs of $q_1$ and $q_2$ in the vector formula $\vec{F} = \frac{k q_1 q_2}{|\vec{r}|^3} \vec{r}$.

- **Wrong:** Assuming the electrostatic force on a charge $q_1$ due to $q_2$ changes when a third charge $q_3$ is brought nearby.
  **Right:** By the principle of superposition, the two-body force between $q_1$ and $q_2$ is completely unaffected by $q_3$. Only the **net** force on $q_1$ changes because you add $\vec{F}_{13}$ to $\vec{F}_{12}$.

- **Wrong:** Mixing CGS and SI units (for example, using $k = 9 \times 10^9$ when charges are in $\text{esu}$ and distances are in $\text{cm}$).
  **Right:** Use $k = 9 \times 10^9\text{ N m}^2\text{ C}^{-2}$ only when charges are in $\text{C}$ and distances are in $\text{m}$. In CGS units ($\text{esu}$, $\text{cm}$, $\text{dyne}$) in air or vacuum, $k = 1$.

---

## Quick Check (Try It Yourself)

**1.** Two point charges exert an electrostatic force of $162\text{ N}$ on each other in vacuum. If they are immersed in an infinitely extended tank of water ($\varepsilon_r = 81$) at the same separation, what is the new force between them?

<details>
<summary>Show Answer & Explanation</summary>

In an infinitely extended medium of relative permittivity $\varepsilon_r$, the electrostatic force is reduced by a factor of $\varepsilon_r$:

$$
F_{\text{water}} = \frac{F_{\text{vacuum}}}{\varepsilon_r} = \frac{162}{81} = 2\text{ N}
$$

</details>

**2.** A point charge $q_1 = +100\text{ }\mu\text{C}$ is at $A(1, 0, 2)\text{ m}$ and another point charge $q_2 = +200\text{ }\mu\text{C}$ is at $B(4, 4, 2)\text{ m}$. Find the magnitude of the electrostatic force between them in air.

<details>
<summary>Show Answer & Explanation</summary>

First find the separation vector $\vec{r}$ from $A$ to $B$:

$$
\vec{r} = (4 - 1)\hat{i} + (4 - 0)\hat{j} + (2 - 2)\hat{k} = 3\hat{i} + 4\hat{j}\text{ m}
$$

The distance between the charges is:

$$
r = \sqrt{3^2 + 4^2} = 5\text{ m}
$$

Now apply Coulomb's law in air:

$$
F = \frac{k q_1 q_2}{r^2} = \frac{(9 \times 10^9)(100 \times 10^{-6})(200 \times 10^{-6})}{5^2} = \frac{9 \times 10^9 \times 2 \times 10^{-2}}{25} = \frac{180}{25} = 7.2\text{ N}
$$

</details>

**3.** Equal charges $Q$ are placed at the four corners $A, B, C, D$ of a square of side $a$ in order. What is the magnitude of the net electrostatic force on the charge at $B$?

<details>
<summary>Show Answer & Explanation</summary>

The charge $+Q$ at $B$ experiences three repulsive forces:
- From $A$ (distance $a$): $F_A = \frac{k Q^2}{a^2}$ along $\vec{AB}$
- From $C$ (distance $a$): $F_C = \frac{k Q^2}{a^2}$ along $\vec{CB}$
- From $D$ (diagonal distance $a\sqrt{2}$): $F_D = \frac{k Q^2}{(a\sqrt{2})^2} = \frac{k Q^2}{2 a^2}$ along $\vec{DB}$

Since $\vec{F}_A$ and $\vec{F}_C$ are equal in magnitude and perpendicular to each other, their resultant $F_{AC}$ points along the diagonal $\vec{DB}$ with magnitude:

$$
F_{AC} = \sqrt{F_A^2 + F_C^2} = \sqrt{2} \frac{k Q^2}{a^2}
$$

Since $F_{AC}$ and $F_D$ point in the same direction along the diagonal, we add their magnitudes directly:

$$
F_{\text{net}} = F_{AC} + F_D = \sqrt{2}\frac{k Q^2}{a^2} + \frac{k Q^2}{2 a^2} = \frac{Q^2}{4\pi\varepsilon_0 a^2}\left(\sqrt{2} + \frac{1}{2}\right) = \left(\frac{1 + 2\sqrt{2}}{2}\right)\frac{Q^2}{4\pi\varepsilon_0 a^2}
$$

</details>

