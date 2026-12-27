---
deckId: "jee-mathematics-functions-inverse-of-a-function-and-properties-deck-01"
lessonId: "jee-mathematics-functions-inverse-of-a-function-and-properties"
title: "Inverse Functions: Fundamentals, Bijection & Symmetry Properties"
subject: "Mathematics"
chapter: "Functions"
description: "Core definitions of invertibility, bijection requirements, graphical symmetry about y = x, and fundamental self-inverse functions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-function, bijection, invertibility]
- **Source:** lesson-intro

**Front:**
What are the two necessary and simultaneous conditions for a function $f: A \to B$ to possess an inverse function $f^{-1}: B \to A$?

**Hint:**
Think about mapping uniqueness in both directions: every element in the co-domain must be reached, and no two distinct inputs can yield the same output.

**Solution:**
**Answer:**
1. $f$ must be **one-one** (injective) so distinct inputs map to distinct outputs.
2. $f$ must be **onto** (surjective) so every element in $B$ has at least one pre-image in $A$.
Together, these mean $f$ must be a **bijection**.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inverse-function, fundamental-identity]
- **Source:** lesson-intro

**Front:**
If $f: A \to B$ is an invertible function with inverse $f^{-1}: B \to A$, what are the identities for the compositions $f(f^{-1}(y))$ and $f^{-1}(f(x))$?

**Hint:**
Applying a function followed immediately by its inverse returns the original operand unchanged.

**Solution:**
**Answer:**
1. $f(f^{-1}(y)) = y \quad \forall y \in B$ (Identity function on $B$)
2. $f^{-1}(f(x)) = x \quad \forall x \in A$ (Identity function on $A$)

---

## Card 3
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-function, domain-range]
- **Source:** lesson-intro

**Front:**
If $f: A \to B$ is an invertible function, how are the domain and range of $f^{-1}$ related to the domain and range of $f$?

**Hint:**
An inverse function swaps the roles of inputs and outputs (domain and co-domain).

**Solution:**
**Answer:**
1. $\text{Domain}(f^{-1}) = \text{Range}(f) = B$
2. $\text{Range}(f^{-1}) = \text{Domain}(f) = A$
The input and output spaces are completely interchanged.

---

## Card 4
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [inverse-function, graph, symmetry]
- **Source:** lesson-intro

**Front:**
If the graph of a function $y = f(x)$ contains the point $(a, b)$, what corresponding point must lie on the graph of its inverse $y = f^{-1}(x)$, and what geometric relationship exists between the two graphs?

**Hint:**
Swapping $x$ and $y$ reflects a point across the line $y = x$.

**Solution:**
**Answer:**
1. The point $(b, a)$ must lie on the graph of $y = f^{-1}(x)$.
2. The graph of $f^{-1}(x)$ is the **mirror reflection** of the graph of $f(x)$ about the line $y = x$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-function, derivative]
- **Source:** lesson-intro

**Front:**
If $f$ is differentiable and invertible, and $g = f^{-1}$, express the derivative $g'(x)$ in terms of $f'$.

**Hint:**
Differentiate the identity $f(g(x)) = x$ using the chain rule.

**Solution:**
**Answer:**
Differentiating $f(f^{-1}(x)) = x$ gives:
$$f'(f^{-1}(x)) \cdot (f^{-1})'(x) = 1 \implies (f^{-1})'(x) = \frac{1}{f'(f^{-1}(x))}$$
or if $y = f^{-1}(x)$, then $\frac{dy}{dx} = \frac{1}{\frac{dx}{dy}}$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-function, intersection]
- **Source:** lesson-intro

**Front:**
For a strictly increasing function $f(x)$, where do the intersection points of the curves $y = f(x)$ and $y = f^{-1}(x)$ necessarily lie?

**Hint:**
Since $f$ and $f^{-1}$ are symmetric about $y = x$, any intersection point $(x, y)$ where $f(x) = f^{-1}(x)$ must satisfy $y = x$ for strictly increasing functions.

**Solution:**
**Answer:**
For a strictly increasing function, any intersection of $f(x)$ and $f^{-1}(x)$ must lie entirely on the line **$y = x$**. Therefore, to find intersection points, we solve $f(x) = x$ instead of solving $f(x) = f^{-1}(x)$.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [self-inverse, involution]
- **Source:** lesson-intro

**Front:**
What is a self-inverse function (or involution), and what algebraic condition does it satisfy for all $x$ in its domain?

**Hint:**
A function that is its own inverse equals its reverse mapping.

**Solution:**
**Answer:**
1. A **self-inverse function** is a function whose inverse is itself ($f^{-1}(x) = f(x)$).
2. The algebraic condition is **$f(f(x)) = x$** for all $x$ in its domain.

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [self-inverse, examples]
- **Source:** lesson-intro

**Front:**
Give three classic algebraic functions of the form $f(x) = \frac{ax + b}{cx + d}$ that are self-inverse ($f(f(x)) = x$).

**Hint:**
Consider simple rational transformations where $a = -d$ or functions like $f(x) = \frac{1}{x}$ and $f(x) = c - x$.

**Solution:**
**Answer:**
1. $f(x) = \frac{1}{x}$ (for $x \neq 0$)
2. $f(x) = c - x$ (where $c$ is a constant, e.g., $1 - x$)
3. $f(x) = \frac{-x}{x + 1}$ (or more generally $f(x) = \frac{ax + b}{cx - a}$)

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [self-inverse, rational-function]
- **Source:** lesson-intro

**Front:**
Derive the condition on constants $a, b, c, d$ such that $f(x) = \frac{ax + b}{cx + d}$ is a self-inverse function.

**Hint:**
Compute $f(f(x))$ and equate it to $x$, ensuring the resulting identity holds for all valid $x$.

**Solution:**
**Answer:**
Compute $f(f(x)) = \frac{a\left(\frac{ax+b}{cx+d}\right) + b}{c\left(\frac{ax+b}{cx+d}\right) + d} = \frac{(a^2+bc)x + (ab+bd)}{(ac+cd)x + (bc+d^2)} = x$.
For this to equal $x$ identically, cross-multiply:
$$(ac+cd)x^2 + (bc+d^2)x = (a^2+bc)x + (ab+bd)$$
Equating coefficients requires $ac+cd = 0 \implies c(a+d) = 0$, and $bc+d^2 = a^2+bc \implies d^2 = a^2 \implies d = -a$ (since $a = d$ gives a constant function). Thus **$d = -a$** (or $a + d = 0$).

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [composition, reversal-law]
- **Source:** lesson-intro

**Front:**
State the reversal law for the inverse of the composite of two bijections $f: A \to B$ and $g: B \to C$, i.e., $(g \circ f)^{-1}$.

**Hint:**
Like putting on socks and shoes: to take them off, you reverse the order.

**Solution:**
**Answer:**
$$(g \circ f)^{-1} = f^{-1} \circ g^{-1}$$
The order of the functions is reversed when taking the inverse of a composition.

---

## Card 11
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [composition, reversal-law, proof]
- **Source:** lesson-intro

**Front:**
Prove the reversal law $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$ by showing that $(f^{-1} \circ g^{-1}) \circ (g \circ f)$ yields the identity function.

**Hint:**
Use associativity of function composition and the property $g^{-1} \circ g = I$.

**Solution:**
**Answer:**
Let $h = f^{-1} \circ g^{-1}$. Consider $h \circ (g \circ f)$:
$$((f^{-1} \circ g^{-1}) \circ g) \circ f = (f^{-1} \circ (g^{-1} \circ g)) \circ f$$
Since $g^{-1} \circ g = I$ (identity), this becomes:
$$(f^{-1} \circ I) \circ f = f^{-1} \circ f = I$$
Since the composition yields the identity, $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.

---

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [inverse-function, non-bijective, domain-restriction]
- **Source:** lesson-intro

**Front:**
Why does the standard quadratic function $f: \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$, have no inverse function over $\mathbb{R}$, and how is this resolved in calculus?

**Hint:**
Check whether $f$ is one-one and onto over the entire real line.

**Solution:**
**Answer:**
1. $f(x) = x^2$ is **not one-one** on $\mathbb{R}$ because $f(2) = f(-2) = 4$, and **not onto** because the range is $[0, \infty) \neq \mathbb{R}$.
2. It is resolved by **restricting the domain and co-domain** (e.g., $f: [0, \infty) \to [0, \infty)$), making it a bijection so $f^{-1}(x) = \sqrt{x}$ exists.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-function, algebraic-finding]
- **Source:** lesson-intro

**Front:**
Find the inverse of the linear function $f: \mathbb{R} \setminus \{-d/c\} \to \mathbb{R}$ defined by $f(x) = \frac{ax + b}{cx + d}$ (where $ad - bc \neq 0$).

**Hint:**
Set $y = \frac{ax + b}{cx + d}$, solve for $x$ in terms of $y$, and swap $x$ and $y$.

**Solution:**
**Answer:**
$$y(cx + d) = ax + b \implies cxy + dy = ax + b \implies x(cy - a) = b - dy$$
$$x = \frac{b - dy}{cy - a} = \frac{dy - b}{a - cy}$$
Interchanging $x$ and $y$ gives:
$$f^{-1}(x) = \frac{dx - b}{a - cx}$$

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-function, derivative, application]
- **Source:** lesson-intro

**Front:**
Let $f(x) = x^3 + 3x + 2$. If $g$ is the inverse of $f$, find the value of $g'(6)$.

**Hint:**
First find $x$ such that $f(x) = 6$, then use the formula $g'(6) = \frac{1}{f'(x)}$.

**Solution:**
**Answer:**
1. Solve $f(x) = x^3 + 3x + 2 = 6 \implies x^3 + 3x - 4 = 0$. By inspection, $x = 1$ is a root ($1 + 3 - 4 = 0$).
2. Compute $f'(x) = 3x^2 + 3$. Evaluating at $x = 1$: $f'(1) = 3(1)^2 + 3 = 6$.
3. Therefore, $g'(6) = \frac{1}{f'(1)} = \frac{1}{6}$.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-function, exponential-logarithmic]
- **Source:** lesson-intro

**Front:**
What is the inverse function of $f(x) = a^x$ (for $a > 0, a \neq 1$), and what are its domain and range?

**Hint:**
Exponential growth is inverted by the logarithmic function to base $a$.

**Solution:**
**Answer:**
1. Inverse function: $f^{-1}(x) = \log_a x$.
2. Domain of $f^{-1}$: $(0, \infty)$ (which is the range of $a^x$).
3. Range of $f^{-1}$: $\mathbb{R}$ (which is the domain of $a^x$).

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [inverse-function, logarithmic-radical]
- **Source:** lesson-intro

**Front:**
Derive the inverse of $f(x) = \ln\left(x + \sqrt{x^2 + 1}\right)$ for $x \in \mathbb{R}$.

**Hint:**
Set $y = \ln(x + \sqrt{x^2 + 1})$, exponentiate to get $e^y = x + \sqrt{x^2 + 1}$, and use the conjugate relation.

**Solution:**
**Answer:**
1. $e^y = x + \sqrt{x^2 + 1}$. The conjugate is $e^{-y} = \sqrt{x^2 + 1} - x$.
2. Subtracting the two equations: $e^y - e^{-y} = 2x \implies x = \frac{e^y - e^{-y}}{2} = \sinh y$.
3. Exchanging $x$ and $y$ gives the inverse: $f^{-1}(x) = \frac{e^x - e^{-x}}{2} = \sinh x$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [inverse-function, domain-restriction, trigonometric]
- **Source:** lesson-intro

**Front:**
Why does the function $f(x) = \sin x$ require a domain restriction to $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ in order to define $\sin^{-1} x$?

**Hint:**
Consider injectivity (one-one property) across the entire real number line $\mathbb{R}$.

**Solution:**
**Answer:**
On $\mathbb{R}$, $\sin x$ is periodic and many-one (e.g., $\sin 0 = \sin \pi = 0$). By restricting the domain to $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, the function becomes strictly increasing, covers the full range $[-1, 1]$, and thus becomes a bijection invertible as $\sin^{-1}: [-1, 1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-function, monotonicity]
- **Source:** lesson-intro

**Front:**
If a function $f: A \to B$ is strictly decreasing and invertible, what can be said about the monotonicity of its inverse $f^{-1}: B \to A$?

**Hint:**
Reflection across $y = x$ preserves increasing or decreasing behavior in a specific way.

**Solution:**
**Answer:**
If $f$ is strictly decreasing, its inverse $f^{-1}$ is also **strictly decreasing**. Monotonicity is preserved under inversion because reflecting across $y = x$ reverses the coordinate axes while maintaining the directional trend.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [functional-equation, self-inverse]
- **Source:** lesson-intro

**Front:**
If $f(x) = \frac{x - 1}{x + 1}$, find the composite function $f(f(f(x)))$.

**Hint:**
Compute $f(f(x))$ first. You might find a periodic pattern in successive compositions.

**Solution:**
**Answer:**
1. $f(f(x)) = \frac{\frac{x-1}{x+1} - 1}{\frac{x-1}{x+1} + 1} = \frac{(x-1) - (x+1)}{(x-1) + (x+1)} = \frac{-2}{2x} = -\frac{1}{x}$.
2. $f(f(f(x))) = f(-1/x) = \frac{-\frac{1}{x} - 1}{-\frac{1}{x} + 1} = \frac{-1 - x}{-1 + x} = \frac{x + 1}{x - 1} = \frac{1}{f(x)}$.
Actually, $f(f(f(f(x)))) = f(f(-\frac{1}{x})) = f(\frac{-1/x - 1}{-1/x + 1}) = x$ (period 4). Here $f(f(f(x))) = \frac{x+1}{x-1}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [inverse-function, jee-mcq]
- **Source:** lesson-quiz

**Front:**
[Self-Check MCQ] Let $f: [1, \infty) \to [2, \infty)$ be given by $f(x) = x^2 + 1$. Is $f$ invertible, and if so, what is $f^{-1}(x)$?

**Hint:**
Verify that $f$ is strictly increasing on $[1, \infty)$ and covers $[2, \infty)$, then solve $y = x^2 + 1$ for $x$.

**Solution:**
**Answer:**
1. $f'(x) = 2x > 0$ on $[1, \infty)$, so $f$ is strictly increasing (one-one).
2. Range of $f$ for $x \ge 1$ is $[1^2+1, \infty) = [2, \infty)$, matching the co-domain (onto). Thus $f$ is invertible.
3. Solving $y = x^2 + 1 \implies x^2 = y - 1 \implies x = \sqrt{y - 1}$ (taking positive root since $x \ge 1$).
4. Interchanging variables: $f^{-1}(x) = \sqrt{x - 1}$ for $x \ge 2$.
