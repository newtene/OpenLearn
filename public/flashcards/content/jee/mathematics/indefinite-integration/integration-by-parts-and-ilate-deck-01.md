---
deckId: "jee-mathematics-indefinite-integration-integration-by-parts-and-ilate-deck-01"
lessonId: "jee-mathematics-indefinite-integration-integration-by-parts-and-ilate"
title: "Integration by Parts and the ILATE Rule - Deck 1"
subject: "Mathematics"
chapter: "Indefinite Integration"
description: "Comprehensive 20-card deck covering the fundamentals, formula, proof, ILATE rule, standard applications, and advanced variations of Integration by Parts."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [integration-by-parts, product-rule, fundamentals]
- **Source:** lesson-intro

**Front:** What is the primary purpose of **Integration by Parts (IBP)** in indefinite integration, and how does it relate to differentiation?

**Hint:** Think about the calculus rule used for differentiating the product of two functions and how integration reverses differentiation operations.

**Solution:**
**Answer:** Integration by Parts is the integral counterpart of the product rule of differentiation. It allows us to integrate the product of two functions by transferring the derivative operator from one function to the other, transforming a difficult integral into a potentially simpler one.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [integration-by-parts, formula, core-identity]
- **Source:** lesson-formula

**Front:** State the standard formula for **Integration by Parts** for two differentiable functions $u$ and $v$ of $x$.

**Hint:** It expresses the integral of a product $u v$ as the product of $u$ and the integral of $v$, minus the integral of the derivative of $u$ times the integral of $v$.

**Solution:**
**Answer:** $\int u v \, dx = u \int v \, dx - \int \left[ \frac{du}{dx} \int v \, dx \right] dx$, or in function notation: $\int f(x)g(x) \, dx = f(x)\int g(x)\,dx - \int f'(x)\left(\int g(x)\,dx\right)dx$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ilate, priority-order, function-selection]
- **Source:** selection-rules

**Front:** What does the acronym **ILATE** stand for in the context of integration by parts, and what is its primary function?

**Hint:** It represents five classes of mathematical functions ordered by priority for choosing the first function ($u$).

**Solution:**
**Answer:** ILATE stands for Inverse trigonometric, Logarithmic, Algebraic, Trigonometric, and Exponential. Its primary function is to guide the priority order for choosing the first function ($u$) in integration by parts so that differentiating it simplifies the resulting integral.

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [ilate, priority-order, ranking]
- **Source:** selection-rules

**Front:** In the ILATE preference hierarchy, rank the five function types from highest priority (chosen as $u$ first) to lowest priority (chosen as $v$ last).

**Hint:** Inverse functions come first because their derivatives simplify algebraic expressions, while exponential functions come last because their integrals remain identical or proportional to themselves.

**Solution:**
**Answer:** 
1. **I**nverse trigonometric ($\sin^{-1} x$, etc.) — Highest
2. **L**ogarithmic ($\ln x$, etc.)
3. **A**lgebraic ($x^n$, constants)
4. **T**rigonometric ($\sin x$, $\cos x$, etc.)
5. **E**xponential ($e^x$, $a^x$) — Lowest

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [proof, product-rule, integration-by-parts]
- **Source:** proof-from-product-rule

**Front:** Outline the step-by-step derivation of the integration by parts formula starting from the product rule of differentiation.

**Hint:** Start with $\frac{d}{dx}[f(x)g(x)] = f(x)g'(x) + g(x)f'(x)$ and integrate both sides with respect to $x$.

**Solution:**
**Answer:** 
1. Start with the product rule: $\frac{d}{dx}[f(x)g(x)] = f(x)g'(x) + g(x)f'(x)$.
2. Integrate both sides with respect to $x$: $f(x)g(x) = \int f(x)g'(x)\,dx + \int g(x)f'(x)\,dx$.
3. Rearrange to isolate $\int f(x)g'(x)\,dx$: $\int f(x)g'(x)\,dx = f(x)g(x) - \int g(x)f'(x)\,dx$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [logarithmic-integral, standard-result, ibp]
- **Source:** example-2

**Front:** Evaluate the fundamental indefinite integral $\int \ln x \, dx$ for $x > 0$ using integration by parts.

**Hint:** Treat the integrand as a product of $\ln x$ and unity ($1$), taking $\ln x$ as the first function ($u$) and $1$ as the second function ($v$).

**Solution:**
**Answer:** $\int \ln x \, dx = x \ln x - x + C$. 
*Steps:* Write as $\int \ln x \cdot 1 \, dx$. Here $u = \ln x$, $v = 1$. $\int \ln x \cdot 1 \, dx = x \ln x - \int \frac{1}{x} \cdot x \, dx = x \ln x - \int 1 \, dx = x \ln x - x + C$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [algebraic-exponential, ibp, integration]
- **Source:** example-1

**Front:** Evaluate $\int x e^x \, dx$ using integration by parts.

**Hint:** Choose $x$ as the first function ($u$) and $e^x$ as the second function ($v$), noting that differentiating $x$ yields $1$.

**Solution:**
**Answer:** $x e^x - e^x + C$ (or $(x-1)e^x + C$).
*Steps:* 
1. Let $u = x$, $dv = e^x dx$. Then $du = dx$, $v = e^x$.
2. Apply formula: $\int x e^x \, dx = x e^x - \int e^x (1) \, dx = x e^x - e^x + C$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [algebraic-trigonometric, ibp, sine-cosine]
- **Source:** example-2

**Front:** Evaluate $\int x \cos 2x \, dx$ using integration by parts.

**Hint:** Select $x$ as the first function ($u$) and $\cos 2x$ as the second function ($v$). Remember that $\int \cos 2x \, dx = \frac{\sin 2x}{2}$.

**Solution:**
**Answer:** $\frac{x \sin 2x}{2} + \frac{\cos 2x}{4} + C$.
*Steps:*
1. $u = x$, $dv = \cos 2x \, dx \implies du = dx, v = \frac{\sin 2x}{2}$.
2. $\int x \cos 2x \, dx = \frac{x \sin 2x}{2} - \int \frac{\sin 2x}{2} \, dx = \frac{x \sin 2x}{2} + \frac{\cos 2x}{4} + C$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [repeated-ibp, quadratic-exponential, powers-of-x]
- **Source:** example-3

**Front:** Outline the strategy for evaluating $\int x^2 e^x \, dx$ and state its final evaluated result.

**Hint:** Each application of IBP reduces the power of $x$ by $1$. Since the highest power is $x^2$, you must apply IBP twice in succession.

**Solution:**
**Answer:** $x^2 e^x - 2x e^x + 2e^x + C$.
*Steps:*
1. First IBP ($u = x^2, v = e^x$): $x^2 e^x - \int 2x e^x \, dx$.
2. Second IBP ($u = 2x, v = e^x$): $x^2 e^x - 2[x e^x - e^x] + C = x^2 e^x - 2x e^x + 2e^x + C$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [algebraic-logarithmic, ilate, powers-of-x]
- **Source:** example-4

**Front:** Evaluate $\int x^4 \ln x \, dx$ for $x > 0$ using the ILATE selection rule.

**Hint:** According to ILATE, Logarithmic comes before Algebraic. Choose $\ln x$ as $u$ and $x^4$ as $dv$.

**Solution:**
**Answer:** $\frac{x^5}{5} \ln x - \frac{x^5}{25} + C$.
*Steps:*
1. $u = \ln x, dv = x^4 dx \implies du = \frac{1}{x}dx, v = \frac{x^5}{5}$.
2. $\frac{x^5}{5}\ln x - \int \frac{x^5}{5} \cdot \frac{1}{x}dx = \frac{x^5}{5}\ln x - \frac{1}{5}\frac{x^5}{5} + C = \frac{x^5}{5}\ln x - \frac{x^5}{25} + C$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ilate, function-selection, contrast]
- **Source:** selection-rules

**Front:** When evaluating $\int x \tan^{-1} x \, dx$, why must $\tan^{-1} x$ be chosen as the first function ($u$) rather than $x$?

**Hint:** Check the ILATE priority order and consider whether $\tan^{-1} x$ has a direct standard antiderivative easily available before integration by parts.

**Solution:**
**Answer:** 
1. In ILATE, Inverse trigonometric (**I**) has higher priority than Algebraic (**A**).
2. Furthermore, $\tan^{-1} x$ is not directly integrable in standard form; taking it as $u$ differentiates it into a rational algebraic expression $\frac{1}{1+x^2}$, which can be integrated easily alongside $\int x \, dx$.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, ilate-violation, integration-errors]
- **Source:** common-mistakes

**Front:** What common error occurs if you apply ILATE incorrectly by choosing an exponential function as the first function ($u$) when integrated with a polynomial?

**Hint:** Think about what happens to the power of the polynomial when you differentiate an exponential function versus when you integrate it.

**Solution:**
**Answer:** Choosing an exponential function as $u$ (e.g., $u = e^x$) and a polynomial as $dv$ (e.g., $dv = x^n dx$) causes the resulting integral $\int v \, du$ to contain $x^{n+1} e^x$, making the integral **more complex** and increasing the power of $x$ instead of reducing it.

---

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [standard-integral, exponential-trigonometric, cyclic-ibp]
- **Source:** exponential-trigonometric-forms

**Front:** State the standard formula for evaluating $\int e^{ax} \cos(bx) \, dx$ using cyclic integration by parts.

**Hint:** Applying IBP twice returns a multiple of the original integral on the right-hand side, which can then be algebraically transposed to solve for the integral.

**Solution:**
**Answer:** $\int e^{ax} \cos(bx) \, dx = \frac{e^{ax}}{a^2 + b^2} \left[ a \cos(bx) + b \sin(bx) \right] + C$.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [cyclic-ibp, exponential-trigonometric, algebraic-transposition]
- **Source:** cyclic-ibp-proof

**Front:** Explain the principle of **cyclic integration by parts** used for integrals like $\int e^x \sin x \, dx$.

**Hint:** After applying IBP twice, the original integral reappears on the right-hand side with a negative coefficient. Combine like terms.

**Solution:**
**Answer:**
1. Apply IBP once to $\int e^x \sin x \, dx$, obtaining terms involving $\int e^x \cos x \, dx$.
2. Apply IBP a second time to $\int e^x \cos x \, dx$, which yields the original integral $\int e^x \sin x \, dx$ back with a negative sign.
3. Transpose this term to the left-hand side and divide by the coefficient sum to solve explicitly without infinite loops.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [substitution-ibp, square-root, advanced-integration]
- **Source:** example-5

**Front:** Outline the evaluation strategy for $\int \cos(\sqrt{x}) \, dx$ for $x > 0$.

**Hint:** Direct integration by parts is complicated by the argument $\sqrt{x}$. Perform a preliminary substitution $t = \sqrt{x}$ first.

**Solution:**
**Answer:** $2\left[\sqrt{x}\sin\sqrt{x} + \cos\sqrt{x}\right] + C$.
*Steps:*
1. Substitute $t = \sqrt{x} \implies x = t^2 \implies dx = 2t \, dt$.
2. The integral transforms into $2 \int t \cos t \, dt$.
3. Apply IBP to $2 \int t \cos t \, dt$ to get $2(t \sin t + \cos t) + C$, then substitute back $t = \sqrt{x}$.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rational-trigonometric, numerator-manipulation, ibp]
- **Source:** example-6

**Front:** State the key algebraic manipulation required to evaluate $\int \frac{x}{1 + \sin x} \, dx$.

**Hint:** Multiply both the numerator and denominator by the conjugate $(1 - \sin x)$ to simplify the denominator using trigonometric identities.

**Solution:**
**Answer:** 
1. Multiply numerator and denominator by $(1 - \sin x)$ to get $\frac{x(1 - \sin x)}{\cos^2 x} = x \sec^2 x - x \sec x \tan x$.
2. Split into two integrals $\int x \sec^2 x \, dx - \int x \sec x \tan x \, dx$ and evaluate each using integration by parts.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometric-interpretation, areas, integration-by-parts]
- **Asset:** assets/integration-by-parts-areas.webp
- **Source:** geometric-view

**Front:** What geometric property of rectangles does the integration by parts formula $\int u \, dv = uv - \int v \, du$ represent graphically on a coordinate plane?

**Hint:** Consider the area of a rectangle with sides $u$ and $v$ divided into two complementary sub-regions by a curve mapping inverse functions.

**Solution:**
**Answer:** The total rectangular area $u \cdot v$ is partitioned into two complementary integral regions: one representing the area under the curve $\int u \, dv$ with respect to $v$, and the other representing $\int v \, du$ with respect to $u$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [constant-of-integration, definite-vs-indefinite, ibp-traps]
- **Source:** integration-traps

**Front:** When should the constant of integration ($C$) be added during repeated integration by parts, and what happens if you add intermediate constants at each step?

**Hint:** Indefinite integrals represent a family of functions. Adding constants prematurely can lead to redundant or algebraically unsimplified expressions.

**Solution:**
**Answer:** The constant of integration $C$ should be added only at the **very final step** after all integration operations (including any nested or secondary integrals) have been completely evaluated. Adding intermediate constants at each step creates redundant constants that simplify into a single arbitrary constant $C$ at the end.

---

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [substitution-vs-ibp, method-selection, strategy]
- **Source:** method-comparison

**Front:** How do you decide whether to use **Substitution** ($u$-substitution) versus **Integration by Parts** when given an integral of the form $\int x e^{x^2} \, dx$ versus $\int x e^x \, dx$?

**Hint:** Check if the derivative of the inner function is already present as a factor in the integrand.

**Solution:**
**Answer:** 
- For $\int x e^{x^2} \, dx$, the derivative of the exponent ($2x$) is present (up to a constant), so **Substitution** ($t = x^2$) is used.
- For $\int x e^x \, dx$, no such derivative factor matches the exponent's derivative, so **Integration by Parts** must be used.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, ilate, integration-by-parts]
- **Source:** lesson-quiz-adapt

**Front:** Which of the following correctly identifies the first function ($u$) and the method for evaluating $\int x^2 \ln x \, dx$ for $x > 0$?

**Options:**
A) $u = x^2$, using algebraic reduction  
B) $u = \ln x$, using ILATE and IBP  
C) $u = e^x$, using cyclic reduction  
D) $u = 1$, using direct integration  

**Hint:** Look at the ILATE rule and identify which function is logarithmic.

**Solution:**
**Answer:** B) $u = \ln x$, using ILATE and IBP.
*Explanation:* According to ILATE, Logarithmic (**L**) takes priority over Algebraic (**A**). Therefore, $u = \ln x$ and $dv = x^2 dx$ is the correct choice for integration by parts.
