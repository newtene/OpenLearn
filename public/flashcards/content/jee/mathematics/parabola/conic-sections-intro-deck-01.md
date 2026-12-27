---
deckId: "jee-mathematics-parabola-conic-sections-intro-deck-01"
lessonId: "jee-mathematics-parabola-conic-sections-intro"
title: "Introduction to Conic Sections and General Equation Deck 1"
subject: "Mathematics"
chapter: "Parabola"
description: "Comprehensive flashcards covering geometrical definitions, cone sections, focal-directrix properties, general second-degree equations, discriminant analysis, and degenerate conics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conic-sections, fundamentals, geometry]
- **Source:** conic-sections-intro.md

**Front:**
What is a conic section (or conic) in coordinate geometry, and what are the four standard members of this family?

**Hint:**
Think about slicing a 3D double right circular cone with a flat plane at various angles.

**Solution:**
**Answer:** A conic section is the locus of a point moving in a plane such that the ratio of its distance from a fixed point to its perpendicular distance from a fixed line is constant. The four standard members are circles, ellipses, parabolas, and hyperbolas.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [focal-directrix, eccentricity, terminology]
- **Source:** conic-sections-intro.md

**Front:**
In the focal-directrix definition of a conic $\frac{PS}{PM} = e$, define what $S$, $PM$, and $e$ represent.

**Hint:**
One is a fixed point, one is a perpendicular length to a fixed line, and one is the constant ratio.

**Solution:**
**Answer:** Here $S$ is the fixed point called the **focus**, $PM$ is the perpendicular distance from moving point $P$ to the fixed straight line called the **directrix**, and $e$ is the constant non-negative ratio called the **eccentricity**.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [axis, vertex, conic-terminology]
- **Source:** conic-sections-intro.md

**Front:**
Define the **axis** and the **vertex** of a conic section in terms of its focus, directrix, and curve.

**Hint:**
Consider the line passing through the focus and how the curve intersects its line of symmetry.

**Solution:**
**Answer:** 
1. **Axis:** The straight line passing through the focus $S$ and perpendicular to the directrix.
2. **Vertex:** A point of intersection of the conic curve with its axis of symmetry.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [eccentricity, classification, circles, ellipses, parabolas, hyperbolas]
- **Source:** conic-sections-intro.md

**Front:**
State the classification of non-degenerate conic sections based entirely on the value of their eccentricity $e$.

**Hint:**
Compare $e$ with $0$, $1$, and intermediate/larger values.

**Solution:**
**Answer:** 
- $e = 0$: Circle (special case of ellipse)
- $0 < e < 1$: Ellipse
- $e = 1$: Parabola
- $e > 1$: Hyperbola

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [general-equation, second-degree, discriminant]
- **Source:** conic-sections-intro.md

**Front:**
Write down the general second-degree equation representing any conic in the $xy$-plane and state the formula for its discriminant $\Delta$.

**Hint:**
It involves quadratic terms in $x$ and $y$, cross terms with $2h$, linear terms, and a constant $c$.

**Solution:**
**Answer:** The general equation is $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$. The discriminant is $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [focal-directrix, general-equation, locus]
- **Source:** conic-sections-intro.md

**Front:**
Outline the derivation steps to obtain the general second-degree equation from the focal-directrix condition $PS = e \cdot PM$.

**Hint:**
Square both sides of the distance equations for $PS$ and $PM$, then clear denominators.

**Solution:**
**Answer:** 
1. Write $PS = \sqrt{(x-\alpha)^2 + (y-\beta)^2}$ for focus $(\alpha, \beta)$.
2. Write $PM = \frac{|\ell x + my + n|}{\sqrt{\ell^2 + m^2}}$.
3. Square both sides: $PS^2 = e^2 PM^2$.
4. Expand and multiply by $(\ell^2 + m^2)$ to yield $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$.

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [cone-sections, plane-angle, ellipse]
- **Source:** conic-sections-intro.md

**Front:**
A double cone has semi-vertical angle $\phi = 35^\circ$. A cutting plane not passing through the vertex makes an angle $\theta = 60^\circ$ with the vertical axis. What conic section is formed?

**Hint:**
Compare $\theta$ with $\phi$ and $90^\circ$ for Case I.

**Solution:**
**Answer:** Since $\phi < \theta < 90^\circ$ ($35^\circ < 60^\circ < 90^\circ$), the plane cuts completely across one nappe of the cone, forming an **ellipse**.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [discriminant, equation-identification, ellipse]
- **Source:** conic-sections-intro.md

**Front:**
Identify the conic section represented by the equation $x^2 + 2y^2 - 2xy + 8x + 10y - 36 = 0$.

**Hint:**
Extract $a, b, h, g, f, c$, compute $\Delta$, and check $h^2 - ab$.

**Solution:**
**Answer:** Here $a=1, b=2, h=-1, g=4, f=5, c=-36$. Computing $\Delta = -133 \neq 0$. Also $h^2 = 1 < ab = 2$. Since $\Delta \neq 0$ and $h^2 < ab$, the equation represents an **ellipse**.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [degenerate-conics, discriminant, delta]
- **Source:** conic-sections-intro.md

**Front:**
Compare the geometric meaning of the discriminant condition $\Delta = 0$ versus $\Delta \neq 0$ for a general second-degree equation.

**Hint:**
Consider whether the focus lies on the directrix or not.

**Solution:**
**Answer:** 
- When $\Delta = 0$, the focus lies on the directrix, and the general equation represents a **degenerate conic** (a pair of straight lines).
- When $\Delta \neq 0$, the focus does not lie on the directrix, and the equation represents a **non-degenerate conic** (circle, parabola, ellipse, or hyperbola).

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, discriminant, parabola, degeneracy]
- **Source:** conic-sections-intro.md

**Front:**
Why can checking only $h^2 = ab$ be misleading when classifying a second-degree equation as a parabola? Give the key trap.

**Hint:**
Check what happens when $\Delta = 0$ even if $h^2 = ab$.

**Solution:**
**Answer:** **Trap:** If you check only $h^2 = ab$ without computing $\Delta$, you might misclassify a degenerate pair of parallel or coincident lines as a parabola. Always verify that $\Delta \neq 0$ to ensure the conic is non-degenerate.

---

## Card 11
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [cone-geometry, visual-intuition, generators]
- **Source:** conic-sections-intro.md

**Front:**
Describe the geometric positioning of the cutting plane relative to the generators of a double right circular cone when forming: (1) a parabola, (2) a hyperbola.

**Hint:**
Consider the tilt angle $\theta$ relative to the semi-vertical angle $\phi$.

**Solution:**
**Answer:** 
1. **Parabola:** The cutting plane is parallel to a generator of the cone ($\theta = \phi$).
2. **Hyperbola:** The cutting plane is steeper than the generator ($0^\circ \le \theta < \phi$), intersecting both the upper and lower cones.

---

## Card 12
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [locus, focus-on-directrix, straight-lines]
- **Source:** conic-sections-intro.md

**Front:**
A point moves such that its distance from $(0, 3)$ is $4$ times its perpendicular distance from $x - 3y + 9 = 0$. What is its locus?

**Hint:**
Substitute the focus coordinates into the directrix equation first.

**Solution:**
**Answer:** Substituting $(0, 3)$ into $x - 3y + 9 = 0$ gives $0 - 3(3) + 9 = 0$. Thus the focus lies on the directrix ($\Delta = 0$). Since $e = 4 > 1$, the locus is a **pair of real and distinct straight lines** intersecting at $(0, 3)$.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [degenerate-cases, vertices, vertex-plane]
- **Source:** conic-sections-intro.md

**Front:**
What type of degenerate conics are produced when the cutting plane passes directly through the vertex of the double cone, and what governs the subcases?

**Hint:**
Compare the plane axis angle $\theta$ with the cone semi-vertical angle $\phi$.

**Solution:**
**Answer:** Passing the plane through the vertex produces pairs of straight lines (degenerate conics). The subcases depend on $\theta$ vs $\phi$: $\theta > \phi$ gives two imaginary lines (point vertex), $\theta = \phi$ gives two real and coincident lines, and $\theta < \phi$ gives two real and distinct lines.

---

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [degenerate-conics, eccentricity, sine-angle]
- **Source:** conic-sections-intro.md

**Front:**
When the focus lies on the directrix ($\Delta = 0$), how is the eccentricity $e$ related to the angle $\theta$ that each resulting line makes with the directrix?

**Hint:**
Consider the right-angled triangle formed by focus, projection on directrix, and a point on the line ($e = \csc\theta$).

**Solution:**
**Answer:** $e = \frac{PS}{PM} = \csc\theta = \frac{1}{\sin\theta}$. For real lines ($e \ge 1$), $\sin\theta = \frac{1}{e}$, giving the acute angle $\theta$ with the directrix.

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [locus, origin-focus, coordinate-geometry]
- **Source:** conic-sections-intro.md

**Front:**
Derive the locus equation of a conic where the focus is the origin $S(0, 0)$ and the directrix is the $y$-axis ($x = 0$), with eccentricity $e$.

**Hint:**
Use $PS^2 = x^2 + y^2$ and $PM^2 = x^2$.

**Solution:**
**Answer:** 
1. Distance squared from $P(x,y)$ to $(0,0)$ is $PS^2 = x^2 + y^2$.
2. Perpendicular distance squared to $x = 0$ is $PM^2 = x^2$.
3. Substitute into $PS^2 = e^2 PM^2 \implies x^2 + y^2 = e^2 x^2$.
4. Simplify to $y^2 = (e^2 - 1)x^2$.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parabola-parameter, jee-level, discriminant-check]
- **Source:** conic-sections-intro.md

**Front:**
Find all values of $\lambda$ for which $4x^2 + \lambda xy + 9y^2 + 8x - 12y + 7 = 0$ represents a non-degenerate parabola.

**Hint:**
Use $h^2 = ab$ first, then verify that $\Delta \neq 0$.

**Solution:**
**Answer:** 
1. Here $a = 4, b = 9, h = \lambda/2$. Setting $h^2 = ab \implies \lambda^2/4 = 36 \implies \lambda = \pm 12$.
2. For $\lambda = -12$, $\Delta = 0$ (degenerate parallel imaginary lines).
3. For $\lambda = 12$, $\Delta \neq 0$ (valid parabola). Thus **$\lambda = 12$ only**.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [conic-types, quadratic-discriminant, h-squared-ab]
- **Source:** conic-sections-intro.md

**Front:**
Compare how the quadratic coefficient condition $h^2 - ab$ distinguishes between ellipses, parabolas, and hyperbolas when $\Delta \neq 0$.

**Hint:**
Think of the three inequalities/equalities involving $h^2$ and $ab$.

**Solution:**
**Answer:** 
- **Parabola:** $h^2 = ab$
- **Ellipse:** $h^2 < ab$ (and $a \neq b$ if $h = 0$)
- **Hyperbola:** $h^2 > ab$

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [coefficients, common-mistakes, 2h-factor]
- **Source:** conic-sections-intro.md

**Front:**
What common coefficient error do students make when extracting $h, g,$ and $f$ from $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$, and how do you avoid it?

**Hint:**
Remember the coefficients in the standard second-degree equation are written with a factor of $2$.

**Solution:**
**Answer:** **Trap:** Taking $h$ equal to the coefficient of $xy$ directly (or $g, f$ equal to $x$ and $y$ coefficients). **Correction:** Always divide the coefficient of $xy$ by $2$ to get $h$, and divide the coefficients of $x$ and $y$ by $2$ to get $g$ and $f$.

---

## Card 19
- **Type:** application
- **Difficulty:** easy
- **Tags:** [axis-equation, focus-directrix, perpendicular-slope]
- **Source:** conic-sections-intro.md

**Front:**
A conic has focus $S(2, 3)$ and directrix $3x - 4y + 7 = 0$. Find the slope of its axis.

**Hint:**
The axis is perpendicular to the directrix.

**Solution:**
**Answer:** 
1. Directrix slope $m_d = 3/4$.
2. Since the axis is perpendicular to the directrix, its slope is $m_{\text{axis}} = -1/m_d = -4/3$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [eccentricity, derivation, locus-analysis]
- **Source:** conic-sections-intro.md

**Front:**
A conic has directrix $x = 0$ and focus $(0, 0)$. If its equation is $y^2 = 3x^2$, calculate its eccentricity $e$.

**Hint:**
Use the derived locus relation $y^2 = (e^2 - 1)x^2$.

**Solution:**
**Answer:** 
1. From $PS^2 = e^2 PM^2$, we get $x^2 + y^2 = e^2 x^2 \implies y^2 = (e^2 - 1)x^2$.
2. Comparing with $y^2 = 3x^2$ gives $e^2 - 1 = 3 \implies e^2 = 4$.
3. Since eccentricity $e \ge 0$, we get $e = 2$.
