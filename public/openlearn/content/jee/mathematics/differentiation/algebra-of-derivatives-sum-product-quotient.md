# Algebra of Derivatives: Sum, Product, and Quotient Rules

## Introduction

In calculus, knowing the derivatives of basic building-block functions like $x^n$, $e^x$, $\ln x$, $\sin x$, and $\tan^{-1} x$ is only the first step. Real JEE problems rarely hand you a single, isolated function. Instead, they combine functions using addition, subtraction, multiplication, and division such as $x^2 e^x \ln x$ or $\frac{x^3 + x^2 + 1}{x^2 + 1}$.

Think of the algebra of derivatives like knowing how to assemble a machine from standard parts: once you know the rate of change of each individual part, the **Sum**, **Difference**, **Constant Multiple**, **Product**, and **Quotient Rules** tell you exactly how the combined expression changes.

### Prerequisites

Before diving in, make sure you are comfortable with the standard derivatives of algebraic, exponential, logarithmic, trigonometric, and inverse trigonometric functions:

| Function $f(x)$ | Derivative $f'(x)$ | Condition / Domain |
| :--- | :--- | :--- |
| $c$ (constant) | $0$ | $x \in \mathbb{R}$ |
| $x^n$ | $nx^{n-1}$ | $x \in \mathbb{R}$ (or $x > 0$ for general real $n$) |
| $e^x$ | $e^x$ | $x \in \mathbb{R}$ |
| $\ln x$ | $\frac{1}{x}$ | $x > 0$ |
| $\sin x$ | $\cos x$ | $x \in \mathbb{R}$ |
| $\cos x$ | $-\sin x$ | $x \in \mathbb{R}$ |
| $\sin^{-1} x$ | $\frac{1}{\sqrt{1-x^2}}$ | $-1 < x < 1$ |
| $\cos^{-1} x$ | $-\frac{1}{\sqrt{1-x^2}}$ | $-1 < x < 1$ |
| $\tan^{-1} x$ | $\frac{1}{1+x^2}$ | $x \in \mathbb{R}$ |
| $\cot^{-1} x$ | $-\frac{1}{1+x^2}$ | $x \in \mathbb{R}$ |

---

## Sum, Difference, and Constant Multiple Rules

### Intuition

If two quantities are changing independently, the rate of change of their sum (or difference) is simply the sum (or difference) of their individual rates of change. Similarly, if you scale a function by a constant factor $k$, its rate of change scales by the exact same factor $k$.

### Formulas and Derivation

Let $f(x)$ and $g(x)$ be differentiable functions, and let $k$ be any constant. Using the operator $D$ to denote $\frac{d}{dx}$:

1. **Sum and Difference Rule:**

$$
D\big(f(x) \pm g(x)\big) = f'(x) \pm g'(x)
$$

2. **Constant Multiple Rule:**

$$
\frac{d}{dx}\big(k f(x)\big) = k \cdot \frac{d}{dx}f(x) = k f'(x)
$$

**Step-by-step derivation from First Principles:**

For $h(x) = f(x) + g(x)$:

$$
h'(x) = \lim_{\Delta x \to 0} \frac{[f(x + \Delta x) + g(x + \Delta x)] - [f(x) + g(x)]}{\Delta x}
$$

$$
h'(x) = \lim_{\Delta x \to 0} \left[ \frac{f(x + \Delta x) - f(x)}{\Delta x} + \frac{g(x + \Delta x) - g(x)}{\Delta x} \right] = f'(x) + g'(x)
$$

The exact same limit-splitting argument gives $D(f(x) - g(x)) = f'(x) - g'(x)$ and $\frac{d}{dx}(k f(x)) = k f'(x)$.

### Example 1: Differentiating a Linear Combination of Standard Functions

Find $\frac{dy}{dx}$ for:

$$
y = e^x + 3\ln x - 4\sin x
$$

**Idea / Strategy:** Apply the sum/difference rule term by term and pull out constant multipliers ($3$ and $-4$) using the constant multiple rule.

**Step 1:** Check the domain. Since $\ln x$ is present, the function is defined for $x > 0$.

**Step 2:** Differentiate each term individually:

$$
\frac{dy}{dx} = \frac{d}{dx}(e^x) + 3\frac{d}{dx}(\ln x) - 4\frac{d}{dx}(\sin x)
$$

**Step 3:** Substitute standard derivatives:

$$
\frac{dy}{dx} = e^x + \frac{3}{x} - 4\cos x \quad (x > 0)
$$

### Example 2: Using a Trigonometric Identity Before Applying the Sum Rule

If $y = e^x + 3\ln x - 4\tan^{-1} x + \sin 3x + 4\sin^3 x$, find $\frac{dy}{dx}$.

**Idea / Strategy:** Notice the pair $\sin 3x + 4\sin^3 x$. Recall the triple-angle identity $\sin 3x = 3\sin x - 4\sin^3 x$, which cancels the $4\sin^3 x$ term cleanly before we even differentiate.

**Step 1:** Rewrite $\sin 3x$ using $\sin 3x = 3\sin x - 4\sin^3 x$:

$$
y = e^x + 3\ln x - 4\tan^{-1} x + (3\sin x - 4\sin^3 x) + 4\sin^3 x
$$

$$
y = e^x + 3\ln x - 4\tan^{-1} x + 3\sin x
$$

**Step 2:** Check the domain. Because of $\ln x$, we require $x > 0$.

**Step 3:** Differentiate term by term using the sum/difference and constant multiple rules:

$$
\frac{dy}{dx} = e^x + 3\left(\frac{1}{x}\right) - 4\left(\frac{1}{1+x^2}\right) + 3\cos x
$$

$$
\frac{dy}{dx} = e^x + \frac{3}{x} - \frac{4}{1+x^2} + 3\cos x \quad (x > 0)
$$

---

## The Product Rule: Differentiating Products of Functions

![Geometric rectangle illustration of Leibniz's product rule showing area changes](assets/leibniz-product-rule.webp)
*Figure: Geometric interpretation of the product rule showing how a small change in both factors produces two main strip areas and a vanishing corner.*

### Intuition

A common beginner mistake is assuming that the derivative of a product $f(x)g(x)$ is $f'(x)g'(x)$. That is **false**. Imagine a rectangle with side lengths $f(x)$ and $g(x)$, so its area is $f(x)g(x)$. When $x$ increases slightly, both sides grow: the area increases by a strip of width $f'(x)\Delta x$ and height $g(x)$, plus a strip of height $g'(x)\Delta x$ and width $f(x)$ (the tiny corner $\Delta f \Delta g$ vanishes in the limit). That is why the derivative of a product has **two** terms!

### Formulas for 2, 3, and $n$ Functions

For differentiable functions:

1. **Two Functions:**

$$
D\big(f(x)g(x)\big) = f(x)g'(x) + g(x)f'(x)
$$

2. **Three Functions:**

$$
D\big(f(x)g(x)h(x)\big) = f(x)g(x)h'(x) + g(x)h(x)f'(x) + h(x)f(x)g'(x)
$$

3. **Generalization to $n$ Functions:**
Differentiate **one function at a time**, keep the remaining $n - 1$ functions unchanged, and add all $n$ resulting terms together:

$$
D\big(f_1 f_2 \cdots f_n\big) = f_1' f_2 \cdots f_n + f_1 f_2' \cdots f_n + \dots + f_1 f_2 \cdots f_n'
$$

### Example 3: Product of an Algebraic and an Inverse Trigonometric Function

Find $\frac{dy}{dx}$ for:

$$
y = x\sin^{-1} x
$$

**Idea / Strategy:** Identify the two factors $f(x) = x$ and $g(x) = \sin^{-1} x$, then apply the two-function product rule.

**Step 1:** Note the domain of differentiability. While $\sin^{-1} x$ is defined on $[-1, 1]$, its derivative $\frac{1}{\sqrt{1-x^2}}$ is defined for $-1 < x < 1$.

**Step 2:** Apply $D(f(x)g(x)) = f'(x)g(x) + f(x)g'(x)$:

$$
\frac{dy}{dx} = \frac{d}{dx}(x)\cdot \sin^{-1} x + x \cdot \frac{d}{dx}(\sin^{-1} x)
$$

$$
\frac{dy}{dx} = 1 \cdot \sin^{-1} x + x \cdot \frac{1}{\sqrt{1-x^2}}
$$

$$
\frac{dy}{dx} = \sin^{-1} x + \frac{x}{\sqrt{1-x^2}} \quad (-1 < x < 1)
$$

### Example 4: Product of Three Functions

Find $\frac{dy}{dx}$ for:

$$
y = x^2 e^x \ln x
$$

**Idea / Strategy:** Use the three-function product rule: differentiate one factor at a time while keeping the other two factors intact.

**Step 1:** Note the domain: $\ln x$ requires $x > 0$.

**Step 2:** Apply the three-function product rule:

$$
\frac{dy}{dx} = \left(\frac{d}{dx}(x^2)\right) e^x \ln x + x^2 \left(\frac{d}{dx}(e^x)\right) \ln x + x^2 e^x \left(\frac{d}{dx}(\ln x)\right)
$$

**Step 3:** Substitute each derivative:

$$
\frac{dy}{dx} = 2x \cdot e^x \ln x + x^2 \cdot e^x \ln x + x^2 e^x \cdot \frac{1}{x}
$$

**Step 4:** Simplify the last term ($x^2 \cdot \frac{1}{x} = x$ for $x > 0$):

$$
\frac{dy}{dx} = 2x e^x \ln x + x^2 e^x \ln x + x e^x
$$

### Example 5: Evaluating a Three-Function Product Derivative at a Vanishing Factor (JEE Level)

If $f(x) = (1+x)(3+x^2)^{1/2}(9+x^3)^{1/3}$, then $f'(-1)$ is equal to:

(A) $0$
(B) $2\sqrt{2}$
(C) $4$
(D) $6$

**Idea / Strategy:** Do not waste time differentiating $(3+x^2)^{1/2}$ and $(9+x^3)^{1/3}$! When we apply the 3-function product rule, two of the three terms still contain the factor $(1+x)$. At $x = -1$, $(1 + (-1)) = 0$, so both of those terms vanish completely.

**Step 1:** Write the structure of $f'(x)$ using the 3-function product rule:

$$
f'(x) = \frac{d}{dx}(1+x) \cdot (3+x^2)^{1/2}(9+x^3)^{1/3} + (1+x)\frac{d}{dx}\left[(3+x^2)^{1/2}\right](9+x^3)^{1/3} + (1+x)(3+x^2)^{1/2}\frac{d}{dx}\left[(9+x^3)^{1/3}\right]
$$

**Step 2:** Check that the remaining factors are well-defined and differentiable at $x = -1$:
At $x = -1$, $3 + (-1)^2 = 4 > 0$ and $9 + (-1)^3 = 8 > 0$, so both $(3+x^2)^{1/2}$ and $(9+x^3)^{1/3}$ are differentiable near $x = -1$.

**Step 3:** Substitute $x = -1$. Since $1 + (-1) = 0$, the second and third terms vanish:

$$
f'(-1) = 1 \cdot (3 + (-1)^2)^{1/2}(9 + (-1)^3)^{1/3} + 0 + 0
$$

$$
f'(-1) = 4^{1/2} \cdot 8^{1/3} = 2 \cdot 2 = 4
$$

Therefore, the correct option is **(C)**.

---

## The Quotient Rule and the Simplify-First Strategy

### Intuition

When dividing two functions $f(x)$ and $g(x)$, the rate of change of the ratio depends on both how fast the numerator grows and how fast the denominator grows (since a growing denominator shrinks the fraction).

### Formula and Proof

For differentiable functions $f(x)$ and $g(x)$ with $g(x) \neq 0$:

$$
D\left(\frac{f(x)}{g(x)}\right) = \frac{g(x)f'(x) - f(x)g'(x)}{g^2(x)}
$$

A helpful way to remember this is:

$$
D\left(\frac{\text{Nr}}{\text{Dr}}\right) = \frac{\text{Dr} \cdot \frac{d}{dx}(\text{Nr}) - \text{Nr} \cdot \frac{d}{dx}(\text{Dr})}{(\text{Dr})^2}
$$

**Proof (using the Product Rule):**

Rewrite the quotient as a product:

$$
\frac{d}{dx}\left(\frac{f(x)}{g(x)}\right) = \frac{d}{dx}\left(f(x) \cdot \frac{1}{g(x)}\right)
$$

Apply the product rule:

$$
= f'(x) \cdot \frac{1}{g(x)} + f(x) \cdot \frac{d}{dx}\left(\frac{1}{g(x)}\right)
$$

Using $\frac{d}{dx}\left(\frac{1}{g(x)}\right) = -\frac{1}{(g(x))^2} \cdot g'(x)$:

$$
= \frac{f'(x)}{g(x)} + f(x) \cdot \left(-\frac{g'(x)}{(g(x))^2}\right) = \frac{f'(x)g(x) - f(x)g'(x)}{[g(x)]^2}
$$

### Three-Function Quotient Form

When the numerator itself is a product of two functions $f(x)h(x)$, combine the product rule and quotient rule:

$$
\frac{d}{dx}\left(\frac{f(x)h(x)}{g(x)}\right) = \frac{[f(x)h'(x) + f'(x)h(x)]g(x) - f(x)h(x)g'(x)}{(g(x))^2}
$$

### The Simplify-First Strategy

Before blindly applying the quotient rule, **always pause and check if the expression can be simplified algebraically or trigonometrically first**. Simplifying before differentiating often turns a messy quotient into a trivial sum or constant.

```mermaid
flowchart TD
    A["Given a quotient f(x) / g(x)"] --> B{"Can it be simplified algebraically or with trig/inverse-trig identities?"}
    B -- "Yes" --> C["Simplify first, then differentiate"]
    B -- "No" --> D["Apply Quotient Rule: (g f' - f g') / g^2"]
```

### Example 6: Differentiating a Rational Function Directly vs. Algebraic Simplification

Find $\frac{dy}{dx}$ for:

$$
y = \frac{x^3 + x^2 + 1}{x^2 + 1}
$$

**Idea / Strategy:** Compare the direct quotient rule (Method 1) with splitting the numerator first (Method 2) so you can see how algebraic simplification reduces effort and algebra errors.

**Method 1 (Direct Quotient Rule):**

Here $\text{Nr} = x^3 + x^2 + 1$ and $\text{Dr} = x^2 + 1$ (note $x^2 + 1 \neq 0$ for all $x \in \mathbb{R}$):

$$
\frac{dy}{dx} = \frac{(3x^2 + 2x + 0)(x^2 + 1) - (x^3 + x^2 + 1)(2x + 0)}{(x^2 + 1)^2}
$$

Expand the numerator carefully:

$$
\frac{dy}{dx} = \frac{(3x^4 + 3x^2 + 2x^3 + 2x) - (2x^4 + 2x^3 + 2x)}{(x^2 + 1)^2}
$$

$$
\frac{dy}{dx} = \frac{x^4 + 3x^2}{(x^2 + 1)^2}
$$

**Method 2 (Algebraic Simplification First):**

Split the numerator to match the denominator $x^2 + 1$:

$$
y = \frac{x^3}{x^2 + 1} + \frac{x^2 + 1}{x^2 + 1} = \frac{x^3}{x^2 + 1} + 1
$$

Now differentiate using the quotient rule on the simpler fraction (since $\frac{d}{dx}(1) = 0$):

$$
\frac{dy}{dx} = \frac{(3x^2)(x^2 + 1) - x^3(2x)}{(x^2 + 1)^2} + 0 = \frac{3x^4 + 3x^2 - 2x^4}{(x^2 + 1)^2} = \frac{x^4 + 3x^2}{(x^2 + 1)^2}
$$

Both methods give $\frac{x^4 + 3x^2}{(x^2 + 1)^2}$, with Method 2 involving far fewer terms to expand.

### Example 7: Simplifying Inverse Trigonometric Identities Before Differentiating

Find $\frac{dy}{dx}$ for:

$$
y = \frac{\sin^{-1} x - \cos^{-1} x}{\tan^{-1} x + \cot^{-1} x}
$$

**Idea / Strategy:** Applying the quotient rule here directly would be tedious. Instead, recognize the standard inverse trigonometric identity in the denominator: $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$ for all $x \in \mathbb{R}$.

**Step 1:** Check the domain. The numerator is defined for $-1 \le x \le 1$, and $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2} \neq 0$ for all $x \in \mathbb{R}$.

**Step 2:** Replace the denominator with $\frac{\pi}{2}$:

$$
y = \frac{\sin^{-1} x - \cos^{-1} x}{\pi / 2} = \frac{2}{\pi}(\sin^{-1} x - \cos^{-1} x)
$$

**Step 3:** Differentiate for $-1 < x < 1$ using the constant multiple and difference rules:

$$
\frac{dy}{dx} = \frac{2}{\pi}\left[\frac{1}{\sqrt{1-x^2}} - \left(-\frac{1}{\sqrt{1-x^2}}\right)\right]
$$

$$
\frac{dy}{dx} = \frac{2}{\pi} \cdot \frac{2}{\sqrt{1-x^2}} = \frac{4}{\pi\sqrt{1-x^2}} \quad (-1 < x < 1)
$$

---

## General Note: Checking LHD and RHD When $f'(x)$ Appears Undefined

### The Principle

Suppose you differentiate $f(x)$ using the product or quotient rule and obtain a formula for $f'(x)$ that looks **undefined at some point $x = c$** (for example, $x - c$ appears in a denominator).

**It is wrong to immediately conclude that $f(x)$ is not differentiable at $x = c$.** The differentiation rules only apply where each component function is already differentiable. When the formula breaks down at $x = c$, you must test differentiability directly using the **Right-Hand Derivative (RHD)** and **Left-Hand Derivative (LHD)** from first principles:

$$
f'(c^+) = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h}, \qquad f'(c^-) = \lim_{h \to 0} \frac{f(c - h) - f(c)}{-h}
$$

If both limits exist finitely and $f'(c^+) = f'(c^-)$, then $f(x)$ **is** differentiable at $x = c$!

### Example 8: Testing Differentiability at $x = 0$ When the Derivative Formula Fails

Examine the differentiability of $f(x) = x^{1/3}\sin x$ at $x = 0$.

**Idea / Strategy:** Differentiate using the product rule for $x \neq 0$, observe that the resulting expression is undefined at $x = 0$, and then resolve $x = 0$ using RHD and LHD from first principles.

**Step 1:** Apply the product rule for $x \neq 0$:

$$
f'(x) = x^{1/3}\cos x + \frac{1}{3}x^{-2/3}\sin x = x^{1/3}\cos x + \frac{\sin x}{3x^{2/3}}
$$

At $x = 0$, $\frac{\sin x}{3x^{2/3}}$ has $0$ in the denominator, so $f'(0)$ appears to be undefined.

**Step 2:** Compute $f(0) = 0^{1/3}\sin 0 = 0$, and evaluate RHD at $x = 0$:

$$
f'(0^+) = \lim_{h \to 0} \frac{f(0 + h) - f(0)}{h} = \lim_{h \to 0} \frac{h^{1/3}\sin h}{h} = \lim_{h \to 0} h^{1/3} \cdot \frac{\sin h}{h} = 0 \cdot 1 = 0
$$

**Step 3:** Evaluate LHD at $x = 0$:

$$
f'(0^-) = \lim_{h \to 0} \frac{f(0 - h) - f(0)}{-h} = \lim_{h \to 0} \frac{(-h)^{1/3}\sin(-h)}{-h} = \lim_{h \to 0} (-h)^{1/3} \cdot \frac{\sin(-h)}{-h} = 0 \cdot 1 = 0
$$

**Step 4:** Conclude. Since $f'(0^+) = f'(0^-) = 0$, $f(x)$ **is differentiable at $x = 0$**, and $f'(0) = 0$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Sum / Difference Rule | $D(f(x) \pm g(x)) = f'(x) \pm g'(x)$ | $f, g$ differentiable |
| Constant Multiple Rule | $\frac{d}{dx}(k f(x)) = k f'(x)$ | $k$ constant, $f$ differentiable |
| Product Rule (2 functions) | $D(f(x)g(x)) = f(x)g'(x) + g(x)f'(x)$ | $f, g$ differentiable |
| Product Rule (3 functions) | $D(fgh) = fgh' + ghf' + hfg'$ | $f, g, h$ differentiable |
| Quotient Rule | $D\left(\frac{f(x)}{g(x)}\right) = \frac{g(x)f'(x) - f(x)g'(x)}{g^2(x)}$ | $f, g$ differentiable, $g(x) \neq 0$ |
| Quotient Rule (3 functions) | $\frac{d}{dx}\left(\frac{fh}{g}\right) = \frac{[fh' + f'h]g - fhg'}{g^2}$ | $f, h, g$ differentiable, $g(x) \neq 0$ |
| Undefined $f'(c)$ check | Compute $f'(c^+)$ and $f'(c^-)$ via limits | Required whenever formula for $f'(x)$ is undefined at $x = c$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Product Rule shortcut** | Writing $\frac{d}{dx}[f(x)g(x)] = f'(x)g'(x)$. | Always use $f(x)g'(x) + g(x)f'(x)$. |
| **Quotient Rule sign order** | Writing $\frac{f(x)g'(x) - g(x)f'(x)}{g^2(x)}$ (reversed numerator). | Denominator comes first: $\frac{g(x)f'(x) - f(x)g'(x)}{g^2(x)}$. |
| **Blindly using Quotient Rule** | Differentiating $\frac{\sin^{-1} x - \cos^{-1} x}{\tan^{-1} x + \cot^{-1} x}$ directly. | Simplify identities first ($\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$). |
| **Assuming non-differentiability** | Concluding $f(x) = x^{1/3}\sin x$ is not differentiable at $x = 0$ because $x^{-2/3}$ is undefined at $0$. | Check LHD and RHD at $x = 0$ using first principles; both equal $0$, so $f'(0) = 0$. |

---

## Quick Check (Try It Yourself)

### Question 1

Find $\frac{dy}{dx}$ for $y = 5x^3 - 2e^x + 7\ln x + \pi^2$ ($x > 0$).

<details>
<summary>Show Answer & Explanation</summary>

Apply the sum/difference and constant multiple rules term by term. Note that $\pi^2$ is a constant, so its derivative is $0$:

$$
\frac{dy}{dx} = 5(3x^2) - 2e^x + 7\left(\frac{1}{x}\right) + 0 = 15x^2 - 2e^x + \frac{7}{x}
$$

</details>

### Question 2

If $f(x) = (x - 2)(x^2 + 5)(e^x + 1)$, find $f'(2)$.

<details>
<summary>Show Answer & Explanation</summary>

By the three-function product rule:

$$
f'(x) = 1 \cdot (x^2 + 5)(e^x + 1) + (x - 2)\frac{d}{dx}\left[(x^2 + 5)(e^x + 1)\right]
$$

At $x = 2$, the factor $(x - 2)$ equals $0$, so the second part vanishes:

$$
f'(2) = (2^2 + 5)(e^2 + 1) = 9(e^2 + 1)
$$

</details>

### Question 3

Find $\frac{dy}{dx}$ for $y = \frac{\sin x + \cos x}{\sin x - \cos x}$ (where $\sin x \neq \cos x$).

<details>
<summary>Show Answer & Explanation</summary>

Apply the quotient rule with $\text{Nr} = \sin x + \cos x$ and $\text{Dr} = \sin x - \cos x$:

$$
\frac{dy}{dx} = \frac{(\sin x - \cos x)(\cos x - \sin x) - (\sin x + \cos x)(\cos x + \sin x)}{(\sin x - \cos x)^2}
$$

$$
\frac{dy}{dx} = \frac{-(\sin x - \cos x)^2 - (\sin x + \cos x)^2}{(\sin x - \cos x)^2} = \frac{-2(\sin^2 x + \cos^2 x)}{(\sin x - \cos x)^2} = \frac{-2}{(\sin x - \cos x)^2}
$$

</details>

