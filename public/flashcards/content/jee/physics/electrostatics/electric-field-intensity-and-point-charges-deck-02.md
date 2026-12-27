---
deckId: "jee-physics-electrostatics-electric-field-intensity-and-point-charges-deck-02"
lessonId: "jee-physics-electrostatics-electric-field-intensity-and-point-charges"
title: "Electric Field Intensity and Point Charges - Deck 2"
subject: "Physics"
chapter: "Electrostatics"
description: "Advanced vector calculations, axial and equatorial electric fields, superposition principle applications, and JEE problem-solving traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrostatics, electric-field, axial-point]
- **Source:** lesson notes (Example 3)

**Front:** What is an axial point in the context of two point charges or an electric dipole lying along an axis?

**Hint:** Think about points lying on the line passing straight through both charges.

**Solution:**
**Answer:** An axial point is a location that lies along the line (axis) passing directly through the positions of the two point charges.

---

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrostatics, electric-field, equatorial-point]
- **Source:** lesson notes (Example 3)

**Front:** What is an equatorial point with respect to two equal and opposite point charges on the $x$-axis?

**Hint:** Think about the perpendicular bisector line equidistant from both charges.

**Solution:**
**Answer:** An equatorial point is a location situated on the perpendicular bisector line equidistant from both charges (e.g., on the $y$-axis when charges are at $\pm x$).

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electrostatics, electric-field, axial-calculation]
- **Source:** lesson notes (Example 3, Part 1)

**Front:** Two charges $+2\text{ }\mu\text{C}$ and $-2\text{ }\mu\text{C}$ are at $(-\sqrt{2}, 0)$ and $(\sqrt{2}, 0)$. How do you find the net electric field at axial point $C(2\sqrt{2}, 0)$?

**Hint:** Calculate individual fields $E_A$ and $E_B$ using distances from $C$ and subtract their opposing directions.

**Solution:**
**Answer:** 
1. Distance $r_A = 3\sqrt{2}\text{ m}$ (away along $+\hat{i}$), distance $r_B = \sqrt{2}\text{ m}$ (towards along $-\hat{i}$).
2. $E_{\text{net}} = E_B - E_A = \frac{k(2\mu)}{(\sqrt{2})^2} - \frac{k(2\mu)}{(3\sqrt{2})^2} = 9000 - 1000 = 8000\text{ N/C}$ along $-\hat{i}$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electrostatics, electric-field, equatorial-calculation]
- **Source:** lesson notes (Example 3, Part 2)

**Front:** For charges $+2\text{ }\mu\text{C}$ and $-2\text{ }\mu\text{C}$ at $(\pm\sqrt{2}, 0)$, why do vertical components cancel at equatorial point $D(0, \sqrt{2})$?

**Hint:** Examine the symmetry of angles and upward vs downward field components from charges $A$ and $B$.

**Solution:**
**Answer:** 
1. $\vec{E}_A$ points up-right and $\vec{E}_B$ points down-right at equal angles $\theta = 45^\circ$.
2. Their vertical components ($E_A\sin\theta$ upward and $E_B\sin\theta$ downward) are equal in magnitude and opposite in sign, so they cancel completely.

---

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [electrostatics, electric-field, equatorial-formula]
- **Source:** lesson notes (Example 3, Part 2)

**Front:** What is the net horizontal electric field formula at the equatorial point $D(0, \sqrt{2})$ for equal and opposite charges $\pm q$ at $\pm a$?

**Hint:** Add the horizontal components $2E \cos\theta$ along the $+x$-axis.

**Solution:**
**Answer:** 
1. $E_{\text{net}} = 2 E_A \cos\theta$
2. Substituting $E_A = \frac{kq}{r^2}$ and $\cos\theta = \frac{a}{r}$: $E_{\text{net}} = \frac{2kq a}{r^3}$ pointing along $+\hat{i}$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrostatics, electric-field, superposition]
- **Source:** lesson notes (Section: Properties of Electric Field Intensity)

**Front:** When calculating the electric field due to multiple point charges at a given point, why must you use vector addition instead of scalar addition?

**Hint:** Electric field intensity possesses both magnitude and direction.

**Solution:**
**Answer:** 
1. Electric field intensity ($\vec{E}$) is a vector quantity.
2. Fields acting in different directions must be added accounting for their vector angles and components, not just scalar magnitudes.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [electrostatics, electric-field, inverse-square]
- **Source:** lesson notes (Section: Electric Field Due to a Point Charge in Vector Form)

**Front:** How does the magnitude of the electric field due to a point charge vary with distance $r$ from the charge?

**Hint:** Look at the denominator in $E = \frac{kQ}{r^2}$.

**Solution:**
**Answer:** 
1. The electric field magnitude is inversely proportional to the **square of the distance** ($E \propto \frac{1}{r^2}$).
2. Doubling the distance reduces the field strength to one-fourth ($1/4$).

---

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrostatics, electric-field, common-mistakes]
- **Source:** lesson notes (Section: Common Mistakes and JEE Traps)

**Front:** What is the classic error when finding the net electric field at a point between two opposite charges (like Example 3)?

**Hint:** Do students add field directions correctly or just add magnitudes blindly?

**Solution:**
**Answer:** 
1. **Wrong:** Adding field magnitudes algebraically without checking their vector directions.
2. **Right:** Determine the direction of each individual field vector (away from positive, towards negative) and perform vector subtraction or addition along axes.

---

## Card 9
- **Type:** diagram
- **Difficulty:** medium
- **Asset:** assets/electric-dipole-axial-equatorial.webp
- **Tags:** [electrostatics, electric-field, dipole-geometry, diagram]
- **Source:** lesson notes (Figure: Electric dipole axial and equatorial field problem)

**Front:** In the geometric layout of an electric dipole (equal and opposite charges), how do the field vectors $\vec{E}_A$ and $\vec{E}_B$ relate geometrically at an equatorial point?

**Hint:** Think of symmetric isosceles triangles formed by the charges and point $D$.

**Solution:**
**Answer:** 
1. The distances from both charges to the equatorial point are equal ($AD = BD$).
2. The field magnitudes are equal ($E_A = E_B$), making equal angles with the horizontal axis so vertical components cancel by symmetry.

---

## Card 10
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [electrostatics, electric-field, mcq]
- **Source:** lesson notes (Quiz efi-5)

**Front:** Two point charges $+4\text{ }\mu\text{C}$ and $-4\text{ }\mu\text{C}$ are at $(-1, 0)$ and $(1, 0)\text{ m}$. What is the net electric field at axial point $(3, 0)\text{ m}$?

**Hint:** Compute $E_+$ from $+4\mu\text{C}$ at distance $4\text{ m}$ and $E_-$ from $-4\mu\text{C}$ at distance $2\text{ m}$, then subtract.

**Solution:**
**Answer:** 
1. $E_+ = \frac{9 \times 10^9 \times 4 \times 10^{-6}}{4^2} = 2250\text{ N/C}$ (along $+\hat{i}$)
2. $E_- = \frac{9 \times 10^9 \times 4 \times 10^{-6}}{2^2} = 9000\text{ N/C}$ (along $-\hat{i}$)
3. $\vec{E}_{\text{net}} = (2250 - 9000)\hat{i} = -6750\hat{i}\text{ N/C}$.

---

## Card 11
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [electrostatics, electric-field, mcq]
- **Source:** lesson notes (Quiz efi-6)

**Front:** Two point charges $+4\text{ }\mu\text{C}$ and $-4\text{ }\mu\text{C}$ are at $(-\sqrt{3}, 0)$ and $(\sqrt{3}, 0)\text{ m}$. What is the net electric field at equatorial point $(0, 1)\text{ m}$?

**Hint:** Distance $r = 2\text{ m}$, $E = 9000\text{ N/C}$, $\cos\theta = \frac{\sqrt{3}}{2}$, horizontal components add.

**Solution:**
**Answer:** 
1. Distance $r = \sqrt{(\sqrt{3})^2 + 1^2} = 2\text{ m}$, $E = 9000\text{ N/C}$.
2. Horizontal component factor $2E \cos\theta = 2(9000)\left(\frac{\sqrt{3}}{2}\right) = 9000\sqrt{3}$.
3. Result: $\vec{E}_{\text{net}} = 9000\sqrt{3}\hat{i}\text{ N/C}$.

---

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrostatics, electric-field, test-charge]
- **Source:** lesson notes (Example 1)

**Front:** If a test charge is removed from a point $P$ and replaced by a new test charge $q'$, what happens to the electric field $\vec{E}$ at point $P$?

**Hint:** Does the field depend on the test charge or the source charges?

**Solution:**
**Answer:** 
1. The electric field $\vec{E}$ at point $P$ **remains unchanged** because it is produced entirely by the fixed source charges, provided the source charge distribution is undisturbed.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrostatics, electric-field, multi-step-problem]
- **Source:** lesson notes (Example 1)

**Front:** A $-3\text{ }\mu\text{C}$ charge at point $P$ feels $\vec{F} = (21\hat{i} + 9\hat{j})\text{ }\mu\text{N}$. If replaced by $+2\text{ }\mu\text{C}$, what is the new force?

**Hint:** First find $\vec{E} = \vec{F}/q$, then compute $\vec{F}' = q'\vec{E}$.

**Solution:**
**Answer:** 
1. $\vec{E} = \frac{(21\hat{i} + 9\hat{j}) \times 10^{-6}}{-3 \times 10^{-6}} = (-7\hat{i} - 3\hat{j})\text{ N/C}$
2. $\vec{F}' = (+2\text{ }\mu\text{C})(-7\hat{i} - 3\hat{j}) = (-14\hat{i} - 6\hat{j})\text{ }\mu\text{N}$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, electric-field, unit-vector]
- **Source:** lesson notes (Section: Electric Field Due to a Point Charge in Vector Form)

**Front:** Express the vector electric field $\vec{E}$ of a point charge $Q$ using the radial unit vector $\hat{r}$ instead of position vector $\vec{r}$.

**Hint:** Recall that $\vec{r} = |\vec{r}|\hat{r}$.

**Solution:**
**Answer:** 
1. $\vec{E} = \frac{k Q}{|\vec{r}|^2}\hat{r}$
2. Where $\hat{r} = \frac{\vec{r}}{|\vec{r}|}$ is the unit vector pointing from the source charge to the field point.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrostatics, electric-field, sign-convention]
- **Source:** lesson notes (Section: Electric Field Due to a Point Charge in Vector Form)

**Front:** When substituting $Q$ into the vector electric field formula $\vec{E} = \frac{kQ}{|\vec{r}|^3}\vec{r}$, should $Q$ be entered with its algebraic sign or as a positive magnitude?

**Hint:** Does the sign of $Q$ automatically determine whether $\vec{E}$ points along or opposite to $\vec{r}$?

**Solution:**
**Answer:** 
1. $Q$ **must always be substituted with its algebraic sign** (+ or -).
2. The sign of $Q$ automatically ensures $\vec{E}$ points outward for positive charges and inward (opposite to $\vec{r}$) for negative charges.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrostatics, electric-field, 3d-coordinates]
- **Source:** lesson notes (Section: Electric Field Due to a Point Charge in Vector Form)

**Front:** Given source charge $Q$ at coordinates $(x_1, y_1, z_1)$ and field point at $(x_2, y_2, z_2)$, what are the components of displacement vector $\vec{r}$?

**Hint:** Subtract source coordinates from field point coordinates.

**Solution:**
**Answer:** 
1. $\vec{r} = (x_2 - x_1)\hat{i} + (y_2 - y_1)\hat{j} + (z_2 - z_1)\hat{k}$

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [electrostatics, electric-field, force-vs-field]
- **Source:** lesson notes (Section: Properties of Electric Field Intensity)

**Front:** What is the conceptual difference between electrostatic force $\vec{F}$ and electric field intensity $\vec{E}$?

**Hint:** Does $\vec{F}$ depend on the test charge while $\vec{E}$ does not?

**Solution:**
**Answer:** 
1. Force $\vec{F}$ depends on both the source charges and the magnitude/sign of the test charge ($q_0$).
2. Electric field $\vec{E}$ is a property of the **source charges alone** and is independent of any test charge placed in it.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electrostatics, electric-field, distance-magnitude]
- **Source:** lesson notes (Section: Electric Field Due to a Point Charge in Vector Form)

**Front:** If displacement vector $\vec{r} = -2\hat{i} + \hat{j} + \hat{k}$, what is the value of $|\vec{r}|^3$ used in the denominator of vector $\vec{E}$?

**Hint:** Calculate $|\vec{r}| = \sqrt{(-2)^2 + 1^2 + 1^2}$ and cube it.

**Solution:**
**Answer:** 
1. Magnitude $|\vec{r}| = \sqrt{4 + 1 + 1} = \sqrt{6}$
2. Cubed term: $|\vec{r}|^3 = (\sqrt{6})^3 = 6\sqrt{6}$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrostatics, electric-field, common-mistakes]
- **Source:** lesson notes (Section: Common Mistakes and JEE Traps)

**Front:** Why is it incorrect to assume that a finite test charge $q_0$ has zero effect on the measured electric field in real experiments?

**Hint:** Think about electrostatic repulsion or attraction exerted by $q_0$ on mobile source charges (like a hanging charged ball).

**Solution:**
**Answer:** 
1. A finite test charge exerts force on the source charges, shifting their positions or charge distributions.
2. This alters the true field, resulting in $E_{\text{measured}} \neq E_{\text{actual}}$ (e.g., $E_{\text{measured}} < E_{\text{actual}}$ due to repulsion).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [electrostatics, electric-field, mcq]
- **Source:** lesson notes (Quiz efi-3)

**Front:** A positive test charge $q_0$ of non-negligible magnitude is placed near a positively charged hanging ball to measure $E$. How does $E_{\text{measured}}$ compare to $E_{\text{actual}}$?

**Hint:** Does repulsion push the source ball farther away, increasing or decreasing the measured force?

**Solution:**
**Answer:** 
1. $q_0$ repels the hanging ball, pushing it farther away from measurement point $P$.
2. This decreases the force $F$, so $E_{\text{measured}} = \frac{F}{q_0} < E_{\text{actual}}$.

---
