---
deckId: "jee-physics-center-of-mass-momentum-and-collision-com-continuous-bodies-deck-02"
lessonId: "jee-physics-center-of-mass-momentum-and-collision-com-continuous-bodies"
title: "Center of Mass of Continuous Mass Distributions Deck 2"
subject: "Physics"
chapter: "Center of Mass Momentum and Collision"
description: "Semicircular rings, discs, spherical objects, complex geometric integrations, and advanced traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, semicircular-ring, definition]
- **Source:** com-continuous-bodies.md - Example 3: Semicircular Ring

**Front:** Why does the center of mass of a uniform semicircular ring of radius $R$ lie completely outside the physical wire itself?
**Hint:** Consider the distribution of mass points along the curved arc and where their average position lands.
**Solution:**
**Answer:** 
1. The center of mass is a mathematical average position of mass ($\vec{r}_{cm} = \frac{1}{M}\int \vec{r}\,dm$).
2. For a symmetric curved arc in the upper half-plane, all mass elements are concentrated along the perimeter arc, leaving the geometric interior empty.
3. Because the weighted average of position vectors pulls toward the interior curvature, the resultant COM point lands in empty space at distance $\frac{2R}{\pi}$ from the origin.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, semicircular-ring, formula]
- **Source:** com-continuous-bodies.md - Example 3: Semicircular Ring

**Front:** State the standard formula for the $y$-coordinate of the center of mass of a uniform semicircular ring of radius $R$ lying in the upper half of the $xy$-plane.
**Hint:** The formula involves $\pi$ in the denominator and $2R$ in the numerator.
**Solution:**
**Answer:** 
1. For a uniform semicircular ring of radius $R$ centered at the origin, $x_{cm} = 0$ by symmetry.
2. The $y$-coordinate is given by $y_{cm} = \frac{2R}{\pi}$.
3. Vector coordinates of the COM: $\left(0, \frac{2R}{\pi}\right)$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [com, continuous-bodies, semicircular-ring, derivation]
- **Source:** com-continuous-bodies.md - Example 3: Semicircular Ring

**Front:** Outline the derivation steps for the center of mass $y_{cm}$ of a uniform semicircular ring of mass $M$ and radius $R$.
**Hint:** Use angular coordinate $\theta$ from $0$ to $\pi$, where $dm = \frac{M}{\pi}\,d\theta$ and $y = R\sin\theta$.
**Solution:**
**Answer:** 
1. Linear mass density is $\lambda = \frac{M}{\pi R}$. For an elemental arc of length $R\,d\theta$, $dm = \frac{M}{\pi}\,d\theta$.
2. The $y$-coordinate of the element is $y = R\sin\theta$.
3. Set up the integral: $y_{cm} = \frac{1}{M}\int_0^\pi (R\sin\theta)\left(\frac{M}{\pi}\,d\theta\right) = \frac{R}{\pi}\int_0^\pi \sin\theta\,d\theta$.
4. Evaluate: $\frac{R}{\pi}[-\cos\theta]_0^\pi = \frac{2R}{\pi}$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, semicircular-ring, application]
- **Source:** com-continuous-bodies.md - Example 3 / MCQ 4

**Front:** A uniform semicircular ring has radius $R = \frac{\pi}{2}\text{ m}$ and lies in the upper half of the $xy$-plane. Find the $y$-coordinate of its center of mass.
**Hint:** Substitute $R = \frac{\pi}{2}$ into the standard formula $y_{cm} = \frac{2R}{\pi}$.
**Solution:**
**Answer:** 
1. Use the standard result for a uniform semicircular ring: $y_{cm} = \frac{2R}{\pi}$.
2. Substitute $R = \frac{\pi}{2}\text{ m}$: $y_{cm} = \frac{2(\pi/2)}{\pi} = \frac{\pi}{\pi} = 1\text{ m}$.
3. The COM is located at $(0, 1\text{ m})$.

---

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [com, continuous-bodies, semicircular-disc, formula]
- **Source:** com-continuous-bodies.md - Example 4: Semicircular Disc

**Front:** State the standard formula for the $y$-coordinate of the center of mass of a uniform semicircular disc of radius $R$.
**Hint:** Compare this with the ring formula $2R/\pi$; the disc formula has an extra factor of $3$ in the denominator and $4$ in the numerator.
**Solution:**
**Answer:** 
1. By symmetry, $x_{cm} = 0$ for a semicircular disc centered at the origin.
2. The center of mass $y$-coordinate is $y_{cm} = \frac{4R}{3\pi}$.
3. This is lower than the ring's COM ($\frac{2R}{\pi}$) because more mass is distributed closer to the flat base diameter.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [com, continuous-bodies, semicircular-disc, derivation]
- **Source:** com-continuous-bodies.md - Example 4: Semicircular Disc

**Front:** Explain how to derive the center of mass of a uniform semicircular disc by treating it as an assembly of concentric semicircular rings.
**Hint:** Use surface density $\sigma = \frac{2M}{\pi R^2}$, elemental ring mass $dm = \frac{2Mx}{R^2}\,dx$, and ring centroid $y_{\text{ring}} = \frac{2x}{\pi}$.
**Solution:**
**Answer:** 
1. Surface density of the disc is $\sigma = \frac{M}{\frac{1}{2}\pi R^2} = \frac{2M}{\pi R^2}$.
2. An elemental semicircular ring of radius $x$ and thickness $dx$ has mass $dm = \sigma(\pi x\,dx) = \frac{2Mx}{R^2}\,dx$.
3. The centroid of that elemental ring is $y_{\text{ring}} = \frac{2x}{\pi}$.
4. Integrate $y_{cm} = \frac{1}{M}\int_0^R \left(\frac{2x}{\pi}\right)\left(\frac{2Mx}{R^2}\,dx\right) = \frac{4}{R^2\pi}\int_0^R x^2\,dx = \frac{4R}{3\pi}$.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, ring-vs-disc, comparison]
- **Source:** com-continuous-bodies.md - Example 3 & Example 4 / MCQ 5

**Front:** Compare the center of mass heights ($y_{cm}$) of a uniform semicircular ring versus a uniform semicircular disc of the same radius $R$. Which one is closer to the origin, and why?
**Hint:** Compare $\frac{4R}{3\pi}$ with $\frac{2R}{\pi}$ and analyze mass distribution.
**Solution:**
**Answer:** 
1. Semicircular ring COM: $y_{cm} = \frac{2R}{\pi} \approx 0.637R$.
2. Semicircular disc COM: $y_{cm} = \frac{4R}{3\pi} \approx 0.424R$.
3. The ratio is $\frac{y_{cm,\text{disc}}}{y_{cm,\text{ring}}} = \frac{2}{3}$.
4. The disc's COM is closer to the origin because the disc fills the interior with mass down to $y = 0$, pulling the average position downward compared to the hollow ring.

---

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, semicircular-disc, diagram]
- **Asset:** assets/com-semicircular-disc.webp
- **Source:** com-continuous-bodies.md - Example 4: Semicircular Disc

**Front:** Referring to the semicircular disc diagram, where does the center of mass lie relative to the flat diameter base, and how does symmetry dictate its horizontal placement?
**Hint:** Check the vertical axis of symmetry and the distance $\frac{4R}{3\pi}$ from the center.
**Solution:**
**Answer:** 
1. Horizontal placement: By bilateral symmetry about the vertical axis passing through the midpoint of the flat base, $x_{cm} = 0$.
2. Vertical placement: The center of mass lies along this vertical axis at a distance of $y_{cm} = \frac{4R}{3\pi}$ above the flat base center.

---

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [com, continuous-bodies, solid-hemisphere, formula]
- **Source:** com-continuous-bodies.md - MCQ 6

**Front:** What is the center of mass position $y_{cm}$ for a uniform solid hemisphere of radius $R$ with its flat base on the $xz$-plane and extending along the positive $y$-axis?
**Hint:** This resembles the semicircular disc result multiplied or adjusted for 3D volume integration.
**Solution:**
**Answer:** 
1. By symmetry along the $xz$-plane, $x_{cm} = 0$ and $z_{cm} = 0$.
2. The center of mass lies on the $y$-axis at $y_{cm} = \frac{3R}{8}$.
3. (Note: For a uniform *hollow* hemisphere, the COM is at $y_{cm} = \frac{R}{2}$).

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [com, continuous-bodies, solid-hemisphere, derivation]
- **Source:** com-continuous-bodies.md - MCQ 6

**Front:** Outline the disc-slicing method used to derive the center of mass of a uniform solid hemisphere of mass $M$ and radius $R$.
**Hint:** Slice the hemisphere into elemental flat discs of thickness $dy$ at distance $y$, where disc radius $r = \sqrt{R^2 - y^2}$.
**Solution:**
**Answer:** 
1. Volume density is $\rho = \frac{M}{\frac{2}{3}\pi R^3} = \frac{3M}{2\pi R^3}$.
2. At distance $y$, an elemental disc has volume $dV = \pi r^2\,dy = \pi(R^2 - y^2)\,dy$, giving mass $dm = \rho\,dV = \frac{3M(R^2 - y^2)}{2R^3}\,dy$.
3. Set up the integral: $y_{cm} = \frac{1}{M}\int_0^R y \left(\frac{3M(R^2 - y^2)}{2R^3}\right)\,dy$.
4. Evaluate: $\frac{3}{2R^3}\int_0^R (R^2 y - y^3)\,dy = \frac{3}{2R^3} \left[\frac{R^2 y^2}{2} - \frac{y^4}{4}\right]_0^R = \frac{3R}{8}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, composite-bodies, application]
- **Source:** com-continuous-bodies.md - Summary & Composite logic

**Front:** A uniform circular disc of radius $R$ has a circular hole of radius $R/2$ cut from it, such that the edge of the hole touches the outer circumference. Where does the center of mass of the remaining plate shift?
**Hint:** Think of negative mass representing the removed portion.
**Solution:**
**Answer:** 
1. Model the plate as a complete disc of mass $M_0$ at the origin minus a smaller removed disc of mass $m$ at distance $R/2$.
2. Using the negative mass formula: $x_{cm} = \frac{M_0(0) - m(R/2)}{M_0 - m}$.
3. Since mass is removed from the positive $x$-side, the center of mass shifts in the negative $x$-direction (away from the hole).

---

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, integration-setup, definition]
- **Source:** com-continuous-bodies.md - Types of Mass Distributions

**Front:** When setting up a continuous center of mass integral in polar or cylindrical coordinates, why is choosing the correct differential element $dA$ or $dV$ critical?
**Hint:** Consider how symmetry in circular or spherical geometries simplifies integration limits.
**Solution:**
**Answer:** 
1. Choosing coordinate systems aligned with body symmetry (polar for circles/arcs, cylindrical/spherical for 3D bodies) simplifies the integrand and makes limits constant or trivial.
2. An incorrect differential element leads to impossible or overly complex multiple integrals.
3. For example, using concentric rings ($dA = 2\pi r\,dr$ or $\pi r\,dr$) avoids double integration over angles when density depends only on radius.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [com, continuous-bodies, trap, uniform-vs-non-uniform-density]
- **Source:** com-continuous-bodies.md - Types of Mass Distributions

**Front:** **JEE Trap:** A student assumes that the center of mass of a non-uniform triangular plate always lies at its geometric median intersection (centroid). When does this assumption fail?
**Hint:** Check whether surface mass density $\sigma$ is constant across the entire plate.
**Solution:**
**Answer:** 
1. The geometric centroid is the COM *only* if the plate is uniform ($\sigma = \text{constant}$).
2. If surface mass density $\sigma$ varies spatially across the plate (e.g., $\sigma = kx$), the mass is unevenly weighted.
3. The COM shifts toward the region of higher $\sigma$, decoupling it from the geometric centroid.

---

## Card 14
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [com, continuous-bodies, quiz, practice]
- **Source:** com-continuous-bodies.quiz.json - Question 5

**Front:** A uniform semicircular disc and a uniform semicircular ring of the same radius $R$ are placed in the upper half of the $xy$-plane centered at the origin. What is the ratio $y_{cm,\text{disc}} / y_{cm,\text{ring}}$?
**Hint:** Recall $y_{cm,\text{disc}} = \frac{4R}{3\pi}$ and $y_{cm,\text{ring}} = \frac{2R}{\pi}$.
**Solution:**
**Answer:** 
1. Write down the respective COM heights: $y_{cm,\text{disc}} = \frac{4R}{3\pi}$ and $y_{cm,\text{ring}} = \frac{2R}{\pi}$.
2. Form the ratio: $\frac{y_{cm,\text{disc}}}{y_{cm,\text{ring}}} = \frac{4R / 3\pi}{2R / \pi}$.
3. Simplify: $\frac{4}{3\pi} \times \frac{\pi}{2} = \frac{4}{6} = \frac{2}{3}$.
4. Correct option ratio is $\frac{2}{3}$.

---

## Card 15
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [com, continuous-bodies, quiz, practice]
- **Source:** com-continuous-bodies.quiz.json - Question 6

**Front:** To find the center of mass of a uniform solid hemisphere of mass $M$ and radius $R$ using elemental disc slicing at distance $y$, what is the exact expression for the differential mass $dm$?
**Hint:** Multiply volume density $\rho = \frac{3M}{2\pi R^3}$ by disc volume $dV = \pi(R^2 - y^2)\,dy$.
**Solution:**
**Answer:** 
1. Volume density for solid hemisphere: $\rho = \frac{M}{\frac{2}{3}\pi R^3} = \frac{3M}{2\pi R^3}$.
2. Elemental disc radius $r = \sqrt{R^2 - y^2}$, so $dV = \pi r^2\,dy = \pi(R^2 - y^2)\,dy$.
3. Mass element: $dm = \rho\,dV = \frac{3M}{2\pi R^3} \cdot \pi(R^2 - y^2)\,dy = \frac{3M(R^2 - y^2)}{2R^3}\,dy$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, application, arc-com]
- **Source:** com-continuous-bodies.md - Example 3

**Front:** Find the $y$-coordinate of the center of mass of a uniform quarter-circular wire of radius $R$ lying in the first quadrant with ends on the coordinate axes ($0 \le \theta \le \pi/2$).
**Hint:** Integrate $y_{cm} = \frac{1}{M}\int_0^{\pi/2} (R\sin\theta)\left(\frac{2M}{\pi R}R\,d\theta\right)$. Note total arc length is $\pi R / 2$, so $\lambda = \frac{2M}{\pi R}$.
**Solution:**
**Answer:** 
1. Linear density $\lambda = \frac{2M}{\pi R}$, so $dm = \frac{2M}{\pi}\,d\theta$ for $d\theta$ from $0$ to $\pi/2$.
2. Substitute $y = R\sin\theta$: $y_{cm} = \frac{1}{M}\int_0^{\pi/2} (R\sin\theta)\left(\frac{2M}{\pi}\right)\,d\theta = \frac{2R}{\pi}\int_0^{\pi/2} \sin\theta\,d\theta$.
3. Evaluate: $\frac{2R}{\pi}[-\cos\theta]_0^{\pi/2} = \frac{2R}{\pi}(0 - (-1)) = \frac{2R}{\pi}$.
4. The $y$-coordinate of the quarter-circular wire is $\frac{2R}{\pi}$ (and by symmetry, $x_{cm} = \frac{2R}{\pi}$ as well).

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, solid-vs-hollow-hemisphere, comparison]
- **Source:** com-continuous-bodies.md - MCQ 6 context

**Front:** Compare the center of mass positions of a uniform solid hemisphere ($y_{cm} = 3R/8$) versus a uniform hollow hemispherical shell ($y_{cm} = R/2$) of radius $R$. Which COM is positioned higher along the axis of symmetry?
**Hint:** Compare $3/8 = 0.375$ with $1/2 = 0.500$.
**Solution:**
**Answer:** 
1. Solid hemisphere COM: $y_{cm} = \frac{3R}{8} = 0.375R$.
2. Hollow hemispherical shell COM: $y_{cm} = \frac{R}{2} = 0.500R$.
3. The hollow hemisphere's COM is positioned higher (further from the base flat plane) because all its mass is restricted to the outer curved shell, whereas the solid hemisphere fills the interior volume with mass down to the base.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [com, continuous-bodies, trap, integration-bounds]
- **Source:** com-continuous-bodies.md - Example 3

**Front:** **JEE Trap:** When integrating for the center of mass of a semicircular ring from $\theta = 0$ to $\theta = \pi$, a student mistakenly uses limits $-\pi/2$ to $\pi/2$. How does this affect the $y_{cm}$ calculation?
**Hint:** Check whether $\sin\theta$ over symmetric negative-to-positive limits vanishes.
**Solution:**
**Answer:** 
1. If limits $-\pi/2$ to $\pi/2$ are used for a semicircle centered symmetrically on the $y$-axis, the angular span covers the right half-quadrants instead of the upper half-plane.
2. $\int_{-\pi/2}^{\pi/2} \cos\theta\,d\theta$ would be evaluated for $x_{cm}$, or if measuring from the $x$-axis, $\sin\theta$ changes sign in the lower half if not careful.
3. For the upper semicircle, limits $0$ to $\pi$ correctly capture the entire arc in $y \ge 0$. Changing the coordinate frame without adjusting trigonometric functions leads to sign errors or zero cancellation.

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [com, continuous-bodies, definition, dimensions]
- **Source:** com-continuous-bodies.md - Types of Mass Distributions

**Front:** When is it appropriate to use linear mass density $\lambda$ versus surface mass density $\sigma$ in a JEE physics problem involving continuous bodies?
**Hint:** Match the density type to the effective spatial dimensions of the object (1D wire vs 2D plate).
**Solution:**
**Answer:** 
1. Use linear mass density $\lambda$ ($\text{kg/m}$) when the object's thickness and width are negligible compared to its length (effectively 1D objects like thin rods, wires, rings, and arcs).
2. Use surface mass density $\sigma$ ($\text{kg/m}^2$) when the object's thickness is negligible compared to its surface area (effectively 2D objects like flat plates, discs, laminas, and shells).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, quiz, practice]
- **Source:** com-continuous-bodies.quiz.json - Question 4

**Front:** A uniform semicircular ring of radius $R = \pi\text{ m}$ lies in the upper half of the $xy$-plane with its center at the origin. What is the $y$-coordinate of its center of mass?
**Hint:** Apply the formula $y_{cm} = \frac{2R}{\pi}$ with $R = \pi\text{ m}$.
**Solution:**
**Answer:** 
1. Use the standard semicircular ring result: $y_{cm} = \frac{2R}{\pi}$.
2. Substitute $R = \pi\text{ m}$: $y_{cm} = \frac{2(\pi)}{\pi} = 2\text{ m}$.
3. The $y$-coordinate of the center of mass is $2\text{ m}$.
