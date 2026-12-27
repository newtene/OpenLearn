# Identities, Determinant Differentiation, and L'Hospital's Rule

## Introduction

In calculus, differentiation is far more than a mechanical tool for finding slopes of curves it is a structural bridge between seemingly unrelated formulas. Three of the sharpest applications of derivatives in JEE Mathematics take advantage of this bridge:

1. **Deduction of New Identities:** If two expressions are equal for all $x$ in an interval, their rates of change must also be equal. Differentiating a known algebraic or trigonometric identity instantly generates new summation formulas.
2. **Determinant Differentiation:** When a $2 \times 2$ or $3 \times 3$ determinant contains functions of $x$, expanding the entire determinant before differentiating can be algebraically exhausting. Differentiating one row (or column) at a time turns the product rule into a clean, systematic matrix operation.
3. **L'Hospital's Rule:** When a limit produces an indeterminate ratio like $\frac{0}{0}$ or $\frac{\infty}{\infty}$, comparing the functions themselves fails but comparing their derivatives reveals which function is changing faster and resolves the limit.

**Prerequisites:** Before starting, make sure you are comfortable with basic derivatives (power rule, $\sin x$, $\cos x$, $\tan x$, $\ln x$, $e^x$), the product and chain rules, logarithmic differentiation, and expanding $2 \times 2$ and $3 \times 3$ determinants.

---

## 1. Deduction of New Identities by Differentiating a Given Identity

### Intuition and Method

Suppose an identity $L(x) = R(x)$ holds for every $x$ in an open interval $I$. Because $L(x)$ and $R(x)$ represent the exact same function on $I$, their derivatives must also be equal on $I$:

$$
L'(x) = R'(x)
$$

Depending on the structure of the given identity, you can use three standard moves to craft the target identity:

| Given Identity Structure | Best First Move | Why It Works |
| :--- | :--- | :--- |
| Polynomial or binomial sum $(1+x)^n = \sum C_k x^k$ | Differentiate directly, then substitute $x = 1$ (or $x = -1$) | Brings down the exponent $k$ in front of $C_k$ |
| Need $(k+1)C_k$ instead of $kC_k$ | Multiply both sides by $x$ first, then differentiate | Turns $x^k$ into $x^{k+1}$, bringing down $k+1$ |
| Product of several functions $f_1(x)f_2(x)\cdots f_n(x) = g(x)$ | Take natural logarithm ($\ln$) on both sides, then differentiate | Converts products into sums so each factor differentiates separately |

### Example 1: Differentiating the Binomial Identity to Evaluate $\sum k C_k$ (Easy)

**Problem:** Given $(1 + x)^n = C_0 + C_1 x + C_2 x^2 + \dots + C_n x^n$ (where $C_k = \binom{n}{k}$), prove that:

$$
C_1 + 2C_2 + 3C_3 + \dots + nC_n = n \cdot 2^{n-1}
$$

**Idea / Strategy:** Differentiate both sides with respect to $x$ so that each $x^k$ term produces a factor of $k$, and then set $x = 1$ to eliminate the powers of $x$.

**Step 1:** Start with the binomial identity, which holds for all $x \in \mathbb{R}$:

$$
(1 + x)^n = C_0 + C_1 x + C_2 x^2 + C_3 x^3 + \dots + C_n x^n
$$

**Step 2:** Differentiate both sides with respect to $x$:

$$
n(1 + x)^{n-1} = 0 + C_1 + 2C_2 x + 3C_3 x^2 + \dots + nC_n x^{n-1}
$$

**Step 3:** Substitute $x = 1$ into both sides:

$$
n(1 + 1)^{n-1} = C_1 + 2C_2(1) + 3C_3(1)^2 + \dots + nC_n(1)^{n-1}
$$

$$
n \cdot 2^{n-1} = C_1 + 2C_2 + 3C_3 + \dots + nC_n
$$

Hence proved.

---

### Example 2: Multiply-and-Differentiate Trick for $\sum (k+1) C_k$ (Medium)

**Problem:** Using $(1 + x)^n = C_0 + C_1 x + C_2 x^2 + \dots + C_n x^n$, prove that:

$$
C_0 + 2C_1 + 3C_2 + \dots + (n+1)C_n = (n+2)2^{n-1}
$$

**Idea / Strategy:** Notice that the coefficient of $C_k$ is $k+1$ (starting with $1 \cdot C_0$). If we differentiate directly, $C_0$ vanishes! To keep $C_0$ alive and raise every exponent by $1$, multiply both sides by $x$ before differentiating.

**Step 1:** Multiply both sides of the binomial identity by $x$:

$$
x(1 + x)^n = C_0 x + C_1 x^2 + C_2 x^3 + \dots + C_n x^{n+1}
$$

**Step 2:** Differentiate both sides with respect to $x$ (using the product rule on the left-hand side):

$$
(1 + x)^n + x \cdot n(1 + x)^{n-1} = C_0 + 2C_1 x + 3C_2 x^2 + \dots + (n+1)C_n x^n
$$

**Step 3:** Substitute $x = 1$:

$$
2^n + 1 \cdot n \cdot 2^{n-1} = C_0 + 2C_1 + 3C_2 + \dots + (n+1)C_n
$$

**Step 4:** Factor out $2^{n-1}$ on the left-hand side (writing $2^n = 2 \cdot 2^{n-1}$):

$$
2^{n-1}(2 + n) = C_0 + 2C_1 + 3C_2 + \dots + (n+1)C_n
$$

Thus, $\sum_{k=0}^{n} (k+1)C_k = (n+2)2^{n-1}$. Hence proved.

---

### Example 3: Logarithmic Differentiation of a Cosine Product Identity (JEE Level)

**Problem:** Given the trigonometric product identity:

$$
\cos\frac{x}{2} \cos\frac{x}{2^2} \cos\frac{x}{2^3} \cdots \cos\frac{x}{2^n} = \frac{\sin x}{2^n \sin(x/2^n)}
$$

prove that:

$$
\sum_{r=1}^{n} \frac{1}{2^r} \tan\frac{x}{2^r} = \frac{1}{2^n} \cot\frac{x}{2^n} - \cot x
$$

**Idea / Strategy:** The left-hand side is a product of $n$ cosine factors, while the target identity is a sum of $n$ tangent terms. Taking the natural logarithm turns the product into a sum, and differentiating $\ln(\cos u)$ produces $-\tan u$.

**Domain Check:** Both sides are well-defined and differentiable on intervals where $\sin x \neq 0$, $\sin(x/2^n) \neq 0$, and $\cos(x/2^r) \neq 0$ for all $1 \le r \le n$ (for instance, $0 < x < \pi$). For $x$ where the product is positive (such as $x \in (0, \pi)$), we can take $\ln$ directly; more generally, taking $\ln|\cdot|$ yields the exact same derivative.

**Step 1:** Take the natural logarithm on both sides:

$$
\ln\left(\cos\frac{x}{2}\right) + \ln\left(\cos\frac{x}{2^2}\right) + \ln\left(\cos\frac{x}{2^3}\right) + \dots + \ln\left(\cos\frac{x}{2^n}\right) = \ln(\sin x) - \ln(2^n) - \ln\left(\sin\frac{x}{2^n}\right)
$$

**Step 2:** Differentiate both sides with respect to $x$ using the chain rule.

For each term on the left-hand side:

$$
\frac{d}{dx}\left[\ln\left(\cos\frac{x}{2^r}\right)\right] = \frac{-\sin(x/2^r)}{\cos(x/2^r)} \cdot \frac{1}{2^r} = -\frac{1}{2^r}\tan\frac{x}{2^r}
$$

For the right-hand side ($\ln(2^n)$ is a constant, so its derivative is $0$):

$$
\frac{d}{dx}\left[\ln(\sin x) - \ln(2^n) - \ln\left(\sin\frac{x}{2^n}\right)\right] = \frac{\cos x}{\sin x} - 0 - \frac{\cos(x/2^n)}{\sin(x/2^n)} \cdot \frac{1}{2^n} = \cot x - \frac{1}{2^n}\cot\frac{x}{2^n}
$$

**Step 3:** Equate the derivatives of both sides:

$$
-\frac{1}{2}\tan\frac{x}{2} - \frac{1}{2^2}\tan\frac{x}{2^2} - \dots - \frac{1}{2^n}\tan\frac{x}{2^n} = \cot x - \frac{1}{2^n}\cot\frac{x}{2^n}
$$

**Step 4:** Multiply both sides by $-1$:

$$
\frac{1}{2}\tan\frac{x}{2} + \frac{1}{2^2}\tan\frac{x}{2^2} + \dots + \frac{1}{2^n}\tan\frac{x}{2^n} = \frac{1}{2^n}\cot\frac{x}{2^n} - \cot x
$$

Writing the left-hand side in sigma notation:

$$
\sum_{r=1}^{n} \frac{1}{2^r} \tan\frac{x}{2^r} = \frac{1}{2^n} \cot\frac{x}{2^n} - \cot x
$$

Hence proved.

---

## 2. Derivative of Functions Expressed in Determinant Form

![Diagram showing the diagonal and back-diagonal multiplication pattern for computing a 3x3 determinant](assets/determinant-3x3-diagonals.webp)
*Figure: Visualizing the diagonal products of a 3x3 determinant illustrating why each term is a product of one entry per row and column, which leads to row-wise and column-wise differentiation.*

### Intuition and Formula

A determinant is a sum of products one entry chosen from each row and each column. By the product rule, when you differentiate a product of $n$ functions, you differentiate one factor at a time and add all $n$ results.

Therefore, to differentiate an $n \times n$ determinant whose entries are differentiable functions of $x$, **differentiate one row at a time** (keeping all other rows unchanged) and sum the resulting determinants.

For a $3 \times 3$ determinant:

$$
F(x) = \begin{vmatrix} f & g & h \\ u & v & w \\ l & m & n \end{vmatrix}
$$

where all nine entries are differentiable functions of $x$, its derivative is:

$$
F'(x) = \begin{vmatrix} f' & g' & h' \\ u & v & w \\ l & m & n \end{vmatrix} + \begin{vmatrix} f & g & h \\ u' & v' & w' \\ l & m & n \end{vmatrix} + \begin{vmatrix} f & g & h \\ u & v & w \\ l' & m' & n' \end{vmatrix}
$$

The exact same operation can also be performed **column-wise** (differentiate column 1 only, plus column 2 only, plus column 3 only).

### Step-by-Step Proof for a $2 \times 2$ Determinant

Let $P(x)$ be a $2 \times 2$ determinant of differentiable functions:

$$
P(x) = \begin{vmatrix} f(x) & g(x) \\ h(x) & r(x) \end{vmatrix}
$$

**Step 1:** Expand the determinant:

$$
P(x) = f(x)r(x) - g(x)h(x)
$$

**Step 2:** Differentiate both sides with respect to $x$ using the product rule on each term:

$$
P'(x) = f'(x)r(x) + f(x)r'(x) - g'(x)h(x) - g(x)h'(x)
$$

**Step 3:** Regroup the four terms by pairing the terms with derivatives of the first row ($f', g'$) and the terms with derivatives of the second row ($h', r'$):

$$
P'(x) = \big(f'(x)r(x) - g'(x)h(x)\big) + \big(f(x)r'(x) - g(x)h'(x)\big)
$$

**Step 4:** Rewrite each pair back as a $2 \times 2$ determinant:

$$
P'(x) = \begin{vmatrix} f'(x) & g'(x) \\ h(x) & r(x) \end{vmatrix} + \begin{vmatrix} f(x) & g(x) \\ h'(x) & r'(x) \end{vmatrix}
$$

Notice that if we had grouped $(f'r - gh')$ and $(fr' - g'h)$, we would obtain the column-wise differentiation formula instead!

---

### Example 4: Differentiating a $3 \times 3$ Determinant and Evaluating at a Point (JEE Level)

**Problem:** If

$$
f(x) = \begin{vmatrix} e^x & x^2 + x + 1 & \sin x \\ x^2 & \cos x & 1 \\ x^3 + x & \tan x & 3x^2 + 1 \end{vmatrix}
$$

find $f'(0)$.

**Idea / Strategy:** Do NOT expand $f(x)$ into a huge expression of $e^x$, trig functions, and polynomials. Instead, differentiate row-by-row to write $f'(x)$ as the sum of three determinants, then substitute $x = 0$ immediately before evaluating any determinant!

**Step 1:** Apply row-wise differentiation to get $f'(x)$:

$$
f'(x) = \begin{vmatrix} e^x & 2x + 1 & \cos x \\ x^2 & \cos x & 1 \\ x^3 + x & \tan x & 3x^2 + 1 \end{vmatrix} + \begin{vmatrix} e^x & x^2 + x + 1 & \sin x \\ 2x & -\sin x & 0 \\ x^3 + x & \tan x & 3x^2 + 1 \end{vmatrix} + \begin{vmatrix} e^x & x^2 + x + 1 & \sin x \\ x^2 & \cos x & 1 \\ 3x^2 + 1 & \sec^2 x & 6x \end{vmatrix}
$$

**Step 2:** Substitute $x = 0$ into each of the three determinants (using $e^0 = 1$, $\cos 0 = 1$, $\sin 0 = 0$, $\tan 0 = 0$, $\sec^2 0 = 1$):

$$
f'(0) = \begin{vmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{vmatrix} + \begin{vmatrix} 1 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{vmatrix} + \begin{vmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{vmatrix}
$$

**Step 3:** Evaluate each numerical determinant:

- **First determinant:** It is upper triangular, so its value is the product of the main diagonal entries: $1 \times 1 \times 1 = 1$.
- **Second determinant:** Row 2 consists entirely of zeros, so its value is $0$.
- **Third determinant:** Expanding along Row 1 (or noting that Row 1 and Row 3 are identical):

$$
1(1 \cdot 0 - 1 \cdot 1) - 1(0 \cdot 0 - 1 \cdot 1) + 0 = -1 + 1 = 0
$$

**Step 4:** Add the three values:

$$
f'(0) = 1 + 0 + 0 = 1
$$

---

## 3. L'Hospital's Rule for Indeterminate Forms

![Graphical illustration of L'Hospital's Rule comparing two functions approaching zero at a point](assets/lhopital-rule-graph.webp)
*Figure: Geometric intuition behind L'Hospital's Rule: near a point where both functions vanish, the ratio of the functions behaves like the ratio of their tangent slopes.*

### Intuition and Formal Hypotheses

When you evaluate $\lim_{x \to a} \frac{f(x)}{g(x)}$ and direct substitution gives $\frac{0}{0}$ or $\frac{\infty}{\infty}$, both the numerator and denominator are racing toward $0$ (or toward $\infty$) at the same time. L'Hospital's Rule resolves this race by comparing their rates of change, $f'(x)$ and $g'(x)$, near $a$.

**Theorem (L'Hospital's Rule):**

1. **Applicable Forms:** Indeterminate forms of the type $\frac{0}{0}$ and $\frac{\infty}{\infty}$.
2. **Hypotheses:** Suppose $f(x)$ and $g(x)$ are differentiable in a neighborhood of $a$ (except possibly at $a$ itself), with $g'(x) \neq 0$ in that punctured neighborhood, and either:
   - $\lim_{x \to a} f(x) = 0$ and $\lim_{x \to a} g(x) = 0$, **or**
   - $\lim_{x \to a} f(x) = \pm\infty$ and $\lim_{x \to a} g(x) = \pm\infty$.
3. **Conclusion:** Then

$$
\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}
$$

provided that $\lim_{x \to a} \frac{f'(x)}{g'(x)}$ exists (as a finite number or $\pm\infty$). Here $a$ may be either a finite point or an improper point ($+\infty$ or $-\infty$).

### Reducing Other Indeterminate Forms

L'Hospital's Rule applies **only** to $\frac{0}{0}$ and $\frac{\infty}{\infty}$. Any other indeterminate form must first be converted:

| Indeterminate Form | Conversion Method | Resulting Form |
| :--- | :--- | :--- |
| $0 \cdot \infty$ | Write $f \cdot g = \frac{f}{1/g}$ or $\frac{g}{1/f}$ | $\frac{0}{0}$ or $\frac{\infty}{\infty}$ |
| $\infty - \infty$ | Combine into a single fraction (common denominator / rationalization) | $\frac{0}{0}$ or $\frac{\infty}{\infty}$ |
| $1^\infty$, $\infty^0$, $0^0$ | Take logarithms or write $[f(x)]^{\phi(x)} = e^{\phi(x) \ln f(x)}$ | Exponent becomes $0 \cdot \infty$, then $\frac{0}{0}$ or $\frac{\infty}{\infty}$ |

```mermaid
flowchart TD
    A["Evaluate limit by direct substitution"] --> B{"Form?"}
    B -->|"0/0 or inf/inf"| C["Check hypotheses: differentiable near a, g'(x) != 0"]
    B -->|"0 * inf or inf - inf"| D["Rewrite algebraically as a single fraction"]
    B -->|"1^inf, inf^0, or 0^0"| E["Write [f(x)]^phi(x) = exp(phi(x) * ln f(x))"]
    D --> C
    E -->|"Exponent is 0 * inf"| D
    C --> F["Apply L'Hospital: lim f'(x) / g'(x)"]
    F --> G{"Limit exists or still indeterminate?"}
    G -->|"Exists"| H["Done!"]
    G -->|"Still 0/0 or inf/inf"| C
```

---

### Example 5: Evaluating a $0^0$ Power Limit   $\lim_{x \to 0} |x|^{\sin x}$ (Medium)

**Problem:** Evaluate $\lim_{x \to 0} |x|^{\sin x}$. (Note: For $x > 0$, this is simply $\lim_{x \to 0^+} x^{\sin x}$.)

**Idea / Strategy:** Direct substitution gives the indeterminate form $0^0$. Rewrite $|x|^{\sin x}$ using the exponential-logarithmic transformation $[f(x)]^{\phi(x)} = e^{\phi(x)\ln f(x)}$, convert the exponent's $0 \cdot (-\infty)$ form into $\frac{-\infty}{\infty}$, and then apply L'Hospital's Rule.

**Step 1:** Rewrite the expression using base $e$:

$$
\lim_{x \to 0} |x|^{\sin x} = \lim_{x \to 0} e^{\sin x \ln |x|} = e^{\lim_{x \to 0} (\sin x \ln |x|)}
$$

**Step 2:** Move $\sin x$ into the denominator as $\operatorname{cosec} x$ to convert $0 \cdot (-\infty)$ into $\frac{-\infty}{\infty}$:

$$
L = \lim_{x \to 0} \frac{\ln |x|}{\operatorname{cosec} x}
$$

**Step 3:** Apply L'Hospital's Rule (since $\frac{d}{dx}(\ln |x|) = \frac{1}{x}$ for $x \neq 0$, and $\frac{d}{dx}(\operatorname{cosec} x) = -\operatorname{cosec} x \cot x$):

$$
L = \lim_{x \to 0} \frac{1/x}{-\operatorname{cosec} x \cot x} = \lim_{x \to 0} \frac{-\sin^2 x}{x \cos x}
$$

**Step 4:** Group the factors to use the standard limit $\lim_{x \to 0} \frac{\sin x}{x} = 1$:

$$
L = \lim_{x \to 0} \left[ -\left(\frac{\sin x}{x}\right)^2 \cdot \frac{x}{\cos x} \right] = -(1)^2 \cdot \frac{0}{1} = 0
$$

**Step 5:** Substitute $L = 0$ back into the exponential:

$$
\lim_{x \to 0} |x|^{\sin x} = e^0 = 1
$$

---

### Example 6: Logarithmic Base-Change Limit   $\lim_{x \to 0^+} \log_{\sin x} \sin 2x$ (JEE Level)

**Problem:** Solve $\lim_{x \to 0^+} \log_{\sin x} \sin 2x$.

**Idea / Strategy:** Both the base $\sin x$ and the argument $\sin 2x$ approach $0^+$ as $x \to 0^+$. Use the change-of-base formula to convert the logarithm into a ratio of natural logarithms, which creates a $\frac{-\infty}{-\infty}$ indeterminate form ready for L'Hospital's Rule.

**Step 1:** Apply the change-of-base formula $\log_b a = \frac{\ln a}{\ln b}$:

$$
\lim_{x \to 0^+} \log_{\sin x} \sin 2x = \lim_{x \to 0^+} \frac{\ln(\sin 2x)}{\ln(\sin x)}
$$

As $x \to 0^+$, $\sin 2x \to 0^+$ and $\sin x \to 0^+$, so both $\ln(\sin 2x) \to -\infty$ and $\ln(\sin x) \to -\infty$ (an $\frac{\infty}{\infty}$ type indeterminate form).

**Step 2:** Apply L'Hospital's Rule by differentiating the numerator and denominator separately with respect to $x$:

$$
= \lim_{x \to 0^+} \frac{\frac{1}{\sin 2x} \cdot 2\cos 2x}{\frac{1}{\sin x} \cdot \cos x}
$$

**Step 3:** Simplify the complex fraction and pair with standard trigonometric limits:

$$
= \lim_{x \to 0^+} \frac{2\sin x}{\sin 2x} \cdot \frac{\cos 2x}{\cos x} = \lim_{x \to 0^+} \frac{\frac{\sin x}{x}}{\frac{\sin 2x}{2x}} \cdot \frac{\cos 2x}{\cos x}
$$

**Step 4:** Evaluate the limit using $\lim_{u \to 0} \frac{\sin u}{u} = 1$ and $\cos 0 = 1$:

$$
= \frac{1}{1} \cdot \frac{1}{1} = 1
$$

---

### Example 7: Improper Limit of $\infty^0$ Form   $\lim_{n \to \infty} \left(\frac{e^n}{\pi}\right)^{1/n}$ (Easy)

**Problem:** Evaluate $\lim_{n \to \infty} \left(\frac{e^n}{\pi}\right)^{1/n}$.

**Idea / Strategy:** As $n \to \infty$, $\frac{e^n}{\pi} \to \infty$ and $\frac{1}{n} \to 0$, giving an $\infty^0$ indeterminate form. Let $A$ be the limit and take the natural logarithm to reduce it to $\frac{\infty}{\infty}$.

**Step 1:** Set $A = \lim_{n \to \infty} \left(\frac{e^n}{\pi}\right)^{1/n}$ and take $\ln$ on both sides:

$$
\ln A = \lim_{n \to \infty} \frac{1}{n} \ln\left(\frac{e^n}{\pi}\right) = \lim_{n \to \infty} \frac{n \ln e - \ln \pi}{n}
$$

This is in the $\frac{\infty}{\infty}$ indeterminate form.

**Step 2:** Apply L'Hospital's Rule (differentiating numerator and denominator with respect to $n$):

$$
\ln A = \lim_{n \to \infty} \frac{\ln e - 0}{1} = \ln e = 1
$$

**Step 3:** Exponentiate both sides to solve for $A$:

$$
\ln A = 1 \implies A = e^1 = e
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Identity Differentiation** | $L(x) = R(x) \implies L'(x) = R'(x)$ | $L, R$ differentiable on an open interval $I$ |
| **Binomial Sum $\sum k C_k$** | $\sum_{k=1}^{n} k C_k = n \cdot 2^{n-1}$ | Differentiate $(1+x)^n$ and put $x=1$ |
| **Binomial Sum $\sum (k+1) C_k$** | $\sum_{k=0}^{n} (k+1) C_k = (n+2) 2^{n-1}$ | Multiply $(1+x)^n$ by $x$, differentiate, put $x=1$ |
| **Determinant Derivative (Row-wise)** | $\frac{d}{dx}\det(R_1, R_2, R_3) = \det(R_1', R_2, R_3) + \det(R_1, R_2', R_3) + \det(R_1, R_2, R_3')$ | All entries differentiable; also works column-wise |
| **L'Hospital's Rule** | $\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$ | $\frac{0}{0}$ or $\frac{\infty}{\infty}$ form; $f, g$ differentiable near $a$, $g'(x) \neq 0$, RHS limit exists |
| **Power Indeterminate Forms** | $[f(x)]^{\phi(x)} = e^{\phi(x)\ln f(x)}$ | For $1^\infty, \infty^0, 0^0$ forms with $f(x) > 0$ |

---

## Common Mistakes and JEE Traps

1. **Applying L'Hospital's Rule when the form is NOT $\frac{0}{0}$ or $\frac{\infty}{\infty}$:**
   - **Wrong:** $\lim_{x \to 0} \frac{x + 1}{x + 2} = \lim_{x \to 0} \frac{1}{1} = 1$.
   - **Right:** Direct substitution gives $\frac{1}{2}$ (not indeterminate!), so L'Hospital's Rule does not apply; the limit is $\frac{1}{2}$.
2. **Differentiating the entire quotient instead of numerator and denominator separately:**
   - **Wrong:** Using the quotient rule $\frac{f'g - fg'}{g^2}$ inside L'Hospital's Rule.
   - **Right:** Differentiate the numerator $f(x)$ and denominator $g(x)$ *independently*: $\frac{f'(x)}{g'(x)}$.
3. **Expanding a determinant before differentiating, or differentiating all rows at once:**
   - **Wrong:** Writing $F'(x) = \begin{vmatrix} f' & g' & h' \\ u' & v' & w' \\ l' & m' & n' \end{vmatrix}$.
   - **Right:** Differentiate **one row (or column) at a time** and add the $n$ resulting determinants.
4. **Substituting $x = 1$ before differentiating an identity:**
   - **Wrong:** Putting $x = 1$ in $(1+x)^n = \sum C_k x^k$ first to get $2^n = \sum C_k$, then differentiating to get $0 = 0$.
   - **Right:** Always differentiate as a function of $x$ *first*, and substitute $x = 1$ *after* differentiating.

---

## Quick Check (Try It Yourself)

**Question 1:** If $f(x) = \begin{vmatrix} x & x^2 & x^3 \\ 1 & 2x & 3x^2 \\ 0 & 2 & 6x \end{vmatrix}$, what is $f'(x)$?

<details>
<summary>Show Answer & Explanation</summary>

Differentiate row-by-row:

$$f'(x) = \begin{vmatrix} 1 & 2x & 3x^2 \\ 1 & 2x & 3x^2 \\ 0 & 2 & 6x \end{vmatrix} + \begin{vmatrix} x & x^2 & x^3 \\ 0 & 2 & 6x \\ 0 & 2 & 6x \end{vmatrix} + \begin{vmatrix} x & x^2 & x^3 \\ 1 & 2x & 3x^2 \\ 0 & 0 & 6 \end{vmatrix}$$

- The first determinant has Row 1 and Row 2 identical, so it equals $0$.
- The second determinant has Row 2 and Row 3 identical, so it equals $0$.
- Expanding the third determinant along Row 3:

$$f'(x) = 6(x \cdot 2x - x^2 \cdot 1) = 6(2x^2 - x^2) = 6x^2$$

</details>

**Question 2:** Evaluate $\lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$.

<details>
<summary>Show Answer & Explanation</summary>

Direct substitution at $x = 0$ gives $\frac{1 - 1 - 0}{0} = \frac{0}{0}$.

Apply L'Hospital's Rule once:

$$\lim_{x \to 0} \frac{e^x - 1}{2x}$$

This is still $\frac{0}{0}$. Apply L'Hospital's Rule a second time:

$$\lim_{x \to 0} \frac{e^x}{2} = \frac{e^0}{2} = \frac{1}{2}$$

</details>

**Question 3:** Using the binomial identity $(1+x)^n = C_0 + C_1 x + C_2 x^2 + \dots + C_n x^n$, evaluate $C_1 - 2C_2 + 3C_3 - \dots + (-1)^{n-1} n C_n$ for $n \ge 2$.

<details>
<summary>Show Answer & Explanation</summary>

Differentiate both sides of $(1+x)^n = C_0 + C_1 x + C_2 x^2 + \dots + C_n x^n$ with respect to $x$:

$$n(1+x)^{n-1} = C_1 + 2C_2 x + 3C_3 x^2 + \dots + nC_n x^{n-1}$$

Substitute $x = -1$ (since $n \ge 2$, $n - 1 \ge 1$ so $(1 + (-1))^{n-1} = 0^{n-1} = 0$):

$$0 = C_1 - 2C_2 + 3C_3 - \dots + (-1)^{n-1} n C_n$$

Thus, the alternating sum equals $0$.

</details>

