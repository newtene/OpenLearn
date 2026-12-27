---
deckId: "jee-physics-ray-optics-plane-mirror-reflection-deck-01"
lessonId: "jee-physics-ray-optics-plane-mirror-reflection"
title: "Introduction to Geometrical Optics and Plane Mirror Reflection"
subject: "Physics"
chapter: "Ray Optics"
description: "Master geometrical optics validity, laws of reflection, vector reflection, deviations, mirror rotation, velocity relations, and inclined mirrors."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [geometrical-optics, ray-optics, diffraction]
- **Source:** plane-mirror-reflection.md

**Front:**
What is geometrical optics (ray optics) and under what condition does light propagate in straight lines without appreciable bending?

**Hint:**
Think about the relationship between the aperture or obstacle size $a$, screen distance $D$, and light wavelength $\lambda$.

**Solution:**
**Answer:** Geometrical optics models light as straight-line rays through media. Light travels rectilinearly with negligible diffraction bending when the aperture size $a$ satisfies $a \gg D\lambda$ (or $a \simeq \lambda$ when diffraction is significant).
1. Model light as straight rays bending only at boundaries.
2. Diffraction angle $\sin\theta = \lambda/a$.
3. Straight-line propagation holds when $a \gg D\lambda$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reflection, specular, diffuse]
- **Source:** plane-mirror-reflection.md

**Front:**
How do regular (specular) reflection and diffused reflection differ in their surface nature and image formation?

**Hint:**
Consider whether parallel incident rays remain parallel after bouncing off smooth versus rough surfaces.

**Solution:**
**Answer:** Specular reflection occurs on smooth surfaces, keeping parallel rays parallel and forming sharp images; diffused reflection occurs on rough surfaces, scattering rays in various directions without forming an image.
1. Smooth surface $\rightarrow$ parallel rays remain parallel $\rightarrow$ sharp image.
2. Rough surface $\rightarrow$ local normal variations $\rightarrow$ scattered rays $\rightarrow$ no image.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [laws-of-reflection, normal, coplanarity]
- **Source:** plane-mirror-reflection.md

**Front:**
State the two fundamental laws of reflection for any reflecting surface.

**Hint:**
Think about the geometric plane containing the rays and the relation between the incidence and reflection angles measured from the normal.

**Solution:**
**Answer:** (1) The incident ray, reflected ray, and normal at the point of incidence are coplanar. (2) The angle of incidence equals the angle of reflection ($\angle i = \angle r$).
1. Coplanarity: $\hat{e} \cdot (\hat{n} \times \hat{r}) = 0$.
2. Angular equality: $i = r$ measured from the surface normal.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vector-reflection, unit-vectors, dot-product]
- **Source:** plane-mirror-reflection.md

**Front:**
What is the vector form of the law of reflection in terms of the unit incident vector $\hat{e}$, unit normal $\hat{n}$ (pointing away from the mirror), and unit reflected vector $\hat{r}$?

**Hint:**
Decompose the incident vector into tangential and normal components, noting that the normal component reverses sign upon reflection.

**Solution:**
**Answer:** $\hat{r} = \hat{e} - 2(\hat{e} \cdot \hat{n})\hat{n}$.
1. Tangential component remains unchanged.
2. Normal component reverses: $(\hat{e}\cdot\hat{n})\hat{n} \rightarrow -(\hat{e}\cdot\hat{n})\hat{n}$.
3. Combining components gives $\hat{r} = \hat{e} - 2(\hat{e}\cdot\hat{n})\hat{n}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [deviation, single-mirror, incidence-angle]
- **Source:** plane-mirror-reflection.md

**Front:**
What is the formula for the angle of deviation $\delta$ produced by a single plane mirror in terms of the angle of incidence $i$? What is the maximum deviation?

**Hint:**
Consider the total change in direction from the straight-line path of the incident ray.

**Solution:**
**Answer:** $\delta = 180^\circ - 2i$; maximum deviation is $\delta_{\max} = 180^\circ$ at normal incidence ($i = 0^\circ$).
1. Incident ray would continue straight ($180^\circ$ turn).
2. Reflected ray turns through $i + r = 2i$.
3. Deviation $\delta = 180^\circ - 2i$, yielding $180^\circ$ when $i = 0^\circ$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [two-mirrors, deviation, inclination]
- **Source:** plane-mirror-reflection.md

**Front:**
What is the net angle of deviation $\delta$ when a light ray undergoes successive reflections from two plane mirrors inclined at an angle $\theta$? Does it depend on the initial angle of incidence?

**Hint:**
Sum the deviations at both mirrors and use the triangle angle sum property between the mirrors.

**Solution:**
**Answer:** $\delta = 360^\circ - 2\theta$; it is independent of the initial angle of incidence.
1. $\delta = \delta_1 + \delta_2 = (180^\circ - 2\alpha) + (180^\circ - 2\beta) = 360^\circ - 2(\alpha + \beta)$.
2. Since $\alpha + \beta = \theta$ from the mirror triangle, $\delta = 360^\circ - 2\theta$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [vector-reflection, corpuscular-theory, normal-component]
- **Source:** plane-mirror-reflection.md

**Front:**
Derive the vector reflection formula $\hat{r} = \hat{e} - 2(\hat{e} \cdot \hat{n})\hat{n}$ using Newton's corpuscular model or vector components.

**Hint:**
Express the incident unit vector $\hat{e}$ as the sum of its component parallel to the mirror surface and its component along the normal $\hat{n}$.

**Solution:**
**Answer:** $\hat{e} = \hat{e}_{\parallel} + (\hat{e}\cdot\hat{n})\hat{n}$; elastic collision reverses the normal component to $-(\hat{e}\cdot\hat{n})\hat{n}$.
1. Separate $\hat{e}$ into $\hat{e}_{\parallel}$ and $(\hat{e}\cdot\hat{n})\hat{n}$.
2. Tangential component $\hat{r}_{\parallel} = \hat{e}_{\parallel}$ remains invariant.
3. Normal component reverses: $\hat{r}_{\perp} = -(\hat{e}\cdot\hat{n})\hat{n}$.
4. Summing gives $\hat{r} = \hat{e}_{\parallel} - (\hat{e}\cdot\hat{n})\hat{n} = \hat{e} - 2(\hat{e}\cdot\hat{n})\hat{n}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [two-mirror-deviation, triangle-geometry, angle-sum]
- **Source:** plane-mirror-reflection.md

**Front:**
Derive the formula for total deviation $\delta = 360^\circ - 2\theta$ for two inclined mirrors with angle $\theta$.

**Hint:**
Write deviations $\delta_1 = 180^\circ - 2\alpha$ and $\delta_2 = 180^\circ - 2\beta$, then relate $\alpha + \beta$ to $\theta$ using the triangle formed by the mirrors and ray.

**Solution:**
**Answer:** $\delta = 360^\circ - 2(\alpha + \beta)$ with $\alpha + \beta = \theta$, leading to $360^\circ - 2\theta$.
1. $\delta = \delta_1 + \delta_2 = 360^\circ - 2(\alpha + \beta)$.
2. Interior angles of the ray-mirror triangle sum to $180^\circ$: $\theta + (90^\circ-\alpha) + (90^\circ-\beta) = 180^\circ$.
3. This yields $\alpha + \beta = \theta$, hence $\delta = 360^\circ - 2\theta$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-reflection, mirror-xz-plane, calculation]
- **Source:** plane-mirror-reflection.md

**Front:**
A light ray travels along vector $\vec{e} = 3\hat{i} - 4\hat{j}$ and reflects off a plane mirror in the $x$-$z$ plane. What is the reflected unit vector $\hat{r}$?

**Hint:**
Identify the normal to the $x$-$z$ plane and apply the reflection transformation or vector formula.

**Solution:**
**Answer:** $\hat{r} = \frac{3\hat{i} + 4\hat{j}}{5}$.
1. Mirror in $x$-$z$ plane has normal $\hat{n} = \hat{j}$.
2. Normal component is $(\vec{e}\cdot\hat{j})\hat{j} = -4\hat{j}$.
3. Reversing the normal component gives $\vec{r} = 3\hat{i} + 4\hat{j}$.
4. Dividing by magnitude $5$ yields $\hat{r} = \frac{3\hat{i} + 4\hat{j}}{5}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mirror-rotation, reflected-ray, angular-displacement]
- **Source:** plane-mirror-reflection.md

**Front:**
If the incident ray is kept fixed and a plane mirror is rotated by an angle $\theta$ about an axis in its plane, by what angle and in what sense does the reflected ray rotate?

**Hint:**
Consider how the normal vector rotates and how both incidence and reflection angles change relative to the new normal.

**Solution:**
**Answer:** The reflected ray rotates by an angle $2\theta$ in the same sense as the mirror.
1. Mirror rotation by $\theta$ rotates the surface normal $\hat{n}$ by $\theta$.
2. Both angle of incidence and angle of reflection shift by $\theta$ in the same direction.
3. Total angular shift of the reflected ray is $2\theta$ in the same rotational sense.

---

## Card 11
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [real-virtual, object-image, definitions]
- **Source:** plane-mirror-reflection.md

**Front:**
What is the fundamental optical distinction between a real object and a virtual object, and between a real image and a virtual image?

**Hint:**
Focus on whether incident or reflected rays are diverging or converging at the point of intersection.

**Solution:**
**Answer:** Real object/image are formed by actual diverging/converging rays (can be caught on a screen); virtual object/image are formed by backward extensions of rays (cannot be caught on a screen).
1. Real object: incident rays diverge from a point. Virtual object: incident rays converge to a point.
2. Real image: reflected rays converge to a point. Virtual image: reflected rays diverge, appearing to come from behind the mirror.

---

## Card 12
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [plane-mirror-properties, distance, orientation]
- **Source:** plane-mirror-reflection.md

**Front:**
Compare the object distance $p$ and image distance $q$ for a plane mirror, and describe the relative orientation of the line joining object and image.

**Hint:**
Think about the geometry of reflection and perpendicular bisectors.

**Solution:**
**Answer:** Object distance equals image distance ($p = q$), and the line joining the object and image is strictly perpendicular (normal) to the mirror surface.
1. Equal perpendicular distance: $p = q$ behind the mirror.
2. Line connecting object and image is normal to the mirror plane.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [incidence-angle, grazing-angle, common-mistakes]
- **Source:** plane-mirror-reflection.md

**Front:**
A light ray makes an angle of $35^\circ$ with the plane mirror surface. What is the angle of incidence $i$, and what is the deviation $\delta$?

**Hint:**
Remember that the angle of incidence is measured from the normal, not the mirror surface.

**Solution:**
**Answer:** Angle of incidence $i = 55^\circ$; deviation $\delta = 70^\circ$.
1. Angle with normal $i = 90^\circ - 35^\circ = 55^\circ$.
2. Deviation $\delta = 180^\circ - 2i = 180^\circ - 110^\circ = 70^\circ$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [mirror-velocity, relative-motion, ground-frame]
- **Source:** plane-mirror-reflection.md

**Front:**
An object moves toward a stationary plane mirror at $6\text{ m/s}$ along the normal, while the mirror moves toward the object at $2\text{ m/s}$. What is the image velocity in the ground frame?

**Hint:**
Use the formula $v_{iG,x} = 2v_{mG,x} - v_{oG,x}$ with proper sign conventions.

**Solution:**
**Answer:** $v_{iG,x} = -10\text{ m/s}$ (moves at $10\text{ m/s}$ toward the mirror from behind).
1. Let motion toward the mirror be positive: $v_{oG} = +6\text{ m/s}$, mirror moving toward object means $v_{mG} = -2\text{ m/s}$ (or set signs consistently).
2. Applying $v_{iG} = 2v_{mG} - v_{oG} = 2(-2) - 6 = -10\text{ m/s}$.
3. Image moves away from ground at $-10\text{ m/s}$ (toward the mirror).

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [field-of-view, virtual-image, ray-tracing]
- **Source:** plane-mirror-reflection.md

**Front:**
Explain how to construct and define the "field of view" of a plane mirror for a given point object.

**Hint:**
Locate the image behind the mirror and draw extreme rays from the image through the mirror edges.

**Solution:**
**Answer:** The field of view is the region in real space bounded by extreme rays drawn from the virtual image through the outer edges of the mirror.
1. Locate virtual image $A'$ behind the mirror.
2. Draw straight lines from $A'$ through the extreme mirror edges $M$ and $N$.
3. The region between these extended rays in front of the mirror is the field of view.

---

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [inclined-mirrors, image-count, bisector]
- **Source:** plane-mirror-reflection.md

**Front:**
Two plane mirrors are inclined at $40^\circ$. If an object is placed symmetrically on the angle bisector, how many images are formed?

**Hint:**
Compute $N = 360^\circ / \theta$ and check whether $N$ is even or odd.

**Solution:**
**Answer:** 8 images.
1. Calculate ratio $N = \frac{360^\circ}{40^\circ} = 9$ (an odd integer).
2. Since the object is on the angle bisector, total images $= N - 1 = 9 - 1 = 8$.

---

## Card 17
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [image-velocity, transverse-motion, parallel-velocity]
- **Source:** plane-mirror-reflection.md

**Front:**
How do the velocity components of an image formed by a plane mirror relate to the object velocity components along directions parallel and perpendicular to the mirror?

**Hint:**
Consider whether motion parallel to the mirror plane changes object-mirror distance.

**Solution:**
**Answer:** Parallel components remain equal ($v_{i\parallel} = v_{o\parallel}$), while the normal component reverses relative to the mirror ($v_{i\perp} = 2v_{m\perp} - v_{o\perp}$).
1. Parallel motion: $v_{iG,y} = v_{oG,y}$ and $v_{iG,z} = v_{oG,z}$.
2. Normal motion: $v_{iG,x} = 2v_{mG,x} - v_{oG,x}$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [multiple-reflections, parallel-mirrors, distance-interval]
- **Source:** plane-mirror-reflection.md

**Front:**
Two parallel mirrors are separated by distance $d = 10\text{ cm}$ with mirror length $20\text{ m}$. A ray strikes at $53^\circ$ to normal ($\tan 53^\circ = 4/3$). How many reflections occur?

**Hint:**
Find the horizontal distance $x = d\tan i$ per bounce, divide total length by $x$, and account for the initial reflection.

**Solution:**
**Answer:** 151 reflections.
1. Horizontal interval $x = 10\text{ cm} \times \frac{4}{3} = \frac{40}{3}\text{ cm}$.
2. Number of intervals over $2000\text{ cm}$ is $\frac{2000}{40/3} = 150$.
3. Adding the initial reflection at $x = 0$ gives $150 + 1 = 151$ reflections.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [inclined-mirrors, asymmetric-object, image-count]
- **Source:** plane-mirror-reflection.md

**Front:**
Two plane mirrors are inclined at $72^\circ$. An object is placed **asymmetrically** (not on the angle bisector). How many images are formed, and why?

**Hint:**
Evaluate $360^\circ / \theta$ and check the object placement condition for odd integer ratios.

**Solution:**
**Answer:** 5 images.
1. Ratio $\frac{360^\circ}{72^\circ} = 5$ (an odd integer).
2. For an asymmetric (off-bisector) placement when $360^\circ/\theta$ is odd, the last two overlapping images separate, yielding $N = 5$ distinct images instead of $N-1$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [vector-reflection, normal-reflection, unit-vector]
- **Source:** plane-mirror-reflection.md

**Front:**
A light ray with unit direction vector $\hat{e} = \frac{1}{\sqrt{2}}\hat{i} - \frac{1}{\sqrt{2}}\hat{j}$ reflects off a plane mirror whose surface lies along the $y$-axis ($\hat{n} = \hat{i}$). What is the reflected unit vector $\hat{r}$?

**Hint:**
Apply the vector reflection formula $\hat{r} = \hat{e} - 2(\hat{e}\cdot\hat{n})\hat{n}$ noting $\hat{n} = \hat{i}$.

**Solution:**
**Answer:** $\hat{r} = -\frac{1}{\sqrt{2}}\hat{i} - \frac{1}{\sqrt{2}}\hat{j}$.
1. Normal unit vector $\hat{n} = \hat{i}$.
2. Dot product $\hat{e}\cdot\hat{n} = \frac{1}{\sqrt{2}}$.
3. $\hat{r} = \left(\frac{1}{\sqrt{2}}\hat{i} - \frac{1}{\sqrt{2}}\hat{j}\right) - 2\left(\frac{1}{\sqrt{2}}\right)\hat{i} = -\frac{1}{\sqrt{2}}\hat{i} - \frac{1}{\sqrt{2}}\hat{j}$.
