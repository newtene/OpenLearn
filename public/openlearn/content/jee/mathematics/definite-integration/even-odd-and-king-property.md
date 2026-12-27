# Even Odd Functions and King Property

## Introduction

Evaluating definite integrals directly by finding an antiderivative can quickly turn into an algebraic nightmare. Many JEE problems feature integrands that look impossible to integrate by standard methods such as ratios of exponential functions, logarithms of trigonometric functions, or complicated determinants.

The secret to cracking these integrals is **symmetry**. When the limits of integration are symmetric around zero (like $[-a, a]$) or when the integrand transforms cleanly under a reflection across the midpoint of $[a, b]$, two powerhouse tools **Property P-4 (Even–Odd Symmetry)** and **Property P-5 (the King Property)** let you simplify or collapse the integral in just a few lines, often without finding an antiderivative at all.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with basic definite integration ($\int_a^b f(x)\,dx = F(b) - F(a)$), substitution in definite integrals, basic trigonometric identities ($\sin(\frac{\pi}{2} - x) = \cos x$), and properties of logarithms ($\ln(1/u) = -\ln u$).

---

## Property P-4: Integration Over Symmetric Limits $[-a, a]$

### Even and Odd Functions: Parity and Symmetry

A function's **parity** describes how its output behaves when you replace $x$ with $-x$:

![Graph of the odd function y = x cubed](assets/odd-function-x3.webp)
*Figure: An odd function is symmetric about the origin, so signed areas on symmetric intervals around zero cancel.*

![Graph of the even function y = x squared showing symmetry about the y-axis](assets/even-function-x2.webp)
*Figure: An even function such as y = x² is symmetric about the y-axis, so areas on [-a, 0] and [0, a] are equal.*

- **Even function:** $f(-x) = f(x)$ for all $x$ in the domain. Geometrically, the graph is symmetric about the $y$-axis. Because the left half $[-a, 0]$ is a mirror image of the right half $[0, a]$, the signed areas on both sides are identical.
- **Odd function:** $f(-x) = -f(x)$ for all $x$ in the domain. Geometrically, the graph is symmetric about the origin. The area on $[-a, 0]$ has the exact same magnitude as the area on $[0, a]$, but with the opposite sign so they cancel out completely.

When combining functions by multiplication, parity follows simple sign rules (just like $+1$ for even and $-1$ for odd):

| Function $g(x)$ | Function $h(x)$ | Product $g(x)h(x)$ |
| :--- | :--- | :--- |
| Even | Even | Even |
| Odd | Odd | Even |
| Odd | Even | Odd |

### Formula and Step-by-Step Proof of Property P-4

For any integrable function $f(x)$ on $[-a, a]$:

$$
\int_{-a}^{a} f(x)\,dx = \int_{0}^{a} \bigl(f(x) + f(-x)\bigr)\,dx = \begin{cases} 0 & \text{if } f(x) \text{ is odd} \\ 2\int_{0}^{a} f(x)\,dx & \text{if } f(x) \text{ is even} \end{cases}
$$

**Proof:**

1. Split the integral at $x = 0$:

$$
\int_{-a}^{a} f(x)\,dx = \int_{-a}^{0} f(x)\,dx + \int_{0}^{a} f(x)\,dx
$$

2. In the first integral $\int_{-a}^{0} f(x)\,dx$, substitute $x = -t$, so $dx = -dt$. As $x$ goes from $-a$ to $0$, $t$ goes from $a$ to $0$:

$$
\int_{-a}^{0} f(x)\,dx = -\int_{a}^{0} f(-t)\,dt = \int_{0}^{a} f(-t)\,dt = \int_{0}^{a} f(-x)\,dx
$$

3. Add this back to the second integral:

$$
\int_{-a}^{a} f(x)\,dx = \int_{0}^{a} f(-x)\,dx + \int_{0}^{a} f(x)\,dx = \int_{0}^{a} \bigl(f(x) + f(-x)\bigr)\,dx
$$

4. Now apply the parity cases:
   - If $f(x)$ is **odd**, then $f(-x) = -f(x)$, so $f(x) + f(-x) = 0$, giving $\int_{-a}^{a} f(x)\,dx = 0$.
   - If $f(x)$ is **even**, then $f(-x) = f(x)$, so $f(x) + f(-x) = 2f(x)$, giving $\int_{-a}^{a} f(x)\,dx = 2\int_{0}^{a} f(x)\,dx$.

Notice that the intermediate form $\int_{0}^{a} \bigl(f(x) + f(-x)\bigr)\,dx$ works **even when $f(x)$ is neither even nor odd**!

### Example 1: Integrating an Even Trigonometric Function (Easy)

Evaluate $\int_{-\pi/2}^{\pi/2} \cos x\,dx$.

**Idea / Strategy:** Check whether the limits are symmetric around $0$ and test the parity of $\cos x$.

1. The limits are $[-\frac{\pi}{2}, \frac{\pi}{2}]$, which are symmetric of the form $[-a, a]$.
2. Let $f(x) = \cos x$. Since $\cos(-x) = \cos x = f(x)$, $f(x)$ is an **even function**.
3. Apply Property P-4 for an even function:

$$
\int_{-\pi/2}^{\pi/2} \cos x\,dx = 2\int_{0}^{\pi/2} \cos x\,dx
$$

4. Evaluate the integral:

$$
2\bigl[\sin x\bigr]_{0}^{\pi/2} = 2\left(\sin\frac{\pi}{2} - \sin 0\right) = 2(1 - 0) = 2
$$

### Example 2: Logarithmic Odd Function on $[-1, 1]$ (Easy–Medium)

Evaluate $\int_{-1}^{1} \ln\left(\frac{2-x}{2+x}\right) dx$.

**Idea / Strategy:** Check the domain on $[-1, 1]$, then test $f(-x)$ using the logarithm reciprocal rule $\ln(1/u) = -\ln u$.

1. **Domain check:** For $x \in [-1, 1]$, $2 - x \in [1, 2] > 0$ and $2 + x \in [1, 2] > 0$, so the argument $\frac{2-x}{2+x}$ is strictly positive and the integrand is continuous on $[-1, 1]$.
2. Let $f(x) = \ln\left(\frac{2-x}{2+x}\right)$. Replace $x$ with $-x$:

$$
f(-x) = \ln\left(\frac{2 - (-x)}{2 + (-x)}\right) = \ln\left(\frac{2+x}{2-x}\right) = \ln\left(\left(\frac{2-x}{2+x}\right)^{-1}\right) = -\ln\left(\frac{2-x}{2+x}\right) = -f(x)
$$

3. Since $f(-x) = -f(x)$, $f(x)$ is an **odd function** on the symmetric interval $[-1, 1]$.
4. By Property P-4:

$$
\int_{-1}^{1} \ln\left(\frac{2-x}{2+x}\right) dx = 0
$$

### Example 3: Product of Even and Odd Functions (Medium)

Evaluate $\int_{-1/2}^{1/2} \cos x \ln\left(\frac{1+x}{1-x}\right) dx$.

**Idea / Strategy:** Use the parity multiplication rule ($\text{Even} \times \text{Odd} = \text{Odd}$) after checking that the logarithm is defined on the entire interval.

1. **Domain check:** For $x \in \left[-\frac{1}{2}, \frac{1}{2}\right]$, $1 + x \in \left[\frac{1}{2}, \frac{3}{2}\right] > 0$ and $1 - x \in \left[\frac{1}{2}, \frac{3}{2}\right] > 0$, so the integrand is well-defined and continuous.
2. Let $f(x) = \cos x \ln\left(\frac{1+x}{1-x}\right)$. Test $f(-x)$:

$$
f(-x) = \cos(-x) \ln\left(\frac{1-x}{1+x}\right) = \cos x \left(-\ln\left(\frac{1+x}{1-x}\right)\right) = -\cos x \ln\left(\frac{1+x}{1-x}\right) = -f(x)
$$

3. Alternatively, $\cos x$ is even and $\ln\left(\frac{1+x}{1-x}\right)$ is odd, and $\text{Even} \times \text{Odd} = \text{Odd}$.
4. By Property P-4 on the symmetric interval $\left[-\frac{1}{2}, \frac{1}{2}\right]$:

$$
\int_{-1/2}^{1/2} \cos x \ln\left(\frac{1+x}{1-x}\right) dx = 0
$$

### Example 4: Neither Even Nor Odd Using $f(x) + f(-x)$ (Medium)

Evaluate $\int_{-1}^{1} \frac{3^x + 3^{-x}}{1 + 3^x}\,dx$.

**Idea / Strategy:** The denominator $1 + 3^x$ prevents $f(x)$ from being purely even or odd. Use the general form $\int_{-a}^{a} f(x)\,dx = \int_{0}^{a} \bigl(f(x) + f(-x)\bigr)\,dx$ so the denominators combine.

1. Let $f(x) = \frac{3^x + 3^{-x}}{1 + 3^x}$. Then:

$$
f(-x) = \frac{3^{-x} + 3^x}{1 + 3^{-x}}
$$

2. Apply Property P-4 with $a = 1$:

$$
I = \int_{-1}^{1} \frac{3^x + 3^{-x}}{1 + 3^x}\,dx = \int_{0}^{1} \left(\frac{3^x + 3^{-x}}{1 + 3^x} + \frac{3^{-x} + 3^x}{1 + 3^{-x}}\right) dx
$$

3. Multiply numerator and denominator of the second fraction by $3^x$:

$$
\frac{3^{-x} + 3^x}{1 + 3^{-x}} = \frac{3^x(3^{-x} + 3^x)}{3^x(1 + 3^{-x})} = \frac{3^x(3^x + 3^{-x})}{3^x + 1}
$$

4. Combine the two fractions over the common denominator $1 + 3^x$:

$$
I = \int_{0}^{1} \frac{(3^x + 3^{-x})(1 + 3^x)}{1 + 3^x}\,dx = \int_{0}^{1} (3^x + 3^{-x})\,dx
$$

5. Integrate using $\int a^x\,dx = \frac{a^x}{\ln a}$:

$$
I = \left[\frac{3^x}{\ln 3} - \frac{3^{-x}}{\ln 3}\right]_{0}^{1} = \left(\frac{3}{\ln 3} - \frac{1}{3\ln 3}\right) - \left(\frac{1}{\ln 3} - \frac{1}{\ln 3}\right) = \frac{1}{\ln 3}\left(3 - \frac{1}{3}\right) = \frac{8}{3\ln 3}
$$

### Example 5: Odd Determinant Function with Derivatives (JEE Level)

If

$$
f(x) = \begin{vmatrix} \cos x & e^{x^2} & 2x\cos^2(x/2) \\ x^2 & \sec x & \sin x + x^3 \\ 1 & 2 & x + \tan x \end{vmatrix}
$$

then find the value of $\int_{-\pi/2}^{\pi/2} (x^2 + 1)\bigl(f(x) + f''(x)\bigr)\,dx$:
(A) $1$ $\quad$ (B) $-1$ $\quad$ (C) $2$ $\quad$ (D) none of these

**Idea / Strategy:** Never expand a $3 \times 3$ determinant inside an integral before checking its parity! Inspect the parity of each column when $x$ is replaced by $-x$, and then track how differentiation affects parity.

1. Check the parity of each entry in $f(x)$:
   - Column 1: $\cos(-x) = \cos x$, $(-x)^2 = x^2$, $1$ is constant. All entries are **even**.
   - Column 2: $e^{(-x)^2} = e^{x^2}$, $\sec(-x) = \sec x$, $2$ is constant. All entries are **even**.
   - Column 3: $2(-x)\cos^2(-x/2) = -2x\cos^2(x/2)$, $\sin(-x) + (-x)^3 = -(\sin x + x^3)$, $(-x) + \tan(-x) = -(x + \tan x)$. All entries are **odd**.
2. Therefore, replacing $x$ with $-x$ leaves Columns 1 and 2 unchanged and multiplies Column 3 by $-1$:

$$
f(-x) = \begin{vmatrix} \cos x & e^{x^2} & -2x\cos^2(x/2) \\ x^2 & \sec x & -(\sin x + x^3) \\ 1 & 2 & -(x + \tan x) \end{vmatrix} = -f(x)
$$

   Hence, $f(x)$ is an **odd function**.
3. Track the parity of derivatives:
   - Differentiating $f(-x) = -f(x)$ with respect to $x$ gives $-f'(-x) = -f'(x) \implies f'(-x) = f'(x)$, so $f'(x)$ is **even**.
   - Differentiating again gives $-f''(-x) = f''(x) \implies f''(-x) = -f''(x)$, so $f''(x)$ is **odd**.
4. Since both $f(x)$ and $f''(x)$ are odd, their sum $f(x) + f''(x)$ is **odd**.
5. Let $\phi(x) = (x^2 + 1)\bigl(f(x) + f''(x)\bigr)$. Since $x^2 + 1$ is **even**, by $\text{Even} \times \text{Odd} = \text{Odd}$:

$$
\phi(-x) = \bigl((-x)^2 + 1\bigr)\bigl(f(-x) + f''(-x)\bigr) = -(x^2 + 1)\bigl(f(x) + f''(x)\bigr) = -\phi(x)
$$

6. Note that on $(-\frac{\pi}{2}, \frac{\pi}{2})$, $\sec x$ and $\tan x$ are continuous (with vertical asymptotes only at the boundary points $\pm\frac{\pi}{2}$). By odd symmetry on $[-\frac{\pi}{2}, \frac{\pi}{2}]$:

$$
\int_{-\pi/2}^{\pi/2} (x^2 + 1)\bigl(f(x) + f''(x)\bigr)\,dx = 0
$$

   Thus, the correct option is **(D) none of these**.

---

## Property P-5: The King Property

### Intuition, Formula, and Proof

What if the limits are $[a, b]$ instead of $[-a, a]$? Notice that $a + b - x$ is the reflection of $x$ across the midpoint $\frac{a+b}{2}$ of $[a, b]$: when $x = a$, $a + b - x = b$, and when $x = b$, $a + b - x = a$. Integrating from $a$ to $b$ along the original function gives the exact same value as integrating the reflected function $f(a + b - x)$ over the same interval.

**General Form:**

$$
\int_{a}^{b} f(x)\,dx = \int_{a}^{b} f(a + b - x)\,dx
$$

**Special Case ($a \to 0$ and $b \to a$):**

$$
\int_{0}^{a} f(x)\,dx = \int_{0}^{a} f(a - x)\,dx
$$

**Proof:**

1. Let $I = \int_{a}^{b} f(x)\,dx$.
2. Substitute $x = a + b - t$, so $dx = -dt$.
3. Change the limits: when $x = a$, $t = b$; when $x = b$, $t = a$.

$$
I = \int_{b}^{a} f(a + b - t)(-dt) = \int_{a}^{b} f(a + b - t)\,dt = \int_{a}^{b} f(a + b - x)\,dx
$$

4. Replacing $a$ with $0$ and $b$ with $a$ immediately gives $\int_{0}^{a} f(x)\,dx = \int_{0}^{a} f(a - x)\,dx$.

### When to Use Property P-4 vs. King Property (P-5)

```mermaid
flowchart TD
    A["Given definite integral"] --> B{"Are limits symmetric [-a, a]?"}
    B -->|Yes| C["Check parity: f(-x)"]
    C -->|"f(-x) = -f(x)"| D["Result is 0 (Odd)"]
    C -->|"f(-x) = f(x)"| E["2 * integral from 0 to a (Even)"]
    C -->|"Neither"| F["Use integral from 0 to a of f(x) + f(-x)"]
    B -->|No| G["Apply King Property: x -> a + b - x"]
    G --> H["Add I + I to simplify denominator or cancel terms"]
```

### Example 6: The Classic $\frac{\pi}{4}$ King Symmetry Identity (Easy–Medium)

Prove that for any function $g$ such that $g(\sin x) + g(\cos x) \neq 0$ on $\left[0, \frac{\pi}{2}\right]$:

$$
\int_{0}^{\pi/2} \frac{g(\sin x)}{g(\sin x) + g(\cos x)}\,dx = \int_{0}^{\pi/2} \frac{g(\cos x)}{g(\sin x) + g(\cos x)}\,dx = \frac{\pi}{4}
$$

**Idea / Strategy:** Let the integral be $I$, apply the King Property $x \to \frac{\pi}{2} - x$ to swap $\sin x$ and $\cos x$, and then add the two equations for $I$.

1. Let

$$
I = \int_{0}^{\pi/2} \frac{g(\sin x)}{g(\sin x) + g(\cos x)}\,dx
$$

2. Apply the King Property $\int_{0}^{a} f(x)\,dx = \int_{0}^{a} f(a - x)\,dx$ with $a = \frac{\pi}{2}$:

$$
I = \int_{0}^{\pi/2} \frac{g\bigl(\sin(\frac{\pi}{2} - x)\bigr)}{g\bigl(\sin(\frac{\pi}{2} - x)\bigr) + g\bigl(\cos(\frac{\pi}{2} - x)\bigr)}\,dx = \int_{0}^{\pi/2} \frac{g(\cos x)}{g(\cos x) + g(\sin x)}\,dx
$$

   This proves the first equality.
3. Add the original expression for $I$ and the transformed expression for $I$:

$$
2I = \int_{0}^{\pi/2} \left(\frac{g(\sin x)}{g(\sin x) + g(\cos x)} + \frac{g(\cos x)}{g(\sin x) + g(\cos x)}\right) dx
$$

4. Since the denominators are identical and nonzero on $\left[0, \frac{\pi}{2}\right]$, the numerators add up to match the denominator:

$$
2I = \int_{0}^{\pi/2} \frac{g(\sin x) + g(\cos x)}{g(\sin x) + g(\cos x)}\,dx = \int_{0}^{\pi/2} 1\,dx = \frac{\pi}{2}
$$

5. Divide by $2$:

$$
I = \frac{\pi}{4}
$$

### Example 7: Direct JEE Application of King Property (Medium)

Evaluate $\int_{0}^{\pi/2} \frac{2^{\sin x}}{2^{\sin x} + 2^{\cos x}}\,dx$.

**Idea / Strategy:** Recognize that this has the exact form $\frac{g(\sin x)}{g(\sin x) + g(\cos x)}$ with $g(t) = 2^t$, or apply King Property directly.

1. Let

$$
I = \int_{0}^{\pi/2} \frac{2^{\sin x}}{2^{\sin x} + 2^{\cos x}}\,dx
$$

2. Apply $\int_{0}^{\pi/2} f(x)\,dx = \int_{0}^{\pi/2} f\left(\frac{\pi}{2} - x\right) dx$:

$$
I = \int_{0}^{\pi/2} \frac{2^{\sin(\pi/2 - x)}}{2^{\sin(\pi/2 - x)} + 2^{\cos(\pi/2 - x)}}\,dx = \int_{0}^{\pi/2} \frac{2^{\cos x}}{2^{\cos x} + 2^{\sin x}}\,dx
$$

3. Add the two equations:

$$
2I = \int_{0}^{\pi/2} \frac{2^{\sin x} + 2^{\cos x}}{2^{\sin x} + 2^{\cos x}}\,dx = \int_{0}^{\pi/2} 1\,dx = \frac{\pi}{2} \implies I = \frac{\pi}{4}
$$

---

## Standard Memorized Result: $\int_{0}^{\pi/2} \ln(\sin x)\,dx$

### Formula and Derivation

A must-memorize JEE result derived using the King Property is:

$$
\int_{0}^{\pi/2} \ln(\sin x)\,dx = \int_{0}^{\pi/2} \ln(\cos x)\,dx = -\frac{\pi}{2}\ln 2
$$

**Step-by-Step Derivation:**

1. Let $I = \int_{0}^{\pi/2} \ln(\sin x)\,dx$. (Note that $\ln(\sin x) < 0$ on $(0, \frac{\pi}{2})$, so $I$ must be negative.)
2. Apply the King Property $x \to \frac{\pi}{2} - x$:

$$
I = \int_{0}^{\pi/2} \ln\left(\sin\left(\frac{\pi}{2} - x\right)\right) dx = \int_{0}^{\pi/2} \ln(\cos x)\,dx
$$

3. Add the two expressions for $I$:

$$
2I = \int_{0}^{\pi/2} \bigl(\ln(\sin x) + \ln(\cos x)\bigr)\,dx = \int_{0}^{\pi/2} \ln(\sin x \cos x)\,dx
$$

4. Rewrite $\sin x \cos x = \frac{\sin 2x}{2}$ and split the logarithm:

$$
2I = \int_{0}^{\pi/2} \ln\left(\frac{\sin 2x}{2}\right) dx = \int_{0}^{\pi/2} \ln(\sin 2x)\,dx - \int_{0}^{\pi/2} \ln 2\,dx = \int_{0}^{\pi/2} \ln(\sin 2x)\,dx - \frac{\pi}{2}\ln 2
$$

5. Evaluate $I_1 = \int_{0}^{\pi/2} \ln(\sin 2x)\,dx$ by substituting $2x = t \implies dx = \frac{dt}{2}$:

$$
I_1 = \frac{1}{2}\int_{0}^{\pi} \ln(\sin t)\,dt
$$

   Since $\sin(\pi - t) = \sin t$, the graph of $\ln(\sin t)$ on $[0, \pi]$ is symmetric about $t = \frac{\pi}{2}$, so $\int_{0}^{\pi} \ln(\sin t)\,dt = 2\int_{0}^{\pi/2} \ln(\sin t)\,dt$:

$$
I_1 = \frac{1}{2} \cdot 2\int_{0}^{\pi/2} \ln(\sin t)\,dt = \int_{0}^{\pi/2} \ln(\sin x)\,dx = I
$$

6. Substitute $I_1 = I$ back into Step 4:

$$
2I = I - \frac{\pi}{2}\ln 2 \implies I = -\frac{\pi}{2}\ln 2
$$

### Example 8: Evaluating a Logarithmic Integral Using the Standard Result (JEE Level)

Evaluate $\int_{0}^{\pi/2} \bigl(2\ln(\sin x) - \ln(\sin 2x)\bigr)\,dx$:
(A) $\pi \ln 2$ $\quad$ (B) $-\pi \ln 2$ $\quad$ (C) $\frac{\pi}{2}\ln 2$ $\quad$ (D) $-\frac{\pi}{2}\ln 2$

**Idea / Strategy:** Expand $\ln(\sin 2x) = \ln(2\sin x \cos x)$ to separate $\ln(\sin x)$, $\ln(\cos x)$, and $\ln 2$, then apply the standard result $\int_{0}^{\pi/2} \ln(\sin x)\,dx = \int_{0}^{\pi/2} \ln(\cos x)\,dx = -\frac{\pi}{2}\ln 2$.

1. Expand $\sin 2x = 2\sin x \cos x$ inside the logarithm:

$$
I = \int_{0}^{\pi/2} \bigl(2\ln(\sin x) - \ln(2\sin x \cos x)\bigr)\,dx
$$

2. Use $\ln(abc) = \ln a + \ln b + \ln c$:

$$
I = \int_{0}^{\pi/2} \bigl(2\ln(\sin x) - \ln 2 - \ln(\sin x) - \ln(\cos x)\bigr)\,dx
$$

$$
I = \int_{0}^{\pi/2} \ln(\sin x)\,dx - \int_{0}^{\pi/2} \ln 2\,dx - \int_{0}^{\pi/2} \ln(\cos x)\,dx
$$

3. Since $\int_{0}^{\pi/2} \ln(\sin x)\,dx = \int_{0}^{\pi/2} \ln(\cos x)\,dx$, the first and third integrals cancel:

$$
I = -\int_{0}^{\pi/2} \ln 2\,dx = -\frac{\pi}{2}\ln 2
$$

   Thus, the correct option is **(D) $-\frac{\pi}{2}\ln 2$**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Property P-4 (General) | $\int_{-a}^{a} f(x)\,dx = \int_{0}^{a} \bigl(f(x) + f(-x)\bigr)\,dx$ | $f$ integrable on $[-a, a]$ |
| Property P-4 (Odd) | $\int_{-a}^{a} f(x)\,dx = 0$ | $f(-x) = -f(x)$ on $[-a, a]$ |
| Property P-4 (Even) | $\int_{-a}^{a} f(x)\,dx = 2\int_{0}^{a} f(x)\,dx$ | $f(-x) = f(x)$ on $[-a, a]$ |
| Property P-5 (King, $[a, b]$) | $\int_{a}^{b} f(x)\,dx = \int_{a}^{b} f(a + b - x)\,dx$ | $f$ integrable on $[a, b]$ |
| Property P-5 (King, $[0, a]$) | $\int_{0}^{a} f(x)\,dx = \int_{0}^{a} f(a - x)\,dx$ | $f$ integrable on $[0, a]$ |
| Standard $\ln(\sin x)$ Result | $\int_{0}^{\pi/2} \ln(\sin x)\,dx = \int_{0}^{\pi/2} \ln(\cos x)\,dx = -\frac{\pi}{2}\ln 2$ | $x \in (0, \frac{\pi}{2})$ |

---

## Common Mistakes and JEE Traps

1. **Trap 1: Applying Even–Odd Rules Without Symmetric Limits**
   - **Wrong:** Claiming $\int_{-1}^{2} x^3\,dx = 0$ because $x^3$ is odd.
   - **Right:** Odd symmetry only gives $0$ on $[-a, a]$. Split $\int_{-1}^{2} x^3\,dx = \int_{-1}^{1} x^3\,dx + \int_{1}^{2} x^3\,dx = 0 + \int_{1}^{2} x^3\,dx$.

2. **Trap 2: Assuming $f(a + b - x) = f(x)$ Means $I = 0$**
   - **Wrong:** Thinking the King Property directly makes an integral $0$.
   - **Right:** King Property gives a second expression for $I$. You usually **add** $I + I = 2I$ to simplify the integrand, and then divide by $2$.

3. **Trap 3: Forgetting the Sign in $-\frac{\pi}{2}\ln 2$**
   - **Wrong:** Writing $\int_{0}^{\pi/2} \ln(\sin x)\,dx = +\frac{\pi}{2}\ln 2$.
   - **Right:** On $(0, \frac{\pi}{2})$, $0 < \sin x < 1$, so $\ln(\sin x) < 0$. The integral **must** be negative: $-\frac{\pi}{2}\ln 2$.

4. **Trap 4: Skipping Domain Checks on Symmetric Logarithms**
   - **Wrong:** Blindly applying $f(-x) = -f(x)$ to $\int_{-3}^{3} \ln\left(\frac{2-x}{2+x}\right) dx$.
   - **Right:** Always check that the argument of $\ln$ is positive on the entire interval! For $[-3, 3]$, $\frac{2-x}{2+x}$ is undefined or negative outside $(-2, 2)$.

---

## Quick Check (Try It Yourself)

**Question 1:** Evaluate $\int_{-\pi/4}^{\pi/4} \sin^3 x \cos^2 x\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Here $f(x) = \sin^3 x \cos^2 x$. Since $\sin^3 x$ is odd and $\cos^2 x$ is even, their product is odd:

$$f(-x) = \sin^3(-x)\cos^2(-x) = -\sin^3 x \cos^2 x = -f(x)$$

Because the limits $\left[-\frac{\pi}{4}, \frac{\pi}{4}\right]$ are symmetric around $0$, Property P-4 gives:

$$\int_{-\pi/4}^{\pi/4} \sin^3 x \cos^2 x\,dx = 0$$

</details>

**Question 2:** Evaluate $\int_{0}^{\pi/2} \frac{\sqrt{\sin x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Let $I = \int_{0}^{\pi/2} \frac{\sqrt{\sin x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx$. Applying the King Property $x \to \frac{\pi}{2} - x$:

$$I = \int_{0}^{\pi/2} \frac{\sqrt{\cos x}}{\sqrt{\cos x} + \sqrt{\sin x}}\,dx$$

Adding the two expressions gives:

$$2I = \int_{0}^{\pi/2} \frac{\sqrt{\sin x} + \sqrt{\cos x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx = \int_{0}^{\pi/2} 1\,dx = \frac{\pi}{2} \implies I = \frac{\pi}{4}$$

</details>

**Question 3:** Using the standard result, find $\int_{0}^{\pi/2} \ln(\sec x)\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite $\ln(\sec x) = \ln\left(\frac{1}{\cos x}\right) = -\ln(\cos x)$:

$$\int_{0}^{\pi/2} \ln(\sec x)\,dx = -\int_{0}^{\pi/2} \ln(\cos x)\,dx = -\left(-\frac{\pi}{2}\ln 2\right) = \frac{\pi}{2}\ln 2$$

</details>

