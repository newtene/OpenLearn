---
deckId: "jee-mathematics-complex-numbers-complex-number-system-algebra-and-square-roots-deck-01"
lessonId: "jee-mathematics-complex-numbers-complex-number-system-algebra-and-square-roots"
title: "Complex Number System, Algebra, and Square Roots - Deck 1"
subject: "Mathematics"
chapter: "Complex Numbers"
description: "Core definitions of the complex number system, powers of iota, and basic algebraic operations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [complex-numbers, definition, standard-form]
- **Source:** lesson-notes

**Front:**
What is the standard algebraic form of a complex number, and what restrictions apply to its components?

**Hint:**
Think of a combination of a horizontal axis component and a vertical axis component involving $i$.

**Solution:**
**Answer:**
1. A complex number is represented in standard form as $z = a + ib$.
2. Both $a$ and $b$ must be real numbers ($a, b \in \mathbb{R}$).
3. The imaginary unit $i$ is defined by the fundamental property $i^2 = -1$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [real-part, imaginary-part, notation]
- **Source:** lesson-notes

**Front:**
For a complex number $z = 3 - 4i$, what are $\operatorname{Re}(z)$ and $\operatorname{Im}(z)$, and why is $\operatorname{Im}(z)$ not equal to $-4i$?

**Hint:**
Remember that both real and imaginary parts of a complex number are real numbers by definition.

**Solution:**
**Answer:**
1. $\operatorname{Re}(z) = 3$ and $\operatorname{Im}(z) = -4$.
2. By definition, $\operatorname{Im}(z)$ is the coefficient of $i$, which is a real number itself.
3. Therefore, $\operatorname{Im}(z)$ does not include the factor $i$; it is simply $-4$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [classification, zero, pure-imaginary]
- **Source:** lesson-notes

**Front:**
Which special complex number belongs simultaneously to both the set of real numbers and the set of purely imaginary numbers?

**Hint:**
Consider the complex number where both the real and imaginary coefficients are zero.

**Solution:**
**Answer:**
1. The number is zero, represented as $z = 0 = 0 + 0i$.
2. It is real because its imaginary part is $0$.
3. It is purely imaginary because its real part is also $0$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [iota-powers, periodicity, algebra]
- **Source:** lesson-notes

**Front:**
What is the repeating cycle length of integer powers of the imaginary unit $i$, and what is $i^{4n}$ for any integer $n$?

**Hint:**
Evaluate successive powers starting from $i^1 = i$ up to $i^4 = 1$.

**Solution:**
**Answer:**
1. Powers of $i$ repeat in a cycle of length $4$: $i, -1, -i, 1$.
2. Since $i^4 = 1$, any integer power $4n$ simplifies as $i^{4n} = (i^4)^n = 1^n = 1$.
3. The remainder when dividing the exponent by $4$ determines the exact power value.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [iota-powers, simplification, negative-powers]
- **Source:** lesson-notes

**Front:**
How do you simplify $i^{4n-1}$ for any positive integer $n$?

**Hint:**
Rewrite $i^{4n-1}$ as $i^{4n} \cdot i^{-1}$ and remember that $1/i = -i$.

**Solution:**
**Answer:**
1. Express the power as a product: $i^{4n-1} = \frac{i^{4n}}{i}$.
2. Since $i^{4n} = 1$, this becomes $\frac{1}{i}$.
3. Rationalize $\frac{1}{i}$ by multiplying numerator and denominator by $i$: $\frac{i}{i^2} = \frac{i}{-1} = -i$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [geometric-progression, iota-sum, series]
- **Source:** lesson-notes

**Front:**
Derive the sum of the first $200$ consecutive powers of iota: $\sum_{n=1}^{200} i^n$.

**Hint:**
Use the geometric series sum formula with first term $i$, common ratio $i$, and $N = 200$, noting $i^{200} = 1$.

**Solution:**
**Answer:**
1. The sum is $S = i + i^2 + i^3 + \dots + i^{200}$, which is a geometric progression with $a = i$, $r = i$, and $N = 200$.
2. Using the GP sum formula $S = \frac{a(1 - r^N)}{1 - r}$, we substitute $a = i$ and $r = i$: $S = \frac{i(1 - i^{200})}{1 - i}$.
3. Since $200$ is a multiple of $4$, $i^{200} = (i^4)^{50} = 1^{50} = 1$.
4. Thus, $S = \frac{i(1 - 1)}{1 - i} = 0$.

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [iota-powers, evaluation, arithmetic]
- **Source:** lesson-notes

**Front:**
Evaluate the expression $i^{4n+3} + i^{4n+1} + i^{-4n}$ for any positive integer $n$.

**Hint:**
Reduce each term individually using $i^{4n} = 1$, $i^{4n+1} = i$, and $i^3 = -i$.

**Solution:**
**Answer:**
1. $i^{4n+3} = i^{4n} \cdot i^3 = 1 \cdot (-i) = -i$.
2. $i^{4n+1} = i^{4n} \cdot i = 1 \cdot i = i$.
3. $i^{-4n} = \frac{1}{i^{4n}} = \frac{1}{1} = 1$.
4. Summing them up: $(-i) + i + 1 = 1$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inequalities, number-system, real-vs-complex]
- **Source:** lesson-notes

**Front:**
Why are mathematical statements like $i > 0$ or $(2 + 3i) > (1 + 2i)$ strictly meaningless in complex numbers?

**Hint:**
Consider the property of order and inequalities in one-dimensional number lines versus two-dimensional planes.

**Solution:**
**Answer:**
1. Inequalities and order relations ($>, <, \ge, \le$) are defined only for real numbers on a linear 1D scale.
2. Complex numbers exist on a 2D Argand plane, which lacks a natural linear ordering.
3. Therefore, comparing imaginary numbers or inequality ordering between non-real complex numbers is undefined.

---

## Card 9
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [sum-of-squares, real-vs-complex, trap]
- **Source:** lesson-notes

**Front:**
In real numbers, $a^2 + b^2 = 0$ implies $a = 0$ and $b = 0$. Why does this rule fail in complex numbers? Give a counterexample.

**Hint:**
Try substituting complex values like $1$ and $i$ into $z_1^2 + z_2^2 = 0$.

**Solution:**
**Answer:**
1. In complex numbers, $z_1^2 + z_2^2 = 0$ does not force $z_1 = z_2 = 0$.
2. Counterexample: Let $z_1 = 1$ and $z_2 = i$.
3. Then $z_1^2 + z_2^2 = 1^2 + i^2 = 1 + (-1) = 0$, even though $z_1 \neq 0$ and $z_2 \neq 0$.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [equality, complex-numbers, real-imaginary-parts]
- **Source:** lesson-notes

**Front:**
State the exact condition under which two complex numbers $a + ib$ and $c + di$ are equal.

**Hint:**
Equate the respective 1D components along the real and imaginary axes.

**Solution:**
**Answer:**
1. Two complex numbers are equal if and only if their real parts are equal and their imaginary parts are equal.
2. Mathematically: $a + bi = c + di \iff a = c$ and $b = d$.
3. This is because any difference leads to $i = \frac{a-c}{d-b}$, which is impossible for real $a, b, c, d$.

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [addition, subtraction, algebra]
- **Source:** lesson-notes

**Front:**
How do you add and subtract two complex numbers $z_1 = a + ib$ and $z_2 = c + di$?

**Hint:**
Combine like terms by grouping real components together and imaginary components together.

**Solution:**
**Answer:**
1. Addition: $(a + ib) + (c + di) = (a + c) + (b + d)i$.
2. Subtraction: $(a + ib) - (c + di) = (a - c) + (b - d)i$.
3. Real parts add/subtract with real parts, and imaginary parts with imaginary parts.

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multiplication, algebra, distributive-law]
- **Source:** lesson-notes

**Front:**
State the formula for multiplying two complex numbers $z_1 = a + ib$ and $z_2 = c + di$.

**Hint:**
Expand the binomial product using FOIL and substitute $i^2 = -1$.

**Solution:**
**Answer:**
1. Expand algebraically: $(a + ib)(c + di) = ac + adi + bci + bdi^2$.
2. Substitute $i^2 = -1$: $ac + (ad + bc)i - bd$.
3. Group real and imaginary parts: $(ac - bd) + (ad + bc)i$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [division, rationalization, conjugate]
- **Source:** lesson-notes

**Front:**
Derive the standard $x + iy$ form for the division of two complex numbers $\frac{a + bi}{c + di}$ (where $c + di \neq 0$).

**Hint:**
Multiply both numerator and denominator by the complex conjugate of the denominator, $c - di$.

**Solution:**
**Answer:**
1. Multiply numerator and denominator by $c - di$: $\frac{a + bi}{c + di} \cdot \frac{c - di}{c - di}$.
2. Expand the numerator: $(ac + bd) + (bc - ad)i$.
3. Expand the denominator: $(c + di)(c - di) = c^2 - d^2i^2 = c^2 + d^2$.
4. Resulting form: $\frac{ac + bd}{c^2 + d^2} + \frac{bc - ad}{c^2 + d^2}i$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [linear-equations, real-unknowns, division]
- **Source:** lesson-notes

**Front:**
If $(x + iy)(2 - 3i) = 4 + i$ for real numbers $x$ and $y$, what is the expression for $x + iy$ before rationalization?

**Hint:**
Isolate $x + iy$ by dividing both sides by $2 - 3i$.

**Solution:**
**Answer:**
1. Isolate $x + iy$ by dividing both sides by $(2 - 3i)$:
   $$x + iy = \frac{4 + i}{2 - 3i}$$
2. This sets up the division of complex numbers to be solved by multiplying numerator and denominator by the conjugate $2 + 3i$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cartesian-form, simplification, algebraic-manipulation]
- **Source:** lesson-notes

**Front:**
When simplifying $\frac{1 + 7i}{(2 - i)^2}$ to standard Cartesian form, what is the expanded form of the denominator $(2 - i)^2$?

**Hint:**
Expand $(2 - i)^2$ using $(A - B)^2 = A^2 - 2AB + B^2$ and substitute $i^2 = -1$.

**Solution:**
**Answer:**
1. Expand the denominator: $(2 - i)^2 = 4 - 4i + i^2$.
2. Substitute $i^2 = -1$: $4 - 4i - 1$.
3. Simplified denominator: $3 - 4i$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [real-numbers, complex-numbers, hierarchy]
- **Source:** lesson-notes

**Front:**
How does the real number system $\mathbb{R}$ relate as a subset within the complex number system $\mathbb{C}$, and what is the full number hierarchy?

**Hint:**
Every real number $a$ can be written as $a + 0i$.

**Solution:**
**Answer:**
1. Every real number $a$ can be written as $a + 0i$, meaning $\mathbb{R}$ is a subset of $\mathbb{C}$.
2. Full hierarchy: $\mathbb{N} \subset \mathbb{W} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}$.
3. $\mathbb{C}$ extends the number system to close algebra under all polynomial roots.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [im-notation, common-mistakes, trap]
- **Source:** lesson-notes

**Front:**
Trap Warning: A student claims that for $z = 3 - 4i$, $\operatorname{Im}(z) = -4i$. Identify the exact error and state the correct value.

**Hint:**
Check whether the imaginary part operator yields a real number or an imaginary number.

**Solution:**
**Answer:**
1. Error: Including the imaginary unit $i$ in the imaginary part. By definition, both $\operatorname{Re}(z)$ and $\operatorname{Im}(z)$ are **real numbers**.
2. Correct statement: $\operatorname{Im}(z) = -4$ (the coefficient of $i$), not $-4i$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [argand-plane, geometry, visual-representation, asset]
- **Asset:** assets/argand-plane.webp
- **Source:** lesson-notes

**Front:**
Referring to the Argand plane diagram, what do the horizontal and vertical axes represent for a complex number $z = a + ib$?

**Hint:**
Think of the two real coefficients $a$ and $b$ corresponding to 2D Cartesian coordinates $(a, b)$.

**Solution:**
**Answer:**
1. The horizontal axis represents the **real axis**, carrying the real part $a = \operatorname{Re}(z)$.
2. The vertical axis represents the **imaginary axis**, carrying the imaginary coefficient $b = \operatorname{Im}(z)$.
3. Thus, every complex number corresponds to a unique point $(a, b)$ on the 2D Argand plane.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [purely-imaginary, condition, trigonometry]
- **Source:** lesson-notes

**Front:**
When testing if $\frac{3 + 2i \sin \theta}{1 - 2i \sin \theta}$ is purely imaginary, what algebraic condition must be satisfied by its real part?

**Hint:**
A complex number $X + iY$ is purely imaginary if and only if its real part $X = 0$.

**Solution:**
**Answer:**
1. After rationalizing the denominator, the real part of the quotient is $\frac{3 - 4\sin^2 \theta}{1 + 4\sin^2 \theta}$.
2. For the complex number to be purely imaginary, its real part must equal zero.
3. This leads to the condition $3 - 4\sin^2 \theta = 0$, or $\sin^2 \theta = \frac{3}{4}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, evaluation, exam-practice]
- **Source:** lesson-notes

**Front:**
Practice MCQ: What is the value of $\sum_{n=1}^{200} i^n$?
(A) $50$
(B) $-50$
(C) $0$
(D) $100$

**Hint:**
Use the geometric series formula or group the powers in blocks of $4$ consecutive terms.

**Solution:**
**Answer:**
1. The sum consists of $200$ terms of powers of $i$.
2. Every $4$ consecutive powers of $i$ sum to zero ($i + i^2 + i^3 + i^4 = i - 1 - i + 1 = 0$).
3. Since $200$ is exactly divisible by $4$ ($200 = 4 \times 50$), there are $50$ complete zero-sum blocks.
4. Therefore, the total sum is $0$, corresponding to option **(C)**.
