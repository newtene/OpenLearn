---
deckId: "jee-physics-electrostatics-electric-dipole-deck-01"
lessonId: "jee-physics-electrostatics-electric-dipole"
title: "Electric Dipole Fundamentals and Field Derivations"
subject: "Physics"
chapter: "Electrostatics"
description: "Covers electric dipole definition, dipole moment vector, units, exact and approximate axial/equatorial electric fields, and general field formulas."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dipole, electric-dipole, fundamentals]
- **Source:** lesson notes ("What Is an Electric Dipole?")

**Front:** What is an electric dipole, and what physical condition must hold for the standard dipole approximations to be valid?

**Hint:** Think of two equal and opposite charges separated by a small distance compared to the observation distance.

**Solution:**
**Answer:** An electric dipole is a system of two point charges of equal magnitude $q$ and opposite sign ($-q$ and $+q$) separated by a small distance $a$. The standard dipole approximations hold when the observation distance $r$ is much larger than the charge separation ($r \gg a$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [dipole-moment, vector, units]
- **Source:** lesson notes ("What Is an Electric Dipole?")

## Asset: assets/dipole-moment-definition.webp

**Front:** What is the formula for the electric dipole moment vector $\vec{p}$, what are its SI and CGS units, and what is the standard physics sign convention for its direction?

**Hint:** Magnitude is charge times separation; direction is from negative to positive.

**Solution:**
**Answer:** 
1. Magnitude and vector: $\vec{p} = q \vec{a}$, where $\vec{a}$ points from $-q$ to $+q$.
2. SI unit: coulomb-metre ($\text{C}\cdot\text{m}$).
3. CGS unit: Debye ($\text{D}$), where $1\ \text{D} \approx 3.3 \times 10^{-30}\ \text{C}\cdot\text{m}$.
4. Direction: From negative charge ($-q$) to positive charge ($+q$).

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [debye, cgs-units, conversion]
- **Source:** lesson notes ("What Is an Electric Dipole?")

**Front:** Define $1\ \text{Debye}$ ($\text{D}$) in Franklin-centimetres and show its conversion to SI units ($\text{C}\cdot\text{m}$).

**Hint:** Recall $1\ \text{D} = 10^{-10}\ \text{Fr}\cdot\text{cm}$, and use $1\ \text{C} = 3 \times 10^9\ \text{Fr}$ and $1\ \text{cm} = 10^{-2}\ \text{m}$.

**Solution:**
**Answer:** 
1. Definition: $1\ \text{D} = 10^{-10}\ \text{Fr} \times 10^{-8}\ \text{cm} = 10^{-18}\ \text{Fr}\cdot\text{cm}$.
2. Conversion: Substituting $1\ \text{C} = 3 \times 10^9\ \text{Fr}$ and $1\ \text{cm} = 10^{-2}\ \text{m}$, we get $1\ \text{D} = 10^{-18} \times \frac{1}{3 \times 10^9}\ \text{C} \times 10^{-2}\ \text{m} \approx 3.3 \times 10^{-30}\ \text{C}\cdot\text{m}$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [axial-field, exact-formula, superposition]
- **Source:** lesson notes ("Field at an Axial Point")

**Front:** Write the exact expression for the electric field intensity $E_{\text{axial}}$ at a distance $r$ from the centre of a dipole of length $a$ on its axis, and show how it simplifies for a short dipole ($r \gg a$).

**Hint:** Use superposition of $+q$ and $-q$ at distances $r - a/2$ and $r + a/2$, then apply binomial approximation.

**Solution:**
**Answer:** 
1. Exact field: $E_{\text{axial}} = \frac{Kq}{(r - a/2)^2} - \frac{Kq}{(r + a/2)^2} = \frac{2Kpr}{(r^2 - a^2/4)^2}$, where $K = \frac{1}{4\pi\varepsilon_0}$ and $p = qa$.
2. Short dipole approximation ($r \gg a$): Neglecting $a^2/4$ compared to $r^2$ yields $\vec{E}_{\text{axial}} = \frac{2K\vec{p}}{r^3}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [axial-field, short-dipole, inverse-cube]
- **Source:** lesson notes ("Field at an Axial Point")

**Front:** What is the vector formula for the electric field of a short electric dipole at an axial point, and how does its magnitude depend on distance $r$?

**Hint:** Axial field is in the direction of $\vec{p}$ and falls off as $1/r^3$.

**Solution:**
**Answer:** 
1. Formula: $\vec{E}_{\text{axial}} = \frac{2K\vec{p}}{r^3}$ (where $K = \frac{1}{4\pi\varepsilon_0}$).
2. Distance dependence: Magnitude falls off as $\frac{1}{r^3}$ (faster than a point charge's $\frac{1}{r^2}$ due to partial cancellation of opposite charges).

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [equatorial-field, perpendicular-bisector, superposition]
- **Source:** lesson notes ("Field at an Equatorial Point")

**Front:** Derive the electric field $E_{\text{eqt}}$ at a point on the perpendicular bisector (equatorial line) at a distance $r$ from the centre of a dipole of length $a$.

**Hint:** Add the vertical components of the fields from $+q$ and $-q$; note that horizontal components cancel out by symmetry.

**Solution:**
**Answer:** 
1. Each charge produces field $E_0 = \frac{Kq}{r^2 + (a/2)^2}$.
2. Perpendicular components cancel; parallel components add up as $E_{\text{eqt}} = 2E_0 \cos\theta$, where $\cos\theta = \frac{a/2}{\sqrt{r^2 + (a/2)^2}}$.
3. Substituting gives $E_{\text{eqt}} = \frac{Kp}{(r^2 + a^2/4)^{3/2}}$, which simplifies to $\vec{E}_{\text{eqt}} = -\frac{K\vec{p}}{r^3}$ for $r \gg a$.

---

## Card 7
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [axial-vs-equatorial, field-ratio, direction]
- **Source:** lesson notes ("Field at an Equatorial Point")

**Front:** For a short electric dipole, how do the magnitudes and directions of the electric field at an axial point and an equatorial point compare at the same distance $r$?

**Hint:** Compare $\frac{2Kp}{r^3}$ and $\frac{Kp}{r^3}$.

**Solution:**
**Answer:** 
1. Magnitude: $E_{\text{axial}} = 2 E_{\text{eqt}}$ at the same distance $r$.
2. Direction: $\vec{E}_{\text{axial}}$ is parallel to $\vec{p}$, whereas $\vec{E}_{\text{eqt}}$ is antiparallel (opposite) to $\vec{p}$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [general-field, polar-coordinates, angle]
- **Source:** lesson notes ("Field at a General Point (r, \theta)")

**Front:** What are the radial ($E_r$) and tangential ($E_t$) components of the electric field of a short dipole at polar coordinates $(r, \theta)$, and what is the magnitude of the net field $E_{\text{net}}$?

**Hint:** Resolve $\vec{p}$ into $p\cos\theta$ (axial) and $p\sin\theta$ (equatorial).

**Solution:**
**Answer:** 
1. Radial component: $E_r = \frac{2Kp\cos\theta}{r^3}$ (along $\vec{r}$).
2. Tangential component: $E_t = \frac{Kp\sin\theta}{r^3}$ (perpendicular to $\vec{r}$).
3. Net magnitude: $E_{\text{net}} = \sqrt{E_r^2 + E_t^2} = \frac{Kp}{r^3}\sqrt{1 + 3\cos^2\theta}$.

---

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [field-direction, polar-angle, tangent]
- **Source:** lesson notes ("Field at a General Point (r, \theta)")

**Front:** If $\phi$ is the angle that the net electric field vector makes with the radial vector $\vec{r}$ at point $(r, \theta)$, write the expression for $\tan\phi$ in terms of $\theta$.

**Hint:** Use $\tan\phi = \frac{E_t}{E_r}$.

**Solution:**
**Answer:** 
$$\tan\phi = \frac{E_t}{E_r} = \frac{Kp\sin\theta / r^3}{2Kp\cos\theta / r^3} = \frac{\tan\theta}{2}$$

---

## Card 10
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [field-lines, equipotentials, visualization]
- **Source:** lesson notes ("Field at an Equatorial Point")
- **Asset:** content/jee/physics/capacitance/assets/electric-dipole-field.webp

**Front:** Describe the qualitative pattern of electric field lines and equipotential surfaces around an electric dipole.

**Hint:** Field lines emerge from positive charge and terminate on negative charge; equatorial plane has $V = 0$.

**Solution:**
**Answer:** 
1. Field lines curve outward from $+q$ and loop inward to $-q$, symmetric about the dipole axis.
2. Equipotential surfaces are dense near the charges and form lobes; the entire equatorial plane is an equipotential surface with zero potential ($V = 0$).

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [non-short-dipole, axial-calculation, numerical]
- **Source:** lesson notes ("Worked Examples - Example 1")

**Front:** Two charges of $\pm 5\ \mu\text{C}$ are separated by $4\ \text{cm}$. Calculate the electric field at an axial point $4\ \text{cm}$ from the midpoint on the positive charge side. Can you use the short-dipole formula?

**Hint:** Check $r \gg a$; here $r = 4\ \text{cm}$ and $a = 4\ \text{cm}$, so compute exact fields from $+q$ and $-q$.

**Solution:**
**Answer:** 
1. Short-dipole check: $r$ is comparable to $a$ ($4\ \text{cm} = 4\ \text{cm}$), so short-dipole formula is invalid.
2. Distances from $+q$ and $-q$ are $2\ \text{cm}$ and $6\ \text{cm}$.
3. Net field: $E = K(5\times 10^{-6})\left(\frac{1}{(0.02)^2} - \frac{1}{(0.06)^2}\right) = 10^8\ \text{N/C}$.

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [short-dipole, equatorial-calculation, numerical]
- **Source:** lesson notes ("Worked Examples - Example 2")

**Front:** Charges $\pm 10\ \mu\text{C}$ are placed $5 \times 10^{-3}\ \text{m}$ apart. Find the electric field at an equatorial point $0.15\ \text{m}$ from the centre.

**Hint:** First find $p = qa$, then verify $r \gg a$ ($0.15\ \text{m} \gg 0.005\ \text{m}$) and apply $E = \frac{Kp}{r^3}$.

**Solution:**
**Answer:** 
1. Dipole moment: $p = (10\times 10^{-6})(5\times 10^{-3}) = 5\times 10^{-8}\ \text{C}\cdot\text{m}$.
2. Equatorial field: $E = \frac{(9\times 10^9)(5\times 10^{-8})}{(0.15)^3} = 1.33 \times 10^5\ \text{N/C}$ (directed opposite to $\vec{p}$).

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [distance-dependence, potential-vs-field, scaling]
- **Source:** lesson notes ("Electric Potential Due to a Short Dipole" & "Field")

## Asset: assets/dipole-equipotentials.webp

**Front:** Compare the distance dependence ($r$-scaling) of the electric field and electric potential for a point charge versus an electric dipole.

**Hint:** Point charge: $E \propto 1/r^2$, $V \propto 1/r$. Dipole: $E \propto 1/r^3$, $V \propto 1/r^2$.

**Solution:**
**Answer:** 
1. Point charge: Electric field scales as $\frac{1}{r^2}$, potential as $\frac{1}{r}$.
2. Electric dipole: Electric field scales as $\frac{1}{r^3}$, potential scales as $\frac{1}{r^2}$ (due to the cancellation between $+q$ and $-q$).

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, short-dipole-limit, approximations]
- **Source:** lesson notes ("Common Mistakes and JEE Traps")

**Front:** A student applies the short-dipole formula $E = \frac{2Kp}{r^3}$ when the observation distance $r$ is only twice the dipole length $a$. What is the error in this approach, and when is it acceptable?

**Hint:** Neglecting higher-order terms in binomial expansion requires $r \gg a$.

**Solution:**
**Answer:** 
1. Error: When $r$ is comparable to $a$ (e.g., $r = 2a$), neglecting $a^2/4$ in the denominator introduces significant error ($\sim 25\%$ or more).
2. Validity: It is only valid when $r \ge 5a$ to $10a$ where $r \gg a$ holds tightly.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equipotential, equatorial-plane, potential-zero]
- **Source:** lesson notes ("Potential at an Equatorial Point")

**Front:** What is the electric potential at any point on the equatorial plane of an electric dipole, and why?

**Hint:** Distances from $+q$ and $-q$ to any equatorial point are equal.

**Solution:**
**Answer:** 
1. Potential value: $V = 0$ everywhere on the equatorial plane.
2. Reason: Every point on the equatorial bisector is equidistant from $+q$ and $-q$, so $V = \frac{Kq}{r'} + \frac{K(-q)}{r'} = 0$.

---

## Card 16
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [axial-potential, short-dipole]
- **Source:** lesson notes ("Potential at an Axial Point")

**Front:** What is the formula for the electric potential $V$ at an axial point at distance $r$ from the centre of a short dipole?

**Hint:** $V = \frac{Kp}{r^2}$ (note the $r^2$ denominator).

**Solution:**
**Answer:** 
$$V_{\text{axial}} = \frac{Kp}{r^2}$$
where $K = \frac{1}{4\pi\varepsilon_0}$ and $p = qa$.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [general-potential, dot-product, polar-coordinates]
- **Source:** lesson notes ("Potential at a General Point (r, \theta)")

**Front:** Write the formula for the electric potential at a general point $(r, \theta)$ due to a short dipole in both polar coordinates and vector dot-product form.

**Hint:** $V = \frac{Kp\cos\theta}{r^2}$ or $\frac{K(\vec{p}\cdot\vec{r})}{r^3}$.

**Solution:**
**Answer:** 
1. Polar form: $V = \frac{Kp\cos\theta}{r^2}$.
2. Vector form: $V = \frac{K(\vec{p}\cdot\vec{r})}{r^3}$, where $\vec{r}$ is the position vector from the dipole centre to the observation point.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [sign-convention, vector-direction, potential-sign]
- **Source:** lesson notes ("Common Mistakes and JEE Traps")

**Front:** If you reverse the orientation of a dipole (swapping $+q$ and $-q$), how do the electric field $\vec{E}$ at an axial point and the potential $V$ at that point change?

**Hint:** Reversing dipole moment replaces $\vec{p}$ with $-\vec{p}$.

**Solution:**
**Answer:** 
1. Both the electric field $\vec{E}$ and potential $V$ reverse their signs (multiply by $-1$).
2. The axial field points in the new direction of $\vec{p}$, and potential changes sign because $V = \frac{K(\vec{p}\cdot\vec{r})}{r^3}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [field-ratio, axial-equatorial, self-test]
- **Source:** lesson notes ("Quick Check 1")

**Front:** The electric field magnitude of a short dipole at axial distance $r$ equals its equatorial field magnitude at distance $r'$. Find the ratio $r/r'$.

**Hint:** Equate $\frac{2p}{r^3} = \frac{p}{(r')^3}$.

**Solution:**
**Answer:** 
1. Equation: $\frac{2}{r^3} = \frac{1}{(r')^3} \implies \left(\frac{r}{r'}\right)^3 = 2$.
2. Result: $\frac{r}{r'} = 2^{1/3}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [potential-calculation, dot-product, self-test]
- **Source:** lesson notes ("Quick Check 2")

**Front:** A small charge system has dipole moment $\vec{p} = (qa)\hat{i} + (qa)\hat{j}$. Find the electric potential at point $(4, 3)$ in SI units.

**Hint:** Use $V = \frac{K(\vec{p}\cdot\vec{r})}{r^3}$ with $\vec{r} = 4\hat{i} + 3\hat{j}$.

**Solution:**
**Answer:** 
1. Position vector $\vec{r} = 4\hat{i} + 3\hat{j} \implies r = 5\ \text{m}$.
2. Dot product: $\vec{p}\cdot\vec{r} = (qa)(4) + (qa)(3) = 7qa$.
3. Potential: $V = \frac{K(7qa)}{5^3} = \frac{7Kqa}{125}$.
