---
deckId: "jee-mathematics-functions-odd-and-even-functions-and-symmetry-deck-01"
lessonId: "jee-mathematics-functions-odd-and-even-functions-and-symmetry"
title: "Odd and Even Functions and Symmetry Properties - Deck 1"
subject: "Mathematics"
chapter: "Functions"
description: "Core definitions of even, odd, and neither functions, domain symmetry requirements, and basic algebraic tests."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definitions, parity, domain-symmetry]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** What is the fundamental domain prerequisite before testing any function $f(x)$ for even or odd parity?

**Hint:** Think about what substitution must be evaluated and whether the resulting input point is guaranteed to belong to the function's domain.

**Solution:**
**Answer:** The domain of $f(x)$ must be **symmetric about the origin** (i.e., whenever $x$ belongs to the domain, $-x$ must also belong to the domain). For example, $\sqrt{x}$ has domain $[0, \infty)$, which is not symmetric, so it cannot be even or odd.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definitions, even-function, symmetry]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** State the algebraic condition and the corresponding graphical symmetry for an **even function**.

**Hint:** Relate the output at $-x$ to the output at $x$, and think of mirror reflection across a coordinate axis.

**Solution:**
**Answer:** 
1. **Algebraic condition:** $f(-x) = f(x)$ (or $f(x) - f(-x) = 0$) for all $x$ in the domain.
2. **Graphical symmetry:** The graph is symmetric about the **$y$-axis** (acting like a mirror).

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definitions, odd-function, symmetry]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** State the algebraic condition and the corresponding graphical symmetry for an **odd function**.

**Hint:** Relate the output at $-x$ to the negative output at $x$, and think of $180^\circ$ rotational symmetry.

**Solution:**
**Answer:** 
1. **Algebraic condition:** $f(-x) = -f(x)$ (or $f(x) + f(-x) = 0$) for all $x$ in the domain.
2. **Graphical symmetry:** The graph is symmetric about the **origin** $(0,0)$ (invariant under a $180^\circ$ rotation).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formulas, basic-parity, polynomial]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Determine the parity of a general polynomial $f(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$ in terms of its exponents.

**Hint:** Examine what happens when you replace $x$ with $-x$ in terms of even and odd powers.

**Solution:**
**Answer:** 
1. If $f(x)$ contains **only even powers** of $x$ (and constant terms, which are $x^0$), then $f(-x) = f(x)$, making it **even**.
2. If $f(x)$ contains **only odd powers** of $x$ (with no constant term), then $f(-x) = -f(x)$, making it **odd**.
3. If it contains a mix of both even and odd powers, it is **neither even nor odd**.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, trigonometric-parity, products]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Determine the parity of $f(x) = x^2 \sin x$ on $\mathbb{R}$.

**Hint:** Check the individual parities of $x^2$ and $\sin x$, then use the product rule table for parities.

**Solution:**
**Answer:** 
1. The power $x^2$ is an even function since $(-x)^2 = x^2$.
2. The trigonometric function $\sin x$ is an odd function since $\sin(-x) = -\sin x$.
3. The product of an even function and an odd function is odd: $f(-x) = (-x)^2 \sin(-x) = x^2(-\sin x) = -x^2 \sin x = -f(x)$. Thus, $f(x)$ is an **odd function**.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, trigonometric-parity, sums]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Test the parity of $f(x) = \sin x - \cos x$ on $\mathbb{R}$.

**Hint:** Substitute $-x$ for $x$ and compare $f(-x)$ with $f(x)$ and $-f(x)$.

**Solution:**
**Answer:** 
1. Substitute $-x$: $f(-x) = \sin(-x) - \cos(-x) = -\sin x - \cos x$.
2. Compare with $f(x) = \sin x - \cos x$ and $-f(x) = -\sin x + \cos x$.
3. Since $f(-x) \neq f(x)$ and $f(-x) \neq -f(x)$ (e.g., at $x = \frac{\pi}{4}$), the function is **neither even nor odd**.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, exponential-functions, hyperbolic]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Show that $f(x) = \frac{e^x + e^{-x}}{2}$ (the hyperbolic cosine function $\cosh x$) is an even function.

**Hint:** Replace $x$ with $-x$ and simplify the exponents.

**Solution:**
**Answer:** 
1. The domain is $\mathbb{R}$, which is symmetric about $0$.
2. Substitute $-x$: $f(-x) = \frac{e^{-x} + e^{-(-x)}}{2}$.
3. Simplify: $e^{-(-x)} = e^x$, so $f(-x) = \frac{e^{-x} + e^x}{2} = \frac{e^x + e^{-x}}{2} = f(x)$. Hence, $f(x)$ is an **even function**.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, logarithmic-functions, rationalization]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Prove that $f(x) = \log\left(x + \sqrt{x^2 + 1}\right)$ is an odd function.

**Hint:** Evaluate $f(-x)$ and multiply/divide the argument inside the logarithm by the conjugate radical expression $\sqrt{x^2+1} - x$ or $\sqrt{x^2+1} + x$.

**Solution:**
**Answer:** 
1. Domain is $\mathbb{R}$ since $\sqrt{x^2+1} > |x|$. Compute $f(-x) = \log\left(-x + \sqrt{x^2+1}\right)$.
2. Multiply numerator and denominator inside the log by $\sqrt{x^2+1} + x$:
   $f(-x) = \log\left(\frac{(\sqrt{x^2+1}-x)(\sqrt{x^2+1}+x)}{\sqrt{x^2+1}+x}\right)$.
3. Simplify numerator: $(x^2+1)-x^2 = 1$, giving $f(-x) = \log\left(\frac{1}{x+\sqrt{x^2+1}}\right) = -\log(x+\sqrt{x^2+1}) = -f(x)$. Thus, $f$ is **odd**.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, exponential-fractions, algebra]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Determine the parity of $f(x) = \frac{x}{e^x - 1} + \frac{x}{2} + 1$ for $x \neq 0$.

**Hint:** Replace $x$ with $-x$, multiply numerator and denominator of the first fraction by $e^x$, and split $e^x$ as $(e^x - 1) + 1$.

**Solution:**
**Answer:** 
1. Domain is $\mathbb{R} \setminus \{0\}$, which is symmetric. Substitute $-x$: $f(-x) = \frac{-x}{e^{-x}-1} - \frac{x}{2} + 1$.
2. Multiply top and bottom of first term by $e^x$: $\frac{-xe^x}{1-e^x} = \frac{xe^x}{e^x-1}$.
3. Rewrite $e^x$ as $(e^x-1)+1$ to get $x + \frac{x}{e^x-1}$. Subtract $\frac{x}{2}$ to obtain $\frac{x}{e^x-1} + \frac{x}{2} + 1 = f(x)$. Thus, $f(x)$ is **even**.

---

## Card 10
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [comparison, domain, logarithms]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Compare the parity classification of $f(x) = \ln x$ and $g(x) = \ln|x|$ on their respective domains.

**Hint:** Check the domain symmetry of each function first.

**Solution:**
**Answer:** 
1. **$f(x) = \ln x$:** Domain is $(0, \infty)$, which is not symmetric about $0$. Thus, $f(x)$ is **neither even nor odd**.
2. **$g(x) = \ln|x|$:** Domain is $\mathbb{R} \setminus \{0\}$, which is symmetric. Since $\ln|-x| = \ln|x| = g(x)$, $g(x)$ is an **even function**.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, domain-symmetry, common-mistake]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** A student claims that $f(x) = \sqrt{x}$ is an even function because $\sqrt{(-x)^2} = |x|$ or because it equals $\sqrt{x}$ for positive inputs. Explain why this reasoning is incorrect.

**Hint:** What is the very first condition required for a function to be classified as even or odd?

**Solution:**
**Answer:** 
1. The domain of $f(x) = \sqrt{x}$ is $[0, \infty)$.
2. For a function to be even or odd, its domain **must be symmetric about $0$** (i.e., $x \in D \implies -x \in D$).
3. Since $-x$ for a positive $x$ lies in $(-\infty, 0]$, which is outside the domain, domain symmetry fails entirely. Thus, $\sqrt{x}$ is **neither even nor odd**.

---

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, graphical-symmetry, y-axis]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Describe the graphical transformation property of an **even function** $y = f(x)$ with respect to the coordinate axes and point coordinates.

**Hint:** If the point $(x, y)$ is on the graph, what happens to the $x$-coordinate and $y$-coordinate under $f(-x) = f(x)$?

**Solution:**
**Answer:** 
1. If $(x, y)$ lies on the graph of an even function, then $(-x, y)$ also lies on the graph.
2. Geometrically, the graph is symmetric about the **$y$-axis**, meaning the $y$-axis acts as a mirror reflecting the right half of the curve onto the left half.

---

## Card 13
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, graphical-symmetry, origin]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Describe the graphical symmetry property of an **odd function** $y = f(x)$ in terms of point coordinates and rotation.

**Hint:** If $(x, y)$ is on the graph, what are the coordinates of its symmetric counterpart given $f(-x) = -f(x)$?

**Solution:**
**Answer:** 
1. If $(x, y)$ lies on the graph of an odd function, then $(-x, -y)$ also lies on the graph.
2. Geometrically, the graph is symmetric about the **origin** $(0,0)$, meaning rotating the entire graph by $180^\circ$ around the origin leaves it unchanged.

---

## Card 14
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, practice, parity-check]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.quiz.json

**Front:** [Quiz MC 1] Which of the following functions is an odd function on $\mathbb{R}$? 
(A) $f(x) = x^2 \sin x$ 
(B) $f(x) = \sin x - \cos x$ 
(C) $f(x) = \frac{e^x + e^{-x}}{2}$ 
(D) $f(x) = a^x + a^{-x}$ ($a > 0$)

**Hint:** Test $f(-x) = -f(x)$ for each option.

**Solution:**
**Answer:** **(A)**
For $f(x) = x^2 \sin x$, $f(-x) = (-x)^2 \sin(-x) = x^2(-\sin x) = -x^2 \sin x = -f(x)$, so it is odd. (B is neither, C and D are even).

---

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [definitions, line-symmetry, shift]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** State the functional condition for a graph to be symmetric about the vertical line **$x = a$**.

**Hint:** Compare the function values at equal distances $x$ to the right and left of $a$.

**Solution:**
**Answer:** 
The graph of $y = f(x)$ is symmetric about the vertical line $x = a$ if and only if:
$$
f(a + x) = f(a - x)
$$
for all $x$ in the valid domain. (When $a = 0$, this reduces to the even function condition $f(x) = f(-x)$).

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, piecewise-functions, absolute-value]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Determine the parity of the piecewise function $f(x) = \begin{cases} x^2 \sin\left(\frac{\pi x}{2}\right), & |x| < 1 \\ x|x|, & |x| \ge 1 \end{cases}$.

**Hint:** Use the property $|-x| = |x|$ to check how each interval branch behaves under $x \to -x$.

**Solution:**
**Answer:** 
1. For $|x| < 1$, $f(-x) = (-x)^2 \sin\left(\frac{-\pi x}{2}\right) = -x^2 \sin\left(\frac{\pi x}{2}\right) = -f(x)$.
2. For $|x| \ge 1$, $f(-x) = (-x)|-x| = -x|x| = -f(x)$.
3. Since $f(-x) = -f(x)$ across all intervals, $f(x)$ is an **odd function**.

---

## Card 17
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, zero-value, odd-function]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** If $f(x)$ is an **odd function** and is defined at $x = 0$, what must be the exact value of $f(0)$?

**Hint:** Substitute $x = 0$ into the odd function definition $f(-x) = -f(x)$.

**Solution:**
**Answer:** 
1. By definition, $f(-x) = -f(x)$.
2. Put $x = 0$: $f(0) = -f(0) \implies 2f(0) = 0 \implies f(0) = 0$.
3. Thus, every odd function defined at the origin **must pass through $(0, 0)$**.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, algebra-table, parity-rules]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** According to parity algebra rules, what is the parity of the product of two **odd functions** $f(x)$ and $g(x)$?

**Hint:** Multiply two negative signs together: $(-1) \times (-1)$.

**Solution:**
**Answer:** 
1. Given $f(-x) = -f(x)$ and $g(-x) = -g(x)$.
2. Consider the product $h(x) = f(x)g(x)$. Then $h(-x) = f(-x)g(-x) = (-f(x))(-x)) = f(x)g(x) = h(x)$.
3. Since $h(-x) = h(x)$, the product of two odd functions is an **even function**.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, both-even-and-odd, uniqueness]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Find all functions defined on the entire real line $\mathbb{R}$ that are simultaneously **both even and odd**.

**Hint:** Write down both parity equations simultaneously and subtract or equate them.

**Solution:**
**Answer:** 
1. If $f(x)$ is even, $f(-x) = f(x)$. If $f(x)$ is odd, $f(-x) = -f(x)$.
2. Equating the two gives $f(x) = -f(x) \implies 2f(x) = 0 \implies f(x) = 0$ for all $x \in \mathbb{R}$.
3. Thus, **$f(x) = 0$** (the zero function) is the *only* function on $\mathbb{R}$ that is both even and odd.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, practice, properties]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.quiz.json

**Front:** [Quiz MC 2] Which statement is ALWAYS true for a function $f$ whose domain is $\mathbb{R}$? 
(A) If $f(0) = 0$, then $f$ is odd. 
(B) If $f$ is even, its inverse $f^{-1}$ is always defined on $\mathbb{R}$. 
(C) The only function that is both even and odd on $\mathbb{R}$ is $f(x) = 0$. 
(D) Every constant function $f(x) = c$ ($c \neq 0$) is neither even nor odd.

**Hint:** Evaluate each statement using core definitions and counterexamples.

**Solution:**
**Answer:** **(C)**
If $f$ is both even and odd on $\mathbb{R}$, $f(x) = -f(x) \implies f(x) = 0$. (A fails for $x^2$, B fails because even functions are many-one, D fails because constant functions are even).
