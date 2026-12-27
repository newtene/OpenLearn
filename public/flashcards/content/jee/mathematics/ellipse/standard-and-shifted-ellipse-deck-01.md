---
deckId: "jee-mathematics-ellipse-standard-and-shifted-ellipse-deck-01"
lessonId: "jee-mathematics-ellipse-standard-and-shifted-ellipse"
title: "Standard Equation, Horizontal Ellipse, and Vertices"
subject: "Mathematics"
chapter: "Ellipse"
description: "Covers the fundamental focus-directrix definition, standard horizontal ellipse equation derivation, semi-axes, vertices, and latus rectum."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conics, ellipse, definition]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What is the geometric definition of an ellipse in terms of focus and directrix?

**Hint:** Think about the distance ratio $SP = e \cdot PM$ where $e$ is the eccentricity.

**Solution:**
**Answer:** An ellipse is the locus of a point $P(x, y)$ whose distance from a fixed point (focus $S$) bears a constant ratio $e$ (eccentricity) to its perpendicular distance from a fixed line (directrix), where $0 < e < 1$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conics, ellipse, standard-equation]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What is the standard equation of a horizontal ellipse centred at the origin with semi-major axis $a$ and semi-minor axis $b$ ($a > b$)?

**Hint:** Sum of squared ratios of coordinates to their respective semi-axis lengths equals 1.

**Solution:**
**Answer:** The standard horizontal equation is $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ where $a > b > 0$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [conics, ellipse, derivation]
- **Source:** standard-and-shifted-ellipse.md

**Front:** In the derivation of the standard ellipse from $SP^2 = e^2 PM^2$, how is the constant $b^2$ defined in terms of $a$ and $e$?

**Hint:** Substitute $x = ae$ and $x = a/e$ and simplify the $1 - e^2$ factor.

**Solution:**
**Answer:**
1. Expanding $x^2(1 - e^2) + y^2 = a^2(1 - e^2)$ and dividing by $a^2(1 - e^2)$ yields $\frac{x^2}{a^2} + \frac{y^2}{a^2(1 - e^2)} = 1$.
2. We define $b^2 = a^2(1 - e^2)$, which gives the relation $a^2 - b^2 = a^2e^2$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [conics, ellipse, eccentricity]
- **Source:** standard-and-shifted-ellipse.md

**Front:** Find the eccentricity $e$ of the ellipse $9x^2 + 25y^2 = 225$.

**Hint:** Convert to standard form $\frac{x^2}{25} + \frac{y^2}{9} = 1$ and use $b^2 = a^2(1 - e^2)$.

**Solution:**
**Answer:**
1. Standard form: $\frac{x^2}{25} + \frac{y^2}{9} = 1$, giving $a = 5, b = 3$.
2. Using $b^2 = a^2(1 - e^2)$, $9 = 25(1 - e^2) \implies 1 - e^2 = \frac{9}{25}$.
3. Thus $e^2 = \frac{16}{25} \implies e = \frac{4}{5}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conics, ellipse, latus-rectum]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What is the length of the latus rectum for the standard horizontal ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$)?

**Hint:** Substitute $x = ae$ into the ellipse equation to find the $y$-coordinates of the latus rectum endpoints.

**Solution:**
**Answer:**
1. Substitute $x = ae$ into $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \implies \frac{y^2}{b^2} = 1 - e^2 = \frac{b^2}{a^2}$.
2. Thus $y = \pm \frac{b^2}{a}$, making the total length of the latus rectum $LL' = \frac{2b^2}{a} = 2a(1 - e^2)$.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [conics, ellipse, axes]
- **Source:** standard-and-shifted-ellipse.md

**Front:** Compare the major and minor axes of the horizontal ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$): what are their lengths and equations?

**Hint:** Identify which coordinate axis contains the foci and vertices.

**Solution:**
**Answer:**
1. **Major Axis:** Lies along the $x$-axis ($y = 0$), of length $2a$, with vertices at $(\pm a, 0)$.
2. **Minor Axis:** Lies along the $y$-axis ($x = 0$), of length $2b$, with endpoints at $(0, \pm b)$.

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [conics, ellipse, misconceptions]
- **Source:** standard-and-shifted-ellipse.md

**Front:** A student claims that for any ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, the eccentricity formula is always $b^2 = a^2(1 - e^2)$ regardless of whether $a > b$ or $a < b$. Is this correct?

**Hint:** Check what happens when $a < b$ (vertical ellipse) — which semi-axis is larger?

**Solution:**
**Answer:**
1. **Incorrect.** When $a < b$, $b$ is the semi-major axis and $a$ is the semi-minor axis.
2. The correct eccentricity relation for a vertical ellipse is $a^2 = b^2(1 - e^2)$, always placing the smaller semi-square equal to the larger semi-square times $(1 - e^2)$.

---

## Card 8
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [conics, ellipse, geometry]
- **Asset:** assets/ellipse-directrix.webp
- **Source:** standard-and-shifted-ellipse.md

**Front:** What geometric elements does the diagram in `assets/ellipse-directrix.webp` highlight regarding the definition of an ellipse?

**Hint:** Look at the focus $S$, point $P(x, y)$, and the perpendicular line $PM$ to the directrix.

**Solution:**
**Answer:**
1. It illustrates the focus $S$, a moving point $P$ on the ellipse, and the directrix line.
2. It visually demonstrates the constant eccentricity ratio $SP = e \cdot PM$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conics, ellipse, latus-rectum]
- **Source:** standard-and-shifted-ellipse.md

**Front:** Find the eccentricity of a standard ellipse if the length of its latus rectum equals half its major axis ($2a$).

**Hint:** Set $\frac{2b^2}{a} = a$, simplify to $2b^2 = a^2$, and substitute $b^2 = a^2(1 - e^2)$.

**Solution:**
**Answer:**
1. Condition: $\frac{2b^2}{a} = a \implies 2b^2 = a^2$.
2. Substitute $b^2 = a^2(1 - e^2)$: $2a^2(1 - e^2) = a^2 \implies 1 - e^2 = \frac{1}{2}$.
3. Thus $e^2 = \frac{1}{2} \implies e = \frac{1}{\sqrt{2}}$.

---

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conics, ellipse, terminology]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What are the coordinates of the two foci and the equations of the two directrices for the standard horizontal ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$)?

**Hint:** Foci lie on the major axis at distance $ae$ from the origin; directrices are at distance $a/e$.

**Solution:**
**Answer:**
1. **Foci:** $(\pm ae, 0)$.
2. **Directrices:** $x = \pm \frac{a}{e}$.

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conics, ellipse, eccentricity]
- **Source:** standard-and-shifted-ellipse.md

**Front:** State the exact formula relating eccentricity $e$ to the semi-major axis $a$ and semi-minor axis $b$ for a horizontal ellipse.

**Hint:** Derived from $b^2 = a^2(1 - e^2)$. Solve for $e$.

**Solution:**
**Answer:**
1. $b^2 = a^2(1 - e^2) \implies 1 - e^2 = \frac{b^2}{a^2}$.
2. $e = \sqrt{1 - \frac{b^2}{a^2}} = \frac{\sqrt{a^2 - b^2}}{a}$.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [conics, ellipse, foci]
- **Source:** standard-and-shifted-ellipse.md

**Front:** Prove that the distance between the two foci of a standard horizontal ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) is $2\sqrt{a^2 - b^2}$.

**Hint:** The foci are located at $(\pm ae, 0)$ and $a^2e^2 = a^2 - b^2$.

**Solution:**
**Answer:**
1. The foci are at $S(ae, 0)$ and $S'(-ae, 0)$.
2. The distance between them is $ae - (-ae) = 2ae$.
3. Since $a^2e^2 = a^2 - b^2$, the distance is $2\sqrt{a^2 - b^2}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conics, ellipse, parameters]
- **Source:** standard-and-shifted-ellipse.md

**Front:** For the ellipse $9x^2 + 25y^2 = 225$, what are the coordinates of its foci and the equations of its directrices?

**Hint:** We found $a = 5, b = 3, e = 4/5$. Compute $ae$ and $a/e$.

**Solution:**
**Answer:**
1. $ae = 5 \times \frac{4}{5} = 4$, so the foci are $(\pm 4, 0)$.
2. $\frac{a}{e} = \frac{5}{4/5} = \frac{25}{4}$, so the directrices are $x = \pm \frac{25}{4}$.

---

## Card 14
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [conics, ellipse, geometry]
- **Asset:** assets/ellipse-axes.webp
- **Source:** standard-and-shifted-ellipse.md

**Front:** What geometric lengths are explicitly marked by the semi-axes $a$ and $b$ in the diagram `assets/ellipse-axes.webp`?

**Hint:** Semi-major axis $a$ is along the $x$-axis; semi-minor axis $b$ is along the $y$-axis.

**Solution:**
**Answer:**
1. $a$ represents the semi-major axis from the centre to the vertex $(\pm a, 0)$ along the horizontal principal axis.
2. $b$ represents the semi-minor axis from the centre to the co-vertex $(0, \pm b)$ along the vertical principal axis.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [conics, ellipse, latus-rectum]
- **Source:** standard-and-shifted-ellipse.md

**Front:** How do the equations of the latus rectum lines differ between a horizontal ellipse ($a > b$) and a vertical ellipse ($a < b$)?

**Hint:** Latus rectum is perpendicular to the major axis.

**Solution:**
**Answer:**
1. **Horizontal Ellipse ($a > b$):** Major axis is horizontal ($x$-axis), so latus rectum lines are vertical: $x = \pm ae$.
2. **Vertical Ellipse ($a < b$):** Major axis is vertical ($y$-axis), so latus rectum lines are horizontal: $y = \pm be$.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [conics, ellipse, standard-form]
- **Source:** standard-and-shifted-ellipse.md

**Front:** Given the equation $25x^2 + 9y^2 = 225$, a student immediately concludes $a = 5$ and $b = 3$ and states the major axis is along the $x$-axis. Is this correct?

**Hint:** Divide by $225$ first to find $\frac{x^2}{9} + \frac{y^2}{25} = 1$. Which denominator is larger?

**Solution:**
**Answer:**
1. **Incorrect.** Dividing by $225$ gives $\frac{x^2}{9} + \frac{y^2}{25} = 1$.
2. Here $a^2 = 9 \implies a = 3$ and $b^2 = 25 \implies b = 5$. Since $a < b$, this is a vertical ellipse with major axis along the $y$-axis (length $10$), not the $x$-axis.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conics, ellipse, terminology]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What is a **focal chord** and how is a **latus rectum** distinguished from any general focal chord in an ellipse?

**Hint:** Both pass through a focus; what additional perpendicularity condition applies to the latus rectum?

**Solution:**
**Answer:**
1. **Focal Chord:** Any chord of an ellipse passing through a focus ($S$ or $S'$).
2. **Latus Rectum:** A specific focal chord that is strictly **perpendicular** to the major axis.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [conics, ellipse, eccentricity]
- **Source:** standard-and-shifted-ellipse.md

**Front:** If the length of the latus rectum of a standard horizontal ellipse equals its semi-minor axis ($b$), find its eccentricity $e$.

**Hint:** Set $\frac{2b^2}{a} = b \implies 2b = a \implies 4b^2 = a^2$. Substitute $b^2 = a^2(1 - e^2)$.

**Solution:**
**Answer:**
1. Given $\frac{2b^2}{a} = b \implies 2b = a \implies 4b^2 = a^2$.
2. Substitute $b^2 = a^2(1 - e^2)$: $4a^2(1 - e^2) = a^2 \implies 4(1 - e^2) = 1$.
3. $1 - e^2 = \frac{1}{4} \implies e^2 = \frac{3}{4} \implies e = \frac{\sqrt{3}}{2}$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conics, ellipse, geometry]
- **Source:** standard-and-shifted-ellipse.md

**Front:** What is the product of the distances from the foci to any point $P(x, y)$ on a circle versus an ellipse? (Focus on ellipse property: sum of focal distances is constant). State the constant sum for $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.

**Hint:** By definition, $SP + S'P = 2a$.

**Solution:**
**Answer:**
1. For any point $P$ on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$), the sum of the distances from $P$ to the two foci $S$ and $S'$ is constant and equals the major axis length: $SP + S'P = 2a$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [conics, ellipse, quiz-anchor]
- **Source:** standard-and-shifted-ellipse.md

**Front:** [Quiz Anchor 1] If an ellipse has eccentricity $e = \frac{3}{5}$ and semi-major axis $a = 5$ (horizontal orientation), what is the exact length of its semi-minor axis $b$?

**Hint:** Use $b^2 = a^2(1 - e^2)$.

**Solution:**
**Answer:**
1. Given $a = 5$ and $e = \frac{3}{5}$.
2. $b^2 = a^2(1 - e^2) = 5^2 \left(1 - \frac{9}{25}\right) = 25 \left(\frac{16}{25}\right) = 16$.
3. Thus $b = 4$.
