---
deckId: "jee-mathematics-functions-classification-of-functions-injective-surjective-bijective-deck-02"
lessonId: "jee-mathematics-functions-classification-of-functions-injective-surjective-bijective"
title: "Classification of Functions Injective Surjective and Bijective Deck 02"
subject: "Mathematics"
chapter: "Functions"
description: "Advanced bijective proofs, domain restrictions for quadratics, piecewise functions, greatest integer combinations, and counting surjections."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [functions, many-one, definition]
- **Source:** lesson-intro

**Front:** What is the formal algebraic definition of a many-one function $f: A \to B$?
**Hint:** Contrast with the injective condition where $x_1 = x_2$.
**Solution:**
**Answer:** A function $f: A \to B$ is called many-one if there exist at least two distinct elements in domain $A$ that have the exact same image in $B$. That is, there exist $x_1, x_2 \in A$ such that:
$$f(x_1) = f(x_2) \quad \text{with} \quad x_1 \neq x_2$$

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [functions, into-function, range]
- **Source:** onto-section

**Front:** Define an **into function** $f: A \to B$ in terms of set inclusion between its range and co-domain.
**Hint:** Think about whether the range fills the entire co-domain or only a proper subset.
**Solution:**
**Answer:** A function $f: A \to B$ is an into function if there exists at least one element in co-domain $B$ that is not the image of any element in domain $A$. Equivalently:
$$\text{Range of } f \subsetneq \text{Co-domain of } B$$

## Card 3
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [functions, vertex, quadratic-bijection]
- **Source:** example-12

**Front:** Why must the domain of a quadratic function $f(x) = ax^2 + bx + c$ be restricted to one side of its vertex $-\frac{b}{2a}$ to make it injective?
**Hint:** Parabolas are symmetric about their axis of symmetry.
**Solution:**
**Answer:** A parabola is symmetric about its vertical axis of symmetry $x = -\frac{b}{2a}$. For any $x$ on the left and its mirror image on the right, $f(x)$ takes the exact same value. Thus, the function is many-one on $\mathbb{R}$ and can only be injective if the domain is restricted to either $(-\infty, -\frac{b}{2a}]$ or $[-\frac{b}{2a}, \infty)$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [functions, horizontal-line-test, many-one]
- **Source:** horizontal-line-test

**Front:** According to the graphical Horizontal Line Test, what intersection condition confirms that a function $f(x)$ is **many-one**?
**Hint:** Look for horizontal lines intersecting the curve multiple times.
**Solution:**
**Answer:** A function $f(x)$ is many-one if **at least one** line parallel to the $x$-axis ($y = k$) intersects the graph of $f$ at **two or more distinct points**.

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [functions, counting, surjections]
- **Source:** counting-functions

**Front:** What is the conceptual approach to counting onto functions (surjections) from a set $Y$ of size $n$ to a set $X$ of size $m$?
**Hint:** Think about partitioning $Y$ into $m$ non-empty groups before assigning them.
**Solution:**
**Answer:** To count onto functions from $Y$ ($n$ elements) to $X$ ($m$ elements), we partition the $n$ elements into $m$ non-empty groups (corresponding to all valid group-size distributions summing to $n$) and then multiply by $m!$ to assign each group to a distinct element of $X$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [functions, standard-rules, trigonometric]
- **Source:** standard-rules

**Front:** Are trigonometric functions (such as $\sin x$ or $\cos x$) defined on their natural domains $\mathbb{R} \to [-1, 1]$ one-one or many-one? Why?
**Hint:** Consider periodicity.
**Solution:**
**Answer:** All trigonometric functions are **periodic**, meaning they repeat their values every period $T$ (e.g., $2\pi$ for sine). Because infinitely many domain values yield the same output (e.g., $\sin 0 = \sin 2\pi$), they are **always many-one** on their natural domains.

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [functions, linear-fractional, injectivity]
- **Source:** standard-rules

**Front:** What is the injectivity and surjectivity classification of a linear-by-linear rational function $f(x) = \frac{ax + b}{cx + d}$ with $ad - bc \neq 0$ defined on its natural domain?
**Hint:** Compute its first derivative $f'(x)$.
**Solution:**
**Answer:** For $ad - bc \neq 0$, the first derivative $f'(x) = \frac{ad - bc}{(cx + d)^2}$ maintains a constant non-zero sign across its domain, making it strictly monotonic ($\implies$ **one-one**). Its range excludes $x = \frac{a}{c}$, so it is **into** when co-domain is $\mathbb{R}$ (or onto if co-domain is restricted to its exact range).

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [functions, quadratic-quadratic, range]
- **Source:** standard-rules

**Front:** What is the standard mapping classification for a quadratic-by-quadratic function $f(x) = \frac{a_1 x^2 + b_1 x + c_1}{a_2 x^2 + b_2 x + c_2}$ with no common factors defined on $\mathbb{R} \to \mathbb{R}$?
**Hint:** Consider whether it is monotonic and whether it covers all real numbers.
**Solution:**
**Answer:** A quadratic-by-quadratic rational function on $\mathbb{R} \to \mathbb{R}$ with no common factors is **always many-one and into**, because its derivative changes sign and its range is restricted to the interval bounded by its critical values.

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [functions, trigonometric-cubic, bijectivity]
- **Source:** example-9

**Front:** Show that $f(x) = 2x^3 - 6x^2 + 12x + 3\cos x - 4\sin x$ on $\mathbb{R} \to \mathbb{R}$ is bijective.
**Hint:** Use completing the square and the bound $|a\sin x + b\cos x| \le \sqrt{a^2 + b^2}$.
**Solution:**
**Answer:**
1. Differentiate: $f'(x) = 6x^2 - 12x + 12 - (3\sin x + 4\cos x)$.
2. Complete the square: $f'(x) = [6(x-1)^2 + 6] - (3\sin x + 4\cos x)$.
3. Since $6(x-1)^2 + 6 \ge 6$ and max value of $3\sin x + 4\cos x$ is $5$, we have $f'(x) \ge 6 - 5 = 1 > 0$ for all $x$.
4. Thus $f$ is strictly increasing ($\implies$ one-one) and unbounded as $x \to \pm\infty$ ($\implies$ onto), so $f$ is **bijective**.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [functions, greatest-integer, classification]
- **Source:** example-10

**Front:** Explain why $f(x) = 2[x] + \cos x$ (where $[\cdot]$ is GIF) is many-one and into on $\mathbb{R} \to \mathbb{R}$.
**Hint:** Analyze behavior on unit intervals $[n, n+1)$ and check for gaps in the range.
**Solution:**
**Answer:**
1. On each interval $[n, n+1)$, $f(x) = 2n + \cos x$, which oscillates and is non-monotonic overall across integer boundaries ($\implies$ many-one).
2. The range consists of disjoint intervals like $(2n + \cos 1, 2n + 1]$ separated by gaps where values are skipped.
3. Because gaps exist in the range, $\text{Range} \subsetneq \mathbb{R}$, making $f$ **into**.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [functions, piecewise, bijectivity]
- **Source:** example-7

**Front:** Determine if $f(x) = x|x|$ on $[-1, 1] \to [-1, 1]$ is bijective.
**Hint:** Express piecewise as $-x^2$ for $x < 0$ and $x^2$ for $x \ge 0$, then check derivative and range.
**Solution:**
**Answer:**
1. Rewrite piecewise: $f(x) = -x^2$ for $x \in [-1, 0)$ and $x^2$ for $x \in [0, 1]$.
2. $f'(x) = 2|x| \ge 0$ everywhere on $[-1, 1]$ and $f$ is continuous at $0$, so $f$ is strictly increasing ($\implies$ one-one).
3. Range is $[f(-1), f(1)] = [-1, 1]$, which matches co-domain $B$ ($\implies$ onto).
4. Hence $f(x) = x|x|$ is **bijective**.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [functions, modulus, classification]
- **Source:** example-8

**Front:** Classify $f(x) = x + \sqrt{x^2}$ for $f: \mathbb{R} \to \mathbb{R}$.
**Hint:** Simplify $\sqrt{x^2}$ as $|x|$ and split into cases for $x < 0$ and $x \ge 0$.
**Solution:**
**Answer:**
1. Using $\sqrt{x^2} = |x|$, $f(x) = x + |x| = 0$ for $x < 0$ and $2x$ for $x \ge 0$.
2. **Injectivity:** $f(-1) = 0$ and $f(-2) = 0$ while $-1 \neq -2$, so $f$ is **many-one**.
3. **Surjectivity:** Range is $[0, \infty) \subsetneq \mathbb{R}$, so $f$ is **into**.
4. Conclusion: **Neither injective nor surjective**.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [functions, domain-restriction, quadratic-bijection]
- **Source:** example-12

**Front:** For $f(x) = x^2 - 4x + 5$, state the valid domain restrictions $X$ and co-domain $Y$ that make $f: X \to Y$ bijective.
**Hint:** Vertex is at $(2, 1)$. Choose $X$ to be one side of the vertex and $Y$ to match the range.
**Solution:**
**Answer:**
1. Vertex form: $f(x) = (x-2)^2 + 1$. Vertex is at $(2, 1)$.
2. For injectivity, $X$ must lie entirely on one side of $x = 2$, e.g., $X = [2, \infty)$ or $X = (-\infty, 2]$.
3. For surjectivity, $Y$ must equal the range $[1, \infty)$.
4. Thus valid pairs include $X = [2, \infty), Y = [1, \infty)$ or $X = (-\infty, 2], Y = [1, \infty)$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [functions, counting, surjections]
- **Source:** example-14

**Front:** Let $X$ have $5$ elements and $Y$ have $7$ elements. If $\beta$ is the number of onto functions from $Y$ to $X$, what group-size partitions of $7$ elements into $5$ groups are used?
**Hint:** Sum of 5 positive integers equal to 7.
**Solution:**
**Answer:**
The possible partitions of $7$ elements into $5$ non-empty groups are:
1. $(1, 1, 1, 1, 3)$ — one group of 3 and four groups of 1.
2. $(1, 1, 1, 2, 2)$ — two groups of 2 and three groups of 1.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [functions, injective-vs-surjective, independent]
- **Source:** lesson-intro

**Front:** Are injectivity and surjectivity dependent properties, or can a function possess one without the other? Give examples.
**Hint:** Think about standard functions like $e^x$ or $x^2$.
**Solution:**
**Answer:** They are completely independent properties. A function can be:
- Injective but not surjective (e.g., $e^x: \mathbb{R} \to \mathbb{R}$, range is $(0, \infty)$).
- Surjective but not injective (e.g., $f(x) = x^3 - x$ on $\mathbb{R} \to \mathbb{R}$).
- Both (bijective) or neither.

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [functions, domain-co-domain, role-swap]
- **Source:** common-mistakes

**Front:** Why does changing the co-domain of a function alter its surjectivity classification while leaving its injectivity unaffected?
**Hint:** Inspect the definitions of one-one (domain-based) vs onto (co-domain-based).
**Solution:**
**Answer:** 
- **Injectivity** depends strictly on domain elements mapping to distinct outputs ($f(x_1) = f(x_2) \implies x_1 = x_2$), which is unaffected by shrinking or expanding the target co-domain.
- **Surjectivity** requires $\text{Range} = \text{Co-domain}$. Changing the co-domain directly alters whether every target element has a pre-image.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [functions, common-mistakes, quadratic-domain]
- **Source:** common-mistakes

**Front:** Why is it incorrect to assume that every quadratic function defined on $\mathbb{R} \to \mathbb{R}$ is one-one?
**Hint:** Think about the horizontal line test across the parabola's vertex.
**Solution:**
**Answer:** A quadratic function on $\mathbb{R}$ is a parabola with a turning point (vertex). Any horizontal line drawn above the vertex intersects the parabola at two distinct points, failing the horizontal line test and making the quadratic **many-one** on $\mathbb{R}$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [functions, common-mistakes, monotonicity-intervals]
- **Source:** common-mistakes

**Front:** What is the critical error when checking injectivity of $f(x) = x^3 - 3x$ on $\mathbb{R}$ using $f'(x) = 3x^2 - 3$?
**Hint:** Check whether $f'(x) \ge 0$ holds across all real numbers.
**Solution:**
**Answer:** The error is ignoring where $f'(x) < 0$. Here $f'(x) = 3(x-1)(x+1)$, which is negative on $(-1, 1)$. Because $f'(x)$ changes sign and is not consistently $\ge 0$ or $\le 0$ across $\mathbb{R}$, $f(x)$ is **many-one** (not injective).

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Asset:** assets/surjective-mapping.webp
- **Tags:** [functions, surjective-mapping, arrow-diagram]
- **Source:** surjective-section

**Front:** What does the arrow diagram for a surjective mapping (`assets/surjective-mapping.webp`) illustrate regarding the co-domain set $Y$?
**Hint:** Look at whether any element in $Y$ is left without incoming arrows.
**Solution:**
**Answer:** In a surjective mapping (`assets/surjective-mapping.webp`), **every single element in co-domain set $Y$ has at least one incoming arrow** from domain set $X$ (Range = Co-domain, no unmapped elements in $Y$).

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [functions, quiz-item, bijectivity]
- **Source:** quiz-section

**Front:** Which of the following functions $f: \mathbb{R} \to \mathbb{R}$ is **bijective**?
(A) $f(x) = x^2 + 1$
(B) $f(x) = x^3 + x + 1$
(C) $f(x) = \sin x$
(D) $f(x) = |x|$
**Hint:** Test both strict monotonicity (one-one) and range coverage (onto).
**Solution:**
**Answer:** 
- (A) $x^2 + 1$ is even-degree polynomial ($\implies$ many-one and into).
- (B) $x^3 + x + 1$ has $f'(x) = 3x^2 + 1 \ge 1 > 0$ ($\implies$ one-one) and range $\mathbb{R}$ ($\implies$ onto). Thus **(B) is bijective**.
- (C) $\sin x$ is periodic ($\implies$ many-one).
- (D) $|x|$ is even/symmetric ($\implies$ many-one).
