---
deckId: "jee-mathematics-functions-classification-of-functions-injective-surjective-bijective-deck-01"
lessonId: "jee-mathematics-functions-classification-of-functions-injective-surjective-bijective"
title: "Classification of Functions Injective Surjective and Bijective Deck 01"
subject: "Mathematics"
chapter: "Functions"
description: "Core definitions, algebraic tests, horizontal line tests, monotonicity criteria, and fundamental mapping classifications for injective, surjective, and bijective functions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [functions, injective, one-one]
- **Source:** lesson-intro

**Front:** What is the precise mathematical definition of a one-one (injective) function $f: A \to B$?
**Hint:** Consider distinct inputs and their mapped image outputs in $B$.
**Solution:**
**Answer:** A function $f: A \to B$ is injective if distinct elements of $A$ map to distinct elements of $B$. Formally, for all $x_1, x_2 \in A$:
$$f(x_1) = f(x_2) \iff x_1 = x_2$$

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [functions, surjective, onto]
- **Source:** lesson-intro

**Front:** What is the fundamental condition required for a function $f: A \to B$ to be onto (surjective)?
**Hint:** Relate the output set to the target co-domain.
**Solution:**
**Answer:** A function $f: A \to B$ is surjective if every element in the co-domain $B$ has at least one pre-image in $A$. Mathematically, this requires:
$$\text{Range of } f = \text{Co-domain of } f$$

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [functions, bijective, invertible]
- **Source:** lesson-intro

**Front:** When is a function $f: A \to B$ classified as bijective, and why is this property crucial for inverse functions?
**Hint:** Think about combining injectivity and surjectivity.
**Solution:**
**Answer:** A function is bijective if it is **both injective and surjective** simultaneously. This guarantees a unique one-to-one pairing between $A$ and $B$, which is the necessary and sufficient condition for $f$ to be invertible ($f^{-1}$ exists).

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [functions, injective, calculus-test]
- **Source:** one-one-calculus

**Front:** State the calculus test for injectivity using the first derivative $f'(x)$ of a continuous function.
**Hint:** Think about strict monotonicity across the domain.
**Solution:**
**Answer:** If a continuous function $f(x)$ satisfies $f'(x) \ge 0$ (or $f'(x) \le 0$) everywhere on its domain, with equality $f'(x) = 0$ holding only at **isolated discrete points** (not over any interval), then $f(x)$ is strictly monotonic and hence **one-one**.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [functions, standard-rules, linear]
- **Source:** standard-rules

**Front:** Are linear functions of the form $f(x) = ax + b$ (where $a \neq 0$) defined on $\mathbb{R} \to \mathbb{R}$ injective, surjective, or both?
**Hint:** Check both the slope monotonicity and the range.
**Solution:**
**Answer:** Since $f'(x) = a \neq 0$, linear functions are strictly monotonic ($\implies$ **one-one**), and their range covers all of $\mathbb{R}$ ($\implies$ **onto**). Thus, all non-zero linear functions on $\mathbb{R} \to \mathbb{R}$ are **bijective**.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [functions, polynomials, surjectivity]
- **Source:** onto-rules

**Front:** What is the classification regarding surjectivity for any polynomial function of **odd degree** defined from $\mathbb{R} \to \mathbb{R}$?
**Hint:** Consider the limits as $x \to \pm\infty$ for odd-degree polynomials.
**Solution:**
**Answer:** Any odd-degree polynomial with real coefficients defined on $\mathbb{R} \to \mathbb{R}$ has range $(-\infty, \infty) = \mathbb{R}$. Therefore, every odd-degree polynomial on $\mathbb{R} \to \mathbb{R}$ is **always onto (surjective)**.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [functions, polynomials, classification]
- **Source:** onto-rules

**Front:** Why is any **even-degree polynomial** defined from $\mathbb{R} \to \mathbb{R}$ classified as many-one and into?
**Hint:** Think about global extrema (minima/maxima) and restricted range.
**Solution:**
**Answer:** An even-degree polynomial on $\mathbb{R} \to \mathbb{R}$ has a global minimum or maximum, meaning its range is bounded on one side and cannot equal $\mathbb{R}$ ($\implies$ **into**). Furthermore, horizontal lines near the extremum intersect the graph twice ($\implies$ **many-one**).

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [functions, counting, finite-sets]
- **Source:** counting-functions

**Front:** Given finite sets $X$ and $Y$ with $n(X) = m$ and $n(Y) = n$, what is the total number of one-one functions from $X$ to $Y$?
**Hint:** Use combinations and permutations of co-domain elements.
**Solution:**
**Answer:** The number of one-one functions from $X$ to $Y$ is given by:
$${}^nC_m \times m! = \frac{n!}{(n-m)!} \quad (\text{if } m \le n)$$
If $m > n$, the number of one-one functions is $0$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [functions, monotonicity, derivative]
- **Source:** example-1

**Front:** Show that $f(x) = x + \cos x$ is one-one on $\mathbb{R}$ by analyzing its first derivative.
**Hint:** Compute $f'(x)$ and bound $\sin x$.
**Solution:**
**Answer:** 
1. Differentiate $f(x)$ with respect to $x$:
$$f'(x) = 1 - \sin x$$
2. Since $-1 \le \sin x \le 1$ for all $x \in \mathbb{R}$, we have $1 - \sin x \ge 0$.
3. $f'(x) = 0$ only when $\sin x = 1$, which occurs at isolated discrete points $x = 2n\pi + \frac{\pi}{2}$.
4. Since $f'(x) \ge 0$ everywhere without vanishing on any interval, $f(x)$ is strictly increasing and **one-one**.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [functions, rational-functions, parameter-test]
- **Source:** example-2

**Front:** For $f(x) = \frac{x^2 + 3x + a}{x^2 + x + 1}$ defined on $\mathbb{R} \to \mathbb{R}$, find all real values of $a$ making $f$ one-one.
**Hint:** Compute the numerator of $f'(x)$ and check its discriminant condition.
**Solution:**
**Answer:**
1. The denominator $x^2 + x + 1$ has discriminant $1 - 4 = -3 < 0$, so the domain is $\mathbb{R}$.
2. Quotient rule expansion gives the numerator of $f'(x)$ as $g(x) = -2x^2 + 2(1-a)x + (3-a)$.
3. For $f(x)$ to be monotonic, $g(x)$ must not change sign, requiring its discriminant $D \le 0$:
$$D = 4(1-a)^2 + 8(3-a) = 4(a^2 - 4a + 7) = 4[(a-2)^2 + 3]$$
4. Since $D \ge 12 > 0$ for all real $a$, $f'(x)$ always changes sign. Hence **no value of $a$** makes $f$ one-one.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [functions, integer-domain, into-function]
- **Source:** example-3

**Front:** Prove that $f: \mathbb{N} \to \mathbb{R}$ defined by $f(x) = x - 1000$ is an into function.
**Hint:** Solve for $x$ in terms of $y$ and test co-domain values like $y = -1000$.
**Solution:**
**Answer:**
1. Express $x$ in terms of $y = f(x)$:
$$x = y + 1000$$
2. For $f$ to be onto, every $y \in \mathbb{R}$ must yield a pre-image $x \in \mathbb{N}$.
3. For $y = -1000$, we get $x = 0$, which is not in $\mathbb{N}$. Thus $\text{Range} \subsetneq \mathbb{R}$, making $f$ an **into** function.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [functions, polynomial-range, cubic]
- **Source:** example-4

**Front:** Classify $f(x) = -x^3 + 3x^2 - 2x + 4$ for $f: \mathbb{R} \to \mathbb{R}$ as onto or into.
**Hint:** Check the polynomial degree and its asymptotic limits as $x \to \pm\infty$.
**Solution:**
**Answer:**
1. $f(x)$ is a cubic polynomial (odd degree) with real coefficients on $\mathbb{R}$.
2. As $x \to -\infty$, $f(x) \to +\infty$; as $x \to +\infty$, $f(x) \to -\infty$.
3. By continuity and the Intermediate Value Theorem, its range is $(-\infty, \infty) = \mathbb{R}$.
4. Since $\text{Range} = \text{Co-domain}$, $f(x)$ is **onto**.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [functions, logarithmic-range, surjectivity]
- **Source:** example-6

**Front:** Find the value of $a$ for which $f: \mathbb{R} \to [2]$ defined by $f(x) = \log_{\frac{\sqrt{13}}{2}}(\sin^2 x + \sin x + a)$ is onto.
**Hint:** Complete the square for $\sin^2 x + \sin x + a$ and match logarithmic boundary values.
**Solution:**
**Answer:**
1. Rewrite inner quadratic: $\left(\sin x + \frac{1}{2}\right)^2 + a - \frac{1}{4}$.
2. Since $-1 \le \sin x \le 1$, the inner range is $\left[a - \frac{1}{4}, a + 2\right]$.
3. Since base $\frac{\sqrt{13}}{2} > 1$, for range to be $[2]$ (single point range or log span matching), equate lower bound mapping to $0$:
$$\log_{\frac{\sqrt{13}}{2}}\left(a - \frac{1}{4}\right) = 0 \implies a - \frac{1}{4} = 1 \implies a = \frac{5}{4}$$

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [functions, polynomial-division, remainder]
- **Source:** example-13

**Front:** Let $f(x) = x^{135} + x^{125} - x^{115} + x^5 + 1$. When divided by $x^3 - x$, the remainder is $g(x)$. Classify $g: \mathbb{R} \to \mathbb{R}$.
**Hint:** Write remainder as $ax^2 + bx + c$ and use roots $x = 0, 1, -1$ of $x^3 - x$.
**Solution:**
**Answer:**
1. Let $g(x) = ax^2 + bx + c$. Substituting $x = 0, 1, -1$:
   - $f(0) = 1 \implies c = 1$
   - $f(1) = 3 \implies a + b + c = 3$
   - $f(-1) = -1 \implies a - b + c = -1$
2. Solving yields $a = 0, b = 2, c = 1$, so $g(x) = 2x + 1$.
3. Since $g(x)$ is a linear function with non-zero slope, it is **one-one and onto**.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [functions, horizontal-line-test, graphical]
- **Source:** horizontal-line-test

**Front:** Explain the Horizontal Line Test used to determine whether a function $f(x)$ is one-one or many-one from its graph.
**Hint:** Count intersection points of lines parallel to the $x$-axis.
**Solution:**
**Answer:**
- **One-One:** If **every** horizontal line ($y = k$) intersects the graph of $f(x)$ at **at most one point**, then $f$ is one-one.
- **Many-One:** If **any** horizontal line intersects the graph at **two or more points**, then $f$ is many-one.

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [functions, classification-table, four-types]
- **Source:** mapping-combinations

**Front:** What are the four possible mapping classifications of a function $f: A \to B$ based on injectivity and surjectivity?
**Hint:** Combine (One-One / Many-One) with (Onto / Into).
**Solution:**
**Answer:** The four mutually exclusive mapping types are:
1. **One-One Onto (Bijective):** Distinct inputs give distinct outputs, and Range = Co-domain.
2. **One-One Into:** Distinct inputs give distinct outputs, but Range $\subsetneq$ Co-domain.
3. **Many-One Onto:** Multiple inputs share an output, and Range = Co-domain.
4. **Many-One Into:** Multiple inputs share an output, and Range $\subsetneq$ Co-domain.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [functions, common-mistakes, co-domain]
- **Source:** common-mistakes

**Front:** Why is it a common JEE trap to declare $f(x) = x^2$ on $\mathbb{R} \to \mathbb{R}$ as an onto function?
**Hint:** Check whether the actual range matches the stated target co-domain $\mathbb{R}$.
**Solution:**
**Answer:** While the range of $f(x) = x^2$ over $\mathbb{R}$ is $[0, \infty)$, the co-domain specified is $\mathbb{R}$. Since $[0, \infty) \subsetneq \mathbb{R}$, negative real numbers in the co-domain have no pre-image. Thus $f$ is **into**, not onto.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [functions, derivative-zero, monotonicity]
- **Source:** common-mistakes

**Front:** Does the condition $f'(x) = 0$ at a single isolated point $x = 0$ (such as in $f(x) = x^3$) disqualify a function from being one-one? Explain.
**Hint:** Distinguish between isolated points and entire constant intervals.
**Solution:**
**Answer:** **No.** $f'(x) = 0$ at isolated discrete points (like $x = 0$ for $x^3$) does not break strict monotonicity. As long as $f'(x)$ does not change sign and does not vanish identically over any continuous interval, the function remains strictly increasing/decreasing and is **one-one**.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Asset:** assets/injective-mapping.webp
- **Tags:** [functions, injective-mapping, arrow-diagram]
- **Source:** injective-section

**Front:** Based on the arrow diagram for an injective mapping (`assets/injective-mapping.webp`), what key visual feature distinguishes an injective function from a non-injective one?
**Hint:** Look at arrows entering elements in the co-domain set $Y$.
**Solution:**
**Answer:** In an injective mapping (`assets/injective-mapping.webp`), **no two arrows from set $X$ point to the same element in set $Y$** (at most one arrow enters each co-domain element). Some co-domain elements may have zero incoming arrows (unmapped).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [functions, quiz-item, classification]
- **Source:** quiz-section

**Front:** Let $f: [1] \to [4, 5]$ be defined by $f(x) = 2x^3 - 15x^2 + 36x + 1$. Is $f$ one-one, onto, both, or neither?
**Hint:** Check $f'(x)$ for local extrema and compute range endpoints on $[1]$.
**Solution:**
**Answer:**
1. $f'(x) = 6(x-2)(x-3)$, which changes sign at $x = 2 \in (0, 3)$ ($\implies$ many-one, not injective).
2. Evaluating endpoints and critical point gives range $[4, 5]$, which exactly matches the co-domain ($\implies$ onto).
3. Therefore, $f$ is **onto but not one-one**.
