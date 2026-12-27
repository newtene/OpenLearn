---
deckId: "jee-physics-rotational-motion-inertia-regular-bodies-deck-02"
lessonId: "jee-physics-rotational-motion-inertia-regular-bodies"
title: "Moment of Inertia: Spheres, Rods, Cylinders, and Plates"
subject: "Physics"
chapter: "Rotational Motion"
description: "Covers advanced regular bodies including solid/hollow spheres, thin rods, solid/hollow cylinders, rectangular plates, and complex compound axis problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [sphere, solid-sphere, moment-of-inertia]
- **Source:** inertia-regular-bodies.md
- **Asset:** assets/moments-of-inertia-shapes.webp

**Front:**
What is the moment of inertia of a uniform solid sphere of mass $M$ and radius $R$ about a diametric axis passing through its center of mass?

**Hint:**
Recall the fraction $\frac{2}{5}$ characteristic of solid spheres.

**Solution:**
**Answer:**
1. The moment of inertia of a solid sphere about any diameter through its center of mass is $I_{\text{CM}} = \frac{2}{5}MR^2$.
2. Its radius of gyration about this axis is $K = \sqrt{\frac{2}{5}}\,R$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [hollow-sphere, spherical-shell, moment-of-inertia]
- **Source:** inertia-regular-bodies.md

**Front:**
What is the moment of inertia of a uniform hollow spherical shell of mass $M$ and radius $R$ about a diametric axis?

**Hint:**
Recall the fraction $\frac{2}{3}$ for hollow spherical shells.

**Solution:**
**Answer:**
1. The moment of inertia of a hollow spherical shell about a diametric axis through its center is $I_{\text{CM}} = \frac{2}{3}MR^2$.
2. Its radius of gyration is $K = \sqrt{\frac{2}{3}}\,R$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [rod, moment-of-inertia, integration]
- **Source:** inertia-regular-bodies.md
- **Asset:** assets/rod-hinged-end-svg.webp

**Front:**
What are the moments of inertia of a thin uniform rod of mass $M$ and length $L$ about an axis perpendicular to its length through (a) its center and (b) one end?

**Hint:**
Use integration $\int x^2 dm$ or the Parallel Axis Theorem with $d = L/2$.

**Solution:**
**Answer:**
1. About an axis perpendicular through the center of mass: $I_{\text{CM}} = \frac{ML^2}{12}$.
2. About an axis perpendicular through one end: using the Parallel Axis Theorem with $d = L/2$, $I_{\text{end}} = \frac{ML^2}{12} + M\left(\frac{L}{2}\right)^2 = \frac{ML^2}{3}$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [sphere, tangential-axis, parallel-axis-theorem]
- **Source:** inertia-regular-bodies.md

**Front:**
What is the moment of inertia and radius of gyration of a uniform solid sphere of mass $M$ and radius $R$ about an axis tangent to its surface?

**Hint:**
Apply the Parallel Axis Theorem with $d = R$ to $I_{\text{CM}} = \frac{2}{5}MR^2$.

**Solution:**
**Answer:**
1. Starting with $I_{\text{CM}} = \frac{2}{5}MR^2$ and shifting by $d = R$ using the Parallel Axis Theorem: $I = \frac{2}{5}MR^2 + MR^2 = \frac{7}{5}MR^2$.
2. The radius of gyration is $K = \sqrt{\frac{7}{5}}\,R$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [solid-sphere, hollow-sphere, comparison]
- **Source:** inertia-regular-bodies.md

**Front:**
Why is the moment of inertia of a hollow spherical shell ($\frac{2}{3}MR^2$) greater than that of a solid sphere ($\frac{2}{5}MR^2$) of the same mass and radius about a diametric axis?

**Hint:**
Compare where mass is distributed radially from the center.

**Solution:**
**Answer:**
1. In a hollow spherical shell, all mass is located at the outer radius $R$.
2. In a solid sphere, mass is distributed continuously from $r = 0$ to $r = R$, placing much of the mass closer to the rotation axis and yielding a smaller effective radius squared average ($\frac{2}{5}R^2$ versus $\frac{2}{3}R^2$).

---

## Card 6
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [cylinder, length-independence, misconceptions]
- **Source:** inertia-regular-bodies.md

**Front:**
Does the moment of inertia of a solid cylinder rotating about its geometrical axis depend on its length $L$?

**Hint:**
Think of a solid cylinder as a stack of coaxial circular discs.

**Solution:**
**Answer:**
1. No, it does not depend on length $L$.
2. A solid cylinder about its geometrical axis behaves as a stack of discs where every mass element lies at the same perpendicular distance from the axis as in a single disc, yielding $I = \frac{1}{2}MR^2$ independent of $L$.

---

## Card 7
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [rod, inclined-axis, integration]
- **Source:** inertia-regular-bodies.md

**Front:**
For a thin uniform rod of mass $M$ and length $L$, what is its moment of inertia about an axis passing through its center of mass making an angle $\theta$ with the rod?

**Hint:**
Consider the perpendicular distance element $r = x \sin\theta$.

**Solution:**
**Answer:**
1. Integrating mass elements $dm = \frac{M}{L} dx$ with perpendicular distance $r = x\sin\theta$ from $-L/2$ to $+L/2$ yields:
$$
I = \frac{ML^2}{12} \sin^2\theta
$$
2. When $\theta = 90^\circ$, this reduces to the standard $\frac{ML^2}{12}$.

---

## Card 8
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [solid-cylinder, tangential-axis, parallel-axis-theorem]
- **Source:** inertia-regular-bodies.quiz.json

**Front:**
A uniform solid cylinder of mass $M$, radius $R$, and length $L$ rotates about an axis tangential to its curved surface and parallel to its geometrical axis. What is its moment of inertia?

**Hint:**
Use $I_{\text{CM}} = \frac{1}{2}MR^2$ and shift by $d = R$.

**Solution:**
**Answer:**
1. About its geometrical axis through the center of mass, $I_{\text{CM}} = \frac{1}{2}MR^2$.
2. Shifting the axis to the curved surface ($d = R$) using the Parallel Axis Theorem: $I = \frac{1}{2}MR^2 + MR^2 = \frac{3}{2}MR^2$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rectangular-plate, moment-of-inertia]
- **Source:** inertia-regular-bodies.md

**Front:**
What is the moment of inertia of a uniform rectangular plate of mass $M$, length $a$, and breadth $b$ about an axis passing through its center of mass and perpendicular to its plane?

**Hint:**
Apply the Perpendicular Axis Theorem to in-plane axes $\frac{Ma^2}{12}$ and $\frac{Mb^2}{12}$.

**Solution:**
**Answer:**
1. The moment of inertia about an in-plane axis parallel to side $b$ is $\frac{Ma^2}{12}$, and parallel to side $a$ is $\frac{Mb^2}{12}$.
2. By the Perpendicular Axis Theorem, the axis perpendicular to the plate through the CM is:
$$
I_{\text{CM}, \perp} = \frac{M(a^2 + b^2)}{12}
$$

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [square-plate, perpendicular-axis, moment-of-inertia]
- **Source:** inertia-regular-bodies.md

**Front:**
What is the moment of inertia of a uniform square plate of mass $M$ and side $a$ about an axis passing through its center of mass and perpendicular to its plane?

**Hint:**
Substitute $b = a$ into the rectangular plate formula $I_{\text{CM}, \perp} = \frac{M(a^2 + b^2)}{12}$.

**Solution:**
**Answer:**
1. Setting $b = a$ in the rectangular plate formula gives:
$$
I_{\text{CM}, \perp} = \frac{M(a^2 + a^2)}{12} = \frac{2Ma^2}{12} = \frac{Ma^2}{6}
$$
2. Its radius of gyration is $K = \frac{a}{\sqrt{6}}$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [hollow-sphere, integration, latitude-slices]
- **Source:** inertia-regular-bodies.md

**Front:**
Outline how a hollow spherical shell of mass $M$ and radius $R$ is integrated using latitude rings to find its diametric moment of inertia.

**Hint:**
Slice the sphere into rings of radius $r = R\cos\theta$ at latitude $\theta$.

**Solution:**
**Answer:**
1. Each ring at latitude $\theta$ has radius $r = R\cos\theta$, width $R\,d\theta$, and mass $dm = \frac{M}{2}\cos\theta \, d\theta$.
2. Its moment of inertia contribution is $dI = dm (R\cos\theta)^2$.
3. Integrating from $\theta = -\pi/2$ to $\pi/2$: $I = \frac{MR^2}{2} \int_{-\pi/2}^{\pi/2} \cos^3\theta \, d\theta = \frac{2}{3}MR^2$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hollow-sphere, solid-sphere, tangential-axis]
- **Source:** inertia-regular-bodies.md

**Front:**
What is the ratio of the radius of gyration of a hollow sphere to that of a solid sphere, both of radius $R$, about their respective tangential axes?

**Hint:**
Find $I_{\text{tangent}}$ for both: hollow sphere is $\frac{5}{3}MR^2$, solid sphere is $\frac{7}{5}MR^2$.

**Solution:**
**Answer:**
1. Hollow sphere about tangent: $I_1 = \frac{5}{3}MR^2 \implies K_1 = \sqrt{\frac{5}{3}}R$.
2. Solid sphere about tangent: $I_2 = \frac{7}{5}MR^2 \implies K_2 = \sqrt{\frac{7}{5}}R$.
3. Their ratio is $\frac{K_1}{K_2} = \sqrt{\frac{5/3}{7/5}} = \sqrt{\frac{25}{21}} = \frac{5}{\sqrt{21}}$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [square-plate, in-plane-axes, symmetry]
- **Source:** inertia-regular-bodies.md

**Front:**
Does the moment of inertia of a uniform square plate change if the in-plane rotation axis through its center of mass is rotated from being parallel to a side to being along a diagonal?

**Hint:**
Recall the symmetry property of square plates in their own plane.

**Solution:**
**Answer:**
1. No, it remains exactly the same!
2. For a square plate, **every** axis lying in its plane and passing through its center of mass has the exact same moment of inertia, $I = \frac{Ma^2}{12}$, regardless of its orientation (parallel to sides, along diagonals, or any angle).

---

## Card 14
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [hollow-cylinder, l-r-ratio, moment-of-inertia]
- **Source:** inertia-regular-bodies.quiz.json

**Front:**
A uniform hollow cylinder of mass $M$, radius $R$, and length $L$ has the same moment of inertia about an axis perpendicular to its length through its center of mass as it has about its geometrical axis. What is the ratio $L/R$?

**Hint:**
Equate $I_{\text{CM, perp}} = \frac{MR^2}{2} + \frac{ML^2}{12}$ to $I_{\text{geom}} = MR^2$.

**Solution:**
**Answer:**
1. Equating the two expressions: $\frac{MR^2}{2} + \frac{ML^2}{12} = MR^2$.
2. Simplify: $\frac{ML^2}{12} = \frac{MR^2}{2} \implies L^2 = 6R^2$.
3. Taking the square root gives $\frac{L}{R} = \sqrt{6}$.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [cube, regular-bodies, moment-of-inertia]
- **Source:** inertia-regular-bodies.md

**Front:**
What is the moment of inertia of a uniform cube of mass $M$ and side $a$ about an axis passing through its center of mass and perpendicular to a face?

**Hint:**
Compare with a square plate of side $a$ perpendicular to its face.

**Solution:**
**Answer:**
1. The moment of inertia of a uniform cube of mass $M$ and side $a$ about an axis through its CM perpendicular to a face is $I = \frac{Ma^2}{6}$.
2. Its radius of gyration about this axis is $K = \frac{a}{\sqrt{6}}$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hollow-cylinder, perpendicular-axis, moment-of-inertia]
- **Source:** inertia-regular-bodies.md

**Front:**
What is the moment of inertia of a uniform hollow cylinder of mass $M$, radius $R$, and length $L$ about an axis perpendicular to its length passing through its center of mass?

**Hint:**
Combine the cylindrical shell mass distribution ($MR^2/2$) with the rod-like length distribution ($ML^2/12$).

**Solution:**
**Answer:**
1. The moment of inertia is given by:
$$
I_{\text{CM}} = \frac{MR^2}{2} + \frac{ML^2}{12}
$$
2. The radius of gyration is $K = \sqrt{\frac{R^2}{2} + \frac{L^2}{12}}$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [solid-cylinder, perpendicular-axis, moment-of-inertia]
- **Source:** inertia-regular-bodies.md

**Front:**
What is the moment of inertia of a uniform solid cylinder of mass $M$, radius $R$, and length $L$ about an axis perpendicular to its length passing through its center of mass?

**Hint:**
Combine a disc-like radial contribution ($\frac{MR^2}{4}$) with a rod-like longitudinal contribution ($\frac{ML^2}{12}$).

**Solution:**
**Answer:**
1. The moment of inertia is given by:
$$
I_{\text{CM}} = \frac{ML^2}{12} + \frac{MR^2}{4}
$$
2. The radius of gyration is $K = \sqrt{\frac{L^2}{12} + \frac{R^2}{4}}$.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [cross-rods, parallel-perpendicular-axis-theorems]
- **Source:** inertia-regular-bodies.md

**Front:**
Two identical rods of mass $M$ and length $L$ form a perpendicular cross at their midpoints. What is the moment of inertia about a bisector lying in the plane of the cross?

**Hint:**
First find $I_z$ for the central perpendicular axis, then use symmetry and the Perpendicular Axis Theorem.

**Solution:**
**Answer:**
1. Central perpendicular axis: $I_z = \frac{ML^2}{12} + \frac{ML^2}{12} = \frac{ML^2}{6}$.
2. By symmetry, the two in-plane perpendicular bisectors have equal moments of inertia ($I_x = I_y = I$).
3. By the Perpendicular Axis Theorem ($I_z = 2I$), we get $I = \frac{ML^2}{12}$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [hollow-vs-solid, sphere-cylinder, misconceptions]
- **Source:** inertia-regular-bodies.md

**Front:**
True or False: The moment of inertia of a hollow cylinder about its geometrical axis is equal to the moment of inertia of a circular ring of the same mass and radius. Explain why.

**Hint:**
Think about how a hollow cylinder is constructed along its length.

**Solution:**
**Answer:**
1. True.
2. A hollow cylinder of mass $M$ and radius $R$ about its geometrical axis has $I = MR^2$, which is identical to a circular ring of the same mass and radius because shifting mass parallel to the axis of rotation does not alter its perpendicular distance $r$ from the axis.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [solid-sphere, tangential-axis, quiz]
- **Source:** inertia-regular-bodies.quiz.json

**Front:**
What is the radius of gyration of a uniform solid sphere of mass $M$ and radius $R$ about an axis tangential to its surface?

**Hint:**
Use $I_{\text{tangent}} = \frac{7}{5}MR^2$ and $K = \sqrt{I/M}$.

**Solution:**
**Answer:**
1. The moment of inertia of a solid sphere about a tangent is $I = \frac{7}{5}MR^2$.
2. Using $K = \sqrt{I/M}$, we find:
$$
K = \sqrt{\frac{7}{5}}\,R
$$
