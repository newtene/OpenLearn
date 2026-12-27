---
deckId: "jee-mathematics-complex-numbers-de-moivres-theorem-roots-of-unity-and-complex-equations-deck-01"
lessonId: "jee-mathematics-complex-numbers-de-moivres-theorem-roots-of-unity-and-complex-equations"
title: "De Moivre's Theorem & Cube Roots of Unity"
subject: "Mathematics"
chapter: "Complex Numbers"
description: "Core definitions, formulas, derivations, and applications of De Moivre's Theorem and cube roots of unity."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [de-moivres-theorem, polar-form, complex-numbers]
- **Source:** lesson-intro

**Front:**
What is the core geometric and algebraic purpose of De Moivre's Theorem when raising a complex number $z = \cos\theta + i\sin\theta$ to a power $n$?

**Hint:**
Think about what happens to the length and angle of a unit-modulus complex number under repeated multiplication.

**Solution:**
**Answer:** It transforms exponentiation of complex numbers into simple angle multiplication. For $n \in \mathbb{Z}$, $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$, multiplying the rotation angle by $n$ while keeping modulus $1$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [de-moivres-theorem, rational-powers, roots]
- **Source:** statement-2

**Front:**
State the general formula given by De Moivre's Theorem for the rational power $(\cos\theta + i\sin\theta)^{p/q}$, where $p, q \in \mathbb{Z}, q > 0, \gcd(p, q) = 1$.

**Hint:**
Remember that adding $2k\pi$ to the argument before dividing by $q$ generates all distinct roots.

**Solution:**
**Answer:** The expression yields $q$ distinct values given by:
$$
\cos\left(\frac{2k\pi + p\theta}{q}\right) + i\sin\left(\frac{2k\pi + p\theta}{q}\right)
$$
for $k = 0, 1, 2, \dots, (q - 1)$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [de-moivres-theorem, euler-form, proof]
- **Source:** proof-statement-1

**Front:**
Derive De Moivre's Theorem $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$ for integer $n$ using Euler's formula.

**Hint:**
Express $\cos\theta + i\sin\theta$ in exponential form $e^{i\theta}$ and apply standard index laws.

**Solution:**
**Answer:**
1. Write in Euler form: $\cos\theta + i\sin\theta = e^{i\theta}$.
2. Raise to the $n$-th power: $(e^{i\theta})^n = e^{in\theta}$.
3. Convert back using Euler's formula: $e^{in\theta} = \cos(n\theta) + i\sin(n\theta)$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [de-moivres-theorem, half-angle-identities, simplification]
- **Source:** example-1

**Front:**
What substitution strategy is required to simplify $\left(1 + \cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)^6$ using De Moivre's Theorem?

**Hint:**
De Moivre's Theorem requires pure $\operatorname{cis}\theta$ form; use half-angle formulas to factor $1 + \cos\alpha + i\sin\alpha$.

**Solution:**
**Answer:**
1. Apply half-angle formulas: $1 + \cos\alpha = 2\cos^2(\alpha/2)$ and $\sin\alpha = 2\sin(\alpha/2)\cos(\alpha/2)$.
2. Factor out $2\cos(\alpha/2)$ to obtain $\sqrt{3}\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)$.
3. Raise to power $6$ and apply De Moivre's Theorem to get $-27$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [de-moivres-theorem, products, exponential-form]
- **Source:** example-2

**Front:**
How do you evaluate the product $(\cos\theta + i\sin\theta)(\cos 2\theta + i\sin 2\theta)\cdots(\cos n\theta + i\sin n\theta) = 1$ to find $\theta$?

**Hint:**
Convert each factor to $e^{ik\theta}$ and use the arithmetic progression sum formula for the exponents.

**Solution:**
**Answer:**
1. Express as $e^{i\theta}e^{i2\theta}\cdots e^{in\theta} = e^{i\theta(1+2+\cdots+n)} = 1$.
2. Sum the exponents: $\frac{n(n+1)}{2}\theta = 2m\pi$.
3. Solve for $\theta$: $\theta = \frac{4m\pi}{n(n+1)}$ for $m \in \mathbb{Z}$.

---

## Card 6
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [de-moivres-theorem, integer-vs-rational-powers]
- **Source:** statement-1-2

**Front:**
Compare the number of values produced by $(\cos\theta + i\sin\theta)^n$ when $n$ is an integer versus when $n$ is a rational fraction $p/q$ in lowest terms.

**Hint:**
Consider whether angle addition wraps around the unit circle once or produces multiple distinct points.

**Solution:**
**Answer:**
1. When $n \in \mathbb{Z}$, De Moivre's Theorem yields exactly **one** unique value ($\cos(n\theta) + i\sin(n\theta)$).
2. When $n = p/q$ ($q > 1$), it yields **$q$ distinct** values due to the $2k\pi$ periodicity division.

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [de-moivres-theorem, common-mistakes, sign-convention]
- **Source:** common-mistakes-1

**Front:**
Why is it incorrect to directly apply De Moivre's Theorem to $(\sin\theta + i\cos\theta)^n$ as $\sin(n\theta) + i\cos(n\theta)$?

**Hint:**
De Moivre's Theorem requires the real part to be cosine and the imaginary part to be sine with a plus sign.

**Solution:**
**Answer:**
1. The standard form requires $\cos + i\sin$.
2. Convert $\sin\theta + i\cos\theta$ by rewriting $\sin\theta = \cos\left(\frac{\pi}{2} - \theta\right)$ and $\cos\theta = \sin\left(\frac{\pi}{2} - \theta\right)$ first.
3. Then apply De Moivre's Theorem to the converted $\operatorname{cis}$ expression.

---

## Card 8
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometry, eulers-formula, unit-circle]
- **Source:** eulers-formula-figure
- **Asset:** assets/eulers-formula.webp

**Front:**
Referring to the unit-circle representation in `assets/eulers-formula.webp`, what does the point $e^{i\phi} = \cos\phi + i\sin\phi$ represent geometrically on the Argand plane?

**Hint:**
Check the modulus and position of the point relative to the origin.

**Solution:**
**Answer:**
1. It represents a point on the unit circle $|z| = 1$.
2. The angle measured counterclockwise from the positive real axis is $\phi$ radians.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [cube-roots-of-unity, omega, algebraic-definition]
- **Source:** cube-roots-intro

**Front:**
What are the algebraic definitions and explicit rectangular forms of the three cube roots of unity?

**Hint:**
Solve $z^3 - 1 = 0$ by factoring $(z - 1)(z^2 + z + 1) = 0$.

**Solution:**
**Answer:**
1. The roots are $1$, $\omega$, and $\omega^2$.
2. Rectangular forms: $\omega = \frac{-1 + i\sqrt{3}}{2}$ and $\omega^2 = \frac{-1 - i\sqrt{3}}{2}$.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cube-roots-of-unity, identities, power-reduction]
- **Source:** cube-roots-identities

**Front:**
State the two primary algebraic identity relations satisfied by the imaginary cube root of unity $\omega$.

**Hint:**
One relates $\omega^3$ to $1$, and the other sums the three roots.

**Solution:**
**Answer:**
1. $\omega^3 = 1$ (with $\omega^{3n} = 1$, $\omega^{3n+1} = \omega$, $\omega^{3n+2} = \omega^2$).
2. $1 + \omega + \omega^2 = 0$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cube-roots-of-unity, power-sum, general-identity]
- **Source:** cube-roots-identities-3

**Front:**
What is the value of the power-sum $1 + \omega^r + \omega^{2r}$ for any integer $r \in \mathbb{Z}$?

**Hint:**
Consider whether $r$ is a multiple of $3$ or leaves a non-zero remainder.

**Solution:**
**Answer:**
1. It equals **$3$** if $r$ is a multiple of $3$ ($3 \mid r$).
2. It equals **$0$** if $r$ is not a multiple of $3$ ($3 \nmid r$).

---

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [cube-roots-of-unity, cubic-factorization, algebraic-proof]
- **Source:** cube-roots-factorization

**Front:**
Derive the factorization identity $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a + \omega b + \omega^2 c)(a + \omega^2 b + \omega c)$.

**Hint:**
Multiply the two linear factors in $\omega$ first using $\omega^3 = 1$ and $\omega + \omega^2 = -1$.

**Solution:**
**Answer:**
1. Multiply $(a + \omega b + \omega^2 c)(a + \omega^2 b + \omega c)$ to get $a^2 + b^2 + c^2 - ab - bc - ca$.
2. Multiply this quadratic result by $(a + b + c)$.
3. The expansion yields $a^3 + b^3 + c^3 - 3abc$.

---

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** [cube-roots-of-unity, algebraic-simplification]
- **Source:** example-3

**Front:**
Evaluate $(1 - \omega + \omega^2)(1 + \omega - \omega^2)$ using cube root of unity properties.

**Hint:**
Group terms to use $1 + \omega^2 = -\omega$ and $1 + \omega = -\omega^2$.

**Solution:**
**Answer:**
1. First factor: $(1 + \omega^2) - \omega = -\omega - \omega = -2\omega$.
2. Second factor: $(1 + \omega) - \omega^2 = -\omega^2 - \omega^2 = -2\omega^2$.
3. Product: $(-2\omega)(-2\omega^2) = 4\omega^3 = 4(1) = 4$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cube-roots-of-unity, higher-powers]
- **Source:** example-5

**Front:**
Evaluate the product $(1 - \omega)(1 - \omega^2)(1 - \omega^4)(1 - \omega^8)$ by reducing powers of $\omega$.

**Hint:**
Reduce $\omega^4$ and $\omega^8$ modulo $3$, then pair factors to compute $(1 - \omega)(1 - \omega^2)$.

**Solution:**
**Answer:**
1. Reduce powers: $\omega^4 = \omega$ and $\omega^8 = \omega^2$.
2. The product becomes $[(1 - \omega)(1 - \omega^2)]^2$.
3. Compute $(1 - \omega)(1 - \omega^2) = 1 - \omega - \omega^2 + \omega^3 = 3$.
4. Square the result: $3^2 = 9$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometry, cube-roots-of-unity, equilateral-triangle]
- **Source:** cube-roots-geometry-figure
- **Asset:** assets/cube-roots-of-unity.webp

**Front:**
What geometric figure is formed by plotting the three cube roots of unity $1, \omega, \omega^2$ on the Argand plane, as shown in `assets/cube-roots-of-unity.webp`?

**Hint:**
Examine the distances from the origin and the angles between consecutive roots.

**Solution:**
**Answer:**
1. They form an **equilateral triangle** inscribed in the unit circle $|z| = 1$.
2. The centroid of the triangle is at the origin ($1 + \omega + \omega^2 = 0$).

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [cube-roots-of-unity, common-mistakes, quadratic-roots]
- **Source:** common-mistakes-4

**Front:**
Why is it a trap to treat $1, \omega, \omega^2$ as all being roots of the quadratic equation $x^2 + x + 1 = 0$?

**Hint:**
Check which polynomial $1$ satisfies versus which one $\omega, \omega^2$ satisfy.

**Solution:**
**Answer:**
1. $x^2 + x + 1 = 0$ has roots $\omega$ and $\omega^2$ only.
2. The number $1$ satisfies $x^3 - 1 = 0$ (and $x - 1 = 0$), but $1^2 + 1 + 1 = 3 \neq 0$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [cube-roots-of-unity, factorization-identities]
- **Source:** factorizations-summary

**Front:**
Compare the linear factorization over $\mathbb{C}$ of $a^3 - b^3$ versus $a^3 + b^3$ using cube roots of unity.

**Hint:**
Recall how $\omega$ and $\omega^2$ enter the coefficients of $b$.

**Solution:**
**Answer:**
1. $a^3 - b^3 = (a - b)(a - \omega b)(a - \omega^2 b)$.
2. $a^3 + b^3 = (a + b)(a + \omega b)(a + \omega^2 b)$ (note the sign changes on $b$).

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [cube-roots-of-unity, jee-level, cubic-simplification]
- **Source:** example-7

**Front:**
Simplify the expression $(p + q)^3 + (p\omega + q\omega^2)^3 + (p\omega^2 + q\omega)^3$ using cube roots of unity.

**Hint:**
Expand each cube and collect coefficients of $p^3$, $q^3$, and $pq$; use $1 + \omega + \omega^2 = 0$.

**Solution:**
**Answer:**
1. Expanding each cube gives $3p^3 + 3q^3 + 3pq[p(1+\omega+\omega^2) + q(1+\omega^2+\omega)]$.
2. Since $1 + \omega + \omega^2 = 0$, the cross-terms vanish.
3. Result: $3(p^3 + q^3) = 3(p+q)(p+q\omega)(p+q\omega^2)$.

---

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [cube-roots-of-unity, algebraic-derivation]
- **Source:** example-8-derivation

**Front:**
Outline the strategy for solving the real condition $a^3 + b^3 + 6abc = 8c^3$ using cube roots of unity.

**Hint:**
Rearrange into the form $A^3 + B^3 + C^3 - 3ABC = 0$ by setting $C = -2c$.

**Solution:**
**Answer:**
1. Rewrite as $a^3 + b^3 + (-2c)^3 - 3(a)(b)(-2c) = 0$.
2. Apply the cubic factorization identity to get $(a + b - 2c)(a + b\omega - 2c\omega^2)(a + b\omega^2 - 2c\omega) = 0$.
3. Equate individual factors to zero to analyze relationships among $a, b, c$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [cube-roots-of-unity, self-test, mcq-practice]
- **Source:** quick-check-1

**Front:**
[Self-Test Quiz Card] If $\omega$ is a non-real cube root of unity, what is the value of $(1 + \omega - \omega^2)^3 - (1 - \omega + \omega^2)^3$?

**Hint:**
Simplify each binomial expression using $1 + \omega + \omega^2 = 0$ before cubing.

**Solution:**
**Answer:**
1. Substitute $1 + \omega - \omega^2 = -2\omega^2$ and $1 - \omega + \omega^2 = -2\omega$.
2. Compute cubes: $(-2\omega^2)^3 - (-2\omega)^3 = -8\omega^6 - (-8\omega^3)$.
3. Using $\omega^3 = 1$, this becomes $-8(1) + 8(1) = 0$.
