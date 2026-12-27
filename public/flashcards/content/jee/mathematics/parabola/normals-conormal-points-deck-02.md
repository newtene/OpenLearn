---
deckId: "jee-mathematics-parabola-normals-conormal-points-deck-02"
lessonId: "jee-mathematics-parabola-normals-conormal-points"
title: "Normal Chords and Intersection Properties"
subject: "Mathematics"
chapter: "Parabola"
description: "Normal chord parameter relation t_2 = -t_1 - 2/t_1, two normals intersecting on the curve, vertex angle properties, and fixed point theorems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, normal-chord, definition]
- **Source:** normals-conormal-points.md

**Front:**
What is a **normal chord** of a parabola?

**Hint:**
Think about what happens when a normal drawn at a point $P$ on the parabola is extended. Where does it meet the curve again?

**Solution:**
**Answer:** A normal chord is a chord joining two points on a parabola such that the line containing the chord is the normal to the parabola at one of its endpoints.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, normal-chord, parameter-relation]
- **Source:** normals-conormal-points.md

**Front:**
If the normal at $P(t_1)$ on $y^2 = 4ax$ meets the parabola again at $Q(t_2)$, what is the exact relation between parameters $t_1$ and $t_2$?

**Hint:**
Substitute $Q$'s parametric coordinates into the normal equation at $t_1$ and factor out $(t_2 - t_1)$.

**Solution:**
**Answer:** The normal chord parameter relation is:
$$t_2 = -t_1 - \frac{2}{t_1}$$

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [parabola, normal-chord, derivation]
- **Source:** normals-conormal-points.md

**Front:**
Derive the normal chord parameter relation $t_2 = -t_1 - \frac{2}{t_1}$ for the parabola $y^2 = 4ax$.

**Hint:**
Write the normal at $t_1$ ($y + tx_1 = 2at_1 + at_1^3$), substitute $Q(at_2^2, 2at_2)$, and divide by $(t_2 - t_1)$.

**Solution:**
**Answer:**
1. Normal at $P(t_1)$ is $y + t_1 x = 2at_1 + at_1^3$.
2. Substitute $Q(at_2^2, 2at_2)$: $2at_2 + t_1(at_2^2) = 2at_1 + at_1^3$.
3. Rearrange: $2a(t_2 - t_1) + at_1(t_2^2 - t_1^2) = 0$.
4. Factor out $(t_2 - t_1)$: $(t_2 - t_1)\left[2 + t_1(t_1 + t_2)\right] = 0$. Since $t_2 \neq t_1$, $2 + t_1^2 + t_1 t_2 = 0 \implies t_2 = -t_1 - \frac{2}{t_1}$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [parabola, normal-chord, numerical]
- **Source:** normals-conormal-points.md

**Front:**
If the normal to $y^2 = 4ax$ at $(4a, -4a)$ meets the parabola again at $Q(at^2, 2at)$, find the parameter $t$ of point $Q$.

**Hint:**
Find the parameter $t_1$ of $(4a, -4a)$ using $y = 2at_1$, then apply the normal chord formula.

**Solution:**
**Answer:**
1. For $(4a, -4a)$, $2at_1 = -4a \implies t_1 = -2$.
2. Using $t_2 = -t_1 - \frac{2}{t_1}$:
$$t_2 = -(-2) - \frac{2}{-2} = 2 + 1 = 3$$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, normal-chord, coordinate-product]
- **Source:** normals-conormal-points.md

**Front:**
If the normals at $P(t_1)$ and $Q(t_2)$ intersect again on the parabola, what is the product of their parameters $t_1 t_2$, and what are the products of their ordinates and abscissae?

**Hint:**
Equate the two expressions for the third intersection point parameter $t_3$.

**Solution:**
**Answer:** 
- Parameter product: $t_1 t_2 = 2$.
- Product of ordinates: $(2at_1)(2at_2) = 8a^2$.
- Product of abscissae: $(at_1^2)(at_2^2) = 4a^2$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, normal-chord, fixed-point]
- **Source:** normals-conormal-points.md

**Front:**
If two normals drawn at $P(t_1)$ and $Q(t_2)$ intersect again on the parabola, through which fixed point does the chord $PQ$ always pass?

**Hint:**
Substitute $t_1 t_2 = 2$ into the general chord equation $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$.

**Solution:**
**Answer:**
1. General chord equation: $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$.
2. Substitute $t_1 t_2 = 2$: $2x - y(t_1 + t_2) + 4a = 0 \implies (2x + 4a) - y(t_1 + t_2) = 0$.
3. This passes through the fixed point **$(-2a, 0)$**.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [parabola, normal-chord, vertex-angle]
- **Source:** normals-conormal-points.md

**Front:**
If a normal chord $PQ$ of $y^2 = 4ax$ subtends a right angle at the vertex $O(0, 0)$, what is the condition on $t_1$, and through which fixed point does $PQ$ pass?

**Hint:**
Combine the vertex right-angle condition $t_1 t_2 = -4$ with the normal chord condition $t_1 t_2 = -t_1^2 - 2$.

**Solution:**
**Answer:**
1. Chord $PQ$ subtending $90^\circ$ at vertex gives $t_1 t_2 = -4$.
2. Normal chord condition gives $t_1 t_2 = -t_1^2 - 2$.
3. $-t_1^2 - 2 = -4 \implies t_1^2 = 2 \implies t_1 = \pm\sqrt{2}$.
4. Substituting $t_1 t_2 = -4$ into chord equation $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$ gives $2(x - 4a) - (t_1 + t_2)y = 0$, which passes through **$(4a, 0)$**.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, normal-chord, numerical-coordinates]
- **Source:** normals-conormal-points.md

**Front:**
Find the coordinates of the point where the normal to $y^2 = 8x$ at the point $\left(\frac{1}{2}, 2\right)$ intersects the parabola again.

**Hint:**
Find $a = 2$, determine $t_1 = \frac{1}{2}$, compute $t_2 = -t_1 - \frac{2}{t_1}$, and evaluate $(at_2^2, 2at_2)$.

**Solution:**
**Answer:**
1. $4a = 8 \implies a = 2$. At $\left(\frac{1}{2}, 2\right)$, $2at_1 = 2 \implies t_1 = \frac{1}{2}$.
2. $t_2 = -\frac{1}{2} - \frac{2}{1/2} = -\frac{1}{2} - 4 = -\frac{9}{2}$.
3. Coordinates of $Q$: $\left(2\left(-\frac{9}{2}\right)^2, 2(2)\left(-\frac{9}{2}\right)\right) = \left(\frac{81}{2}, -18\right)$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, normal-chord, general-chord]
- **Source:** normals-conormal-points.md

**Front:**
What is the equation of the chord joining two parametric points $P(t_1)$ and $Q(t_2)$ on $y^2 = 4ax$?

**Hint:**
Use the two-point form or the standard parametric chord formula for parabolas.

**Solution:**
**Answer:** The equation of the chord joining $t_1$ and $t_2$ is:
$$2x - y(t_1 + t_2) + 2at_1 t_2 = 0$$

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [parabola, fixed-points, comparison]
- **Source:** normals-conormal-points.md

**Front:**
Compare the fixed points for chords under three different conditions: (1) normals intersecting on the curve ($t_1 t_2 = 2$), (2) perpendicular normals ($t_1 t_2 = -1$), and (3) chord subtending $90^\circ$ at vertex ($t_1 t_2 = -4$).

**Hint:**
Substitute each product $t_1 t_2$ into the general chord equation $2x - y(t_1 + t_2) + 2at_1 t_2 = 0$.

**Solution:**
**Answer:**
1. Normals meeting on curve ($t_1 t_2 = 2$): Passes through **$(-2a, 0)$**.
2. Perpendicular normals ($t_1 t_2 = -1$): Passes through **$(a, 0)$** (the focus).
3. Chord subtending $90^\circ$ at vertex ($t_1 t_2 = -4$): Passes through **$(4a, 0)$**.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [parabola, normal-chord, domain-trap]
- **Source:** normals-conormal-points.md

**Front:**
Can the normal at the vertex ($t = 0$) intersect the parabola $y^2 = 4ax$ at a second point? Why or why not?

**Hint:**
Check what happens to the normal equation or the parameter relation $t_2 = -t_1 - \frac{2}{t_1}$ when $t_1 \to 0$.

**Solution:**
**Answer:** No. At the vertex ($t = 0$), the normal is the $x$-axis ($y = 0$), which is a straight line along the axis of symmetry and never curves back to intersect the parabola a second time. Mathematically, division by $t_1$ in $\frac{2}{t_1}$ is undefined at $t_1 = 0$.

---

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [parabola, normal-chord, geometry]
- **Source:** normals-conormal-points.md

**Front:**
In a standard parabola $y^2 = 4ax$, if a normal at $P(t_1)$ meets the curve at $Q(t_2)$, how does the ordinate of $Q$ relate to the ordinate of $P$?

**Hint:**
Look at the ratio of parameters $t_2 = -t_1 - \frac{2}{t_1}$ and the ordinates $2at_1, 2at_2$.

**Solution:**
**Answer:** The ordinates are $y_1 = 2at_1$ and $y_2 = 2at_2$. Their product is $y_1 y_2 = 4a^2(t_1 t_2)$. For normals meeting on the parabola ($t_1 t_2 = 2$), the product of ordinates is $8a^2$, meaning $y_1$ and $y_2$ always have opposite signs (one is above and one is below the axis).

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, normal-chord, parameter-sum]
- **Source:** normals-conormal-points.md

**Front:**
If the normals at $t_1$ and $t_2$ intersect on the parabola, what is the parameter $t_3$ of the third intersection point (or the sum of parameters)?

**Hint:**
Recall that $t_1 t_2 = 2$ and $t_3 = -(t_1 + t_2)$.

**Solution:**
**Answer:** The third parameter is $t_3 = -(t_1 + t_2)$.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [parabola, normal-chord, intersection-proof]
- **Source:** normals-conormal-points.md

**Front:**
Prove that if the normals at $P(t_1)$ and $Q(t_2)$ meet on the parabola at $R(t_3)$, then $t_1 t_2 = 2$.

**Hint:**
Write the normal chord condition $t_3 = -t_1 - \frac{2}{t_1}$ and $t_3 = -t_2 - \frac{2}{t_2}$, equate them, and simplify for $t_1 \neq t_2$.

**Solution:**
**Answer:**
1. Both normals meet at $t_3$, so $t_3 = -t_1 - \frac{2}{t_1} = -t_2 - \frac{2}{t_2}$.
2. Rearrange: $t_1 - t_2 = \frac{2}{t_2} - \frac{2}{t_1} = \frac{2(t_1 - t_2)}{t_1 t_2}$.
3. Since $t_1 \neq t_2$, divide by $(t_1 - t_2)$ to get $1 = \frac{2}{t_1 t_2} \implies t_1 t_2 = 2$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [parabola, normal-chord, sign-trap]
- **Source:** normals-conormal-points.md

**Front:**
What is the most common error when applying the normal chord condition $t_2 = -t_1 - \frac{2}{t_1}$?

**Hint:**
Check the signs of the $-t_1$ and $-\frac{2}{t_1}$ terms.

**Solution:**
**Answer:** Dropping the negative sign on either $t_1$ or the fraction $\frac{2}{t_1}$. Both terms are negative: $t_2 = -t_1 - \frac{2}{t_1}$.

---

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, normal-chord, length]
- **Source:** normals-conormal-points.md

**Front:**
What is a **normal chord of minimal length** (or the shortest normal chord) on the parabola $y^2 = 4ax$, and at what point is it drawn?

**Hint:**
Think about the normal drawn at the extremities of the latus rectum ($t = \pm 1$).

**Solution:**
**Answer:** The shortest normal chord of $y^2 = 4ax$ is drawn at the extremities of the latus rectum ($t = \pm 1$), and its length is $6\sqrt{3}a$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, normal-chord, latus-rectum]
- **Source:** normals-conormal-points.md

**Front:**
For the normal drawn at the upper extremity of the latus rectum ($t = 1$) of $y^2 = 4ax$, where does it meet the parabola again?

**Hint:**
Apply $t_2 = -t_1 - \frac{2}{t_1}$ with $t_1 = 1$.

**Solution:**
**Answer:** 
1. With $t_1 = 1$: $t_2 = -1 - \frac{2}{1} = -3$.
2. The normal meets the parabola again at $(a(-3)^2, 2a(-3)) = (9, -6a)$.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, normal-chord, chord-length-formula]
- **Source:** normals-conormal-points.md

**Front:**
What is the general formula for the length of a chord joining $P(t_1)$ and $Q(t_2)$ on $y^2 = 4ax$?

**Hint:**
Use distance formula between $(at_1^2, 2at_1)$ and $(at_2^2, 2at_2)$ and factor out $(t_1 - t_2)$.

**Solution:**
**Answer:** 
$$\text{Length} = a(t_1 - t_2)\sqrt{(t_1 + t_2)^2 + 4}$$

---

## Card 19
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [parabola, focal-chord, normal-chord]
- **Source:** normals-conormal-points.md

**Front:**
Is every focal chord of a parabola also a normal chord? Is every normal chord a focal chord?

**Hint:**
Check the condition for a chord to be focal ($t_1 t_2 = -1$) versus a normal chord ($t_2 = -t_1 - \frac{2}{t_1}$).

**Solution:**
**Answer:** No to both. A focal chord requires $t_1 t_2 = -1$, whereas a normal chord requires $t_2 = -t_1 - \frac{2}{t_1}$. They are distinct classes of chords (though a specific normal chord can occasionally pass through the focus if $t_1^2 = 2$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [parabola, normal-chord, self-test]
- **Source:** normals-conormal-points.quiz.json

**Front:**
If the normal at $(4a, -4a)$ to $y^2 = 4ax$ meets the parabola again at $(at^2, 2at)$, what is the value of $t$? (A) $1$, (B) $2$, (C) $3$, (D) $-3$.

**Hint:**
Find $t' = -2$ from $y$-coordinate $2at' = -4a$, then use $t = -t' - \frac{2}{t'}$.

**Solution:**
**Answer:** **(C)** $3$. (Solution: $t' = -2 \implies t = -(-2) - \frac{2}{-2} = 2 + 1 = 3$.)
