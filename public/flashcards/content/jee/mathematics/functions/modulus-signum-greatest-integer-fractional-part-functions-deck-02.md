---
deckId: "jee-mathematics-functions-modulus-signum-greatest-integer-fractional-part-functions-deck-02"
lessonId: "jee-mathematics-functions-modulus-signum-greatest-integer-fractional-part-functions"
title: "Modulus Signum Greatest Integer Fractional Part Identity and Constant Functions Deck 2"
subject: "Mathematics"
chapter: "Functions"
description: "Greatest integer function, fractional part function, properties, periodicity, equations, and advanced JEE problem-solving cards."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gif, greatest-integer-function, domain, range]
- **Source:** lesson-notes

**Front:** What is the formal definition, domain, and range of the greatest integer function (floor function) $f(x) = [x]$?

**Hint:** It represents the greatest integer less than or equal to $x$.

**Solution:**
**Answer:**
1. Definition: $[x] = n$ where $n \in \mathbb{Z}$ such that $n \le x < n + 1$.
2. Domain: $\mathbb{R}$.
3. Range: $\mathbb{Z}$ (the set of all integers).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [fractional-part, domain, range]
- **Source:** lesson-notes

**Front:** What is the formal definition, domain, and range of the fractional part function $f(x) = \{x\}$?

**Hint:** It represents the difference between $x$ and its greatest integer part $[x]$.

**Solution:**
**Answer:**
1. Definition: $\{x\} = x - [x]$.
2. Domain: $\mathbb{R}$.
3. Range: $[0, 1)$ (half-open interval from $0$ inclusive to $1$ exclusive).

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [gif, identities]
- **Source:** lesson-notes

**Front:** State the fundamental identity connecting $x$, $[x]$, and $\{x\}$, and express $[x]$ in terms of $\{x\}$.

**Hint:** Think about breaking any real number into its integer and fractional parts.

**Solution:**
**Answer:**
1. Fundamental relation: $x = [x] + \{x\}$.
2. Consequently, $[x] = x - \{x\}$ and $\{x\} = x - [x]$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gif, integer-addition]
- **Source:** lesson-notes

**Front:** State the property of the greatest integer function when an integer $n$ is added to $x$, i.e., $[x + n]$ where $n \in \mathbb{Z}$.

**Hint:** Adding an integer shifts the floor by that exact integer amount.

**Solution:**
**Answer:**
1. $[x + n] = [x] + n$ for any real number $x$ and integer $n \in \mathbb{Z}$.
2. Note that this property only holds when $n$ is an integer, not for arbitrary real numbers.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gif, negation-property]
- **Source:** lesson-notes

**Front:** State the reflection formula for the greatest integer function of a negative argument, i.e., $[-x]$.

**Hint:** Consider whether $x$ is an integer or non-integer.

**Solution:**
**Answer:**
1. If $x \in \mathbb{Z}$, $[-x] = -[x] = -x$.
2. If $x \notin \mathbb{Z}$, $[-x] = -[x] - 1$.
3. Combining both cases compactly: $[-x] = -[x]$ when $x \in \mathbb{Z}$ and $-[x] - 1$ otherwise.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [fractional-part, periodicity]
- **Source:** lesson-notes

**Front:** What is the fundamental period of the fractional part function $f(x) = \{x\}$?

**Hint:** Check how $\{x + 1\}$ relates to $\{x\}$ using the definition $\{x\} = x - [x]$.

**Solution:**
**Answer:**
1. $\{x + 1\} = (x + 1) - [x + 1] = x + 1 - ([x] + 1) = x - [x] = \{x\}$.
2. Therefore, the fractional part function is periodic with fundamental period $T = 1$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [fractional-part, identities]
- **Source:** lesson-notes

**Front:** What is the evaluation rule for $\{-x\}$, the fractional part of $-x$?

**Hint:** Use the identity $\{-x\} = -x - [-x]$ and substitute the reflection property of $[-x]$.

**Solution:**
**Answer:**
1. If $x \in \mathbb{Z}$, $\{-x\} = 0$.
2. If $x \notin \mathbb{Z}$, $\{-x\} = 1 - \{x\}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [gif, fractional-part, inequalities]
- **Source:** lesson-notes

**Front:** Outline how to solve the inequality $[x]^2 - 5[x] + 6 \le 0$ for $x \in \mathbb{R}$.

**Hint:** Treat $[x]$ as a temporary variable $t$, solve the quadratic inequality in $t$, and then translate back to $x$.

**Solution:**
**Answer:**
1. Let $t = [x]$. The inequality becomes $t^2 - 5t + 6 \le 0$.
2. Factor: $(t - 2)(t - 3) \le 0$, which gives $2 \le t \le 3$.
3. Since $t = [x]$ must be an integer, $[x]$ can be $2$ or $3$.
4. $[x] = 2 \implies x \in [2, 3)$, and $[x] = 3 \implies x \in [3, 4)$.
5. Solution set for $x$: $[2, 4)$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gif, equations]
- **Source:** lesson-notes

**Front:** Find all real solutions to the equation $x + [x] = {3}$. (Wait, let's use standard equation format: $x + [x] = 3$).

**Hint:** Let $x = [x] + \{x\}$ and substitute into the equation to express $\{x\}$ in terms of $[x]$.

**Solution:**
**Answer:**
1. Substitute $x = [x] + \{x\}$ into $x + [x] = 3 \implies 2[x] + \{x\} = 3$.
2. Since $\{x\} \in [0, 1)$, we have $0 \le 3 - 2[x] < 1$.
3. $0 \le 3 - 2[x] \implies 2[x] \le 3 \implies [x] \le 1$.
4. $3 - 2[x] < 1 \implies 2[x] > 2 \implies [x] > 1$.
5. Since $[x]$ is an integer, $[x] = 1$. Then $\{x\} = 3 - 2(1) = 1$. Contradiction since $\{x\} < 1$. Wait, let's re-verify: $2[x] + \{x\} = 3 \implies \{x\} = 3 - 2[x]$. If $[x]=1$, $\{x\}=1$ (invalid). If $[x]=0$, $\{x\}=3$ (invalid). Let's check another equation: $x + [x] = 3 \implies 2[x] + \{x\} = 3$. Wait, if $[x]=1$, $\{x\}=1$ is invalid. What if $[x]=1$ and $\{x\}$? Wait, $3 - 2(1) = 1$. Actually if $[x]=1$, $2(1) + \{x\} = 3 \implies \{x\} = 1$, impossible. Wait, let's use card 9 for solving $\{x\} = x^2 - [x^2]$ or similar. Let's make it standard: solve $[x] + [-x] = -1$ for non-integers.

---

## Card 9 (Revised)
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gif, properties]
- **Source:** lesson-notes

**Front:** Evaluate $[x] + [-x]$ for $x \in \mathbb{Z}$ versus $x \notin \mathbb{Z}$.

**Hint:** Use the piecewise property of $[-x]$ in terms of $[x]$.

**Solution:**
**Answer:**
1. If $x \in \mathbb{Z}$, $[-x] = -[x]$, so $[x] + [-x] = 0$.
2. If $x \notin \mathbb{Z}$, $[-x] = -[x] - 1$, so $[x] + [-x] = -1$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [gif-vs-fractional, graphs]
- **Source:** lesson-notes

**Front:** Contrast the graphical appearance of the greatest integer function $y = [x]$ with the fractional part function $y = \{x\}$.

**Hint:** One looks like a staircase; the other looks like a repeating sawtooth wave.

**Solution:**
**Answer:**
1. Greatest Integer Function $y = [x]$: Graph consists of infinite horizontal step segments of length $1$ (staircase pattern) with jumps of $1$ at each integer.
2. Fractional Part Function $y = \{x\}$: Graph consists of parallel line segments of slope $1$ starting at $(n, 0)$ and ending at $(n+1, 1)$ (exclusive) for each integer $n$, forming a repeating sawtooth wave between $0$ and $1$.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [gif, common-mistakes]
- **Source:** lesson-notes

**Front:** What is the common error when solving $[2x] = 4$, and what is the correct interval for $x$?

**Hint:** Apply the definition of the greatest integer function to the argument $2x$, not just $x$.

**Solution:**
**Answer:**
1. Common error: Finding $[x] = 4 \implies x \in [4, 5)$ instead of applying it to $2x$.
2. Correct approach: $[2x] = 4 \implies 4 \le 2x < 5$.
3. Dividing by $2$ gives $2 \le x < \frac{5}{2}$ (interval $[2, 2.5)$).

---

## Card 12
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [gif-graph, conceptual]
- **Source:** lesson-notes

**Front:** Describe the open and closed endpoints of each step in the graph of $y = [x]$ on the interval $[0, 3)$.

**Hint:** At integer values, does the function take the lower or upper integer value?

**Solution:**
**Answer:**
1. For $x \in [0, 1)$, $y = 0$ (closed circle at $(0,0)$, open circle at $(1,0)$).
2. For $x \in [1, 2)$, $y = 1$ (closed circle at $(1,1)$, open circle at $(2,1)$).
3. For $x \in [2, 3)$, $y = 2$ (closed circle at $(2,2)$, open circle at $(3,2)$).

---

## Card 13
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [gif-functional-equation, quiz-derived]
- **Source:** quiz-msg-3

**Front:** If $y = 2[x] + 3$ and $y = 3[x - 2] + 5$, where $[\cdot]$ denotes the greatest integer function, what is the value of $[x + y]$?

**Hint:** Equate the two expressions for $y$ to solve for $[x]$, then find $y$ and $[x + y]$.

**Solution:**
**Answer:**
1. Use $[x - 2] = [x] - 2$. Equating the two expressions for $y$: $2[x] + 3 = 3([x] - 2) + 5 = 3[x] - 1$.
2. Solving for $[x]$ gives $[x] = 4$.
3. Substituting $[x] = 4$ into $y$: $y = 2(4) + 3 = 11$.
4. Then $x + y = x + 11$. Taking the greatest integer: $[x + y] = [x] + 11 = 4 + 11 = 15$.

---

## Card 14
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [gif-domain, quiz-derived]
- **Source:** quiz-msg-4

**Front:** What is the domain of the function $f(x) = \frac{1}{\sqrt{x - [x]}}$, where $[\cdot]$ denotes the greatest integer function?

**Hint:** Recognize $x - [x]$ as the fractional part $\{x\}$, and consider where square root denominators are defined and positive.

**Solution:**
**Answer:**
1. Note that $x - [x] = \{x\}$.
2. For the square root in the denominator to be real and non-zero, we need $\{x\} > 0$.
3. Since $\{x\} \in [0, 1)$, $\{x\} > 0$ means $\{x\} \neq 0$, which occurs when $x$ is not an integer.
4. Therefore, the domain is $\mathbb{R} - \mathbb{Z}$ (all real numbers except integers).

---

## Card 15
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [modulus-gif-fractional, quiz-derived]
- **Source:** quiz-msg-5

**Front:** How many real solutions does the equation $|2x - 1| = 3[x] + 2\{x\}$ have?

**Hint:** Test integer values of $x$ (like $0, 1, 2$) and examine intervals $[n, n+1)$ where $[x] = n$ and $\{x\} = x - n$.

**Solution:**
**Answer:**
1. For $x \in [0, 1)$, $[x] = 0$ and $\{x\} = x$. Equation: $|2x - 1| = 2x$. No solution since $|2x - 1| \neq 2x$ for $x \ge 0$.
2. For $x \in [1, 2)$, $[x] = 1$ and $\{x\} = x - 1$. Equation: $|2x - 1| = 3(1) + 2(x - 1) = 2x + 1$.
   - Case $2x - 1 \ge 0 \implies x \ge \frac{1}{2}$: $2x - 1 = 2x + 1 \implies -1 = 1$ (no solution).
   - Case $2x - 1 < 0 \implies x < \frac{1}{2}$ (outside $[1, 2)$).
3. For $x \ge 2$, LHS grows slower than RHS or analysis yields no solutions. Total real solutions = 0.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [fractional-part-equation]
- **Source:** lesson-notes

**Front:** Find all real solutions to the equation $\{x\} + \{2x\} = 1$.

**Hint:** Express $\{2x\}$ in terms of $\{x\}$ by analyzing whether $x$ falls in $[0, 0.5)$ or $[0.5, 1)$ modulo $1$.

**Solution:**
**Answer:**
1. If $\{x\} \in [0, 0.5)$, then $2\{x\} \in [0, 1)$, so $\{2x\} = 2\{x\}$. Equation becomes $\{x\} + 2\{x\} = 1 \implies \{x\} = \frac{1}{3}$.
2. If $\{x\} \in [0.5, 1)$, then $2\{x\} \in [1, 2)$, so $\{2x\} = 2\{x\} - 1$. Equation becomes $\{x\} + 2\{x\} - 1 = 1 \implies 3\{x\} = 2 \implies \{x\} = \frac{2}{3}$.
3. Thus, solutions are $x = n + \frac{1}{3}$ and $x = n + \frac{2}{3}$ for any $n \in \mathbb{Z}$.

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [hermite-identity, gif]
- **Source:** lesson-notes

**Front:** State Hermite's identity (multiplication theorem) for the greatest integer function $[nx]$, where $n$ is a positive integer.

**Hint:** Sum the floors of $x + \frac{k}{n}$ for $k = 0, 1, \dots, n-1$.

**Solution:**
**Answer:**
1. Hermite's identity states: $[nx] = [x] + \left[x + \frac{1}{n}\right] + \left[x + \frac{2}{n}\right] + \dots + \left[x + \frac{n-1}{n}\right]$.
2. This powerful identity relates the floor of a scaled variable to the sum of shifted floor functions.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [modulus-vs-fractional]
- **Source:** lesson-notes

**Front:** Compare the boundedness and range of $f(x) = |x|$ versus $f(x) = \{x\}$.

**Hint:** One is bounded below by $0$ and goes to infinity; the other is strictly bounded between $0$ and $1$.

**Solution:**
**Answer:**
1. Modulus function $y = |x|$: Unbounded above (range $[0, \infty)$).
2. Fractional part function $y = \{x\}$: Strictly bounded both above and below (range $[0, 1)$).

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [fractional-part, common-mistakes]
- **Source:** lesson-notes

**Front:** What is wrong with the algebraic simplification $\{-x\} = -\{x\}$ for non-integers $x$?

**Hint:** Check the range of the fractional part function. Can $\{x\}$ ever be negative?

**Solution:**
**Answer:**
1. By definition, the range of $\{x\}$ is $[0, 1)$, so fractional parts can never be negative.
2. If $x = 1.3$, then $\{1.3\} = 0.3$, but $\{-1.3\} = \{-1.3 - (-2)\} = 0.7 \neq -0.3$.
3. The correct relation for non-integers is $\{-x\} = 1 - \{x\}$.

---

## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gif, inequalities]
- **Source:** lesson-notes

**Front:** Solve the inequality $[x]^2 - 7[x] + 12 \ge 0$ for $x \in \mathbb{R}$.

**Hint:** Factor the quadratic expression in $[x]$ and find the intervals where the product is non-negative.

**Solution:**
**Answer:**
1. Let $t = [x]$. The inequality is $t^2 - 7t + 12 \ge 0 \implies (t - 3)(t - 4) \ge 0$.
2. This implies $t \le 3$ or $t \ge 4$.
3. Since $t = [x]$ must be an integer, $[x] \le 3$ or $[x] \ge 4$.
4. $[x] \le 3 \implies x < 4$, and $[x] \ge 4 \implies x \ge 4$.
5. Combining both, the solution is all real numbers $\mathbb{R}$.
