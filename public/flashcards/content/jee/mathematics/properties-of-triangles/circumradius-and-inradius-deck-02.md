---
deckId: "jee-mathematics-properties-of-triangles-circumradius-and-inradius-deck-02"
lessonId: "jee-mathematics-properties-of-triangles-circumradius-and-inradius"
title: "Circumradius and Inradius Part 2: Advanced Identities, Trig Sums, and JEE-Level Problems"
subject: "Mathematics"
chapter: "Properties of Triangles"
description: "Covers advanced identities involving R and r, cosine angle sum theorem (cos A + cos B + cos C = 1 + r/R), inequality proofs, and rigorous JEE-level applications."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [inradius, side-expression, half-angle]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** State the expression for inradius $r$ in terms of side $a$ and half-angle trigonometric functions $\sin\frac{B}{2}, \sin\frac{C}{2}$, and $\cos\frac{A}{2}$.
**Hint:** Express side $a$ as the sum of segments $BD$ and $DC$ from the incentre $I$ to side $BC$.
**Solution:**
**Answer:** 
$$r = \frac{a\sin\frac{B}{2}\sin\frac{C}{2}}{\cos\frac{A}{2}} = \frac{b\sin\frac{C}{2}\sin\frac{A}{2}}{\cos\frac{B}{2}} = \frac{c\sin\frac{A}{2}\sin\frac{B}{2}}{\cos\frac{C}{2}}$$

## Card 2
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [cosine-sum, circumradius, inradius, identity]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** State the fundamental trigonometric identity connecting $\cos A + \cos B + \cos C$ to the circumradius $R$ and inradius $r$.
**Hint:** Relate the cosine sum of triangle angles to $1 + \frac{r}{R}$.
**Solution:**
**Answer:** 
$$\cos A + \cos B + \cos C = 1 + \frac{r}{R}$$

## Card 3
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [area, semi-perimeter, inequality]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** State the upper bound inequality for triangle area $\Delta$ in terms of semi-perimeter $s$ derived via $\text{AM} \ge \text{GM}$.
**Hint:** Apply $\text{AM} \ge \text{GM}$ to the three terms $s-a$, $s-b$, and $s-c$ inside Heron's formula.
**Solution:**
**Answer:** 
$$\Delta \le \frac{s^2}{3\sqrt{3}} \quad \text{(with equality holding for an equilateral triangle)}$$

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [exradius, inradius, circumradius, relations]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Write the product relation connecting inradius $r$, circumradius $R$, and angle sum identities involving half-angles.
**Hint:** Recall $r = 4R\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$ and its role in triangle identities.
**Solution:**
**Answer:** 
$$\frac{r}{R} = 4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$$

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [sum-of-inradii, exradii, identities]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** What is the sum of the three exradii $r_1 + r_2 + r_3$ of a triangle in terms of its circumradius $R$ and inradius $r$?
**Hint:** Use the identities $r_1 = 4R\sin\frac{A}{2}\cos\frac{B}{2}\cos\frac{C}{2}$ and sum them up.
**Solution:**
**Answer:** 
$$r_1 + r_2 + r_3 = 4R + r$$

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [cosine-sum, identity, derivation]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Outline the key steps in proving $\cos A + \cos B + \cos C = 1 + \frac{r}{R}$ using sum-to-product and half-angle identities.
**Hint:** Group $\cos A + \cos B$ using $2\cos\left(\frac{A+B}{2}\right)\cos\left(\frac{A-B}{2}\right)$ and substitute $\sin\frac{C}{2}$.
**Solution:**
**Answer:** 
1. $\cos A + \cos B = 2\sin\frac{C}{2}\cos\left(\frac{A-B}{2}\right)$.
2. Add $\cos C = 1 - 2\sin^2\frac{C}{2}$ and factor $2\sin\frac{C}{2}$.
3. Simplify difference of cosines to get $1 + 4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2} = 1 + \frac{r}{R}$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [inradius, side-expression, derivation]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Outline how $r = \frac{a\sin\frac{B}{2}\sin\frac{C}{2}}{\cos\frac{A}{2}}$ is derived from the segments $BD$ and $DC$ meeting at incentre $I$.
**Hint:** Use $BD = r\cot\frac{B}{2}$ and $DC = r\cot\frac{C}{2}$, then sum them to equal side $a$.
**Solution:**
**Answer:** 
1. $a = BD + DC = r\left(\cot\frac{B}{2} + \cot\frac{C}{2}\right)$.
2. Convert cotangents to sines and cosines, combining terms with $\sin\left(\frac{B+C}{2}\right) = \cos\frac{A}{2}$.
3. Solve for $r$ to obtain $r = \frac{a\sin\frac{B}{2}\sin\frac{C}{2}}{\cos\frac{A}{2}}$.

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [cosine-sum, ratio, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** In $\triangle ABC$, if $\cos A + \cos B + \cos C = \frac{23}{16}$, find the ratio $\frac{R}{r}$.
**Hint:** Use $\cos A + \cos B + \cos C = 1 + \frac{r}{R}$ to find $\frac{r}{R}$, then take the reciprocal.
**Solution:**
**Answer:** 
1. $1 + \frac{r}{R} = \frac{23}{16} \implies \frac{r}{R} = \frac{7}{16}$.
2. Taking reciprocal gives $\frac{R}{r} = \frac{16}{7}$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [half-angle, inradius, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** In $\triangle ABC$, if $(s - a)\tan\frac{A}{2} = 3$ and circumradius $R = 6$, find the product $\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$.
**Hint:** Use $r = (s-a)\tan\frac{A}{2}$ to find $r$, then apply $r = 4R\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$.
**Solution:**
**Answer:** 
1. Since $r = (s-a)\tan\frac{A}{2}$, we have $r = 3$.
2. Using $r = 4R\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$ with $R = 6$:
$$3 = 4(6)\left(\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}\right) \implies \text{Product} = \frac{3}{24} = \frac{1}{8}$$

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [equilateral-triangle, identity, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Evaluate $\cos A + \cos B + \cos C$ for an equilateral triangle using the identity $1 + \frac{r}{R}$.
**Hint:** For an equilateral triangle, $R = 2r$, so $\frac{r}{R} = \frac{1}{2}$.
**Solution:**
**Answer:** 
1. In an equilateral triangle, $\frac{r}{R} = \frac{1}{2}$ (since $R = 2r$).
2. Using $\cos A + \cos B + \cos C = 1 + \frac{r}{R} = 1 + \frac{1}{2} = \frac{3}{2}$.

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inequality, area, semi-perimeter, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Verify the maximum possible area $\Delta$ of a triangle whose perimeter $2s = 36$ cm.
**Hint:** Use the upper bound $\Delta \le \frac{s^2}{3\sqrt{3}}$ where $s = 18$.
**Solution:**
**Answer:** 
1. Semi-perimeter $s = \frac{36}{2} = 18$.
2. Maximum area $\Delta_{\max} = \frac{18^2}{3\sqrt{3}} = \frac{324}{3\sqrt{3}} = \frac{108}{\sqrt{3}} = 36\sqrt{3}\text{ cm}^2$.

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [euler-inequality, circumradius, inradius]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** State Euler's famous geometric inequality relating circumradius $R$ and inradius $r$ in any non-degenerate triangle.
**Hint:** Think about the minimum ratio $\frac{R}{r}$ which occurs in an equilateral triangle.
**Solution:**
**Answer:** 
1. Euler's inequality states that $R \ge 2r$ (or equivalently, $\frac{R}{r} \ge 2$).
2. Equality holds if and only if the triangle is equilateral.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [right-triangle, circumradius, inradius, comparison]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** In a right-angled triangle with legs $a, b$ and hypotenuse $c$, how do the circumradius $R$ and inradius $r$ simplify in terms of $a, b, c$?
**Hint:** For a right triangle, $R = \frac{c}{2}$ and area $\Delta = \frac{1}{2}ab$.
**Solution:**
**Answer:** 
1. Circumradius $R = \frac{c}{2}$ (circumcentre is the midpoint of the hypotenuse).
2. Inradius $r = \frac{\Delta}{s} = \frac{ab}{a+b+c} = \frac{a+b-c}{2}$.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, inequality, trap]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** A student claims that for some acute triangle, circumradius $R = \frac{3}{2} r$. Explain why this statement violates fundamental triangle geometry.
**Hint:** Recall Euler's inequality $R \ge 2r$.
**Solution:**
**Answer:** 
1. Euler's inequality proves that $R \ge 2r$ for any valid triangle.
2. $\frac{3}{2} = 1.5 < 2$, so no such triangle can exist in Euclidean geometry.

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, cosine-sum, trap]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Identify the error: A student writes $\cos A + \cos B + \cos C = 1 - \frac{r}{R}$ in an algebraic identity proof.
**Hint:** Check the sign of $\frac{r}{R}$ in the identity $\cos A + \cos B + \cos C = 1 + \frac{r}{R}$.
**Solution:**
**Answer:** 
1. The correct identity has a plus sign: $1 + \frac{r}{R}$.
2. Using a minus sign reverses the positive contribution of $4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$, which is always strictly positive for any triangle.

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [incentre, circumcentre, diagram, properties]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Asset:** assets/triangle-inscribed-circle.webp
- **Asset:** assets/triangle-inscribed-circle.webp

**Front:** In the incircle diagram, explain why the perpendicular distance from incentre $I$ to all three sides is equal to $r$.
**Hint:** Recall the property of angle bisectors regarding equidistant points from arms of an angle.
**Solution:**
**Answer:** 
1. Any point on the internal angle bisector of an angle is equidistant from the two arms of that angle.
2. Since incentre $I$ is the intersection of all three angle bisectors, its perpendicular distances to all three sides $AB, BC, CA$ are equal to $r$.

## Card 17
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, ratio, circumradius, inradius]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.quiz.json

**Front:** In $\triangle ABC$, if the sides are in the ratio $a : b : c = 5 : 6 : 7$, what is the exact ratio $\frac{R}{r}$?
**Hint:** Use $\frac{R}{r} = \frac{abc}{4(s-a)(s-b)(s-c)}$ with $s = 9k$.
**Solution:**
**Answer:** 
1. $s = 9k$, $s-a = 4k, s-b = 3k, s-c = 2k$.
2. $\frac{R}{r} = \frac{(5k)(6k)(7k)}{4(4k)(3k)(2k)} = \frac{210}{96} = \frac{35}{16}$.

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, right-triangle, half-angle, circumradius, inradius]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.quiz.json

**Front:** In a right-angled isosceles triangle ($A = 90^\circ, B = C = 45^\circ$), what is the exact value of $\frac{r}{R}$?
**Hint:** Use $\frac{r}{R} = 4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2} = 4\sin 45^\circ \sin^2 22.5^\circ$.
**Solution:**
**Answer:** 
1. $\frac{r}{R} = 4\left(\frac{1}{\sqrt{2}}\right)\left(\frac{\sqrt{2}-1}{2\sqrt{2}}\right) = \sqrt{2} - 1$.

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [circumradius, inradius, triangle-properties, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** In a triangle, if $R = 5$ and $r = 2$, can such a triangle be equilateral? Why or why not?
**Hint:** Check Euler's relation or the equilateral condition $R = 2r$.
**Solution:**
**Answer:** 
1. For an equilateral triangle, $R$ must equal $2r$.
2. Here $2r = 4 \ne 5 = R$, so the triangle cannot be equilateral (though it satisfies $R \ge 2r$, so such a triangle does exist).

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, inradius, area, semi-perimeter]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** If a triangle has area $\Delta = 60\text{ cm}^2$ and semi-perimeter $s = 15\text{ cm}$, what is its inradius $r$?
**Hint:** Apply $r = \frac{\Delta}{s}$.
**Solution:**
**Answer:** 
1. Using $r = \frac{\Delta}{s}$:
$$r = \frac{60}{15} = 4\text{ cm}$$
