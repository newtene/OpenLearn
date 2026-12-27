---
deckId: "jee-mathematics-complex-numbers-de-moivres-theorem-roots-of-unity-and-complex-equations-deck-02"
lessonId: "jee-mathematics-complex-numbers-de-moivres-theorem-roots-of-unity-and-complex-equations"
title: "N-th Roots of Unity & Complex Equations"
subject: "Mathematics"
chapter: "Complex Numbers"
description: "Core definitions, formulas, derivations, and applications of n-th roots of unity, polynomial factorizations, and complex equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [nth-roots-of-unity, exponential-form, regular-polygon]
- **Source:** nth-roots-intro

**Front:**
What is the general exponential form of the $n$-th roots of unity for the equation $z^n = 1$?

**Hint:**
Use De Moivre's Theorem for rational powers on $1 = \cos(2r\pi) + i\sin(2r\pi)$.

**Solution:**
**Answer:**
1. The roots are given by $z = e^{i(2r\pi/n)} = \cos\left(\frac{2r\pi}{n}\right) + i\sin\left(\frac{2r\pi}{n}\right)$.
2. Here $r \in \{0, 1, 2, \dots, n-1\}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [nth-roots-of-unity, geometric-progression, alpha]
- **Source:** nth-roots-gp

**Front:**
If $\alpha = e^{i(2\pi/n)}$, how can all $n$ distinct $n$-th roots of unity be expressed as a geometric progression?

**Hint:**
Express each root as a power of $\alpha$ starting from $1$.

**Solution:**
**Answer:**
1. The roots form the geometric progression: $1, \alpha, \alpha^2, \alpha^3, \dots, \alpha^{n-1}$.
2. The common ratio is $\alpha$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [nth-roots-of-unity, power-sum, summation-proof]
- **Source:** nth-roots-power-sum-proof

**Front:**
Derive the sum of $p$-th powers of the $n$-th roots of unity, $\sum_{r=0}^{n-1} \alpha_r^p$, considering whether $n$ divides $p$.

**Hint:**
Use the G.P. sum formula $\frac{1 - (\alpha^p)^n}{1 - \alpha^p}$ when $\alpha^p \neq 1$.

**Solution:**
**Answer:**
1. The sum is $\sum_{r=0}^{n-1} (\alpha^p)^r$.
2. If $n \mid p$, $\alpha^p = 1$, so the sum equals $1 + 1 + \cdots + 1 ($ $n$ times $) = n$.
3. If $n \nmid p$, the G.P. sum gives $\frac{1 - (\alpha^n)^p}{1 - \alpha^p} = \frac{1 - 1}{1 - \alpha^p} = 0$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [nth-roots-of-unity, polynomial-factorization, evaluation]
- **Source:** example-9

**Front:**
How do you evaluate the product $(2 - z_1)(2 - z_2)\cdots(2 - z_7)$, where $z_1, \dots, z_7$ are the non-unity $8$-th roots of unity?

**Hint:**
Use the polynomial expansion $\frac{z^8 - 1}{z - 1} = (z - z_1)(z - z_2)\cdots(z - z_7)$ and substitute $z = 2$.

**Solution:**
**Answer:**
1. Use identity $z^8 - 1 = (z - 1)(z - z_1)\cdots(z - z_7)$.
2. Divide by $(z - 1)$ to get the product of linear factors.
3. Substitute $z = 2$ to obtain $2^8 - 1 = 255$.

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [nth-roots-of-unity, common-roots, hcf]
- **Source:** example-10

**Front:**
What is the rule for finding the number of common roots between the equations $z^{n_1} = 1$ and $z^{n_2} = 1$?

**Hint:**
Consider the condition $n_1\theta = 2k_1\pi$ and $n_2\theta = 2k_2\pi$.

**Solution:**
**Answer:**
1. The number of common roots is exactly $\operatorname{HCF}(n_1, n_2)$.
2. The common roots satisfy $z^{\operatorname{HCF}(n_1, n_2)} = 1$.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [nth-roots-of-unity, geometry, regular-polygon]
- **Source:** nth-roots-geometry

**Front:**
Compare the geometric arrangement of the $3$ cube roots of unity versus the $n$ roots of $z^n = 1$ on the Argand plane.

**Hint:**
Both sets lie on the unit circle; what polygon do their vertices form?

**Solution:**
**Answer:**
1. Cube roots form an inscribed **equilateral triangle** (regular $3$-gon).
2. $n$-th roots form the vertices of a **regular $n$-gon** inscribed in the unit circle $|z| = 1$ with one vertex at $(1, 0)$.

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [nth-roots-of-unity, common-mistakes, zero-root]
- **Source:** common-mistakes-2

**Front:**
Why is it a critical error to divide $z^5 + \bar{z} = 0$ directly by $z$ or $r$ without checking $z = 0$?

**Hint:**
Division by zero discards valid solutions; always test $r = 0$ first.

**Solution:**
**Answer:**
1. $z = 0$ is a valid solution ($0^5 + \bar{0} = 0$).
2. Dividing by $r$ assumes $r > 0$ and misses the origin, reducing the total solution count from $7$ to $6$.

---

## Card 8
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometry, nth-roots-of-unity, regular-polygon]
- **Source:** nth-roots-figure
- **Asset:** assets/complex-fifth-roots.webp

**Front:**
Referring to `assets/complex-fifth-roots.webp`, what do the five equally spaced points on the unit circle represent geometrically?

**Hint:**
Count the points and check their angular separation.

**Solution:**
**Answer:**
1. They represent the five complex $5$-th roots of unity ($z^5 = 1$).
2. They are spaced at equal angular intervals of $\frac{2\pi}{5}$ ($72^\circ$), forming a regular pentagon.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [complex-equations, real-root-substitution, method]
- **Source:** complex-equations-intro-1

**Front:**
What is the standard substitution and separation technique for solving a polynomial equation with complex coefficients that is known to have a real root $\alpha$?

**Hint:**
Substitute $z = \alpha \in \mathbb{R}$ and separate the resulting complex expression into real and imaginary parts.

**Solution:**
**Answer:**
1. Substitute $z = \alpha$.
2. Equate both the real part and the imaginary part of the expression to zero independently (since $\alpha$ and the coefficients' real/imaginary parts are real).

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [complex-equations, polar-substitution, modulus-argument]
- **Source:** complex-equations-intro-2

**Front:**
When solving a complex equation mixing powers like $z^n$ and conjugate $\bar{z}$, what polar substitution is most effective?

**Hint:**
Express $z$ in polar exponential form with radial and angular parts.

**Solution:**
**Answer:**
1. Substitute $z = re^{i\theta}$ (where $r \ge 0$).
2. Use $\bar{z} = re^{-i\theta}$, then equate moduli and match arguments modulo $2\pi$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [complex-equations, conjugate-identities, modulus]
- **Source:** complex-equations-intro-3

**Front:**
State the two foundational conjugate-modulus identity relations used to factor complex equations involving $|z|^2$ and $z\bar{w}$.

**Hint:**
Relate the square of the modulus to the conjugate and product.

**Solution:**
**Answer:**
1. $|z|^2 = z\bar{z}$.
2. $\overline{z_1 z_2} = \bar{z}_1 \bar{z}_2$ and $\overline{z/w} = \bar{z}/\bar{w}$ ($w \neq 0$).

---

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [complex-equations, polar-method, derivation]
- **Source:** example-13-derivation

**Front:**
Outline the derivation steps to find all solutions of $z^5 + \bar{z} = 0$.

**Hint:**
Use $z = re^{i\theta}$, test $r = 0$, and for $r > 0$ equate $r^4 e^{i6\theta} = -1$.

**Solution:**
**Answer:**
1. Substitute $z = re^{i\theta}$ to get $r(r^4 e^{i5\theta} + e^{-i\theta}) = 0$.
2. Case $r = 0 \implies z = 0$ ($1$ solution).
3. Case $r > 0 \implies r^4 = 1 \implies r = 1$, and $6\theta = (2n+1)\pi$ ($6$ solutions). Total = $7$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [complex-equations, real-root, cubic]
- **Source:** example-12

**Front:**
If $z^3 - (3 + i)z + m + 2i = 0$ has a real root $\alpha$ ($m \in \mathbb{R}$), how do you find $\alpha$ and $m$?

**Hint:**
Substitute $z = \alpha$ and set imaginary part to zero first to find $\alpha$.

**Solution:**
**Answer:**
1. Substitute $z = \alpha \in \mathbb{R}$: $(\alpha^3 - 3\alpha + m) + i(-\alpha + 2) = 0$.
2. Imaginary part: $-\alpha + 2 = 0 \implies \alpha = 2$.
3. Real part: $2^3 - 3(2) + m = 0 \implies m = -2$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [complex-equations, extrema, modulus-bounds]
- **Source:** example-14

**Front:**
How do you find the maximum and minimum values of $\left|\frac{2}{3 + ie^{i\theta}}\right|$ for $\theta \in \mathbb{R}$?

**Hint:**
Expand $ie^{i\theta}$ into real and imaginary parts, compute the denominator's modulus in terms of $\sin\theta$, and bound $\sin\theta$.

**Solution:**
**Answer:**
1. Denominator modulus is $|(3 - \sin\theta) + i\cos\theta| = \sqrt{10 - 6\sin\theta}$.
2. Maximize the fraction by minimizing the denominator ($\sin\theta = 1$) to get $M = 1$.
3. Minimize the fraction by maximizing the denominator ($\sin\theta = -1$) to get $m = 1/2$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [complex-equations, conjugate-factoring, jee-level]
- **Source:** example-15

**Front:**
If $|z|^2 w - |w|^2 z = z - w$ for complex numbers $z$ and $w$, what key factored relation proves $z = w$ or $z\bar{w} = 1$?

**Hint:**
Show $\frac{z}{w}$ is real, which implies $\bar{z}w = z\bar{w}$, then factor $z(\bar{z}w - 1) - w(\bar{w}z - 1) = 0$.

**Solution:**
**Answer:**
1. Rearrange to $\frac{z}{w} = \frac{1 + |z|^2}{1 + |w|^2} \in \mathbb{R}$, yielding $\bar{z}w = z\bar{w}$.
2. Substitute $|z|^2 = z\bar{z}$ and $|w|^2 = w\bar{w}$ into the original equation.
3. Factor as $(z\bar{w} - 1)(z - w) = 0$, giving $z = w$ or $z\bar{w} = 1$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [complex-equations, common-mistakes, argument-periodicity]
- **Source:** common-mistakes-3

**Front:**
Why is omitting $+ 2k\pi$ when taking arguments of complex equations (e.g., $\arg(z_1 z_2) = \arg(z_1) + \arg(z_2)$) a dangerous trap?

**Hint:**
Arguments are multi-valued modulo $2\pi$; dropping $2k\pi$ misses valid principal branch solutions.

**Solution:**
**Answer:**
1. Argument addition only holds modulo $2\pi$: $\arg(z_1 z_2) = \arg(z_1) + \arg(z_2) + 2k\pi$.
2. Omitting $2k\pi$ discards valid principal arguments such as negative angles (e.g., $-\frac{7\pi}{8}$).

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [complex-equations, cyclotomic-equations]
- **Source:** example-11

**Front:**
How do you recognize and solve cyclotomic equations like $\left(z + \frac{1}{z}\right)\left(z + \frac{1}{z} + 1\right) = 1$?

**Hint:**
Clear denominators by multiplying by $z^2$ and multiply by $(z - 1)$ to recognize $z^n - 1 = 0$.

**Solution:**
**Answer:**
1. Multiply out to get $z^4 + z^3 + z^2 + z + 1 = 0$.
2. Multiply by $(z - 1)$ to obtain $z^5 - 1 = 0$ ($z^5 = 1$), enabling high-power reduction (e.g., $z^{100} = 1$).

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [complex-equations, argument-relations, jee-level]
- **Source:** example-16

**Front:**
If $(1 - i)z_1 = 2z_2$ and $\arg(z_1 z_2) = \frac{\pi}{2}$, how do you solve for the possible principal values of $\arg(z_2)$?

**Hint:**
Take arguments of both equations, incorporating $2k\pi$ and $2\lambda\pi$, then eliminate $\arg(z_1)$.

**Solution:**
**Answer:**
1. Take arguments: $\arg(z_1) - \frac{\pi}{4} = \arg(z_2) + 2k\pi$ and $\arg(z_1) + \arg(z_2) = \frac{\pi}{2} + 2\lambda\pi$.
2. Subtract equations to get $2\arg(z_2) = \frac{\pi}{4} + 2m\pi \implies \arg(z_2) = \frac{\pi}{8} + m\pi$.
3. Filter for principal range $(-\pi, \pi]$ to get $\frac{\pi}{8}$ and $-\frac{7\pi}{8}$.

---

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [complex-equations, extrema-derivation]
- **Source:** example-14-derivation

**Front:**
Derive the denominator expression used to find the maximum and minimum of $\left|\frac{2}{3 + ie^{i\theta}}\right|$.

**Hint:**
Substitute $e^{i\theta} = \cos\theta + i\sin\theta$ and compute the square root of real part squared plus imaginary part squared.

**Solution:**
**Answer:**
1. Denominator is $3 + i(\cos\theta + i\sin\theta) = (3 - \sin\theta) + i\cos\theta$.
2. Modulus squared: $(3 - \sin\theta)^2 + \cos^2\theta = 9 - 6\sin\theta + \sin^2\theta + \cos^2\theta = 10 - 6\sin\theta$.
3. Take square root to get $\sqrt{10 - 6\sin\theta}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [nth-roots-of-unity, self-test, mcq-practice]
- **Source:** quick-check-2

**Front:**
[Self-Test Quiz Card] What is the number of common roots of the equations $z^{48} = 1$ and $z^{180} = 1$?

**Hint:**
Use the HCF rule for common roots of unity.

**Solution:**
**Answer:**
1. The number of common roots is $\operatorname{HCF}(48, 180)$.
2. Prime factorizations: $48 = 2^4 \times 3$ and $180 = 2^2 \times 3^2 \times 5$.
3. $\operatorname{HCF}(48, 180) = 2^2 \times 3 = 12$.
