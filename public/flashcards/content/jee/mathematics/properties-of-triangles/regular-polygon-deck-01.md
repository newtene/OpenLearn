---
deckId: "jee-mathematics-properties-of-triangles-regular-polygon-deck-01"
lessonId: "jee-mathematics-properties-of-triangles-regular-polygon"
title: "Regular Polygons Inscribed and Circumscribed - Deck 1"
subject: "Mathematics"
chapter: "Properties of Triangles"
description: "Master formulas, derivations, applications, and traps for inscribed and circumscribed regular polygons in JEE Mathematics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [polygon, inscription, geometry]
- **Source:** lesson-intro

**Front:** What does it mean for a regular polygon of $n$ sides to be **inscribed** in a circle?

**Hint:** Think about where the vertices of the polygon lie relative to the circle's boundary.

**Solution:**
**Answer:** All $n$ vertices of the regular polygon lie exactly on the circumference of the circle. The circle is called the circumcircle of the polygon, and its radius is the circumradius $R$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [polygon, circumscription, geometry]
- **Source:** lesson-intro

**Front:** What does it mean for a regular polygon of $n$ sides to be **circumscribed** about a circle?

**Hint:** Think about the relationship between the circle and the sides of the polygon.

**Solution:**
**Answer:** The circle sits entirely inside the polygon, and every side of the polygon is tangent to the circle at its midpoint. The circle is called the incircle, and its radius $r$ equals the apothem $h$ of the polygon.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [apothem, center, trigonometry]
- **Source:** section-1

**Front:** What is the **apothem** ($h$) of a regular polygon, and how is it constructed from the center?

**Hint:** Consider dropping a perpendicular line from the center of the polygon to one of its sides.

**Solution:**
**Answer:** The apothem is the perpendicular distance from the center of the regular polygon to any of its sides. It bisects both the side and the central angle subtended by that side at the center.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, inscribed, side-length]
- **Source:** section-1

**Front:** State the formula for the side length $a$ of a regular $n$-gon inscribed in a circle of radius $r$.

**Hint:** Use the right-angled triangle formed by the center, the midpoint of a side, and a vertex, with central angle half-angle $\frac{\pi}{n}$.

**Solution:**
**Answer:** $a = 2r\sin\left(\frac{\pi}{n}\right)$, where $r$ is the circumradius of the circle and $n \ge 3$ is the number of sides.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, inscribed, apothem]
- **Source:** section-1

**Front:** What is the formula for the apothem $h$ of a regular $n$-gon inscribed in a circle of radius $r$?

**Hint:** In the central right-angled triangle, express the adjacent side to the angle $\frac{\pi}{n}$ in terms of hypotenuse $r$.

**Solution:**
**Answer:** $h = r\cos\left(\frac{\pi}{n}\right)$, where $r$ is the radius of the circumscribed circle and $n \ge 3$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, inscribed, perimeter]
- **Source:** section-1

**Front:** State the formula for the perimeter $P$ of a regular $n$-gon inscribed in a circle of radius $r$.

**Hint:** Multiply the side length $a = 2r\sin\left(\frac{\pi}{n}\right)$ by the total number of sides $n$.

**Solution:**
**Answer:** $P = na = 2nr\sin\left(\frac{\pi}{n}\right)$, where $r$ is the circle radius and $n \ge 3$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, inscribed, area]
- **Source:** section-1

**Front:** What is the formula for the area $A$ of a regular $n$-gon inscribed in a circle of radius $r$ using the double central angle?

**Hint:** Sum the areas of $n$ congruent isosceles triangles $\triangle OAB$, each having two sides $r$ and included angle $\frac{2\pi}{n}$.

**Solution:**
**Answer:** $A = \frac{1}{2}nr^2\sin\left(\frac{2\pi}{n}\right)$, which can also be rewritten as $nr^2\sin\left(\frac{\pi}{n}\right)\cos\left(\frac{\pi}{n}\right)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, inscribed, side-length]
- **Source:** section-1

**Front:** Outline the 3-step derivation of the side length $a = 2r\sin\left(\frac{\pi}{n}\right)$ for a regular $n$-gon inscribed in a circle of radius $r$.

**Hint:** Slice the polygon into $n$ isosceles triangles, drop an apothem, and apply basic right-triangle trigonometry.

**Solution:**
**Answer:** 
1. The total central angle $2\pi$ is divided into $n$ slices of angle $\frac{2\pi}{n}$.
2. Dropping the apothem bisects the central angle into $\frac{\pi}{n}$ and the side into $\frac{a}{2}$.
3. In the right triangle, $\sin\left(\frac{\pi}{n}\right) = \frac{a/2}{r}$, yielding $a = 2r\sin\left(\frac{\pi}{n}\right)$.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, circumscribed, side-length]
- **Source:** section-2

**Front:** State the formula for the side length $a$ of a regular $n$-gon **circumscribed** about a circle of radius $r$.

**Hint:** In this case, the circle radius $r$ is the perpendicular height (apothem) of the central triangle. Use tangent ratio.

**Solution:**
**Answer:** $a = 2r\tan\left(\frac{\pi}{n}\right)$, where $r$ is the radius of the incircle and $n \ge 3$.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, circumscribed, area]
- **Source:** section-2

**Front:** What is the formula for the area $A$ of a regular $n$-gon circumscribed about a circle of radius $r$?

**Hint:** Each of the $n$ constituent triangles has base $a$ and height $r$, so total area is $\frac{1}{2}P r$.

**Solution:**
**Answer:** $A = nr^2\tan\left(\frac{\pi}{n}\right)$, obtained by substituting $P = 2nr\tan\left(\frac{\pi}{n}\right)$ into $A = \frac{1}{2}Pr$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, circumscribed, area]
- **Source:** section-2

**Front:** Derive the area formula $A = nr^2\tan\left(\frac{\pi}{n}\right)$ for a regular $n$-gon circumscribed about a circle of radius $r$.

**Hint:** Use the triangle area sum $A = n \times \left(\frac{1}{2} \times \text{base} \times \text{height}\right)$ and the side formula $a = 2r\tan\left(\frac{\pi}{n}\right)$.

**Solution:**
**Answer:**
1. The polygon area is the sum of $n$ congruent triangles, each with base $a$ and height $r$: $A = \frac{1}{2}nar$.
2. Substituting $a = 2r\tan\left(\frac{\pi}{n}\right)$ gives $A = \frac{1}{2}n \cdot \left[2r\tan\left(\frac{\pi}{n}\right)\right] \cdot r$.
3. Simplifying yields $A = nr^2\tan\left(\frac{\pi}{n}\right)$.

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, hexagon, numerical]
- **Source:** example-1

**Front:** A regular hexagon ($n = 6$) is inscribed in a circle of radius $r = 10\text{ cm}$. Calculate its exact apothem $h$.

**Hint:** Use $h = r\cos\left(\frac{\pi}{n}\right)$ with $n = 6$ and $\cos\left(\frac{\pi}{6}\right) = \frac{\sqrt{3}}{2}$.

**Solution:**
**Answer:** 
**Answer:** $h = 10\cos\left(\frac{\pi}{6}\right) = 10 \times \frac{\sqrt{3}}{2} = 5\sqrt{3}\text{ cm}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, trigonometry, sides]
- **Source:** example-2

**Front:** A regular polygon inscribed in a circle has side $a = 8\text{ cm}$ and apothem $h = 4\sqrt{3}\text{ cm}$. Find its number of sides $n$.

**Hint:** Use the relation $a = 2h\tan\left(\frac{\pi}{n}\right)$ to solve for $\tan\left(\frac{\pi}{n}\right)$.

**Solution:**
**Answer:**
**Answer:** $8 = 2(4\sqrt{3})\tan\left(\frac{\pi}{n}\right) \implies \tan\left(\frac{\pi}{n}\right) = \frac{1}{\sqrt{3}}$. Since $\frac{\pi}{n} = \frac{\pi}{6}$, we get $n = 6$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, ratio, perimeters]
- **Source:** example-6

**Front:** For the same circle of radius $r$, let $P_{\text{in}}$ be the perimeter of an inscribed regular $n$-gon and $P_{\text{out}}$ be the perimeter of a circumscribed regular $n$-gon. What is the ratio $\frac{P_{\text{in}}}{P_{\text{out}}}$?

**Hint:** Divide $P_{\text{in}} = 2nr\sin\left(\frac{\pi}{n}\right)$ by $P_{\text{out}} = 2nr\tan\left(\frac{\pi}{n}\right)$ and simplify using $\tan\theta = \frac{\sin\theta}{\cos\theta}$.

**Solution:**
**Answer:**
**Answer:** $\frac{P_{\text{in}}}{P_{\text{out}}} = \frac{2nr\sin(\pi/n)}{2nr\tan(\pi/n)} = \cos\left(\frac{\pi}{n}\right)$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [comparison, ratio, areas]
- **Source:** example-6

**Front:** For a circle of radius $r$, what is the ratio $\frac{A_{\text{in}}}{A_{\text{out}}}$ of the area of an inscribed regular $n$-gon to that of a circumscribed regular $n$-gon?

**Hint:** Express $A_{\text{in}} = nr^2\sin\left(\frac{\pi}{n}\right)\cos\left(\frac{\pi}{n}\right)$ and $A_{\text{out}} = nr^2\tan\left(\frac{\pi}{n}\right)$, then divide.

**Solution:**
**Answer:**
**Answer:** $\frac{A_{\text{in}}}{A_{\text{out}}} = \frac{nr^2\sin(\pi/n)\cos(\pi/n)}{nr^2\sin(\pi/n)/\cos(\pi/n)} = \cos^2\left(\frac{\pi}{n}\right)$.

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, radius-relation, geometry]
- **Source:** section-3

**Front:** If a regular $n$-gon has circumradius $R$ and inradius $r$, prove that $r = R\cos\left(\frac{\pi}{n}\right)$.

**Hint:** Equate the two expressions for the side length $a$: one from the circumcircle ($R$) and one from the incircle ($r$).

**Solution:**
**Answer:**
1. From the circumcircle, $a = 2R\sin\left(\frac{\pi}{n}\right)$.
2. From the incircle, $a = 2r\tan\left(\frac{\pi}{n}\right) = 2r\frac{\sin(\pi/n)}{\cos(\pi/n)}$.
3. Equating both and cancelling $2\sin\left(\frac{\pi}{n}\right)$ yields $R = \frac{r}{\cos(\pi/n)}$, so $r = R\cos\left(\frac{\pi}{n}\right)$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, common-mistake, formulas]
- **Source:** traps

**Front:** **JEE Trap:** A student writes the side length of an inscribed regular $n$-gon in a circle of radius $r$ as $a = 2r\sin\left(\frac{2\pi}{n}\right)$. Identify the error and state the correct formula.

**Hint:** Check whether the full central angle $\frac{2\pi}{n}$ or its half-angle $\frac{\pi}{n}$ is used in the right triangle with the apothem.

**Solution:**
**Answer:**
**Answer:** The error is using the full central angle $\frac{2\pi}{n}$ instead of the half-angle $\frac{\pi}{n}$. The correct formula is $a = 2r\sin\left(\frac{\pi}{n}\right)$ because the apothem bisects the central angle.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, common-mistake, radius]
- **Source:** traps

**Front:** **JEE Trap:** Why is it incorrect to use $a = 2r\sin\left(\frac{\pi}{n}\right)$ when $r$ is given as the **inradius** (radius of the inscribed circle) of a polygon?

**Hint:** Distinguish between a circle passing through vertices ($R$) versus a circle tangent to sides ($r$).

**Solution:**
**Answer:**
**Answer:** When $r$ is the inradius (radius of the incircle), the circle is circumscribed *about* the circle, meaning $r$ is the apothem, not the circumradius. The correct formula for side length in that case is $a = 2r\tan\left(\frac{\pi}{n}\right)$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, visualization, apothem]
- **Source:** section-1

**Front:** In a diagram of a regular polygon inscribed in a circle, what does the right triangle formed by the center $O$, midpoint $M$ of side $AB$, and vertex $A$ represent?

**Hint:** Think about how the central angle and the side length are divided symmetrically.

**Solution:**
**Answer:**
**Answer:** It represents a right-angled triangle $\triangle OMA$ where $OM = h$ is the apothem, $OA = r$ is the circumradius, $AM = \frac{a}{2}$ is half the side length, and $\angle AOM = \frac{\pi}{n}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, exam-practice, evaluation]
- **Source:** quiz-bank

**Front:** **Practice MCQ:** For a regular polygon of $n$ sides, the area of its circumcircle is twice the area of its incircle. What is the value of $n$?

**Hint:** Use $\pi R^2 = 2(\pi r^2)$ and substitute $r = R\cos\left(\frac{\pi}{n}\right)$.

**Solution:**
**Answer:**
**Answer:** $\frac{r^2}{R^2} = \frac{1}{2} \implies \cos^2\left(\frac{\pi}{n}\right) = \frac{1}{2} \implies \cos\left(\frac{\pi}{n}\right) = \frac{1}{\sqrt{2}} \implies \frac{\pi}{n} = \frac{\pi}{4} \implies n = 4$.
