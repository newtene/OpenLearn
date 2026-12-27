---
deckId: "jee-mathematics-definite-integration-definite-integral-as-limit-of-sum-deck-02"
lessonId: "jee-mathematics-definite-integration-definite-integral-as-limit-of-sum"
title: "Definite Integral as the Limit of a Sum - Advanced Limits and JEE Series Conversions"
subject: "Mathematics"
chapter: "Definite Integration"
description: "Advanced techniques for converting infinite series and limits into definite integrals, trigonometric substitutions, and JEE-level problem solving."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [series-to-integral, riemann-sum, definition]
- **Source:** lesson-notes-sec-2

**Front:** What is the general recipe for converting an infinite limit of a sum $\lim_{n \to \infty} \frac{1}{n} \sum f\left(\frac{r}{n}\right)$ into a definite integral?

**Hint:** Identify what $\frac{r}{n}$, $\frac{1}{n}$, and the summation bounds $\sum$ map to in integral notation.

**Solution:**
**Answer:** Replace $\frac{r}{n} \to x$, $\frac{1}{n} \to dx$, $\lim \sum \to \int$, with limits determined by the lower and upper bounds of $\frac{r}{n}$ as $n \to \infty$.
1. Lower limit = $\lim_{n\to\infty} \frac{r_{start}}{n}$.
2. Upper limit = $\lim_{n\to\infty} \frac{r_{end}}{n}$.
3. Summand $\frac{1}{n} f\left(\frac{r}{n}\right)$ becomes $f(x)\,dx$.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [integral-conversion, limits, formula]
- **Source:** lesson-notes-sec-2

**Front:** Given a general sum $\lim_{n \to \infty} \sum_{r=1}^{pn} \frac{1}{n} f\left(\frac{r}{n}\right)$, what are the resulting lower and upper limits of integration?

**Hint:** Evaluate $\lim_{n\to\infty} \frac{1}{n}$ for the start and $\lim_{n\to\infty} \frac{pn}{n}$ for the end.

**Solution:**
**Answer:** Lower limit $0$, upper limit $p$.
1. At $r = 1$, $\lim_{n\to\infty} \frac{1}{n} = 0$.
2. At $r = pn$, $\lim_{n\to\infty} \frac{pn}{n} = p$.
3. Thus $\int_0^p f(x)\,dx$.

## Card 3
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [non-standard-limits, factoring, series]
- **Source:** lesson-notes-sec-2

**Front:** How do you handle a series where the denominator starts at $n + c$ (e.g., $\frac{1}{n+1} + \dots + \frac{1}{pn}$) rather than $r=1$?

**Hint:** Factor $n$ out of each denominator term to create an expression of the form $n(1 + \frac{r}{n})$.

**Solution:**
**Answer:** Rewrite each term as $\frac{1}{n(1 + \frac{r}{n})}$, shift indices or bounds, and factor out $\frac{1}{n}$.
1. Express terms with $r$ running from start to finish.
2. Extract $\frac{1}{n}$ outside the summation to match standard Riemann sum form.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-integral, secant, substitution]
- **Source:** lesson-notes-sec-2

**Front:** State the standard antiderivative for $\int x \sec^2(x^2)\,dx$ using substitution.

**Hint:** Let $t = x^2$, so $dt = 2x\,dx$.

**Solution:**
**Answer:** $\frac{1}{2}\tan(x^2) + C$
1. Put $t = x^2 \implies x\,dx = \frac{dt}{2}$.
2. Integral becomes $\frac{1}{2}\int \sec^2 t\,dt = \frac{1}{2}\tan t + C$.
3. Substitute back $t = x^2$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [logarithmic-integral, standard, formula]
- **Source:** lesson-notes-sec-2

**Front:** What is the definite integral $\int_0^3 \frac{dx}{1 + x}$?

**Hint:** Use the logarithmic antiderivative $\ln|1 + x|$ and evaluate from $0$ to $3$.

**Solution:**
**Answer:** $\ln 4$
1. Antiderivative is $\ln(1 + x)$.
2. Evaluate at upper limit: $\ln(1 + 3) = \ln 4$.
3. Subtract lower limit value: $\ln(1 + 0) = \ln 1 = 0$, giving $\ln 4 - 0 = \ln 4$.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [logarithmic-integral, shifted, formula]
- **Source:** lesson-notes-quick-check

**Front:** Evaluate the definite integral $\int_0^4 \frac{dx}{2 + x}$.

**Hint:** The antiderivative is $\ln|2 + x|$. Evaluate from $0$ to $4$ and use logarithm laws.

**Solution:**
**Answer:** $\ln 3$
1. Antiderivative is $\ln(2 + x)$.
2. Upper limit gives $\ln(2 + 4) = \ln 6$.
3. Lower limit gives $\ln(2 + 0) = \ln 2$.
4. $\ln 6 - \ln 2 = \ln\left(\frac{6}{2}\right) = \ln 3$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [limit-sum-derivation, algebraic-manipulation, jee]
- **Source:** lesson-notes-sec-2

**Front:** In evaluating $\lim_{n \to \infty} \left(\frac{1}{n} + \frac{1}{n+1} + \dots + \frac{1}{4n}\right)$, what are the exact summation index limits for $r$?

**Hint:** The denominator goes from $n + 0$ to $n + 3n$. What values does $r$ take?

**Solution:**
**Answer:** $r$ runs from $0$ to $3n$.
1. First term is $\frac{1}{n + 0}$, so $r = 0$.
2. Last term is $\frac{1}{n + 3n} = \frac{1}{4n}$, so $r = 3n$.

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [sec-squared-sum, substitution, limits]
- **Source:** lesson-notes-sec-2

**Front:** How do the integration limits change when evaluating $\lim_{n \to \infty} \sum_{r=1}^{n} \frac{r}{n^2}\sec^2\left(\frac{r^2}{n^2}\right)$ as a definite integral?

**Hint:** Substitute $\frac{r}{n} = x$ and compute limits for $r = 1$ and $r = n$ as $n \to \infty$.

**Solution:**
**Answer:** Lower limit is $0$ and upper limit is $1$.
1. For $r = 1$, $\lim_{n\to\infty} \frac{1}{n} = 0$.
2. For $r = n$, $\lim_{n\to\infty} \frac{n}{n} = 1$.
3. Resulting integral domain is $[0, 1]$.

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [jee-problem, series-limit, integration]
- **Source:** lesson-notes-sec-2

**Front:** Evaluate $\lim_{n \to \infty} \left(\frac{1}{n} + \frac{1}{n+1} + \dots + \frac{1}{4n}\right)$ completely.

**Hint:** Convert to $\int_0^3 \frac{dx}{1+x}$ and evaluate.

**Solution:**
**Answer:** $\ln 4$
1. Rewrite as $\int_0^3 \frac{dx}{1+x}$.
2. Integrate to get $[\ln(1+x)]_0^3$.
3. Compute $\ln(4) - \ln(1) = \ln 4$.

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [jee-problem, secant-integral, evaluation]
- **Source:** lesson-notes-sec-2

**Front:** Evaluate $\lim_{n \to \infty} \sum_{r=1}^{n} \frac{r}{n^2}\sec^2\left(\frac{r^2}{n^2}\right)$ completely.

**Hint:** Split $\frac{r}{n^2}$ into $\frac{1}{n} \cdot \frac{r}{n}$ to form $\int_0^1 x\sec^2(x^2)\,dx$, then use $t = x^2$.

**Solution:**
**Answer:** $\frac{\tan 1}{2}$
1. Integral is $\int_0^1 x\sec^2(x^2)\,dx = \frac{1}{2}\int_0^1 \sec^2 t\,dt$.
2. Evaluate $\frac{1}{2}[\tan t]_0^1 = \frac{\tan 1 - \tan 0}{2} = \frac{\tan 1}{2}$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [dummy-variable, substitution-consistency, application]
- **Source:** lesson-notes-sec-3

**Front:** When performing a substitution like $x^2 = t$ in a limit-of-a-sum derived integral, why is renaming the variable back to $x$ mathematically valid?

**Hint:** Recall the dummy variable property of definite integrals.

**Solution:**
**Answer:** Because the integration symbol is a dummy variable that disappears upon evaluating the definite limits.
1. $\int_0^1 f(t)\,dt$ and $\int_0^1 f(x)\,dx$ compute identical numerical areas.
2. Renaming the variable avoids confusion when writing final answers in standard notation.

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [series-summation, limit-of-sum, comparison]
- **Source:** lesson-notes-sec-2

**Front:** Contrast evaluating a series sum using finite algebraic formulas versus converting it via limit of a sum to a definite integral. When is integral conversion preferred?

**Hint:** Algebraic formulas work for powers like $k^2$ or $k^3$, but what about trigonometric or logarithmic terms?

**Solution:**
**Answer:** Integral conversion is preferred for complex, non-polynomial series where exact finite sum formulas do not exist.
1. Algebraic formulas ($k^2, k^3$) work for polynomial sums.
2. Series involving $\frac{1}{n+r}$ or $\sec^2(\frac{r^2}{n^2})$ require definite integration limits.

## Card 13
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [limits-comparison, lower-upper-bounds, integral]
- **Source:** lesson-notes-sec-2

**Front:** How do you determine whether the lower limit of a converted series integral is $0$ or another value like $1$ or $a$?

**Hint:** Look at the starting index value of $r$ in the summation and evaluate its limit divided by $n$ as $n \to \infty$.

**Solution:**
**Answer:** Evaluate $\lim_{n \to \infty} \frac{r_{start}}{n}$.
1. If $r$ starts at $1$ or $0$, lower limit is $0$.
2. If $r$ starts at a linear term like $cn$, lower limit becomes $c$.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, missing-factor, conversion]
- **Source:** lesson-notes-traps

**Front:** What mistake do students frequently make when converting $\sum \frac{1}{n + r}$ into an integral without factoring out $\frac{1}{n}$ first?

**Hint:** You need an explicit $\frac{1}{n}$ factor in the summand to represent $dx$.

**Solution:**
**Answer:** Forgetting to factor $n$ out of the denominator, leaving an incorrect expression without $\frac{1}{n}$ ($dx$).
1. The sum must be in the form $\frac{1}{n}\sum g(\frac{r}{n})$.
2. Without factoring $n$, the $dx$ differential is missing.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, upper-limit, scaling]
- **Source:** lesson-notes-traps

**Front:** In $\lim_{n \to \infty} \sum_{r=1}^{3n} \frac{1}{n+r}$, what is the error if a student sets the upper limit of integration to $1$ instead of $3$?

**Hint:** Calculate $\lim_{n\to\infty} \frac{r_{end}}{n}$ where $r_{end} = 3n$.

**Solution:**
**Answer:** Setting the upper limit to $1$ ignores the upper bound scaling factor $3n$.
1. The last index is $3n$, so $\lim_{n\to\infty} \frac{3n}{n} = 3$.
2. The correct upper limit is $3$, not $1$.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, substitution-limits, integration]
- **Source:** lesson-notes-traps

**Front:** When evaluating $\int_0^1 x \sec^2(x^2)\,dx$ with substitution $t = x^2$, what error occurs if the integration limits are not converted?

**Hint:** Limits $0$ and $1$ are for variable $x$, not variable $t$.

**Solution:**
**Answer:** Using $x$-limits ($0$ to $1$) directly for the $t$-integral without squaring them.
1. When $x = 1$, $t = 1^2 = 1$; when $x = 0$, $t = 0^2 = 0$.
2. Although $0^2 = 0$ and $1^2 = 1$ coincide here, for general limits $a$ and $b$, limits must be explicitly re-evaluated for $t$.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [riemann-sum, partition-limit, visualization]
- **Source:** lesson-notes-sec-2

**Front:** In visual representations of Riemann sum convergence, what happens to the step heights as the partition count $n \to \infty$?

**Hint:** Think about how granularity affects approximation error.

**Solution:**
**Answer:** The step heights smoothly merge into the continuous curve function $f(x)$.
1. Granularity decreases as $h \to 0$.
2. Discontinuous rectangular jumps transform into a smooth continuous integral area.

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limit-evaluation, logarithmic-result, application]
- **Source:** lesson-notes-quick-check

**Front:** What definite integral and final value correspond to $\lim_{n \to \infty} \left(\frac{1}{2n+1} + \frac{1}{2n+2} + \dots + \frac{1}{6n}\right)$?

**Hint:** Sum runs from $r = 1$ to $4n$ with denominator $2n + r$.

**Solution:**
**Answer:** Integral is $\int_0^4 \frac{dx}{2+x}$, evaluating to $\ln 3$.
1. Rewrite as $\sum_{r=1}^{4n} \frac{1}{n(2 + r/n)}$.
2. Integrates to $[\ln(2+x)]_0^4 = \ln 6 - \ln 2 = \ln 3$.

## Card 19
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [continuity, requirement, Riemann-integrability]
- **Source:** lesson-notes-intro

**Front:** What mathematical property must a function $f(x)$ possess on $[a, b]$ to guarantee that the limit of a sum converges to a unique definite integral?

**Hint:** Can discontinuous functions cause Riemann sums to fail convergence?

**Solution:**
**Answer:** Continuity (or Riemann integrability) on the closed interval $[a, b]$.
1. Continuous functions are guaranteed to be integrable.
2. Ensures left, right, upper, and lower sums all converge to the exact same limit.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-question, jee-advanced, integration-limit]
- **Source:** lesson-notes-sec-2

**Front:** Convert $\lim_{n \to \infty} \frac{1}{n} \sum_{r=1}^{n} e^{r/n}$ into a definite integral and evaluate its exact value.

**Hint:** This maps directly to $\int_0^1 e^x\,dx$.

**Solution:**
**Answer:** $e - 1$
1. Series converts to $\int_0^1 e^x\,dx$.
2. Antiderivative is $[e^x]_0^1 = e^1 - e^0 = e - 1$.
