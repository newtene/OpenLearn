# Fundamental Theorems and Indeterminate Forms

## Introduction

When you first learn limits, you might try evaluating $\lim_{x \to a} f(x)$ by simply plugging $x = a$ into $f(x)$. Sometimes that works immediately, but in JEE problems, functions are built by adding, multiplying, dividing, raising to powers, and composing simpler functions and plugging in $x = a$ often produces baffling expressions like $\frac{0}{0}$, $\infty - \infty$, or $1^\infty$.

Think of **Fundamental Theorems on Limits** as the traffic rules of limit algebra: they tell you exactly when you are allowed to split a complicated limit into smaller, finite pieces. **Indeterminate Forms** are the warning signs telling you *not* to split or plug in blindly, because the competing pieces are in a tug-of-war whose outcome depends on how fast each piece approaches its target.

**Prerequisites:** Before starting this lesson, you should be comfortable with the basic definition of a limit $\lim_{x \to a} f(x) = L$, one-sided limits (LHL and RHL), and elementary algebraic, trigonometric, exponential, and logarithmic functions.

```mermaid
flowchart TD
    A["Evaluate lim (x -> a) of expression"] --> B{"Do component limits exist finitely?"}
    B -- "Yes (and denominator != 0, valid domain)" --> C["Apply Fundamental Theorems directly"]
    B -- "No (gives 0/0, inf/inf, inf-inf, 0*inf, 1^inf, 0^0, inf^0)" --> D["Indeterminate Form: Simplify first!"]
    B -- "No (gives inf+inf, inf*inf, inf^inf, 0^inf)" --> E["Determinate Form: Outcome is fixed (inf or 0)"]
```

---

## Section 4: Fundamental Theorems on Limits

Let $\lim_{x \to a} f(x) = l$ and $\lim_{x \to a} g(x) = m$. **Crucial condition:** Both $l$ and $m$ must exist **finitely**. Under this condition, limits behave cleanly under arithmetic, powers, and composition.

![Diagram showing a function f(x) approaching a finite limit L as x approaches a](assets/limit-of-a-function-svg.webp)
*Figure: Visualizing a finite limit L as x approaches a point from both sides, the prerequisite for applying the Fundamental Theorems on Limits.*

### 1. Sum, Difference, Constant Multiple, and Product Rules

If $\lim_{x \to a} f(x) = l$ and $\lim_{x \to a} g(x) = m$ (both finite):

1. **Sum Rule:**
   

$$
\lim_{x \to a} \{f(x) + g(x)\} = l + m
$$

2. **Difference Rule:**
   

$$
\lim_{x \to a} \{f(x) - g(x)\} = l - m
$$

3. **Product Rule:**
   

$$
\lim_{x \to a} f(x) g(x) = l m
$$

4. **Constant Multiple Rule:**
   

$$
\lim_{x \to a} k f(x) = k \lim_{x \to a} f(x) = k l \quad \text{(where } k \text{ is a constant)}
$$

**Intuition:** If $f(x)$ gets arbitrarily close to $l$ and $g(x)$ gets arbitrarily close to $m$ as $x \to a$, then their sum gets close to $l + m$, their difference gets close to $l - m$, scaling $f(x)$ by a fixed constant $k$ scales the limit to $kl$, and their product gets close to $lm$.

#### Example 1: Splitting a Trigonometric Limit via Sum and Constant Multiple Rules (Easy)

Evaluate:

$$
\lim_{x \to 0} \frac{(2 + x)\sin(2 + x) - 2\sin 2}{x}
$$

**Idea / Strategy:** Expand the numerator to isolate $\sin(2+x) - \sin 2$ and $x\sin(2+x)$, then apply the Sum Rule and Constant Multiple Rule after using the sine difference-to-product identity.

**Step 1:** Separate the numerator by distributing $(2 + x)\sin(2 + x) = 2\sin(2+x) + x\sin(2+x)$:

$$
\lim_{x \to 0} \frac{2\sin(2 + x) + x\sin(2 + x) - 2\sin 2}{x} = \lim_{x \to 0} \left( \frac{2\{\sin(2 + x) - \sin 2\}}{x} + \sin(2 + x) \right)
$$

**Step 2:** Apply the identity $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ to the first term:

$$
= \lim_{x \to 0} \left( \frac{2 \times 2\cos\left(2 + \frac{x}{2}\right)\sin\left(\frac{x}{2}\right)}{x} + \sin(2 + x) \right)
$$

**Step 3:** Rewrite $\frac{2\sin(x/2)}{x}$ as $\frac{\sin(x/2)}{x/2}$ and check that both pieces have finite limits as $x \to 0$:

$$
= \lim_{x \to 0} \left( 2\cos\left(2 + \frac{x}{2}\right) \times \frac{\sin\left(\frac{x}{2}\right)}{\frac{x}{2}} \right) + \lim_{x \to 0} \sin(2 + x)
$$

Using the Product Rule on the first term (since $\lim_{x \to 0} 2\cos(2 + x/2) = 2\cos 2$ and $\lim_{x \to 0} \frac{\sin(x/2)}{x/2} = 1$, both finite) and the Sum Rule:

$$
= (2\cos 2 \times 1) + \sin 2 = 2\cos 2 + \sin 2
$$

#### Example 2: Factoring Out a Finite Non-Zero Term via the Product Rule (Medium)

Evaluate:

$$
\lim_{x \to 0} \frac{e^{\tan x} - e^x}{\tan x - x}
$$

**Idea / Strategy:** Factor out $e^x$ from the numerator so the remaining fraction takes the standard exponential form $\frac{e^y - 1}{y}$ with $y = \tan x - x \to 0$, then apply the Product Rule.

**Step 1:** Factor out $e^x$ in the numerator:

$$
\lim_{x \to 0} \frac{e^{\tan x} - e^x}{\tan x - x} = \lim_{x \to 0} \frac{e^x (e^{\tan x - x} - 1)}{\tan x - x}
$$

**Step 2:** Set $y = \tan x - x$. As $x \to 0$, both $\tan x \to 0$ and $x \to 0$, so by the Difference Rule, $y \to 0$. Both $\lim_{x \to 0} e^x = e^0 = 1$ and $\lim_{y \to 0} \frac{e^y - 1}{y} = 1$ exist finitely.

**Step 3:** Apply the Product Rule:

$$
= \left(\lim_{x \to 0} e^x\right) \times \left(\lim_{y \to 0} \frac{e^y - 1}{y}\right) = 1 \times 1 = 1
$$

#### Example 3: Combining Standard Limits at Infinity via the Product Rule (JEE Level)

Evaluate:

$$
\lim_{n \to \infty} \frac{\sin\left(\frac{a}{n}\right)}{\tan\left(\frac{b}{n + 1}\right)}
$$

**Idea / Strategy:** As $n \to \infty$, $\frac{a}{n} \to 0$ and $\frac{b}{n+1} \to 0$. Multiply and divide by $\frac{a}{n}$ and $\frac{b}{n+1}$ to create standard trigonometric limits, then apply the Product Rule.

**Step 1:** Rewrite the expression by introducing $\frac{a}{n}$ and $\frac{b}{n+1}$:

$$
\lim_{n \to \infty} \frac{\sin\left(\frac{a}{n}\right)}{\tan\left(\frac{b}{n + 1}\right)} = \lim_{n \to \infty} \left[ \left(\frac{\sin\left(\frac{a}{n}\right)}{\frac{a}{n}}\right) \times \left(\frac{\frac{b}{n + 1}}{\tan\left(\frac{b}{n + 1}\right)}\right) \times \frac{a(n + 1)}{nb} \right]
$$

**Step 2:** Check each factor's limit as $n \to \infty$:
- $\lim_{n \to \infty} \frac{\sin(a/n)}{a/n} = 1$ (provided $a \neq 0$; if $a = 0$ and $b \neq 0$, the numerator is identically $0$ so the limit is $0 = a/b$).
- $\lim_{n \to \infty} \frac{b/(n+1)}{\tan(b/(n+1))} = 1$ (for $b \neq 0$).
- $\lim_{n \to \infty} \frac{a(n+1)}{nb} = \frac{a}{b} \lim_{n \to \infty} \left(1 + \frac{1}{n}\right) = \frac{a}{b} \times 1 = \frac{a}{b}$.

**Step 3:** Since all three limits are finite, apply the Product Rule:

$$
= 1 \times 1 \times \frac{a}{b} = \frac{a}{b}
$$

---

### 2. Quotient Rule and Power Rule

If $\lim_{x \to a} f(x) = l$ and $\lim_{x \to a} g(x) = m$ (both finite):

1. **Quotient Rule:**
   

$$
\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{l}{m}, \quad \text{provided } m \neq 0
$$

2. **Power Rule:**
   

$$
\text{If } p \text{ and } q \text{ are integers, then } \lim_{x \to a} [f(x)]^{p/q} = l^{p/q}, \quad \text{provided } l^{p/q} \text{ is a real number.}
$$

*(Note: In the PDF, the Power Rule uses integers $m$ and $n$ as $[f(x)]^{m/n} \to l^{m/n}$; we write $p/q$ here only when $m$ already denotes $\lim g(x)$ to avoid symbol collision.)*

**Domain & Edge-Case Check:**
- For the Quotient Rule, if $m = 0$, you **cannot** divide by $m$. Either the limit does not exist (if $l \neq 0$), or it is an indeterminate $\frac{0}{0}$ form (if $l = 0$).
- For the Power Rule, if $q$ is even (such as a square root, $p/q = 1/2$), $l$ must be non-negative so that $l^{p/q}$ is real. Also, if $p/q < 0$, $l$ must be non-zero.

#### Example 4: Rationalization Followed by Quotient and Power Rules (Easy)

Evaluate:

$$
\lim_{x \to 1} \frac{4 - \sqrt{15x + 1}}{2 - \sqrt{3x + 1}}
$$

**Idea / Strategy:** Direct substitution gives $\frac{4 - 4}{2 - 2} = \frac{0}{0}$, so the Quotient Rule does not apply yet. Rationalize both numerator and denominator to cancel $(x - 1)$, then apply the Quotient and Power Rules.

**Step 1:** Multiply numerator and denominator by $(4 + \sqrt{15x + 1})(2 + \sqrt{3x + 1})$:

$$
\lim_{x \to 1} \frac{(4 - \sqrt{15x + 1})(4 + \sqrt{15x + 1})(2 + \sqrt{3x + 1})}{(2 - \sqrt{3x + 1})(2 + \sqrt{3x + 1})(4 + \sqrt{15x + 1})}
$$

**Step 2:** Simplify using $(A - B)(A + B) = A^2 - B^2$:

$$
= \lim_{x \to 1} \frac{(16 - (15x + 1))(2 + \sqrt{3x + 1})}{(4 - (3x + 1))(4 + \sqrt{15x + 1})} = \lim_{x \to 1} \frac{15(1 - x)}{3(1 - x)} \times \frac{2 + \sqrt{3x + 1}}{4 + \sqrt{15x + 1}}
$$

**Step 3:** Since $x \to 1$ implies $x \neq 1$, cancel $(1 - x)$:

$$
= \lim_{x \to 1} 5 \times \frac{2 + \sqrt{3x + 1}}{4 + \sqrt{15x + 1}}
$$

Now the denominator approaches $4 + \sqrt{16} = 8 \neq 0$, and both square roots have positive radicands ($4 > 0$ and $16 > 0$). Applying the Power, Sum, and Quotient Rules:

$$
= 5 \times \frac{2 + \sqrt{4}}{4 + \sqrt{16}} = 5 \times \frac{4}{8} = \frac{5}{2}
$$

#### Example 5: Double Rationalization with Radicals (Medium)

Evaluate:

$$
\lim_{x \to 1} \frac{\sqrt{x^2 + 8} - \sqrt{10 - x^2}}{\sqrt{x^2 + 3} - \sqrt{5 - x^2}}
$$

**Idea / Strategy:** At $x = 1$, this gives $\frac{3 - 3}{2 - 2} = \frac{0}{0}$. Multiply by the conjugates of both the numerator and the denominator to cancel the common $(x^2 - 1)$ factor.

**Step 1:** Multiply by $\frac{\sqrt{x^2 + 8} + \sqrt{10 - x^2}}{\sqrt{x^2 + 8} + \sqrt{10 - x^2}}$ and $\frac{\sqrt{x^2 + 3} + \sqrt{5 - x^2}}{\sqrt{x^2 + 3} + \sqrt{5 - x^2}}$:

$$
\lim_{x \to 1} \frac{(x^2 + 8) - (10 - x^2)}{(x^2 + 3) - (5 - x^2)} \times \frac{\sqrt{x^2 + 3} + \sqrt{5 - x^2}}{\sqrt{x^2 + 8} + \sqrt{10 - x^2}}
$$

**Step 2:** Simplify the rational factor:

$$
\frac{2x^2 - 2}{2x^2 - 2} = 1 \quad (\text{for } x \neq \pm 1)
$$

**Step 3:** Apply the Power, Sum, and Quotient Rules to the remaining expression (radicands at $x = 1$ are $4, 4, 9, 9 > 0$, and denominator is $6 \neq 0$):

$$
= \lim_{x \to 1} \frac{\sqrt{x^2 + 3} + \sqrt{5 - x^2}}{\sqrt{x^2 + 8} + \sqrt{10 - x^2}} = \frac{2 + 2}{3 + 3} = \frac{4}{6} = \frac{2}{3}
$$

#### Example 6: Trigonometric Quotient with Power Rule (JEE Level)

Evaluate:

$$
\lim_{x \to 0} \frac{x^3 \cot x}{1 - \cos x}
$$

**Idea / Strategy:** Convert $\cot x$ to $\frac{\cos x}{\sin x}$ and multiply numerator and denominator by $1 + \cos x$ to turn $1 - \cos^2 x$ into $\sin^2 x$, creating $\left(\frac{x}{\sin x}\right)^3$.

**Step 1:** Rewrite $\cot x$ and multiply by $\frac{1 + \cos x}{1 + \cos x}$:

$$
\lim_{x \to 0} \frac{x^3 \cos x}{\sin x (1 - \cos x)} = \lim_{x \to 0} \frac{x^3 \cos x (1 + \cos x)}{\sin x (1 - \cos^2 x)} = \lim_{x \to 0} \left(\frac{x}{\sin x}\right)^3 \cos x (1 + \cos x)
$$

**Step 2:** Check finite limits of each factor:
- $\lim_{x \to 0} \frac{x}{\sin x} = 1$, so by the Power Rule, $\lim_{x \to 0} \left(\frac{x}{\sin x}\right)^3 = 1^3 = 1$.
- $\lim_{x \to 0} \cos x = 1$ and $\lim_{x \to 0} (1 + \cos x) = 2$.

**Step 3:** Apply the Product Rule:

$$
= 1 \times 1 \times 2 = 2
$$

---

### 3. Composite Function Rule

If $\lim_{x \to a} g(x) = m$ and $f(x)$ is **continuous** at $x = m$, then you can pass the limit inside $f$:

$$
\lim_{x \to a} f[g(x)] = f\left(\lim_{x \to a} g(x)\right) = f(m)
$$

**Classic Example from the PDF:**

$$
\lim_{x \to a} \ln(g(x)) = \ln\left[\lim_{x \to a} g(x)\right] = \ln(m)
$$

provided $\ln x$ is continuous at $x = m$ (which requires $m > 0$), where $m = \lim_{x \to a} g(x)$.

**Intuition:** Continuity at $m$ means $f$ has no jump or hole at $m$. So as $g(x)$ gets close to $m$, $f(g(x))$ must get close to $f(m)$.

#### Example 7: Using Logarithmic Limit Structure and Quotient Rule (Easy)

Evaluate:

$$
\lim_{x \to 0} \frac{x \ln(1 + 2\tan x)}{1 - \cos x}
$$

**Idea / Strategy:** Group $\frac{\ln(1 + 2\tan x)}{2\tan x}$ and $\frac{2\tan x}{x}$, and pair $x^2$ with $1 - \cos x$ so every factor approaches a finite non-zero limit.

**Step 1:** Multiply and divide by $2\tan x$ and $x$:

$$
\lim_{x \to 0} \frac{x \ln(1 + 2\tan x)}{1 - \cos x} = \lim_{x \to 0} \left[ \frac{\ln(1 + 2\tan x)}{2\tan x} \times \frac{2\tan x}{x} \times \frac{x^2}{1 - \cos x} \right]
$$

**Step 2:** Recall $1 - \cos x = 2\sin^2\left(\frac{x}{2}\right)$, so:

$$
\lim_{x \to 0} \frac{x^2}{1 - \cos x} = \lim_{x \to 0} \frac{x^2}{2\sin^2\left(\frac{x}{2}\right)} = \lim_{x \to 0} \frac{2}{\left(\frac{\sin(x/2)}{x/2}\right)^2} = \frac{2}{1^2} = 2
$$

**Step 3:** Evaluate the remaining finite limits and apply the Product Rule:
- As $x \to 0$, $2\tan x \to 0$, so $\lim_{x \to 0} \frac{\ln(1 + 2\tan x)}{2\tan x} = 1$.
- $\lim_{x \to 0} \frac{2\tan x}{x} = 2 \times 1 = 2$.

Multiplying the three finite limits:

$$
= 1 \times 2 \times 2 = 4
$$

#### Example 8: Composite Exponential Limits with Quotient Rule (Medium)

Evaluate:

$$
\lim_{x \to 0} \left(\frac{1 + \tan x}{1 + \sin x}\right)^{\csc x}
$$

**Idea / Strategy:** Split the fraction into $(1 + \tan x)^{\csc x}$ and $\frac{1}{(1 + \sin x)^{\csc x}}$, rewrite $(1 + \tan x)^{\csc x}$ using $(1 + \tan x)^{\cot x}$ raised to $\sec x$, and apply the Composite, Product, and Quotient Rules.

**Step 1:** Separate numerator and denominator:

$$
\lim_{x \to 0} \left[ (1 + \tan x)^{\csc x} \times \frac{1}{(1 + \sin x)^{\csc x}} \right] = \lim_{x \to 0} \left[ \left\{(1 + \tan x)^{\cot x}\right\}^{\sec x} \times \frac{1}{(1 + \sin x)^{\csc x}} \right]
$$

**Step 2:** Evaluate each finite limit as $x \to 0$:
- Since $\tan x \to 0$, $\lim_{x \to 0} (1 + \tan x)^{1/\tan x} = e$, and $\lim_{x \to 0} \sec x = \sec 0 = 1$. By continuity of the exponential/power map, $\lim_{x \to 0} \left\{(1 + \tan x)^{\cot x}\right\}^{\sec x} = e^1 = e$.
- Since $\sin x \to 0$, $\lim_{x \to 0} (1 + \sin x)^{1/\sin x} = e$.

**Step 3:** Apply the Quotient Rule:

$$
= e \times \frac{1}{e} = 1
$$

#### Example 9: Piecewise Limit Behavior and Quotient Rule (JEE Level)

Given $h(x) = \lim_{n \to \infty} \frac{x^{2n} f(x) + g(x)}{x^{2n} + 1}$, where $f(x)$ and $g(x)$ are bounded functions with $f(2) = 5$ and $g\left(\frac{1}{2}\right) = -3$, find the value of $h(2) - 2h\left(\frac{1}{2}\right)$.

**Idea / Strategy:** As $n \to \infty$, $x^{2n}$ behaves completely differently depending on whether $|x| < 1$, $|x| = 1$, or $|x| > 1$. Evaluate $h(x)$ case by case using the Quotient Rule.

**Step 1:** Analyze $h(x) = \lim_{n \to \infty} \frac{x^{2n} f(x) + g(x)}{x^{2n} + 1}$ across the three regions:
- **Case 1 ($|x| < 1$):** Here $\lim_{n \to \infty} x^{2n} = 0$. By the Sum and Quotient Rules (denominator $\to 0 + 1 = 1 \neq 0$):
  

$$
h(x) = \frac{0 \cdot f(x) + g(x)}{0 + 1} = g(x)
$$

- **Case 2 ($|x| = 1$):** Here $x^{2n} = 1$ for all $n$, so:
  

$$
h(x) = \frac{f(x) + g(x)}{2}
$$

- **Case 3 ($|x| > 1$):** Divide numerator and denominator by $x^{2n}$. Since $\lim_{n \to \infty} \frac{1}{x^{2n}} = 0$ and $g(x)$ is bounded:
  

$$
h(x) = \lim_{n \to \infty} \frac{f(x) + \frac{g(x)}{x^{2n}}}{1 + \frac{1}{x^{2n}}} = \frac{f(x) + 0}{1 + 0} = f(x)
$$

**Step 2:** Compute $h(2)$ and $h\left(\frac{1}{2}\right)$:
- Since $|2| > 1$, $h(2) = f(2) = 5$.
- Since $\left|\frac{1}{2}\right| < 1$, $h\left(\frac{1}{2}\right) = g\left(\frac{1}{2}\right) = -3$.

**Step 3:** Substitute into the required expression:

$$
h(2) - 2h\left(\frac{1}{2}\right) = 5 - 2(-3) = 5 + 6 = 11
$$

---

## Section 5: The Seven Indeterminate Forms

When evaluating $\lim_{x \to a}$, if direct substitution of the limiting behaviors yields any of the following **seven indeterminate forms**, the limit cannot be determined by inspection alone:

$$
\frac{0}{0}, \quad \frac{\infty}{\infty}, \quad \infty - \infty, \quad 0 \times \infty, \quad 1^\infty, \quad 0^0, \quad \infty^0
$$

Initially, we handle the **first five forms** ($\frac{0}{0}, \frac{\infty}{\infty}, \infty - \infty, 0 \times \infty, 1^\infty$) using algebraic, trigonometric, exponential, and series-expansion methods; the last two forms ($0^0$ and $\infty^0$) are evaluated after learning differentiation.

### Note 1: Approaching Values vs. Exact Values

In $0 \times \infty$, $\frac{0}{0}$, $1^\infty$, and $0^0$, the symbols $0$ and $1$ are **not exact numbers** they represent quantities **approaching** $0$ or $1$.
- If the base is **exact** $1$, then $1^\infty = 1$ (since $1^n = 1$ for every $n$).
- If the base only **approaches** $1$ (e.g., $1 + \frac{1}{x}$ as $x \to \infty$), then raising it to a power approaching $\infty$ creates a tug-of-war ($1^\infty$), which can converge to $e$, $e^{-8}$, $1$, or anything else depending on the rates of approach!

#### Example 10: $\frac{0}{0}$ Form via Series Expansion (Easy)

Evaluate:

$$
\lim_{x \to 0} \frac{\sin x - x + \frac{x^3}{6}}{x^5}
$$

**Idea / Strategy:** Direct substitution gives $\frac{0}{0}$. Expand $\sin x$ using its Maclaurin series up to $x^5$ to cancel the lower-order terms.

**Step 1:** Substitute $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \dots$ (where $3! = 6$ and $5! = 120$):

$$
\lim_{x \to 0} \frac{\left(x - \frac{x^3}{6} + \frac{x^5}{120} - \dots\right) - x + \frac{x^3}{6}}{x^5}
$$

**Step 2:** Cancel $x - x$ and $-\frac{x^3}{6} + \frac{x^3}{6}$, then divide by $x^5$:

$$
= \lim_{x \to 0} \frac{\frac{x^5}{120} - \frac{x^7}{7!} + \dots}{x^5} = \lim_{x \to 0} \left(\frac{1}{120} - \frac{x^2}{7!} + \dots\right) = \frac{1}{120}
$$

#### Example 11: $\infty - \infty$ Form Converted to $\frac{0}{0}$ via Factorization (Medium)

Evaluate:

$$
\lim_{x \to 2} \left[ \frac{1}{x - 2} - \frac{2(2x - 3)}{x^3 - 3x^2 + 2x} \right]
$$

**Idea / Strategy:** As $x \to 2$, both fractions blow up ($\infty - \infty$ form). Factor the denominator $x^3 - 3x^2 + 2x$, combine into a single fraction ($\frac{0}{0}$ form), and cancel $(x - 2)$.

**Step 1:** Factor $x^3 - 3x^2 + 2x = x(x^2 - 3x + 2) = x(x - 1)(x - 2)$:

$$
\lim_{x \to 2} \left[ \frac{1}{x - 2} - \frac{2(2x - 3)}{x(x - 1)(x - 2)} \right] = \lim_{x \to 2} \frac{x(x - 1) - 2(2x - 3)}{x(x - 1)(x - 2)}
$$

**Step 2:** Expand and factor the numerator:

$$
x^2 - x - 4x + 6 = x^2 - 5x + 6 = (x - 2)(x - 3)
$$

**Step 3:** Cancel $(x - 2)$ (valid since $x \to 2 \implies x \neq 2$) and apply the Quotient Rule:

$$
= \lim_{x \to 2} \frac{(x - 2)(x - 3)}{x(x - 1)(x - 2)} = \lim_{x \to 2} \frac{x - 3}{x(x - 1)} = \frac{2 - 3}{2(2 - 1)} = -\frac{1}{2}
$$

#### Example 12: $1^\infty$ Form Using the Exponential Rule (Medium)

Evaluate:

$$\lim_{x \to \infty} \left(\frac{2x^2 - 1}{2x^2 + 3}\right)^{4x^2 + 2}$$

**Idea / Strategy:** As $x \to \infty$, the base $\frac{2x^2 - 1}{2x^2 + 3} \to 1$ (approaching $1$, not exact $1$) and the exponent $4x^2 + 2 \to \infty$. Use the standard $1^\infty$ formula: if $\lim_{x \to a} f(x) = 1$ and $\lim_{x \to a} \phi(x) = \infty$, then $\lim_{x \to a} [f(x)]^{\phi(x)} = e^{\lim_{x \to a} \phi(x)[f(x) - 1]}$.

**Step 1:** Compute $f(x) - 1$:

$$\frac{2x^2 - 1}{2x^2 + 3} - 1 = \frac{2x^2 - 1 - 2x^2 - 3}{2x^2 + 3} = \frac{-4}{2x^2 + 3}$$

**Step 2:** Multiply by the exponent $\phi(x) = 4x^2 + 2$ and take the limit as $x \to \infty$:

$$k = \lim_{x \to \infty} \frac{-4(4x^2 + 2)}{2x^2 + 3} = \lim_{x \to \infty} \frac{-4\left(4 + \frac{2}{x^2}\right)}{2 + \frac{3}{x^2}} = \frac{-16}{2} = -8$$

**Step 3:** Conclude the limit:

$$\lim_{x \to \infty} \left(\frac{2x^2 - 1}{2x^2 + 3}\right)^{4x^2 + 2} = e^{-8}$$

#### Example 13: $1^\infty$ Form with Unknown Parameters (JEE Level)

If $\lim_{x \to \infty} \left(1 + \frac{a}{x} + \frac{b}{x^2}\right)^{2x} = e^2$, find the values of $a$ and $b$.

**Idea / Strategy:** As $x \to \infty$, the base $1 + \frac{a}{x} + \frac{b}{x^2} \to 1$ and the exponent $2x \to \infty$, giving a $1^\infty$ form. Apply the $1^\infty$ formula and equate the resulting exponent to $2$.

**Step 1:** Write the limit in the form $\left[(1 + u)^{1/u}\right]^{2x \cdot u}$ where $u = \frac{a}{x} + \frac{b}{x^2} \to 0$:

$$\lim_{x \to \infty} \left[ \left(1 + \frac{ax + b}{x^2}\right)^{\frac{x^2}{ax + b}} \right]^{\frac{2(ax + b)}{x}} = e^2$$

**Step 2:** Evaluate the outer exponent as $x \to \infty$:

$$\lim_{x \to \infty} \frac{2(ax + b)}{x} = \lim_{x \to \infty} 2\left(a + \frac{b}{x}\right) = 2a$$

**Step 3:** Equate exponents:

$$e^{2a} = e^2 \implies 2a = 2 \implies a = 1$$

Notice that $\frac{b}{x} \to 0$ regardless of the value of $b$. Therefore, $a = 1$ and $b \in \mathbb{R}$.

---

### Note 2: Infinity ($\infty$) as a Symbol and Determinate Forms

We cannot plot $\infty$ on paper. **Infinity ($\infty$) is a symbol, not a number**, and it **does not obey the laws of elementary algebra**. You cannot cancel $\infty - \infty = 0$ or $\frac{\infty}{\infty} = 1$.

![Graph of a function approaching a horizontal asymptote as x grows toward infinity](assets/limit-at-infinity-graph.webp)
*Figure: Behavior of a function as x grows without bound toward infinity, illustrating how limits at infinity are analyzed.*

However, when two quantities reinforce each other in the same direction instead of fighting, the result is **determinate** (fixed, not indeterminate):

| Expression | Meaning as a Limit | Determinate Outcome | Why It Is Determinate |
| :--- | :--- | :--- | :--- |
| $\infty + \infty$ | Adding two unboundedly large positive quantities | $\to \infty$ | Both grow without bound in the same direction |
| $\infty \times \infty$ | Multiplying two unboundedly large positive quantities | $\to \infty$ | Product grows even faster without bound |
| $\infty^\infty$ | Raising an unboundedly large base to an unboundedly large positive power | $\to \infty$ | Both base and exponent push the value upward |
| $0^\infty$ | Raising a quantity approaching $0^+$ to an unboundedly large positive power | $\to 0$ | Taking high powers of a tiny positive number shrinks it to $0$ |

#### Example 14: $\frac{\infty}{\infty}$ Form via Dividing by Highest Power (Easy)

Evaluate:

$$\lim_{x \to \infty} \frac{x^2 + x + 1}{3x^2 + 2x - 5}$$

**Idea / Strategy:** Direct evaluation gives $\frac{\infty}{\infty}$. Substitute $x = \frac{1}{y}$ (so $y \to 0^+$ as $x \to \infty$), or equivalently divide numerator and denominator by $x^2$, then apply the Quotient Rule.

**Step 1:** Put $x = \frac{1}{y}$; as $x \to \infty$, $y \to 0$:

$$\lim_{x \to \infty} \frac{x^2 + x + 1}{3x^2 + 2x - 5} = \lim_{y \to 0} \frac{\frac{1}{y^2} + \frac{1}{y} + 1}{\frac{3}{y^2} + \frac{2}{y} - 5} = \lim_{y \to 0} \frac{1 + y + y^2}{3 + 2y - 5y^2}$$

**Step 2:** Apply the Sum and Quotient Rules (denominator approaches $3 \neq 0$):

$$= \frac{1 + 0 + 0}{3 + 0 - 0} = \frac{1}{3}$$

#### Example 15: Spotting a Determinate Form Disguised as $1^\infty$ (Medium)

Evaluate:

$$\lim_{x \to \infty} \left(\frac{7x^2 + 1}{5x^2 - 1}\right)^{\frac{x^5}{1 - x^3}}$$

**Idea / Strategy:** Always check the base limit *before* applying the $1^\infty$ formula! Here the base does **not** approach $1$.

**Step 1:** Find the limit of the base $f(x) = \frac{7x^2 + 1}{5x^2 - 1}$ as $x \to \infty$:

$$\lim_{x \to \infty} \frac{7x^2 + 1}{5x^2 - 1} = \lim_{x \to \infty} \frac{7 + \frac{1}{x^2}}{5 - \frac{1}{x^2}} = \frac{7}{5}$$

**Step 2:** Find the limit of the exponent $\phi(x) = \frac{x^5}{1 - x^3}$ as $x \to \infty$:

$$\lim_{x \to \infty} \frac{x^5}{1 - x^3} = \lim_{x \to \infty} \frac{x^2}{\frac{1}{x^3} - 1} = -\infty$$

**Step 3:** Combine base and exponent. Since $\frac{7}{5} > 1$ and the exponent tends to $-\infty$, this is of the determinate form $\left(\frac{7}{5}\right)^{-\infty} = \left(\frac{5}{7}\right)^{+\infty}$:

$$\lim_{x \to \infty} [f(x)]^{\phi(x)} = \left(\frac{7}{5}\right)^{-\infty} = 0$$

#### Example 16: $\infty - \infty$ Form at Infinity with Parameters (JEE Level)

If $\lim_{x \to \infty} \left(\frac{x^3 + 1}{x^2 + 1} - (ax + b)\right) = 2$, find $a$ and $b$.

**Idea / Strategy:** Combine the two terms into a single rational function ($\frac{\infty}{\infty}$ form). For the limit to be finite ($2$), the degree of the numerator cannot exceed the degree of the denominator ($x^2$), forcing the $x^3$ coefficient to be $0$.

**Step 1:** Combine over the common denominator $x^2 + 1$:

$$\lim_{x \to \infty} \frac{(x^3 + 1) - (ax + b)(x^2 + 1)}{x^2 + 1} = \lim_{x \to \infty} \frac{x^3(1 - a) - bx^2 - ax + (1 - b)}{x^2 + 1} = 2$$

**Step 2:** Divide numerator and denominator by $x^2$:

$$\lim_{x \to \infty} \frac{x(1 - a) - b - \frac{a}{x} + \frac{1 - b}{x^2}}{1 + \frac{1}{x^2}} = 2$$

**Step 3:** For the limit to be finite as $x \to \infty$, the coefficient of $x$ must vanish:

$$1 - a = 0 \implies a = 1$$

With $a = 1$, the remaining limit becomes:

$$\frac{-b - 0 + 0}{1 + 0} = -b = 2 \implies b = -2$$

Thus, $a = 1$ and $b = -2$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Sum Rule** | $\lim_{x \to a} \{f(x) + g(x)\} = l + m$ | $\lim_{x \to a} f(x) = l, \lim_{x \to a} g(x) = m$ exist finitely |
| **Difference Rule** | $\lim_{x \to a} \{f(x) - g(x)\} = l - m$ | $l, m$ exist finitely |
| **Product Rule** | $\lim_{x \to a} f(x) g(x) = l m$ | $l, m$ exist finitely |
| **Quotient Rule** | $\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{l}{m}$ | $l, m$ exist finitely and $m \neq 0$ |
| **Constant Multiple Rule** | $\lim_{x \to a} k f(x) = k l$ | $k$ is a constant; $l$ exists finitely |
| **Power Rule** | $\lim_{x \to a} [f(x)]^{p/q} = l^{p/q}$ | $p, q \in \mathbb{Z}$; $l^{p/q}$ is a real number |
| **Composite Rule** | $\lim_{x \to a} f[g(x)] = f(m)$ | $\lim_{x \to a} g(x) = m$ and $f$ is continuous at $m$ |
| **Logarithmic Composite** | $\lim_{x \to a} \ln(g(x)) = \ln(m)$ | $\lim_{x \to a} g(x) = m > 0$ ($\ln x$ continuous at $m$) |
| **7 Indeterminate Forms** | $\frac{0}{0}, \frac{\infty}{\infty}, \infty - \infty, 0 \times \infty, 1^\infty, 0^0, \infty^0$ | $0, 1$ are approaching values; simplify before evaluating |
| **4 Determinate Forms** | $\infty + \infty \to \infty$, $\infty \times \infty \to \infty$, $\infty^\infty \to \infty$, $0^\infty \to 0$ | $\infty$ is a symbol, not a number |

---

## Common Mistakes and JEE Traps

1. **Splitting a limit before checking that each piece is finite:**
   - **Wrong:** Writing $\lim_{x \to 2} \left[\frac{1}{x-2} - \frac{2(2x-3)}{x^3-3x^2+2x}\right] = \lim_{x \to 2} \frac{1}{x-2} - \lim_{x \to 2} \frac{2(2x-3)}{x^3-3x^2+2x} = \infty - \infty = 0$.
   - **Right:** The Difference Rule only applies when *both* limits are finite. Combine into a single fraction first (Example 11), cancel $(x-2)$, and get $-\frac{1}{2}$.

2. **Treating $1^\infty$ as $1$ or applying the $1^\infty$ formula when the base does not approach $1$:**
   - **Wrong:** Claiming $\lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = 1$ (treating the base as exact $1$), OR using $e^{\lim \phi(x)(f(x)-1)}$ on $\lim_{x \to \infty} \left(\frac{7x^2+1}{5x^2-1}\right)^{\frac{x^5}{1-x^3}}$.
   - **Right:** In $1^\infty$, the base is *approaching* $1$, so $\left(1 + \frac{1}{x}\right)^x \to e$. Conversely, $\frac{7x^2+1}{5x^2-1} \to \frac{7}{5} \neq 1$, so Example 15 is a determinate form $\left(\frac{7}{5}\right)^{-\infty} = 0$.

3. **Using the Quotient Rule when the denominator approaches $0$:**
   - **Wrong:** Evaluating $\lim_{x \to 1} \frac{4 - \sqrt{15x+1}}{2 - \sqrt{3x+1}}$ by plugging in $x = 1$ and concluding "does not exist because denominator is $0$."
   - **Right:** When both numerator and denominator approach $0$, it is a $\frac{0}{0}$ indeterminate form. Rationalize to cancel $(1 - x)$ and obtain $\frac{5}{2}$ (Example 4).

4. **Passing a limit inside a discontinuous function:**
   - **Wrong:** Applying $\lim_{x \to a} f[g(x)] = f\left(\lim_{x \to a} g(x)\right)$ when $f$ has a jump or is undefined at $m = \lim_{x \to a} g(x)$ (for example, $\ln(g(x))$ when $g(x) \to 0$).
   - **Right:** Verify that $f$ is continuous at $m$ before swapping $\lim$ and $f$.

---

## Quick Check (Try It Yourself)

1. Evaluate $\lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x}$.

<details>
<summary>Show Answer & Explanation</summary>

This is a $\frac{0}{0}$ indeterminate form. Using the series expansions $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$, $e^{-x} = 1 - x + \frac{x^2}{2!} - \frac{x^3}{3!} + \dots$, and $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots$:

$$\lim_{x \to 0} \frac{\left(1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \dots\right) - \left(1 - x + \frac{x^2}{2} - \frac{x^3}{6} + \dots\right) - 2x}{x - \left(x - \frac{x^3}{6} + \frac{x^5}{120} - \dots\right)}$$

$$= \lim_{x \to 0} \frac{\frac{x^3}{3} + \frac{x^5}{60} + \dots}{\frac{x^3}{6} - \frac{x^5}{120} + \dots} = \lim_{x \to 0} \frac{\frac{1}{3} + \frac{x^2}{60} + \dots}{\frac{1}{6} - \frac{x^2}{120} + \dots} = \frac{1/3}{1/6} = 2$$

</details>

2. Evaluate $\lim_{x \to 1} (\log_3 3x)^{\log_x 3}$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite $\log_3(3x) = \log_3 3 + \log_3 x = 1 + \log_3 x$ and $\log_x 3 = \frac{1}{\log_3 x}$. As $x \to 1$, $\log_3 x \to 0$, so this is a $1^\infty$ indeterminate form:

$$\lim_{x \to 1} (1 + \log_3 x)^{\frac{1}{\log_3 x}} = e$$

</details>

3. Suppose $\lim_{x \to a} f(x) = 4$ and $\lim_{x \to a} g(x) = 0$. Can you apply the Quotient Rule to $\lim_{x \to a} \frac{f(x)}{g(x)}$? How does this differ from the case $\lim_{x \to a} f(x) = 0$ and $\lim_{x \to a} g(x) = 0$?

<details>
<summary>Show Answer & Explanation</summary>

No the Quotient Rule requires $m = \lim_{x \to a} g(x) \neq 0$.

- When $l = 4$ and $m = 0$, the ratio $\frac{f(x)}{g(x)}$ grows unboundedly in magnitude ($\pm\infty$), so the finite limit does not exist.
- When $l = 0$ and $m = 0$, it is the $\frac{0}{0}$ indeterminate form, where the limit may still exist finitely after algebraic, trigonometric, or series simplification.

</details>

