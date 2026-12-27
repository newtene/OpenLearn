---
deckId: "jee-mathematics-indefinite-integration-standard-substitutions-and-quadratic-integrals-deck-02"
lessonId: "jee-mathematics-indefinite-integration-standard-substitutions-and-quadratic-integrals"
title: "Standard Substitutions and Quadratic Integrals - Deck 2: Advanced Applications and Completing the Square"
subject: "Mathematics"
chapter: "Indefinite Integration"
description: "Covers advanced applications, completing the square on general quadratic denominators and radicals, trigonometric substitution in numerators, and two-root integrals."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [completing-the-square, quadratic, method]
- **Source:** completing-the-square-intro

**Front:** When faced with a general quadratic denominator $ax^2 + bx + c$, why is direct application of the six standard integral formulas impossible before completing the square?

**Hint:** Standard formulas require expressions of the form $u^2 \pm a^2$ or $a^2 - u^2$ without a linear $bx$ term.

**Solution:**
**Answer:** The standard integral formulas assume a pure squared variable term ($u^2$) combined with a constant ($a^2$). The presence of the linear term $bx$ prevents direct application because the expression cannot be matched to $u^2 \pm a^2$ until the linear and quadratic terms are grouped into a single squared binomial $(x + h)^2 \pm k^2$.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [completing-the-square, algebra, identity]
- **Source:** completing-the-square-formula

**Front:** Given a monic quadratic $x^2 + px + q$, what is the exact algebraic identity for completing the square, and what substitution is subsequently made?

**Hint:** Add and subtract $(p/2)^2$.

**Solution:**
**Answer:** The quadratic is rewritten as $x^2 + px + q = \left(x + \frac{p}{2}\right)^2 + \left(q - \frac{p^2}{4}\right)$. The subsequent substitution is $u = x + \frac{p}{2}$, so $du = dx$.

---

## Card 3
- **Type:** application
- **Difficulty:** easy
- **Tags:** [worked-example, tan-inverse, completing-the-square]
- **Source:** example-qdr-1

**Front:** In evaluating $\int \frac{dx}{x^2 + 4x + 13}$, how do you complete the square on the denominator, and which standard integral formula is applied?

**Hint:** $x^2 + 4x + 13 = (x+2)^2 + 3^2$.

**Solution:**
**Answer:** 
1. Complete the square: $x^2 + 4x + 13 = (x+2)^2 + 9 = (x+2)^2 + 3^2$.
2. Apply Formula 1 ($\int \frac{du}{u^2+a^2} = \frac{1}{a}\tan^{-1}\left(\frac{u}{a}\right) + C$) with $u = x+2$ and $a = 3$, yielding $\frac{1}{3}\tan^{-1}\left(\frac{x+2}{3}\right) + C$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, log-integral, fraction]
- **Source:** example-qdr-3

**Front:** When evaluating an integral with a linear numerator over a quadratic expression, such as $\int \frac{f'(x)}{f(x)}\,dx$ or splitting into logarithmic forms, what is the standard first step regarding the numerator?

**Hint:** Express the numerator as a constant multiple of the derivative of the denominator plus a constant remainder.

**Solution:**
**Answer:** Write the numerator as $\text{Numerator} = A \cdot \frac{d}{dx}(\text{Denominator}) + B$. This splits the integral into a logarithmic term ($\ln|f(x)|$) and a standard quadratic integral.

---

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [linear-over-root, splitting, radical]
- **Source:** linear-over-sqrt-quadratic

**Front:** For integrals of the form $\int \frac{px + q}{\sqrt{ax^2 + bx + c}}\,dx$, how is the numerator split to separate the integral into an algebraic radical part and a standard inverse hyperbolic/logarithmic form?

**Hint:** Derivative of $ax^2 + bx + c$ is $2ax + b$.

**Solution:**
**Answer:** Express the numerator $px + q$ as $A(2ax + b) + B$, where $A = \frac{p}{2a}$ and $B = q - \frac{pb}{2a}$. This splits the integral into $\int \frac{A(2ax+b)}{\sqrt{ax^2+bx+c}}\,dx + \int \frac{B}{\sqrt{ax^2+bx+c}}\,dx$, evaluating to $2A\sqrt{ax^2+bx+c} + B \int \frac{dx}{\sqrt{ax^2+bx+c}}$.

---

## Card 6
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, radical-integral, advanced]
- **Source:** example-qdr-5

**Front:** In evaluating $I = \int \frac{2x + 5}{\sqrt{x^2 + 2x + 10}}\,dx$, what are the values of $A$ and $B$ when writing the numerator $2x+5$ as $A(2x+2) + B$?

**Hint:** Derivative of $x^2 + 2x + 10$ is $2x + 2$. Match coefficients of $x$ and constants.

**Solution:**
**Answer:** 
1. Derivative of inner quadratic is $2x + 2$.
2. Set $2x + 5 = A(2x + 2) + B = 2Ax + (2A + B)$.
3. Comparing coefficients gives $2A = 2 \implies A = 1$, and $2A + B = 5 \implies 2(1) + B = 5 \implies B = 3$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [two-root-integral, worked-example, substitution]
- **Source:** example-qdr-6

**Front:** For $1 < x < 3$, evaluating $\int \frac{x}{\sqrt{(x-1)(3-x)}}\,dx$ uses the substitution $x = 1\cos^2\theta + 3\sin^2\theta$. What does the integral reduce to in terms of $\theta$?

**Hint:** Substitute $x = 1 + 2\sin^2\theta$, $dx = 4\sin\theta\cos\theta\,d\theta$, and $\sqrt{(x-1)(3-x)} = 2\sin\theta\cos\theta$.

**Solution:**
**Answer:** 
1. Numerator $x = 1 + 2\sin^2\theta$.
2. Denominator radical equals $2\sin\theta\cos\theta$.
3. $dx = 4\sin\theta\cos\theta\,d\theta$.
4. The integral becomes $\int \frac{(1 + 2\sin^2\theta)(4\sin\theta\cos\theta)}{2\sin\theta\cos\theta}\,d\theta = \int 2(1 + 2\sin^2\theta)\,d\theta = \int (4 - 2\cos 2\theta)\,d\theta$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [arcsin-vs-log, radical-denominators, comparison]
- **Source:** quadratic-radical-comparison

**Front:** Contrast the integration results of $\int \frac{dx}{\sqrt{a^2 - x^2}}$ versus $\int \frac{dx}{\sqrt{x^2 + a^2}}$. Which results in an inverse trigonometric function and which results in a logarithmic function?

**Hint:** Look at the sign between $x^2$ and $a^2$ inside the square root in the denominator.

**Solution:**
**Answer:** 
- $\int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\left(\frac{x}{a}\right) + C$ (inverse trigonometric function, valid when $a^2 - x^2 > 0$).
- $\int \frac{dx}{\sqrt{x^2 + a^2}} = \ln\left|x + \sqrt{x^2 + a^2}\right| + C$ (logarithmic function, valid for all real $x$).

---

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, negative-coefficient, completing-the-square]
- **Source:** negative-coefficient-trap

**Front:** When completing the square for a quadratic with a negative leading coefficient under a square root, such as $\sqrt{5 + 4x - x^2}$, what is the correct first grouping step before completing the square?

**Hint:** Factor out the negative sign from all terms containing $x$.

**Solution:**
**Answer:** Factor out $-1$ from the $x$ terms: $5 - (x^2 - 4x)$. Then complete the square inside the parenthesis: $5 - [(x-2)^2 - 4] = 9 - (x-2)^2 = 3^2 - (x-2)^2$, avoiding sign errors.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trig-substitution, sine-substitution, standard-form]
- **Source:** quadratic-forms-summary

**Front:** What standard substitution evaluates $\int \sqrt{a^2 - x^2}\,dx$ (without a denominator)?

**Hint:** Use $x = a\sin\theta$ and the half-angle identity for $\cos^2\theta$.

**Solution:**
**Answer:** Substitute $x = a\sin\theta \implies dx = a\cos\theta\,d\theta$. The integral becomes $\int a^2\cos^2\theta\,d\theta = \frac{a^2}{2}\int (1 + \cos 2\theta)\,d\theta = \frac{a^2}{2}\left(\theta + \frac{\sin 2\theta}{2}\right) + C$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trig-substitution, secant-substitution, standard-form]
- **Source:** quadratic-forms-summary-2

**Front:** What standard substitution evaluates $\int \sqrt{x^2 + a^2}\,dx$, and what standard integral must be solved during the process?

**Hint:** Use $x = a\tan\theta$ and integrate $\sec^3\theta$.

**Solution:**
**Answer:** Substitute $x = a\tan\theta \implies dx = a\sec^2\theta\,d\theta$. The integral becomes $a^2\int \sec^3\theta\,d\theta$, which is evaluated using integration by parts to yield $\frac{x}{2}\sqrt{x^2+a^2} + \frac{a^2}{2}\ln\left|x+\sqrt{x^2+a^2}\right| + C$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, substitution, sine-sub]
- **Source:** example-qdr-4

**Front:** When evaluating $\int \frac{dx}{\sqrt{9x - x^2}}$, completing the square on $9x - x^2$ yields $\left(\frac{9}{2}\right)^2 - \left(x - \frac{9}{2}\right)^2$. What standard integral formula is applied?

**Hint:** Match $\int \frac{du}{\sqrt{a^2 - u^2}}$.

**Solution:**
**Answer:** Apply Formula 4 ($\int \frac{du}{\sqrt{a^2 - u^2}} = \sin^{-1}\left(\frac{u}{a}\right) + C$) with $u = x - \frac{9}{2}$ and $a = \frac{9}{2}$, yielding $\sin^{-1}\left(\frac{2x-9}{9}\right) + C$.

---

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [flowchart, quadratic-reduction, steps]
- **Source:** completing-the-square-flowchart

**Front:** According to integration workflow principles, what is the precise order of operations when integrating a rational function with a quadratic denominator $ax^2 + bx + c$?

**Hint:** Check factorization first, then derivatives, then completing the square.

**Solution:**
**Answer:** 
1. Check if the denominator factors into distinct linear factors (use partial fractions).
2. Check if the numerator is the derivative of the denominator (use $\ln|f(x)|$).
3. If neither applies, complete the square and apply one of the standard quadratic formulas (Formula 1, 3, or 6).

---

## Card 14
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [self-test, mcq-style, tan-inverse-quadratic]
- **Source:** quick-check-qdr-1

**Front:** Evaluate $\int \frac{dx}{x^2 + 4x + 13}$ (from MCQ option analysis).

**Hint:** Denominator is $(x+2)^2 + 3^2$.

**Solution:**
**Answer:** $\frac{1}{3}\tan^{-1}\left(\frac{x+2}{3}\right) + C$.

---

## Card 15
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [self-test, mcq-style, log-substitution]
- **Source:** quick-check-qdr-3

**Front:** Evaluate $\int \frac{\cos x}{\sin^2 x - 9}\,dx$.

**Hint:** Substitute $t = \sin x$ and apply Formula 6 with $a = 3$.

**Solution:**
**Answer:** $\frac{1}{6}\ln\left|\frac{\sin x - 3}{\sin x + 3}\right| + C$.

---

## Card 16
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [self-test, mcq-style, radical-splitting]
- **Source:** quick-check-qdr-5

**Front:** Evaluate $\int \frac{2x + 5}{\sqrt{x^2 + 2x + 10}}\,dx$.

**Hint:** Split numerator into $1(2x+2) + 3$ and integrate each term.

**Solution:**
**Answer:** $2\sqrt{x^2+2x+10} + 3\ln\left|(x+1) + \sqrt{x^2+2x+10}\right| + C$.

---

## Card 17
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [standard-integrals-summary, table, reference]
- **Source:** six-standard-integrals-summary

**Front:** List the three standard quadratic integral formulas involving reciprocals without square roots (Formulas 1, 3, and 6).

**Hint:** Denominators are $a^2+x^2$, $a^2-x^2$, and $x^2-a^2$.

**Solution:**
**Answer:** 
1. $\int \frac{dx}{a^2 + x^2} = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C$.
2. $\int \frac{dx}{a^2 - x^2} = \frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right| + C$.
3. $\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C$.

---

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [standard-integrals-summary, table, reference-radicals]
- **Source:** six-standard-integrals-summary-radicals

**Front:** List the three standard quadratic integral formulas involving square roots in the denominator (Formulas 2, 4, and 5).

**Hint:** Radicals are $\sqrt{x^2+a^2}$, $\sqrt{a^2-x^2}$, and $\sqrt{x^2-a^2}$.

**Solution:**
**Answer:**
1. $\int \frac{dx}{\sqrt{x^2 + a^2}} = \ln\left|x + \sqrt{x^2 + a^2}\right| + C$.
2. $\int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\left(\frac{x}{a}\right) + C$.
3. $\int \frac{dx}{\sqrt{x^2 - a^2}} = \ln\left|x + \sqrt{x^2 - a^2}\right| + C$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, integration-constant, domain-intervals]
- **Source:** integration-constant-domain-trap

**Front:** When evaluating $\int \frac{dx}{x^2 - a^2}$ as $\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C$, why must the domain be restricted to intervals where $|x| > a$, and what happens if you cross $x = a$ or $x = -a$?

**Hint:** The logarithmic argument becomes undefined or negative across the vertical asymptotes at $x = \pm a$.

**Solution:**
**Answer:** The integrand has vertical asymptotes at $x = a$ and $x = -a$. The antiderivative is valid only on connected intervals where $|x| > a$ (i.e., $(a, \infty)$, $(-\infty, -a)$, or $(-a, a)$). Crossing $x = \pm a$ jumps across a discontinuity where the integral diverges.

---

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [advanced-problem, substitution, jee-advanced]
- **Source:** advanced-integration-strategy

**Front:** In JEE Advanced problems combining trigonometric substitutions with inverse trigonometric functions (e.g., $\int \sqrt{\frac{3-x}{3+x}} \sin^{-1}\left(\frac{\sqrt{3-x}}{\sqrt{6}}\right)\,dx$), what is the key conceptual role of the substitution $x = 3\cos 2\theta$?

**Hint:** It simultaneously eliminates the algebraic radical and unmasks the inverse function via compositional identity.

**Solution:**
**Answer:** The substitution $x = 3\cos 2\theta$ exploits trigonometric identities to transform the algebraic radical into a simple trigonometric ratio ($\tan\theta$) and converts the inverse trigonometric function into its argument variable ($\theta$), converting a non-elementary-looking expression into a standard polynomial-trigonometric product solvable by integration by parts.
