---
deckId: "jee-mathematics-complex-numbers-conjugate-modulus-properties-and-triangle-inequality-deck-02"
lessonId: "jee-mathematics-complex-numbers-conjugate-modulus-properties-and-triangle-inequality"
title: "Modulus Properties and Triangle Inequality Deck 2"
subject: "Mathematics"
chapter: "Complex Numbers"
description: "Modulus properties, multiplicative behavior, triangle inequality, parallelogram law, and distance inequalities in the complex plane."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [complex-numbers, modulus, definition]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
What is the geometric and algebraic definition of the modulus $|z|$ of a complex number $z = x + iy$ where $x, y \in \mathbb{R}$?

**Hint:**
Use the Pythagorean theorem in the Argand plane from the origin $(0,0)$ to $(x,y)$.

**Solution:**
**Answer:** $|z| = \sqrt{x^2 + y^2}$. Geometrically, it represents the Euclidean distance from the origin $(0,0)$ to the point $z = (x, y)$ in the Argand plane.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [complex-numbers, modulus-properties, multiplication]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
State the multiplicative property of the modulus for any two complex numbers $z_1$ and $z_2$, i.e., $|z_1 z_2|$.

**Hint:**
Express $z_1$ and $z_2$ in polar or exponential form, or use $|z_1 z_2|^2 = (z_1 z_2)(\overline{z_1 z_2})$.

**Solution:**
**Answer:** $|z_1 z_2| = |z_1||z_2|$. The modulus of a product equals the product of their moduli.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [complex-numbers, modulus-properties, division]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
State the property for the modulus of a quotient $\left|\frac{z_1}{z_2}\right|$ where $z_2 \neq 0$.

**Hint:**
Use $|z_1| = |(z_1/z_2)z_2|$ and the multiplicative property of moduli.

**Solution:**
**Answer:** $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$ (for $z_2 \neq 0$). The modulus of a quotient is the quotient of their moduli.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [complex-numbers, triangle-inequality, geometry]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
State the standard Triangle Inequality for the modulus of the sum of two complex numbers $z_1$ and $z_2$.

**Hint:**
Think of the lengths of the sides of a triangle formed by the origin, $z_1$, and $z_1 + z_2$.

**Solution:**
**Answer:** $|z_1 + z_2| \le |z_1| + |z_2|$. The length of any side of a triangle cannot exceed the sum of the lengths of the other two sides.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [complex-numbers, reverse-triangle-inequality, geometry]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
State the Reverse Triangle Inequality for the difference of moduli of two complex numbers $z_1$ and $z_2$.

**Hint:**
Start from $|z_1| = |(z_1 + z_2) - z_2|$ and apply the standard triangle inequality.

**Solution:**
**Answer:** $||z_1| - |z_2|| \le |z_1 - z_2|$ (and similarly $||z_1| - |z_2|| \le |z_1 + z_2|$). The difference of moduli is bounded by the distance between them.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [complex-numbers, parallelogram-law, identity]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
State the Parallelogram Law identity connecting $|z_1 + z_2|^2 + |z_1 - z_2|^2$ to $|z_1|^2$ and $|z_2|^2$.

**Hint:**
Expand $|z_1 \pm z_2|^2 = (z_1 \pm z_2)(\bar{z}_1 \pm \bar{z}_2)$ and sum them.

**Solution:**
**Answer:** 
$$|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)$$
Summing the expanded cross terms cancels out $+2\operatorname{Re}(z_1\bar{z}_2)$ and $-2\operatorname{Re}(z_1\bar{z}_2)$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [complex-numbers, equality-condition, triangle-inequality]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
Under what exact condition does equality hold in the triangle inequality $|z_1 + z_2| = |z_1| + |z_2|$ (assuming $z_1, z_2 \neq 0$)?

**Hint:**
Examine the arguments or collinearity of $z_1$ and $z_2$ in the Argand plane.

**Solution:**
**Answer:** Equality holds when $\arg(z_1) - \arg(z_2) = 2k\pi$ (i.e., $z_1$ and $z_2$ lie on the same ray from the origin, meaning $z_2 = kz_1$ for some real scalar $k \ge 0$).

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [complex-numbers, triangle-inequality, minimum-value]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
Find the minimum value of $|1 + z| + |1 - z|$ for any complex number $z$.

**Hint:**
Use the triangle inequality: $|(1+z) + (1-z)| \le |1+z| + |1-z|$.

**Solution:**
**Answer:** 
1. By the triangle inequality: $|1+z| + |1-z| \ge |(1+z) + (1-z)| = |2| = 2$.
2. Equality is achieved when $z = 0$, so the minimum value is $2$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [complex-numbers, modulus-bounds, optimization]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
If $|z - 3 + 4i| \le 2$, what is the maximum and minimum possible value of $|z|$?

**Hint:**
Interpret $|z - (3 - 4i)| \le 2$ as a disk of radius $2$ centered at $3 - 4i$, then use the distance from the origin.

**Solution:**
**Answer:** 
1. Center $z_0 = 3 - 4i$ has distance from origin $|z_0| = \sqrt{3^2 + (-4)^2} = 5$.
2. By triangle inequality bounds: $|z_0| - R \le |z| \le |z_0| + R$.
3. Minimum $|z| = 5 - 2 = 3$; Maximum $|z| = 5 + 2 = 7$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [complex-numbers, inequalities, triangle-inequality]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
Compare the upper bound $|z_1 + z_2| \le |z_1| + |z_2|$ with the lower bound $|z_1 + z_2| \ge ||z_1| - |z_2||$. What geometric scenario does each bound represent?

**Hint:**
Think of the longest side versus the shortest side of a triangle.

**Solution:**
**Answer:** 
1. Upper bound ($|z_1| + |z_2|$): Occurs when vectors are collinear and point in the **same** direction ($\Delta\arg = 0$).
2. Lower bound ($||z_1| - |z_2||$): Occurs when vectors are collinear and point in **opposite** directions ($\Delta\arg = \pi$).

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [complex-numbers, common-errors, modulus]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
A student writes $|z_1 + z_2| = |z_1| + |z_2|$ for any two arbitrary complex numbers $z_1$ and $z_2$. Why is this generally false?

**Hint:**
Consider vectors in the Argand plane forming an oblique triangle.

**Solution:**
**Answer:** False in general. It only holds when $z_1$ and $z_2$ have the same argument (collinear and co-directional). For general complex numbers, strict inequality $|z_1 + z_2| < |z_1| + |z_2|$ holds by the triangle inequality.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [complex-numbers, modulus, powers]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
What is the modulus of the $n$-th power of a complex number, i.e., $|z^n|$ where $n \in \mathbb{Z}$?

**Hint:**
Use repeated application of the multiplicative property $|ab| = |a||b|$.

**Solution:**
**Answer:** $|z^n| = |z|^n$. The modulus of a power is the $n$-th power of the modulus.

---

## Card 13
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [complex-numbers, evaluation, mcq-practice]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.quiz.json

**Front:**
If $|z_1| = |z_2| = \frac{p}{2}$, evaluate $|z_1 + z_2|^2 + |z_1 - z_2|^2$. Choose from: (A) $p^2$, (B) $\frac{p^2}{2}$, (C) $2p^2$, (D) $\frac{p^2}{4}$.

**Hint:**
Use the parallelogram law: $2(|z_1|^2 + |z_2|^2)$.

**Solution:**
**Answer:** (A) $p^2$. By the parallelogram law, $2(|z_1|^2 + |z_2|^2) = 2\left(\frac{p^2}{4} + \frac{p^2}{4}\right) = p^2$.

---

## Card 14
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [complex-numbers, evaluation, mcq-practice]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.quiz.json

**Front:**
If $|z_1 + z_2| = |z_1| + |z_2|$ for non-zero complex numbers, what is $\arg(z_1) - \arg(z_2)$? Choose from: (A) $-\pi$, (B) $-\frac{\pi}{2}$, (C) $\frac{\pi}{2}$, (D) $0$.

**Hint:**
Equality in the triangle inequality means $\cos(\theta_1 - \theta_2) = 1$.

**Solution:**
**Answer:** (D) $0$. Squaring both sides yields $\cos(\theta_1 - \theta_2) = 1$, which implies $\arg(z_1) - \arg(z_2) = 0$.

---

## Card 15
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [complex-numbers, evaluation, mcq-practice]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.quiz.json

**Front:**
What is the minimum value of $|1 + z| + |1 - z|$? Choose from: (A) $0$, (B) $1$, (C) $2$, (D) $4$.

**Hint:**
Apply the triangle inequality to $(1+z)$ and $(1-z)$.

**Solution:**
**Answer:** (C) $2$. By the triangle inequality, $|1+z| + |1-z| \ge |(1+z) + (1-z)| = 2$. Equality holds at $z = 0$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [complex-numbers, triangle-inequality, maximum-value]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
If $|z - 2| \le 3$, what is the maximum possible value of $|z|$?

**Hint:**
Use the reverse triangle inequality / upper bound: $|z| = |(z - 2) + 2| \le |z - 2| + |2|$.

**Solution:**
**Answer:** 
1. $|z| = |(z - 2) + 2| \le |z - 2| + |2|$.
2. Given $|z - 2| \le 3$ and $|2| = 2$, we get $|z| \le 3 + 2 = 5$. Maximum value is $5$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [complex-numbers, modulus, properties]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
What is the relationship between the modulus of a complex number $z$ and the modulus of its conjugate $\bar{z}$?

**Hint:**
If $z = x + iy$, compute $\sqrt{x^2 + y^2}$ and compare with $\sqrt{x^2 + (-y)^2}$.

**Solution:**
**Answer:** $|\bar{z}| = |z|$. Reflecting across the real axis preserves distance from the origin.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [complex-numbers, modulus, sum-properties]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
Express $|z_1 + z_2|^2$ in terms of $z_1$, $z_2$, and their conjugates using the modulus-conjugate identity.

**Hint:**
Expand $(z_1 + z_2)(\overline{z_1 + z_2})$.

**Solution:**
**Answer:** $|z_1 + z_2|^2 = |z_1|^2 + |z_2|^2 + z_1\bar{z}_2 + \bar{z}_1 z_2 = |z_1|^2 + |z_2|^2 + 2\operatorname{Re}(z_1\bar{z}_2)$.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [complex-numbers, triangle-inequality, bounds]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
If $z$ satisfies $|z - 1| + |z + 1| = 4$, what geometric locus does $z$ represent, and what is its maximum modulus?

**Hint:**
The sum of distances from foci $(\pm 1, 0)$ is constant ($4$), forming an ellipse.

**Solution:**
**Answer:** 
1. Locus is an ellipse with foci at $(\pm 1, 0)$ and semi-major axis $a = 2$.
2. The maximum modulus on this ellipse occurs at the vertices on the imaginary axis (where $|z| = b = \sqrt{a^2 - c^2} = \sqrt{4 - 1} = \sqrt{3}$) or real axis ($a = 2$). Thus max modulus is $2$.

---

## Card 20
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [complex-numbers, modulus, non-negativity]
- **Source:** conjugate-modulus-properties-and-triangle-inequality.md

**Front:**
What are the possible values for $|z|$, and when is $|z| = 0$?

**Hint:**
Consider the square root of sum of squares $x^2 + y^2$.

**Solution:**
**Answer:** $|z| \ge 0$ for all complex numbers $z$. Furthermore, $|z| = 0$ if and only if $z = 0$ (the origin).
