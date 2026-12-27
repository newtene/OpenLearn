# Principal Properties of Logarithms

## Introduction

In everyday arithmetic, multiplying huge numbers, dividing awkward powers, or dealing with variables trapped inside exponents can quickly get messy. **Logarithms** turn those heavy operations into much lighter ones: multiplication becomes addition, division becomes subtraction, and exponentiation becomes simple multiplication.

![Graph of the logarithm function as the reflection of the exponential function across the line y = x](assets/log-exp-inverse.webp)
*Figure: Logarithmic and exponential functions are inverses of each other, reflected across the 45-degree mirror line.*

Before logarithms were used in modern calculus and JEE algebra, scientists and engineers relied on this exact "operation-downgrading" superpower to simplify massive astronomical and engineering calculations. For JEE (Main and Advanced), mastering the **three principal properties of logarithms** is essential because almost every logarithmic equation, inequality, and algebraic proof depends on collapsing or expanding expressions using these rules.

### Prerequisites (Quick Recap)

From the definition of a logarithm, for a base $a$ and an argument $N$:

![Graphs of logarithmic functions for bases 2, e, 10, and 0.5](assets/log-functions-unity.webp)
*Figure: Logarithmic curves for different valid bases (a > 1 and 0 < a < 1), all passing through (1, 0).*

$$
\log_a N = x \iff a^x = N, \quad \text{where } a > 0, \; a \neq 1, \text{ and } N > 0
$$

Two immediate consequences that appear constantly in simplifications are:

- **Logarithm of $1$:** $\log_a 1 = 0$ for any valid base $a > 0, a \neq 1$ (since $a^0 = 1$).
- **Logarithm of the base itself:** $\log_a a = 1$ for any valid base $a > 0, a \neq 1$ (since $a^1 = a$).

> **Convention Note:** When a logarithm is written simply as $\log x$ without an explicit base, the principal properties below still hold for **any** valid base $a > 0, a \neq 1$ (commonly base $e$, written $\ln x$ or $\log_e x$, or base $10$).

---

## 1. The Product Rule: $\log_a(mn) = \log_a m + \log_a n$

### Intuition

Because a logarithm is an **exponent**, multiplying two numbers with the same base means **adding their exponents**. The Product Rule simply translates the exponent law $a^u a^v = a^{u+v}$ into logarithmic language.

### Formula and Proof

For any arbitrary positive numbers $m > 0$ and $n > 0$, and any base $a > 0, a \neq 1$:

$$
\log_a(mn) = \log_a m + \log_a n
$$

**Step-by-step proof:**

Let $\log_a m = u$ and $\log_a n = v$. By the definition of a logarithm:

$$
m = a^u \quad \text{and} \quad n = a^v
$$

Multiply $m$ and $n$ together:

$$
mn = a^u a^v = a^{u+v}
$$

Convert $mn = a^{u+v}$ back into logarithmic form:

$$
\log_a(mn) = u + v
$$

Substituting $u = \log_a m$ and $v = \log_a n$ gives:

$$
\log_a(mn) = \log_a m + \log_a n
$$

Notice that the condition **$m > 0$ and $n > 0$** is non-negotiable. Even if the product $mn$ is positive (for example, $m = -2$ and $n = -4$, so $mn = 8 > 0$), you **cannot** split $\log_2((-2)(-4))$ into $\log_2(-2) + \log_2(-4)$, because logarithms of negative numbers are not defined in real numbers.

### Example 1: Combining Logarithms with the Same Base (Easy)

Evaluate $\log_6 2 + \log_6 3$.

**Idea / Strategy:** Both terms share the same base $6$ and have positive arguments ($2 > 0$ and $3 > 0$). Use the Product Rule in reverse to combine the sum into a single logarithm.

**Step-by-step solution:**

1. Check the domain: base $a = 6 > 0$ and $6 \neq 1$; arguments $2 > 0$ and $3 > 0$. Both terms are well-defined.
2. Apply $\log_a m + \log_a n = \log_a(mn)$:

$$
\log_6 2 + \log_6 3 = \log_6(2 \times 3) = \log_6 6
$$

3. Since $\log_a a = 1$:

$$
\log_6 6 = 1
$$

---

## 2. The Quotient Rule: $\log_a\left(\frac{m}{n}\right) = \log_a m - \log_a n$

### Intuition

Just as multiplying powers adds exponents, dividing powers with the same base **subtracts exponents** ($a^u / a^v = a^{u-v}$). In logarithmic form, the logarithm of a fraction equals the logarithm of the numerator minus the logarithm of the denominator.

### Formula and Proof

For any arbitrary positive numbers $m > 0$ and $n > 0$, and any base $a > 0, a \neq 1$:

$$
\log_a\left(\frac{m}{n}\right) = \log_a m - \log_a n
$$

**Step-by-step proof:**

Let $\log_a m = u$ and $\log_a n = v$, so $m = a^u$ and $n = a^v$. Dividing $m$ by $n$:

$$
\frac{m}{n} = \frac{a^u}{a^v} = a^{u-v}
$$

Rewriting in logarithmic form:

$$
\log_a\left(\frac{m}{n}\right) = u - v = \log_a m - \log_a n
$$

### Example 2: Cyclic Exponential-Logarithmic Product (Medium)

If $\log_e x - \log_e y = a$, $\log_e y - \log_e z = b$, and $\log_e z - \log_e x = c$, find the value of

$$
\left(\frac{x}{y}\right)^{b-c} \times \left(\frac{y}{z}\right)^{c-a} \times \left(\frac{z}{x}\right)^{a-b}
$$

**Idea / Strategy:** Each given equation is a difference of two natural logarithms ($\log_e$). Collapse each difference into a single logarithm using the Quotient Rule, convert to exponential form to express $\frac{x}{y}$, $\frac{y}{z}$, and $\frac{z}{x}$ in terms of $e$, and then simplify the cyclic exponents.

**Step-by-step solution:**

1. **Domain check:** For $\log_e x$, $\log_e y$, and $\log_e z$ to be defined, we must have $x > 0$, $y > 0$, and $z > 0$. Consequently, the ratios $\frac{x}{y}$, $\frac{y}{z}$, and $\frac{z}{x}$ are all positive and non-zero.

2. **Apply the Quotient Rule** to each given equation:

$$
\log_e x - \log_e y = a \implies \log_e\left(\frac{x}{y}\right) = a \implies \frac{x}{y} = e^a
$$

$$
\log_e y - \log_e z = b \implies \log_e\left(\frac{y}{z}\right) = b \implies \frac{y}{z} = e^b
$$

$$
\log_e z - \log_e x = c \implies \log_e\left(\frac{z}{x}\right) = c \implies \frac{z}{x} = e^c
$$

3. **Substitute into the target expression:**

$$
\left(\frac{x}{y}\right)^{b-c} \times \left(\frac{y}{z}\right)^{c-a} \times \left(\frac{z}{x}\right)^{a-b} = \left(e^a\right)^{b-c} \times \left(e^b\right)^{c-a} \times \left(e^c\right)^{a-b}
$$

4. **Combine exponents** using $(e^p)^q = e^{pq}$ and $e^A e^B e^C = e^{A+B+C}$:

$$
= e^{a(b-c) + b(c-a) + c(a-b)}
$$

5. **Expand the exponent:**

$$
a(b-c) + b(c-a) + c(a-b) = ab - ac + bc - ba + ca - cb = 0
$$

6. **Evaluate:**

$$
e^0 = 1
$$

The value of the expression is **$1$**.

---

## 3. The Power Rule: $\log_a(m^x) = x \log_a m$

### Intuition

Repeatedly multiplying a number by itself $x$ times ($m^x$) means multiplying its exponent by $x$. The Power Rule lets you pull an exponent inside a logarithm right out to the front as a multiplier and just as importantly, it lets you push a coefficient in front of a logarithm back inside as an exponent!

### Formula and Proof

For any positive number $m > 0$, any base $a > 0, a \neq 1$, and **any real number** $x \in \mathbb{R}$:

$$
\log_a(m^x) = x \log_a m
$$

**Step-by-step proof:**

Let $\log_a m = u$, which means $m = a^u$. Raise both sides to the real power $x$:

$$
m^x = (a^u)^x = a^{ux}
$$

Since $m > 0$, $m^x > 0$ for every real $x$, so $\log_a(m^x)$ is always defined. Converting $m^x = a^{ux}$ back to logarithmic form:

$$
\log_a(m^x) = ux = x \log_a m
$$

> **Useful Special Case:** Setting $x = -1$ gives $\log_a\left(\frac{1}{m}\right) = -\log_a m$, which means $-\log_a\left(\frac{p}{q}\right) = \log_a\left(\frac{q}{p}\right)$.

---

### Decision Workflow: Simplifying Logarithmic Expressions

```mermaid
flowchart TD
    A["Logarithmic Expression"] --> B{"Check Domain: all arguments > 0, bases > 0 and != 1?"}
    B -- "No" --> C["Invalid / Restrict Domain First"]
    B -- "Yes" --> D{"Are there coefficients in front of logs?"}
    D -- "Yes" --> E["Use Power Rule: k log_a(m) = log_a(m^k)"]
    D -- "No" --> F["Combine sums and differences"]
    E --> F
    F --> G["Product Rule for + : log_a(m) + log_a(n) = log_a(mn)"]
    F --> H["Quotient Rule for - : log_a(m) - log_a(n) = log_a(m/n)"]
    G --> I["Factor into primes or cancel common factors"]
    H --> I
```

---

### Example 3: Simplifying a Multi-Term Numerical Expression (Easy–Medium)

Find the value of

$$
2\log\left(\frac{2}{5}\right) + 3\log\left(\frac{25}{8}\right) - \log\left(\frac{625}{128}\right)
$$

**Idea / Strategy:** Pull the coefficients $2$ and $3$ inside the logarithms using the Power Rule, flip the subtracted logarithm into an added logarithm of the reciprocal, factor all numbers into powers of $2$ and $5$, and combine everything using the Product Rule.

**Step-by-step solution:**

1. **Check the domain:** All arguments $\frac{2}{5}, \frac{25}{8}, \frac{625}{128}$ are strictly positive, and all three terms share the same base.

2. **Rewrite the subtraction and apply the Power Rule:**

Using $-\log\left(\frac{625}{128}\right) = \log\left(\frac{128}{625}\right)$ and $k\log m = \log(m^k)$:

$$
2\log\left(\frac{2}{5}\right) + 3\log\left(\frac{25}{8}\right) + \log\left(\frac{128}{625}\right) = \log\left(\frac{2^2}{5^2}\right) + \log\left(\left(\frac{5^2}{2^3}\right)^3\right) + \log\left(\frac{2^7}{5^4}\right)
$$

3. **Simplify the powers inside the second term:**

$$
\left(\frac{5^2}{2^3}\right)^3 = \frac{5^6}{2^9}
$$

4. **Combine all three terms with the Product Rule:**

$$
= \log\left(\frac{2^2}{5^2} \times \frac{5^6}{2^9} \times \frac{2^7}{5^4}\right)
$$

5. **Group powers of $2$ and $5$:**

$$
= \log\left(\frac{2^{2+7}}{2^9} \times \frac{5^6}{5^{2+4}}\right) = \log\left(\frac{2^9}{2^9} \times \frac{5^6}{5^6}\right) = \log(1)
$$

6. **Evaluate:**

$$
\log(1) = 0
$$

The value of the expression is **$0$**.

---

### Example 4: Algebraic Identity Proof (Medium–JEE Level)

If $a^2 + b^2 = 23ab$, then prove that

$$
\log\left(\frac{a+b}{5}\right) = \frac{1}{2}(\log a + \log b)
$$

(Assuming $a > 0$ and $b > 0$ so that $\log a$ and $\log b$ are defined.)

**Idea / Strategy:** Look at the target equation: $\frac{1}{2}(\log a + \log b) = \log(\sqrt{ab})$. That tells us we want to connect $a + b$ with $5\sqrt{ab}$, i.e., $(a+b)^2 = 25ab$. Completing the square on $a^2 + b^2 = 23ab$ gives $(a+b)^2$ immediately!

**Step-by-step solution:**

1. **Domain check:** For $\log a$ and $\log b$ to exist, $a > 0$ and $b > 0$, which automatically guarantees $a + b > 0$ and $\frac{a+b}{5} > 0$.

2. **Complete the square using the given relation:**

$$
a^2 + b^2 = 23ab
$$

Rewrite $a^2 + b^2$ as $(a + b)^2 - 2ab$:

$$
(a + b)^2 - 2ab = 23ab
$$

$$
(a + b)^2 = 25ab
$$

3. **Take the positive square root** (valid because $a > 0$ and $b > 0$, so $a + b > 0$):

$$
a + b = 5\sqrt{ab}
$$

4. **Substitute $a + b = 5\sqrt{ab}$ into the Left-Hand Side (L.H.S.):**

$$
\text{L.H.S.} = \log\left(\frac{a+b}{5}\right) = \log\left(\frac{5\sqrt{ab}}{5}\right) = \log\left(\sqrt{ab}\right)
$$

5. **Apply the Power Rule** with $\sqrt{ab} = (ab)^{1/2}$:

$$
= \log\left((ab)^{1/2}\right) = \frac{1}{2}\log(ab)
$$

6. **Apply the Product Rule:**

$$
= \frac{1}{2}(\log a + \log b) = \text{R.H.S.}
$$

Hence proved.

---

### Example 5: Expressing a Logarithm in Terms of Given Values (JEE Level)

If $\log_a x = p$ and $\log_b(x^2) = q$, then find $\log_x \sqrt{ab}$, where $a, b, x \in \mathbb{R}^+ - \{1\}$.

**Idea / Strategy:** The target expression $\log_x \sqrt{ab}$ has base $x$, whereas the given equations have bases $a$ and $b$. Convert both given logarithmic equations into exponential form to express $a$ and $b$ as powers of $x$, then substitute into $\log_x \sqrt{ab}$ and use the Product and Power Rules.

**Step-by-step solution:**

1. **Domain check:** We are given $a, b, x \in \mathbb{R}^+ - \{1\}$, so all bases and arguments are positive and no base equals $1$. Also, since $x \neq 1$, $p = \log_a x \neq 0$ and $q = \log_b(x^2) \neq 0$, so $\frac{1}{p}$ and $\frac{1}{q}$ are well-defined.

2. **Convert the given equations to exponential form:**

$$
\log_a x = p \implies a^p = x \implies a = x^{1/p}
$$

$$
\log_b(x^2) = q \implies b^q = x^2 \implies b = x^{2/q}
$$

3. **Substitute $a$ and $b$ into $\sqrt{ab}$:**

$$
\sqrt{ab} = (ab)^{1/2} = \left(x^{1/p} \times x^{2/q}\right)^{1/2} = \left(x^{\frac{1}{p} + \frac{2}{q}}\right)^{1/2} = x^{\frac{1}{2p} + \frac{1}{q}}
$$

4. **Evaluate $\log_x \sqrt{ab}$ using the Power Rule and $\log_x x = 1$:**

$$
\log_x \sqrt{ab} = \log_x\left(x^{\frac{1}{2p} + \frac{1}{q}}\right) = \left(\frac{1}{2p} + \frac{1}{q}\right) \log_x x = \frac{1}{2p} + \frac{1}{q}
$$

Thus, $\log_x \sqrt{ab} = \frac{1}{2p} + \frac{1}{q}$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Product Rule | $\log_a(mn) = \log_a m + \log_a n$ | $m > 0, \; n > 0, \; a > 0, \; a \neq 1$ |
| Quotient Rule | $\log_a\left(\frac{m}{n}\right) = \log_a m - \log_a n$ | $m > 0, \; n > 0, \; a > 0, \; a \neq 1$ |
| Power Rule | $\log_a(m^x) = x \log_a m$ | $m > 0, \; a > 0, \; a \neq 1, \; x \in \mathbb{R}$ |
| Reciprocal Argument | $\log_a\left(\frac{1}{m}\right) = -\log_a m$ | $m > 0, \; a > 0, \; a \neq 1$ |
| Logarithm of $1$ and Base | $\log_a 1 = 0, \quad \log_a a = 1$ | $a > 0, \; a \neq 1$ |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Why It Fails | Correct Form |
|---|---|---|
| $\log_a(m + n) = \log_a m + \log_a n$ | Logarithms convert **products** to sums, not sums to sums. | $\log_a(mn) = \log_a m + \log_a n$; $\log_a(m+n)$ cannot be split. |
| $\frac{\log_a m}{\log_a n} = \log_a m - \log_a n$ | Confusing the log of a quotient with a quotient of two logs. | $\log_a\left(\frac{m}{n}\right) = \log_a m - \log_a n$. |
| $\log_a(x^2) = 2\log_a x$ without checking $x$ | If $x < 0$, $x^2 > 0$ so $\log_a(x^2)$ exists, while $\log_a x$ is undefined! | $\log_a(x^2) = 2\log_a \lvert x \rvert$ for $x \neq 0$; equals $2\log_a x$ only when $x > 0$. |
| $(\log_a m)^x = x \log_a m$ | The Power Rule applies when the **argument** is raised to $x$, not the whole logarithm. | $\log_a(m^x) = x \log_a m$, whereas $(\log_a m)^x$ means multiplying $\log_a m$ by itself. |

---

## Quick Check (Try It Yourself)

1. Simplify $\log_{10} 25 + \log_{10} 40$.

<details>
<summary>Show Answer & Explanation</summary>

Both arguments are positive ($25 > 0, 40 > 0$) and share base $10$. Apply the Product Rule:

$$
\log_{10} 25 + \log_{10} 40 = \log_{10}(25 \times 40) = \log_{10}(1000) = \log_{10}(10^3) = 3\log_{10} 10 = 3
$$

</details>

2. Evaluate $3\log 2 + \log\left(\frac{25}{8}\right) - 2\log 5$.

<details>
<summary>Show Answer & Explanation</summary>

Use the Power Rule to move coefficients inside, then combine with the Product and Quotient Rules:

$$
3\log 2 + \log\left(\frac{25}{8}\right) - 2\log 5 = \log(2^3) + \log\left(\frac{25}{8}\right) - \log(5^2)
$$

$$
= \log 8 + \log\left(\frac{25}{8}\right) - \log 25 = \log\left(8 \times \frac{25}{8} \times \frac{1}{25}\right) = \log 1 = 0
$$

</details>

3. If $x^2 + y^2 = 7xy$ (with $x, y > 0$), express $\log\left(\frac{x+y}{3}\right)$ in terms of $\log x$ and $\log y$.

<details>
<summary>Show Answer & Explanation</summary>

Add $2xy$ to both sides of $x^2 + y^2 = 7xy$:

$$
(x + y)^2 = 9xy
$$

Since $x > 0$ and $y > 0$, $x + y > 0$, so taking the positive square root gives $x + y = 3\sqrt{xy}$. Therefore:

$$
\log\left(\frac{x+y}{3}\right) = \log\left(\sqrt{xy}\right) = \frac{1}{2}\log(xy) = \frac{1}{2}(\log x + \log y)
$$

</details>

