---
deckId: "jee-physics-rotational-motion-inertia-theorems-cavities-deck-01"
lessonId: "jee-physics-rotational-motion-inertia-theorems-cavities"
title: "Theorems of Moment of Inertia and Cavity Problems - Deck 1"
subject: "Physics"
chapter: "Rotational Motion"
description: "Covers perpendicular and parallel axis theorems, conditions, derivations, standard applications, and cavity problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [moment-of-inertia, perpendicular-axis-theorem, 2d-lamina]
- **Source:** lesson-notes

**Front:**
What is the precise statement and physical condition for the Perpendicular Axis Theorem?

**Hint:**
Think about a flat 2D sheet lying in the $xy$-plane and how distance squared decomposes in orthogonal directions.

**Solution:**
**Answer:**
1. The Perpendicular Axis Theorem states that for any planar lamina (2D object of negligible thickness) lying in the $xy$-plane, $I_z = I_x + I_y$.
2. $I_x$ and $I_y$ are moments of inertia about mutually perpendicular axes in the plane intersecting at the origin.
3. $I_z$ is the moment of inertia about the axis perpendicular to the plane passing through the same intersection point.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [moment-of-inertia, parallel-axis-theorem, rigid-bodies]
- **Source:** lesson-notes

**Front:**
State the Parallel Axis Theorem and specify whether it is restricted to 2D objects or applies to 3D objects as well.

**Hint:**
Consider how shifting an axis sideways from the center of mass affects rotational inertia.

**Solution:**
**Answer:**
1. The theorem states that $I = I_{\text{CM}} + Md^2$, where $I_{\text{CM}}$ is the moment of inertia about a central axis through the center of mass.
2. $M$ is the total mass of the body and $d$ is the perpendicular distance between the parallel axes.
3. Unlike the Perpendicular Axis Theorem, it applies to **both** 2D planar and 3D solid rigid bodies.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [cavity-problems, superposition-principle, moment-of-inertia]
- **Source:** lesson-notes

**Front:**
What is the underlying physical principle used to find the moment of inertia of a body with a cavity or cut-out?

**Hint:**
Think of treating the missing mass as negative mass superimposed on the complete body.

**Solution:**
**Answer:**
1. The principle of superposition / subtraction is used for cavity problems.
2. The body with a cavity is treated as the complete body (without cavity) minus the removed cut-out portion.
3. $I_{\text{remaining}} = I_{\text{complete}} - I_{\text{removed}}$, where each component's moment of inertia is calculated about the same axis using appropriate theorems.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [perpendicular-axis-theorem, ring, diameter]
- **Source:** lesson-notes

**Front:**
Using the Perpendicular Axis Theorem, derive the moment of inertia of a uniform circular ring of mass $M$ and radius $R$ about any of its diameters.

**Hint:**
Consider the two orthogonal diameters in the plane of the ring and its central perpendicular axis $z$.

**Solution:**
**Answer:**
1. For a ring about its central perpendicular axis, $I_z = MR^2$.
2. By symmetry, two mutually perpendicular diameters in the plane have equal moments of inertia: $I_x = I_y = I_{\text{dia}}$.
3. By the Perpendicular Axis Theorem, $I_z = I_x + I_y \implies MR^2 = 2I_{\text{dia}} \implies I_{\text{dia}} = \frac{1}{2}MR^2$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rectangular-plate, perpendicular-axis-theorem, moment-of-inertia]
- **Source:** lesson-notes

**Front:**
What is the moment of inertia of a uniform rectangular plate of mass $M$, length $l$, and breadth $b$ about an axis passing through its center and perpendicular to its plane?

**Hint:**
Slice the plate into parallel strips or use in-plane central axes parallel to length and breadth.

**Solution:**
**Answer:**
1. In-plane central axes parallel to breadth $b$ and length $l$ have moments of inertia $I_1 = \frac{1}{12}Ml^2$ and $I_2 = \frac{1}{12}Mb^2$.
2. By the Perpendicular Axis Theorem, the perpendicular central axis is $I_3 = I_1 + I_2$.
3. Therefore, $I_3 = \frac{M(l^2 + b^2)}{12}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [square-plate, perpendicular-axis-theorem, in-plane-axis]
- **Source:** lesson-notes

**Front:**
Find the moment of inertia of a uniform square plate of mass $m$ and side $a$ about an axis passing through its center of mass and lying in its plane, parallel to one of its sides.

**Hint:**
Use the square plate perpendicular axis formula $I_{\perp} = \frac{ma^2}{6}$ and symmetry between orthogonal in-plane axes.

**Solution:**
**Answer:**
1. For a square plate, the perpendicular axis through the center has $I_{\perp} = \frac{m(a^2 + a^2)}{12} = \frac{ma^2}{6}$.
2. By symmetry, two orthogonal in-plane axes through the center have equal moments of inertia $I$.
3. By the Perpendicular Axis Theorem, $2I = I_{\perp} = \frac{ma^2}{6} \implies I = \frac{ma^2}{12}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parallel-axis-theorem, proof, center-of-mass]
- **Source:** lesson-notes

**Front:**
Outline the key steps in the step-by-step derivation of the Parallel Axis Theorem $I_P = I_{\text{CM}} + Md^2$.

**Hint:**
Set the origin at the center of mass so that $\sum m_i x_i = 0$, and expand $(x_i - a)^2 + (y_i - b)^2$.

**Solution:**
**Answer:**
1. Express $I_P = \sum m_i [(x_i - a)^2 + (y_i - b)^2]$ for a parallel axis shifted by $(a, b)$ where $d^2 = a^2 + b^2$.
2. Expand squares to get $\sum m_i(x_i^2 + y_i^2) + (a^2+b^2)\sum m_i - 2a\sum m_i x_i - 2b\sum m_i y_i$.
3. Since the origin is at the CM, $\sum m_i x_i = 0$ and $\sum m_i y_i = 0$, leaving $I_P = I_{\text{CM}} + Md^2$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [cross-rods, perpendicular-axis-theorem, angle-bisector]
- **Source:** lesson-notes

**Front:**
Two identical rods of mass $M$ and length $L$ form a perpendicular cross at their midpoints. Derive its moment of inertia about an in-plane angle bisector.

**Hint:**
First find $I_z$ for the cross about the normal axis through the center, then use in-plane symmetry and the Perpendicular Axis Theorem.

**Solution:**
**Answer:**
1. Normal central axis moment of inertia: $I_z = \frac{ML^2}{12} + \frac{ML^2}{12} = \frac{ML^2}{6}$.
2. The two orthogonal in-plane angle bisectors have equal moments of inertia $I$ by symmetry.
3. By the Perpendicular Axis Theorem, $I_z = 2I \implies \frac{ML^2}{6} = 2I \implies I = \frac{ML^2}{12}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [triangular-plate, parallel-axis-theorem, square-completion]
- **Source:** lesson-notes

**Front:**
A uniform right-angled isosceles triangular plate of mass $M$ and equal sides $a$ has an in-plane axis $AA'$ along its hypotenuse. What is $I_{AA'}$?

**Hint:**
Complete the triangle into a square of side $a$ and mass $2M$ using an identical reflected triangle.

**Solution:**
**Answer:**
1. Completing the triangle into a square of side $a$ and mass $2M$ gives a diagonal moment of inertia of $\frac{(2M)a^2}{12} = \frac{Ma^2}{6}$.
2. Because the triangular plate is half of the square and symmetrically placed about the diagonal, $I_{AA'} = \frac{1}{2} \left(\frac{Ma^2}{6}\right) = \frac{Ma^2}{12}$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [triangular-plate, parallel-axis-theorem, center-of-mass]
- **Source:** lesson-notes

**Front:**
For the right-angled isosceles triangular plate (mass $M$, side $a$), find the moment of inertia about the axis $CC'$ parallel to the hypotenuse $AA'$ passing through its center of mass.

**Hint:**
The center of mass of the triangle lies at perpendicular distance $d = \frac{a}{3\sqrt{2}}$ from the hypotenuse $AA'$. Apply the Parallel Axis Theorem.

**Solution:**
**Answer:**
1. We know $I_{AA'} = \frac{Ma^2}{12}$ and the COM distance from $AA'$ is $d = \frac{a}{3\sqrt{2}}$.
2. Using the Parallel Axis Theorem ($I_{AA'} = I_{CC'} + Md^2$): $I_{CC'} = I_{AA'} - Md^2$.
3. $I_{CC'} = \frac{Ma^2}{12} - M\left(\frac{a}{3\sqrt{2}}\right)^2 = \frac{Ma^2}{12} - \frac{Ma^2}{18} = \frac{Ma^2}{36}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [cavity-problem, solid-sphere, parallel-axis-theorem]
- **Source:** lesson-notes

**Front:**
A spherical cavity of radius $R/2$ is cut from a uniform solid sphere of radius $R$ touching its outer surface. If the remaining mass is $M$, find the mass of the complete uncut sphere $M_{\text{complete}}$.

**Hint:**
Relate density $\rho$ to the volume of the complete sphere and the removed smaller sphere.

**Solution:**
**Answer:**
1. Volume of complete sphere $V_c = \frac{4}{3}\pi R^3$; volume of cavity $V_r = \frac{4}{3}\pi (R/2)^3 = \frac{1}{8}V_c$.
2. Remaining volume $V_{\text{rem}} = V_c(1 - \frac{1}{8}) = \frac{7}{8}V_c$.
3. Since $M = \rho V_{\text{rem}}$ and $M_{\text{complete}} = \rho V_c$, we get $M_{\text{complete}} = \frac{8}{7}M$ and $M_{\text{removed}} = \frac{1}{7}M$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [cavity-problem, solid-sphere, moment-of-inertia]
- **Source:** lesson-notes

**Front:**
A spherical cavity of radius $R/2$ is cut from a solid sphere of radius $R$ touching the outer surface. What is the moment of inertia of the cavity sphere about an axis through the original sphere's center $O$ perpendicular to the line of centers?

**Hint:**
Use the Parallel Axis Theorem for the removed cavity mass, noting its center is at distance $d = R/2$ from $O$.

**Solution:**
**Answer:**
1. Mass of removed sphere $M_{\text{removed}} = \frac{1}{7}M$ and its radius is $R' = R/2$.
2. About its own center, $I_{\text{CM}} = \frac{2}{5} M_{\text{removed}} (R')^2 = \frac{2}{5} \left(\frac{1}{7}M\right) \left(\frac{R}{2}\right)^2 = \frac{1}{70}MR^2$.
3. Shifting axis to $O$ at distance $d = R/2$: $I_{\text{rem-about-O}} = I_{\text{CM}} + M_{\text{removed}} d^2 = \frac{1}{70}MR^2 + \frac{1}{7}M\left(\frac{R}{2}\right)^2 = \frac{1}{20}MR^2$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [theorems-comparison, perpendicular-axis, parallel-axis]
- **Source:** lesson-notes

**Front:**
Compare the Perpendicular Axis Theorem and the Parallel Axis Theorem regarding object dimensionality and axis placement restrictions.

**Hint:**
Check whether 3D objects are allowed and whether axes must intersect or be parallel.

**Solution:**
**Answer:**
1. **Dimensionality:** Perpendicular Axis Theorem is strictly for 2D planar laminae; Parallel Axis Theorem applies to both 2D and 3D bodies.
2. **Axis Relationship:** Perpendicular Axis Theorem relates three mutually intersecting orthogonal axes (two in-plane, one normal); Parallel Axis Theorem relates two parallel axes where one must pass through the center of mass.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [moment-of-inertia, center-of-mass, minimum-inertia]
- **Source:** lesson-notes

**Front:**
Among all parallel axes passing through a rigid body, about which axis is the moment of inertia guaranteed to be minimum, and why?

**Hint:**
Examine the term $Md^2$ in the Parallel Axis Theorem $I = I_{\text{CM}} + Md^2$.

**Solution:**
**Answer:**
1. The moment of inertia is minimum about the axis passing through the **center of mass (CM)**.
2. Because $I = I_{\text{CM}} + Md^2$ and $Md^2 \ge 0$ for any distance $d > 0$, $I$ is strictly minimized when $d = 0$ (i.e., at the CM axis).

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, perpendicular-axis-theorem, 3d-objects]
- **Source:** lesson-notes

**Front:**
*JEE Trap:* A student tries to apply the Perpendicular Axis Theorem ($I_z = I_x + I_y$) to a solid sphere to find its moment of inertia about a diameter using orthogonal diameters. Why is this invalid?

**Hint:**
Recall the strict geometric condition on the Perpendicular Axis Theorem regarding object thickness.

**Solution:**
**Answer:**
1. A solid sphere is a 3-dimensional object, not a 2D planar lamina.
2. The Perpendicular Axis Theorem requires the object to have negligible thickness in the plane of the in-plane axes ($xy$-plane), which fails for 3D bodies.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, parallel-axis-theorem, non-cm-axis]
- **Source:** lesson-notes

**Front:**
*JEE Trap:* A student calculates the moment of inertia of a rod about an axis at distance $d$ from one end by writing $I = I_{\text{end}} + Md^2$. Explain the error.

**Hint:**
Check the mandatory requirement for the base axis in the Parallel Axis Theorem.

**Solution:**
**Answer:**
1. In the Parallel Axis Theorem ($I = I_{\text{CM}} + Md^2$), the baseline axis **must** pass through the center of mass.
2. An axis through the end of a rod does not pass through its center of mass ($L/2$ from CM), so you cannot directly shift from the end axis using $Md^2$ without first finding $I_{\text{CM}}$.

---

## Card 17
- **Asset:** assets/parallel-axis-theorem.webp
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [parallel-axis-theorem, diagram-analysis, shift-distance]
- **Source:** lesson-notes

**Front:**
Referring to the Parallel Axis Theorem diagram, what does the quantity $Md^2$ physically represent in the rotational inertia about the shifted axis?

**Hint:**
Consider treating the entire body's mass as concentrated at a single point at distance $d$.

**Solution:**
**Answer:**
1. $Md^2$ represents the additional moment of inertia contributed by shifting the axis sideways by distance $d$.
2. It is mathematically equivalent to treating the entire mass $M$ of the body as concentrated as a point mass at the center of mass at distance $d$ from the new axis.

---

## Card 18
- **Asset:** assets/ring-moment-of-inertia.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [ring, perpendicular-axis-theorem, diameter-diagram]
- **Source:** lesson-notes

**Front:**
Referring to the ring diagram, how does the Perpendicular Axis Theorem use the central perpendicular axis $MR^2$ to find the moment of inertia about a diameter?

**Hint:**
Use two perpendicular diameters in the ring's plane and symmetry ($I_x = I_y$).

**Solution:**
**Answer:**
1. The central axis gives $I_z = MR^2$ perpendicular to the ring's plane.
2. Two orthogonal diameters in the plane ($x$ and $y$) divide $I_z$ equally because $I_x = I_y$ by rotational symmetry.
3. Hence $I_x + I_y = 2I_{\text{dia}} = MR^2 \implies I_{\text{dia}} = \frac{1}{2}MR^2$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-derivative, perpendicular-axis-theorem, conditions]
- **Source:** lesson-notes

**Front:**
*Practice MCQ:* Which of the following conditions is strictly required for the validity of the Perpendicular Axis Theorem ($I_z = I_x + I_y$)?
A) The object must be 2D and planar.
B) The axes must pass through the center of mass.
C) The mass density must be uniform.
D) The object must be a solid sphere or cylinder.

**Hint:**
Recall the difference between 2D laminae and 3D rigid bodies.

**Solution:**
**Answer:**
1. **Correct Option:** A
2. **Explanation:** The Perpendicular Axis Theorem requires the body to be a flat, 2D planar lamina. The axes do not need to pass through the center of mass, nor does density need to be uniform (though symmetry simplifies calculations).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derivative, cavity-problem, solid-sphere]
- **Source:** lesson-notes

**Front:**
*Practice MCQ:* A spherical cavity of radius $R/2$ is carved from a solid sphere of radius $R$ touching its outer surface. If the remaining mass is $M$, what is the net moment of inertia about an axis through the original center $O$ perpendicular to the line of centers?
A) $\frac{16}{35}MR^2$
B) $\frac{57}{140}MR^2$
C) $\frac{1}{20}MR^2$
D) $\frac{57}{160}MR^2$

**Hint:**
Subtract the cavity's moment of inertia about $O$ (using Parallel Axis Theorem) from the complete sphere's moment of inertia about $O$.

**Solution:**
**Answer:**
1. **Correct Option:** B
2. **Explanation:** $I_{\text{complete}} = \frac{16}{35}MR^2$ (with $M_{\text{complete}} = \frac{8}{7}M$). $I_{\text{removed about O}} = \frac{1}{20}MR^2$.
3. Net moment of inertia $I_{\text{net}} = \frac{16}{35}MR^2 - \frac{1}{20}MR^2 = \frac{64 - 7}{140}MR^2 = \frac{57}{140}MR^2$.
