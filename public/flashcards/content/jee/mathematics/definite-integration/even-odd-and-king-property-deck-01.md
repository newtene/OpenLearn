---
deckId: "jee-mathematics-definite-integration-even-odd-and-king-property-deck-01"
lessonId: "jee-mathematics-definite-integration-even-odd-and-king-property"
title: "Even Odd Functions and King Property: Deck 1"
subject: "Mathematics"
chapter: "Definite Integration"
description: "Master even and odd function parity symmetry, Property P-4, the King Property, standard logarithmic integrals, and common integration traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** definite-integration, parity, even-function
- **Source:** notes

**Front:** What defines an **even function** $f(x)$ on a symmetric domain, and what is its geometric interpretation?

**Hint:** Think about reflection across the vertical axis and signed areas on $[-a, 0]$ versus $[0, a]$.

**Solution:**
**Answer:** A function $f(x)$ is even if $f(-x) = f(x)$ for all $x$ in its domain. Geometrically, its graph is symmetric about the $y$-axis, meaning the signed areas on the symmetric intervals $[-a, 0]$ and $[0, a]$ are equal.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** definite-integration, parity, odd-function
- **Source:** notes

**Front:** What defines an **odd function** $f(x)$ on a symmetric domain, and what is its geometric interpretation?

**Hint:** Consider how the function values change when $x$ is replaced by $-x$ and symmetry across the origin.

**Solution:**
**Answer:** A function $f(x)$ is odd if $f(-x) = -f(x)$ for all $x$ in its domain. Geometrically, its graph is symmetric about the origin, meaning the signed areas on $[-a, 0]$ and $[0, a]$ have equal magnitudes with opposite signs and cancel out.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** definite-integration, king-property, interval-reflection
- **Source:** notes

**Front:** What is the geometric intuition behind the **King Property** transformation $x \to a + b - x$ on the interval $[a, b]$?

**Hint:** Think about reflecting the variable of integration across the midpoint of the interval $[a, b]$.

**Solution:**
**Answer:** The substitution $x \to a + b - x$ reflects each point $x$ in $[a, b]$ across the midpoint $\frac{a+b}{2}$ of the interval. When $x = a$, the expression becomes $b$, and when $x = b$, it becomes $a$, reversing the integration limits which cancels with the differential negative sign to preserve the total integral value.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** definite-integration, parity, property-p4
- **Source:** notes

**Front:** State **Property P-4** for integrating any integrable function $f(x)$ over symmetric limits $[-a, a]$ without assuming parity.

**Hint:** Express $\int_{-a}^{a} f(x)\,dx$ as a single integral from $0$ to $a$ combining $f(x)$ and $f(-x)$.

**Solution:**
**Answer:** For any integrable function $f(x)$ on $[-a, a]$:
$$\int_{-a}^{a} f(x)\,dx = \int_{0}^{a} \bigl(f(x) + f(-x)\bigr)\,dx$$
This general form works even when $f(x)$ is neither purely even nor odd.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** definite-integration, parity, odd-function
- **Source:** notes

**Front:** What does Property P-4 state for an **odd function** $f(x)$ integrated over symmetric limits $[-a, a]$?

**Hint:** Use the condition $f(-x) = -f(x)$ in the general symmetric limits formula.

**Solution:**
**Answer:** If $f(x)$ is an odd function on $[-a, a]$, then $f(-x) = -f(x)$, so $f(x) + f(-x) = 0$. Therefore:
$$\int_{-a}^{a} f(x)\,dx = 0$$

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** definite-integration, parity, even-function
- **Source:** notes

**Front:** What does Property P-4 state for an **even function** $f(x)$ integrated over symmetric limits $[-a, a]$?

**Hint:** Use the condition $f(-x) = f(x)$ in the general symmetric limits formula.

**Solution:**
**Answer:** If $f(x)$ is an even function on $[-a, a]$, then $f(-x) = f(x)$, so $f(x) + f(-x) = 2f(x)$. Therefore:
$$\int_{-a}^{a} f(x)\,dx = 2\int_{0}^{a} f(x)\,dx$$

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** definite-integration, king-property
- **Source:** notes

**Front:** State the **King Property** formula for a definite integral with lower limit $0$ and upper limit $a$.

**Hint:** Replace $x$ with $a - x$ inside the integral.

**Solution:**
**Answer:** For any integrable function $f(x)$ on $[0, a]$:
$$\int_{0}^{a} f(x)\,dx = \int_{0}^{a} f(a - x)\,dx$$

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** definite-integration, logarithmic-integrals, standard-result
- **Source:** notes

**Front:** State the standard memorized JEE result for the definite integral $\int_{0}^{\pi/2} \ln(\sin x)\,dx$.

**Hint:** It involves $\pi$, $2$, and a natural logarithm.

**Solution:**
**Answer:** The standard result is:
$$\int_{0}^{\pi/2} \ln(\sin x)\,dx = \int_{0}^{\pi/2} \ln(\cos x)\,dx = -\frac{\pi}{2}\ln 2$$

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** definite-integration, parity, proof
- **Source:** notes

**Front:** Outline the step-by-step derivation for splitting $\int_{-a}^{a} f(x)\,dx$ into $\int_{-a}^{0} f(x)\,dx + \int_{0}^{a} f(x)\,dx$ using the substitution $x = -t$.

**Hint:** Substitute $x = -t$ in the negative half-interval integral and adjust limits from $-a$ to $0$.

**Solution:**
**Answer:** 
1. Split the domain at $0$: $\int_{-a}^{a} f(x)\,dx = \int_{-a}^{0} f(x)\,dx + \int_{0}^{a} f(x)\,dx$.
2. In the first integral, let $x = -t$, so $dx = -dt$. When $x$ goes from $-a$ to $0$, $t$ goes from $a$ to $0$.
3. This transforms $\int_{-a}^{0} f(x)\,dx$ into $-\int_{a}^{0} f(-t)\,dt = \int_{0}^{a} f(-x)\,dx$, yielding $\int_{0}^{a} \bigl(f(x) + f(-x)\bigr)\,dx$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** definite-integration, king-property, proof
- **Source:** notes

**Front:** Outline the step-by-step proof of the general King Property $\int_{a}^{b} f(x)\,dx = \int_{a}^{b} f(a + b - x)\,dx$.

**Hint:** Use the linear substitution $x = a + b - t$.

**Solution:**
**Answer:**
1. Let $I = \int_{a}^{b} f(x)\,dx$.
2. Substitute $x = a + b - t$, giving $dx = -dt$.
3. Change limits: when $x = a$, $t = b$; when $x = b$, $t = a$.
4. Evaluate: $\int_{b}^{a} f(a + b - t)(-dt) = \int_{a}^{b} f(a + b - x)\,dx$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** definite-integration, parity, trigonometric-integrals
- **Source:** notes

**Front:** Evaluate $\int_{-\pi/2}^{\pi/2} \cos x \, dx$ using Property P-4.

**Hint:** Test the parity of $\cos(-x)$.

**Solution:**
**Answer:**
1. Check parity: $f(x) = \cos x$, so $f(-x) = \cos(-x) = \cos x$ (even function).
2. Apply Property P-4: $2\int_{0}^{\pi/2} \cos x \, dx$.
3. Evaluate: $2[\sin x]_{0}^{\pi/2} = 2(1 - 0) = 2$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** definite-integration, parity, logarithmic-integrals
- **Source:** notes

**Front:** Evaluate $\int_{-1}^{1} \ln\left(\frac{2-x}{2+x}\right) dx$ by checking domain and parity.

**Hint:** Use $\ln(1/u) = -\ln u$ after replacing $x$ with $-x$.

**Solution:**
**Answer:**
1. Domain check: For $x \in [-1, 1]$, $\frac{2-x}{2+x} > 0$.
2. Parity check: $f(-x) = \ln\left(\frac{2+x}{2-x}\right) = -\ln\left(\frac{2-x}{2+x}\right) = -f(x)$ (odd function).
3. By Property P-4 on symmetric interval $[-1, 1]$, the integral is $0$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** definite-integration, king-property, standard-identities
- **Source:** notes

**Front:** Evaluate $I = \int_{0}^{\pi/2} \frac{\sqrt{\sin x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx$ using the King Property.

**Hint:** Apply $x \to \frac{\pi}{2} - x$ and add $I + I$.

**Solution:**
**Answer:**
1. Apply King Property: $I = \int_{0}^{\pi/2} \frac{\sqrt{\cos x}}{\sqrt{\cos x} + \sqrt{\sin x}}\,dx$.
2. Add both expressions: $2I = \int_{0}^{\pi/2} \frac{\sqrt{\sin x} + \sqrt{\cos x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx = \int_{0}^{\pi/2} 1\,dx = \frac{\pi}{2}$.
3. Solve for $I$: $I = \frac{\pi}{4}$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** definite-integration, parity, exponential-integrals
- **Source:** notes

**Front:** Evaluate $\int_{-1}^{1} \frac{3^x + 3^{-x}}{1 + 3^x}\,dx$ using Property P-4 general form.

**Hint:** Combine $f(x) + f(-x)$ and simplify by multiplying numerator and denominator of the reflected term by $3^x$.

**Solution:**
**Answer:**
1. Use general form: $\int_{0}^{1} \left(\frac{3^x + 3^{-x}}{1 + 3^x} + \frac{3^{-x} + 3^x}{1 + 3^{-x}}\right) dx$.
2. Simplify second fraction to $\frac{3^x(3^x + 3^{-x})}{3^x + 1}$.
3. Combine to get $\int_{0}^{1} (3^x + 3^{-x})\,dx = \left[\frac{3^x - 3^{-x}}{\ln 3}\right]_{0}^{1} = \frac{8}{3\ln 3}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** definite-integration, property-p4, king-property
- **Source:** notes

**Front:** Compare when to apply **Property P-4** versus the **King Property (P-5)**.

**Hint:** Look at the structure of the limits of integration.

**Solution:**
**Answer:**
1. **Property P-4** is used specifically when the limits of integration are symmetric around zero (i.e., $[-a, a]$) to exploit function parity.
2. **King Property (P-5)** is used for general limits $[a, b]$ (especially $[0, a]$) where shifting the variable via $a + b - x$ simplifies denominators or cancels terms.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** definite-integration, parity, product-rules
- **Source:** notes

**Front:** What are the parity rules when multiplying two functions $g(x)$ and $h(x)$ (Even vs. Odd)?

**Hint:** Think of even as $+1$ and odd as $-1$.

**Solution:**
**Answer:**
1. $\text{Even} \times \text{Even} = \text{Even}$ ($f(-x) = f(x)$).
2. $\text{Odd} \times \text{Odd} = \text{Even}$ ($f(-x) = f(x)$).
3. $\text{Odd} \times \text{Even} = \text{Odd}$ ($f(-x) = -f(x)$).

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** definite-integration, parity, common-mistakes
- **Source:** notes

**Front:** What is the common trap when evaluating $\int_{-1}^{2} x^3\,dx$ using odd parity?

**Hint:** Check whether the limits of integration are symmetric around zero.

**Solution:**
**Answer:**
1. **Trap:** Claiming the integral is $0$ because $x^3$ is an odd function.
2. **Correction:** Odd symmetry property only applies on symmetric limits $[-a, a]$. Here the interval is $[-1, 2]$, so you must split it: $\int_{-1}^{1} x^3\,dx + \int_{1}^{2} x^3\,dx = 0 + \left[\frac{x^4}{4}\right]_{1}^{2} = \frac{15}{4}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** definite-integration, logarithmic-integrals, common-mistakes
- **Source:** notes

**Front:** What is the common sign trap when evaluating $\int_{0}^{\pi/2} \ln(\sin x)\,dx$?

**Hint:** Consider the range of $\sin x$ on $(0, \frac{\pi}{2})$ and the sign of its logarithm.

**Solution:**
**Answer:**
1. **Trap:** Forgetting the negative sign and writing $+\frac{\pi}{2}\ln 2$.
2. **Correction:** On $(0, \frac{\pi}{2})$, $0 < \sin x < 1$, so $\ln(\sin x)$ is strictly negative. The integral must be negative: $-\frac{\pi}{2}\ln 2$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** definite-integration, parity, geometry
- **Source:** notes
- **Asset:** assets/odd-function-x3.webp

**Front:** How does the graph of an odd function like $y = x^3$ illustrate why $\int_{-a}^{a} f(x)\,dx = 0$?

**Hint:** Examine the signed areas on $[-a, 0]$ and $[0, a]$.

**Solution:**
**Answer:**
1. An odd function is symmetric about the origin, so the graph below the $x$-axis on $[-a, 0]$ is an inverted mirror image of the graph above the $x$-axis on $[0, a]$.
2. Consequently, the negative signed area on $[-a, 0]$ exactly cancels the positive signed area on $[0, a]$, summing to zero.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** definite-integration, parity, practice
- **Source:** notes

**Front:** Evaluate $\int_{-\pi/3}^{\pi/3} x^5 \cos x \, dx$.

**Hint:** Test the parity of the product of $x^5$ and $\cos x$ on the symmetric interval $[-\frac{\pi}{3}, \frac{\pi}{3}]$.

**Solution:**
**Answer:**
1. Let $f(x) = x^5 \cos x$. Since $x^5$ is odd and $\cos x$ is even, their product is odd: $f(-x) = (-x)^5 \cos(-x) = -x^5 \cos x = -f(x)$.
2. Since the limits $\left[-\frac{\pi}{3}, \frac{\pi}{3}\right]$ are symmetric around zero and $f(x)$ is odd, Property P-4 gives $\int_{-\pi/3}^{\pi/3} x^5 \cos x \, dx = 0$.
