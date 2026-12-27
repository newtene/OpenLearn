## Introduction

In mathematics and JEE problem-solving, you rarely apply just a single operation to an input. Often, the output of one process immediately becomes the input of another like taking the sine of an angle, and then taking the logarithm of that result. Combining two or more functions in a chain is called **composition of functions**.

Think of a composite function as an assembly line with two machines. Machine $f$ takes a raw input $x$, processes it, and outputs $f(x)$. That output is then fed directly into Machine $g$, which produces the final result $g(f(x))$. However, the assembly line only works if Machine $g$ can actually accept what Machine $f$ produces!

Mastering both **uniformly defined** (single-formula) and **non-uniformly defined** (piecewise) composite functions is essential for JEE Main and Advanced, as it forms the backbone of calculus (chain rule, continuity, differentiability) and inverse functions.

**Prerequisites:** Before starting, you should be comfortable with:
- Domain, codomain, and range of standard functions
- Modulus function $|x|$ and greatest integer function $[x]$
- Basic trigonometric and logarithmic inequalities

---

## Definition and Domain Condition of Composite Functions

Let $f: A \to B$ and $g: B \to C$ be two functions. Then the function $g \circ f: A \to C$ defined by

![Set mapping diagram showing function f mapping set X to Y, function g mapping Y to Z, and composite g o f mapping X directly to Z.](assets/compfun-mapping.webp)
*Figure: Arrow diagram of the composite function g o f mapping elements from the domain of f through the intermediate set to the codomain of g.*

$$
(g \circ f)(x) = g(f(x)) \quad \forall \, x \in A
$$

is called the **composite** of the two functions $f$ and $g$. Here, $f$ is the inner function and $g$ is the outer function.

For $(g \circ f)(x) = g(f(x))$ to be well-defined at an input $x$:
1. $x$ must belong to the domain of $f$ so that $f(x)$ exists.
2. $f(x)$ must belong to the domain of $g$ so that we can take its $g$-image.

In general, if $f$ and $g$ are defined on subsets of $\mathbb{R}$, the exact domain of $g \circ f$ is:

$$
\text{Domain}(g \circ f) = \{ x \in \text{Domain}(f) : f(x) \in \text{Domain}(g) \}
$$

Equivalently, $g \circ f$ is defined on the entire domain $A$ of $f$ if and only if $\text{Range}(f) \subseteq \text{Domain}(g)$.

```mermaid
flowchart LR
    X["Input x in Domain(f)"] -->|"Apply f"| FX["Intermediate f(x) in Range(f) subset of Domain(g)"]
    FX -->|"Apply g"| GFX["Output g(f(x)) in Range(g o f)"]
```

### Example 1: Finding $(f \circ g)(x)$ and $(g \circ f)(x)$ for Rational and Quadratic Functions

If $f(x) = x^2 + 1$ and $g(x) = \frac{1}{x - 1}$, find $(f \circ g)(x)$ and $(g \circ f)(x)$, along with their domains.

**Idea / Strategy:** Substitute the inner function into the outer function's rule, and determine the domain **before** simplifying any algebraic cancellations.

**Step 1: Find $(f \circ g)(x)$ and its domain.**

Here $g(x) = \frac{1}{x-1}$ is the inner function, which is defined for $x \in \mathbb{R} - \{1\}$. The outer function $f$ has domain $\mathbb{R}$, so every output of $g(x)$ is accepted by $f$.

$$
(f \circ g)(x) = f(g(x)) = f\left(\frac{1}{x - 1}\right)
$$

Let $z = \frac{1}{x - 1}$. Since $f(z) = z^2 + 1$:

$$
(f \circ g)(x) = \left(\frac{1}{x - 1}\right)^2 + 1 = \frac{1}{(x - 1)^2} + 1
$$

Domain of $(f \circ g)(x)$ is $x \in \mathbb{R} - \{1\}$.

**Step 2: Find $(g \circ f)(x)$ and its domain.**

Here $f(x) = x^2 + 1$ is the inner function (defined for all $x \in \mathbb{R}$). For $g(f(x))$ to be defined, we need $f(x) \in \text{Domain}(g)$, meaning $f(x) \neq 1$:

$$
x^2 + 1 \neq 1 \implies x^2 \neq 0 \implies x \neq 0
$$

Now substitute $u = f(x) = x^2 + 1$ into $g(u) = \frac{1}{u - 1}$:

$$
(g \circ f)(x) = g(x^2 + 1) = \frac{1}{(x^2 + 1) - 1} = \frac{1}{x^2}
$$

Domain of $(g \circ f)(x)$ is $x \in \mathbb{R} - \{0\}$.

---

### Example 2: Evaluating Composite Expressions with Greatest Integer and Modulus Functions

If $f$ is the greatest integer function $f(x) = [x]$ and $g$ is the modulus function $g(x) = |x|$, find the value of $(g \circ f)\left(-\frac{5}{3}\right) - (f \circ g)\left(-\frac{5}{3}\right)$.

**Idea / Strategy:** Evaluate each composition from the inside out apply the inner function first, then apply the outer function to the resulting number.

**Step 1: Evaluate $(g \circ f)\left(-\frac{5}{3}\right)$.**

$$
f\left(-\frac{5}{3}\right) = \left[-\frac{5}{3}\right] = [-1.66\dots] = -2
$$

Now apply $g(x) = |x|$:

$$
(g \circ f)\left(-\frac{5}{3}\right) = g\left(f\left(-\frac{5}{3}\right)\right) = g(-2) = |-2| = 2
$$

**Step 2: Evaluate $(f \circ g)\left(-\frac{5}{3}\right)$.**

$$
g\left(-\frac{5}{3}\right) = \left|-\frac{5}{3}\right| = \frac{5}{3}
$$

Now apply $f(x) = [x]$:

$$
(f \circ g)\left(-\frac{5}{3}\right) = f\left(g\left(-\frac{5}{3}\right)\right) = f\left(\frac{5}{3}\right) = \left[\frac{5}{3}\right] = [1.66\dots] = 1
$$

**Step 3: Subtract the two results.**

$$
(g \circ f)\left(-\frac{5}{3}\right) - (f \circ g)\left(-\frac{5}{3}\right) = 2 - 1 = 1
$$

---

### Example 3: Domain and Range of Composites Involving Greatest Integer and Sine

Let $f(x) = [x]$ and $g(x) = \sin x$. Define $(f \circ g)(x)$ and $(g \circ f)(x)$, and find the domain and range of each.

**Idea / Strategy:** Since both $f$ and $g$ have domain $\mathbb{R}$, both compositions are defined on $\mathbb{R}$. To find the range, track the exact set of values produced by the inner function and pass that set through the outer function.

**Step 1: Analyze $(g \circ f)(x) = g(f(x))$.**

$$
(g \circ f)(x) = \sin[x]
$$

- **Domain:** Since $[x]$ is defined for all $x \in \mathbb{R}$ and $\sin$ is defined for all real inputs, $\text{Domain}(g \circ f) = \mathbb{R}$.
- **Range:** As $x$ varies over $\mathbb{R}$, $[x]$ takes every integer value $a \in \mathbb{Z}$ (or $I$). Therefore:

$$
\text{Range}(g \circ f) = \{ \sin a : a \in \mathbb{Z} \}
$$

**Step 2: Analyze $(f \circ g)(x) = f(g(x))$.**

$$
(f \circ g)(x) = [\sin x]
$$

- **Domain:** Since $\sin x$ is defined for all $x \in \mathbb{R}$ and $[\cdot]$ is defined for all real inputs, $\text{Domain}(f \circ g) = \mathbb{R}$.
- **Range:** We know $-1 \le \sin x \le 1$. Splitting this interval at integer boundaries:
  - When $-1 \le \sin x < 0$, $[\sin x] = -1$.
  - When $0 \le \sin x < 1$, $[\sin x] = 0$.
  - When $\sin x = 1$, $[\sin x] = 1$.

Therefore:

$$
\text{Range}(f \circ g) = \{-1, 0, 1\}
$$

---

### Example 4: Range Comparison of $f(g(x))$ and $g(f(x))$ for $\ln|x|$ and $\sin x$

Let $f(x) = \ln|x|$ and $g(x) = \sin x$. If $A$ is the range of $f(g(x))$ and $B$ is the range of $g(f(x))$, find $A$, $B$, $A \cup B$, and $A \cap B$.

**Idea / Strategy:** Carefully check the domain restrictions of $\ln|u|$ (namely $u \neq 0$) and track how the inner range maps through the outer function.

**Step 1: Find $A = \text{Range}(f(g(x)))$.**

$$
f(g(x)) = \ln|\sin x|
$$

For $\ln|\sin x|$ to be defined, we need $|\sin x| > 0$, i.e., $\sin x \neq 0$ (so $x \neq n\pi, n \in \mathbb{Z}$).
Since $-1 \le \sin x \le 1$ and $\sin x \neq 0$, we have:

$$
0 < |\sin x| \le 1
$$

Taking the natural logarithm $\ln$ (which is strictly increasing on $(0, \infty)$):

$$
-\infty < \ln|\sin x| \le \ln 1 = 0
$$

Thus, $A = (-\infty, 0]$.

**Step 2: Find $B = \text{Range}(g(f(x)))$.**

$$
g(f(x)) = \sin(\ln|x|)
$$

For $\ln|x|$ to be defined, we need $x \neq 0$. As $x$ varies over $\mathbb{R} - \{0\}$, $|x|$ takes all values in $(0, \infty)$, so $\ln|x|$ takes **all** real values $(-\infty, \infty)$.
Since $\sin t$ for $t \in (-\infty, \infty)$ covers its full range $[-1, 1]$:

$$
B = [-1, 1]
$$

**Step 3: Compute $A \cup B$ and $A \cap B$.**

$$
A \cup B = (-\infty, 0] \cup [-1, 1] = (-\infty, 1]
$$

$$
A \cap B = (-\infty, 0] \cap [-1, 1] = [-1, 0]
$$

---

## Properties of Composite Functions

Composite functions obey three fundamental algebraic and structural properties:

![Concrete element-by-element mapping diagram illustrating how two functions compose in sequence.](assets/composition-example.webp)
*Figure: Element-wise visualization of a two-step function composition showing how intermediate values determine the final output.*

1. **Non-Commutativity:** In general, composition of functions is **not commutative**, i.e.,
   

$$
g \circ f \neq f \circ g
$$

   Even when both $g \circ f$ and $f \circ g$ are defined, they usually have different formulas and different domains (as seen in Examples 1, 2, 3, and 4).

2. **Associativity:** Composition of functions is **associative**. If $f, g, h$ are three functions such that $f \circ (g \circ h)$ and $(f \circ g) \circ h$ are defined, then:
   

$$
f \circ (g \circ h) = (f \circ g) \circ h
$$

   *Proof:* For any $x$ in the domain,
   

$$
(f \circ (g \circ h))(x) = f((g \circ h)(x)) = f(g(h(x)))
$$

   and
   

$$
((f \circ g) \circ h)(x) = (f \circ g)(h(x)) = f(g(h(x)))
$$

   Since both expressions evaluate to $f(g(h(x)))$ on the same domain, the two functions are identical.

3. **Composition of Bijections:** The composition of two bijections is a **bijection**. That is, if $f: A \to B$ and $g: B \to C$ are both one-one (injective) and onto (surjective), then $g \circ f: A \to C$ is also one-one and onto.
   *Proof:*
   - **One-one (Injective):** Suppose $(g \circ f)(x_1) = (g \circ f)(x_2)$ for $x_1, x_2 \in A$. Then $g(f(x_1)) = g(f(x_2))$. Since $g$ is one-one, $f(x_1) = f(x_2)$. Since $f$ is one-one, $x_1 = x_2$. Hence $g \circ f$ is one-one.
   - **Onto (Surjective):** Let $c \in C$ be any element in the codomain. Since $g: B \to C$ is onto, there exists $b \in B$ such that $g(b) = c$. Since $f: A \to B$ is onto, there exists $a \in A$ such that $f(a) = b$. Then $(g \circ f)(a) = g(f(a)) = g(b) = c$. Hence $g \circ f$ is onto.

### Example 5: Finding Parameter $\alpha$ for Self-Composition $f(f(x)) = x$

Let $f(x) = \frac{\alpha x}{x + 1}$, $x \neq -1$. For what value of $\alpha$ is $f(f(x)) = x$?

**Idea / Strategy:** Compute $f(f(x))$ algebraically, set it equal to $x$, and compare coefficients of like powers of $x$ in the resulting polynomial identity.

**Step 1: Compute $f(f(x))$.**

$$
f(f(x)) = \frac{\alpha \left(\frac{\alpha x}{x + 1}\right)}{\left(\frac{\alpha x}{x + 1}\right) + 1}
$$

Multiply numerator and denominator by $(x + 1)$ (since $x \neq -1$):

$$
f(f(x)) = \frac{\alpha^2 x}{\alpha x + x + 1} = \frac{\alpha^2 x}{(\alpha + 1)x + 1}
$$

**Step 2: Equate $f(f(x)) = x$ and compare coefficients.**

$$
\frac{\alpha^2 x}{(\alpha + 1)x + 1} = x \implies \alpha^2 x = (\alpha + 1)x^2 + x
$$

For this to hold as an identity for all valid $x$, the coefficients of $x^2$ and $x$ on both sides must match:
- Coefficient of $x^2$: $\alpha + 1 = 0 \implies \alpha = -1$
- Coefficient of $x$: $\alpha^2 = 1 \implies \alpha = \pm 1$

Both conditions must hold simultaneously, so $\alpha = -1$.

---

### Example 6: General Linear Fractional Self-Composition $(f \circ f)(x) = x$

If $f(x) = \frac{ax + b}{cx + d}$ (with $cx + d \neq 0$ and $ad - bc \neq 0$), under what condition is $(f \circ f)(x) = x$?

**Idea / Strategy:** Express $(f \circ f)(x)$ as a single rational function and equate it to $x$ to obtain conditions on $a, b, c, d$.

**Step 1: Compute $(f \circ f)(x)$.**

$$
(f \circ f)(x) = \frac{a\left(\frac{ax + b}{cx + d}\right) + b}{c\left(\frac{ax + b}{cx + d}\right) + d} = \frac{a(ax + b) + b(cx + d)}{c(ax + b) + d(cx + d)}
$$

Group terms in $x$ and constant terms:

$$
(f \circ f)(x) = \frac{(a^2 + bc)x + (ab + bd)}{(ac + cd)x + (bc + d^2)}
$$

**Step 2: Equate to $x$ and compare coefficients.**

$$
\frac{(a^2 + bc)x + (ab + bd)}{(ac + cd)x + (bc + d^2)} = x
$$

Cross-multiplying gives:

$$
(a^2 + bc)x + b(a + d) = c(a + d)x^2 + (bc + d^2)x
$$

Comparing coefficients on both sides:
1. $c(a + d) = 0 \implies c = 0$ or $a + d = 0$
2. $b(a + d) = 0 \implies b = 0$ or $a + d = 0$
3. $a^2 + bc = bc + d^2 \implies a^2 = d^2 \implies a = d$ or $a = -d$

Notice that $a + d = 0$ (i.e., $d + a = 0$) satisfies **all three** equations simultaneously regardless of $b$ and $c$.

---

### Example 7: Solving a Multi-Layer Composite Equation $(f \circ g \circ g \circ f)(x) = (g \circ g \circ f)(x)$

Let $f(x) = x^2$ and $g(x) = \sin x$ for all $x \in \mathbb{R}$. Find the set of all $x$ satisfying $(f \circ g \circ g \circ f)(x) = (g \circ g \circ f)(x)$.

**Idea / Strategy:** Build the composite expressions from right to left (inside out), then solve the resulting algebraic-trigonometric equation using the boundedness of $\sin$.

**Step 1: Build $(g \circ f)(x)$ and $(g \circ g \circ f)(x)$.**

$$
(g \circ f)(x) = g(f(x)) = \sin(x^2)
$$

$$
(g \circ g \circ f)(x) = g(\sin(x^2)) = \sin(\sin(x^2))
$$

**Step 2: Build $(f \circ g \circ g \circ f)(x)$.**

$$
(f \circ g \circ g \circ f)(x) = f(\sin(\sin(x^2))) = \sin^2(\sin(x^2))
$$

**Step 3: Solve the equation.**

$$
\sin^2(\sin(x^2)) = \sin(\sin(x^2))
$$

Let $t = \sin(\sin(x^2))$. Then $t^2 = t \implies t(t - 1) = 0$, so:

$$
\sin(\sin(x^2)) = 0 \quad \text{or} \quad \sin(\sin(x^2)) = 1
$$

Recall that for any real number, $-1 \le \sin(x^2) \le 1$. Since $1 < \frac{\pi}{2} \approx 1.57$, the angle $\sin(x^2)$ lies strictly inside $[-1, 1] \subset \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

- Can $\sin(\sin(x^2)) = 1$? That would require $\sin(x^2) = (4n + 1)\frac{\pi}{2}$ for $n \in \mathbb{Z}$, which is impossible because $|\sin(x^2)| \le 1 < \frac{\pi}{2}$.
- Therefore, $\sin(\sin(x^2)) = 0$, which requires $\sin(x^2) = k\pi$ ($k \in \mathbb{Z}$). Since $|\sin(x^2)| \le 1$, the only possible integer multiple of $\pi$ is $k = 0$:

$$
\sin(x^2) = 0 \implies x^2 = n\pi, \quad n \in \{0, 1, 2, \dots\}
$$

(Note that $n \ge 0$ because $x^2 \ge 0$.) Taking square roots:

$$
x = \pm\sqrt{n\pi}, \quad n \in \{0, 1, 2, \dots\}
$$

---

## Domain Analysis for Nested and Logarithmic Composite Functions

When finding the domain of deeply nested composite functions or logarithms with variable bases, work systematically from the **outermost** condition inward, intersecting all constraints:
- For $\sqrt{u}$, require $u \ge 0$.
- For $\log_b(a)$, require $a > 0$, $b > 0$, and $b \neq 1$.
- When solving $\log_{h(x)} g(x) \ge 0$, split into two cases for the base:
  - **Case 1 ($h(x) > 1$):** Inequality direction stays the same, so $g(x) \ge 1$.
  - **Case 2 ($0 < h(x) < 1$):** Inequality direction flips, so $0 < g(x) \le 1$.

### Example 8: Domain of a Variable-Base Logarithmic Composite Function

If $f(x) = \sqrt{\log_{h(x)} g(x)}$, where $g(x) = |\sin x| + \sin x$ and $h(x) = \sin x + \cos x$ for $0 \le x \le \pi$, find the domain of $f(x)$.

**Idea / Strategy:** Apply all three domain conditions simultaneously on $x \in [0, \pi]$: argument $g(x) > 0$, base $h(x) > 0$ with $h(x) \neq 1$, and $\log_{h(x)} g(x) \ge 0$ (split by $h(x) > 1$ and $0 < h(x) < 1$).

**Step 1: Argument condition $g(x) > 0$.**

$$
|\sin x| + \sin x > 0
$$

For $x \in [0, \pi]$, $\sin x \ge 0$, so $|\sin x| = \sin x$, giving $2\sin x > 0$:

$$
0 < x < \pi \quad \cdots \text{(A)}
$$

**Step 2: Base conditions $h(x) > 0$ and $h(x) \neq 1$ on $(0, \pi)$.**

We have $h(x) = \sin x + \cos x = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right)$. On $(0, \pi)$:
- $0 < \sin x + \cos x < 1$ when:
  

$$
\frac{\pi}{2} < x < \frac{3\pi}{4} \quad \cdots \text{(B)}
$$

- $\sin x + \cos x > 1$ when:
  

$$
0 < x < \frac{\pi}{2} \quad \cdots \text{(C)}
$$

**Step 3: Radical condition $\log_{h(x)} g(x) \ge 0$.**

- **Case (a): $h(x) > 1$** (from C, $0 < x < \frac{\pi}{2}$).
  Then $\log_{h(x)} g(x) \ge 0 \implies g(x) \ge 1$:
  

$$
|\sin x| + \sin x \ge 1 \implies 2\sin x \ge 1 \implies \sin x \ge \frac{1}{2}
$$

  On $(0, \pi)$, this gives:
  

$$
\frac{\pi}{6} \le x \le \frac{5\pi}{6} \quad \cdots \text{(D)}
$$

  Intersecting (C) and (D): $x \in \left[\frac{\pi}{6}, \frac{\pi}{2}\right)$.

- **Case (b): $0 < h(x) < 1$** (from B, $\frac{\pi}{2} < x < \frac{3\pi}{4}$).
  Then $\log_{h(x)} g(x) \ge 0 \implies 0 < g(x) \le 1$:
  

$$
0 < 2\sin x \le 1 \implies 0 < \sin x \le \frac{1}{2}
$$

  On $(0, \pi)$, this gives:
  

$$
0 < x \le \frac{\pi}{6} \quad \text{or} \quad \frac{5\pi}{6} \le x < \pi \quad \cdots \text{(E)}
$$

  Intersecting (B) and (E) gives $\phi$ (empty set), because $\left(\frac{\pi}{2}, \frac{3\pi}{4}\right)$ does not overlap with $\left(0, \frac{\pi}{6}\right] \cup \left[\frac{5\pi}{6}, \pi\right)$.

**Step 4: Combine both cases.**

$$
\text{Domain}(f) = \left[\frac{\pi}{6}, \frac{\pi}{2}\right)
$$

---

### Example 9: Ensuring Universal Domain $\mathbb{R}$ for Deeply Nested Logarithms

Let $f(x) = \log_2 \log_3 \log_4 \log_5 (\sin x + a^2)$. Find the set of values of $a$ for which the domain of $f(x)$ is $\mathbb{R}$.

**Idea / Strategy:** Unwrap the nested logarithms one layer at a time from outside to inside, then ensure the final inequality holds for **all** $x \in \mathbb{R}$ by using the extreme value of $\sin x$.

**Step 1: Unwrap the logarithms layer by layer.**

For $f(x)$ to be defined for all $x \in \mathbb{R}$:
1. Outer $\log_2$ requires:
   $$\log_3 \log_4 \log_5 (\sin x + a^2) > 0 \quad \forall \, x \in \mathbb{R}$$
2. Taking $3^{(\cdot)}$ on both sides (base $3 > 1$, inequality preserved):
   $$\log_4 \log_5 (\sin x + a^2) > 3^0 = 1 \quad \forall \, x \in \mathbb{R}$$
3. Taking $4^{(\cdot)}$ on both sides:
   $$\log_5 (\sin x + a^2) > 4^1 = 4 \quad \forall \, x \in \mathbb{R}$$
4. Taking $5^{(\cdot)}$ on both sides:
   $$\sin x + a^2 > 5^4 = 625 \quad \forall \, x \in \mathbb{R}$$

**Step 2: Isolate $a^2$ and use the maximum of the right-hand side.**

$$a^2 > 625 - \sin x \quad \forall \, x \in \mathbb{R}$$

For $a^2$ to be strictly greater than $625 - \sin x$ for every $x \in \mathbb{R}$, $a^2$ must exceed the **maximum possible value** of $625 - \sin x$, which occurs when $\sin x = -1$:

$$\max(625 - \sin x) = 625 - (-1) = 626$$

Therefore:

$$a^2 > 626 \implies a \in (-\infty, -\sqrt{626}) \cup (\sqrt{626}, \infty)$$

---

## Graphical and Interval Method for Piecewise (Non-Uniform) Composite Functions

When either $f(x)$ or $g(x)$ (or both) is defined piecewise, finding $f(g(x))$ requires care: **the branches of $f$ depend on the value of $g(x)$, not on $x$ directly.**

![Graphs comparing an inner function with its composition with the absolute value function.](assets/abs-value-composition.webp)
*Figure: Graphical effect of composing a function with the piecewise absolute value function.*

**Step-by-Step Graphical / Interval Method:**
1. Write $f(g(x))$ by replacing $x$ with $g(x)$ in both the formulas and the inequality conditions of $f$.
2. Sketch or analyze the graph of the inner function $y = g(x)$ over its domain, marking horizontal threshold lines corresponding to the branch cutoffs of $f$.
3. Read off the $x$-intervals where $g(x)$ lies in each threshold region.
4. Intersect these $x$-intervals with the piecewise domain intervals of $g(x)$ itself to write the final piecewise formula for $f(g(x))$.

### Example 10: Piecewise Composition $f(g(x))$ via the Graphical Interval Method

Let

$$f(x) = \begin{cases} x + 1, & x \le 1 \\ 2x + 1, & 1 < x \le 2 \end{cases} \quad \text{and} \quad g(x) = \begin{cases} x^2, & -1 \le x < 2 \\ x + 2, & 2 \le x \le 3 \end{cases}$$

Find $(f \circ g)(x) = f(g(x))$.

**Idea / Strategy:** Substitute $g(x)$ into $f$'s definition, then use the values of $g(x)$ on $[-1, 3]$ to find which $x$-values satisfy $g(x) \le 1$ and $1 < g(x) \le 2$.

**Step 1: Write $f(g(x))$ in terms of $g(x)$.**

$$f(g(x)) = \begin{cases} g(x) + 1, & g(x) \le 1 \\ 2g(x) + 1, & 1 < g(x) \le 2 \end{cases}$$

**Step 2: Check the values of $g(x)$ across its domain $[-1, 3]$.**

| $x$-interval | Formula for $g(x)$ | Range of $g(x)$ | Condition on $g(x)$ |
| :--- | :--- | :--- | :--- |
| $[-1, 1]$ | $x^2$ | $[1]$ | $g(x) \le 1$ |
| $(1, \sqrt{2}]$ | $x^2$ | $(1, 2]$ | $1 < g(x) \le 2$ |
| $(\sqrt{2}, 2)$ | $x^2$ | $(2, 4)$ | $g(x) > 2$ (outside $\text{Domain}(f)$) |
| $[2, 3]$ | $x + 2$ | $[4, 5]$ | $g(x) > 2$ (outside $\text{Domain}(f)$) |

**Step 3: Write the final piecewise expression for $f(g(x))$.**

$$f(g(x)) = \begin{cases} x^2 + 1, & -1 \le x \le 1 \\ 2x^2 + 1, & 1 < x \le \sqrt{2} \end{cases}$$

Note that the domain of $f \circ g$ is $[-1, \sqrt{2}]$, because for $x \in (\sqrt{2}, 3]$, $g(x) > 2$ is not in the domain of $f$.

---

### Example 11: Evaluating a Composite of Nested Modulus Piecewise Functions

If $f(x) = ||x - 3| - 2|$ for $0 \le x \le 4$ and $g(x) = 4 - |2 - x|$ for $-1 \le x \le 3$, find $(f \circ g)(2)$.

**Idea / Strategy:** For a single-point evaluation, you do not need the full piecewise formula simply verify $2 \in \text{Domain}(g)$, compute $g(2)$, verify $g(2) \in \text{Domain}(f)$, and compute $f(g(2))$.

**Step 1: Compute $g(2)$.**

Since $2 \in [-1, 3]$:

$$g(2) = 4 - |2 - 2| = 4 - 0 = 4$$

**Step 2: Compute $f(g(2)) = f(4)$.**

Since $4 \in [4]$:

$$f(4) = ||4 - 3| - 2| = |1 - 2| = |-1| = 1$$

Hence, $(f \circ g)(2) = 1$.

---

### Example 12: Domain and Range of $g(f(x))$ for Piecewise Trigonometric and GIF Functions

Find the domain and range of $h(x) = g(f(x))$, where

$$f(x) = \begin{cases} [x], & -2 \le x \le -1 \\ x + 1, & -1 < x \le 2 \end{cases} \quad \text{and} \quad g(x) = \begin{cases} [x], & -\pi \le x \le 0 \\ \sin x, & 0 \le x \le \pi \end{cases}$$

and $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Write $h(x) = g(f(x))$ in terms of $f(x)$, determine where $f(x)$ falls in $[-\pi, 0)$ versus $[0, \pi]$, and compute the range over each branch.

**Step 1: Express $h(x)$ in terms of $f(x)$.**

$$h(x) = g(f(x)) = \begin{cases} [f(x)], & -\pi \le f(x) < 0 \\ \sin(f(x)), & 0 \le f(x) \le \pi \end{cases}$$

*(Note: At $f(x) = 0$, both $ = 0$ and $\sin 0 = 0$ agree.)*

**Step 2: Analyze $f(x)$ on its domain $[-2, 2]$.**

- On $-2 \le x \le -1$: $f(x) = [x] \in \{-2, -1\}$, which lies in $[-\pi, 0)$.
  - Specifically, for $-2 \le x < -1$, $f(x) = -2$, so $h(x) = [-2] = -2$.
  - For $x = -1$, $f(-1) = -1$, so $h(-1) = [-1] = -1$.
- On $-1 < x \le 2$: $f(x) = x + 1 \in (0, 3]$. Since $3 < \pi$, every value in $(0, 3]$ lies in $[0, \pi]$.
  - Thus, $h(x) = \sin(x + 1)$ for $-1 < x \le 2$.

**Step 3: Write the piecewise form, domain, and range of $h(x)$.**

$$h(x) = \begin{cases} [x], & -2 \le x \le -1 \\ \sin(x + 1), & -1 < x \le 2 \end{cases}$$

- **Domain of $h(x)$:** $[-2, 2]$
- **Range of $h(x)$:**
  - From $-2 \le x \le -1$: $\{-2, -1\}$.
  - From $-1 < x \le 2$: $x + 1 \in (0, 3]$. Since $\sin t$ on $(0, 3]$ achieves a maximum of $1$ (at $t = \frac{\pi}{2}$) and a minimum of $\sin 3$ (at $t = 3$, because $\sin 3 > 0$ and $\sin 0 = 0$ is not included since $x = -1$ is excluded), the range on this piece is $[\sin 3, 1]$.
  - Combining both: $\text{Range}(h) = \{-2, -1\} \cup [\sin 3, 1]$.

---

### Example 13: Piecewise Exponential Composition $g(f(x))$

If

$$f(x) = \begin{cases} -x, & x < 0 \\ x^2, & x \ge 0 \end{cases} \quad \text{and} \quad g(x) = \begin{cases} e^x, & x > 0 \\ -e^x, & x \le 0 \end{cases}$$

find $g(f(x))$.

**Idea / Strategy:** Substitute $f(x)$ into $g$, then split each condition on $f(x)$ across the two domain branches of $f$ ($x < 0$ and $x \ge 0$).

**Step 1: Write $g(f(x))$ in terms of $f(x)$.**

$$g(f(x)) = \begin{cases} e^{f(x)}, & f(x) > 0 \\ -e^{f(x)}, & f(x) \le 0 \end{cases}$$

**Step 2: Check the sign of $f(x)$ on each branch of $f$.**

- For $x < 0$: $f(x) = -x > 0$ always. So $g(f(x)) = e^{-x}$.
- For $x > 0$: $f(x) = x^2 > 0$. So $g(f(x)) = e^{x^2}$.
- For $x = 0$: $f(0) = 0 \le 0$. So $g(f(0)) = -e^0 = -1$.

**Step 3: Combine all branches.**

$$g(f(x)) = \begin{cases} e^{-x}, & x < 0 \\ -1, & x = 0 \\ e^{x^2}, & x > 0 \end{cases}$$

---

### Example 14: Composite Expression $|f(x)| + f(x + 2)$ with Shifted Arguments

If

$$f(x) = \begin{cases} x^2, & x \le 1 \\ 1 - x, & x > 1 \end{cases}$$

find the piecewise definition of $h(x) = |f(x)| + f(x + 2)$.

**Idea / Strategy:** First determine the piecewise formula for $f(x + 2)$ by shifting the cutoff $x + 2 \le 1 \iff x \le -1$. Then align the intervals for $|f(x)|$ and $f(x + 2)$ at the breakpoints $x = -1$ and $x = 1$.

**Step 1: Find $|f(x)|$ and $f(x + 2)$ separately.**

For $|f(x)|$:
- If $x \le 1$: $f(x) = x^2 \ge 0$, so $|f(x)| = x^2$.
- If $x > 1$: $f(x) = 1 - x < 0$, so $|f(x)| = -(1 - x) = x - 1$.

For $f(x + 2)$:
- If $x + 2 \le 1 \iff x \le -1$: $f(x + 2) = (x + 2)^2$.
- If $x + 2 > 1 \iff x > -1$: $f(x + 2) = 1 - (x + 2) = -x - 1$.

**Step 2: Add $|f(x)| + f(x + 2)$ on each sub-interval.**

| Interval | $|f(x)|$ | $f(x + 2)$ | $h(x) = |f(x)| + f(x + 2)$ |
| :--- | :--- | :--- | :--- |
| $x \le -1$ | $x^2$ | $(x + 2)^2$ | $x^2 + (x + 2)^2 = 2x^2 + 4x + 4$ |
| $-1 < x \le 1$ | $x^2$ | $-x - 1$ | $x^2 - x - 1$ |
| $x > 1$ | $x - 1$ | $-x - 1$ | $(x - 1) + (-x - 1) = -2$ |

Therefore:

$$h(x) = \begin{cases} 2x^2 + 4x + 4, & x \le -1 \\ x^2 - x - 1, & -1 < x \le 1 \\ -2, & x > 1 \end{cases}$$

---

## Quick Formula Summary

| Concept | Formula | Condition/Domain |
| :--- | :--- | :--- |
| **Composite Function** | $(g \circ f)(x) = g(f(x))$ | $x \in \text{Domain}(f)$ and $f(x) \in \text{Domain}(g)$ |
| **Full-Domain Condition** | $g \circ f: A \to C$ | $\text{Range}(f) \subseteq \text{Domain}(g)$ |
| **Non-Commutativity** | $g \circ f \neq f \circ g$ | Holds in general (equality is rare) |
| **Associativity** | $f \circ (g \circ h) = (f \circ g) \circ h$ | Whenever both compositions are defined |
| **Bijection Preservation** | $f, g$ bijective $\implies g \circ f$ bijective | $f: A \to B, \; g: B \to C$ |
| **Self-Inverse Rational** | $f(x) = \frac{ax+b}{cx+d} \implies f(f(x)) = x$ | $a + d = 0$ (with $cx + d \neq 0, \; ad - bc \neq 0$) |

---

## Common Mistakes and JEE Traps

1. **Simplifying before finding the domain:**
   - *Wrong:* For $f(x) = x^2 + 1$ and $g(x) = \frac{1}{x - 1}$, writing $(g \circ f)(x) = \frac{1}{x^2}$ and claiming the domain is $\mathbb{R} - \{0\}$ only after looking at $\frac{1}{x^2}$ (which happens to work here, but fails for $f(x) = \sqrt{x}, g(x) = x^2$ where $(g \circ f)(x) = x$ has domain $[0, \infty)$, NOT $\mathbb{R}$!).
   - *Right:* Always compute $\text{Domain}(g \circ f) = \{x \in \text{Domain}(f) : f(x) \in \text{Domain}(g)\}$ **before** simplifying algebraically.

2. **Assuming $f \circ g = g \circ f$:**
   - *Wrong:* Treating composition like multiplication and swapping the order of $f$ and $g$.
   - *Right:* Always evaluate from right to left (inner to outer); $(g \circ f)(x) = g(f(x))$ is generally completely different from $(f \circ g)(x) = f(g(x))$.

3. **Using $x$-intervals instead of $g(x)$-intervals in piecewise composition:**
   - *Wrong:* When computing $f(g(x))$, checking where $x \le 1$ instead of where $g(x) \le 1$.
   - *Right:* Replace the variable in $f$'s inequalities with $g(x)$, then solve for $x$ using the graph or piecewise formula of $g$.

4. **Forgetting to flip the inequality when the logarithm base is between $0$ and $1$:**
   - *Wrong:* Writing $\log_{h(x)} g(x) \ge 0 \implies g(x) \ge 1$ for all $h(x) > 0, h(x) \neq 1$.
   - *Right:* Split into $h(x) > 1$ (where $g(x) \ge 1$) and $0 < h(x) < 1$ (where $0 < g(x) \le 1$).

---

## Quick Check (Try It Yourself)

### Question 1
Let $f(x) = \frac{2x}{x + 1}$ ($x \neq -1$) and $g(x) = \frac{1}{x - 2}$ ($x \neq 2$). Find the domain of $(g \circ f)(x)$.

<details>
<summary>Show Answer & Explanation</summary>

We need $x \in \text{Domain}(f)$ and $f(x) \in \text{Domain}(g)$:
1. $x \in \text{Domain}(f) \implies x \neq -1$.
2. $f(x) \in \text{Domain}(g) \implies f(x) \neq 2$:

$$\frac{2x}{x + 1} \neq 2 \implies 2x \neq 2x + 2 \implies 0 \neq 2$$

Since $0 \neq 2$ is always true, $f(x)$ is never equal to $2$. Thus, the only restriction is $x \neq -1$, so:

$$\text{Domain}(g \circ f) = \mathbb{R} - \{-1\}$$

</details>

### Question 2
If $f(x) = |x|$ and $g(x) = [x]$, evaluate $(f \circ g)\left(-\frac{7}{4}\right) + (g \circ f)\left(-\frac{7}{4}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

1. $(f \circ g)\left(-\frac{7}{4}\right) = f\left(\left[-\frac{7}{4}\right]\right) = f(-2) = |-2| = 2$.
2. $(g \circ f)\left(-\frac{7}{4}\right) = g\left(\left|-\frac{7}{4}\right|\right) = g\left(\frac{7}{4}\right) = \left[\frac{7}{4}\right] = 1$.

Adding them together: $2 + 1 = 3$.

</details>

### Question 3
Let $f(x) = \begin{cases} x + 2, & x \le 0 \\ x^2, & x > 0 \end{cases}$ and $g(x) = x - 1$ for $x \in \mathbb{R}$. Find $(f \circ g)(x)$.

<details>
<summary>Show Answer & Explanation</summary>

Substitute $g(x) = x - 1$ into $f$:

$$(f \circ g)(x) = \begin{cases} g(x) + 2, & g(x) \le 0 \\ (g(x))^2, & g(x) > 0 \end{cases}$$

Now solve the conditions on $g(x) = x - 1$:
- $g(x) \le 0 \iff x - 1 \le 0 \iff x \le 1$, giving $(x - 1) + 2 = x + 1$.
- $g(x) > 0 \iff x - 1 > 0 \iff x > 1$, giving $(x - 1)^2$.

Therefore:

$$(f \circ g)(x) = \begin{cases} x + 1, & x \le 1 \\ (x - 1)^2, & x > 1 \end{cases}$$

</details>

