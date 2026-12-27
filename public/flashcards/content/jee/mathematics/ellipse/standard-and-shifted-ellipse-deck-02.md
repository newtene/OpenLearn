---
deckId: "jee-mathematics-ellipse-standard-and-shifted-ellipse-deck-02"
lessonId: "jee-mathematics-ellipse-standard-and-shifted-ellipse"
title: "Vertical Ellipse and Shifted Ellipse"
subject: "Mathematics"
chapter: "Ellipse"
description: "Covers vertical ellipses ($a < b$), eccentricity relations, shifted ellipses centred at $(h, k)$, and complete coordinate transformations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conics, ellipse, vertical-ellipse]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What defines a vertical ellipse in terms of its semi-axes $a$ and $b$ in the standard equation $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$?

**Hint:** Compare the relative sizes of $a$ and $b$ when the major axis lies along the $y$-axis.

**Solution:**
**Answer:**
1. A vertical ellipse occurs when $a < b$.
2. The major axis lies along the $y$-axis with length $2b$, while the minor axis lies along the $x$-axis with length $2a$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conics, ellipse, eccentricity]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What is the eccentricity relation for a vertical ellipse where $a < b$?

**Hint:** The smaller semi-axis squared equals the larger semi-axis squared times $(1 - e^2)$.

**Solution:**
**Answer:**
1. The eccentricity formula for a vertical ellipse is $a^2 = b^2(1 - e^2)$.
2. Consequently, $e = \sqrt{1 - \frac{a^2}{b^2}}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conics, ellipse, foci]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What are the coordinates of the foci and vertices of a vertical ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a < b$) centred at the origin?

**Hint:** Since the major axis is along the $y$-axis, the non-zero coordinates are in the $y$-position.

**Solution:**
**Answer:**
1. **Foci:** $(0, \pm be)$.
2. **Vertices:** $(0, \pm b)$ (with co-vertices at $(\pm a, 0)$).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [conics, ellipse, directrices]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What are the equations of the directrices and the length of the latus rectum for a standard vertical ellipse ($a < b$)?

**Hint:** Directrices are horizontal lines at distance $b/e$ from the origin; latus rectum length uses $a^2$ in the numerator.

**Solution:**
**Answer:**
1. **Directrices:** $y = \pm \frac{b}{e}$.
2. **Length of Latus Rectum:** $\frac{2a^2}{b} = 2b(1 - e^2)$, with equations $y = \pm be$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conics, ellipse, vertical-ellipse]
- **Source:** standard-and-shifted-ellipse.md

**Front:** Find the eccentricity and foci of the vertical ellipse $\frac{x^2}{16} + \frac{y^2}{25} = 1$.

**Hint:** Here $a^2 = 16 \implies a = 4$ and $b^2 = 25 \implies b = 5$. Apply $a^2 = b^2(1 - e^2)$.

**Solution:**
**Answer:**
1. $16 = 25(1 - e^2) \implies 1 - e^2 = \frac{16}{25} \implies e^2 = \frac{9}{25} \implies e = \frac{3}{5}$.
2. $be = 5 \times \frac{3}{5} = 3$, so the foci are $(0, \pm 3)$.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conics, ellipse, shifted-ellipse]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What is the general equation of an ellipse whose axes are parallel to the coordinate axes and whose centre is shifted to $(h, k)$?

**Hint:** Replace $x$ by $x - h$ and $y$ by $y - k$ in the standard equation.

**Solution:**
**Answer:**
1. The equation is $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$.
2. Shifting translates the curve without altering its eccentricity or axis lengths.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [conics, ellipse, shifted-ellipse]
- **Source:** standard-and-shifted-ellipse.md

**Front:** How do the lengths of the axes and eccentricity change when a standard ellipse is shifted to centre $(h, k)$?

**Hint:** Think about rigid translation versus scaling or rotation.

**Solution:**
**Answer:**
1. **No change.** All intrinsic geometric properties — semi-axes lengths ($a, b$), eccentricity ($e$), and latus rectum length — remain completely unchanged under translation.
2 Only position coordinates (centre, foci, vertices, directrices) shift by $(+h, +k)$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [conics, ellipse, shifted-ellipse]
- **Source:** standard-and-shifted-ellipse.md

**Front:** For a shifted horizontal ellipse $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$ ($a > b$), what are the coordinates of its centre and foci?

**Hint:** Centre is $(h, k)$; foci shift horizontally by $\pm ae$ from the centre.

**Solution:**
**Answer:**
1. **Centre:** $(h, k)$.
2. **Foci:** $(h \pm ae, k)$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [conics, ellipse, shifted-ellipse]
- **Source:** standard-and-shifted-ellipse.md

**Front:** For a shifted vertical ellipse $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$ ($a < b$), what are the equations of its major axis and directrices?

**Hint:** Major axis is vertical ($x = h$); directrices are horizontal ($y = k \pm b/e$).

**Solution:**
**Answer:**
1. **Major Axis:** $x = h$ (length $2b$).
2. **Directrices:** $y = k \pm \frac{b}{e}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conics, ellipse, shifted-ellipse]
- **Source:** standard-and-shifted-ellipse.md

**Front:** Find the centre, eccentricity, and foci of the shifted ellipse $\frac{(x - 2)^2}{25} + \frac{(y - 4)^2}{16} = 1$.

**Hint:** Here $h = 2, k = 4, a = 5, b = 4$ ($a > b$). Compute $e = 3/5$ and $ae = 3$.

**Solution:**
**Answer:**
1. **Centre:** $(2, 4)$.
2. **Eccentricity:** $e = \sqrt{1 - \frac{16}{25}} = \frac{3}{5}$.
3. **Foci:** $(h \pm ae, k) \implies (2 \pm 3, 4)$, which gives $(5, 4)$ and $(-1, 4)$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [conics, ellipse, completing-the-square]
- **Source:** standard-and-shifted-ellipse.md

**Front:** Explain the steps to reduce the general quadratic equation $9x^2 + 4y^2 - 18x + 16y - 11 = 0$ into the shifted standard form of an ellipse.

**Hint:** Group $x$ terms and $y$ terms, complete the square for both, and divide by the constant RHS.

**Solution:**
**Answer:**
1. Group terms: $9(x^2 - 2x) + 4(y^2 + 4y) = 11$.
2. Complete the square: $9(x - 1)^2 - 9 + 4(y + 2)^2 - 16 = 11 \implies 9(x - 1)^2 + 4(y + 2)^2 = 36$.
3. Divide by $36$: $\frac{(x - 1)^2}{4} + \frac{(y + 2)^2}{9} = 1$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [conics, ellipse, shifted-ellipse]
- **Source:** standard-and-shifted-ellipse.md

**Front:** For the ellipse $9(x - 2)^2 + 4(y + 1)^2 = 36$, determine whether it is horizontal or vertical, and find its latus rectum length.

**Hint:** Divide by $36$ to get $\frac{(x - 2)^2}{4} + \frac{(y + 1)^2}{9} = 1$. Here $a^2 = 4, b^2 = 9$.

**Solution:**
**Answer:**
1. Standard form: $\frac{(x - 2)^2}{2^2} + \frac{(y + 1)^2}{3^2} = 1$, so $a = 2, b = 3$ ($a < b$).
2. This is a **shifted vertical ellipse** centred at $(2, -1)$.
3. Length of latus rectum $= \frac{2a^2}{b} = \frac{2(4)}{3} = \frac{8}{3}$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [conics, ellipse, common-mistakes]
- **Source:** standard-and-shifted-ellipse.md

**Front:** When finding the foci of a shifted vertical ellipse $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$ ($a < b$), a student adds $\pm be$ to the $x$-coordinate instead of the $y$-coordinate. What is the error?

**Hint:** Foci always lie along the major axis. For a vertical ellipse, where does the major axis lie?

**Solution:**
**Answer:**
1. **Error:** The student confused horizontal and vertical shifts.
2. For a vertical ellipse, the major axis is parallel to the $y$-axis ($x = h$), so the $be$ offset must be added to the $y$-coordinate: $(h, k \pm be)$, not the $x$-coordinate.

---

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conics, ellipse, terminology]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What is the geometric significance of the parameter $e$ (eccentricity) where $0 < e < 1$ for an ellipse?

**Hint:** How does $e$ relate to a circle ($e = 0$) versus a highly stretched ellipse ($e \to 1$)?

**Solution:**
**Answer:**
1. Eccentricity measures the elongation or "stretchedness" of the ellipse.
2. When $e = 0$, the foci coincide at the centre and the ellipse collapses into a circle; as $e$ approaches $1$, the ellipse becomes increasingly elongated and flattened.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [conics, ellipse, latus-rectum]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What is the difference in the latus rectum length formula between a horizontal ellipse and a vertical ellipse?

**Hint:** Check which semi-axis is squared in the numerator.

**Solution:**
**Answer:**
1. **Horizontal Ellipse ($a > b$):** Latus rectum length is $\frac{2b^2}{a}$ (numerator uses the minor semi-axis $b^2$, denominator uses major semi-axis $a$).
2. **Vertical Ellipse ($a < b$):** Latus rectum length is $\frac{2a^2}{b}$ (numerator uses minor semi-axis $a^2$, denominator uses major semi-axis $b$).

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [conics, ellipse, jee-level]
- **Source:** standard-and-shifted-ellipse.md

**Front:** Find the equations of both possible standard ellipses whose minor axis is equal to the distance between their foci and whose latus rectum is $10$.

**Hint:** Solve both Case 1 ($a > b$: $b = ae, \frac{2b^2}{a} = 10$) and Case 2 ($a < b$: $a = be, \frac{2a^2}{b} = 10$).

**Solution:**
**Answer:**
1. **Case 1 ($a > b$):** $b = ae$ and $\frac{2b^2}{a} = 10 \implies b^2 = 5a, 2b^2 = a^2 \implies a = 10, b^2 = 50$. Equation: $x^2 + 2y^2 = 100$.
2. **Case 2 ($a < b$):** By symmetry, swapping $a$ and $b$ yields the second valid ellipse equation: $2x^2 + y^2 = 100$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [conics, ellipse, shifted-ellipse]
- **Asset:** assets/shifted-ellipse.webp
- **Source:** standard-and-shifted-ellipse.md

**Front:** What does the diagram `assets/shifted-ellipse.webp` illustrate about the foci $F_1$ and $F_2$ relative to the centre $(h, k)$?

**Hint:** Foci are displaced horizontally by distance $ae$ from the centre $(h, k)$.

**Solution:**
**Answer:**
1. It shows a shifted ellipse with centre $(h, k)$ displaced from the origin.
2. It visually highlights that the foci $F_1$ and $F_2$ remain collinear with the major axis at coordinates $(h \pm ae, k)$ for a horizontal orientation.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [conics, ellipse, directrices]
- **Source:** standard-and-shifted-ellipse.md

**Front:** Compare the position of the directrices for a horizontal ellipse versus a vertical ellipse centred at the origin.

**Hint:** Are directrices parallel to the major axis or perpendicular to it?

**Solution:**
**Answer:**
1. **Horizontal Ellipse ($a > b$):** Directrices are vertical lines given by $x = \pm \frac{a}{e}$, perpendicular to the major axis.
2. **Vertical Ellipse ($a < b$):** Directrices are horizontal lines given by $y = \pm \frac{b}{e}$, perpendicular to the major axis.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [conics, ellipse, eccentricity]
- **Source:** standard-and-shifted-ellipse.md

**Front:** If a student calculates $e = \frac{5}{4}$ for an ellipse, why must this answer be rejected immediately?

**Hint:** Recall the fundamental bounds on eccentricity for an ellipse.

**Solution:**
**Answer:**
1. **Incorrect.** By definition, for an ellipse, the eccentricity must satisfy $0 < e < 1$.
2. An eccentricity greater than or equal to $1$ represents a parabola ($e = 1$) or a hyperbola ($e > 1$), indicating an algebraic calculation error.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [conics, ellipse, quiz-anchor]
- **Source:** standard-and-shifted-ellipse.md

**Front:** [Quiz Anchor 2] What are the coordinates of the centre of the shifted ellipse given by $4(x - 2)^2 + 9(y + 3)^2 = 36$?

**Hint:** Divide by $36$ to put in standard shifted form and read off $h$ and $k$.

**Solution:**
**Answer:**
1. Divide by $36$: $\frac{(x - 2)^2}{9} + \frac{(y + 3)^2}{4} = 1$.
2. Comparing with $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$, we find $h = 2$ and $k = -3$.
3. Thus the centre is $(2, -3)$.
