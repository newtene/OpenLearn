---
deckId: "jee-mathematics-definite-integration-definite-integral-as-limit-of-sum-deck-01"
lessonId: "jee-mathematics-definite-integration-definite-integral-as-limit-of-sum"
title: "Definite Integral as the Limit of a Sum - Core Concepts and First Principle"
subject: "Mathematics"
chapter: "Definite Integration"
description: "Master foundational concepts, upper and lower rectangle bounding sums, the ab-initio limit-of-a-sum formula, and the dummy variable property."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definite-integral, first-principle, basic-concept]
- **Source:** lesson-notes-sec-1

**Front:** What geometric problem does the definite integral as the limit of a sum solve when evaluating $\int_a^b f(x)\,dx$ for a continuous function $y = f(x)$?

**Hint:** Think about what happens when the upper boundary is a curved path rather than a straight line or polygon.

**Solution:**
**Answer:** It computes the exact net area bounded by the curve $y = f(x)$, the $x$-axis, and the vertical ordinates $x = a$ and $x = b$.
1. A curved boundary cannot be measured using elementary polygon area formulas directly.
2. The limit of a sum slices the region into thin vertical strips, turning an infinite sum of approximations into an exact integral.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [partition, subinterval, width]
- **Source:** lesson-notes-sec-1

**Front:** In the definition of a definite integral as the limit of a sum over the interval $[a, b]$, how is the equal subinterval width $h$ defined in terms of $n$?

**Hint:** The total interval length is divided into $n$ identical slices.

**Solution:**
**Answer:** $h = \frac{b - a}{n}$
1. The total length of the integration interval is $b - a$.
2. Dividing this length equally among $n$ strips gives each subinterval width $h = \frac{b-a}{n}$.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dummy-variable, integration-variable]
- **Source:** lesson-notes-sec-3

**Front:** What is a dummy variable in the context of definite integration, and why does $\int_a^b f(x)\,dx = \int_a^b f(t)\,dt$?

**Hint:** Consider whether changing the symbol of the integration variable alters the numerical area under the curve.

**Solution:**
**Answer:** A dummy variable is a placeholder symbol whose choice does not affect the value of the integral.
1. The numerical value depends strictly on the function $f(x)$ and limits $a, b$.
2. Replacing $x$ with $t$ or $u$ changes only the symbol of integration, leaving the final evaluated number unchanged.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [ab-initio, limit-of-a-sum, formula]
- **Source:** lesson-notes-sec-2

**Front:** State the standard first principle (ab-initio) limit-of-a-sum formula for $\int_a^b f(x)\,dx$ using $h = \frac{b-a}{n}$.

**Hint:** It involves $(b - a)$ multiplied by the limit as $n \to \infty$ of a normalized sum of left-endpoint function values.

**Solution:**
**Answer:** $\int_a^b f(x)\,dx = (b - a)\lim_{n \to \infty} \frac{1}{n}\sum_{r=0}^{n-1} f(a + rh)$
1. Identify the subinterval width $h = \frac{b-a}{n}$.
2. Evaluate function values at sample points $a, a+h, \dots, a+(n-1)h$.
3. Take the limit as $n \to \infty$ of $\frac{1}{n}$ times the sum, multiplied by $(b-a)$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [ab-initio, interval-0-1, formula]
- **Source:** lesson-notes-sec-2

**Front:** How does the general limit-of-a-sum formula simplify when the interval of integration is restricted to $[0, 1]$?

**Hint:** For $a = 0$ and $b = 1$, what does $h$ become, and what is $(b - a)$?

**Solution:**
**Answer:** $\int_0^1 f(x)\,dx = \lim_{n \to \infty} \frac{1}{n} \sum_{r=0}^{n-1} f\left(\frac{r}{n}\right)$
1. Set $a = 0$ and $b = 1$, so $b - a = 1$ and $h = \frac{1}{n}$.
2. The sample points become $rh = \frac{r}{n}$.
3. Substitute these into the ab-initio formula to drop the $(b-a)$ multiplier.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [series-sum, squares, algebra]
- **Source:** lesson-notes-intro

**Front:** State the standard finite series sum formula for the sum of squares of the first $m$ natural integers: $\sum_{k=1}^{m} k^2$.

**Hint:** The formula is a cubic polynomial in $m$ divided by $6$.

**Solution:**
**Answer:** $\sum_{k=1}^{m} k^2 = \frac{m(m+1)(2m+1)}{6}$
1. Used when evaluating integrals involving $x^2$ via the limit of a sum.
2. Here $m$ typically corresponds to $n-1$ when summing up to $n$ subintervals.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [series-sum, cubes, algebra]
- **Source:** lesson-notes-intro

**Front:** State the standard finite series sum formula for the sum of cubes of the first $m$ natural integers: $\sum_{k=1}^{m} k^3$.

**Hint:** It is the square of the sum of the first $m$ integers.

**Solution:**
**Answer:** $\sum_{k=1}^{m} k^3 = \left[\frac{m(m+1)}{2}\right]^2$
1. Derived from polynomial expansion and telescoping series.
2. Essential for evaluating definite integrals of $f(x) = x^3$ from first principles.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [lower-sum, upper-sum, bounding]
- **Source:** lesson-notes-sec-1

**Front:** For a positive increasing function $f(x)$ on $[a, b]$, why is the lower rectangle sum $s_n$ strictly less than the upper rectangle sum $S_n$ for any finite $n$?

**Hint:** Compare the height of the inscribed rectangle $f(x_{r-1})$ with the circumscribed rectangle $f(x_r)$ on each subinterval.

**Solution:**
**Answer:** Lower rectangles use left endpoints (smaller heights), while upper rectangles use right endpoints (larger heights).
1. On each subinterval $[x_{r-1}, x_r]$, $f(x_{r-1}) < f(x_r)$ because $f$ is increasing.
2. Multiplying by $h$ and summing over all $n$ strips yields $s_n < S_n$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [limit-proof, squeezing, bounding]
- **Source:** lesson-notes-sec-1

**Front:** How do the lower sum $s_n$ and upper sum $S_n$ behave as $n \to \infty$ for a continuous function on $[a, b]$?

**Hint:** Consider the limit of the strip width $h$ as $n$ grows infinitely large.

**Solution:**
**Answer:** Both $s_n$ and $S_n$ converge to the exact same limiting value, which defines $\int_a^b f(x)\,dx$.
1. As $n \to \infty$, strip width $h \to 0$.
2. The gap between lower and upper rectangles vanishes, squeezing the true area to a unique limit.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [geometric-integral, triangle, evaluation]
- **Source:** lesson-notes-sec-1

**Front:** Evaluate $\int_0^2 x\,dx$ using geometry rather than limits, and explain how it relates to the rectangle approximation concept.

**Hint:** Sketch $y = x$ from $x = 0$ to $x = 2$ and find the shape of the region under the line.

**Solution:**
**Answer:** $\int_0^2 x\,dx = 2$
1. The region bounded by $y = x$, $x = 0$, $x = 2$, and the $x$-axis is a right triangle.
2. Base = $2$, height = $2$. Area = $\frac{1}{2} \times 2 \times 2 = 2$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [bounding-estimate, exponential, integral]
- **Source:** lesson-notes-sec-1

**Front:** Without computing the exact antiderivative, establish upper and lower bounds for $\int_0^1 e^{x^2}\,dx$ using a single rectangle ($n = 1$).

**Hint:** Evaluate the minimum and maximum values of $f(x) = e^{x^2}$ on the interval $[0, 1]$, and multiply by interval width $1 - 0 = 1$.

**Solution:**
**Answer:** $1 < \int_0^1 e^{x^2}\,dx < e$
1. $f(x) = e^{x^2}$ is increasing on $[0, 1]$, with minimum $f(0) = 1$ and maximum $f(1) = e$.
2. With width $h = 1$, lower bound is $1 \times 1 = 1$ and upper bound is $1 \times e = e$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [ab-initio-evaluation, quadratic, limit-sum]
- **Source:** lesson-notes-sec-2

**Front:** When evaluating $\int_0^2 (x^2 + 1)\,dx$ by first principles, what is the exact expression inside the limit before taking $n \to \infty$?

**Hint:** Set up $h = \frac{2}{n}$, substitute $f\left(\frac{2r}{n}\right) = \frac{4r^2}{n^2} + 1$, and apply $\sum_{r=0}^{n-1} r^2 = \frac{(n-1)n(2n-1)}{6}$.

**Solution:**
**Answer:** $2\lim_{n \to \infty} \left[1 + \frac{2}{3}\left(1 - \frac{1}{n}\right)\left(2 - \frac{1}{n}\right)\right]$
1. Sum of $1$'s gives $n$, divided by $n$ gives $1$.
2. Sum of squares gives $\frac{4}{n^3} \cdot \frac{(n-1)n(2n-1)}{6} = \frac{2}{3}\left(1 - \frac{1}{n}\right)\left(2 - \frac{1}{n}\right)$.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [left-endpoint, right-endpoint, riemann-sum]
- **Source:** lesson-notes-sec-2

**Front:** Compare left-endpoint sampling $f(a + rh)$ versus right-endpoint sampling $f(a + rh)$ when setting up limit-of-a-sum integrals. Does the choice affect the final integral value?

**Hint:** Think about whether different approximation sequences converge to the same limit as $n \to \infty$.

**Solution:**
**Answer:** No, the choice does not affect the final integral value as long as $f$ is integrable.
1. Left and right endpoint sums represent different intermediate approximations for finite $n$.
2. As $n \to \infty$ and $h \to 0$, both converge to the identical definite integral value.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [definite-integral, indefinite-integral, difference]
- **Source:** lesson-notes-intro

**Front:** Contrast a definite integral $\int_a^b f(x)\,dx$ with an indefinite integral $\int f(x)\,dx$ in terms of their outputs and geometric meanings.

**Hint:** One produces a family of functions with a constant $+C$, while the other yields a specific number.

**Solution:**
**Answer:** A definite integral yields a fixed numerical value (area), whereas an indefinite integral yields a function family plus constant $C$.
1. Definite integral has limits $a$ and $b$; evaluation gives a scalar number.
2. Indefinite integral represents antiderivatives and requires $+C$.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, strip-width, multiplier]
- **Source:** lesson-notes-traps

**Front:** What is the most common student error regarding the factor $(b - a)$ when converting an ab-initio sum, and how do you avoid it?

**Hint:** Check what happens to the factor $\frac{b-a}{n}$ when factoring out $\frac{1}{n}$ from $h$.

**Solution:**
**Answer:** Forgetting to multiply the limit by $(b - a)$ when $b - a \neq 1$.
1. Subinterval width is $h = \frac{b-a}{n} = (b-a)\frac{1}{n}$.
2. When extracting $\frac{1}{n}$ inside the limit, the constant $(b-a)$ must remain outside the limit.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, index-range, sum-of-squares]
- **Source:** lesson-notes-traps

**Front:** When $r$ runs from $0$ to $n-1$, why is the sum of squares formula $\sum_{r=1}^{n-1} r^2 = \frac{(n-1)n(2n-1)}{6}$ used instead of the formula ending at $n$?

**Hint:** Look at the upper limit of the summation index when starting the left-endpoint sum at $r = 0$.

**Solution:**
**Answer:** Because the last term in the sum corresponds to $r = n - 1$, not $n$.
1. When $r = 0$, the term is $0^2$.
2. The summation ends at $r = n - 1$, so replace $n$ with $n - 1$ in the standard sum formula.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, constant-count, summation]
- **Source:** lesson-notes-traps

**Front:** When summing constant terms $1$ for $r$ from $0$ to $n-1$, how many terms are there in total, and what is their sum?

**Hint:** Count the number of integers from $0$ to $n-1$ inclusive.

**Solution:**
**Answer:** There are $n$ terms, so their sum is $n$.
1. Number of terms = $(\text{upper index}) - (\text{lower index}) + 1 = (n - 1) - 0 + 1 = n$.
2. Summing $1$ through $n$ terms gives $n \times 1 = n$.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visual-proof, lower-upper, asset]
- **Asset:** assets/upper-lower-sums.webp
- **Source:** lesson-notes-sec-1

**Front:** In the graphical representation of lower and upper sums (such as approximating $y = x^2$), what do the step-like outer and inner rectangles represent?

**Hint:** Examine how circumscribed and inscribed rectangles bound the curved area.

**Solution:**
**Answer:** They represent upper sums ($S_n$, circumscribed) and lower sums ($s_n$, inscribed) that bound the true area.
1. Inner rectangles lie entirely under the curve, giving $s_n$.
2. Outer rectangles overshoot the curve, giving $S_n$.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [convergence, riemann-sum, asset]
- **Asset:** assets/riemann-sum-convergence.webp
- **Source:** lesson-notes-sec-2

**Front:** What does the convergence diagram of Riemann sums illustrate as the partition count $n$ increases and strip width $h \to 0$?

**Hint:** Notice how different sample choices (left, right, min, max) converge.

**Solution:**
**Answer:** It illustrates that regardless of sample point choice, all Riemann approximations squeeze into the exact definite integral as $n \to \infty$.
1. As $h \to 0$, overestimates and underestimates converge.
2. The bounding interval collapses to a unique value: $\int_a^b f(x)\,dx$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-question, limit-integral, series]
- **Source:** lesson-notes-quick-check

**Front:** Evaluate $\lim_{n \to \infty} \left(\frac{1}{2n + 1} + \frac{1}{2n + 2} + \dots + \frac{1}{6n}\right)$ by converting it into a definite integral.

**Hint:** Rewrite the series with summation index $r$ from $1$ to $4n$, factor out $\frac{1}{n}$, and identify the integral limits.

**Solution:**
**Answer:** $\ln 3$
1. Express as $\lim_{n \to \infty} \sum_{r=1}^{4n} \frac{1}{n(2 + \frac{r}{n})}$.
2. Convert to $\int_0^4 \frac{dx}{2+x} = [\ln(2+x)]_0^4 = \ln 6 - \ln 2 = \ln 3$.
