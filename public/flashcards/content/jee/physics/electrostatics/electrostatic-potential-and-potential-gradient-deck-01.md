---
deckId: "jee-physics-electrostatics-electrostatic-potential-and-potential-gradient-deck-01"
lessonId: "jee-physics-electrostatics-electrostatic-potential-and-potential-gradient"
title: "Electrostatic Potential Fundamentals and Point Charges"
subject: "Physics"
chapter: "Electrostatics"
description: "Covers definition of electrostatic potential, scalar nature, units, potential difference, work done by external and electric fields, potential due to point charges, and superposition."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrostatics, potential, definition]
- **Source:** lesson-text

**Front:** What is the physical definition of electrostatic potential $V$ at a point in an electric field, and why is it defined per unit test charge?
**Hint:** Think about potential energy $U$ and how to characterize the electric environment independently of the probe charge.
**Solution:**
**Answer:**
1. Electrostatic potential $V$ at any point is defined as the electrostatic potential energy $U$ per unit positive test charge $q_0$, given by $V = \frac{U}{q_0}$.
2. It is defined per unit test charge to characterize the electrical state of space due to source charges independently of the magnitude of the test charge placed in it.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrostatics, potential, units]
- **Source:** lesson-text

**Front:** What are the SI unit and the dimensional formula of electrostatic potential $V$?
**Hint:** Relate potential to energy ($W = qV$) and fundamental mechanical and electrical dimensions.
**Solution:**
**Answer:**
1. The SI unit of electrostatic potential is the volt ($\text{V}$), which is equivalent to joule per coulomb ($\text{J/C}$).
2. The dimensional formula is derived from energy $[M^1 L^2 T^{-2}]$ divided by charge $[I^1 T^1]$, giving $[M^1 L^2 T^{-3} I^{-1}]$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrostatics, potential, scalar]
- **Source:** lesson-text

**Front:** Is electrostatic potential a scalar or a vector quantity, and what does its algebraic sign indicate?
**Hint:** Consider how potential energy and charge combine, and what positive vs. negative potential means relative to infinity.
**Solution:**
**Answer:**
1. Electrostatic potential is a scalar quantity because potential energy $U$ and charge $q_0$ are both scalars.
2. A positive potential indicates that a positive test charge has positive potential energy relative to infinity (repulsive field), while a negative potential indicates negative potential energy (attractive field).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [electrostatics, potential, point-charge]
- **Source:** lesson-text

**Front:** What is the formula for the electrostatic potential $V$ at a radial distance $r$ from a point charge $Q$, assuming zero potential at infinity?
**Hint:** Integrate the electric field of a point charge $E = kq/r^2$ from infinity to $r$.
**Solution:**
**Answer:**
1. The potential at distance $r$ from a point charge $Q$ is $V = \frac{kQ}{r}$, where $k = \frac{1}{4\pi\varepsilon_0}$.
2. A positive point charge produces positive potential everywhere, while a negative point charge produces negative potential.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, superposition, potential]
- **Source:** lesson-text

**Front:** How do you calculate the net electrostatic potential at a point due to a system of discrete point charges $q_1, q_2, \dots, q_n$ at distances $r_1, r_2, \dots, r_n$?
**Hint:** Recall whether potential obeys vector addition or algebraic addition.
**Solution:**
**Answer:**
1. Because electric potential is a scalar quantity, it obeys the simple algebraic superposition principle.
2. The net potential is the algebraic sum of the individual potentials: $V = \sum_{i=1}^n \frac{kq_i}{r_i} = V_1 + V_2 + \dots + V_n$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [electrostatics, potential-difference, work-done]
- **Source:** lesson-text

**Front:** Derive the relation between potential difference $\Delta V = V_B - V_A$ and the electric field $\vec{E}$ along a path from point $A$ to point $B$.
**Hint:** Use the work-energy relation for a test charge $q_0$ moving in an electric force field $\vec{F} = q_0\vec{E}$.
**Solution:**
**Answer:**
1. The change in potential energy when moving $q_0$ from $A$ to $B$ is $\Delta U = U_B - U_A = -W_{\text{elec}} = -\int_A^B \vec{F}_e \cdot d\vec{l}$.
2. Dividing by $q_0$ and using $\vec{F}_e = q_0\vec{E}$, we obtain $\Delta V = V_B - V_A = \frac{\Delta U}{q_0} = -\int_A^B \vec{E} \cdot d\vec{l}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [electrostatics, external-work, potential]
- **Source:** lesson-text

**Front:** How is the electric potential $V_P$ at point $P$ defined in terms of the work done by an external agent bringing a test charge $q$ from infinity without changing its kinetic energy?
**Hint:** Relate external agent force to electrostatic force ($\vec{F}_{\text{ext}} = -\vec{F}_{\text{elec}}$) and set $\Delta K = 0$.
**Solution:**
**Answer:**
1. For slow movement with constant kinetic energy ($\Delta K = 0$), the work done by the external agent equals the negative of the work done by the electric field: $(W_{\infty \to P})_{\text{ext}} = -(W_{\infty \to P})_{\text{elec}}$.
2. Dividing by charge $q$ gives $V_P = \frac{(W_{\infty \to P})_{\text{ext}}}{q} = -\int_\infty^P \vec{E} \cdot d\vec{l}$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrostatics, work-done, calculation]
- **Source:** Example 1

**Front:** A $1\ \mu\text{C}$ charge is shifted from point $A$ to point $B$, and the work done by an external agent against electrostatic forces is $40\ \mu\text{J}$. What is the potential difference $V_A - V_B$?
**Hint:** Use $(W_{AB})_{\text{ext}} = q(V_B - V_A)$ and then invert for $V_A - V_B$.
**Solution:**
**Answer:**
1. Substitute into $(W_{AB})_{\text{ext}} = q(V_B - V_A)$: $40\ \mu\text{J} = (1\ \mu\text{C})(V_B - V_A) \implies V_B - V_A = 40\text{ V}$.
2. Inverting the sign gives $V_A - V_B = -40\text{ V}$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [electrostatics, scalar, vector, field-vs-potential]
- **Source:** lesson-text

**Front:** Compare electric field $\vec{E}$ and electric potential $V$ in terms of mathematical type, ease of calculation for multiple charges, and physical meaning.
**Hint:** Contrast vector components with scalar algebraic addition.
**Solution:**
**Answer:**
1. **Mathematical type:** $\vec{E}$ is a vector field requiring $x, y, z$ components, while $V$ is a scalar field.
2. **Superposition:** Adding potentials requires simple algebraic addition, whereas adding electric fields requires vector addition.
3. **Physical meaning:** $\vec{E}$ points in the direction of maximum force on a test charge, while $V$ represents potential energy per unit charge.

---

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [electrostatics, common-mistakes, potential-signs]
- **Source:** lesson-text

**Front:** Why must you be careful with the signs of charges and work when applying $V = \frac{kQ}{r}$ and $\Delta V = -\int \vec{E}\cdot d\vec{l}$?
**Hint:** Think about attractive vs repulsive interactions and whether work is done by or against the field.
**Solution:**
**Answer:**
1. Source charge signs ($\pm Q$) directly determine whether $V$ is positive or negative; omitting the sign yields completely wrong potential values.
2. Work formulas depend strictly on initial and final positions along the integration path; sign errors in path bounds or charge values invert potential differences.

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [electrostatics, point-charge, equipotential]
- **Source:** lesson-text

**Front:** Describe the spatial distribution of electric potential around an isolated positive point charge $Q$.
**Hint:** Consider radial symmetry and how $V = kQ/r$ behaves as $r$ increases.
**Solution:**
**Answer:**
1. The potential $V = \frac{kQ}{r}$ is spherically symmetric around the charge.
2. $V$ is positive everywhere, decreases monotonically with distance $r$, and approaches zero as $r \to \infty$.

---

## Card 12
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [electrostatics, quiz, potential-difference]
- **Source:** Example 1 / Quiz EPG-1

**Front:** A charge of $2\ \mu\text{C}$ is moved slowly by an external agent from point $A$ (potential $15\text{ V}$) to point $B$ (potential $35\text{ V}$). How much work is done by the external agent?
**Hint:** Use $W_{\text{ext}} = q(V_B - V_A)$.
**Solution:**
**Answer:**
1. Identify $q = 2\ \mu\text{C}$, $V_A = 15\text{ V}$, and $V_B = 35\text{ V}$.
2. Calculate external work: $W_{\text{ext}} = (2 \times 10^{-6}\text{ C}) \times (35\text{ V} - 15\text{ V}) = 40\ \mu\text{J}$.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrostatics, reference-point, infinity]
- **Source:** lesson-text

**Front:** Why is infinity conventionally chosen as the reference point where electric potential $V$ is set to zero for localized charges?
**Hint:** What happens to Coulomb forces and potential energy when charges are infinitely separated?
**Solution:**
**Answer:**
1. At infinite separation ($r \to \infty$), the electrostatic interaction force and potential energy between localized charges drop to zero.
2. Setting $V_\infty = 0$ provides a consistent, standardized baseline for absolute potential calculations without requiring arbitrary system boundaries.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, system-potential, multiple-charges]
- **Source:** lesson-text

**Front:** Write the general formula for the total electrostatic potential energy $U$ of a system of three discrete point charges $q_1, q_2, q_3$ separated by distances $r_{12}, r_{23}, r_{13}$.
**Hint:** Sum the pair-wise interaction energies.
**Solution:**
**Answer:**
1. The total electrostatic potential energy is the sum of interaction energies of all unique charge pairs:
$U = k\left(\frac{q_1q_2}{r_{12}} + \frac{q_2q_3}{r_{23}} + \frac{q_1q_3}{r_{13}}\right)$.
2. Each pair is counted exactly once.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrostatics, calculation, superposition]
- **Source:** lesson-text

**Front:** Two point charges $+4\ \mu\text{C}$ and $-2\ \mu\text{C}$ are placed $6\text{ cm}$ apart. At what point(s) on the line joining them is the electrostatic potential zero?
**Hint:** Set $V = \frac{k(4\ \mu\text{C})}{x} + \frac{k(-2\ \mu\text{C})}{6-x} = 0$ for points between them or outside.
**Solution:**
**Answer:**
1. For a point between them at distance $x$ from $+4\ \mu\text{C}$: $\frac{4}{x} = \frac{2}{6-x} \implies 24 - 4x = 2x \implies 6x = 24 \implies x = 2\text{ cm}$.
2. For a point outside on the side of the smaller charge at distance $y$ from $-2\ \mu\text{C}$: $\frac{4}{6+y} = \frac{2}{y} \implies 4y = 12 + 2y \implies 2y = 12 \implies y = 6\text{ cm}$ (i.e., $12\text{ cm}$ from $+4\ \mu\text{C}$).

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [electrostatics, potential-vs-field, point-charge]
- **Source:** lesson-text

**Front:** How do the radial dependence of electric field ($E \propto 1/r^2$) and electric potential ($V \propto 1/r$) differ for a point charge, and what are the graphical consequences?
**Hint:** Compare the slopes and rates of decay on a log-log or standard coordinate plot.
**Solution:**
**Answer:**
1. Electric field falls off inversely with the square of distance ($E \propto 1/r^2$), whereas potential falls off inversely with distance ($V \propto 1/r$).
2. On a $V$ vs $r$ graph, the curve is less steep than on an $E$ vs $r$ graph, and the negative slope of $V(r)$ equals $E(r)$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrostatics, traps, potential-energy]
- **Source:** lesson-text

**Front:** Is the electrostatic potential energy of a two-charge system always positive if both charges are positive? Explain.
**Hint:** Check $U = \frac{kq_1q_2}{r}$ when both $q_1, q_2 > 0$.
**Solution:**
**Answer:**
1. Yes, when both charges have the same sign ($q_1q_2 > 0$), $U = \frac{kq_1q_2}{r}$ is positive, reflecting the work required to bring them together from infinity against mutual repulsion.
2. If opposite signs, $U$ is negative, representing an attractive bound system.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electrostatics, multi-charge, derivation]
- **Source:** lesson-text

**Front:** Prove that the work done in assembling a system of point charges is independent of the order in which the charges are brought in from infinity.
**Hint:** Consider pairwise interaction potentials which depend only on final separation distances.
**Solution:**
**Answer:**
1. The electrostatic force is conservative, meaning work done depends only on initial and final configurations, not the path or assembly sequence.
2. The total potential energy $U = \sum_{i < j} \frac{kq_iq_j}{r_{ij}}$ is a state function of the final pairwise distances, making assembly work path-independent.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrostatics, energy-conservation, particle-motion]
- **Source:** lesson-text

**Front:** An alpha particle ($q = +2e$, mass $m$) is fired directly toward a stationary heavy nucleus of atomic number $Z$ from a great distance with initial kinetic energy $K$. What is its distance of closest approach $r_{\text{min}}$?
**Hint:** At closest approach, final kinetic energy is zero, so initial kinetic energy equals electrostatic potential energy.
**Solution:**
**Answer:**
1. Set initial kinetic energy equal to potential energy at closest distance $r_{\text{min}}$: $K = \frac{k(2e)(Ze)}{r_{\text{min}}}$.
2. Solve for $r_{\text{min}}$: $r_{\text{min}} = \frac{2kZe^2}{K}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [electrostatics, quiz, superposition]
- **Source:** lesson-text

**Front:** Two equal point charges $Q$ are placed at $(0, a)$ and $(0, -a)$ in the $xy$-plane. What is the electrostatic potential at the origin $(0, 0)$?
**Hint:** Sum the potentials due to both charges at distance $a$.
**Solution:**
**Answer:**
1. Potential from the charge at $(0, a)$ is $V_1 = \frac{kQ}{a}$.
2. Potential from the charge at $(0, -a)$ is $V_2 = \frac{kQ}{a}$.
3. Net potential at origin: $V = V_1 + V_2 = \frac{2kQ}{a}$.

---
