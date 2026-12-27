---
deckId: "jee-mathematics-determinants-calculus-and-jee-advanced-determinant-problems-deck-01"
lessonId: "jee-mathematics-determinants-calculus-and-jee-advanced-determinant-problems"
title: "Calculus and JEE Advanced Determinant Problems - Deck 1"
subject: "Mathematics"
chapter: "Determinants"
description: "Core definitions, expansion theorems, differentiation of functional determinants, and polynomial coefficient extraction."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, calculus, functional-determinants]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** What is the fundamental strategy when evaluating or differentiating a $3 \times 3$ determinant whose entries are functions of $x$?
- **Hint:** Think about avoiding the expansion of a massive polynomial before taking derivatives.
- **Solution:** 
**Answer:**
1. Avoid expanding the determinant directly into a high-degree polynomial.
2. Apply smart row and column operations ($R_i \to R_i + kR_j$, $C_i \to C_i + kC_j$) to eliminate variable terms from two rows or columns.
3. Reduce the determinant to a simpler form (or a single row/column with $x$) before differentiating or integrating.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [determinants, polynomials, constant-term]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** If a variable determinant $\Delta(x)$ expands into a polynomial $a_n x^n + \dots + a_1 x + a_0$, how do you extract the constant term $a_0$?
- **Hint:** Consider what happens to variable $x$ terms when you set $x = 0$.
- **Solution:** 
**Answer:**
1. Identify $a_0$ as $\Delta(0)$.
2. Substitute $x = 0$ directly into every entry of the determinant matrix.
3. Evaluate the resulting numerical $3 \times 3$ determinant to find $a_0$.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [determinants, series-expansion, calculus]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** How do you find the coefficient of $x$ in a determinant containing transcendental functions like $\sin x$, $\cos x$, or $\log(1+x)$?
- **Hint:** Use Maclaurin series approximations for terms near $x = 0$.
- **Solution:** 
**Answer:**
1. Replace transcendental functions with their Maclaurin series expansions around $x = 0$ (e.g., $\sin x \approx x$, $\cos x \approx 1 - \frac{x^2}{2}$, $\log(1+x) \approx x$).
2. Substitute these approximations into the determinant matrix.
3. Expand and collect terms of degree exactly $1$ in $x$ to read off the coefficient.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [quadratics, discriminant, roots]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** What is the condition on the discriminant $D = b^2 - 4ac$ for a quadratic equation $ax^2 + bx + c = 0$ ($a \neq 0$) with real coefficients to have non-real (imaginary) roots?
- **Hint:** Look at the sign of the discriminant in the quadratic formula $\frac{-b \pm \sqrt{D}}{2a}$.
- **Solution:** 
**Answer:**
1. The quadratic equation has non-real (imaginary) roots if and only if $D < 0$.
2. In this case, $\sqrt{D}$ is imaginary, yielding a complex conjugate pair of roots.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [quadratics, minimum-value, range]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** For an upward-opening quadratic function $f(x) = ax^2 + bx + c$ ($a > 0$), what are the coordinates of the vertex (turning point) and the global minimum value?
- **Hint:** Use vertex coordinates $x = -\frac{b}{2a}$ and evaluate $f\left(-\frac{b}{2a}\right)$.
- **Solution:** 
**Answer:**
1. The $x$-coordinate of the vertex is $x = -\frac{b}{2a}$.
2. The global minimum value is given by $f_{\min} = -\frac{D}{4a}$, where $D = b^2 - 4ac$.
3. The range of $f(x)$ is $\left[-\frac{D}{4a}, \infty\right)$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometry, maximum-value]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** What is the maximum possible value of the expression $(a\cos\theta + b\sin\theta)^2$ for real $\theta$?
- **Hint:** Recall the range of the linear harmonic combination $a\cos\theta + b\sin\theta$.
- **Solution:** 
**Answer:**
1. The linear combination $a\cos\theta + b\sin\theta$ oscillates between $-\sqrt{a^2 + b^2}$ and $\sqrt{a^2 + b^2}$.
2. Squaring this range bounds yields a maximum value of $(\sqrt{a^2 + b^2})^2 = a^2 + b^2$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [arithmetic-progression, properties]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** What algebraic relation holds among three numbers $a, b, c$ if they form an Arithmetic Progression (A.P.), and what row operation annihilates them in a determinant?
- **Hint:** Consider the common difference $d = b - a = c - b$.
- **Solution:** 
**Answer:**
1. The A.P. condition is $a + c = 2b$ (or $a + c - 2b = 0$).
2. The row operation $R_1 \to R_1 + R_3 - 2R_2$ (or corresponding column operation) annihilates entries linear in $a, b, c$.

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [am-gm, inequalities, bounds]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** State the Arithmetic Mean - Geometric Mean (AM-GM) inequality for three positive real numbers $A, B, C > 0$.
- **Hint:** Compare the sum divided by $3$ with the cube root of the product.
- **Solution:** 
**Answer:**
1. For $A, B, C > 0$, $\frac{A + B + C}{3} \ge \sqrt[3]{ABC}$.
2. Equality holds if and only if $A = B = C$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [functional-determinants, integration]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** If a functional determinant simplifies to $f'(x) = 2ax + b$, outline the steps to find $f(x)$ and determine unknown constants given $f(0)$ and $f(1)$.
- **Hint:** Integrate $f'(x)$ with respect to $x$ and use the boundary conditions.
- **Solution:** 
**Answer:**
1. Integrate $f'(x) = 2ax + b$ to get $f(x) = ax^2 + bx + c$.
2. Substitute $x = 0$ to find constant $c = f(0)$.
3. Substitute $x = 1$ and use $f(1)$ to establish a linear relation between $a$ and $b$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [determinant-equations, substitution, roots]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** When faced with a determinant equation containing repeated terms like $x^2 - 13$, what substitution technique simplifies degree-6 equations into cubics?
- **Hint:** Let $t$ represent the repeated binomial expression.
- **Solution:** 
**Answer:**
1. Let $t = x^2 - 13$ to convert a degree-6 polynomial in $x$ into a cubic equation in $t$.
2. Expand and solve the cubic equation for $t$ values.
3. Back-substitute each valid $t$ value into $x^2 - 13 = t$ to solve for all roots of $x$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [determinants, row-operations, simplification]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** Evaluate $\Delta = \begin{vmatrix} x+2 & x+3 & x+5 \\ x+4 & x+6 & x+9 \\ x+8 & x+11 & x+15 \end{vmatrix}$ using row operations.
- **Hint:** Subtract consecutive rows to eliminate the variable $x$.
- **Solution:** 
**Answer:**
1. Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_2$ to eliminate $x$ from the bottom two rows.
2. Apply $R_1 \to R_1 - R_2$ and $R_3 \to R_3 - R_2$ to factor out constants.
3. Expand the simplified $3 \times 3$ determinant to obtain $-2$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [complex-numbers, row-operations, factorization]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** How do you simplify a complex-entry determinant like $\Delta = \begin{vmatrix} \sqrt{6} & 2i & 3 + \sqrt{6} \\ \sqrt{12} & \sqrt{3} + \sqrt{8}i & 3\sqrt{2} + \sqrt{6}i \\ \sqrt{18} & \sqrt{2} + \sqrt{12}i & \sqrt{27} + 2i \end{vmatrix}$?
- **Hint:** Factor out common surds from the first column and use row elimination.
- **Solution:** 
**Answer:**
1. Factor $\sqrt{6}$ out of $C_1$ so the first column entries become $1, \sqrt{2}, \sqrt{3}$.
2. Apply row operations $R_2 \to R_2 - \sqrt{2}R_1$ and $R_3 \to R_3 - \sqrt{3}R_1$ to create zeros in $C_1$.
3. Apply column operations to clear imaginary cross-terms and evaluate the resulting $2 \times 2$ determinant.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometry, determinant-reduction]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** Show how the trigonometric determinant $f(\theta) = \begin{vmatrix} \cos^2\theta & \cos\theta\sin\theta & -\sin\theta \\ \cos\theta\sin\theta & \sin^2\theta & \cos\theta \\ \sin\theta & -\cos\theta & 0 \end{vmatrix}$ simplifies to a constant.
- **Hint:** Multiply $R_3$ by $\sin\theta$ and $\cos\theta$ and add to $R_1$ and $R_2$.
- **Solution:** 
**Answer:**
1. Apply $R_1 \to R_1 + (\sin\theta)R_3$ and $R_2 \to R_2 - (\cos\theta)R_3$.
2. The diagonal entries become $\cos^2\theta + \sin^2\theta = 1$, and off-diagonal elements vanish or simplify.
3. Expanding the determinant yields $1$, which is independent of $\theta$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [am-gm, inequalities, advanced-algebra]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** When a vanishing determinant $\begin{vmatrix} x & n & r \\ m & y & r \\ m & n & z \end{vmatrix} = 0$ reduces to $\frac{x}{x-m} + \frac{y}{y-n} + \frac{z}{z-r} = 2$, what upper bound does AM-GM give for $\frac{xyz}{(x-m)(y-n)(z-r)}$?
- **Hint:** Apply AM-GM to the three positive fractions $\frac{x}{x-m}$, $\frac{y}{y-n}$, and $\frac{z}{z-r}$.
- **Solution:** 
**Answer:**
1. By AM-GM, $\frac{1}{3}\left(\frac{x}{x-m} + \frac{y}{y-n} + \frac{z}{z-r}\right) \ge \left(\frac{xyz}{(x-m)(y-n)(z-r)}\right)^{1/3}$.
2. Substituting the sum value $2$, we get $\frac{2}{3} \ge \left(\frac{xyz}{(x-m)(y-n)(z-r)}\right)^{1/3}$.
3. Cubing both sides yields an upper bound of $\frac{8}{27}$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [determinant-expansion, method-comparison]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** Compare direct expansion versus row/column operation simplification before evaluating a variable $3 \times 3$ determinant in JEE exams.
- **Hint:** Think about calculation time and algebraic error probability.
- **Solution:** 
**Answer:**
1. **Direct expansion:** Results in a massive polynomial with dozens of terms and high risk of sign errors.
2. **Row/column operations first:** Creates zeros and factors out common expressions, reducing the determinant to a linear or quadratic form that is trivial to expand or differentiate.

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [arithmetic-progression, general-determinants]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** Compare evaluating a determinant with arbitrary variable entries versus one where entries form an Arithmetic Progression in rows or columns.
- **Hint:** What special row operation immediately yields zero or a common difference?
- **Solution:** 
**Answer:**
1. **Arbitrary entries:** Requires standard cofactor expansion or general row reductions.
2. **A.P. entries:** The row/column operation $R_1 \to R_1 + R_3 - 2R_2$ annihilates terms using $a + c = 2b$, immediately collapsing the determinant into a constant multiple of the common difference $d$.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, calculus, series-expansion]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** What is the common trap when extracting the coefficient of $x$ in a determinant using Maclaurin series expansions?
- **Hint:** Consider whether higher-order terms like $x^2$ or $x^3$ can contribute to the linear coefficient after expansion.
- **Solution:** 
**Answer:**
1. **Trap:** Truncating all functions to linear terms without checking cofactor degrees.
2. **Correct approach:** Ensure that higher-order terms ($x^2$, $x^3$) in one row do not multiply a constant or $1/x$ term in cofactor expansions to produce unintended linear contributions.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, inequalities, am-gm]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Front:** What is a dangerous pitfall when applying the AM-GM inequality to algebraic fractions derived from determinant identities?
- **Hint:** Check the sign requirements of AM-GM.
- **Solution:** 
**Answer:**
1. **Trap:** Applying AM-GM to terms that can be negative or zero.
2. **Correct approach:** Verify that every term inside the AM-GM sum is strictly positive (e.g., $x > m$, $y > n$, $z > r$ with $x, y, z > 0$).

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [quadratics, range, vertex]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.md
- **Asset:** content/jee/mathematics/quadratic-equation/assets/quadratic-key-values.webp
- **Front:** Referring to the quadratic parabola diagram, how do the vertex coordinates and opening direction determine the minimum value and range of $f(x) = ax^2 + bx + c$ ($a > 0$)?
- **Hint:** Identify where the vertex lies on the curve and what interval of $y$-values is covered.
- **Solution:** 
**Answer:**
1. Since $a > 0$, the parabola opens upward, and the vertex at $x = -\frac{b}{2a}$ represents the global minimum point.
2. The minimum $y$-value is $f_{\min} = -\frac{D}{4a}$, so the range extends upward from this value to $\infty$, i.e., $\left[-\frac{D}{4a}, \infty\right)$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [mock-quiz, calculus-determinants]
- **Source:** openlearn/content/jee/mathematics/determinants/calculus-and-jee-advanced-determinant-problems.quiz.json
- **Front:** If $f(0) = 2$, $f(1) = 1$, $f$ has a minimum at $x = \frac{5}{2}$, and $f'(x) = \begin{vmatrix} 2ax & 2ax-1 & 2ax+b+1 \\ b & b+1 & -1 \\ 2(ax+b) & 2ax+2b+1 & 2ax+b \end{vmatrix}$, what is the exact range of $f(x)$?
- **Hint:** Simplify $f'(x)$ to $2ax+b$, integrate to find $f(x) = ax^2+bx+c$, solve for $a, b, c$, and compute $-\frac{D}{4a}$.
- **Solution:** 
**Answer:**
1. Column and row operations reduce $f'(x)$ to $2ax + b$.
2. Integrating and applying conditions yields $f(x) = \frac{1}{4}x^2 - \frac{5}{4}x + 2$.
3. The discriminant is $D = \left(-\frac{5}{4}\right)^2 - 4\left(\frac{1}{4}\right)(2) = -\frac{7}{16}$, giving $f_{\min} = -\frac{D}{4a} = \frac{7}{16}$.
4. Range: $\left[\frac{7}{16}, \infty\right)$.
