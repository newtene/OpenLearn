---
deckId: "jee-mathematics-hyperbola-general-and-standard-hyperbolas-deck-01"
lessonId: "jee-mathematics-hyperbola-general-and-standard-hyperbolas"
title: "General Equation and Standard Hyperbolas"
subject: "Mathematics"
chapter: "Hyperbola"
description: "Master the focus-directrix definition, general second-degree equation conditions, eccentricity, standard horizontal and vertical hyperbola forms, axes, foci, directrices, and latus rectum."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [hyperbola, conic-sections, definition]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md
- **Asset:** assets/hyperbola-focus-directrix.webp

**Front:** What is the geometric definition of a hyperbola in terms of a fixed point, a fixed line, and eccentricity?
**Hint:** Think about the ratio of the distance from a moving point to the focus versus the perpendicular distance to the directrix.
**Solution:**
**Answer:** A hyperbola is the locus of a point $P(x, y)$ moving in a plane such that the ratio of its distance from a fixed point (focus $S$) to its perpendicular distance from a fixed line (directrix $\ell$) is a constant eccentricity $e$ strictly greater than 1 ($PS / PM = e > 1$).

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [hyperbola, eccentricity, conic-sections]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** How does the eccentricity $e$ distinguish a hyperbola from a parabola and an ellipse?
**Hint:** Compare the numerical value of $e$ across the three conic sections.
**Solution:**
**Answer:** For a parabola, $e = 1$. For an ellipse, $0 < e < 1$. For a hyperbola, $e > 1$, which means the moving point is always farther from the focus than from the directrix.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [hyperbola, general-equation, discr]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** What are the two essential algebraic conditions for the general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ to represent a hyperbola?
**Hint:** You need a non-zero determinant condition and a specific inequality between $h^2$, $a$, and $b$.
**Solution:**
**Answer:** 
1. Non-degeneracy: $\Delta \neq 0$, where $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$.
2. Hyperbolic condition: $h^2 > ab$ (compared to $h^2 = ab$ for a parabola and $h^2 < ab$ for an ellipse).

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hyperbola, standard-equation]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md
- **Asset:** assets/hyperbola-asymptotes.webp

**Front:** What is the standard equation of a hyperbola whose transverse axis lies along the $x$-axis and centre is at the origin $(0, 0)$?
**Hint:** It involves $a^2$ under $x^2$ and $b^2$ under $y^2$ with a minus sign equal to 1.
**Solution:**
**Answer:** The standard horizontal hyperbola equation is $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, where $a > 0$, $b > 0$, and $b^2 = a^2(e^2 - 1)$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hyperbola, standard-equation, vertical]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** What is the standard equation of a hyperbola whose transverse axis lies along the $y$-axis and centre is at the origin $(0, 0)$?
**Hint:** The $y^2$ term comes first with positive sign.
**Solution:**
**Answer:** The standard vertical hyperbola equation is $\frac{y^2}{b^2} - \frac{x^2}{a^2} = 1$, where $b$ is the semi-transverse axis along the $y$-axis and $a$ is the semi-conjugate axis along the $x$-axis.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [hyperbola, eccentricity, formula]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** Derive the formula for the eccentricity $e$ of a standard horizontal hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ in terms of $a$ and $b$.
**Hint:** Start with the relation $b^2 = a^2(e^2 - 1)$ and solve for $e$.
**Solution:**
**Answer:** 
1. Given $b^2 = a^2(e^2 - 1)$.
2. Expand: $b^2 = a^2e^2 - a^2 \implies a^2e^2 = a^2 + b^2$.
3. Divide by $a^2$: $e^2 = 1 + \frac{b^2}{a^2}$.
4. Take the positive square root: $e = \sqrt{1 + \frac{b^2}{a^2}}$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [hyperbola, general-equation, derivation]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** Outline the step-by-step derivation of the general second-degree equation from the focus-directrix relation $SP = e \cdot PM$.
**Hint:** Square both sides to eliminate square roots for $SP$ and $PM$, substitute the line distance formula, and clear denominators.
**Solution:**
**Answer:** 
1. Write squared distance $SP^2 = (x - \alpha)^2 + (y - \beta)^2$ and $PM^2 = \frac{(\ell x + my + n)^2}{\ell^2 + m^2}$.
2. Set $SP^2 = e^2 \cdot PM^2 \implies (x - \alpha)^2 + (y - \beta)^2 = e^2 \frac{(\ell x + my + n)^2}{\ell^2 + m^2}$.
3. Clear denominator: $(\ell^2 + m^2)[(x - \alpha)^2 + (y - \beta)^2] = e^2(\ell x + my + n)^2$.
4. Expand and group terms into $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$.

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [hyperbola, eccentricity, calculation]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** Find the eccentricity of the hyperbola $\frac{x^2}{9} - \frac{y^2}{16} = 1$.
**Hint:** Identify $a^2 = 9$ and $b^2 = 16$, then apply $e = \sqrt{1 + b^2/a^2}$.
**Solution:**
**Answer:** 
1. Here $a^2 = 9$ ($a = 3$) and $b^2 = 16$ ($b = 4$).
2. $e = \sqrt{1 + \frac{16}{9}} = \sqrt{\frac{25}{9}} = \frac{5}{3}$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hyperbola, latus-rectum, calculation]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** Calculate the length of the latus rectum for the vertical hyperbola $\frac{y^2}{25} - \frac{x^2}{16} = 1$.
**Hint:** For a vertical hyperbola $\frac{y^2}{b^2} - \frac{x^2}{a^2} = 1$, the length of the latus rectum is $\frac{2a^2}{b}$.
**Solution:**
**Answer:** 
1. Identify $b^2 = 25 \implies b = 5$ and $a^2 = 16$.
2. Length of latus rectum = $\frac{2a^2}{b} = \frac{2 \times 16}{5} = \frac{32}{5}$.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hyperbola, equation-from-focus, shift]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** Find the equation of the hyperbola with centre $(1, 0)$, focus $(6, 0)$, and transverse axis length equal to $6$.
**Hint:** Use centre $(h, k) = (1, 0)$, $2a = 6 \implies a = 3$, and $ae = 6 - 1 = 5$. Find $b^2 = a^2(e^2 - 1)$.
**Solution:**
**Answer:** 
1. Centre $(h, k) = (1, 0)$, $a = 3$.
2. Focus distance from centre is $ae = 6 - 1 = 5 \implies e = \frac{5}{3}$.
3. $b^2 = 9\left(\frac{25}{9} - 1\right) = 16$.
4. Equation: $\frac{(x - 1)^2}{9} - \frac{y^2}{16} = 1$.

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [hyperbola, directrices, reduction]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** Find the equations of the directrices of the hyperbola $3x^2 - 6y^2 = -18$.
**Hint:** Divide by $-18$ to put it in standard form, find $a^2$ and $b^2$, compute $e$, and use $y = \pm \frac{b}{e}$ (since transverse axis is vertical).
**Solution:**
**Answer:** 
1. Divide by $-18$: $\frac{x^2}{-6} - \frac{y^2}{-3} = 1 \implies \frac{y^2}{3} - \frac{x^2}{6} = 1$. Thus $b^2 = 3$ and $a^2 = 6$.
2. Eccentricity $e = \sqrt{1 + \frac{a^2}{b^2}} = \sqrt{1 + \frac{6}{3}} = \sqrt{3}$.
3. Directrices for vertical hyperbola: $y = \pm \frac{b}{e} = \pm \frac{\sqrt{3}}{\sqrt{3}} = \pm 1$.

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hyperbola, ellipse, eccentricity, comparison]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** Compare the eccentricity relations and focus positions for an ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) versus a hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.
**Hint:** Note the sign difference in the relation between $a$, $b$, and $e$.
**Solution:**
**Answer:** 
- Ellipse: $b^2 = a^2(1 - e^2)$ with $0 < e < 1$; foci are at $(\pm ae, 0)$ inside the vertices $(\pm a, 0)$.
- Hyperbola: $b^2 = a^2(e^2 - 1)$ with $e > 1$; foci are at $(\pm ae, 0)$ outside the vertices $(\pm a, 0)$.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hyperbola, transverse-axis, conjugate-axis]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** What is the fundamental distinction between the transverse axis and the conjugate axis of a hyperbola in terms of intersection with the curve?
**Hint:** One axis intersects the hyperbola branches, while the other does not.
**Solution:**
**Answer:** 
- Transverse axis: Passes through the foci and intersects the hyperbola at the two real vertices (length $2a$).
- Conjugate axis: Perpendicular to the transverse axis at the centre; it does not intersect the hyperbola curves (length $2b$), serving instead as a geometric reference width.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [hyperbola, common-mistakes, standard-form]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** **Common Trap:** A student encounters the equation $4x^2 - 9y^2 = -36$ and immediately claims $a^2 = 4$ and $b^2 = 9$. Explain why this is incorrect and how to fix it.
**Hint:** The right side of standard hyperbola equations must be $+1$, not $-1$ or negative numbers.
**Solution:**
**Answer:** 
- **Incorrect:** Treating the coefficient of $x^2$ over $4$ as $a^2$ when the constant term is negative.
- **Correct:** Divide the entire equation by $-36$ to get $\frac{y^2}{4} - \frac{x^2}{9} = 1$, which is a vertical hyperbola where $b^2 = 4$ ($b = 2$) and $a^2 = 9$ ($a = 3$).

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [hyperbola, discriminant, degeneracy]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md

**Front:** **JEE Trap:** If a second-degree equation satisfies $h^2 > ab$, does it automatically represent a non-degenerate hyperbola? What crucial check is often forgotten?
**Hint:** Think about what happens when the determinant $\Delta = 0$.
**Solution:**
**Answer:** 
- **Incorrect:** Assuming $h^2 > ab$ guarantees a hyperbola.
- **Correct:** You must also check that the determinant $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 \neq 0$. If $\Delta = 0$, the equation represents a pair of intersecting straight lines (degenerate hyperbola) rather than a curve.

## Card 16
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [hyperbola, geometry, diagram-reference]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md
- **Asset:** assets/hyperbola-focus-directrix.webp

**Front:** Referring to the focus-directrix diagram (`assets/hyperbola-focus-directrix.webp`), what does the perpendicular segment $PM$ represent when locating points on a hyperbola branch?
**Hint:** $PM$ is dropped from any point $P$ on the curve onto the directrix line $\ell$.
**Solution:**
**Answer:** $PM$ represents the perpendicular distance from point $P(x, y)$ on the hyperbola to the directrix line $\ell x + my + n = 0$, which is used in the ratio $SP = e \cdot PM$.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [hyperbola, standard-properties, diagram-reference]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.md
- **Asset:** assets/hyperbola-asymptotes.webp

**Front:** In the standard hyperbola diagram (`assets/hyperbola-asymptotes.webp`), where are the directrices located relative to the centre $C(0, 0)$ and the foci $S_1, S_2$?
**Hint:** Compare the distances $\frac{a}{e}$ and $ae$ from the origin.
**Solution:**
**Answer:** The directrices are vertical lines located at $x = \pm \frac{a}{e}$, which are closer to the centre than the foci at $x = \pm ae$ because $e > 1 \implies \frac{a}{e} < ae$.

## Card 18
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [hyperbola, quiz-adaptation, eccentricity]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.quiz.json

**Front:** If a hyperbola has semi-transverse axis $a = 4$ and semi-conjugate axis $b = 3$, what is its eccentricity $e$?
**Hint:** Use $e = \sqrt{1 + \frac{b^2}{a^2}}$.
**Solution:**
**Answer:** 
1. $a^2 = 16$ and $b^2 = 9$.
2. $e = \sqrt{1 + \frac{9}{16}} = \sqrt{\frac{25}{16}} = \frac{5}{4}$.

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [hyperbola, quiz-adaptation, latus-rectum]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.quiz.json

**Front:** What is the length of the latus rectum for the standard hyperbola $9x^2 - 16y^2 = 144$?
**Hint:** Rewrite in standard form $\frac{x^2}{16} - \frac{y^2}{9} = 1$ and use $\frac{2b^2}{a}$.
**Solution:**
**Answer:** 
1. Divide by $144$: $\frac{x^2}{16} - \frac{y^2}{9} = 1 \implies a^2 = 16, b^2 = 9 \implies a = 4, b = 3$.
2. Length of latus rectum = $\frac{2b^2}{a} = \frac{2 \times 9}{4} = \frac{9}{2}$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [hyperbola, focal-property, quiz-adaptation]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/general-and-standard-hyperbolas.quiz.json

**Front:** For the hyperbola $\frac{x^2}{9} - \frac{y^2}{16} = 1$, if a point $P$ on the right branch has distance $7$ from the right focus $S(5, 0)$, find its distance $PS'$ from the left focus $S'(-5, 0)$ and its $x$-coordinate.
**Hint:** Use the focal property difference $PS' - PS = 2a$ and the focal distance formula $PS = ex - a$.
**Solution:**
**Answer:** 
1. Here $a = 3, e = \frac{5}{3}$. Focal difference $PS' - PS = 2a = 6 \implies PS' = 7 + 6 = 13$.
2. $PS = ex - a \implies 7 = \frac{5}{3}x - 3 \implies \frac{5}{3}x = 10 \implies x = 6$.
