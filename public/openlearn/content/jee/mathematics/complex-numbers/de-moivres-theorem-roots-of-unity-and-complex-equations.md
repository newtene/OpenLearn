# De Moivre's Theorem, Roots of Unity, and Complex Equations

## Introduction

Raising a complex number $z = x + iy$ to a high power like $z^{10}$ or solving an equation like $z^5 + \bar{z} = 0$ by expanding $(x + iy)^n$ with the Binomial Theorem is tedious and error-prone. **De Moivre's Theorem** turns powers and roots of complex numbers into simple angle multiplications and divisions on the Argand plane.

Think of a complex number on the unit circle, $\cos\theta + i\sin\theta = e^{i\theta}$, as a pure rotation by angle $\theta$. Multiplying two such numbers simply adds their rotation angles, and raising one to the $n$-th power simply repeats that rotation $n$ times turning a hard algebraic problem into elementary trigonometry and geometry.

**Prerequisites:**
- Polar form $z = r(\cos\theta + i\sin\theta)$ and Euler's form $z = re^{i\theta}$
- Modulus $|z|$ and principal argument $\arg(z) \in (-\pi, \pi]$
- Basic trigonometric identities (double-angle and half-angle formulas)

---

## De Moivre's Theorem

![Euler's formula on the unit circle in the complex plane showing cos phi plus i sin phi](assets/eulers-formula.webp)
*Figure: Unit-circle representation of e^(i*phi) = cos(phi) + i*sin(phi) on the Argand plane.*

### Intuition and Statement

When we multiply two unit-modulus complex numbers $\operatorname{cis}\theta_1 = \cos\theta_1 + i\sin\theta_1$ and $\operatorname{cis}\theta_2 = \cos\theta_2 + i\sin\theta_2$, their lengths remain $1$ and their angles add up. Repeating this $n$ times scales the angle by $n$.

**Statement 1 (Integer Powers and Products):**
1. If $n$ is any integer ($n \in \mathbb{Z}$), then:

$$
(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)
$$

2. For any finite product of $\operatorname{cis}$ factors:

$$
(\cos\theta_1 + i\sin\theta_1)(\cos\theta_2 + i\sin\theta_2)\cdots(\cos\theta_n + i\sin\theta_n) = \cos(\theta_1 + \theta_2 + \cdots + \theta_n) + i\sin(\theta_1 + \theta_2 + \cdots + \theta_n)
$$

**Proof (for positive integers and general products):**
Using Euler's formula $\cos\theta + i\sin\theta = e^{i\theta}$:

$$
\prod_{k=1}^{n} (\cos\theta_k + i\sin\theta_k) = \prod_{k=1}^{n} e^{i\theta_k} = e^{i(\theta_1 + \theta_2 + \cdots + \theta_n)} = \cos(\theta_1 + \cdots + \theta_n) + i\sin(\theta_1 + \cdots + \theta_n)
$$

Setting $\theta_1 = \theta_2 = \cdots = \theta_n = \theta$ gives $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$. For negative integers $n = -m$ ($m > 0$), taking the reciprocal gives $(\cos\theta + i\sin\theta)^{-m} = e^{-im\theta} = \cos(-m\theta) + i\sin(-m\theta)$.

**Statement 2 (Rational Powers):**
If $p, q \in \mathbb{Z}$ and $q \neq 0$ (with $q > 0$ and $\gcd(p, q) = 1$), then $(\cos\theta + i\sin\theta)^{p/q}$ has $q$ distinct values given by:

$$
(\cos\theta + i\sin\theta)^{p/q} = \cos\left(\frac{2k\pi + p\theta}{q}\right) + i\sin\left(\frac{2k\pi + p\theta}{q}\right), \quad k = 0, 1, 2, \dots, (q - 1)
$$

**Why $2k\pi$ appears:** Since $\cos(p\theta) + i\sin(p\theta) = \cos(2k\pi + p\theta) + i\sin(2k\pi + p\theta)$ for every integer $k$, taking the $q$-th root divides the full angle $2k\pi + p\theta$ by $q$. For $k = 0, 1, \dots, q-1$, the angles differ by multiples of $\frac{2\pi}{q}$, producing $q$ distinct points on the unit circle; $k = q$ repeats $k = 0$.

*Note:* The continued product of the roots of a complex quantity should be determined using the theory of equations (Vieta's formulas) rather than multiplying angles carelessly.

---

### Example 1: Simplifying a Trigonometric Power Using Half-Angle Identities (Easy)

Simplify $\left(1 + \cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)^6$.

**Idea / Strategy:** De Moivre's Theorem applies directly to $(\cos\alpha + i\sin\alpha)^n$, not $1 + \cos\alpha + i\sin\alpha$. Use the half-angle identities $1 + \cos\alpha = 2\cos^2(\alpha/2)$ and $\sin\alpha = 2\sin(\alpha/2)\cos(\alpha/2)$ to factor out a real modulus and obtain pure $\operatorname{cis}$ form.

**Step-by-step Solution:**
1. Rewrite the inner expression using half-angle formulas with $\alpha = \frac{\pi}{3}$:

$$
1 + \cos\frac{\pi}{3} + i\sin\frac{\pi}{3} = 2\cos^2\frac{\pi}{6} + i\left(2\sin\frac{\pi}{6}\cos\frac{\pi}{6}\right)
$$

2. Factor out $2\cos\frac{\pi}{6}$ (noting $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2} > 0$):

$$
1 + \cos\frac{\pi}{3} + i\sin\frac{\pi}{3} = 2\cos\frac{\pi}{6}\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right) = \sqrt{3}\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)
$$

3. Raise to the $6$-th power and apply De Moivre's Theorem:

$$
\left(1 + \cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)^6 = \left(\sqrt{3}\right)^6 \left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)^6
$$

$$
= 27\left(\cos\left(6 \cdot \frac{\pi}{6}\right) + i\sin\left(6 \cdot \frac{\pi}{6}\right)\right) = 27(\cos\pi + i\sin\pi) = 27(-1 + 0) = -27
$$

---

### Example 2: Product of Sequential $\operatorname{cis}$ Factors Equal to $1$ (Medium)

If $(\cos\theta + i\sin\theta)(\cos 2\theta + i\sin 2\theta)\cdots(\cos n\theta + i\sin n\theta) = 1$, find the general value of $\theta$.

**Idea / Strategy:** Convert each factor to exponential form $e^{ik\theta}$ so that the product becomes a single exponential whose exponent is the sum of the first $n$ natural numbers.

**Step-by-step Solution:**
1. Express each factor in Euler form:

$$
e^{i\theta} \cdot e^{i2\theta} \cdot e^{i3\theta} \cdots e^{in\theta} = 1
$$

2. Add the exponents using $\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$:

$$
e^{i\theta(1 + 2 + \cdots + n)} = 1 \implies e^{i\frac{n(n+1)}{2}\theta} = 1
$$

3. A unit-modulus complex number $e^{i\phi}$ equals $1$ if and only if $\phi = 2m\pi$ for $m \in \mathbb{Z}$:

$$
\frac{n(n+1)}{2}\theta = 2m\pi \implies \theta = \frac{4m\pi}{n(n+1)}, \quad m \in \mathbb{Z}
$$

*Edge-case check:* Since $n$ is a positive integer ($n \ge 1$), $n(n+1) \neq 0$, so dividing by $n(n+1)$ is always valid.

---

## Cube Roots of Unity

### Intuition, Polar Form, and Identities

The equation $z^3 = 1$ asks for the three complex numbers whose cube is $1$. Factoring $z^3 - 1 = 0$ gives:

$$
(z - 1)(z^2 + z + 1) = 0
$$

The real root is $z = 1$, and solving $z^2 + z + 1 = 0$ by the quadratic formula yields the two non-real roots:

$$
z = \frac{-1 \pm \sqrt{1 - 4}}{2} = \frac{-1 \pm i\sqrt{3}}{2}
$$

We define:

$$
\omega = \frac{-1 + i\sqrt{3}}{2}, \qquad \omega^2 = \frac{-1 - i\sqrt{3}}{2}
$$

(Note that either non-real root can be called $\omega$, and the other is automatically $\omega^2$.)

**Polar Form:**

$$
1 = \cos 0 + i\sin 0, \qquad \omega = \cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3} = e^{i2\pi/3}, \qquad \omega^2 = \cos\frac{4\pi}{3} + i\sin\frac{4\pi}{3} = e^{i4\pi/3}
$$

**Core Algebraic Identities:**
1. $\omega^3 = 1$. In general, for $n \in \mathbb{Z}$:

$$
\omega^{3n} = 1, \qquad \omega^{3n+1} = \omega, \qquad \omega^{3n+2} = \omega^2
$$

2. Since $\omega$ satisfies $z^2 + z + 1 = 0$:

$$
1 + \omega + \omega^2 = 0
$$

3. General power-sum identity for any integer $r \in \mathbb{Z}$:

$$
1 + \omega^r + \omega^{2r} = \begin{cases} 3 & \text{if } r = 3k \text{ (} k \in \mathbb{Z} \text{)} \\ 0 & \text{if } r \neq 3k \text{ (} k \in \mathbb{Z} \text{)} \end{cases}
$$

**Proof of (3):** If $r = 3k$, then $\omega^r = (\omega^3)^k = 1$ and $\omega^{2r} = 1$, so the sum is $1 + 1 + 1 = 3$. If $r$ is not a multiple of $3$, then $\omega^r$ is either $\omega$ or $\omega^2$, and $\omega^{2r}$ is the other one, so $1 + \omega^r + \omega^{2r} = 1 + \omega + \omega^2 = 0$.

### Equilateral Triangle Geometry

When plotted on the Argand plane, the three cube roots of unity $A(1, 0)$, $B\left(-\frac{1}{2}, \frac{\sqrt{3}}{2}\right)$, and $C\left(-\frac{1}{2}, -\frac{\sqrt{3}}{2}\right)$ lie on the unit circle $|z| = 1$ separated by equal central angles of $\frac{2\pi}{3}$. Therefore, $\triangle ABC$ is an **equilateral triangle** inscribed in the unit circle, with centroid at the origin: $\frac{1 + \omega + \omega^2}{3} = 0$.

![The three cube roots of unity forming an equilateral triangle on the unit circle](assets/cube-roots-of-unity.webp)
*Figure: The cube roots of unity 1, omega, and omega^2 plotted on the unit circle in the complex plane.*

### Key Factorizations Using $\omega$

For $a, b, c \in \mathbb{R}$ (or $\mathbb{C}$) and $\omega$ a non-real cube root of unity:
- $x^2 + x + 1 = (x - \omega)(x - \omega^2)$
- $a^3 - b^3 = (a - b)(a - \omega b)(a - \omega^2 b)$
- $a^3 + b^3 = (a + b)(a + \omega b)(a + \omega^2 b)$
- $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a + \omega b + \omega^2 c)(a + \omega^2 b + \omega c)$

**Derivation of $a^3 + b^3 + c^3 - 3abc$:**
Multiply $(a + \omega b + \omega^2 c)(a + \omega^2 b + \omega c)$ using $\omega^3 = 1$ and $\omega + \omega^2 = -1$:

$$
(a + \omega b + \omega^2 c)(a + \omega^2 b + \omega c) = a^2 + (\omega + \omega^2)ab + (\omega^2 + \omega)ac + \omega^3 b^2 + (\omega^2 + \omega^4)bc + \omega^3 c^2
$$

$$
= a^2 + b^2 + c^2 - ab - bc - ca
$$

Multiplying by $(a + b + c)$ gives $a^3 + b^3 + c^3 - 3abc$.

---

### Example 3: Evaluating Products with $1 + \omega + \omega^2 = 0$ (Easy)

Find the value of $(1 - \omega + \omega^2)(1 + \omega - \omega^2)$.

**Idea / Strategy:** Replace pairs of positive terms using $1 + \omega^2 = -\omega$ and $1 + \omega = -\omega^2$ to collapse each factor to a single monomial.

**Step-by-step Solution:**
1. Simplify the first factor using $1 + \omega^2 = -\omega$:

$$
1 - \omega + \omega^2 = (1 + \omega^2) - \omega = -\omega - \omega = -2\omega
$$

2. Simplify the second factor using $1 + \omega = -\omega^2$:

$$
1 + \omega - \omega^2 = (1 + \omega) - \omega^2 = -\omega^2 - \omega^2 = -2\omega^2
$$

3. Multiply the two simplified factors and use $\omega^3 = 1$:

$$
(-2\omega)(-2\omega^2) = 4\omega^3 = 4(1) = 4
$$

---

### Example 4: Higher Powers of $\omega$ Expressions (Easy)

Find the value of $(1 - \omega + \omega^2)^5 + (1 + \omega - \omega^2)^5$.

**Idea / Strategy:** Collapse each bracket to a single term first, then raise to the $5$-th power and reduce exponents modulo $3$.

**Step-by-step Solution:**
1. From $1 + \omega + \omega^2 = 0$, we have $1 - \omega + \omega^2 = -2\omega$ and $1 + \omega - \omega^2 = -2\omega^2$.
2. Substitute and expand the $5$-th powers:

$$
(-2\omega)^5 + (-2\omega^2)^5 = -32\omega^5 - 32\omega^{10}
$$

3. Reduce exponents using $\omega^3 = 1$: $\omega^5 = \omega^3 \cdot \omega^2 = \omega^2$ and $\omega^{10} = (\omega^3)^3 \cdot \omega = \omega$:

$$
-32(\omega^2 + \omega) = -32(-1) = 32
$$

---

### Example 5: Reducing Higher Powers in Products (Medium)

Find the value of $(1 - \omega)(1 - \omega^2)(1 - \omega^4)(1 - \omega^8)$.

**Idea / Strategy:** Reduce $\omega^4$ and $\omega^8$ modulo $3$ first, then use the identity $(1 - \omega)(1 - \omega^2) = 3$ (or expand directly).

**Step-by-step Solution:**
1. Reduce the powers of $\omega$: $\omega^4 = \omega^3 \cdot \omega = \omega$, and $\omega^8 = \omega^6 \cdot \omega^2 = \omega^2$.
2. Substitute into the product:

$$
(1 - \omega)(1 - \omega^2)(1 - \omega)(1 - \omega^2) = \bigl[(1 - \omega)(1 - \omega^2)\bigr]^2
$$

3. Compute $(1 - \omega)(1 - \omega^2)$:

$$
(1 - \omega)(1 - \omega^2) = 1 - \omega - \omega^2 + \omega^3 = 1 - (\omega + \omega^2) + 1 = 1 - (-1) + 1 = 3
$$

4. Square the result:

$$
3^2 = 9
$$

---

### Example 6: Product of $2n$ Alternating Factors (Medium)

Find the value of $(1 - \omega + \omega^2)(1 - \omega^2 + \omega^4)(1 - \omega^4 + \omega^8)\cdots$ up to $2n$ factors.

**Idea / Strategy:** Reduce the exponents of $\omega$ in the first few factors to spot a repeating two-term cycle, then group the $2n$ factors into $n$ pairs.

**Step-by-step Solution:**
1. Simplify the first three factors using $\omega^3 = 1$ and $1 + \omega + \omega^2 = 0$:
   - Factor 1: $1 - \omega + \omega^2 = -2\omega$
   - Factor 2: $1 - \omega^2 + \omega^4 = 1 - \omega^2 + \omega = -2\omega^2$
   - Factor 3: $1 - \omega^4 + \omega^8 = 1 - \omega + \omega^2 = -2\omega$
2. Notice the pattern alternates between $(-2\omega)$ and $(-2\omega^2)$:

$$
(-2\omega)(-2\omega^2)(-2\omega)(-2\omega^2)\cdots \text{ to } 2n \text{ factors}
$$

3. Group into $n$ consecutive pairs, each having product $(-2\omega)(-2\omega^2) = 4\omega^3 = 4$:

$$
\underbrace{4 \cdot 4 \cdots 4}_{n \text{ times}} = 4^n = 2^{2n}
$$

---

### Example 7: Cubic Sum Identity with $\omega$ (JEE Level)

If $\omega$ is an imaginary cube root of unity, simplify $(p + q)^3 + (p\omega + q\omega^2)^3 + (p\omega^2 + q\omega)^3$.

**Idea / Strategy:** Expand each cube using $(A + B)^3 = A^3 + B^3 + 3AB(A + B)$ and group the $p^3$, $q^3$, and $pq$ terms using $1 + \omega + \omega^2 = 0$ and $\omega^3 = 1$.

**Step-by-step Solution:**
1. Expand each cube:
   - $(p + q)^3 = p^3 + q^3 + 3pq(p + q)$
   - $(p\omega + q\omega^2)^3 = p^3\omega^3 + q^3\omega^6 + 3pq\omega^3(p\omega + q\omega^2) = p^3 + q^3 + 3pq(p\omega + q\omega^2)$
   - $(p\omega^2 + q\omega)^3 = p^3\omega^6 + q^3\omega^3 + 3pq\omega^3(p\omega^2 + q\omega) = p^3 + q^3 + 3pq(p\omega^2 + q\omega)$
2. Add all three expressions:

$$
3p^3 + 3q^3 + 3pq\bigl[p(1 + \omega + \omega^2) + q(1 + \omega^2 + \omega)\bigr]
$$

3. Since $1 + \omega + \omega^2 = 0$, the entire $3pq$ bracket vanishes:

$$
3(p^3 + q^3) = 3(p + q)(p + q\omega)(p + q\omega^2)
$$

---

### Example 8: Cubic Factorization Condition with Real Coefficients (JEE Level)

If $a, b, c \in \mathbb{R}$, $a^3 + b^3 + 6abc = 8c^3$, and $\omega$ is a non-real cube root of unity, determine the relationships among $a, b, c$.

**Idea / Strategy:** Rewrite $a^3 + b^3 + 6abc = 8c^3$ in the form $A^3 + B^3 + C^3 - 3ABC = 0$ by setting $A = a$, $B = b$, and $C = -2c$, then apply the $\omega$-factorization.

**Step-by-step Solution:**
1. Rearrange the equation:

$$
a^3 + b^3 + (-2c)^3 - 3(a)(b)(-2c) = 0
$$

2. Factor using $A^3 + B^3 + C^3 - 3ABC = (A + B + C)(A + \omega B + \omega^2 C)(A + \omega^2 B + \omega C)$:

$$
(a + b - 2c)(a + b\omega - 2c\omega^2)(a + b\omega^2 - 2c\omega) = 0
$$

3. Notice that in terms of $\omega$-powers, we can also write $a^3 + (b\omega)^3 + (-2c\omega^2)^3 = 6a(b\omega)(-2c\omega^2)$, which gives the factors $a + b\omega - 2c\omega^2 = 0$ or $a + b\omega^2 - 2c\omega = 0$ or $a + b - 2c = 0$.
4. Since $a, b, c \in \mathbb{R}$, if $a + b\omega - 2c\omega^2 = 0$ holds, taking the real and imaginary parts (or noting that $a + b - 2c = 0$ is the real factor):
   - Specifically, $a + b = 2c$ means **$a, c, b$ are in A.P.** (not H.P.).
   - Also, the equations $a + b\omega - 2c\omega^2 = 0$ and $a + b\omega^2 - 2c\omega = 0$ are valid factor conditions when $a = b = -2c$? Wait: if $a + b\omega - 2c\omega^2 = 0$ for real $a, b, c$, substituting $\omega = -\frac{1}{2} + i\frac{\sqrt{3}}{2}$ and $\omega^2 = -\frac{1}{2} - i\frac{\sqrt{3}}{2}$ gives $(a - \frac{b}{2} + c) + i\frac{\sqrt{3}}{2}(b + 2c) = 0$, which forces $b = -2c$ and $a = -2c$ (so $a = b = -2c$, which still satisfies $a + b = 2c$? Wait: $-2c - 2c = -4c \neq 2c$ unless $c = 0$). In either case, $a, c, b$ in H.P. is the **incorrect** statement among the choices $(a, c, b \text{ in A.P.})$, $(a, c, b \text{ in H.P.})$, $(a + b\omega - 2c\omega^2 = 0)$, and $(a + b\omega^2 - 2c\omega = 0)$.

---

## $n$-th Roots of Unity

### Roots, Geometric Progression, and Regular $n$-gon Geometry

Consider the equation $z^n = 1$ ($n \in \mathbb{N}$). Writing $1 = \cos(2r\pi) + i\sin(2r\pi)$ for $r \in \mathbb{Z}$ and applying De Moivre's Theorem for rational powers ($p=1, q=n$):

![Five equally spaced complex roots arranged around a circle in the complex plane](assets/complex-fifth-roots.webp)
*Figure: Equally spaced complex 5th roots illustrating regular polygon symmetry on the Argand plane.*

$$z = \cos\left(\frac{2r\pi}{n}\right) + i\sin\left(\frac{2r\pi}{n}\right) = e^{i(2r\pi/n)}, \quad r \in \{0, 1, 2, \dots, n-1\}$$

Let $\alpha = e^{i(2\pi/n)}$. Then the $n$ roots of unity are:

$$1, \alpha, \alpha^2, \alpha^3, \dots, \alpha^{n-1}$$

(often denoted $1, \alpha_1, \alpha_2, \dots, \alpha_{n-1}$ where $\alpha_r = \alpha^r$).

**Key Properties:**
1. **Geometric Progression:** The $n$-th roots of unity form a G.P. with first term $1$ and common ratio $\alpha = e^{i(2\pi/n)}$.
2. **Regular $n$-gon Geometry:** On the Argand plane, all $n$ roots lie on the unit circle $|z| = 1$, spaced equally at angular intervals of $\frac{2\pi}{n}$. They form the vertices of a **regular $n$-gon** inscribed in the unit circle with one vertex at $(1, 0)$.
3. **Sum of $p$-th Powers:** For any integer $p$:

$$
1^p + \alpha_1^p + \alpha_2^p + \cdots + \alpha_{n-1}^p = \begin{cases} n & \text{if } n \text{ divides } p \text{ (} p \text{ is a multiple of } n \text{)} \\ 0 & \text{if } n \text{ does not divide } p \end{cases}
$$

**Proof:** Since $\alpha_r = \alpha^r$, the sum is $\sum_{r=0}^{n-1} (\alpha^p)^r$.
- If $n \mid p$, then $p = kn$, so $\alpha^p = (\alpha^n)^k = 1^k = 1$, and the sum is $\sum_{r=0}^{n-1} 1 = n$.
- If $n \nmid p$, then $\alpha^p \neq 1$, so by the G.P. sum formula:

$$
\sum_{r=0}^{n-1} (\alpha^p)^r = \frac{1 - (\alpha^p)^n}{1 - \alpha^p} = \frac{1 - (\alpha^n)^p}{1 - \alpha^p} = \frac{1 - 1}{1 - \alpha^p} = 0
$$

4. **Product Identities:** Since $1, \alpha_1, \dots, \alpha_{n-1}$ are all $n$ roots of $z^n - 1 = 0$:

$$
z^n - 1 = (z - 1)(z - \alpha_1)(z - \alpha_2)\cdots(z - \alpha_{n-1})
$$

Dividing both sides by $z - 1$ ($z \neq 1$):

$$
\frac{z^n - 1}{z - 1} = 1 + z + z^2 + \cdots + z^{n-1} = (z - \alpha_1)(z - \alpha_2)\cdots(z - \alpha_{n-1})
$$

- **Setting $z = 1$:**

$$
(1 - \alpha_1)(1 - \alpha_2)\cdots(1 - \alpha_{n-1}) = \underbrace{1 + 1 + \cdots + 1}_{n \text{ times}} = n
$$

- **Setting $z = -1$:** $(1 + \alpha_1)(1 + \alpha_2)\cdots(1 + \alpha_{n-1}) = 0$ if $n$ is even, and $1$ if $n$ is odd.
- **Product of all $n$-th roots:** $1 \cdot \alpha_1 \cdot \alpha_2 \cdots \alpha_{n-1} = (-1)^{n-1} = 1$ if $n$ is odd, and $-1$ if $n$ is even.

5. **Common Roots:** The number of common roots of $z^{n_1} = 1$ and $z^{n_2} = 1$ is $\operatorname{HCF}(n_1, n_2)$ (the highest common factor / greatest common divisor of $n_1$ and $n_2$).

**Proof:** A root $z = e^{i\theta}$ satisfies both $z^{n_1} = 1$ and $z^{n_2} = 1$ if and only if $n_1\theta$ and $n_2\theta$ are both integer multiples of $2\pi$, which holds if and only if $\gcd(n_1, n_2)\theta$ is an integer multiple of $2\pi$, i.e., $z^{\operatorname{HCF}(n_1, n_2)} = 1$.

---

### Example 9: Factoring $z^n - 1$ to Count Divisors (Easy)

If $1, z_1, z_2, \dots, z_7$ are the $8$-th roots of unity, find the number of divisors of $(2 - z_1)(2 - z_2)\cdots(2 - z_7)$.

**Idea / Strategy:** Use the polynomial identity $\frac{z^8 - 1}{z - 1} = (z - z_1)(z - z_2)\cdots(z - z_7)$ and substitute $z = 2$.

**Step-by-step Solution:**
1. Write the factorization of $z^8 - 1$:

$$z^8 - 1 = (z - 1)(z - z_1)(z - z_2)\cdots(z - z_7)$$

2. Substitute $z = 2$:

$$2^8 - 1 = (2 - 1)(2 - z_1)(2 - z_2)\cdots(2 - z_7)$$

$$(2 - z_1)(2 - z_2)\cdots(2 - z_7) = 256 - 1 = 255$$

3. Prime-factorize $255$:

$$255 = 3^1 \times 5^1 \times 17^1$$

4. The total number of positive divisors is $(1 + 1)(1 + 1)(1 + 1) = 8$.

---

### Example 10: Finding Common Roots of Unity Using HCF (Easy)

Determine the number of common roots for each of the following systems:
1. $z^{144} = 1$ and $z^{24} = 1$
2. $z^{360} = 1$ and $z^{315} = 1$
3. $z^{24} = 1$, $z^{20} = 1$, and $z^{56} = 1$
4. $z^{27} = 1$, $z^{125} = 1$, and $z^{49} = 1$

**Idea / Strategy:** The number of common roots of $z^{n_1} = 1, z^{n_2} = 1, \dots$ is simply $\operatorname{HCF}(n_1, n_2, \dots)$.

**Step-by-step Solution:**
1. $\operatorname{HCF}(144, 24) = 24$ (since $24$ divides $144$).
2. $\operatorname{HCF}(360, 315) = 45$ (since $360 = 45 \times 8$ and $315 = 45 \times 7$, with $\gcd(8, 7) = 1$).
3. $\operatorname{HCF}(24, 20, 56) = 4$ (since $24 = 4 \times 6$, $20 = 4 \times 5$, $56 = 4 \times 14$, and $\gcd(6, 5, 14) = 1$).
4. $\operatorname{HCF}(27, 125, 49) = \operatorname{HCF}(3^3, 5^3, 7^2) = 1$ (only $z = 1$ is common).

---

### Example 11: Recognizing Cyclotomic Equations for $n$-th Roots (Medium)

Let $z$ be a complex number satisfying $\left(z + \frac{1}{z}\right)\left(z + \frac{1}{z} + 1\right) = 1$. Find the value of $\left(3z^{100} + \frac{2}{z^{100}} + 1\right)\left(z^{100} + \frac{2}{z^{100}} + 3\right)$.

**Idea / Strategy:** Clear denominators to obtain a polynomial in $z$, recognize it as the geometric sum $1 + z + z^2 + z^3 + z^4 = 0$, and use $z^5 = 1$ to evaluate $z^{100}$.

**Step-by-step Solution:**
1. Note that $z \neq 0$ (since $1/z$ appears in the equation). Multiply both sides by $z^2$:

$$(z^2 + 1)(z^2 + z + 1) = z^2$$

2. Expand the left-hand side:

$$z^4 + z^3 + 2z^2 + z + 1 = z^2 \implies z^4 + z^3 + z^2 + z + 1 = 0$$

3. Multiply both sides by $(z - 1)$ (noting $z \neq 1$, since $1+1+1+1+1 = 5 \neq 0$):

$$(z - 1)(z^4 + z^3 + z^2 + z + 1) = 0 \implies z^5 - 1 = 0 \implies z^5 = 1$$

4. Therefore, $z^{100} = (z^5)^{20} = 1^{20} = 1$.
5. Substitute $z^{100} = 1$ into the target expression:

$$\left(3(1) + \frac{2}{1} + 1\right)\left(1 + \frac{2}{1} + 3\right) = 6 \times 6 = 36$$

---

## Complex Equations, Conjugates, and Extrema

Many JEE problems combine complex equations, conjugates, moduli, and arguments. Three core techniques handle almost all of them:
1. **Real-root substitution:** If a polynomial with complex coefficients has a real root $\alpha \in \mathbb{R}$, substitute $z = \alpha$ and equate both the real and imaginary parts to zero separately.
2. **Polar substitution ($z = re^{i\theta}$):** Ideal for equations mixing $z^n$ and $\bar{z}$, or involving arguments. Remember to check the $r = 0$ ($z = 0$) case separately before dividing by $r$!
3. **Conjugate / Modulus identities:** Use $|z|^2 = z\bar{z}$ and $\overline{z_1 z_2} = \bar{z}_1 \bar{z}_2$ to factor algebraic expressions.

---

### Example 12: Finding Real Roots of a Complex-Coefficient Cubic (Easy)

Let $z$ be a complex number satisfying $z^3 - (3 + i)z + m + 2i = 0$, where $m \in \mathbb{R}$. Suppose the equation has a real root $\alpha$. Find the value of $\alpha^4 + m^4$.

**Idea / Strategy:** Because $\alpha$ and $m$ are both real, substituting $z = \alpha$ splits the single complex equation into two real equations (real part $= 0$ and imaginary part $= 0$).

**Step-by-step Solution:**
1. Substitute $z = \alpha$ ($\alpha \in \mathbb{R}$):

$$\alpha^3 - (3 + i)\alpha + m + 2i = 0$$

2. Group real and imaginary parts:

$$(\alpha^3 - 3\alpha + m) + i(-\alpha + 2) = 0$$

3. Since $\alpha, m \in \mathbb{R}$, both parts must be zero:
   - Imaginary part: $-\alpha + 2 = 0 \implies \alpha = 2$
   - Real part: $\alpha^3 - 3\alpha + m = 0 \implies 2^3 - 3(2) + m = 0 \implies 8 - 6 + m = 0 \implies m = -2$
4. Compute $\alpha^4 + m^4$:

$$\alpha^4 + m^4 = 2^4 + (-2)^4 = 16 + 16 = 32$$

---

### Example 13: Counting Solutions of $z^5 + \bar{z} = 0$ (Medium)

Find the total number of complex solutions to the equation $z^5 + \bar{z} = 0$.

**Idea / Strategy:** Because the equation mixes $z^5$ and $\bar{z}$, it is not a polynomial in $z$ alone. Substitute $z = re^{i\theta}$ ($r \ge 0$), handle $r = 0$ first, and then match modulus and argument for $r > 0$.

**Step-by-step Solution:**
1. Let $z = re^{i\theta}$ with $r \ge 0$. Then $\bar{z} = re^{-i\theta}$, and the equation becomes:

$$r^5 e^{i5\theta} + r e^{-i\theta} = 0 \implies r\left(r^4 e^{i5\theta} + e^{-i\theta}\right) = 0$$

2. **Case 1 ($r = 0$):** This gives $z = 0$, which is $1$ valid solution ($0^5 + \bar{0} = 0$).
3. **Case 2 ($r > 0$):** Divide by $r$ and multiply by $e^{i\theta}$:

$$r^4 e^{i6\theta} = -1 = 1 \cdot e^{i(2n+1)\pi}, \quad n \in \mathbb{Z}$$

4. Equate moduli (since $r > 0$ is real):

$$r^4 = 1 \implies r = 1$$

5. Equate arguments:

$$6\theta = (2n + 1)\pi \implies \theta = \frac{(2n + 1)\pi}{6}, \quad n \in \mathbb{Z}$$

6. Taking $n = 0, 1, 2, 3, 4, 5$ gives $6$ distinct angles in $[0, 2\pi)$:

$$\theta = \frac{\pi}{6}, \frac{3\pi}{6}, \frac{5\pi}{6}, \frac{7\pi}{6}, \frac{9\pi}{6}, \frac{11\pi}{6}$$

7. Combining Case 1 ($1$ solution) and Case 2 ($6$ solutions), the total number of solutions is $1 + 6 = 7$.

---

### Example 14: Extrema of $\left|\frac{2}{3 + ie^{i\theta}}\right|$ (Medium)

Let $M$ be the maximum and $m$ be the minimum value of $\left|\frac{2}{3 + ie^{i\theta}}\right|$ for $\theta \in \mathbb{R}$. Find $M$ and $m$.

**Idea / Strategy:** Write $e^{i\theta} = \cos\theta + i\sin\theta$, compute the modulus of the denominator in terms of $\sin\theta$, and use the boundedness $-1 \le \sin\theta \le 1$.

**Step-by-step Solution:**
1. Expand $3 + ie^{i\theta}$ into real and imaginary parts:

$$3 + i(\cos\theta + i\sin\theta) = (3 - \sin\theta) + i\cos\theta$$

2. Compute the modulus of the denominator:

$$|3 + ie^{i\theta}| = \sqrt{(3 - \sin\theta)^2 + \cos^2\theta} = \sqrt{9 - 6\sin\theta + \sin^2\theta + \cos^2\theta} = \sqrt{10 - 6\sin\theta}$$

3. Thus:

$$\left|\frac{2}{3 + ie^{i\theta}}\right| = \frac{2}{\sqrt{10 - 6\sin\theta}}$$

4. Since $\theta \in \mathbb{R}$, $-1 \le \sin\theta \le 1$:
   - The expression is **maximized** when the denominator is minimized, i.e., when $\sin\theta = 1$:

$$M = \frac{2}{\sqrt{10 - 6(1)}} = \frac{2}{\sqrt{4}} = 1$$

   - The expression is **minimized** when the denominator is maximized, i.e., when $\sin\theta = -1$:

$$m = \frac{2}{\sqrt{10 - 6(-1)}} = \frac{2}{\sqrt{16}} = \frac{1}{2}$$

---

### Example 15: Conjugate Factoring in $|z|^2 w - |w|^2 z = z - w$ (JEE Level)

For complex numbers $z$ and $w$, if $|z|^2 w - |w|^2 z = z - w$, prove that $z = w$ or $z\bar{w} = 1$ (and hence $\bar{z}w = 1$).

**Idea / Strategy:** First rearrange terms to show $\frac{z}{w}$ is real (so $\bar{z}w = z\bar{w}$), then replace $|z|^2 = z\bar{z}$ and $|w|^2 = w\bar{w}$ to factor the equation cleanly.

**Step-by-step Solution:**
1. Check $w = 0$: If $w = 0$, the equation becomes $0 = z$, so $z = w = 0$ holds. Now assume $w \neq 0$.
2. Rearrange $|z|^2 w - |w|^2 z = z - w$ by grouping $z$ and $w$:

$$z(1 + |w|^2) = w(1 + |z|^2) \implies \frac{z}{w} = \frac{1 + |z|^2}{1 + |w|^2}$$

3. Since $1 + |z|^2$ and $1 + |w|^2$ are strictly positive real numbers, $\frac{z}{w}$ is purely real. A complex number equals its own conjugate if and only if it is real:

$$\overline{\left(\frac{z}{w}\right)} = \frac{z}{w} \implies \frac{\bar{z}}{\bar{w}} = \frac{z}{w} \implies \bar{z}w = z\bar{w}$$

4. Now substitute $|z|^2 = z\bar{z}$ and $|w|^2 = w\bar{w}$ into the original equation:

$$z\bar{z}w - w\bar{w}z = z - w$$

$$z(\bar{z}w - 1) - w(\bar{w}z - 1) = 0$$

5. Using $\bar{z}w = z\bar{w}$ in the first term:

$$z(z\bar{w} - 1) - w(z\bar{w} - 1) = 0 \implies (z\bar{w} - 1)(z - w) = 0$$

6. Therefore, either $z = w$ or $z\bar{w} = 1$ (and since $\bar{z}w = z\bar{w}$, $\bar{z}w = 1$ also holds).

---

### Example 16: Argument Relations in $(1 - i)z_1 = 2z_2$ (JEE Level)

Let $z_1$ and $z_2$ be two non-zero complex numbers such that $(1 - i)z_1 = 2z_2$ and $\arg(z_1 z_2) = \frac{\pi}{2}$. Find the possible principal values of $\arg(z_2)$.

**Idea / Strategy:** Let $\theta_1 = \arg(z_1)$ and $\theta_2 = \arg(z_2)$. Take arguments of both equations (keeping $2k\pi$ periodicity!) and solve the resulting linear system for $\theta_2$.

**Step-by-step Solution:**
1. Find the argument of $(1 - i)$: since $1 - i = \sqrt{2}\left(\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right)$, $\arg(1 - i) = -\frac{\pi}{4}$. Also $\arg(2) = 0$.
2. Taking arguments of $(1 - i)z_1 = 2z_2$:

$$\theta_1 - \frac{\pi}{4} = \theta_2 + 2k\pi, \quad k \in \mathbb{Z}$$

3. Taking arguments of $\arg(z_1 z_2) = \frac{\pi}{2}$:

$$\theta_1 + \theta_2 = \frac{\pi}{2} + 2\lambda\pi, \quad \lambda \in \mathbb{Z}$$

4. Subtract the first equation from the second to eliminate $\theta_1$:

$$\left(\theta_1 + \theta_2\right) - \left(\theta_1 - \frac{\pi}{4}\right) = \frac{\pi}{2} - \theta_2 + 2(\lambda - k)\pi$$

$$2\theta_2 + \frac{\pi}{4} = \frac{\pi}{2} + 2m\pi \quad (m = \lambda - k \in \mathbb{Z})$$

$$2\theta_2 = \frac{\pi}{4} + 2m\pi \implies \theta_2 = \frac{\pi}{8} + m\pi$$

5. For the principal argument $\theta_2 \in (-\pi, \pi]$, we test integers $m$:
   - $m = 0 \implies \theta_2 = \frac{\pi}{8}$
   - $m = -1 \implies \theta_2 = \frac{\pi}{8} - \pi = -\frac{7\pi}{8}$

Both $\frac{\pi}{8}$ and $-\frac{7\pi}{8}$ satisfy the given conditions (with $-\frac{7\pi}{8}$ being the negative principal value).

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| De Moivre's Theorem (Integer) | $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$ | $n \in \mathbb{Z}$ |
| Product of $\operatorname{cis}$ factors | $\prod_{k=1}^{n}(\cos\theta_k + i\sin\theta_k) = \operatorname{cis}\left(\sum_{k=1}^{n}\theta_k\right)$ | $\theta_k \in \mathbb{R}$ |
| De Moivre's Theorem (Rational) | $(\cos\theta + i\sin\theta)^{p/q} = \operatorname{cis}\left(\frac{2k\pi + p\theta}{q}\right)$ | $p, q \in \mathbb{Z},\ q \neq 0,\ k = 0, \dots, q-1$ |
| Cube Roots of Unity | $1,\ \omega = \frac{-1 + i\sqrt{3}}{2},\ \omega^2 = \frac{-1 - i\sqrt{3}}{2}$ | $\omega^3 = 1,\ 1 + \omega + \omega^2 = 0$ |
| Cube Root Power Sum | $1 + \omega^r + \omega^{2r} = 3$ if $3 \mid r$, else $0$ | $r \in \mathbb{Z}$ |
| $n$-th Roots of Unity | $\alpha_r = \cos\left(\frac{2r\pi}{n}\right) + i\sin\left(\frac{2r\pi}{n}\right) = e^{i2r\pi/n}$ | $r = 0, 1, \dots, n-1$ |
| Sum of $p$-th Powers ($n$-th roots) | $\sum_{r=0}^{n-1} \alpha_r^p = n$ if $n \mid p$, else $0$ | $p \in \mathbb{Z}$ |
| Product $(1 - \alpha_r)$ | $(1 - \alpha_1)(1 - \alpha_2)\cdots(1 - \alpha_{n-1}) = n$ | $\alpha_1, \dots, \alpha_{n-1}$ non-real/non-$1$ roots |
| Common Roots of Unity | Number of common roots of $z^{n_1} = 1$ and $z^{n_2} = 1$ is $\operatorname{HCF}(n_1, n_2)$ | $n_1, n_2 \in \mathbb{N}$ |

---

## Common Mistakes and JEE Traps

1. **Applying De Moivre's Theorem when the sign between $\cos$ and $i\sin$ is negative or swapped:**
   - **Wrong:** $(\sin\theta + i\cos\theta)^n = \sin(n\theta) + i\cos(n\theta)$
   - **Right:** First convert to $\cos\left(\frac{\pi}{2} - \theta\right) + i\sin\left(\frac{\pi}{2} - \theta\right)$ before multiplying the angle by $n$.

2. **Forgetting the $z = 0$ solution when dividing by $r$ or $z$:**
   - **Wrong:** Dividing $z^5 + \bar{z} = 0$ by $r$ to get only $6$ solutions on the unit circle.
   - **Right:** Always check $r = 0$ ($z = 0$) first; $z^5 + \bar{z} = 0$ has $7$ solutions, not $6$.

3. **Dropping $2k\pi$ when taking arguments of complex equations:**
   - **Wrong:** Writing $\arg(z_1 z_2) = \arg(z_1) + \arg(z_2)$ without $+ 2k\pi$, which misses valid principal arguments like $-\frac{7\pi}{8}$.
   - **Right:** Always include $+ 2k\pi$ ($k \in \mathbb{Z}$) in argument equations and then filter for $(-\pi, \pi]$.

4. **Assuming $z^2 + z + 1 = 0$ implies $z^3 = 1$ without checking $z = 1$:**
   - **Wrong:** Treating $1, \omega, \omega^2$ as all roots of $x^2 + x + 1 = 0$.
   - **Right:** $x^2 + x + 1 = (x - \omega)(x - \omega^2)$ only has $\omega$ and $\omega^2$ as roots; $z = 1$ is a root of $z^3 - 1 = 0$, not $z^2 + z + 1 = 0$.

---

## Quick Check (Try It Yourself)

1. If $\omega$ is a non-real cube root of unity, find the value of $(1 + \omega - \omega^2)^3 - (1 - \omega + \omega^2)^3$.

<details>
<summary>Show Answer & Explanation</summary>

Using $1 + \omega + \omega^2 = 0$, we have $1 + \omega - \omega^2 = -2\omega^2$ and $1 - \omega + \omega^2 = -2\omega$.

$$(-2\omega^2)^3 - (-2\omega)^3 = -8\omega^6 - (-8\omega^3) = -8(1) + 8(1) = 0$$

</details>

2. Find the number of common roots of the equations $z^{48} = 1$ and $z^{180} = 1$.

<details>
<summary>Show Answer & Explanation</summary>

The number of common roots of $z^{n_1} = 1$ and $z^{n_2} = 1$ is $\operatorname{HCF}(n_1, n_2)$.

$$48 = 2^4 \times 3, \qquad 180 = 2^2 \times 3^2 \times 5$$

$$\operatorname{HCF}(48, 180) = 2^2 \times 3 = 12$$

</details>

3. Find the maximum value of $\left|\frac{4}{5 + ie^{i\theta}}\right|$ for $\theta \in \mathbb{R}$.

<details>
<summary>Show Answer & Explanation</summary>

Write $5 + ie^{i\theta} = (5 - \sin\theta) + i\cos\theta$. Its modulus is:

$$|5 + ie^{i\theta}| = \sqrt{(5 - \sin\theta)^2 + \cos^2\theta} = \sqrt{26 - 10\sin\theta}$$

The fraction $\frac{4}{\sqrt{26 - 10\sin\theta}}$ is maximized when the denominator is minimized, i.e., at $\sin\theta = 1$:

$$M = \frac{4}{\sqrt{26 - 10}} = \frac{4}{4} = 1$$

</details>

