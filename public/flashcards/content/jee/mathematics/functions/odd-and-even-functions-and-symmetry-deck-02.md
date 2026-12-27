---
deckId: "jee-mathematics-functions-odd-and-even-functions-and-symmetry-deck-02"
lessonId: "jee-mathematics-functions-odd-and-even-functions-and-symmetry"
title: "Odd and Even Functions and Symmetry Properties - Deck 2"
subject: "Mathematics"
chapter: "Functions"
description: "Advanced parity algebra, odd-even decomposition, parametric constraints with greatest integer functions, and functional equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [definitions, decomposition, parts]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** State the **odd-even decomposition theorem** formula for any function $f(x)$ defined on a symmetric domain.

**Hint:** Express $f(x)$ as the sum of two terms: one invariant under $x \to -x$ and one changing sign under $x \to -x$.

**Solution:**
**Answer:** 
Any function $f(x)$ with a symmetric domain can be uniquely decomposed as:
$$
f(x) = \underbrace{\frac{f(x) + f(-x)}{2}}_{\text{Even part } E(x)} + \underbrace{\frac{f(x) - f(-x)}{2}}_{\text{Odd part } O(x)}
$$

---

## Card 2
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, decomposition, verification]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Verify algebraically that the part $E(x) = \frac{f(x) + f(-x)}{2}$ is indeed an **even function**.

**Hint:** Replace $x$ with $-x$ in $E(x)$ and show that it equals $E(x)$.

**Solution:**
**Answer:** 
1. Let $E(x) = \frac{f(x) + f(-x)}{2}$.
2. Substitute $-x$: $E(-x) = \frac{f(-x) + f(-(-x))}{2} = \frac{f(-x) + f(x)}{2}$.
3. Since addition is commutative, $\frac{f(x) + f(-x)}{2} = E(x)$. Thus, $E(x)$ is an even function.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, exponential, decomposition]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Find the **even part** and the **odd part** of the exponential function $f(x) = e^x$.

**Hint:** Apply the odd-even decomposition formula with $f(x) = e^x$ and $f(-x) = e^{-x}$.

**Solution:**
**Answer:** 
1. **Even part:** $\frac{f(x) + f(-x)}{2} = \frac{e^x + e^{-x}}{2}$ ($\cosh x$).
2. **Odd part:** $\frac{f(x) - f(-x)}{2} = \frac{e^x - e^{-x}}{2}$ ($\sinh x$).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, parity-algebra, composition-rules]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** What is the parity of the composite function $h(x) = g(f(x))$ when $f(x)$ is an **even function** (regardless of whether $g$ is even or odd)?

**Hint:** Evaluate $h(-x) = g(f(-x))$ using the fact that $f$ is even.

**Solution:**
**Answer:** 
1. By definition, $h(-x) = g(f(-x))$.
2. Since $f$ is even, $f(-x) = f(x)$.
3. Thus, $h(-x) = g(f(x)) = h(x)$. Therefore, the composition $g(f(x))$ is **always even** whenever the inner function $f(x)$ is even.

---

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [formulas, composition-rules, odd-odd]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** What is the parity of the composite function $h(x) = g(f(x))$ when **both** $f(x)$ and $g(x)$ are **odd functions**?

**Hint:** Evaluate $g(f(-x))$ step by step using the odd property of $f$ first, then $g$.

**Solution:**
**Answer:** 
1. Evaluate $h(-x) = g(f(-x))$.
2. Since $f$ is odd, $f(-x) = -f(x)$, giving $g(-f(x))$.
3. Since $g$ is also odd, $g(-f(x)) = -g(f(x)) = -h(x)$.
4. Thus, the composition of two odd functions is an **odd function**.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, composite-functions, verification]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** If $f(x) = 2017^x + 2017^{-x}$ and $g(x) = x^2 - 1$, determine whether $g(f(x))$ is even, odd, or neither.

**Hint:** Notice the parities of $f(x)$ and $g(x)$ separately, or expand $g(f(x))$ algebraically.

**Solution:**
**Answer:** 
1. $f(x)$ is even (sum of reciprocal exponentials) and $g(x)$ is even (quadratic with even powers).
2. Expanding explicitly: $g(f(x)) = (2017^x + 2017^{-x})^2 - 1 = 2017^{2x} + 2017^{-2x} + 1$.
3. Replacing $x$ with $-x$ gives $2017^{-2x} + 2017^{2x} + 1 = g(f(x))$. Hence, $g(f(x))$ is an **even function**.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, parametric-constraints, greatest-integer]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** If $f(x) = x^5 + \sin^3 x + \left[\frac{5\cos^2 x + 7}{p}\right]$ is an odd function on $\mathbb{R}$, find the range of values for $p$.

**Hint:** Use $f(x) + f(-x) = 0$. The odd terms cancel out, forcing the greatest integer term (which is even) to vanish identically for all $x$.

**Solution:**
**Answer:** 
1. $f(x) + f(-x) = 0 \implies 2\left[\frac{5\cos^2 x + 7}{p}\right] = 0 \implies 0 \le \frac{5\cos^2 x + 7}{p} < 1$ for all $x$.
2. The numerator ranges between $7$ and $12$ (maximum at $12$ when $\cos^2 x = 1$).
3. For the inequality to hold for all $x$, $p$ must exceed the maximum numerator: $p > 12$. Thus, $p \in (12, \infty)$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, bounded-domain, greatest-integer]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** If $f: [-2, 2] \to \mathbb{R}$ given by $f(x) = x^3 + \tan x + \left[\frac{x^2 + 1}{P}\right]$ is an odd function, find the condition on $P$.

**Hint:** Apply $f(x) + f(-x) = 0$ on the domain $[-2, 2]$ to force the GIF term to be zero.

**Solution:**
**Answer:** 
1. Odd terms $x^3 + \tan x$ cancel out, giving $2\left[\frac{x^2+1}{P}\right] = 0 \implies 0 \le \frac{x^2+1}{P} < 1$ for all $x \in [-2, 2]$.
2. On $[-2, 2]$, $x^2 + 1$ ranges from $1$ to $5$ (maximum value is $5$).
3. For $\frac{5}{P} < 1$, we must have $P > 5$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, functional-equations, parity]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Prove that any function $f: \mathbb{R} \to \mathbb{R}$ satisfying the functional equation $f(x + y) = f(x) + f(y)$ for all $x, y \in \mathbb{R}$ is an odd function.

**Hint:** First find $f(0)$ by setting $x = y = 0$, then substitute $y = -x$.

**Solution:**
**Answer:** 
1. Put $x = 0, y = 0 \implies f(0) = 2f(0) \implies f(0) = 0$.
2. Put $y = -x \implies f(x + (-x)) = f(x) + f(-x) \implies f(0) = f(x) + f(-x)$.
3. Since $f(0) = 0$, we get $f(x) + f(-x) = 0 \implies f(-x) = -f(x)$. Hence, $f(x)$ is **odd**.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, fractional-part, parameter-sum]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Let $f(x) = ([a]^2 - 5[a] + 4)x^3 - (6\{a\}^2 - 5\{a\} + 1)x - (\tan x)\operatorname{sgn}(x)$ be an even function. If $[a]$ is the GIF and $\{a\}$ is the fractional part, what are the possible values for $[a]$ and $\{a\}$?

**Hint:** Note that $(\tan x)\operatorname{sgn}(x)$ is already even. For $f$ to be even, the coefficients of $x^3$ and $x$ must both equal zero.

**Solution:**
**Answer:** 
1. Coefficient of $x^3$: $[a]^2 - 5[a] + 4 = 0 \implies [a] = 1$ or $[a] = 4$.
2. Coefficient of $x$: $6\{a\}^2 - 5\{a\} + 1 = 0 \implies (2\{a\}-1)(3\{a\}-1) = 0 \implies \{a\} = \frac{1}{2}$ or $\{a\} = \frac{1}{3}$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, algebra-table, quotients]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** According to parity algebra rules, what is the parity of the quotient $\frac{f(x)}{g(x)}$ when $f(x)$ is **even** and $g(x)$ is **odd**?

**Hint:** Evaluate $\frac{f(-x)}{g(-x)}$ using $f(-x) = f(x)$ and $g(-x) = -g(x)$.

**Solution:**
**Answer:** 
1. $\frac{f(-x)}{g(-x)} = \frac{f(x)}{-g(x)} = -\frac{f(x)}{g(x)}$.
2. Since the ratio negates under $x \to -x$, the quotient of an even function and an odd function is an **odd function**.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, algebra-table, sums]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** What is the parity of the sum $f(x) + g(x)$ when $f(x)$ is **even** and $g(x)$ is **odd** (assuming neither is identically zero)?

**Hint:** Check $f(-x) + g(-x)$ and compare with $f(x) \pm g(x)$.

**Solution:**
**Answer:** 
1. $f(-x) + g(-x) = f(x) - g(x)$.
2. This does not equal $f(x) + g(x)$ (even) nor $-[f(x) + g(x)]$ (odd).
3. Therefore, the sum of an even function and an odd function is **neither even nor odd**.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, inverse-functions, even-functions]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** Why is the **inverse** of a non-trivial **even function** $f(x)$ not defined on a symmetric domain containing non-zero points?

**Hint:** Think about the definition of a one-one (injective) function versus even symmetry $f(-x) = f(x)$.

**Solution:**
**Answer:** 
1. An even function satisfies $f(-x) = f(x)$ for $x \neq 0$, meaning two distinct inputs (e.g., $x$ and $-x$) yield the exact same output.
2. Thus, the function is **many-one** (not injective).
3. A function must be one-one to possess an inverse, so $f^{-1}$ is not defined unless the domain is restricted.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, zero-value, odd-functions]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** If $f(x) = a_1 x + a_3 x^3 + a_5 x^5 + \dots$ is an odd polynomial, what is the value of its definite integral from $-a$ to $a$, i.e., $\int_{-a}^{a} f(x) \, dx$?

**Hint:** Use the geometric symmetry of odd functions about the origin.

**Solution:**
**Answer:** 
1. The graph of an odd function is symmetric about the origin, meaning the area below the $x$-axis from $-a$ to $0$ is the exact negative of the area above the $x$-axis from $0$ to $a$.
2. Therefore, $\int_{-a}^{a} f(x) \, dx = 0$.

---

## Card 15
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, practice, composition]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.quiz.json

**Front:** [Quiz MC 3] The function $f(x) = \frac{x}{e^x - 1} + \frac{x}{2} + 1$ ($x \neq 0$) is: 
(A) An odd function 
(B) An even function 
(C) Neither even nor odd 
(D) Both even and odd

**Hint:** Replace $x$ with $-x$ and multiply numerator and denominator of the first term by $e^x$.

**Solution:**
**Answer:** **(B)**
Replacing $x$ with $-x$ gives $f(-x) = \frac{x}{e^x-1} + \frac{x}{2} + 1 = f(x)$ after algebraic simplification. Thus $f$ is an even function.

---

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, practice, composite-parity]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.quiz.json

**Front:** [Quiz MC 4] If $f(x) = 2017^x + 2017^{-x}$ and $g(x) = x^2 - 1$, then $g(f(x))$ is: 
(A) An even function 
(B) An odd function 
(C) Neither even nor odd 
(D) A periodic function

**Hint:** Compute $g(f(x))$ or use composition parity rules.

**Solution:**
**Answer:** **(A)**
$g(f(x)) = (2017^x + 2017^{-x})^2 - 1 = 2017^{2x} + 2017^{-2x} + 1$, which satisfies $g(f(-x)) = g(f(x))$ and is therefore an even function.

---

## Card 17
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, practice, parametric-gif]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.quiz.json

**Front:** [Quiz MC 5] If $f(x) = x^5 + \sin^3 x + \left[\frac{5\cos^2 x + 7}{p}\right]$ is an odd function, $p$ lies in: 
(A) $[1, 2]$ 
(B) $(12, \infty)$ 
(C) $(0, 12]$ 
(D) $(-\infty, \infty)$

**Hint:** Use $f(x) + f(-x) = 0$ and find the maximum value of the numerator $5\cos^2 x + 7$.

**Solution:**
**Answer:** **(B)**
For $f(x)$ to be odd, $f(x) + f(-x) = 0 \implies 2\left[\frac{5\cos^2 x + 7}{p}\right] = 0$, so $0 \le \frac{5\cos^2 x + 7}{p} < 1$. Since max numerator is $12$, $p > 12$, i.e., $p \in (12, \infty)$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, practice, parameter-sum]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.quiz.json

**Front:** [Quiz MC 6] If $f(x) = ([a]^2 - 5[a] + 4)x^3 - (6\{a\}^2 - 5\{a\} + 1)x - (\tan x)\operatorname{sgn}(x)$ is an even function, the sum of all possible values of $3a$ is: 
(A) $\frac{35}{3}$ 
(B) $35$ 
(C) $18$ 
(D) $27$

**Hint:** Equate the odd coefficients to zero: $[a]^2-5[a]+4=0$ and $6\{a\}^2-5\{a\}+1=0$, then compute $3a$.

**Solution:**
**Answer:** **(B)**
Solving $[a] \in \{1, 4\}$ and $\{a\} \in \{\frac{1}{2}, \frac{1}{3}\}$ gives possible values of $a$ summing to $\frac{35}{3}$. Thus the sum of $3a$ is $3 \times \frac{35}{3} = 35$.

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definitions, constant-function, parity]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** What is the parity of any constant function $f(x) = c$ ($c \in \mathbb{R}$) defined on $\mathbb{R}$?

**Hint:** Substitute $-x$ into $f(x) = c$. Does the output change?

**Solution:**
**Answer:** 
1. $f(-x) = c$.
2. Since $f(-x) = f(x) = c$, every constant function is an **even function** (symmetric about the $y$-axis).

---

## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, integral-properties, symmetry]
- **Source:** openlearn/content/jee/mathematics/functions/odd-and-even-functions-and-symmetry.md

**Front:** State the simplification rule for evaluating the definite integral $\int_{-a}^{a} f(x) \, dx$ when $f(x)$ is an **even function**.

**Hint:** Use the $y$-axis mirror symmetry of even functions from $-a$ to $0$ and $0$ to $a$.

**Solution:**
**Answer:** 
If $f(x)$ is an even function continuous on $[-a, a]$, the integral simplifies to:
$$
\int_{-a}^{a} f(x) \, dx = 2 \int_{0}^{a} f(x) \, dx
$$
due to the equal area contributions on both sides of the $y$-axis.
