---
deckId: "jee-mathematics-indefinite-integration-integration-by-substitution-deck-02"
lessonId: "jee-mathematics-indefinite-integration-integration-by-substitution"
title: "Integration by Substitution: Trigonometric & Advanced Transformations"
subject: "Mathematics"
chapter: "Indefinite Integration"
description: "Covers trigonometric integrals (tan, cot, sec, cosec), shifted sine products, algebraic splitting, and advanced JEE-level substitution techniques."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definition, trigonometric-integrals, substitution]
- **Source:** integration-by-substitution.md

**Front:** How is the integral of $\cot x$ evaluated using the method of substitution?

**Hint:** Express $\cot x$ as a ratio of $\cos x$ and $\sin x$, then let $t = \sin x$.

**Solution:**
**Answer:** $\int \cot x\,dx = \ln|\sin x| + C$
1. Write $\cot x = \frac{\cos x}{\sin x}$.
2. Put $t = \sin x \implies dt = \cos x\,dx$.
3. Integrate $\int \frac{dt}{t} = \ln|t| + C = \ln|\sin x| + C$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definition, trigonometric-integrals, substitution]
- **Source:** integration-by-substitution.md

**Front:** How is the integral of $\tan x$ evaluated using substitution?

**Hint:** Write $\tan x$ as $\frac{\sin x}{\cos x}$ and set $t = \cos x$.

**Solution:**
**Answer:** $\int \tan x\,dx = -\ln|\cos x| + C = \ln|\sec x| + C$
1. Write $\tan x = \frac{\sin x}{\cos x}$.
2. Put $t = \cos x \implies dt = -\sin x\,dx$.
3. Integrate $-\int \frac{dt}{t} = -\ln|\cos x| + C = \ln|\sec x| + C$.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, secant-integral, trigonometric]
- **Source:** integration-by-substitution.md

**Front:** State the standard integral formula for $\int \sec x\,dx$ and the algebraic trick used to derive it.

**Hint:** Multiply and divide $\sec x$ by $(\sec x + \tan x)$.

**Solution:**
**Answer:** $\int \sec x\,dx = \ln|\sec x + \tan x| + C$
1. Multiply and divide by $\sec x + \tan x$: $\int \frac{\sec x(\sec x + \tan x)}{\sec x + \tan x}\,dx$.
2. Put $t = \sec x + \tan x \implies dt = (\sec x \tan x + \sec^2 x)\,dx$.
3. Evaluate $\int \frac{dt}{t} = \ln|t| + C = \ln|\sec x + \tan x| + C$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, cosecant-integral, trigonometric]
- **Source:** integration-by-substitution.md

**Front:** State the standard integral formula for $\int \operatorname{cosec} x\,dx$ and the substitution trick used to evaluate it.

**Hint:** Multiply and divide by $(\cot x - \operatorname{cosec} x)$ and differentiate the denominator.

**Solution:**
**Answer:** $\int \operatorname{cosec} x\,dx = \ln|\cot x - \operatorname{cosec} x| + C = \ln\left|\tan\frac{x}{2}\right| + C$
1. Multiply and divide by $\cot x - \operatorname{cosec} x$: $\int \frac{\operatorname{cosec} x(\cot x - \operatorname{cosec} x)}{\cot x - \operatorname{cosec} x}\,dx$.
2. Put $t = \cot x - \operatorname{cosec} x \implies dt = \operatorname{cosec} x(\cot x - \operatorname{cosec} x)\,dx$.
3. Integrate $\int \frac{dt}{t} = \ln|t| + C = \ln|\cot x - \operatorname{cosec} x| + C$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, shifted-sines, trigonometric-product]
- **Source:** integration-by-substitution.md

**Front:** Outline the derivation of $\int \frac{dx}{\sin(x+a)\sin(x+b)}$ using trigonometric expansion.

**Hint:** Multiply and divide by $\sin(b - a)$ and write the numerator as $\sin((x+b) - (x+a))$.

**Solution:**
**Answer:** Shifted sines integration derivation
1. Multiply and divide by $\sin(b - a)$ and rewrite the numerator as $\sin\big((x+b) - (x+a)\big)$.
2. Expand using $\sin(A-B) = \sin A\cos B - \cos A\sin B$ to split into $\cot(x+a) - \cot(x+b)$ multiplied by $\frac{1}{\sin(b-a)}$.
3. Integrate each term using $\int \cot u\,du = \ln|\sin u| + C$ to obtain $\frac{1}{\sin(b-a)}\ln\left|\frac{\sin(x+a)}{\sin(x+b)}\right| + C$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, worked-example, trigonometric]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{\sqrt{\tan x}}{\sin 2x}\,dx$ where $\tan x > 0$.

**Hint:** Express $\sin 2x$ in terms of $\tan x$ using double angle identities.

**Solution:**
**Answer:** $\sqrt{\tan x} + C$
1. Use $\sin 2x = \frac{2\tan x}{1 + \tan^2 x} = \frac{2\tan x}{\sec^2 x}$ to rewrite the integral as $\frac{1}{2}\int \frac{\sec^2 x}{\sqrt{\tan x}}\,dx$.
2. Put $t = \tan x \implies dt = \sec^2 x\,dx$.
3. Evaluate $\frac{1}{2}\int t^{-1/2}\,dt = \sqrt{t} + C = \sqrt{\tan x} + C$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, algebraic-splitting, substitution]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{2x^3}{1 + x^2}\,dx$.

**Hint:** Put $t = 1 + x^2$ and express $x^2$ in terms of $t$.

**Solution:**
**Answer:** $(1 + x^2) - \ln(1 + x^2) + C$
1. Let $t = 1 + x^2 \implies 2x\,dx = dt$ and $x^2 = t - 1$.
2. Rewrite the integral as $\int \frac{t - 1}{t}\,dt = \int \left(1 - \frac{1}{t}\right)dt$.
3. Integrate term by term to get $t - \ln|t| + C$, then substitute back $t = 1 + x^2$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, jee-level, double-substitution]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{x^2 - 1}{(x^4 + 3x^2 + 1)\tan^{-1}\left(x + \frac{1}{x}\right)}\,dx$ for $x \neq 0$.

**Hint:** Divide numerator and denominator by $x^2$ and perform two successive substitutions ($t = x + 1/x$, then $u = \tan^{-1} t$).

**Solution:**
**Answer:** $\ln\left|\tan^{-1}\left(x + \frac{1}{x}\right)\right| + C$
1. Divide numerator and denominator by $x^2$ to get $\frac{(1 - 1/x^2)dx}{[(x + 1/x)^2 + 1]\tan^{-1}(x + 1/x)}$.
2. Let $t = x + 1/x \implies dt = (1 - 1/x^2)dx$, yielding $\int \frac{dt}{(t^2+1)\tan^{-1} t}$.
3. Let $u = \tan^{-1} t \implies du = \frac{dt}{t^2+1}$, giving $\int \frac{du}{u} = \ln|u| + C = \ln\left|\tan^{-1}\left(x + \frac{1}{x}\right)\right| + C$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, trigonometric-simplification, substitution]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{\cos^3 x}{\sin^2 x + \sin x}\,dx$.

**Hint:** Factor $\sin x$ in the denominator and express $\cos^3 x$ as $(1 - \sin^2 x)\cos x$.

**Solution:**
**Answer:** $\ln|\sin x| - \sin x + C$
1. Rewrite $\cos^3 x = (1 - \sin^2 x)\cos x = (1-\sin x)(1+\sin x)\cos x$, and denominator as $\sin x(1+\sin x)$.
2. Cancel $(1+\sin x)$ to get $\int \frac{1 - \sin x}{\sin x}\cos x\,dx$.
3. Put $t = \sin x \implies dt = \cos x\,dx$, giving $\int \left(\frac{1}{t}-1\right)dt = \ln|t| - t + C = \ln|\sin x| - \sin x + C$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, exponential-trig, substitution]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{e^{2x}(1 + 2x)}{\sin(x e^{2x})}\,dx$.

**Hint:** Differentiate the argument $x e^{2x}$ inside the sine function.

**Solution:**
**Answer:** $\ln\left|\tan\left(\frac{x e^{2x}}{2}\right)\right| + C$
1. Let $t = x e^{2x} \implies dt = e^{2x}(1 + 2x)\,dx$ by the product rule.
2. The integral becomes $\int \frac{dt}{\sin t} = \int \operatorname{cosec} t\,dt$.
3. Evaluate to $\ln\left|\tan\frac{t}{2}\right| + C$ and substitute back $t = x e^{2x}$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, double-angle, trigonometric]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{\cos 2x}{\cos x}\,dx$ for $\cos x \neq 0$.

**Hint:** Use the identity $\cos 2x = 2\cos^2 x - 1$ to simplify the fraction.

**Solution:**
**Answer:** $2\sin x - \ln|\sec x + \tan x| + C$
1. Rewrite $\frac{2\cos^2 x - 1}{\cos x} = 2\cos x - \sec x$.
2. Integrate term by term: $\int 2\cos x\,dx - \int \sec x\,dx$.
3. Result is $2\sin x - \ln|\sec x + \tan x| + C$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, logarithmic-substitution, cosecant]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \operatorname{cosec} x \ln(\cot x - \operatorname{cosec} x)\,dx$.

**Hint:** Set $t = \ln(\cot x - \operatorname{cosec} x)$ and differentiate.

**Solution:**
**Answer:** $\frac{(\ln(\cot x - \operatorname{cosec} x))^2}{2} + C$
1. Let $t = \ln(\cot x - \operatorname{cosec} x) \implies dt = \operatorname{cosec} x\,dx$.
2. The integral reduces to $\int t\,dt = \frac{t^2}{2} + C$.
3. Substitute back $t = \ln(\cot x - \operatorname{cosec} x)$ to get $\frac{(\ln(\cot x - \operatorname{cosec} x))^2}{2} + C$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, shifted-sines, worked-example]
- **Source:** integration-by-substitution.md

**Front:** Evaluate $\int \frac{dx}{\sin(x + 5)\sin(x + 8)}$.

**Hint:** Multiply and divide by $\sin(8 - 5) = \sin 3$ and expand the numerator as the difference of angles.

**Solution:**
**Answer:** $\frac{1}{\sin 3}\ln\left|\frac{\sin(x + 5)}{\sin(x + 8)}\right| + C$
1. Multiply and divide by $\sin 3$, writing $\sin 3 = \sin((x+8) - (x+5))$.
2. Expand to get $\frac{1}{\sin 3}\int (\cot(x+5) - \cot(x+8))dx$.
3. Integrating gives $\frac{1}{\sin 3}\big(\ln|\sin(x+5)| - \ln|\sin(x+8)|\big) + C = \frac{1}{\sin 3}\ln\left|\frac{\sin(x+5)}{\sin(x+8)}\right| + C$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, trigonometric-identities, integration]
- **Source:** integration-by-substitution.md

**Front:** Compare the integration strategies for $\int \tan x\,dx$ versus $\int \cot x\,dx$.

**Hint:** Consider the numerator and denominator expressions for both tangent and cotangent.

**Solution:**
**Answer:** Sine vs Cosine Denominator Substitution
1. For $\int \tan x\,dx = \int \frac{\sin x}{\cos x}\,dx$, the denominator is $\cos x$ and its derivative is $-\sin x$, yielding $-\ln|\cos x| + C = \ln|\sec x| + C$.
2. For $\int \cot x\,dx = \int \frac{\cos x}{\sin x}\,dx$, the denominator is $\sin x$ and its derivative is $\cos x$, yielding $\ln|\sin x| + C$.
3. Both rely on putting $t$ equal to the trigonometric function in the denominator.

---

## Card 15
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [comparison, secant-cosecant, integration-tricks]
- **Source:** integration-by-substitution.md

**Front:** Compare the algebraic multipliers used to evaluate $\int \sec x\,dx$ versus $\int \operatorname{cosec} x\,dx$.

**Hint:** Think about which binomial sums or differences produce the exact derivative of the denominator.

**Solution:**
**Answer:** Secant vs Cosecant Multipliers
1. For $\int \sec x\,dx$, multiply and divide by $(\sec x + \tan x)$, whose derivative is $\sec x(\tan x + \sec x)$.
2. For $\int \operatorname{cosec} x\,dx$, multiply and divide by $(\cot x - \operatorname{cosec} x)$, whose derivative is $\operatorname{cosec} x(\cot x - \operatorname{cosec} x)$.
3. Both convert the single trigonometric integrand into a derivative-over-function form ready for logarithmic integration.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, secant-integral, sign-error]
- **Source:** integration-by-substitution.md

**Front:** Identify the error: Claiming $\int \operatorname{cosec} x\,dx = \ln|\operatorname{cosec} x + \cot x| + C$ with a positive sign.

**Hint:** Differentiate $\operatorname{cosec} x + \cot x$ with respect to $x$.

**Solution:**
**Answer:** Incorrect sign in cosecant integral logarithm
1. $\frac{d}{dx}(\operatorname{cosec} x + \cot x) = -\operatorname{cosec} x\cot x - \operatorname{cosec}^2 x = -\operatorname{cosec} x(\operatorname{cosec} x + \cot x)$.
2. Thus $\int \operatorname{cosec} x\,dx = -\ln|\operatorname{cosec} x + \cot x| + C = \ln|\cot x - \operatorname{cosec} x| + C$. The positive sign version is incorrect.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, substitution-algebra, domain]
- **Source:** integration-by-substitution.md

**Front:** What is the risk when applying $\sqrt{\tan^2 x} = \tan x$ during trigonometric substitution without domain checks?

**Hint:** Square roots return non-negative values; $\tan x$ can be negative in quadrants II and IV.

**Solution:**
**Answer:** Ignoring sign changes for negative tangent intervals
1. $\sqrt{\tan^2 x} = |\tan x|$, not $\tan x$.
2. If $\tan x < 0$, substituting blindly without absolute value or interval restrictions ($\tan x > 0$) leads to sign errors in the antiderivative.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, asset-reference, secant-graph]
- **Source:** integration-by-substitution.md
- **Asset:** assets/integral-of-secant.webp

**Front:** What graphical feature of the antiderivative $\ln|\sec x + \tan x|$ is illustrated by the asset `assets/integral-of-secant.webp` alongside $\sec x$?

**Hint:** Observe vertical asymptotes of $\sec x$ and how the antiderivative behaves near those poles.

**Solution:**
**Answer:** Vertical asymptotes and monotonic growth
1. The secant function has vertical asymptotes where $\cos x = 0$ ($x = \frac{\pi}{2}, \frac{3\pi}{2}$, etc.).
2. The antiderivative $\ln|\sec x + \tan x|$ exhibits vertical asymptotes and logarithmic growth poles corresponding to the sign changes of $\sec x + \tan x$ across these boundaries.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, practice, trigonometric]
- **Source:** integration-by-substitution.quiz.json

**Front:** Evaluate $\int \frac{\sqrt{\tan x}}{\sin 2x}\,dx$ for $\tan x > 0$.

**Hint:** Rewrite $\sin 2x$ as $\frac{2\tan x}{\sec^2 x}$ and substitute $t = \tan x$.

**Solution:**
**Answer:** $\sqrt{\tan x} + C$
1. Rewrite using $\sin 2x = \frac{2\tan x}{\sec^2 x}$ to get $\frac{1}{2}\int \frac{\sec^2 x}{\sqrt{\tan x}}\,dx$.
2. Put $t = \tan x \implies dt = \sec^2 x\,dx$.
3. Integrate $\frac{1}{2}\int t^{-1/2}\,dt = \sqrt{t} + C = \sqrt{\tan x} + C$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, practice, shifted-cosines]
- **Source:** integration-by-substitution.quiz.json

**Front:** Evaluate $\int \frac{dx}{\cos(x + 2)\cos(x + 5)}$ using the angle-difference multiplier trick.

**Hint:** Multiply and divide by $\sin 3$, rewriting $\sin 3 = \sin((x+5)-(x+2))$.

**Solution:**
**Answer:** $\frac{1}{\sin 3}\ln\left|\frac{\cos(x + 2)}{\cos(x + 5)}\right| + C$
1. Multiply and divide by $\sin 3$, writing $\sin 3 = \sin((x+5)-(x+2)) = \sin(x+5)\cos(x+2) - \cos(x+5)\sin(x+2)$.
2. Split the fraction into $\frac{1}{\sin 3}\int \big(\tan(x+5) - \tan(x+2)\big)\,dx$.
3. Integrate to obtain $\frac{1}{\sin 3}\big(-\ln|\cos(x+5)| + \ln|\cos(x+2)|\big) + C = \frac{1}{\sin 3}\ln\left|\frac{\cos(x + 2)}{\cos(x + 5)}\right| + C$.
