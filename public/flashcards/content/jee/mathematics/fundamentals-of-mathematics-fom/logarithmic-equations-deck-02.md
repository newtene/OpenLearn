---
deckId: "jee-mathematics-fundamentals-of-mathematics-fom-logarithmic-equations-deck-02"
lessonId: "jee-mathematics-fundamentals-of-mathematics-fom-logarithmic-equations"
title: "Logarithmic Equations - Deck 2: Advanced Techniques & JEE Problem Solving"
subject: "Mathematics"
chapter: "Fundamentals of Mathematics (FOM)"
description: "Covers advanced logarithmic equations involving exponents, logarithmic substitution, cubic roots, variable bases, and taking logs on both sides."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, exponent-log-identity]
- **Source:** lesson notes

**Front:** What fundamental identity relates an exponential term with a logarithmic exponent $a^{\log_a N}$ when solving advanced logarithmic equations?

**Hint:** Think about the inverse cancellation of exponential and logarithmic functions.

**Solution:**
**Answer:** $a^{\log_a N} = N$ for $a > 0, a \neq 1, N > 0$. This identity allows direct simplification when the base of the exponent matches the base of the log in the exponent.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, exponent-base-swap]
- **Source:** lesson notes

**Front:** State the exponent-base swap property $a^{\log_b c} = c^{\log_b a}$. How is it useful in equations?

**Hint:** Swapping $a$ and $c$ across the logarithmic exponent.

**Solution:**
**Answer:** $a^{\log_b c} = c^{\log_b a}$ (for $a, b, c > 0, b \neq 1$). It is used when an equation contains terms like $x^{\log_3 x}$ or similar symmetric variable-base expressions.

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, worked-example]
- **Source:** Example 4 (Lesson notes)

**Front:** How do you solve $4^{\log_2(\ln x)} = \ln x - (\ln x)^2 + 1$?

**Hint:** Rewrite $4$ as $2^2$ and use power properties to simplify the left-hand side to $(\ln x)^2$.

**Solution:**
**Answer:** (1) Domain requires $\ln x > 0 \implies x > 1$. (2) Rewrite $4^{\log_2(\ln x)} = (2^2)^{\log_2(\ln x)} = 2^{\log_2((\ln x)^2)} = (\ln x)^2$. (3) Substitute $u = \ln x \implies u^2 = u - u^2 + 1 \implies 2u^2 - u - 1 = 0$. (4) Roots $u = 1$ or $u = -1/2$. Reject $u = -1/2$ ($\ln x > 0$), so $\ln x = 1 \implies x = e$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [logarithmic-equations, variable-base-exponents]
- **Source:** Example 5

**Front:** Outline the method to solve $(x - 1)^{\log_2(x^2) - 2\log_x 4} = (x - 1)^7$.

**Hint:** Check base $x-1 = 1$ first, then equate exponents using base change.

**Solution:**
**Answer:** (1) Domain: $x > 1$. (2) Test $x - 1 = 1 \implies x = 2$, giving $1^{-2} = 1^7$ (valid). (3) For $x \neq 2$, equate exponents: $\log_2(x^2) - 2\log_x 4 = 7$. (4) Simplify using $\log_x 4 = \frac{2}{\log_2 x}$ and substitute $t = \log_2 x$.

---

## Card 5
- **Type:** application
- **Difficulty:** hard
- **Tags:** [logarithmic-equations, quadratic-exponents]
- **Source:** Example 5 (continued)

**Front:** Solve the exponent equation $2t - \frac{4}{t} = 7$ where $t = \log_2 x$.

**Hint:** Multiply by $t$ to form a quadratic in $t$.

**Solution:**
**Answer:** (1) $2t^2 - 7t - 4 = 0 \implies (2t + 1)(t - 4) = 0$. (2) $t = -1/2$ or $t = 4$. (3) Since $t = \log_2 x > 0$ for $x > 1$ (excluding $x=2$ where exponent equals $-2$), reject $t = -1/2$. (4) Keep $t = 4 \implies x = 2^4 = 16$. Total roots: $x = 2, 16$.

---

## Card 6
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [logarithmic-equations, logarithmic-differentiation]
- **Source:** lesson notes

**Front:** Why must you be extremely cautious when taking logarithms of both sides of an equation, such as converting $f(x) = g(x)$ to $\ln(f(x)) = \ln(g(x))$?

**Hint:** Check domain expansion.

**Solution:**
**Answer:** $\ln(f(x))$ requires $f(x) > 0$, whereas the original equation might be valid when $f(x) < 0$ and $g(x) < 0$ (e.g., odd powers). Taking logs can artificially restrict the domain.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [logarithmic-equations, taking-logs]
- **Source:** Example 7

**Front:** Solve for $x$: $x^{\log_3(x^2) + (\log_3 x)^2 - 10} = \frac{1}{x^2}$.

**Hint:** Take $\log_3$ on both sides since $x > 0$ is required for $\log_3 x$.

**Solution:**
**Answer:** (1) Take $\log_3$ on both sides: $\left(\log_3(x^2) + (\log_3 x)^2 - 10\right)\log_3 x = -2\log_3 x$. (2) Let $t = \log_3 x$, noting $\log_3(x^2) = 2t$. (3) Factor: $t(t^2 + 2t - 8) = 0 \implies t(t+4)(t-2) = 0$. (4) $t = 0, 2, -4 \implies x = 1, 9, 1/81$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, base-change-identity]
- **Source:** lesson notes

**Front:** State the generalized base-change formula $\log_b a \cdot \log_c b = \log_c a$ and explain how it simplifies product chains in logarithmic equations.

**Hint:** Chain rule for logarithmic bases.

**Solution:**
**Answer:** $\log_b a \cdot \log_c b = \frac{\log_c a}{\log_c b} \cdot \log_c b = \log_c a$. The intermediate base $b$ cancels out, which is crucial for simplifying multi-base product equations.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, logs-vs-exponentials]
- **Source:** lesson notes

**Front:** Compare the strategy for solving equations where the variable appears in the **exponent** ($a^{f(x)} = b$) versus equations where the variable is inside the **argument** ($\log_a f(x) = b$).

**Hint:** Which one uses logarithms to solve, and which one uses exponentials?

**Solution:**
**Answer:** (1) Variable in exponent ($a^{f(x)} = b$) is solved by **taking logarithms** of both sides ($f(x) = \log_a b$). (2) Variable in argument ($\log_a f(x) = b$) is solved by **converting to exponential form** ($f(x) = a^b$).

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, substitution-quadratic]
- **Source:** lesson notes

**Front:** Show how the equation $(\log_2 x)^2 - 5\log_2 x + 6 = 0$ is solved using substitution.

**Hint:** Let $t = \log_2 x$.

**Solution:**
**Answer:** (1) Substitute $t = \log_2 x \implies t^2 - 5t + 6 = 0$. (2) Factor: $(t-2)(t-3) = 0 \implies t = 2$ or $t = 3$. (3) Back-substitute: $\log_2 x = 2 \implies x = 4$, and $\log_2 x = 3 \implies x = 8$.

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, characteristic-mantissa]
- **Source:** related note context

**Front:** If a logarithmic equation yields $\log_{10} x = 2.47$, how do you split the solution into its characteristic and mantissa?

**Hint:** Integer part versus fractional part.

**Solution:**
**Answer:** Characteristic is the integer part ($2$), and mantissa is the non-negative fractional part ($0.47$), such that $\log_{10} x = 2 + 0.47$. Thus $x = 10^{2.47}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, simultaneous-log-equations]
- **Source:** lesson notes

**Front:** How do you solve a simultaneous logarithmic system such as $\log_x y + \log_y x = \frac{5}{2}$ and $xy = 8$?

**Hint:** Use $\log_y x = \frac{1}{\log_x y}$ and substitute $t = \log_x y$.

**Solution:**
**Answer:** (1) Let $t = \log_x y$, giving $t + \frac{1}{t} = \frac{5}{2} \implies 2t^2 - 5t + 2 = 0$. (2) Roots $t = 2$ or $t = 1/2$. (3) Correspondingly, $y = x^2$ or $y = x^{1/2}$. (4) Substitute into $xy = 8$ to find $(x, y)$.

---

## Card 13
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [logarithmic-equations, graphs, bases]
- **Asset:** assets/log-functions-unity.webp
- **Source:** lesson notes (Figure 2)

**Front:** According to the logarithmic curves graph (Figure 2), what common point do all logarithmic graphs $y = \log_a x$ pass through regardless of base $a > 0, a \neq 1$?

**Hint:** Evaluate $\log_a(1)$.

**Solution:**
**Answer:** All logarithmic graphs pass through the point $(1, 0)$ because $\log_a 1 = 0$ for any valid base $a$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [logarithmic-equations, base-one]
- **Source:** lesson notes

**Front:** Why must a base $b(x) = 1$ never be accepted as a valid solution when solving logarithmic equations?

**Hint:** Division by zero in base-change formulas.

**Solution:**
**Answer:** Logarithms with base $1$ are undefined because $1^x = 1$ can never equal a number $N \neq 1$ (and for $N=1$, infinitely many solutions exist, making the function non-invertible).

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [logarithmic-equations, jee-advanced]
- **Source:** Example 8

**Front:** Summarize the core steps to solve $\log_{x+1}(x^2 + x - 6)^2 = 4$.

**Hint:** Exponential conversion $\rightarrow$ difference of squares factorisation $\rightarrow$ domain filtering.

**Solution:**
**Answer:** (1) Convert to $(x^2+x-6)^2 = (x+1)^4$. (2) Rearrange as difference of squares: $\left[(x^2+x-6)-(x^2+2x+1)\right]\left[(x^2+x-6)+(x^2+2x+1)\right] = 0$. (3) Factor to $-(x+7)(x-1)(2x+5) = 0$. (4) Reject $x = -7, -5/2$ due to negative base $x+1$, keeping $x = 1$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, reciprocal-bases]
- **Source:** lesson notes

**Front:** State the identity relating logarithms with reciprocal bases: $\log_{1/a} m$. How is it derived?

**Hint:** Express $1/a$ as $a^{-1}$.

**Solution:**
**Answer:** $\log_{1/a} m = -\log_a m$. Derived via $\log_{a^{-1}} m = \frac{1}{-1}\log_a m = -\log_a m$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, inequalities-vs-equations]
- **Source:** lesson notes

**Front:** When solving logarithmic **inequalities** like $\log_a f(x) > \log_a g(x)$, how does the inequality sign behave depending on whether $a > 1$ or $0 < a < 1$?

**Hint:** Monotonicity of exponential and logarithmic functions.

**Solution:**
**Answer:** (1) If $a > 1$, the function is strictly increasing, so $f(x) > g(x) > 0$. (2) If $0 < a < 1$, the function is strictly decreasing, so the inequality sign reverses: $0 < f(x) < g(x)$.

---

## Card 18
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, sum-of-logs]
- **Source:** lesson notes

**Front:** Derive the condition under which $\log_a x + \log_a y = 0$ implies $y = 1/x$, assuming $x, y > 0$.

**Hint:** Combine using the product rule.

**Solution:**
**Answer:** $\log_a(xy) = 0 \implies xy = a^0 = 1 \implies y = \frac{1}{x}$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [logarithmic-equations, canceling-terms]
- **Source:** Common Mistakes Table

**Front:** When solving $t(t^2 + 2t - 8) = 0$, why is dividing both sides by $t$ a critical error?

**Hint:** What root gets lost when dividing by a variable expression that can equal zero?

**Solution:**
**Answer:** Dividing by $t$ assumes $t \neq 0$, which loses the root $t = 0$ (corresponding to $\log_3 x = 0 \implies x = 1$). Always factor out common terms instead of canceling.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [logarithmic-equations, practice-mcq]
- **Source:** Adapted from quiz question lgeq-6

**Front:** How many real solutions does the equation $\log_{x+1}(x^2 + x - 6)^2 = 4$ possess?

**Hint:** Check domain constraints for base $x+1 > 0, x+1 \neq 1$ after solving the algebraic expansion.

**Solution:**
**Answer:** **Answer:** Exactly 1 real solution ($x = 1$). Expanding yields candidate roots $x = -7, -5/2, 1$. Both $x = -7$ and $x = -5/2$ make the base $x+1$ negative and are rejected, leaving only $x = 1$.
