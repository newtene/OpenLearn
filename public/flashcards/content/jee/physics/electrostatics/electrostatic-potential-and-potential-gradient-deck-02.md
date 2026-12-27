---
deckId: "jee-physics-electrostatics-electrostatic-potential-and-potential-gradient-deck-02"
lessonId: "jee-physics-electrostatics-electrostatic-potential-and-potential-gradient"
title: "Potential Gradient, Uniform Fields, and Equipotential Surfaces"
subject: "Physics"
chapter: "Electrostatics"
description: "Covers potential gradient, relation between electric field and potential slope, uniform field potential differences, and equipotential surface properties."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrostatics, potential-gradient, definition]
- **Source:** lesson-text

**Front:** What is the **potential gradient** in an electric field, and what does its direction signify relative to the electric field vector?
**Hint:** Think about the spatial rate of change of potential and the direction of steepest descent.
**Solution:**
**Answer:**
1. Potential gradient is the rate of change of electrostatic potential with distance along a given direction ($\frac{dV}{dr}$).
2. Its direction is opposite to that of the electric field vector $\vec{E}$, meaning the electric field points in the direction of steepest decrease of potential.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [electrostatics, field-potential-relation, formula]
- **Source:** lesson-text

**Front:** What is the differential vector relation between electric field $\vec{E}$ and electrostatic potential $V$ in three dimensions?
**Hint:** Express $\vec{E}$ using the gradient operator $\nabla V$ and partial derivatives.
**Solution:**
**Answer:**
1. The electric field is the negative gradient of the potential: $\vec{E} = -\nabla V = -\left(\frac{\partial V}{\partial x}\hat{i} + \frac{\partial V}{\partial y}\hat{j} + \frac{\partial V}{\partial z}\hat{k}\right)$.
2. Along any radial coordinate $r$, the component is $E_r = -\frac{dV}{dr}$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrostatics, units, electric-field]
- **Source:** lesson-text

**Front:** Besides newtons per coulomb ($\text{N/C}$), what other common SI unit for electric field is derived directly from the potential gradient relation?
**Hint:** Look at $E = -\frac{dV}{dr}$ where $V$ is in volts and $r$ is in meters.
**Solution:**
**Answer:**
1. The electric field can be expressed in **volts per meter ($\text{V/m}$)**.
2. $\text{V/m}$ is dimensionally identical to $\text{N/C}$, as $1\text{ V/C}\cdot\text{m} = 1\text{ N/C}$.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrostatics, equipotential-surface, definition]
- **Source:** lesson-text

**Front:** What is an **equipotential surface**, and what is the potential difference between any two points lying on the same equipotential surface?
**Hint:** Check whether $V$ varies from point to point on such a surface.
**Solution:**
**Answer:**
1. An equipotential surface is a surface on which the electrostatic potential has the exact same value at every point.
2. The potential difference between any two points on an equipotential surface is zero ($\Delta V = 0$).

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [electrostatics, equipotential-surface, work-done]
- **Source:** lesson-text

**Front:** Prove that the work done in moving a test charge $q$ along an equipotential surface is always zero.
**Hint:** Use the work-potential relation $W = q(V_B - V_A)$.
**Solution:**
**Answer:**
1. By definition, points $A$ and $B$ on an equipotential surface satisfy $V_A = V_B$.
2. The work done by an external agent is $W_{\text{ext}} = q(V_B - V_A) = q(0) = 0$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [electrostatics, equipotential-surface, field-perpendicular]
- **Source:** lesson-text

**Front:** Prove that the electric field $\vec{E}$ must be perpendicular to an equipotential surface at every point.
**Hint:** Consider displacement $d\vec{l}$ along the surface where $dV = 0$ and use $dV = -\vec{E}\cdot d\vec{l}$.
**Solution:**
**Answer:**
1. For any displacement $d\vec{l}$ tangent to an equipotential surface, $dV = 0$.
2. Since $dV = -\vec{E}\cdot d\vec{l} = -|\vec{E}||d\vec{l}|\cos\theta = 0$ and neither $E$ nor $dl$ is zero, $\cos\theta = 0$, so $\theta = 90^\circ$, proving $\vec{E} \perp d\vec{l}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrostatics, uniform-field, potential-difference]
- **Source:** Example 2

**Front:** A uniform electric field $\vec{E} = 5\hat{i}\text{ N/C}$ is present. Find the potential difference $V_B - V_A$ between $A(0, 2\text{ m})$ and $B(5\text{ m}, 3\text{ m})$.
**Hint:** Use $V_B - V_A = -\vec{E}\cdot\vec{AB}$.
**Solution:**
**Answer:**
1. Displacement vector $\vec{AB} = (5-0)\hat{i} + (3-2)\hat{j} = (5\hat{i} + \hat{j})\text{ m}$.
2. Compute dot product: $V_B - V_A = -(5\hat{i})\cdot(5\hat{i} + \hat{j}) = -25\text{ V}$ (the $y$-component is perpendicular and contributes $0$).

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrostatics, uniform-field, projection]
- **Source:** Example 3

**Front:** In a uniform electric field $E = 20\text{ N/C}$ pointing to the right, point $B$ is $2\text{ cm}$ to the right of $A$, and point $D$ is $2\text{ cm}$ above $B$. What is $V_D - V_B$?
**Hint:** Check whether displacement $BD$ is parallel or perpendicular to $\vec{E}$.
**Solution:**
**Answer:**
1. The displacement from $B$ to $D$ is perpendicular to $\vec{E}$ (vertical vs horizontal field).
2. Therefore, $\Delta d = 0$, so $V_D - V_B = 0\text{ V}$ ($B$ and $D$ lie on the same vertical equipotential line).

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [electrostatics, shapes, equipotential-surfaces]
- **Source:** lesson-text

**Front:** Compare the shapes of equipotential surfaces for (1) an isolated point charge, (2) an infinite line charge, and (3) a uniform electric field.
**Hint:** Consider the spatial symmetry of $V$ in each case.
**Solution:**
**Answer:**
1. **Point charge:** Concentric spheres centered on the charge.
2. **Infinite line charge:** Coaxial cylinders surrounding the line.
3. **Uniform electric field:** Parallel planes perpendicular to the field lines.

---

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [electrostatics, traps, equipotential-intersection]
- **Source:** lesson-text

**Front:** Can two distinct equipotential surfaces ever intersect each other? Explain why or why not.
**Hint:** What would the electric potential and electric field direction be at the intersection point?
**Solution:**
**Answer:**
1. No, two equipotential surfaces at different potentials can never intersect.
2. If they intersected, the intersection point would simultaneously have two different potential values and two conflicting electric field directions, which is physically impossible.

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [electrostatics, field-lines, equipotential-spacing]
- **Source:** lesson-text

**Front:** How does the spacing between consecutive equipotential surfaces indicate the relative magnitude of the electric field strength in that region?
**Hint:** Use $E = -\frac{\Delta V}{\Delta d}$ with constant $\Delta V$.
**Solution:**
**Answer:**
1. For a fixed potential difference step $\Delta V$, the electric field magnitude is inversely proportional to spacing $\Delta d$ ($E \propto 1/\Delta d$).
2. Closer equipotential surfaces indicate a stronger electric field, while widely spaced surfaces indicate a weaker electric field.

---

## Card 12
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [electrostatics, quiz, uniform-field]
- **Source:** Example 3 / Quiz EPG-3

**Front:** A uniform electric field of $10\text{ N/C}$ points in the $+x$ direction. If you move $4\text{ m}$ in the $+x$ direction, what is the change in potential $\Delta V = V_{\text{final}} - V_{\text{initial}}$?
**Hint:** Use $\Delta V = -E\,\Delta x$.
**Solution:**
**Answer:**
1. $\Delta x = 4\text{ m}$ along $\vec{E}$.
2. $\Delta V = -E\,\Delta x = -(10\text{ N/C})(4\text{ m}) = -40\text{ V}$.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrostatics, potential-gradient, physical-meaning]
- **Source:** lesson-text

**Front:** Why is a negative sign essential in the gradient relation $E_r = -\frac{dV}{dr}$?
**Hint:** Consider whether potential increases or decreases when moving along the electric field direction.
**Solution:**
**Answer:**
1. The negative sign ensures that $\vec{E}$ points in the direction where potential decreases most rapidly.
2. If you move along $\vec{E}$, potential drops ($dV < 0$), making the gradient term positive when multiplied by $-1$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, cartesian-components, potential]
- **Source:** lesson-text

**Front:** Given a scalar potential function $V(x, y, z) = 3x^2y - 2yz^2$, how do you find the electric field component $E_y$ at any point?
**Hint:** Take the partial derivative of $V$ with respect to $y$ keeping $x$ and $z$ constant, then negate it.
**Solution:**
**Answer:**
1. Compute partial derivative $\frac{\partial V}{\partial y} = 3x^2 - 2z^2$.
2. Apply $E_y = -\frac{\partial V}{\partial y} = -(3x^2 - 2z^2) = 2z^2 - 3x^2$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrostatics, calculation, potential-gradient]
- **Source:** Example 7

**Front:** Parallel equipotential surfaces are spaced $0.05\text{ m}$ apart perpendicularly, with a potential difference of $50\text{ V}$ between adjacent surfaces. What is the magnitude of the electric field?
**Hint:** Use $E = \frac{\Delta V}{\Delta d}$.
**Solution:**
**Answer:**
1. Identify $\Delta V = 50\text{ V}$ and perpendicular spacing $\Delta d = 0.05\text{ m}$.
2. Calculate $E = \frac{50}{0.05} = 1000\text{ V/m}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [electrostatics, radial-vs-cartesian, gradient]
- **Source:** lesson-text

**Front:** Compare how spherical symmetry simplifies the general gradient $\vec{E} = -\nabla V$ into the radial form $E_r = -\frac{dV}{dr}$.
**Hint:** Note which angular coordinates vanish in spherically symmetric potentials like $V(r)$.
**Solution:**
**Answer:**
1. In spherical symmetry, potential depends only on radial distance $r$, so partial derivatives with respect to angular coordinates ($\theta, \phi$) are zero.
2. The full gradient operator $\nabla V$ reduces to the simple radial derivative $\frac{dV}{dr}\hat{r}$, giving $E_r = -\frac{dV}{dr}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrostatics, common-mistakes, tilted-surfaces]
- **Source:** lesson-text

**Front:** In problems where equipotential surfaces are tilted at an angle $\theta$ to a coordinate axis, why is it a trap to divide $\Delta V$ directly by the coordinate interval $\Delta x$ instead of perpendicular spacing $\Delta d$?
**Hint:** Remember that the electric field is strictly perpendicular to equipotential surfaces, so the gradient distance is the normal distance.
**Solution:**
**Answer:**
1. The electric field is defined by the normal distance across equipotential surfaces, not horizontal coordinate projections.
2. Using $\Delta x$ directly ignores the tilt angle, whereas the correct perpendicular distance is $\Delta d = \Delta x \sin\theta$ (or $\cos\theta$ depending on orientation).

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electrostatics, line-integral, conservative-field]
- **Source:** lesson-text

**Front:** Prove that the line integral $\oint \vec{E}\cdot d\vec{l}$ around any closed loop in an electrostatic field is identically zero.
**Hint:** Use the fact that electrostatic force is conservative and relates to potential difference $\Delta V$.
**Solution:**
**Answer:**
1. Potential difference around a closed loop starting and ending at the same point $A$ is $V_A - V_A = 0$.
2. Since $\Delta V = -\oint \vec{E}\cdot d\vec{l}$, it follows that $\oint \vec{E}\cdot d\vec{l} = 0$, proving electrostatic fields are conservative.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrostatics, potential-gradient, angle-determination]
- **Source:** Example 7

**Front:** Equipotential surfaces are tilted at $37^\circ$ to the $+x$-axis with potential increasing to the right by $60\text{ V}$ per $10\text{ cm}$ interval along the $x$-axis ($\sin 37^\circ = 0.6$). What is the direction angle of $\vec{E}$ with the $+x$-axis?
**Hint:** $\vec{E}$ is perpendicular to the surfaces and points toward decreasing potential.
**Solution:**
**Answer:**
1. Surfaces make $37^\circ$ with $+x$, so normals make $37^\circ \pm 90^\circ$ with $+x$.
2. Since potential increases to the right, $\vec{E}$ points up and left toward lower potential, giving an angle of $37^\circ + 90^\circ = 127^\circ$ with the $+x$-axis.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [electrostatics, quiz, gradient]
- **Source:** lesson-text / Quiz EPG-6

**Front:** If the electric potential in a region is given by $V(x) = 4x^2 - 3x$, what is the $x$-component of the electric field $E_x$ at $x = 2\text{ m}$?
**Hint:** Use $E_x = -\frac{dV}{dx}$.
**Solution:**
**Answer:**
1. Differentiate $V(x)$ with respect to $x$: $\frac{dV}{dx} = 8x - 3$.
2. Substitute $x = 2$: $\frac{dV}{dx} = 8(2) - 3 = 13\text{ V/m}$.
3. Apply negative sign: $E_x = -13\text{ V/m}$.

---
