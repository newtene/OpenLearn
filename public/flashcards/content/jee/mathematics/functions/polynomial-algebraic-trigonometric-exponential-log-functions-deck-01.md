---
deckId: "jee-mathematics-functions-polynomial-algebraic-trigonometric-exponential-log-functions-deck-01"
lessonId: "jee-mathematics-functions-polynomial-algebraic-trigonometric-exponential-log-functions"
title: "Polynomial and Algebraic Functions"
subject: "Mathematics"
chapter: "Functions"
description: "Covers polynomial definitions, degrees, ranges of odd and even polynomials, algebraic function roots, and rational function domains."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [polynomial, degree, terminology]
- **Source:** lesson notes

**Front:** What is the formal definition of a polynomial function of degree $n$, and what are the restrictions on its coefficients and exponents?

**Hint:** Think about the powers of the variable and the leading coefficient condition.

**Solution:**
**Answer:** A polynomial function is of the form $f(x) = a_0 x^n + a_1 x^{n-1} + \dots + a_n$, where $n$ is a non-negative integer, $a_0, a_1, \dots, a_n \in \mathbb{R}$, and the leading coefficient $a_0 \neq 0$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [polynomial, range, odd-degree]
- **Source:** lesson notes

**Front:** What is the range of any polynomial function of odd degree $n \ge 1$ with real coefficients?

**Hint:** Consider the end behavior of $x^n$ as $x \to \infty$ and $x \to -\infty$ when $n$ is odd.

**Solution:**
**Answer:** The range of every odd-degree polynomial function is the set of all real numbers, $\mathbb{R}$, because its leading term drives the output to opposite infinities.

---

## Card 3
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [polynomial, degree, zero-polynomial]
- **Source:** lesson notes

**Front:** What is the degree of the zero polynomial $f(x) = 0$, and why is it defined that way?

**Hint:** Remember that $0 = 0 \cdot x^k$ can be written for any exponent $k$.

**Solution:**
**Answer:** The degree of the zero polynomial $f(x) = 0$ is **not defined** because $0 \cdot x^k = 0$ holds for any non-negative integer $k$, making a unique degree impossible to assign.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [polynomial, functional-equation, relations]
- **Source:** lesson notes

**Front:** What are the four types of polynomial functions that satisfy the functional relation $f(x)f(1/x) = f(x) + f(1/x)$ for all $x \neq 0$?

**Hint:** Define $g(x) = f(x) - 1$ and analyze $g(x)g(1/x) = 1$.

**Solution:**
**Answer:** The four polynomial functions are: (1) $f(x) = 0$, (2) $f(x) = 2$, (3) $f(x) = x^n + 1$ (for positive integer $n$), and (4) $f(x) = 1 - x^n$ (for positive integer $n$).

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [polynomial, functional-equation, proof]
- **Source:** lesson notes

**Front:** Outline the step-by-step algebraic derivation to find all polynomials satisfying $f(x)f(1/x) = f(x) + f(1/x)$.

**Hint:** Add and subtract terms to factor the equation into $(f(x)-1)(f(1/x)-1) = 1$.

**Solution:**
**Answer:** 
1. Subtract $f(x) + f(1/x)$ and add $1$ to both sides: $f(x)f(1/x) - f(x) - f(1/x) + 1 = 1$.
2. Factor by grouping: $(f(x)-1)(f(1/x)-1) = 1$.
3. Let $g(x) = f(x)-1$, yielding $g(x)g(1/x)=1$.
4. Solve for constant $g(x) = \pm 1$ or polynomial degree $n$ giving $g(x) = \pm x^n$, leading to the four solutions.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [polynomial, range, quadratic]
- **Source:** lesson notes

**Front:** Find the range of the quadratic polynomial $f(x) = x^2 - 2x + 3$ restricted to the domain interval $[1]$.

**Hint:** Complete the square to locate the vertex and evaluate at the interval endpoints.

**Solution:**
**Answer:** 
1. Rewrite by completing the square: $f(x) = (x-1)^2 + 2$.
2. For $x \in [1]$, the minimum occurs at $x = 1$, giving $f(1) = 2$.
3. At endpoints $x = 0$ and $x = 2$, $f(0) = f(2) = 3$.
4. Thus, the range is $[1, 2]$.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [polynomial, remainder-theorem, division]
- **Source:** lesson notes

**Front:** If $f(x) = x^{135} + x^{125} - x^{115} + x^5 + 1$ is divided by $x^3 - x$, find the remainder polynomial $g(x)$.

**Hint:** Use the division algorithm $f(x) = (x^3-x)Q(x) + ax^2+bx+c$ and evaluate at roots $x = 0, 1, -1$.

**Solution:**
**Answer:** 
1. Let remainder be $ax^2 + bx + c$. Roots of $x^3-x = x(x-1)(x+1)$ are $0, 1, -1$.
2. $f(0) = 1 \implies c = 1$.
3. $f(1) = 3 \implies a+b+1 = 3 \implies a+b = 2$.
4. $f(-1) = -1 \implies a-b+1 = -1 \implies a-b = -2$.
5. Solving gives $a = 0, b = 2$, so $g(x) = 2x + 1$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [polynomial, range, even-degree]
- **Source:** lesson notes

**Front:** Compare the range characteristics of odd-degree polynomials versus even-degree polynomials with real coefficients.

**Hint:** Consider what happens to leading terms $a_0 x^n$ as $x \to \pm\infty$ for odd vs even $n$.

**Solution:**
**Answer:** Odd-degree polynomials always have range $\mathbb{R}$ because their ends go to opposite infinities. Even-degree polynomials never have range $\mathbb{R}$ because both ends go to the same infinity, making the function bounded above or below.

---

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [polynomial, sign-analysis, domain]
- **Source:** lesson notes

**Front:** Why is the domain of $f(x) = (x^{12} - x^9 + x^4 - x + 1)^{-1/2}$ equal to all of $\mathbb{R}$ despite alternating signs?

**Hint:** Check sign across regions $x \le 0$, $0 < x < 1$, and $x \ge 1$ by suitable grouping.

**Solution:**
**Answer:** 
1. For $x \le 0$, all terms are non-negative with constant $+1 > 0$.
2. For $x \ge 1$, group as $(x^{12}-x^9) + (x^4-x) + 1 \ge 0 + 0 + 1 > 0$.
3. For $0 < x < 1$, group as $x^{12} + (x^4-x^9) + (1-x) > 0$.
4. Thus the radicand is strictly positive for all $x \in \mathbb{R}$.

---

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [algebraic-functions, definition, polynomials]
- **Source:** lesson notes

**Front:** What is the precise definition of an algebraic function of $x$?

**Hint:** Think about polynomial equations in $y$ whose coefficients are polynomials in $x$.

**Solution:**
**Answer:** An algebraic function $y$ of $x$ is one that satisfies an algebraic equation $P_0(x)y^n + P_1(x)y^{n-1} + \dots + P_n(x) = 0$ with polynomial coefficients, or equivalently, one constructed via a finite number of algebraic operations and radicals.

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [algebraic-functions, reciprocal, graph]
- **Source:** asset:assets/reciprocal-involution.webp
- **Source:** lesson notes

**Front:** Describe the key graphical features and asymptotes of the reciprocal algebraic function $y = \frac{1}{x}$.

**Asset:** assets/reciprocal-involution.webp

**Hint:** Look at what happens near $x = 0$ and as $x$ grows very large in magnitude.

**Solution:**
**Answer:** The graph of $y = 1/x$ is a rectangular hyperbola with branches in Quadrants I and III. It has vertical asymptote $x = 0$ and horizontal asymptote $y = 0$, and is symmetric about the origin.

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [algebraic-functions, domain, range]
- **Source:** lesson notes

**Front:** What are the domain and range of the inverse square algebraic function $f(x) = \frac{1}{x^2}$?

**Hint:** Consider what values $x$ can take and whether $x^2$ can be zero or negative.

**Solution:**
**Answer:** Domain is $\mathbb{R} - \{0\}$, and Range is $(0, \infty)$ (strictly positive real numbers), since $x^2 > 0$ for all $x \neq 0$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [algebraic-functions, domain, radicals]
- **Source:** lesson notes

**Front:** Find the domain of the radical algebraic function $f(x) = \sqrt{5 - 2x}$.

**Hint:** Set the expression inside the square root greater than or equal to zero.

**Solution:**
**Answer:** 
1. Require radicand $5 - 2x \ge 0$.
2. Solve $2x \le 5 \implies x \le \frac{5}{2}$.
3. Domain is $\left(-\infty, \frac{5}{2}\right]$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [algebraic-functions, domain, absolute-value]
- **Source:** lesson notes

**Front:** Why is the domain of $f(x) = \frac{1}{\sqrt{x - |x|}}$ the empty set $\phi$?

**Hint:** Test conditions $|x| < x$ for $x \ge 0$ and $x < 0$.

**Solution:**
**Answer:** 
1. Denominator requires $x - |x| > 0 \implies |x| < x$.
2. For $x \ge 0$, $|x| = x \implies x < x$ (false).
3. For $x < 0$, $|x| = -x > 0 > x \implies |x| < x$ (false).
4. No real number satisfies this inequality, so domain is empty ($\phi$).

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rational-functions, definition]
- **Source:** lesson notes

**Front:** What is a rational function, and how is its natural domain determined?

**Hint:** Think of the ratio of two polynomials and where the denominator vanishes.

**Solution:**
**Answer:** A rational function is a ratio of two polynomials $f(x) = \frac{g(x)}{h(x)}$ where $h(x) \neq 0$. Its domain is all real numbers except the roots of the denominator $h(x) = 0$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rational-functions, identical-functions]
- **Source:** lesson notes

**Front:** Determine whether $f(x) = \frac{1}{x}$ and $g(x) = \frac{x}{x^2}$ are identical functions. Why or why not?

**Hint:** Check the exact domain of each function before simplification.

**Solution:**
**Answer:** Yes, they are identical. Both have domain $\mathbb{R} - \{0\}$, and for all $x \in \mathbb{R} - \{0\}$, $\frac{x}{x^2} = \frac{1}{x}$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rational-functions, range, quadratic]
- **Source:** lesson notes

**Front:** Outline the method to find the range of the rational function $f(x) = \frac{x^2 + x + 1}{x^2 + x - 1}$.

**Hint:** Set $y = f(x)$, cross-multiply into a quadratic in $x$, and apply discriminant $D \ge 0$ for real $x$.

**Solution:**
**Answer:** 
1. Write $(y-1)x^2 + (y-1)x - (y+1) = 0$.
2. Note $y \neq 1$ (which gives $-2 = 0$).
3. For real $x$, discriminant $D = (y-1)^2 + 4(y-1)(y+1) \ge 0 \implies (y-1)(5y+3) \ge 0$.
4. Range is $\left(-\infty, -\frac{3}{5}\right] \cup (1, \infty)$.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [rational-functions, removable-discontinuity, range]
- **Source:** lesson notes

**Front:** Find the range of $f(x) = \frac{x^3 + 2x^2 + 3x + 2}{x^3 + 2x^2 + 2x + 1}$ for $x \in \mathbb{R} - \{0\}$.

**Hint:** Factor $(x+1)$ from numerator and denominator, simplify, and check excluded domain values.

**Solution:**
**Answer:** 
1. Factor numerator and denominator: $\frac{(x+1)(x^2+x+2)}{(x+1)(x^2+x+1)} = \frac{x^2+x+2}{x^2+x+1}$ for $x \neq -1, 0$.
2. Cross-multiply and apply $D \ge 0$ to get $1 < y \le \frac{7}{3}$.
3. Check $y = 2 \implies x^2+x = 0 \implies x = 0$ or $-1$ (both excluded).
4. Range is $\left(1, \frac{7}{3}\right] - \{2\}$.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [algebraic-functions, identical-functions, domain-trap]
- **Source:** lesson notes

**Front:** Are $f(x) = x$ and $g(x) = \frac{x^2}{x}$ identical functions? Explain.

**Hint:** Check if $g(0)$ is defined.

**Solution:**
**Answer:** No, they are not identical. The domain of $f(x)$ is $\mathbb{R}$, whereas the domain of $g(x)$ is $\mathbb{R} - \{0\}$ because $g(0)$ is undefined (division by zero).

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [polynomial, range, odd-degree, quiz-derivative]
- **Source:** lesson notes

**Front:** [Quiz Check] Which of the following statements about polynomial functions is correct according to fundamental properties?
A) The zero polynomial has degree 0.
B) The range of an even-degree polynomial can always be $\mathbb{R}$.
C) The range of an odd-degree polynomial with real coefficients is always $\mathbb{R}$.
D) Polynomial functions are transcendental functions.

**Hint:** Recall polynomial classification rules and odd/even degree behavior.

**Solution:**
**Answer:** C. Every odd-degree polynomial has range $\mathbb{R}$. (A is false because zero polynomial degree is undefined; B is false because even-degree polynomials never map to $\mathbb{R}$; D is false because polynomials are algebraic, not transcendental).
