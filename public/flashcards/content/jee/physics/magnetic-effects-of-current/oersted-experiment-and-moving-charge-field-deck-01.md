---
deckId: "jee-physics-magnetic-effects-of-current-oersted-experiment-and-moving-charge-field-deck-01"
lessonId: "jee-physics-magnetic-effects-of-current-oersted-experiment-and-moving-charge-field"
title: "Oersted Experiment and Magnetic Field of a Moving Charge"
subject: "Physics"
chapter: "Magnetic Effects of Current"
description: "Comprehensive flashcards covering Oersted's observation, frame dependence vs independence of magnetic fields, scalar and vector formulas for a moving point charge, perpendicularity rules, and numerical problem-solving."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [oersted-experiment, current, magnetism, fundamentals]
- **Source:** lesson notes / Oersted's Observation

**Front:**
What fundamental discovery did Hans Christian Oersted make in 1820 regarding electric currents and magnetism?

**Hint:**
Think about what happens to a compass needle when an electric switch is closed near a current-carrying wire.

**Solution:**
**Answer:** Oersted discovered that an electric current-carrying wire produces a magnetic field in the surrounding space, which causes a nearby compass needle to deflect from its rest position.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [moving-charge, magnetic-field, analogy, ripples]
- **Source:** lesson notes / Introduction

**Front:**
How does the field produced by a stationary electric charge differ fundamentally from that produced by a moving electric charge, using the water ripple analogy?

**Hint:**
Compare a motionless pebble on water versus a pebble dragged across the surface.

**Solution:**
**Answer:** A stationary electric charge produces only an electric field (like a motionless pebble creating no ripples), whereas a moving electric charge generates both an electric field and a surrounding magnetic field (like a dragged pebble creating a wake).

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [prerequisites, vectors, cross-product, right-hand-rule]
- **Source:** lesson notes / Prerequisites

**Front:**
What mathematical vector operation is essential for determining the direction of the magnetic field vector produced by a moving point charge?

**Hint:**
It involves two vectors ($\vec{v}$ and $\vec{r}$) and produces a third vector perpendicular to both.

**Solution:**
**Answer:** The vector cross product ($\vec{v} \times \vec{r}$), combined with the right-hand rule to find its precise orientation.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [scalar-formula, magnitude, moving-charge, magnetic-field]
- **Source:** lesson notes / Scalar Formula for Magnitude B

**Front:**
Write the scalar formula for the magnitude $B$ of the magnetic field produced by a point charge $q$ moving with speed $v$ at a distance $r$ when the position vector makes an angle $\theta$ with the velocity vector.

**Hint:**
It includes the magnetic constant $\frac{\mu_0}{4\pi}$, charge $q$, speed $v$, $\sin\theta$, and $r^2$ in the denominator.

**Solution:**
**Answer:** 
$$B = \left(\frac{\mu_0}{4\pi}\right) \frac{q v \sin\theta}{r^2}$$
where $\frac{\mu_0}{4\pi} = 10^{-7}\text{ T m/A}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-formula, moving-charge, magnetic-field, cross-product]
- **Source:** lesson notes / Vector Form of B

**Front:**
What is the full vector formula for the magnetic field $\vec{B}$ produced by a point charge $q$ moving with velocity $\vec{v}$ at position vector $\vec{r}$ relative to the charge?

**Hint:**
Replace $v \sin\theta$ with a cross product and adjust the denominator power from $r^2$ to $r^3$.

**Solution:**
**Answer:** 
$$\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \vec{r})}{r^3}$$
or equivalently $\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \hat{r})}{r^2}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [vector-formula, derivation, cross-product, denominator]
- **Source:** lesson notes / Vector Form of B

**Front:**
How is the denominator power changed from $r^2$ (in the scalar formula) to $r^3$ when converting the scalar magnetic field formula into vector form?

**Hint:**
Multiply both numerator and denominator of the scalar expression by $r$, and use the identity $|\vec{v} \times \vec{r}| = v r \sin\theta$.

**Solution:**
**Answer:** 
1. Start with scalar $B = \left(\frac{\mu_0}{4\pi}\right) \frac{q v \sin\theta}{r^2}$.
2. Multiply numerator and denominator by $r$: $B = \left(\frac{\mu_0}{4\pi}\right) \frac{q (v r \sin\theta)}{r^3}$.
3. Substitute the magnitude of the cross product $v r \sin\theta = |\vec{v} \times \vec{r}|$ and assign the direction via $\vec{v} \times \vec{r}$ to obtain $\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \vec{r})}{r^3}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical, scalar-formula, calculation, angle]
- **Source:** lesson notes / Example 1

**Front:**
A point charge $q = +2.0\ \mu\text{C}$ moves with speed $v = 3.0 \times 10^6\text{ m/s}$. Find the magnitude of $\vec{B}$ at $r = 0.20\text{ m}$ where $\theta = 30^\circ$. (Use $\frac{\mu_0}{4\pi} = 10^{-7}\text{ T m/A}$).

**Hint:**
Substitute $q = 2.0 \times 10^{-6}\text{ C}$, $v = 3.0 \times 10^6\text{ m/s}$, $\sin 30^\circ = 0.5$, and $r = 0.20\text{ m}$ into the scalar formula.

**Solution:**
**Answer:** 
1. $q = 2.0 \times 10^{-6}\text{ C}$, $v = 3.0 \times 10^6\text{ m/s}$, $r^2 = 0.04\text{ m}^2$, $\sin 30^\circ = 0.5$.
2. $B = (10^{-7}) \frac{(2.0 \times 10^{-6})(3.0 \times 10^6)(0.5)}{0.04}$.
3. $B = \frac{3.0 \times 10^{-7}}{4.0 \times 10^{-2}} = 7.5 \times 10^{-6}\text{ T}$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical, vector-formula, cross-product, unit-vectors]
- **Source:** lesson notes / Example 2

**Front:**
A charge $q = +4.0\ \mu\text{C}$ at the origin moves with $\vec{v} = 2.0 \times 10^5\ \hat{i}\text{ m/s}$. Find $\vec{B}$ at $P(0.30\text{ m}, 0.40\text{ m}, 0)$.

**Hint:**
Find $\vec{r} = 0.30\hat{i} + 0.40\hat{j}$, $r = 0.50\text{ m}$, $r^3 = 0.125\text{ m}^3$, and evaluate $\hat{i} \times \hat{j}$.

**Solution:**
**Answer:** 
1. $\vec{r} = 0.30\hat{i} + 0.40\hat{j}$, $r = 0.50\text{ m}$, $r^3 = 0.125\text{ m}^3$.
2. $\vec{v} \times \vec{r} = (2.0 \times 10^5\hat{i}) \times (0.30\hat{i} + 0.40\hat{j}) = 8.0 \times 10^4\ \hat{k}\text{ m}^2\text{/s}$.
3. $\vec{B} = (10^{-7}) \frac{(4.0 \times 10^{-6})(8.0 \times 10^4\hat{k})}{0.125} = 2.56 \times 10^{-7}\ \hat{k}\text{ T}$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [frame-dependence, moving-charge, wire, reference-frame]
- **Source:** lesson notes / Frame Dependence vs. Frame Independence

**Front:**
How does the magnetic field $\vec{B}$ due to a **single moving point charge** behave when viewed from different inertial reference frames?

**Hint:**
Consider an observer moving alongside the charge at the same velocity ($v = 0$ in that frame).

**Solution:**
**Answer:** It is **frame-dependent**. An observer moving along with the charge measures $v = 0$ and thus $\vec{B} = \vec{0}$, whereas other observers moving at different velocities measure nonzero and different values of $\vec{B}$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [frame-independence, current-carrying-wire, ions, electrons]
- **Source:** lesson notes / Frame Dependence vs. Frame Independence

**Front:**
How does the magnetic field $\vec{B}$ due to a macroscopic **current-carrying wire** behave when viewed from different inertial reference frames?

**Hint:**
What happens to the relative motion of free electrons and positive metal ions when an observer moves parallel to the wire?

**Solution:**
**Answer:** It is **frame-independent**. Even if an observer moves at the electron drift speed (making electrons stationary), the positive metal ions appear to move in the opposite direction with the same speed and charge density, producing the exact same net magnetic field $\vec{B}$.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, vector-formula, denominator, r-cubed]
- **Source:** lesson notes / Common Mistakes and JEE Traps 1

**Front:**
What is the common error when writing the vector formula for $\vec{B}$ regarding the denominator power, and what is the correct expression?

**Hint:**
Check whether $\vec{r}$ in the numerator contributes a power of distance.

**Solution:**
**Answer:** 
- **Wrong:** Writing $\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \vec{r})}{r^2}$.
- **Right:** Because $\vec{r}$ in the numerator adds a factor of $r$, the denominator must be $r^3$: $\vec{B} = \left(\frac{\mu_0}{4\pi}\right) \frac{q (\vec{v} \times \vec{r})}{r^3}$.

---

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, cross-product, sign-of-charge, electron]
- **Source:** lesson notes / Common Mistakes and JEE Traps 2

**Front:**
Why must you be extremely careful with the order of vectors in the cross product and the algebraic sign of $q$ when calculating $\vec{B}$ for a negative charge like an electron?

**Hint:**
Does the cross product commute ($\vec{v} \times \vec{r} = \vec{r} \times \vec{v}$)?

**Solution:**
**Answer:** Cross products do not commute ($\vec{v} \times \vec{r} = -(\vec{r} \times \vec{v})$), and a negative charge ($q < 0$) reverses the direction of $\vec{B}$. Reversing order or ignoring the sign of $q$ results in a $180^\circ$ directional error in $\vec{B}$.

---

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [right-hand-rule, cross-product, perpendicularity, directions]
- **Source:** lesson notes / Vector-Product Direction Rule and Perpendicularity

**Front:**
According to the right-hand rule for $\vec{v} \times \vec{r}$, what are the perpendicularity relationships between $\vec{B}$, $\vec{v}$, and $\vec{r}$?

**Hint:**
The cross product of two vectors is always perpendicular to both input vectors.

**Solution:**
**Answer:** The resulting magnetic field vector $\vec{B}$ is always strictly perpendicular to both the velocity vector $\vec{v}$ and the position vector $\vec{r}$ ($\vec{B} \perp \vec{v}$ and $\vec{B} \perp \vec{r}$).

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [perpendicularity, dot-product, verification, vector-calculus]
- **Source:** lesson notes / Example 2

**Front:**
How can you mathematically verify that a calculated magnetic field vector $\vec{B}$ is correct in direction relative to $\vec{v}$ and $\vec{r}$?

**Hint:**
What is the dot product of two orthogonal vectors?

**Solution:**
**Answer:** Take the dot products $\vec{B} \cdot \vec{v}$ and $\vec{B} \cdot \vec{r}$. If both dot products equal zero ($0$), $\vec{B}$ is correctly perpendicular to both vectors.

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electron-motion, 3d-coordinates, cross-product, calculation]
- **Source:** lesson notes / Example 3

**Front:**
An electron ($q = -1.6 \times 10^{-19}\text{ C}$) at $A(1, 0, 0)$ moves with $\vec{v} = 1.0 \times 10^6\ \hat{j}\text{ m/s}$. For $P(1, 1, 1)$, what is the relative position vector $\vec{r}$ and the cross product $\vec{v} \times \vec{r}$?

**Hint:**
$\vec{r} = \vec{r}_P - \vec{r}_A$. Evaluate $(1.0 \times 10^6\hat{j}) \times (\hat{j} + \hat{k})$.

**Solution:**
**Answer:** 
1. $\vec{r} = (1-1)\hat{i} + (1-0)\hat{j} + (1-0)\hat{k} = \hat{j} + \hat{k}$.
2. $\vec{v} \times \vec{r} = (1.0 \times 10^6\hat{j}) \times (\hat{j} + \hat{k}) = 1.0 \times 10^6(\hat{j}\times\hat{j} + \hat{j}\times\hat{k}) = 1.0 \times 10^6\ \hat{i}\text{ m}^2\text{/s}$.

---

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [permeability, free-space, constant, units]
- **Source:** lesson notes / Quick Formula Summary

**Front:**
What is the numerical value and physical unit of the magnetic constant $\frac{\mu_0}{4\pi}$ appearing in the moving charge magnetic field formula?

**Hint:**
$\mu_0 = 4\pi \times 10^{-7}\text{ T m/A}$. Divide by $4\pi$.

**Solution:**
**Answer:** $\frac{\mu_0}{4\pi} = 10^{-7}\text{ T m/A}$ (tesla-meter per ampere).

---

## Card 17
- **Type:** application
- **Difficulty:** easy
- **Tags:** [quick-check, zero-field, collinear, angle]
- **Source:** lesson notes / Quick Check 1

**Front:**
A proton moves along the $+x$-axis with speed $v$. What is the magnetic field $\vec{B}$ at a point located directly ahead on the $+x$-axis at distance $r$?

**Hint:**
What is the angle $\theta$ between $\vec{v}$ and $\vec{r}$ when both lie along the $+x$-axis?

**Solution:**
**Answer:** $\vec{B} = \vec{0}$ (zero). Since $\vec{v}$ and $\vec{r}$ are collinear, $\theta = 0^\circ$, so $\sin 0^\circ = 0$ (or $\vec{v} \times \vec{r} = \vec{0}$).

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [quick-check, observer-frames, ions, electrons]
- **Source:** lesson notes / Quick Check 2

**Front:**
If an observer moves parallel to a current-carrying wire at the electron drift speed $v_d$, why is the magnetic field they measure non-zero and identical to the stationary observer's measurement?

**Hint:**
Consider what charge carriers are moving relative to this moving observer.

**Solution:**
**Answer:** Electrons are stationary relative to this observer (producing zero field), but the positive metal ions now move in the opposite direction at speed $v_d$ and produce the exact same net magnetic field.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, relative-position, origin, coordinates]
- **Source:** lesson notes / Common Mistakes and JEE Traps 4

**Front:**
What is the error in using the coordinates of observation point $P(x_P, y_P, z_P)$ directly as the position vector $\vec{r}$ when the moving charge is located at $A(x_A, y_A, z_A) \neq (0,0,0)$?

**Hint:**
$\vec{r}$ must always connect the source point to the field point.

**Solution:**
**Answer:** Using $P$'s coordinates directly ignores the charge's position $A$. $\vec{r}$ must always be the relative position vector from the charge to point $P$: $\vec{r} = \vec{r}_P - \vec{r}_A$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-style, vector-identities, dot-product, cross-product]
- **Source:** lesson notes / Quick Check / Quiz Rephrase

**Front:**
A positive point charge $q$ moves with velocity $\vec{v} = v_0\hat{i}$, producing magnetic field $\vec{B}$ at point $P$. Which dot product combination of $\vec{B}$, $\vec{v}$, and $\vec{r}$ is guaranteed to be identically zero?

**Hint:**
Recall the orthogonality properties of the vector cross product $\vec{v} \times \vec{r}$.

**Solution:**
**Answer:** $\vec{B} \cdot (\vec{v} + \vec{r}) = 0$, because both individual dot products $\vec{B} \cdot \vec{v} = 0$ and $\vec{B} \cdot \vec{r} = 0$ are strictly zero due to perpendicularity.
