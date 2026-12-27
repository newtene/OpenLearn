---
deckId: "jee-mathematics-functions-function-definition-representation-domain-range-deck-01"
lessonId: "jee-mathematics-functions-function-definition-representation-domain-range"
title: "Function Definition Representation Domain Co-domain and Range Deck 1"
subject: "Mathematics"
chapter: "Functions"
description: "Core concepts of functions, set mapping, ordered pair conditions, vertical line test, domain calculation rules, range determination, and piecewise functions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [functions, definition, set-theory]
- **Source:** lesson-1

**Front:**
What is the fundamental set-theoretic definition of a function $f : A \to B$?

**Hint:**
Think about the relationship between inputs in $A$ and outputs in $B$, specifically regarding existence and uniqueness.

**Solution:**
**Answer:** A relation $f \subset A \times B$ is a function if every element in $A$ is associated with **one and only one** element in $B$ (existence for all $a \in A$ and uniqueness of $b \in B$).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [functions, terminology, image, pre-image]
- **Source:** lesson-1

**Front:**
In the mapping $b = f(a)$, what are the mathematical terms for $a$ and $b$?

**Hint:**
Consider which one is the argument fed into the machine and which one is the result produced.

**Solution:**
**Answer:** 
1. **$b$** is called the **image** of $a$ under $f$ (or $f$-image).
2. **$a$** is called the **pre-image** of $b$ (or argument).

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [relations, functions, ordered-pairs]
- **Source:** lesson-1

**Front:**
State the two core conditions that a subset $f$ of $A \times B$ must satisfy to qualify as a function from $A$ to $B$.

**Hint:**
Every input must be accounted for, and no input can map to multiple distinct outputs.

**Solution:**
**Answer:** 
1. **Existence:** $\forall a \in A$, $\exists b \in B$ such that $(a, b) \in f$.
2. **Uniqueness:** If $(a, b) \in f$ and $(a, c) \in f$, then $b = c$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [domain, even-root, inequalities]
- **Source:** lesson-3

**Front:**
What condition must be satisfied to find the domain of an even-root function of the form $f(x) = \sqrt{g(x)}$ in the real domain?

**Hint:**
Square roots of negative numbers are not real numbers.

**Solution:**
**Answer:** 
1. Set the radicand greater than or equal to zero: $g(x) \ge 0$.
2. Solve the resulting inequality for $x$ in $\mathbb{R}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [domain, rational-function, denominators]
- **Source:** lesson-3

**Front:**
What condition determines the domain of a rational function $f(x) = \frac{p(x)}{q(x)}$ where $p(x)$ and $q(x)$ are polynomials?

**Hint:**
Division by zero is undefined.

**Solution:**
**Answer:** 
1. Ensure the denominator is non-zero: $q(x) \neq 0$.
2. Exclude all roots of $q(x) = 0$ from the real number set $\mathbb{R}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [domain, logarithmic-function, arguments]
- **Source:** lesson-3

**Front:**
What inequalities must be simultaneously satisfied to find the domain of a logarithmic function $f(x) = \log_{b(x)} g(x)$?

**Hint:**
Logarithms require a positive argument, a positive base, and a base different from 1.

**Solution:**
**Answer:** 
1. Argument condition: $g(x) > 0$.
2. Base positivity: $b(x) > 0$.
3. Base not equal to 1: $b(x) \neq 1$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [range, quadratic-functions, vertex]
- **Source:** lesson-3

**Front:**
Derive the range of the quadratic function $f(x) = ax^2 + bx + c$ when $a > 0$ using completing the square.

**Hint:**
Express $f(x)$ in vertex form $a(x - h)^2 + k$ and note the minimum value of a squared term.

**Solution:**
**Answer:** 
1. Complete the square: $f(x) = a\left(x + \frac{b}{2a}\right)^2 + \left(c - \frac{b^2}{4a}\right)$.
2. Since $(x + \frac{b}{2a})^2 \ge 0$ and $a > 0$, the minimum value is $k = \frac{4ac - b^2}{4a}$.
3. Range is $\left[\frac{4ac - b^2}{4a}, \infty\right)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [range, rational-functions, cross-multiplication]
- **Source:** lesson-3

**Front:**
Outline the algebraic method (discriminant method) to find the range of $y = \frac{ax^2 + bx + c}{dx^2 + ex + f}$ for $x \in \mathbb{R}$.

**Hint:**
Cross-multiply to form a quadratic equation in $x$ and apply the condition that $x$ is real ($\Delta \ge 0$).

**Solution:**
**Answer:** 
1. Let $y = \frac{ax^2 + bx + c}{dx^2 + ex + f}$ and cross-multiply to get a quadratic in $x$: $(dy - a)x^2 + (ey - b)x + (fy - c) = 0$.
2. Since $x \in \mathbb{R}$, discriminant $\Delta \ge 0$.
3. Solve $\Delta(y) \ge 0$ to obtain the valid range of $y$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [functions, ordered-pairs, checking]
- **Source:** lesson-1

**Front:**
Determine whether the relation $R = \{(1, 2), (2, 3), (3, 4), (4, 5)\}$ from $A = \{1, 2, 3, 4\}$ to $B = \{2, 3, 4, 5, 6\}$ is a function.

**Hint:**
Check if every element of $A$ appears exactly once as a first coordinate.

**Solution:**
**Answer:** 
1. The set of first coordinates is $\{1, 2, 3, 4\} = A$.
2. Each element $1, 2, 3, 4$ appears in exactly one ordered pair.
3. Therefore, $R$ **is a function**.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [domain, square-root, inequalities]
- **Source:** lesson-3

**Front:**
Find the domain of the real function $f(x) = \frac{1}{\sqrt{x^2 - 5x + 6}}$.

**Hint:**
The expression inside the square root must be strictly positive because it is in the denominator.

**Solution:**
**Answer:** 
1. Require $x^2 - 5x + 6 > 0$.
2. Factorize: $(x - 2)(x - 3) > 0$.
3. By wave curve method, $x < 2$ or $x > 3$. Domain: $(-\infty, 2) \cup (3, \infty)$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [piecewise-functions, evaluation]
- **Source:** lesson-2

**Front:**
Evaluate $f(-2) + f(1) + f(4)$ for the piecewise function:
$$
f(x) = \begin{cases} x^2 + 1, & x < 0 \\ 3x - 2, & 0 \le x < 3 \\ 5, & x \ge 3 \end{cases}
$$

**Hint:**
Check which interval each input ($-2, 1, 4$) belongs to and use the corresponding formula.

**Solution:**
**Answer:** 
1. For $x = -2 < 0$, $f(-2) = (-2)^2 + 1 = 5$.
2. For $0 \le 1 < 3$, $f(1) = 3(1) - 2 = 1$.
3. For $x = 4 \ge 3$, $f(4) = 5$.
4. Sum $= 5 + 1 + 5 = 11$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [domain, composite-conditions, roots]
- **Source:** lesson-3

**Front:**
Find the domain of $f(x) = \sqrt{\log_{0.3}\left(\frac{x - 1}{x + 2}\right)}$.

**Hint:**
Set the log argument greater than zero, and the log value greater than or equal to zero since it's under a square root. Also note base $0.3 < 1$.

**Solution:**
**Answer:** 
1. Radicand condition: $\log_{0.3}\left(\frac{x - 1}{x + 2}\right) \ge 0 \implies \frac{x - 1}{x + 2} \le (0.3)^0 = 1$.
2. Simplify: $\frac{x - 1}{x + 2} - 1 \le 0 \implies \frac{-3}{x + 2} \le 0 \implies x + 2 > 0 \implies x > -2$.
3. Log argument condition: $\frac{x - 1}{x + 2} > 0 \implies x \in (-\infty, -2) \cup (1, \infty)$.
4. Intersection gives domain: $(1, \infty)$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [relations, functions, distinction]
- **Source:** lesson-2

**Front:**
What is the primary conceptual difference between a general relation and a function?

**Hint:**
Think about branching: can a relation input have multiple outputs? Can a function input?

**Solution:**
**Answer:** 
1. A relation can map a single input to zero, one, or multiple outputs.
2. A function requires every input in the domain to map to **exactly one** unique output in the co-domain.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [domain, algebraic-simplification, cancellation]
- **Source:** lesson-3

**Front:**
Why are the functions $f(x) = \frac{x^2 - 1}{x - 1}$ and $g(x) = x + 1$ not identical, despite algebraic cancellation?

**Hint:**
Check the domain of definition before any algebraic simplification.

**Solution:**
**Answer:** 
1. For $f(x)$, $x = 1$ makes the denominator zero, so $1 \notin \text{Domain}(f)$.
2. For $g(x)$, $x = 1$ is valid ($g(1) = 2$).
3. Since their domains differ ($\mathbb{R} - \{1\}$ vs $\mathbb{R}$), $f \neq g$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [domain, square-root, common-mistakes]
- **Source:** lesson-3

**Front:**
**Trap Alert:** A student claims the domain of $f(x) = \sqrt{x} + \sqrt{1 - x}$ is found by solving $\sqrt{x(1 - x)} \ge 0$. What is the flaw?

**Hint:**
Can combining radicals under a single square root alter the individual domain restrictions?

**Solution:**
**Answer:** 
1. $\sqrt{a} + \sqrt{b}$ requires $a \ge 0$ AND $b \ge 0$ simultaneously ($x \ge 0$ and $x \le 1$).
2. Combining as $\sqrt{ab}$ gives $x(1 - x) \ge 0$, which allows both $x < 0$ and $x > 1$ (since negative $\times$ negative is positive).
3. Always intersect individual domains before combining radical expressions.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [domain, square-root, absolute-value, traps]
- **Source:** lesson-3

**Front:**
**JEE Trap:** What is the domain of $f(x) = \frac{1}{\sqrt{x - |x|}}$? Explain why it is a common trap.

**Hint:**
Evaluate the inequality $x - |x| > 0$ across positive and negative real numbers.

**Solution:**
**Answer:** 
1. We need $x - |x| > 0 \implies x > |x|$.
2. For all $x \in \mathbb{R}$, $|x| \ge x$. Thus $x > |x|$ is never true.
3. Common trap: blindly applying formula without checking inequality consistency. The domain is the empty set $\phi$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [graphs, vertical-line-test, visualization]
- **Source:** lesson-2

**Front:**
State the Vertical Line Test used to determine whether a graph in the $xy$-plane represents a function.

**Hint:**
Imagine sweeping a vertical ruler across the graph from left to right.

**Solution:**
**Answer:** 
1. A graph represents a function if and only if **no vertical line** intersects the graph at more than **one** point.
2. If any vertical line cuts the curve $\ge 2$ times, the relation is not a function.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [mappings, domain, range, co-domain]
- **Source:** lesson-3

**Front:**
In a Venn diagram representation of $f: A \to B$, explain the precise subset relationship between the range and the co-domain $B$.

**Hint:**
Is every element in the co-domain necessarily hit by the mapping function?

**Solution:**
**Answer:** 
1. The co-domain is the entire target set $B$.
2. The range is the set of all actually achieved outputs $\{f(a) \mid a \in A\}$.
3. Therefore, $\text{Range}(f) \subseteq \text{Co-domain}(B)$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [range, algebraic-manipulation, fractions]
- **Source:** lesson-3

**Front:**
Find the range of the rational function $f(x) = \frac{x^2 - 4}{x - 2}$ for $x \in \mathbb{R} - \{2\}$.

**Hint:**
Cancel the common factor $(x - 2)$ after noting the domain restriction.

**Solution:**
**Answer:** 
1. Factorize numerator: $f(x) = \frac{(x-2)(x+2)}{x-2}$.
2. Since $x \neq 2$, simplify to $f(x) = x + 2$.
3. As $x \in \mathbb{R} - \{2\}$, $x + 2 \neq 4$. Thus, the range is $\mathbb{R} - \{4\}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [domain, logarithmic-inequalities, composite]
- **Source:** lesson-3

**Front:**
Find the domain of $f(x) = \log_{10}\left(1 - \log_{10}(x - 2)\right)$.

**Hint:**
Ensure the inner log argument is $> 0$, and the outer log argument ($1 - \log_{10}(x - 2)$) is $> 0$.

**Solution:**
**Answer:** 
1. Inner log argument: $x - 2 > 0 \implies x > 2$.
2. Outer log argument: $1 - \log_{10}(x - 2) > 0 \implies \log_{10}(x - 2) < 1 = \log_{10}(10)$.
3. Hence $x - 2 < 10 \implies x < 12$.
4. Intersecting $x > 2$ and $x < 12$ gives domain $(2, 12)$.
