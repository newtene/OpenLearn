---
deckId: "jee-mathematics-quadratic-equation-theory-of-equations-and-newtons-formula-deck-01"
lessonId: "jee-mathematics-quadratic-equation-theory-of-equations-and-newtons-formula"
title: "Theory of Equations and Newton's Formula Deck 1"
subject: "Mathematics"
chapter: "Quadratic Equation"
description: "Master higher-degree Vieta's relations, factor theorem, polynomial identities, complex and irrational conjugate roots, root sign changes, and Newton's power-sum recurrence formulas."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [theory-of-equations, vietas-formulas, polynomials]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
What is the general statement of Vieta's formulas relating the coefficients of an $n$-th degree polynomial equation $a_0 x^n + a_1 x^{n-1} + a_2 x^{n-2} + \dots + a_n = 0$ ($a_0 \neq 0$) to its roots $\alpha_1, \alpha_2, \dots, \alpha_n$?

**Hint:**
Think about how expanding the factored form $(x - \alpha_1)(x - \alpha_2)\cdots(x - \alpha_n)$ generates alternating signs and elementary symmetric sums of the roots.

**Solution:**
**Answer:** For any $k = 1, 2, \dots, n$, the sum of the products of roots taken $k$ at a time is given by:
$$\sum \alpha_1 \alpha_2 \cdots \alpha_k = (-1)^k \frac{a_k}{a_0}$$
Specifically, $\sum \alpha_1 = -\frac{a_1}{a_0}$, $\sum \alpha_1\alpha_2 = +\frac{a_2}{a_0}$, and $\alpha_1\alpha_2\cdots\alpha_n = (-1)^n \frac{a_n}{a_0}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cubic-equation, vietas-formulas, symmetric-sums]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
State Vieta's relations explicitly for the roots $\alpha, \beta, \gamma$ of a general cubic equation $ax^3 + bx^2 + cx + d = 0$ where $a \neq 0$.

**Hint:**
Apply the general formula with $n = 3$, noting the alternating signs $-, +, -$.

**Solution:**
**Answer:** For $ax^3 + bx^2 + cx + d = 0$:
1. Sum of roots: $\alpha + \beta + \gamma = -\frac{b}{a}$
2. Sum of pairwise products: $\alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a}$
3. Product of roots: $\alpha\beta\gamma = -\frac{d}{a}$

---

## Card 3
- **Type:** application
- **Difficulty:** easy
- **Tags:** [cubic-equation, numerical-evaluation, vietas-formulas]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
If $\alpha, \beta, \gamma$ are the roots of $2x^3 + 3x^2 + 5x + 6 = 0$, evaluate the elementary symmetric sums: $\sum \alpha$, $\sum \alpha\beta$, and $\alpha\beta\gamma$.

**Hint:**
Identify $a_0 = 2, a_1 = 3, a_2 = 5, a_3 = 6$ and apply Vieta's formulas with signs $-, +, -$.

**Solution:**
**Answer:** 
1. $\alpha + \beta + \gamma = -\frac{3}{2}$
2. $\alpha\beta + \beta\gamma + \gamma\alpha = \frac{5}{2}$
3. $\alpha\beta\gamma = -\frac{6}{2} = -3$

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [polynomials, factor-theorem, division-algorithm]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
Explain the step-by-step reasoning behind the Factor Theorem: why is $\alpha$ being a root of $f(x) = 0$ equivalent to $(x - \alpha)$ being a factor of $f(x)$?

**Hint:**
Use the polynomial division algorithm to divide $f(x)$ by $(x - \alpha)$ and inspect the remainder when $x = \alpha$.

**Solution:**
**Answer:** 
1. By the division algorithm, dividing $f(x)$ by $(x - \alpha)$ yields $f(x) = (x - \alpha)Q(x) + R$, where the remainder $R$ is a constant.
2. Substituting $x = \alpha$ gives $f(\alpha) = 0 \cdot Q(\alpha) + R = R$.
3. Thus, $f(\alpha) = 0 \iff R = 0 \iff (x - \alpha)$ divides $f(x)$ exactly.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [polynomial-identity, fundamental-theorem-of-algebra]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
What is the fundamental theorem regarding the exact number of roots of an $n$-th degree polynomial equation, and what happens when an equation of degree $n$ is satisfied by more than $n$ distinct values?

**Hint:**
Distinguish between a standard polynomial equation and an algebraic identity where all coefficients vanish.

**Solution:**
**Answer:** 
1. An $n$-th degree polynomial equation ($n \ge 1$) has **exactly $n$ roots** (counted with multiplicity over $\mathbb{C}$).
2. If it is satisfied by **more than $n$ distinct roots**, it becomes an **identity**, meaning all its coefficients must simultaneously equal zero ($a_0 = a_1 = \dots = a_n = 0$).

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [polynomial-identity, parameters]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
Find the value of $\lambda$ if the quadratic equation $(\lambda^2 - 5\lambda + 6)x^2 + (\lambda^2 - 3\lambda + 2)x + (\lambda^2 - 4) = 0$ has more than two roots.

**Hint:**
Set all three coefficients to zero simultaneously and find the common solution for $\lambda$.

**Solution:**
**Answer:** 
1. $\lambda^2 - 5\lambda + 6 = 0 \implies \lambda = 2, 3$
2. $\lambda^2 - 3\lambda + 2 = 0 \implies \lambda = 1, 2$
3. $\lambda^2 - 4 = 0 \implies \lambda = 2, -2$
4. The unique common value satisfying all three coefficient equations is $\lambda = 2$.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [complex-conjugates, real-coefficients, polynomials]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
State the Complex Conjugate Root Theorem for polynomial equations and explain why it requires all coefficients to be real.

**Hint:**
Consider taking the complex conjugate of both sides of $f(z) = 0$ using properties $\overline{z^k} = (\overline{z})^k$ and $\overline{a_k} = a_k$.

**Solution:**
**Answer:** 
1. **Theorem:** If a polynomial equation with **all real coefficients** has a complex root $\alpha + i\beta$ ($\beta \neq 0$), then its complex conjugate $\alpha - i\beta$ is also a root.
2. **Reason:** Since coefficients are real, $\overline{a_k} = a_k$. Conjugating $f(z) = 0$ gives $f(\overline{z}) = 0$, proving $\overline{z}$ is always a root when coefficients are real.

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [rational-conjugates, surd-roots, coefficient-conditions]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
If $\sqrt{2} - 1$ is a root of a quadratic equation with leading coefficient $1$, under what exact condition is $\sqrt{2} + 1$ guaranteed to be the other root, and what is the resulting equation?

**Hint:**
Check the required condition on the polynomial coefficients and construct the quadratic using $(x - r_1)(x - r_2) = 0$.

**Solution:**
**Answer:** 
1. **Condition:** All coefficients of the equation must be **rational**.
2. **Equation:** Roots are $-1 + \sqrt{2}$ and $-1 - \sqrt{2}$. Expanding $(x - (-1 + \sqrt{2}))(x - (-1 - \sqrt{2})) = (x+1)^2 - 2 = 0$ gives $x^2 + 2x - 1 = 0$.

---

## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [intermediate-value-theorem, opposite-sign-roots, real-roots]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
State the Opposite-Sign Root Existence Theorem (based on continuity) for a polynomial $f(x) = 0$ on an interval $[a, b]$.

**Hint:**
Think about the graphical meaning of a continuous polynomial curve passing from below the $x$-axis to above the $x$-axis.

**Solution:**
**Answer:** 
If $f(a)$ and $f(b)$ have opposite signs ($f(a) \cdot f(b) < 0$) for real numbers $a < b$, then $f(x) = 0$ must have an **odd number of real roots** (at least one real root) in the open interval $(a, b)$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [root-existence, sign-changes, bounds]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
Compare the conclusions guaranteed by $f(a) \cdot f(b) < 0$ versus $f(a) \cdot f(b) > 0$ for a polynomial equation $f(x) = 0$ on the interval $(a, b)$.

**Hint:**
Consider whether an even versus odd number of $x$-axis crossings can occur when endpoints have the same versus opposite signs.

**Solution:**
**Answer:** 
1. **When $f(a) \cdot f(b) < 0$:** Guarantees an **odd number** of real roots ($1, 3, 5, \dots$) in $(a, b)$.
2. **When $f(a) \cdot f(b) > 0$:** Guarantees an **even number** of real roots ($0, 2, 4, \dots$) in $(a, b)$, which may mean zero real roots.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [newtons-formula, power-sums, recurrence-relation]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
State Newton's Formula recurrence relation for power sums $S_n = p\alpha^n + q\beta^n$ where $\alpha$ and $\beta$ are roots of the quadratic equation $ax^2 + bx + c = 0$.

**Hint:**
Multiply $a\alpha^2 + b\alpha + c = 0$ by $p\alpha^n$ and $a\beta^2 + b\beta + c = 0$ by $q\beta^n$, then add them.

**Solution:**
**Answer:** 
The recurrence relation is:
$$aS_{n+2} + bS_{n+1} + cS_n = 0$$
or equivalently $S_{n+2} = -\frac{b}{a}S_{n+1} - \frac{c}{a}S_n$.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [newtons-formula, cubic-equation, power-sums]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
Outline the derivation of Newton's Formula for a cubic equation $ax^3 + bx^2 + cx + d = 0$ with power sums $S_n = p\alpha^n + q\beta^n + t\gamma^n$.

**Hint:**
Write down the root satisfaction equations for $\alpha, \beta, \gamma$, multiply by $p\alpha^n, q\beta^n, t\gamma^n$ respectively, and sum them.

**Solution:**
**Answer:** 
1. Since $\alpha, \beta, \gamma$ are roots, $a\alpha^3 + b\alpha^2 + c\alpha + d = 0$ (and similarly for $\beta$ and $\gamma$).
2. Multiplying by $p\alpha^n$, $q\beta^n$, and $t\gamma^n$ gives three equations.
3. Adding them term by term groups the power sums, yielding $aS_{n+3} + bS_{n+2} + cS_{n+1} + dS_n = 0$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [newtons-formula, high-power-ratio, jee-main]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
If $a$ and $b$ are the roots of $x^2 - 7x - 1 = 0$, evaluate $\frac{a^{21} + b^{21} + a^{17} + b^{17}}{a^{19} + b^{19}}$ using Newton's Formula.

**Hint:**
Define $S_n = a^n + b^n$, write Newton's recurrence $S_{n+2} - 7S_{n+1} - S_n = 0$, and express $S_{21}$ and $S_{17}$ in terms of $S_{19}$ and $S_{18}$.

**Solution:**
**Answer:** 
1. Recurrence: $S_{n+2} - 7S_{n+1} - S_n = 0 \implies S_{21} - 7S_{20} = S_{19}$ and $S_{18} = S_{20} - 7S_{19}$.
2. Substituting $S_{17} = S_{19} - 7S_{18}$ and simplifying the numerator yields $50S_{19} + (S_{21} - 7S_{20}) = 51S_{19}$.
3. Dividing by $S_{19}$ gives **$51$**.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cubic-symmetric-expressions, power-sums, vietas-formulas]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
Express the sum of cubes of the roots $\sum \alpha^3 = \alpha^3 + \beta^3 + \gamma^3$ in terms of the elementary symmetric sums $p, q, r$ of the cubic equation $x^3 - px^2 + qx - r = 0$.

**Hint:**
Use the identity $\alpha^3 + \beta^3 + \gamma^3 - 3\alpha\beta\gamma = (\alpha+\beta+\gamma)(\alpha^2+\beta^2+\gamma^2 - \alpha\beta-\beta\gamma-\gamma\alpha)$ along with $\sum \alpha^2 = p^2 - 2q$.

**Solution:**
**Answer:** 
$$\alpha^3 + \beta^3 + \gamma^3 = 3r + p(p^2 - 3q) = p^3 - 3pq + 3r$$

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cubic-symmetric-expressions, numerical-evaluation]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
If $\alpha, \beta, \gamma$ are the roots of $x^3 - 2x^2 + 3x - 4 = 0$, find the value of $\alpha^3 + \beta^3 + \gamma^3$.

**Hint:**
Identify $p = 2, q = 3, r = 4$ from $x^3 - px^2 + qx - r = 0$ and apply the identity $\sum \alpha^3 = p^3 - 3pq + 3r$.

**Solution:**
**Answer:** 
Using $p = 2, q = 3, r = 4$:
$$\alpha^3 + \beta^3 + \gamma^3 = 2^3 - 3(2)(3) + 3(4) = 8 - 18 + 12 = 2$$

---

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [cubic-symmetric-expressions, mixed-power-sums]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
Express the mixed symmetric sum $\sum \alpha^2(\beta + \gamma) = \alpha^2(\beta + \gamma) + \beta^2(\alpha + \gamma) + \gamma^2(\alpha + \beta)$ in terms of $p, q, r$ for the cubic $x^3 - px^2 + qx - r = 0$.

**Hint:**
Replace $(\beta + \gamma)$ with $(p - \alpha)$, expand into pure power sums $p \sum \alpha^2 - \sum \alpha^3$, and substitute $p^2 - 2q$ and $p^3 - 3pq + 3r$.

**Solution:**
**Answer:** 
$$\sum \alpha^2(\beta + \gamma) = p(p^2 - 2q) - (p^3 - 3pq + 3r) = pq - 3r$$

---

## Card 17
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [transformed-equations, roots-sum-product]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
If $\alpha, \beta, \gamma$ are the roots of $x^3 + qx + r = 0$, what is the transformed cubic equation whose roots are $\alpha + \beta, \beta + \gamma, \gamma + \alpha$?

**Hint:**
Use $\alpha + \beta + \gamma = 0$ to simplify the new roots as $-\gamma, -\alpha, -\beta$, then compute $S_1', S_2', S_3'$.

**Solution:**
**Answer:** 
1. New roots are $-\gamma, -\alpha, -\beta$.
2. Sum $S_1' = 0$; pairwise sum $S_2' = q$; product $S_3' = (-\alpha)(-\beta)(-\gamma) = -\alpha\beta\gamma = -(-r) = r$.
3. Equation $x^3 - S_1' x^2 + S_2' x - S_3' = 0 \implies x^3 + qx - r = 0$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, vietas-formulas, missing-terms]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
What is the most common beginner error when applying Vieta's formulas to a polynomial with missing intermediate powers (e.g., $x^3 + qx + r = 0$), and how do you prevent it?

**Hint:**
Consider what happens to the coefficients of $x^2$ and $x$ when terms are omitted.

**Solution:**
**Answer:** 
1. **Error:** Forgetting that missing powers have coefficient $0$, leading to incorrect sign assignments or index shifts (e.g., assuming $\alpha+\beta+\gamma = q$).
2. **Prevention:** Always write out the polynomial with all explicit placeholder coefficients: $1 \cdot x^3 + 0 \cdot x^2 + q \cdot x + r = 0$, so $\sum \alpha = -0/1 = 0$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [cubic-polynomial, graph, real-roots]
- **Asset:** assets/cubic-polynomial-graph.webp
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.md

**Front:**
Referring to the cubic polynomial graph (`assets/cubic-polynomial-graph.webp`), what do the $x$-intercepts of the curve represent, and how do Vieta's formulas connect them to the polynomial coefficients?

**Hint:**
Think about the factored form of a polynomial where the curve crosses $y = 0$.

**Solution:**
**Answer:** 
1. The $x$-intercepts represent the real roots $\alpha, \beta, \gamma$ where $f(x) = 0$.
2. Vieta's formulas link their sum ($\alpha+\beta+\gamma = -b/a$), pairwise product sum ($c/a$), and product ($-d/a$) directly to the coefficients of $ax^3+bx^2+cx+d=0$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-quiz, newtons-formula, quadratic-roots]
- **Source:** public/openlearn/content/jee/mathematics/quadratic-equation/theory-of-equations-and-newtons-formula.quiz.json

**Front:**
Let $\alpha$ and $\beta$ be the roots of $x^2 - 3x + 1 = 0$, and let $S_n = \alpha^n + \beta^n$. What is the exact value of the ratio $\frac{S_{12} + S_8}{S_{10}}$?

**Hint:**
Apply Newton's recurrence $S_{n+2} - 3S_{n+1} + S_n = 0$ to express $S_{12}$ and $S_8$ in terms of $S_{11}, S_{10}, S_9$, and use $S_{11} + S_9 = 3S_{10}$.

**Solution:**
**Answer:** 
1. Newton's recurrence: $S_{n+2} - 3S_{n+1} + S_n = 0 \implies S_{12} = 3S_{11} - S_{10}$ and $S_8 = 3S_9 - S_{10}$.
2. Sum: $S_{12} + S_8 = 3(S_{11} + S_9) - 2S_{10}$.
3. From $n = 9$, $S_{11} + S_9 = 3S_{10}$. Substituting gives $3(3S_{10}) - 2S_{10} = 7S_{10}$.
4. Ratio $\frac{7S_{10}}{S_{10}} =$ **$7$**.
