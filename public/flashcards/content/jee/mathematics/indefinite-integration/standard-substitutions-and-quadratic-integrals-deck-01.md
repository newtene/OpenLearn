---
deckId: "jee-mathematics-indefinite-integration-standard-substitutions-and-quadratic-integrals-deck-01"
lessonId: "jee-mathematics-indefinite-integration-standard-substitutions-and-quadratic-integrals"
title: "Standard Substitutions and Quadratic Integrals - Deck 1: Fundamental Substitutions and Proofs"
subject: "Mathematics"
chapter: "Indefinite Integration"
description: "Covers fundamental trigonometric substitutions, geometric intuition, right-triangle geometry, and derivations for standard forms like 1/(a^2+x^2) and 1/sqrt(a^2-x^2)."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trig-substitution, rationale, radicals]
- **Source:** lesson-intro

**Front:** Why does an algebraic radical like $\sqrt{a^2 - x^2}$ fail to split under basic algebraic expansion, and what geometric perspective makes trigonometric substitution natural?

**Hint:** Think about whether $\sqrt{a^2 - x^2}$ equals $a - x$, and consider the Pythagorean theorem.

**Solution:**
**Answer:** Algebraic radicals do not split because $\sqrt{a^2 - x^2} \neq a - x$. Geometrically, if $x$ is viewed as a leg of a right triangle with hypotenuse $a$, setting $x = a\sin\theta$ leverages the Pythagorean identity $\sin^2\theta + \cos^2\theta = 1$ to collapse the two terms into a single squared term $a^2\cos^2\theta$, eliminating the square root.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [substitution, table, sin-theta]
- **Source:** standard-substitutions-table

**Front:** When an integrand contains the expression $\sqrt{a^2 - x^2}$ or $\frac{1}{a^2 - x^2}$ (with $a > 0$), what is the standard trigonometric substitution and its corresponding domain constraint?

**Hint:** Recall the identity $1 - \sin^2\theta = \cos^2\theta$.

**Solution:**
**Answer:** The standard substitution is $x = a\sin\theta$ (or $x = a\cos\theta$), with domain restriction $|x| \le a$ and $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ (or $[0, \pi]$ for cosine) to ensure the square root is real and single-valued.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [substitution, table, tan-theta]
- **Source:** standard-substitutions-table

**Front:** For integrands containing $a^2 + x^2$ or $\sqrt{a^2 + x^2}$, what is the standard substitution and which fundamental identity collapses the expression?

**Hint:** Think of the relationship between tangent and secant squared.

**Solution:**
**Answer:** The standard substitution is $x = a\tan\theta$ (or $x = a\cot\theta$). The fundamental identity used is $1 + \tan^2\theta = \sec^2\theta$, which simplifies $\sqrt{a^2 + a^2\tan^2\theta}$ to $a\sec\theta$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [substitution, table, sec-theta]
- **Source:** standard-substitutions-table

**Front:** What standard substitution is used for integrands containing $x^2 - a^2$ or $\sqrt{x^2 - a^2}$, and what is the required domain of $x$?

**Hint:** The expression requires $x^2 \ge a^2$.

**Solution:**
**Answer:** The substitution is $x = a\sec\theta$ (or $x = a\csc\theta$), requiring $|x| \ge a$. The identity $\sec^2\theta - 1 = \tan^2\theta$ collapses $\sqrt{x^2 - a^2}$ to $a\tan\theta$.

---

## Card 5
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [triangle, geometry, visualization]
- **Source:** case-1-sine

**Front:** In the substitution $x = a\sin\theta$ for $\sqrt{a^2 - x^2}$, if the hypotenuse of the reference right triangle is $a$ and the opposite side is $x$, what is the length of the adjacent side and how does $\cos\theta$ relate to the radical?

**Hint:** Apply the Pythagorean theorem to the triangle legs.

**Solution:**
**Answer:** The adjacent side is $\sqrt{a^2 - x^2}$. Since $\cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}} = \frac{\sqrt{a^2 - x^2}}{a}$, we obtain $\sqrt{a^2 - x^2} = a\cos\theta$ (assuming $\cos\theta \ge 0$).

---

## Card 6
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [triangle, tangent, geometry]
- **Source:** case-2-tangent

**Front:** For the substitution $x = a\tan\theta$ used with $\sqrt{a^2 + x^2}$, if the legs of the right triangle are $x$ and $a$, what does the hypotenuse represent and what is $\sec\theta$?

**Hint:** Hypotenuse is the square root of the sum of squares of the legs.

**Solution:**
**Answer:** The hypotenuse represents $\sqrt{a^2 + x^2}$. Consequently, $\sec\theta = \frac{\text{hypotenuse}}{\text{adjacent}} = \frac{\sqrt{a^2 + x^2}}{a}$, which yields $\sqrt{a^2 + x^2} = a\sec\theta$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [proof, tan-integral, formula-1]
- **Source:** formula-1-proof

**Front:** Show step-by-step how the substitution $x = a\tan\theta$ proves that $\int \frac{dx}{a^2 + x^2} = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C$.

**Hint:** Substitute $dx = a\sec^2\theta\,d\theta$ and simplify the denominator using $1 + \tan^2\theta = \sec^2\theta$.

**Solution:**
**Answer:** 
1. Let $x = a\tan\theta \implies dx = a\sec^2\theta\,d\theta$.
2. Substitute into the integral: $\int \frac{a\sec^2\theta\,d\theta}{a^2 + a^2\tan^2\theta} = \int \frac{a\sec^2\theta\,d\theta}{a^2(1+\tan^2\theta)}$.
3. Since $1+\tan^2\theta = \sec^2\theta$, the integral becomes $\int \frac{a\sec^2\theta\,d\theta}{a^2\sec^2\theta} = \frac{1}{a}\int d\theta$.
4. Integrating gives $\frac{1}{a}\theta + C = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [proof, arcsin-integral, formula-4]
- **Source:** formula-4-proof

**Front:** Show how the substitution $x = a\sin\theta$ derives the standard integral formula $\int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\left(\frac{x}{a}\right) + C$.

**Hint:** Use $dx = a\cos\theta\,d\theta$ and $\sqrt{a^2 - a^2\sin^2\theta} = a\cos\theta$.

**Solution:**
**Answer:**
1. Let $x = a\sin\theta \implies dx = a\cos\theta\,d\theta$.
2. The denominator becomes $\sqrt{a^2 - a^2\sin^2\theta} = \sqrt{a^2(1-\sin^2\theta)} = a\cos\theta$ (for $\theta \in (-\frac{\pi}{2}, \frac{\pi}{2})$).
3. The integral evaluates to $\int \frac{a\cos\theta\,d\theta}{a\cos\theta} = \int d\theta = \theta + C$.
4. Back-substituting $\theta = \sin^{-1}\left(\frac{x}{a}\right)$ yields $\sin^{-1}\left(\frac{x}{a}\right) + C$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [fractional-substitution, double-angle, radical]
- **Source:** fractional-substitutions

**Front:** What standard substitution is used to rationalize the radical $\sqrt{\frac{a-x}{a+x}}$, and what trigonometric identity does it reduce to?

**Hint:** Think of the double-angle cosine formula for $\frac{1 - \cos 2\theta}{1 + \cos 2\theta}$.

**Solution:**
**Answer:** Substitute $x = a\cos 2\theta$ (or $x = a\cos\theta$). This reduces the radical to $\sqrt{\frac{a - a\cos 2\theta}{a + a\cos 2\theta}} = \sqrt{\frac{1 - \cos 2\theta}{1 + \cos 2\theta}} = \sqrt{\tan^2\theta} = |\tan\theta|$.

---

## Card 10
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [two-root, interval, substitution]
- **Source:** fractional-substitutions-two-root

**Front:** For an integral containing $\sqrt{(x-\alpha)(\beta-x)}$ where $\alpha < x < \beta$, what trigonometric substitution is used, and how do $x - \alpha$ and $\beta - x$ simplify?

**Hint:** Express $x$ as a weighted average of $\alpha$ and $\beta$ using $\cos^2\theta$ and $\sin^2\theta$.

**Solution:**
**Answer:** Substitute $x = \alpha\cos^2\theta + \beta\sin^2\theta$. Then:
$x - \alpha = (\beta - \alpha)\sin^2\theta$ and $\beta - x = (\beta - \alpha)\cos^2\theta$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, substitution, tan-inverse]
- **Source:** example-1-double-angle

**Front:** When evaluating $I = \int \sqrt{\frac{1-x}{1+x}} \cdot \frac{1}{x}\,dx$ via $x = \cos 2\theta$, what does the differential $dx$ become and how does the integrand simplify before integration?

**Hint:** $dx = -2\sin 2\theta\,d\theta$, and $\sqrt{\frac{1-x}{1+x}} = \tan\theta$.

**Solution:**
**Answer:** 
1. $dx = -2\sin 2\theta\,d\theta = -4\sin\theta\cos\theta\,d\theta$.
2. The radical simplifies to $\tan\theta$.
3. The integrand becomes $\tan\theta \cdot \frac{-4\sin\theta\cos\theta}{\cos 2\theta} = \frac{-4\sin^2\theta}{\cos 2\theta}$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [partial-fractions, log-formulas, formulas-3-6]
- **Source:** standard-quadratic-integrals-comparison

**Front:** Compare the integration results for $\int \frac{dx}{a^2 - x^2}$ (Formula 3) and $\int \frac{dx}{x^2 - a^2}$ (Formula 6). What is the structural difference in their logarithmic arguments?

**Hint:** Check the numerator and denominator inside the absolute value for $a^2 - x^2$ versus $x^2 - a^2$.

**Solution:**
**Answer:** 
- $\int \frac{dx}{a^2 - x^2} = \frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right| + C$ (numerator has $a+x$, denominator has $a-x$).
- $\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C$ (numerator has $x-a$, denominator has $x+a$).

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, coefficient, sign-error]
- **Source:** standard-quadratic-integrals-traps

**Front:** A student writes $\int \frac{dx}{x^2 - 16} = \frac{1}{4}\ln\left|\frac{x-4}{x+4}\right| + C$. Identify the error in their coefficient.

**Hint:** Review Formula 6: $\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C$. Here $a = 4$.

**Solution:**
**Answer:** The student forgot the factor of $2$ in the denominator $2a$. Since $a = 4$, the coefficient must be $\frac{1}{2(4)} = \frac{1}{8}$, giving $\frac{1}{8}\ln\left|\frac{x-4}{x+4}\right| + C$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [log-integral, formulas-2-5, sqrt-quadratic]
- **Source:** formulas-2-and-5

**Front:** State the standard integral formulas for $\int \frac{dx}{\sqrt{x^2 + a^2}}$ (Formula 2) and $\int \frac{dx}{\sqrt{x^2 - a^2}}$ (Formula 5). What do both share in their logarithmic result?

**Hint:** Both involve $\ln\left|x + \sqrt{\dots}\right|$.

**Solution:**
**Answer:** 
- Formula 2: $\int \frac{dx}{\sqrt{x^2 + a^2}} = \ln\left|x + \sqrt{x^2 + a^2}\right| + C$.
- Formula 5: $\int \frac{dx}{\sqrt{x^2 - a^2}} = \ln\left|x + \sqrt{x^2 - a^2}\right| + C$.
Both share the structural form $\ln\left|x + \text{radical}\right| + C$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [flowchart, decision-tree, substitution-strategy]
- **Source:** mermaid-flowchart-strategy

**Front:** According to the standard substitution decision flowchart, when encountering a quadratic radical that does not fit a single sum/difference of squares ($a^2 \pm x^2$ or $x^2 - a^2$), what are the primary structural categories of subsequent substitutions?

**Hint:** Look at quotient radicals like $\sqrt{\frac{a-x}{a+x}}$ or two-factor products like $\sqrt{(x-\alpha)(\beta-x)}$.

**Solution:**
**Answer:** The flowchart branches to quotient and product forms of two linear factors, recommending $x = a\cos 2\theta$ for $\sqrt{\frac{a-x}{a+x}}$, $x = \alpha\cos^2\theta + \beta\sin^2\theta$ for bounded roots between $\alpha$ and $\beta$, or $x - \alpha = t^2$ to rationalize single linear radical factors.

---

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [self-test, mcq-style, tan-inverse]
- **Source:** quick-check-1

**Front:** Evaluate $\int \frac{dx}{x^2 + 9}$ using standard quadratic integral formulas.

**Hint:** Identify $a^2 = 9 \implies a = 3$, and apply Formula 1.

**Solution:**
**Answer:** $\frac{1}{3}\tan^{-1}\left(\frac{x}{3}\right) + C$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [self-test, arcsin, radical]
- **Source:** quick-check-2

**Front:** Evaluate $\int \frac{dx}{\sqrt{16 - x^2}}$ for $|x| < 4$.

**Hint:** Recognize this as Formula 4 with $a = 4$.

**Solution:**
**Answer:** $\sin^{-1}\left(\frac{x}{4}\right) + C$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trig-sub, substitution, integration-by-parts]
- **Source:** example-3-outline

**Front:** When evaluating a JEE-level radical integral like $\int \sqrt{\frac{3-x}{3+x}} \sin^{-1}\left(\frac{1}{\sqrt{6}}\sqrt{3-x}\right)\,dx$, what substitution simultaneously simplifies the outer radical and the inverse sine argument?

**Hint:** Let $3 - x = 6\sin^2\theta$ or use $x = 3\cos 2\theta$.

**Solution:**
**Answer:** Substituting $x = 3\cos 2\theta$ simplifies $\sqrt{\frac{3-x}{3+x}}$ to $\tan\theta$ and the inverse sine argument to $\sin^{-1}(\sin\theta) = \theta$, converting the integrand into a polynomial in $\theta$ multiplied by trigonometric functions solvable via integration by parts.

---

## Card 19
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [completing-the-square, quadratic, strategy]
- **Source:** completing-the-square-intro

**Front:** What is the mandatory three-step procedure for evaluating integrals of the form $\int \frac{dx}{ax^2 + bx + c}$ when the quadratic cannot be factored easily?

**Hint:** First factor out $a$, then complete the square, then apply a standard formula.

**Solution:**
**Answer:** 
1. Factor out coefficient $a$ from the quadratic expression.
2. Complete the square on the linear and quadratic terms inside: $x^2 + \frac{b}{a}x = \left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2}$.
3. Substitute $u = x + \frac{b}{2a}$ to reduce the integral to one of the six standard quadratic forms.

---

## Card 20
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [domain, arcsec, radical-domain]
- **Source:** domain-constraints-secant

**Front:** Why is the domain restriction $|x| \ge a$ strictly necessary when evaluating $\int \frac{dx}{x\sqrt{x^2 - a^2}}$ or using secant substitution $x = a\sec\theta$?

**Hint:** Consider the value inside the square root $\sqrt{x^2 - a^2}$ and the secant function range.

**Solution:**
**Answer:** If $|x| < a$, then $x^2 < a^2$, making $x^2 - a^2$ negative, which results in an imaginary value under the square root. Additionally, $\sec\theta = \frac{x}{a}$, and since $|\sec\theta| \ge 1$ for all real $\theta$, we must have $|x| \ge a$.
