---
deckId: "jee-mathematics-complex-numbers-complex-number-system-algebra-and-square-roots-deck-02"
lessonId: "jee-mathematics-complex-numbers-complex-number-system-algebra-and-square-roots"
title: "Complex Number System, Algebra, and Square Roots - Deck 2"
subject: "Mathematics"
chapter: "Complex Numbers"
description: "Advanced algebraic operations, square roots of complex numbers, and problem-solving techniques."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [square-root, definition, algebraic-root]
- **Source:** lesson-notes

**Front:**
What does taking the square root of a complex number $x + iy$ mean algebraically, and why does it always yield two opposite values $\pm(a + ib)$?

**Hint:**
Consider squaring both sides of $a + ib = \sqrt{x + iy}$ and note the symmetry of quadratic roots.

**Solution:**
**Answer:**
1. The square root $\sqrt{x + iy} = a + ib$ satisfies $(a + ib)^2 = x + iy$ for real $a, b$.
2. Expanding gives $(a^2 - b^2) + 2abi = x + iy$.
3. Because squaring either a positive or negative binomial yields the same result, square roots come in symmetric pairs $\pm(a + ib)$.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [square-root, real-imaginary-equations, method]
- **Source:** lesson-notes

**Front:**
When finding $\sqrt{x + iy} = a + ib$, what two fundamental equations are obtained by equating real and imaginary parts after squaring both sides?

**Hint:**
Expand $(a + ib)^2$ and equate real-to-real and imaginary-to-imaginary.

**Solution:**
**Answer:**
1. Real part equation: $a^2 - b^2 = x$.
2. Imaginary part equation: $2ab = y$.
3. These form the starting algebraic system for determining $a$ and $b$.

---

## Card 3
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [square-root, modulus-identity, formula]
- **Source:** lesson-notes

**Front:**
State the algebraic identity linking $a^2 + b^2$ to $a^2 - b^2$ and $2ab$ when finding the square root of $x + iy$.

**Hint:**
Use $(A^2 + B^2)^2 = (A^2 - B^2)^2 + (2AB)^2$.

**Solution:**
**Answer:**
1. The identity is $(a^2 + b^2)^2 = (a^2 - b^2)^2 + (2ab)^2$.
2. Substituting $x = a^2 - b^2$ and $y = 2ab$ gives $(a^2 + b^2)^2 = x^2 + y^2$.
3. Since $a^2 + b^2 \ge 0$, taking the square root yields $a^2 + b^2 = \sqrt{x^2 + y^2}$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [square-root, derivation, formulas-for-a-and-b]
- **Source:** lesson-notes

**Front:**
Derive the formulas for $a^2$ and $b^2$ in terms of $x$ and $\sqrt{x^2 + y^2}$ when extracting square roots of $x + iy$.

**Hint:**
Combine $a^2 - b^2 = x$ and $a^2 + b^2 = \sqrt{x^2 + y^2}$ using addition and subtraction.

**Solution:**
**Answer:**
1. We have $a^2 - b^2 = x$ (1) and $a^2 + b^2 = \sqrt{x^2 + y^2}$ (2).
2. Adding (1) and (2): $2a^2 = \sqrt{x^2 + y^2} + x \implies a^2 = \frac{\sqrt{x^2 + y^2} + x}{2}$.
3. Subtracting (1) from (2): $2b^2 = \sqrt{x^2 + y^2} - x \implies b^2 = \frac{\sqrt{x^2 + y^2} - x}{2}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [square-root, sign-convention, product-rule]
- **Source:** lesson-notes

**Front:**
How do you determine whether $a$ and $b$ have the same sign or opposite signs when computing $\sqrt{x + iy} = a + ib$?

**Hint:**
Look at the sign of the imaginary part $y$ in $2ab = y$.

**Solution:**
**Answer:**
1. The imaginary part relation is $2ab = y$, which means $ab$ has the same sign as $y$.
2. If $y > 0$, $ab > 0$, so $a$ and $b$ have the **same sign** (both positive or both negative).
3. If $y < 0$, $ab < 0$, so $a$ and $b$ have **opposite signs** (one positive, one negative).

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [square-root, numerical-example, positive-imaginary]
- **Source:** lesson-notes

**Front:**
When finding the square root of $5 + 12i$, what are the values of $a^2 - b^2$, $2ab$, and $a^2 + b^2$?

**Hint:**
Use $x = 5$ and $y = 12$, and compute $\sqrt{5^2 + 12^2}$.

**Solution:**
**Answer:**
1. Real difference: $a^2 - b^2 = 5$.
2. Twice product: $2ab = 12$.
3. Sum of squares: $a^2 + b^2 = \sqrt{5^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [square-root, evaluation, step-by-step]
- **Source:** lesson-notes

**Front:**
Continuing from Card 6, what are $a^2$ and $b^2$, and what is the final square root of $5 + 12i$?

**Hint:**
Use $2a^2 = 13 + 5 = 18$ and $2b^2 = 13 - 5 = 8$, pairing signs since $2ab = 12 > 0$.

**Solution:**
**Answer:**
1. $2a^2 = 13 + 5 = 18 \implies a^2 = 9 \implies a = \pm 3$.
2. $2b^2 = 13 - 5 = 8 \implies b^2 = 4 \implies b = \pm 2$.
3. Since $2ab = 12 > 0$, $a$ and $b$ have the same sign.
4. Final result: $\sqrt{5 + 12i} = \pm(3 + 2i)$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [square-root, negative-imaginary, example]
- **Source:** lesson-notes

**Front:**
What is the square root of $3 - 4i$? Show the intermediate values of $a^2$, $b^2$, and the sign pairing.

**Hint:**
Here $x = 3, y = -4$. Compute $a^2 + b^2 = \sqrt{3^2 + (-4)^2} = 5$.

**Solution:**
**Answer:**
1. $a^2 - b^2 = 3$ and $a^2 + b^2 = 5$.
2. Adding gives $2a^2 = 8 \implies a^2 = 4 \implies a = \pm 2$.
3. Subtracting gives $2b^2 = 2 \implies b^2 = 1 \implies b = \pm 1$.
4. Since $2ab = -4 < 0$, $a$ and $b$ have opposite signs, yielding $\pm(2 - i)$.

---

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [square-root, sign-pairing, trap]
- **Source:** lesson-notes

**Front:**
Trap Warning: When finding $\sqrt{5 + 12i}$, why is $\pm(3 - 2i)$ an incorrect answer?

**Hint:**
Check the product $2ab$ for $3 - 2i$.

**Solution:**
**Answer:**
1. For $\pm(3 - 2i)$, the product $2ab = 2(3)(-2) = -12$.
2. However, the original complex number is $5 + 12i$, where $y = +12 > 0$.
3. A positive imaginary part requires $a$ and $b$ to have the same sign, making $\pm(3 - 2i)$ invalid.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [real-square-root, complex-square-root, comparison]
- **Source:** lesson-notes

**Front:**
How does taking the square root of a negative real number (like $-9$) compare to taking the square root of a general complex number (like $5 + 12i$)?

**Hint:**
$-9$ has no imaginary part ($y = 0$).

**Solution:**
**Answer:**
1. For a negative real number $-9 = -9 + 0i$, $y = 0$, so $b = \pm 3$ and $a = 0$, yielding $\pm 3i$.
2. For a general complex number with both $x \neq 0$ and $y \neq 0$, both real and imaginary components $a$ and $b$ are non-zero real numbers.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [algebra, solving-equations, cartesian-form]
- **Source:** lesson-notes

**Front:**
If $\frac{x + iy}{1 + i} = 2 - 3i$ for real numbers $x$ and $y$, what is the value of $x + iy$ before equating parts?

**Hint:**
Multiply both sides by $1 + i$ and expand.

**Solution:**
**Answer:**
1. Multiply both sides by $(1 + i)$: $x + iy = (2 - 3i)(1 + i)$.
2. Expand: $2 + 2i - 3i - 3i^2$.
3. Substitute $i^2 = -1$: $2 - i + 3 = 5 - i$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [real-unknowns, solving-equations, cartesian-form]
- **Source:** lesson-notes

**Front:**
Continuing from Card 11, if $x + iy = 5 - i$, what are the exact real values of $x$ and $y$?

**Hint:**
Equate real parts to real parts and imaginary coefficients to imaginary coefficients.

**Solution:**
**Answer:**
1. Equating real parts: $x = 5$.
2. Equating imaginary parts: $y = -1$.
3. Thus, $x = 5$ and $y = -1$.

---

## Card 13
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [argand-plane, complex-addition, geometry, asset]
- **Asset:** assets/complex-addition.webp
- **Source:** lesson-notes

**Front:**
Referring to the complex addition diagram on the Argand plane, what geometric rule does vector addition of complex numbers follow?

**Hint:**
Think of combining two position vectors from the origin.

**Solution:**
**Answer:**
1. Vector addition of complex numbers on the Argand plane follows the **parallelogram law** of vectors.
2. Adding $z_1 = a + ib$ and $z_2 = c + di$ corresponds geometrically to placing the vector for $z_2$ at the tip of $z_1$.

---

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [number-system, hierarchy, Venn-diagram, asset]
- **Asset:** assets/number-system-hierarchy.webp
- **Source:** lesson-notes

**Front:**
Referring to the number system hierarchy diagram, what is the correct subset nesting order from natural numbers up to complex numbers?

**Hint:**
List the sets in increasing order of generality: $\mathbb{N}, \mathbb{W}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}, \mathbb{C}$.

**Solution:**
**Answer:**
1. The nesting order is:
   $$\mathbb{N} \subset \mathbb{W} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}$$
2. Natural numbers are inside whole numbers, which are inside integers, rationals, real numbers, and finally complex numbers.

---

## Card 15
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [division, denominator, rationalization]
- **Source:** lesson-notes

**Front:**
When dividing a complex number by $c + di$, what quantity must be multiplied to both numerator and denominator to eliminate $i$ from the denominator?

**Hint:**
Use the conjugate of the denominator.

**Solution:**
**Answer:**
1. Multiply by the complex conjugate of the denominator, which is $c - di$.
2. This transforms the denominator into $c^2 + d^2$, which is a positive real number.

---

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [purely-imaginary, definition, real-part-zero]
- **Source:** lesson-notes

**Front:**
What is the exact algebraic condition for a complex number $z = a + ib$ to be classified as purely imaginary?

**Hint:**
Examine the real part $a$.

**Solution:**
**Answer:**
1. A complex number $z = a + ib$ is purely imaginary if its real part is zero: $\operatorname{Re}(z) = a = 0$.
2. In this case, $z = ib$ with $b \neq 0$.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [multiplication, expansion, identity]
- **Source:** lesson-notes

**Front:**
What is the result of multiplying a complex number $a + ib$ by its conjugate $a - ib$?

**Hint:**
Use $(A + B)(A - B) = A^2 - B^2$ and substitute $i^2 = -1$.

**Solution:**
**Answer:**
1. Expand: $(a + ib)(a - ib) = a^2 - (ib)^2$.
2. Since $(ib)^2 = i^2 b^2 = -b^2$, this becomes $a^2 - (-b^2)$.
3. Result: $a^2 + b^2$ (a non-negative real number).

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [purely-imaginary, trigonometry, sine-equation]
- **Source:** lesson-notes

**Front:**
When solving for $\theta$ such that $\frac{3 + 2i \sin \theta}{1 - 2i \sin \theta}$ is purely imaginary, what intermediate trigonometric equation leads to $\theta = n\pi \pm \frac{\pi}{3}$?

**Hint:**
Set the real part numerator equal to zero.

**Solution:**
**Answer:**
1. Setting the real part to zero gives $3 - 4\sin^2 \theta = 0$.
2. Rearranging gives $\sin^2 \theta = \frac{3}{4} = \left(\frac{\sqrt{3}}{2}\right)^2 = \sin^2\left(\frac{\pi}{3}\right)$.
3. Applying the general solution for $\sin^2 \theta = \sin^2 \alpha$ gives $\theta = n\pi \pm \frac{\pi}{3}, n \in \mathbb{Z}$.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [inequality, common-mistakes, trap]
- **Source:** lesson-notes

**Front:**
Trap Warning: A student writes $3 + 4i < 5 + 12i$ to compare two complex numbers. Why is this comparison invalid?

**Hint:**
Review the rule about order and inequalities in the complex number system.

**Solution:**
**Answer:**
1. Error: Applying inequality relations ($<$ or $>$) to non-real complex numbers.
2. Correct approach: Inequalities cannot compare complex numbers directly; one can only compare their real moduli (e.g., $|3 + 4i| = 5$ versus $|5 + 12i| = 13$, so $5 < 13$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [mcq, square-root, exam-practice]
- **Source:** lesson-notes

**Front:**
Practice MCQ: What are the square roots of $5 + 12i$?
(A) $\pm(3 - 2i)$
(B) $\pm(2 + 3i)$
(C) $\pm(3 + 2i)$
(D) $\pm(4 + 3i)$

**Hint:**
Solve $a^2 - b^2 = 5$ and $2ab = 12$ with $a^2 + b^2 = 13$, checking the sign of $2ab$.

**Solution:**
**Answer:**
1. Solving $a^2 + b^2 = 13$ and $a^2 - b^2 = 5$ yields $a^2 = 9 \implies a = \pm 3$ and $b^2 = 4 \implies b = \pm 2$.
2. Since $2ab = 12 > 0$, $a$ and $b$ have the same sign.
3. Therefore, the square roots are $\pm(3 + 2i)$, corresponding to option **(C)**.
