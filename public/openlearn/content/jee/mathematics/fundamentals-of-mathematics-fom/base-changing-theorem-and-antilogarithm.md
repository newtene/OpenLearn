## Introduction

Suppose you know how to calculate logarithms to base $10$ using a standard table or calculator, but a JEE problem asks you to evaluate $\log_5 3$ or simplify $81^{1/\log_5 3}$. Or suppose an equation mixes $\log_2 x$, $\log_4 x$, and $\log_8 x$ in the same expression. Without a way to translate between bases, you would be stuck.

Think of the **Base Changing Theorem** like currency conversion. If you want to compare the value of Japanese yen to British pounds, you can convert both into a common currency say, US dollars and take their ratio. In the exact same way, the logarithm of a number $m$ to base $b$ can be expressed as the ratio of the logarithms of $m$ and $b$ in **any** convenient common base $a$.

Before diving into this lesson, make sure you are comfortable with:
- The **definition of a logarithm**: $\log_a N = x \iff a^x = N$ (for $a > 0$, $a \neq 1$, $N > 0$).
- The **Fundamental Logarithmic Identity**: $a^{\log_a N} = N$.
- The **principal properties**: $\log_a(mn) = \log_a m + \log_a n$, $\log_a\left(\frac{m}{n}\right) = \log_a m - \log_a n$, and $\log_a(m^x) = x\log_a m$.

---

## Base Changing Theorem

In plain English, the Base Changing Theorem states that the **quotient of the logarithms of two numbers is independent of their common base**.

$$
\log_b m = \frac{\log_a m}{\log_a b}
$$

where $a > 0$, $a \neq 1$, $b > 0$, $b \neq 1$, and $m > 0$.

### Step-by-Step Proof

Let $\log_b m = x$. By the definition of a logarithm:

$$
b^x = m
$$

Taking the logarithm of both sides to any valid base $a$ ($a > 0$, $a \neq 1$):

$$
\log_a(b^x) = \log_a m
$$

Using the power property $\log_a(b^x) = x \log_a b$:

$$
x \log_a b = \log_a m
$$

Since $b \neq 1$, we have $\log_a b \neq 0$, so we can divide both sides by $\log_a b$:

$$
x = \frac{\log_a m}{\log_a b}
$$

Substituting $x = \log_b m$ back gives:

$$
\log_b m = \frac{\log_a m}{\log_a b}
$$

### Reciprocal Base Property

Setting $m = a$ in the Base Changing Theorem gives a crucial special case:

$$
\log_b a = \frac{\log_a a}{\log_a b} = \frac{1}{\log_a b}
$$

Multiplying both sides by $\log_a b$ yields:

$$
\log_b a \times \log_a b = 1
$$

where $a > 0, a \neq 1, b > 0, b \neq 1$. Notice that swapping the argument and the base of a logarithm simply takes its **reciprocal**.

### Example 1: Evaluating a Product of Reciprocal-Base Logarithms

Find the value of $\log_2 5 \times \log_5 8$.

**Idea / Strategy:** Change both logarithms to a common base (or use the Base Changing Theorem directly) so that matching terms cancel out.

Using $\log_b m = \frac{\log_{10} m}{\log_{10} b}$ (or any common base $a > 0, a \neq 1$):

$$
\log_2 5 \times \log_5 8 = \frac{\log 5}{\log 2} \times \frac{\log 8}{\log 5}
$$

Cancel $\log 5$ from the numerator and denominator (valid since $5 \neq 1$, so $\log 5 \neq 0$):

$$
= \frac{\log 8}{\log 2} = \log_2 8
$$

Since $8 = 2^3$, we get:

$$
\log_2(2^3) = 3 \log_2 2 = 3
$$

### Example 2: Logarithmic Identity in a Right-Angled Triangle

If in a right-angled triangle, $a$ and $b$ are the lengths of the sides and $c$ is the length of the hypotenuse, with $c - b \neq 1$ and $c + b \neq 1$, show that:

![Right-angled triangle with legs a and b and hypotenuse c](assets/right-triangle-abc-svg.webp)
*Figure: Right-angled triangle with legs a and b and hypotenuse c, satisfying c^2 = a^2 + b^2.*

$$
\log_{c+b} a + \log_{c-b} a = 2 \log_{c+b} a \times \log_{c-b} a
$$

**Idea / Strategy:** The two logarithms on the left have different bases ($c + b$ and $c - b$) but the **same argument** ($a$). Use the reciprocal base property $\log_x a = \frac{1}{\log_a x}$ to bring them to the common base $a$, then apply the Pythagorean theorem $c^2 - b^2 = a^2$.

First, check the domain: in a right-angled triangle with hypotenuse $c$ and legs $a, b$, we have $a > 0$, $b > 0$, $c > b \implies c - b > 0$, and $c + b > 0$. We are also given $c - b \neq 1$ and $c + b \neq 1$. (If $a = 1$, both sides are $0$ and the identity holds trivially; for $a \neq 1$, $\log_a(c+b)$ and $\log_a(c-b)$ are well-defined and nonzero.)

By the Pythagorean theorem:

$$
c^2 = a^2 + b^2 \implies c^2 - b^2 = a^2
$$

Now rewrite the left-hand side using $\log_x a = \frac{1}{\log_a x}$:

$$
\text{LHS} = \frac{1}{\log_a(c + b)} + \frac{1}{\log_a(c - b)}
$$

Take the common denominator:

$$
\text{LHS} = \frac{\log_a(c - b) + \log_a(c + b)}{\log_a(c + b) \times \log_a(c - b)}
$$

Combine the numerator using $\log_a m + \log_a n = \log_a(mn)$:

$$
\text{LHS} = \frac{\log_a\big((c + b)(c - b)\big)}{\log_a(c + b) \times \log_a(c - b)} = \frac{\log_a(c^2 - b^2)}{\log_a(c + b) \times \log_a(c - b)}
$$

Substitute $c^2 - b^2 = a^2$:

$$
\text{LHS} = \frac{\log_a(a^2)}{\log_a(c + b) \times \log_a(c - b)} = \frac{2}{\log_a(c + b) \times \log_a(c - b)}
$$

Using $\frac{1}{\log_a x} = \log_x a$ again on each factor in the denominator:

$$
\text{LHS} = 2 \log_{c+b} a \times \log_{c-b} a = \text{RHS}
$$

### Example 3: Cyclic Logarithmic Equation with Three Variables

If $a, b, c$ are distinct positive real numbers different from $1$ such that:

$$
(\log_b a \times \log_c a - \log_a a) + (\log_a b \times \log_c b - \log_b b) + (\log_a c \times \log_b c - \log_c c) = 0
$$

then find the value of $abc$.

**Idea / Strategy:** Replace $\log_a a = \log_b b = \log_c c = 1$, convert every remaining logarithm to a single common base using the Base Changing Theorem, and look for the cubic identity $x^3 + y^3 + z^3 = 3xyz$.

Since $a, b, c > 0$ and $a, b, c \neq 1$, all logarithms are well-defined and nonzero. Using $\log_a a = \log_b b = \log_c c = 1$:

$$
(\log_b a \times \log_c a - 1) + (\log_a b \times \log_c b - 1) + (\log_a c \times \log_b c - 1) = 0
$$

Move the constants to the right-hand side:

$$
\log_b a \times \log_c a + \log_a b \times \log_c b + \log_a c \times \log_b c = 3
$$

Convert all logarithms to a common base (writing $\log x$ for $\log_e x$):

$$
\frac{\log a}{\log b} \times \frac{\log a}{\log c} + \frac{\log b}{\log a} \times \frac{\log b}{\log c} + \frac{\log c}{\log a} \times \frac{\log c}{\log b} = 3
$$

Multiply every term by $\log a \times \log b \times \log c$ (which is nonzero since $a, b, c \neq 1$):

$$
(\log a)^3 + (\log b)^3 + (\log c)^3 = 3 \log a \times \log b \times \log c
$$

Recall the algebraic identity: if $x^3 + y^3 + z^3 - 3xyz = 0$, then either $x + y + z = 0$ or $x = y = z$. Because $a, b, c$ are **distinct**, $\log a, \log b, \log c$ are also distinct ($\log a \neq \log b \neq \log c$). Therefore:

$$
\log a + \log b + \log c = 0
$$

Combine the sum of logarithms into a product:

$$
\log(abc) = 0 = \log 1
$$

Hence:

$$
abc = 1
$$

---

## Exponent-Base Swap and Base Power Formula

Two powerful consequences of the Base Changing Theorem allow you to manipulate exponents and powered bases effortlessly.

### Exponent-Base Swap Property

For $a > 0, c > 0, b > 0, b \neq 1$:

$$
a^{\log_b c} = c^{\log_b a}
$$

**Step-by-Step Proof:**

Take the logarithm to base $b$ on both sides. On the left-hand side:

$$
\log_b\left(a^{\log_b c}\right) = \log_b c \times \log_b a
$$

On the right-hand side:

$$
\log_b\left(c^{\log_b a}\right) = \log_b a \times \log_b c
$$

Since $\log_b c \times \log_b a = \log_b a \times \log_b c$, the logarithms of both sides to base $b$ are equal. Because the logarithmic function is one-to-one, the quantities themselves are equal:

$$
a^{\log_b c} = c^{\log_b a}
$$

### Base Power Formula

If the base itself is raised to a nonzero power $k$, that exponent comes out in front as its **reciprocal**:

$$
\log_{a^k} m = \frac{1}{k} \log_a m
$$

where $a > 0, a \neq 1, m > 0$, and $k \neq 0$.

**Step-by-Step Proof:**

Apply the Base Changing Theorem to convert $\log_{a^k} m$ to base $a$:

$$
\log_{a^k} m = \frac{\log_a m}{\log_a(a^k)} = \frac{\log_a m}{k \log_a a} = \frac{\log_a m}{k \times 1} = \frac{1}{k} \log_a m
$$

### Example 4: Proving $\log_4 18$ is Irrational

Show that $\log_4 18$ is an irrational number.

**Idea / Strategy:** Factor $18 = 3^2 \times 2$ and simplify $\log_4 18$ using the Base Power Formula ($\log_{2^2} = \frac{1}{2}\log_2$), then use proof by contradiction by assuming $\log_2 3$ is rational.

Rewrite $18$ as $3^2 \times 2$:

$$
\log_4 18 = \log_4(3^2 \times 2) = 2\log_4 3 + \log_4 2
$$

Convert each term to base $2$ using $\log_4 x = \frac{\log_2 x}{\log_2 4} = \frac{1}{2}\log_2 x$:

$$
\log_4 18 = 2 \left(\frac{\log_2 3}{\log_2 4}\right) + \frac{1}{\log_2 4} = 2\left(\frac{\log_2 3}{2}\right) + \frac{1}{2} = \log_2 3 + \frac{1}{2}
$$

Suppose, for the sake of contradiction, that $\log_2 3$ is a rational number. Since $\log_2 3 > 0$, we can write:

$$
\log_2 3 = \frac{p}{q}
$$

where $p$ and $q$ are natural numbers ($p, q \in \mathbb{N}$). Converting to exponential form:

$$
3 = 2^{p/q} \implies 3^q = 2^p
$$

However, for any natural numbers $p$ and $q$, $2^p$ is always an even integer while $3^q$ is always an odd integer. An even integer can never equal an odd integer, so this is a contradiction.

Therefore, $\log_2 3$ is irrational. Adding the rational number $\frac{1}{2}$ to an irrational number yields an irrational number, so $\log_4 18$ is irrational.

### Example 5: Evaluating Exponential Sums with Logarithmic Exponents

Evaluate:

$$
81^{1/\log_5 3} + 27^{\log_9 36} + 3^{4/\log_7 9}
$$

**Idea / Strategy:** Use the reciprocal base rule $\frac{1}{\log_b a} = \log_a b$, rewrite all bases as powers of $3$, and apply the Base Power Formula $\log_{3^k} m = \frac{1}{k}\log_3 m$ so that each term collapses via $3^{\log_3 N} = N$.

Evaluate each of the three terms step by step:

1. **First term:** Use $\frac{1}{\log_5 3} = \log_3 5$ and $81 = 3^4$:

$$
81^{1/\log_5 3} = 81^{\log_3 5} = (3^4)^{\log_3 5} = 3^{4 \log_3 5} = 3^{\log_3(5^4)} = 5^4 = 625
$$

2. **Second term:** Write $27 = 3^3$ and $9 = 3^2$, then apply the Base Power Formula $\log_{3^2} 36 = \frac{1}{2}\log_3 36$:

$$
27^{\log_9 36} = (3^3)^{\log_{3^2} 36} = 3^{3 \times \frac{1}{2} \log_3 36} = 3^{\log_3(36^{3/2})} = 36^{3/2} = (6^2)^{3/2} = 6^3 = 216
$$

3. **Third term:** Use $\frac{1}{\log_7 9} = \log_9 7$ and $9 = 3^2$:

$$
3^{4/\log_7 9} = 3^{4 \log_9 7} = 3^{4 \log_{3^2} 7} = 3^{4 \times \frac{1}{2} \log_3 7} = 3^{2 \log_3 7} = 3^{\log_3(7^2)} = 7^2 = 49
$$

Adding the three values together:

$$
625 + 216 + 49 = 890
$$

---

## Common and Natural Logarithms (Base $10$ and Base $e$)

Although the base of a logarithm can be any positive real number other than $1$, two bases dominate mathematics, science, and JEE problems:

![Graphs of y = log_2(x), y = ln(x), and y = log_10(x) passing through (1, 0)](assets/log-bases-2-e-10-svg.webp)
*Figure: Comparison of logarithmic curves for bases 2, e (natural logarithm), and 10 (common logarithm), all intersecting at (1, 0).*

| Type | Base | Notation | Where Used |
| :--- | :--- | :--- | :--- |
| **Common Logarithm** | $10$ | $\log_{10} x$ | Numerical calculations, scientific notation, characteristic and mantissa |
| **Natural (Napierian) Logarithm** | $e \approx 2.718$ | $\log_e x$ or $\ln x$ | Calculus, algebra, physics; in JEE, $\log x$ with no written base means $\log_e x$ |

### Converting Between Base $e$ and Base $10$

Using the Base Changing Theorem, we can convert directly between natural logarithms and common logarithms:

$$
\log_e a = \frac{\log_{10} a}{\log_{10} e} = 2.303 \times \log_{10} a
$$

$$
\log_{10} a = \frac{\log_e a}{\log_e 10} = \log_{10} e \times \log_e a = 0.434 \log_e a
$$

Notice that $2.303$ and $0.434$ are reciprocals of each other: $\ln 10 \approx 2.303$ and $\log_{10} e = \frac{1}{\ln 10} \approx 0.434$.

### Standard Values to Memorize

| Logarithm | Approximate Value |
| :--- | :--- |
| $\log_{10} 2$ | $\approx 0.3010$ |
| $\log_{10} 3$ | $\approx 0.4771$ |
| $\ln 2$ | $\approx 0.693$ |
| $\ln 10$ | $\approx 2.303$ |

### Example 6: Converting Between Base $10$ and Base $e$

Using $\log_{10} 2 \approx 0.3010$, $\log_{10} 3 \approx 0.4771$, and $\ln 10 \approx 2.303$, find the approximate values of $\log_{10} 6$ and $\ln 6$.

**Idea / Strategy:** Break $6$ into $2 \times 3$ to find $\log_{10} 6$, then multiply by $2.303$ to convert from base $10$ to base $e$.

First, compute $\log_{10} 6$ using the product rule:

$$
\log_{10} 6 = \log_{10}(2 \times 3) = \log_{10} 2 + \log_{10} 3 \approx 0.3010 + 0.4771 = 0.7781
$$

Now convert to base $e$ using $\log_e a = 2.303 \times \log_{10} a$:

$$
\ln 6 \approx 2.303 \times 0.7781 \approx 1.792
$$

---

## Antilogarithm

If a logarithm asks *"What power of base $a$ gives $n$?"*, the **antilogarithm** reverses that question: *"What number $n$ do you get when you raise base $a$ to the power $m$?"*

The positive real number $n$ is called the **antilogarithm** of a number $m$ to base $a$ if $\log_a n = m$. Symbolically:

$$
\log_a n = m \iff n = \text{antilog}_a(m)
$$

where $a > 0$, $a \neq 1$, and $n > 0$. Since $\log_a n = m$ means $a^m = n$, evaluating an antilogarithm is simply exponentiation:

$$
\text{antilog}_a(m) = a^m
$$

### Example 7: Computing Antilogarithms

Find the values of:
1. $\text{antilog}_4(1.5)$
2. $\text{antilog}_{10}(-2)$

**Idea / Strategy:** Translate $n = \text{antilog}_a(m)$ into the exponential form $n = a^m$ and simplify.

1. For $m = \text{antilog}_4(1.5)$, we have $\log_4 m = 1.5 = \frac{3}{2}$. Converting to exponential form:

$$
m = 4^{3/2} = (2^2)^{3/2} = 2^3 = 8
$$

2. For $n = \text{antilog}_{10}(-2)$, we have $\log_{10} n = -2$. Converting to exponential form:

$$
n = 10^{-2} = \frac{1}{100} = 0.01
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Base Changing Theorem** | $\log_b m = \frac{\log_a m}{\log_a b}$ | $a > 0, a \neq 1, b > 0, b \neq 1, m > 0$ |
| **Reciprocal Base Property** | $\log_b a = \frac{1}{\log_a b}$, so $\log_b a \times \log_a b = 1$ | $a > 0, a \neq 1, b > 0, b \neq 1$ |
| **Exponent-Base Swap** | $a^{\log_b c} = c^{\log_b a}$ | $a > 0, c > 0, b > 0, b \neq 1$ |
| **Base Power Formula** | $\log_{a^k} m = \frac{1}{k}\log_a m$ | $a > 0, a \neq 1, m > 0, k \neq 0$ |
| **Base $e$ to Base $10$** | $\log_e a = 2.303 \times \log_{10} a$ | $a > 0$ |
| **Base $10$ to Base $e$** | $\log_{10} a = 0.434 \times \log_e a$ | $a > 0$ |
| **Antilogarithm** | $\log_a n = m \iff n = \text{antilog}_a(m) = a^m$ | $a > 0, a \neq 1, n > 0$ |

---

## Common Mistakes and JEE Traps

1. **Pulling a base exponent out without taking its reciprocal**
   - **Wrong:** $\log_{a^2} m = 2 \log_a m$
   - **Right:** $\log_{a^2} m = \frac{1}{2} \log_a m$. Exponents on the **argument** come out directly ($\log_a m^k = k\log_a m$), whereas exponents on the **base** come out in the denominator ($\log_{a^k} m = \frac{1}{k}\log_a m$).

2. **Forgetting that $\log x$ without a written base means $\log_e x$ in JEE**
   - **Wrong:** Assuming $\log 10 = 1$ when no base is written in a calculus or JEE algebra problem.
   - **Right:** In standard JEE notation, $\log x$ denotes $\log_e x$ ($\ln x$), so $\log 10 = \ln 10 \approx 2.303$, whereas $\log_{10} 10 = 1$.

3. **Dividing by $\log_a b$ without checking $b \neq 1$**
   - **Wrong:** Writing $\log_b m = \frac{\log_a m}{\log_a b}$ when $b$ could equal $1$.
   - **Right:** Base $1$ is never allowed in a logarithm ($\log_a 1 = 0$, which would cause division by zero). Always verify $b > 0$ and $b \neq 1$.

4. **Confusing $a^3 + b^3 + c^3 = 3abc$ when variables are not distinct**
   - **Wrong:** Concluding $\log a + \log b + \log c = 0$ from $(\log a)^3 + (\log b)^3 + (\log c)^3 = 3\log a \log b \log c$ without checking if $a, b, c$ are distinct.
   - **Right:** $x^3 + y^3 + z^3 = 3xyz$ implies $x + y + z = 0$ **or** $x = y = z$. In Example 3, the condition that $a, b, c$ are *distinct* rules out $\log a = \log b = \log c$.

---

## Quick Check (Try It Yourself)

### Question 1
Evaluate $\log_3 4 \times \log_4 5 \times \log_5 6 \times \log_6 7 \times \log_7 8 \times \log_8 9$.

<details>
<summary>Show Answer & Explanation</summary>

Convert every logarithm to a common base using the Base Changing Theorem:

$$
\frac{\log 4}{\log 3} \times \frac{\log 5}{\log 4} \times \frac{\log 6}{\log 5} \times \frac{\log 7}{\log 6} \times \frac{\log 8}{\log 7} \times \frac{\log 9}{\log 8}
$$

All intermediate terms cancel, leaving:

$$
\frac{\log 9}{\log 3} = \log_3 9 = \log_3(3^2) = 2
$$

</details>

### Question 2
Evaluate $16^{\log_4 5} + 9^{1/\log_7 3}$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite each term using the Base Power Formula and the reciprocal base rule:

- First term: $16^{\log_4 5} = (4^2)^{\log_4 5} = 4^{2\log_4 5} = 4^{\log_4(5^2)} = 5^2 = 25$.
- Second term: $9^{1/\log_7 3} = 9^{\log_3 7} = (3^2)^{\log_3 7} = 3^{2\log_3 7} = 3^{\log_3(7^2)} = 7^2 = 49$.

Adding both terms gives $25 + 49 = 74$.

</details>

### Question 3
If $\text{antilog}_2(x) = 32$, find $x$, and then compute $\text{antilog}_8(x)$.

<details>
<summary>Show Answer & Explanation</summary>

From $\text{antilog}_2(x) = 32$, we have:

$$
2^x = 32 = 2^5 \implies x = 5
$$

Now compute $\text{antilog}_8(5)$:

$$
\text{antilog}_8(5) = 8^5 = (2^3)^5 = 2^{15} = 32768
$$

</details>

