---
deckId: "jee-mathematics-definite-integration-wallis-theorem-and-reduction-deck-01"
lessonId: "jee-mathematics-definite-integration-wallis-theorem-and-reduction"
title: "Wallis Theorem and Reduction Formulae Deck 01"
subject: "Mathematics"
chapter: "Definite Integration"
description: "Master Wallis Theorem, reduction formulae for sine and cosine powers, and product integrals on [0, pi/2]."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reduction-formulae, definite-integration, wallis-theorem]
- **Source:** lesson-intro

**Front:**
What is the primary purpose of reduction formulae when evaluating definite integrals involving high powers of sine and cosine?

**Hint:**
Think about how expanding terms like $\sin^n x$ using trigonometric identities scales as $n$ grows large.

**Solution:**
**Answer:**
1. Express an integral with high power $n$ in terms of the same integral with a smaller power $n - 2$.
2. Step down the power recursively until reaching a trivial base integral ($n = 0$ or $n = 1$).
3. Avoid tedious, error-prone trigonometric expansions or half-angle power reductions.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wallis-theorem, definite-integration, trigonometric-integrals]
- **Source:** lesson-intro

**Front:**
What is the main advantage of Walli's Theorem over recursively applying the reduction formula step by step?

**Hint:**
Consider whether you need to compute every intermediate step or jump directly to the final product.

**Solution:**
**Answer:**
1. Packages the entire reduction chain into a single direct product formula.
2. Eliminates the need to compute intermediate values like $I_{n-2}, I_{n-4}, \dots$ one by one.
3. Provides an instant closed-form expression for single or product power integrals on $[0, \pi/2]$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [wallis-theorem, prerequisites, symmetry]
- **Source:** lesson-intro

**Front:**
What are the standard interval and symmetry prerequisites required for the direct application of Walli's Theorem?

**Hint:**
Look at the standard integration limits and whether the variable must be isolated as $x$.

**Solution:**
**Answer:**
1. The lower limit must be $0$ and the upper limit must be $\frac{\pi}{2}$.
2. The argument of the trigonometric functions must be a simple linear variable $x$ (or a dummy variable $t$).
3. If limits or arguments differ, substitutions must be performed first to transform the integral into standard form.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [reduction-formulae, sine, integration]
- **Source:** reduction-formula-sine

**Front:**
State the standard reduction formula for $I_n = \int_0^{\pi/2} \sin^n x \, dx$ for $n \ge 2$.

**Hint:**
It relates $I_n$ to $I_{n-2}$ using a fractional coefficient involving $n$.

**Solution:**
**Answer:**
1. $I_n = \left(\frac{n - 1}{n}\right) I_{n - 2}$
2. Valid for all integer $n \ge 2$.
3. Derived by integration by parts splitting $\sin^n x = \sin^{n-1} x \cdot \sin x$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [reduction-formulae, cosine, symmetry]
- **Source:** reduction-formula-sine

**Front:**
What is the relationship between the definite integral of $\sin^n x$ and $\cos^n x$ on the interval $\left[0, \frac{\pi}{2}\right]$?

**Hint:**
Use the fundamental reflection property $x \mapsto \frac{\pi}{2} - x$.

**Solution:**
**Answer:**
1. $\int_0^{\pi/2} \sin^n x \, dx = \int_0^{\pi/2} \cos^n x \, dx$
2. Holds true for any real or integer exponent $n \ge 0$.
3. Follows from substituting $x = \frac{\pi}{2} - t$, which swaps sine and cosine over $\left[0, \frac{\pi}{2}\right]$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [reduction-formulae, integration-by-parts, sine]
- **Source:** example-1

**Front:**
Outline the key steps in deriving the reduction formula for $I_n = \int_0^{\pi/2} \sin^n x \, dx$ using integration by parts.

**Hint:**
Write $\sin^n x = \sin^{n-1} x \cdot \sin x$, choose $u = \sin^{n-1} x$, and substitute $\cos^2 x = 1 - \sin^2 x$.

**Solution:**
**Answer:**
1. Split integrand into $\sin^{n-1} x \cdot \sin x$ and integrate by parts, obtaining $I_n = (n-1)\int \sin^{n-2} x \cos^2 x \, dx$ with vanishing boundary terms.
2. Replace $\cos^2 x$ with $1 - \sin^2 x$ to expand into two separate integrals: $(n-1)I_{n-2} - (n-1)I_n$.
3. Collect $I_n$ terms on the left side to get $n I_n = (n-1)I_{n-2}$, yielding the reduction formula.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wallis-theorem, base-values, sine]
- **Source:** wallis-theorem-single

**Front:**
What are the base values $I_0$ and $I_1$ used to terminate the reduction chain for $\int_0^{\pi/2} \sin^n x \, dx$?

**Hint:**
Evaluate $\int_0^{\pi/2} 1 \, dx$ and $\int_0^{\pi/2} \sin x \, dx$.

**Solution:**
**Answer:**
1. For even $n$, the chain terminates at $I_0 = \int_0^{\pi/2} 1 \, dx = \frac{\pi}{2}$.
2. For odd $n$, the chain terminates at $I_1 = \int_0^{\pi/2} \sin x \, dx = 1$.
3. These base values form the terminal multiplier factor $K$ in Walli's Theorem.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wallis-theorem, single-powers, formula]
- **Source:** wallis-theorem-single

**Front:**
State Walli's Theorem formula for single powers $\int_0^{\pi/2} \sin^n x \, dx = \int_0^{\pi/2} \cos^n x \, dx$.

**Hint:**
It is a product of decreasing odd numbers in numerator and denominator, multiplied by $K$.

**Solution:**
**Answer:**
1. Formula: $\frac{(n - 1)(n - 3)\cdots(1 \text{ or } 2)}{n(n - 2)\cdots(1 \text{ or } 2)} \cdot K$
2. $K = \frac{\pi}{2}$ if $n$ is even.
3. $K = 1$ if $n$ is odd.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [wallis-theorem, evaluation, sine-power]
- **Source:** quick-check-1

**Front:**
Evaluate $\int_0^{\pi/2} \sin^7 x \, dx$ using Walli's Theorem.

**Hint:**
Here $n = 7$ is odd, so $K = 1$. Multiply odd decreasing integers from 6 down to 2 in numerator and 7 down to 1 in denominator.

**Solution:**
**Answer:**
1. Exponent $n = 7$ is odd, so factor $K = 1$.
2. Numerator: $6 \times 4 \times 2 = 48$.
3. Denominator: $7 \times 5 \times 3 \times 1 = 105$.
4. Result: $\frac{48}{105} = \frac{16}{35}$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [wallis-theorem, evaluation, cosine-power]
- **Source:** example-2

**Front:**
Evaluate $\int_0^{\pi/2} \cos^6 x \, dx$ using Walli's Theorem.

**Hint:**
Exponent $n = 6$ is even, so $K = \frac{\pi}{2}$. Numerator starts at $5 \times 3 \times 1$; denominator starts at $6 \times 4 \times 2$.

**Solution:**
**Answer:**
1. Exponent $n = 6$ is even, so factor $K = \frac{\pi}{2}$.
2. Fraction: $\frac{5 \times 3 \times 1}{6 \times 4 \times 2} = \frac{15}{48} = \frac{5}{16}$.
3. Multiply by $K$: $\frac{5}{16} \times \frac{\pi}{2} = \frac{5\pi}{32}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [substitution, wallis-theorem, scaling]
- **Source:** example-3

**Front:**
How do you evaluate $\int_0^{\pi/4} \sin^5(2x) \, dx$ where the angle is $2x$ instead of $x$?

**Hint:**
Substitute $t = 2x$, adjust the differential $dx = \frac{dt}{2}$, and update the integration limits.

**Solution:**
**Answer:**
1. Let $t = 2x \implies dx = \frac{dt}{2}$. Limits change from $[0, \pi/4]$ to $[0, \pi/2]$.
2. Integral becomes $\frac{1}{2}\int_0^{\pi/2} \sin^5 t \, dt$.
3. Apply Walli's Theorem for $n = 5$: $\frac{1}{2} \times \frac{4 \times 2}{5 \times 3 \times 1} \times 1 = \frac{1}{2} \times \frac{8}{15} = \frac{4}{15}$.

---

## Card 12
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [wallis-theorem, products, sine-cosine]
- **Source:** wallis-theorem-product

**Front:**
State Walli's product formula for $\int_0^{\pi/2} \sin^n x \cos^m x \, dx$.

**Hint:**
The numerator combines odd-decrement chains for $(n-1)$ and $(m-1)$, while the denominator steps down from $(m+n)$.

**Solution:**
**Answer:**
1. Formula: $\frac{\big[(n - 1)(n - 3)\cdots\big]\big[(m - 1)(m - 3)\cdots\big]}{(m + n)(m + n - 2)(m + n - 4)\cdots} \cdot K$
2. $K = \frac{\pi}{2}$ if both $m$ and $n$ are even.
3. $K = 1$ otherwise (if at least one of $m, n$ is odd).

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wallis-theorem, product-integral, evaluation]
- **Source:** quick-check-2

**Front:**
Evaluate $\int_0^{\pi/2} \sin^3 x \cos^4 x \, dx$ using Walli's product formula.

**Hint:**
Here $n = 3$ (odd), $m = 4$ (even). Since both are not even, $K = 1$. Here $m+n = 7$.

**Solution:**
**Answer:**
1. Exponents: $n = 3$ (odd), $m = 4$ (even). Not both even, so $K = 1$. Sum $m+n = 7$.
2. Numerator: $(2) \times (3 \times 1) = 6$.
3. Denominator: $7 \times 5 \times 3 \times 1 = 105$.
4. Result: $\frac{6}{105} = \frac{2}{35}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [double-angle, wallis-product, evaluation]
- **Source:** example-4

**Front:**
Evaluate $\int_0^{\pi/2} \sin^4(2x) \, dx$ by expanding the double angle.

**Hint:**
Use $\sin(2x) = 2\sin x \cos x$, raise it to the 4th power, and apply Walli's product theorem.

**Solution:**
**Answer:**
1. Rewrite as $\int_0^{\pi/2} (2\sin x \cos x)^4 dx = 16 \int_0^{\pi/2} \sin^4 x \cos^4 x \, dx$.
2. Apply Walli's product formula with $n = 4, m = 4$ (both even, $K = \frac{\pi}{2}$, $m+n = 8$): $16 \times \frac{(3 \times 1)(3 \times 1)}{8 \times 6 \times 4 \times 2} \times \frac{\pi}{2}$.
3. Simplify: $16 \times \frac{9}{384} \times \frac{\pi}{2} = \frac{3\pi}{16}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [even-odd-functions, symmetric-limits, definite-integration]
- **Source:** example-5

**Front:**
How do you evaluate $\int_{-\pi/2}^{\pi/2} \sin^4 x \cos^6 x \, dx$ given symmetric limits?

**Hint:**
Check if the integrand $f(x) = \sin^4 x \cos^6 x$ is even or odd on $[-\frac{\pi}{2}, \frac{\pi}{2}]$.

**Solution:**
**Answer:**
1. Test $f(-x) = (\sin(-x))^4 (\cos(-x))^6 = (-\sin x)^4 (\cos x)^6 = \sin^4 x \cos^6 x = f(x)$, so the function is even.
2. Fold the interval using even symmetry: $2 \int_0^{\pi/2} \sin^4 x \cos^6 x \, dx$.
3. Apply Walli's product formula with $n = 4, m = 6, m+n = 10$ and $K = \frac{\pi}{2}$ to obtain $\frac{3\pi}{256}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [odd-function, symmetric-limits, zero-integral]
- **Source:** quick-check-3

**Front:**
Evaluate $\int_{-\pi/2}^{\pi/2} \sin^3 x \cos^4 x \, dx$ without calculating products.

**Hint:**
Test the parity of $f(x) = \sin^3 x \cos^4 x$ under $x \mapsto -x$.

**Solution:**
**Answer:**
1. Check $f(-x) = (-\sin^3 x)(\cos^4 x) = -f(x)$, meaning the integrand is an odd function.
2. Integrating an odd function over a symmetric interval $[-\frac{\pi}{2}, \frac{\pi}{2}]$ yields $0$ immediately.
3. No Walli's formula calculation is needed.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, wallis-theorem, factor-k]
- **Source:** common-mistakes-1

**Front:**
Trap: Why is it incorrect to set $K = \frac{\pi}{2}$ for $\int_0^{\pi/2} \sin^3 x \cos^3 x \, dx$ just because $m + n = 6$ (even)?

**Hint:**
Does the factor $K$ depend on the sum $m + n$ or on the individual parities of $m$ and $n$?

**Solution:**
**Answer:**
1. $K = \frac{\pi}{2}$ requires **both** $m$ and $n$ to be even.
2. Here $n = 3$ and $m = 3$ are both **odd**, so $K = 1$.
3. Setting $K = \frac{\pi}{2}$ is a frequent beginner trap; always check individual exponents $m$ and $n$, not just their sum.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, substitution, limits]
- **Source:** common-mistakes-2

**Front:**
Trap: What is the error in writing $\int_0^{\pi/4} \sin^5(2x) \, dx = \frac{4 \times 2}{5 \times 3 \times 1} = \frac{8}{15}$ directly?

**Hint:**
Did you account for the differential scaling $dx = \frac{dt}{2}$ and the transformed upper limit?

**Solution:**
**Answer:**
1. Walli's Theorem requires standard limits $[0, \frac{\pi}{2}]$ and argument $x$.
2. Substituting $t = 2x$ scales the integral by a factor of $\frac{1}{2}$ from $dx = \frac{dt}{2}$.
3. Ignoring this scaling factor yields $\frac{8}{15}$ instead of the correct answer $\frac{4}{15}$.

---

## Card 19
- **Asset:** content/jee/mathematics/functions/assets/sine-cosine-period.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [sine-cosine-symmetry, graphical-interpretation, reduction]
- **Source:** lesson-intro

**Front:**
Explain how the graphical symmetry of $\sin x$ and $\cos x$ on $\left[0, \frac{\pi}{2}\right]$ supports the identity $\int_0^{\pi/2} \sin^n x \, dx = \int_0^{\pi/2} \cos^n x \, dx$.

**Hint:**
Look at how the sine curve starting from $0$ to $\frac{\pi}{2}$ mirrors the cosine curve starting from $1$ down to $0$ across $x = \frac{\pi}{4}$.

**Solution:**
**Answer:**
1. Sine increases from $0$ to $1$ on $[0, \pi/2]$, while cosine decreases symmetrically from $1$ to $0$.
2. The reflection $x \mapsto \frac{\pi}{2} - x$ maps the sine curve onto the cosine curve over this interval.
3. Therefore, raising both to power $n$ yields identical accumulated area under the curve from $0$ to $\frac{\pi}{2}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-synthesis, wallis-theorem, definite-integration]
- **Source:** quiz-synthesis

**Front:**
Quiz Synthesis: Evaluate $\int_0^{\pi} \sin^4 x \cos^2 x \, dx$ using symmetry and Walli's product theorem.

**Hint:**
Use the even-function reflection property on $[0, \pi]$ to convert it to $2\int_0^{\pi/2}$, then apply Walli's product formula with $n=4, m=2$.

**Solution:**
**Answer:**
1. Since $\sin^4(\pi-x)\cos^2(\pi-x) = \sin^4 x \cos^2 x$, the integral equals $2\int_0^{\pi/2} \sin^4 x \cos^2 x \, dx$.
2. Here $n = 4, m = 2$ (both even, so $K = \frac{\pi}{2}$ and $m+n = 6$).
3. Apply formula: $2 \times \frac{(3 \times 1)(1)}{6 \times 4 \times 2} \times \frac{\pi}{2} = \frac{3\pi}{48} = \frac{\pi}{16}$.
