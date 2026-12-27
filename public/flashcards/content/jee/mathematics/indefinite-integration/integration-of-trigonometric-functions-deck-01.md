---
deckId: "jee-mathematics-indefinite-integration-integration-of-trigonometric-functions-deck-01"
lessonId: "jee-mathematics-indefinite-integration-integration-of-trigonometric-functions"
title: "Integration of Trigonometric Functions: Powers and Combinations"
subject: "Mathematics"
chapter: "Indefinite Integration"
description: "Master strategic transformations, exponent parity rules for sine and cosine powers, and negative even sum reductions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trigonometric-integration, substitution, parity]
- **Source:** lesson notes introduction section

**Front:** What is the central strategic goal when integrating products of powers of sine and cosine like $\int \sin^m x \cos^n x\,dx$?

**Hint:** Think about converting a tangled trigonometric product into a polynomial or rational function using standard substitutions.

**Solution:** **Answer:** The goal is to use trigonometric identities or strategic substitutions ($\sin x = t$, $\cos x = t$, or $\tan x = t$) to transform the integrand into a simple polynomial or rational expression in $t$ that can be integrated directly.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-integration, basic-integrals]
- **Source:** lesson notes prerequisites section

**Front:** What is the standard indefinite integral of $\sec x$, and what is its logarithmic form?

**Hint:** Recall the multiplier trick involving $\sec x + \tan x$.

**Solution:** **Answer:** $\int \sec x\,dx = \ln|\sec x + \tan x| + C$ (or $-\ln|\sec x - \tan x| + C$ or $\ln\left|\tan\left(\frac{x}{2} + \frac{\pi}{4}\right)\right| + C$).

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-integration, power-reduction]
- **Source:** lesson notes section 1 (Case I)

**Front:** What multiple-angle identities are used to reduce even powers of sine and cosine ($\sin^2 x$ and $\cos^2 x$)?

**Hint:** Express squared trigonometric functions in terms of double-angle cosines.

**Solution:** **Answer:** $\sin^2 x = \frac{1 - \cos 2x}{2}$ and $\cos^2 x = \frac{1 + \cos 2x}{2}$. These power-reduction formulas are essential when both $m$ and $n$ are even integers.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-integration, multiple-angles]
- **Source:** lesson notes section 1 (Case I)

**Front:** What is the expansion and power-reduction identity for $\cos^3 \theta$ derived from triple-angle formulas?

**Hint:** Start from $\cos 3\theta = 4\cos^3 \theta - 3\cos\theta$.

**Solution:** **Answer:** $\cos^3 \theta = \frac{\cos 3\theta + 3\cos\theta}{4}$. Similarly, for sine, $\sin^3 \theta = \frac{3\sin\theta - \sin 3\theta}{4}$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [trigonometric-integration, substitution, odd-power]
- **Source:** lesson notes section 1 (Case I, Example 1)

**Front:** When evaluating $\int \sin^3 x \cos^5 x\,dx$, why is substituting $\cos x = t$ (the even-powered term) advantageous?

**Hint:** Consider what happens when you peel off one factor from the odd power to pair with $dx$.

**Solution:** **Answer:** Peeling off one $\sin x$ factor pairs with $dx$ to give $-\dt$ (since $\cos x = t$), and converting the remaining $\sin^2 x = 1 - \cos^2 x = 1 - t^2$ leaves a polynomial in $t$, avoiding fractional exponents or complex expansions.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-integration, odd-power]
- **Source:** lesson notes section 1 (Example 1)

**Front:** Evaluate $\int \sin^3 x \cos^5 x\,dx$ using the substitution $\cos x = t$.

**Hint:** Substitute $\sin^2 x = 1 - t^2$ and $\sin x\,dx = -dt$.

**Solution:** **Answer:** $\frac{\cos^8 x}{8} - \frac{\cos^6 x}{6} + C$. (Expanding $-\int (1 - t^2)t^5\,dt = \int (t^7 - t^5)\,dt$).

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [trigonometric-integration, substitution-parity]
- **Source:** lesson notes section 1 (Case I)

**Front:** In $\int \sin^m x \cos^n x\,dx$, what substitution strategy should be employed when (1) one exponent is odd, and (2) both exponents are odd?

**Hint:** Look at the parity of $m$ and $n$.

**Solution:** **Answer:** (1) If one exponent is odd, substitute for the term with the **even** power. (2) If both exponents are odd, substitute for **either** (usually the higher power to simplify algebra).

---

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trigonometric-integration, even-powers-trap]
- **Source:** lesson notes common mistakes

**Front:** Why does attempting the substitution $\sin x = t$ fail directly on $\int \sin^2 x \cos^4 x\,dx$?

**Hint:** Check what happens to the remaining $\cos^3 x\,dx$ term.

**Solution:** **Answer:** It leaves $\cos^3 x\,dx = \cos^2 x(\cos x\,dx) = (1 - t^2)^{3/2}\,dt$, introducing an awkward fractional power radical. When both powers are even, multiple-angle cosine identities must be used instead.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [trigonometric-integration, negative-even-sum]
- **Source:** lesson notes section 1 (Case II)

**Front:** For $\int \sin^m x \cos^n x\,dx$, what substitution rule applies when $m + n$ is a negative even integer (e.g., $m+n = -4$)?

**Hint:** Divide numerator and denominator by $\cos^{-(m+n)} x$ and express in terms of $\tan x$ and $\sec x$.

**Solution:** **Answer:** When $m+n = -2k$ ($k \in \mathbb{N}$), divide by $\cos^{2k} x$ to obtain $\tan^m x \sec^{2k} x\,dx$. Rewriting $\sec^{2k-2} x = (1 + \tan^2 x)^{k-1}$, use the substitution **$\tan x = t$**.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-integration, negative-even-sum]
- **Source:** lesson notes section 1 (Example 3)

**Front:** Evaluate $\int \frac{\sqrt{\sin x}}{\cos^{9/2} x}\,dx$.

**Hint:** Recognize that $m = \frac{1}{2}$ and $n = -\frac{9}{2}$, so $m+n = -4$. Divide by $\cos^4 x$ and put $\tan x = t$.

**Solution:** **Answer:** $\frac{2}{3}\tan^{3/2} x + \frac{2}{7}\tan^{7/2} x + C$. (Integral reduces to $\int \sqrt{t}(1 + t^2)\,dt$).

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [trigonometric-integration, homogeneous-denominator]
- **Source:** lesson notes section 2

**Front:** What is the defining structural characteristic of integrals of the form $\int \frac{dx}{a\sin^2 x + b\sin x\cos x + c\cos^2 x}$?

**Hint:** Look at the degree of each term in the denominator.

**Solution:** **Answer:** Every term in the denominator is of degree 2 in $\sin x$ and $\cos x$ (treating constants $a$ as $a(\sin^2 x + \cos^2 x)$).

---

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [trigonometric-integration, substitution, tan-x]
- **Source:** lesson notes section 2 proof

**Front:** What algebraic manipulation is performed on both the numerator and denominator of $\int \frac{dx}{a\sin^2 x + b\sin x\cos x + c\cos^2 x}$ before substituting $\tan x = t$?

**Hint:** Think about dividing by $\cos^2 x$.

**Solution:** **Answer:** Divide both numerator and denominator by $\cos^2 x$ (assuming $\cos x \neq 0$). The numerator becomes $\sec^2 x\,dx = dt$, and the denominator becomes a quadratic expression in $\tan x$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-integration, homogeneous-denominator]
- **Source:** lesson notes section 2 (Example 4)

**Front:** Evaluate $\int \frac{dx}{2 + \sin^2 x}$.

**Hint:** Divide Nr and Dr by $\cos^2 x$, rewrite $2 = 2(\sec^2 x) = 2(1 + \tan^2 x)$, and put $\sqrt{3}\tan x = t$.

**Solution:** **Answer:** $\frac{1}{\sqrt{6}} \tan^{-1}\left(\frac{\sqrt{3}\tan x}{\sqrt{2}}\right) + C$.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trigonometric-integration, constant-term-trap]
- **Source:** lesson notes common mistakes

**Front:** What common mistake occurs when dividing $\int \frac{dx}{a + b\sin^2 x}$ by $\cos^2 x$?

**Hint:** Check how the constant term $a$ transforms.

**Solution:** **Answer:** Forgetting to multiply $a$ by $\sec^2 x = 1 + \tan^2 x$. The constant $a$ must become $a(1 + \tan^2 x)$ in the denominator.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [trigonometric-integration, flowchart]
- **Source:** lesson notes introduction flowchart

**Front:** According to the integration strategy flowchart, what method should be applied when an integrand has the form $\frac{1}{a\sin^2 x + b\sin x\cos x + c\cos^2 x}$?

**Hint:** Check the divisor used for numerator and denominator.

**Solution:** **Answer:** Divide numerator and denominator by $\cos^2 x$ and substitute $\tan x = t$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-integration, half-angle]
- **Source:** lesson notes section 3

**Front:** What are the Weierstrass half-angle substitution formulas for $\sin x$, $\cos x$, and $dx$ in terms of $t = \tan\left(\frac{x}{2}\right)$?

**Hint:** Express double angles in terms of $\tan(x/2)$ and differentiate $x = 2\tan^{-1}t$.

**Solution:** **Answer:** $\sin x = \frac{2t}{1 + t^2}$, $\cos x = \frac{1 - t^2}{1 + t^2}$, and $dx = \frac{2\,dt}{1 + t^2}$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-integration, half-angle-substitution]
- **Source:** lesson notes section 3 (Example 7)

**Front:** Evaluate $\int \frac{dx}{3\sin x + 4\cos x}$ using the half-angle substitution $t = \tan\left(\frac{x}{2}\right)$.

**Hint:** The transformed integral is $\int \frac{2\,dt}{4 + 6t - 4t^2} = \frac{1}{5}\ln\left|\frac{1 + 2t}{4 - 2t}\right| + C$.

**Solution:** **Answer:** $\frac{1}{5} \ln\left|\frac{1 + 2\tan(x/2)}{4 - 2\tan(x/2)}\right| + C$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [trigonometric-integration, substitution-comparison]
- **Source:** lesson notes common mistakes

**Front:** Why should you avoid using the half-angle substitution $\tan\left(\frac{x}{2}\right) = t$ for integrals of the form $\int \frac{dx}{a + b\sin^2 x}$?

**Hint:** Consider the degree of the resulting rational function in $t$.

**Solution:** **Answer:** Using $\tan(x/2) = t$ turns $\sin^2 x$ into a degree-4 rational expression over $(1+t^2)^2$, whereas dividing by $\cos^2 x$ and putting $\tan x = t$ yields a much simpler quadratic integral $\int \frac{dt}{A t^2 + B}$.

---

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [trigonometric-integration, linear-ratio]
- **Source:** lesson notes section 4

**Front:** When evaluating $\int \frac{p\sin x + q\cos x + r}{a\sin x + b\cos x + c}\,dx$, what identity is used to split the numerator into three manageable parts?

**Hint:** Express the numerator as a linear combination of the denominator, its derivative, and a constant $n$.

**Solution:** **Answer:** $\text{Numerator} = l(\text{Denominator}) + m\frac{d}{dx}(\text{Denominator}) + n$, where $l, m, n$ are constants determined by comparing coefficients.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [trigonometric-integration, exam-question]
- **Source:** lesson notes quick check & quiz integration-of-trigonometric-functions.quiz.json

**Front:** If $\int \frac{dx}{3\sin x + 4\cos x} = \frac{1}{k}\ln\left|\frac{1 + 2\tan(x/2)}{4 - 2\tan(x/2)}\right| + C$, what is the exact numerical value of $k$?

**Hint:** Apply the half-angle substitution $t = \tan(x/2)$ and evaluate the logarithmic coefficient resulting from partial fractions.

**Solution:** **Answer:** $k = 5$. (The integral evaluates to $\frac{1}{5}\ln\left|\frac{1 + 2\tan(x/2)}{4 - 2\tan(x/2)}\right| + C$).
