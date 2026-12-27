---
deckId: "jee-mathematics-fundamentals-of-mathematics-fom-logarithmic-equations-deck-01"
lessonId: "jee-mathematics-fundamentals-of-mathematics-fom-logarithmic-equations"
title: "Logarithmic Equations - Deck 1: Foundations & Domain Restrictions"
subject: "Mathematics"
chapter: "Fundamentals of Mathematics (FOM)"
description: "Covers the fundamental definition of logarithmic equations, domain constraints, nested logarithm peeling, and property-based equation reduction."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [logarithmic-equations, definition, domain]
- **Source:** lesson notes

**Front:** What is the fundamental condition for a logarithmic equation $\log_{b(x)} A(x) = c$ to be meaningful in the real number system $\mathbb{R}$?

**Hint:** Consider what constraints apply to both the argument and the base of any real-valued logarithm.

**Solution:**
**Answer:** Three simultaneous conditions must hold: (1) Argument $A(x) > 0$, (2) Base $b(x) > 0$, and (3) Base $b(x) \neq 1$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [logarithmic-equations, exponential-conversion]
- **Source:** lesson notes

**Front:** How do you convert a basic logarithmic equation $\log_a f(x) = c$ (where $a > 0, a \neq 1$) into an equivalent algebraic or exponential equation?

**Hint:** Use the fundamental definition $\log_a N = x \iff a^x = N$.

**Solution:**
**Answer:** The logarithmic equation is equivalent to $f(x) = a^c$, provided that the domain restriction $f(x) > 0$ is satisfied.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, nested-logarithms]
- **Source:** lesson notes

**Front:** Explain the step-by-step method to solve a nested logarithmic equation of the form $\log_a\left(\log_b(f(x))\right) = c$.

**Hint:** Peel the logarithmic layers from the outside inward using exponential conversion.

**Solution:**
**Answer:** (1) Find the domain by requiring inner arguments and bases to be positive. (2) Apply exponential conversion to the outermost log: $\log_b(f(x)) = a^c$. (3) Apply exponential conversion again to the inner log: $f(x) = b^{a^c}$. (4) Check all domain constraints.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [logarithmic-equations, worked-example]
- **Source:** Example 1

**Front:** Solve for $x$: $\log_{1/2}\left(\log_2(2x)\right) = 1$.

**Hint:** First establish $x > 0$ and $2x > 1$, then peel the outer base-$1/2$ logarithm.

**Solution:**
**Answer:** (1) Outer conversion: $\log_2(2x) = (1/2)^1 = 1/2$. (2) Inner conversion: $2x = 2^{1/2} = \sqrt{2}$. (3) Solve for $x$: $x = \frac{\sqrt{2}}{2} = \frac{1}{\sqrt{2}}$. (4) Verify $x > 1/2$.

---

## Card 5
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, domain-errors]
- **Source:** lesson notes / common traps

**Front:** Why is solving $\log(x^2) = 2\log x$ by blindly replacing $\log(x^2)$ with $2\log x$ a dangerous trap in equations?

**Hint:** Check the domain of $\log(x^2)$ versus $2\log x$.

**Solution:**
**Answer:** $\log(x^2)$ is defined for all $x \neq 0$ (since $x^2 > 0$), whereas $2\log x$ is strictly restricted to $x > 0$. Using the identity without domain restriction introduces extraneous solutions or drops negative roots.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [logarithmic-equations, product-rule]
- **Source:** lesson notes

**Front:** State the product property of logarithms used to combine or expand log terms in equations, along with its domain requirements.

**Hint:** Relates the logarithm of a product to a sum of logarithms.

**Solution:**
**Answer:** $\log_a(mn) = \log_a m + \log_a n$, valid for $m > 0, n > 0, a > 0, a \neq 1$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [logarithmic-equations, quotient-rule]
- **Source:** lesson notes

**Front:** State the quotient property of logarithms used in logarithmic equations, along with its exact domain conditions.

**Hint:** Relates the logarithm of a fraction to a difference.

**Solution:**
**Answer:** $\log_a\left(\frac{m}{n}\right) = \log_a m - \log_a n$, valid for $m > 0, n > 0, a > 0, a \neq 1$.

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [logarithmic-equations, power-rule]
- **Source:** lesson notes

**Front:** State the power property of logarithms $\log_a(m^k) = k \log_a m$. When does this rule require absolute values on $m$?

**Hint:** Consider even versus odd exponents $k$.

**Solution:**
**Answer:** For any real $k$, when $m > 0$ the rule holds directly. If $m$ can be negative and $k$ is an even integer such that $m^k > 0$ is defined, $\log_a(m^k) = k \log_a|m|$ must be used to preserve the domain.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [logarithmic-equations, worked-example]
- **Source:** Example 2

**Front:** Solve for $x$: $\log(x^2) - \log(2x) = 3\log 3 - \log 6$.

**Hint:** Simplify using logarithm difference properties and equate arguments.

**Solution:**
**Answer:** (1) Domain requires $x > 0$. (2) Left side simplifies to $\log x - \log 2$. (3) Right side simplifies to $2\log 3 - \log 2 = \log 9 - \log 2$. (4) Equating gives $\log x = \log 9 \implies x = 9$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, base-change]
- **Source:** Quick Check 2

**Front:** How do you relate $\log_4 x$ to $\log_2 x$ using the base-power formula when solving equations?

**Hint:** Express $4$ as $2^2$ and use $\log_{a^k} m = \frac{1}{k}\log_a m$.

**Solution:**
**Answer:** Since $4 = 2^2$, $\log_4 x = \log_{2^2} x = \frac{1}{2}\log_2 x$. This allows linear combination of logarithmic terms with different bases.

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [logarithmic-equations, graphs, inverse]
- **Asset:** assets/log-exp-inverse.webp
- **Source:** lesson notes (Figure 1)

**Front:** What geometric relationship exists between the graphs of $y = b^x$ and $y = \log_b x$ ($b > 0, b \neq 1$), and what does this imply about their domains and ranges?

**Hint:** Consider reflection across the line $y = x$.

**Solution:**
**Answer:** They are symmetric (inverse functions) reflected across the line $y = x$. The domain of $y = b^x$ is $\mathbb{R}$ with range $(0, \infty)$, while the domain of $y = \log_b x$ is $(0, \infty)$ with range $\mathbb{R}$.

---

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, variable-base]
- **Source:** lesson notes

**Front:** What constraints must be verified when a logarithmic equation has a variable base $b(x)$, such as $\log_{x-1}(2x - 3) = 2$?

**Hint:** Think of the three core rules for any logarithm base.

**Solution:**
**Answer:** We must enforce: (1) Base > 0 ($b(x) > 0$), (2) Base $\neq 1$ ($b(x) \neq 1$), and (3) Argument > 0 ($A(x) > 0$). Any candidate root violating these must be rejected.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, variable-base-example]
- **Source:** Quick Check 3

**Front:** Solve for $x$: $\log_{x-2}(2x - 3) = 2$.

**Hint:** Convert to $2x - 3 = (x-2)^2$ and solve the quadratic, then check the base domain $x > 2, x \neq 3$.

**Solution:**
**Answer:** (1) $2x - 3 = (x-2)^2 \implies x^2 - 6x + 7 = 0$. (2) Roots are $x = 3 \pm \sqrt{2}$. (3) $3 - \sqrt{2} \approx 1.59$ violates base $x-2 > 0$. (4) Accepted solution is $x = 3 + \sqrt{2}$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, substitution]
- **Source:** Example 3

**Front:** When an equation contains repeating powers of logarithms like $(\log_5 x)^2$ and $\log_5 x$, what standard substitution simplifies the equation?

**Hint:** Let $t$ equal the logarithmic expression.

**Solution:**
**Answer:** Let $t = \log_5 x$ (with $x > 0$), transforming the equation into a polynomial or rational function in $t$.

---

## Card 15
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, cubic-factorisation]
- **Source:** Example 3

**Front:** Solve the substituted equation $t^2 + t + 1 = \frac{7}{t - 1}$ where $t = \log_5 x$.

**Hint:** Multiply by $t-1$ and use the algebraic difference of cubes identity $t^3 - 1 = (t-1)(t^2+t+1)$.

**Solution:**
**Answer:** (1) $(t-1)(t^2+t+1) = 7 \implies t^3 - 1 = 7 \implies t^3 = 8 \implies t = 2$. (2) The quadratic factor $t^2+t+4 > 0$ has no real roots. (3) Back-substitute $t = \log_5 x = 2 \implies x = 25$.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [logarithmic-equations, extraneous-roots]
- **Source:** lesson notes / common traps

**Front:** Why do students often fail when solving $\log_{x+1}(x^2 + x - 6)^2 = 4$? What crucial step is missed?

**Hint:** Check what happens when squaring arguments or failing to check base constraints.

**Solution:**
**Answer:** Students forget to check that the base $x+1 > 0$ and $x+1 \neq 1$. Candidate roots like $x = -7$ or $x = -5/2$ make the base negative and must be strictly rejected, leaving only $x = 1$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, nested-substitution]
- **Source:** Example 4

**Front:** How do you simplify $\log_{1/2}\left(\frac{3}{2} + \log_2 x\right)$ when combining terms with base $2$?

**Hint:** Use the base-power property $\log_{a^{-1}} M = -\log_a M$.

**Solution:**
**Answer:** Rewrite base $1/2$ as $2^{-1}$, which pulls out a negative sign: $\log_{2^{-1}}(M) = -\log_2 M$. Thus, $\log_{1/2}(A) = -\log_2 A$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, inequalities, domain]
- **Source:** lesson notes

**Front:** Compare the domain requirements of $\log_a(x - 1) + \log_a(x - 2)$ versus $\log_a\left((x - 1)(x - 2)\right)$. Are they identical?

**Hint:** Evaluate where each expression is defined in $\mathbb{R}$.

**Solution:**
**Answer:** No. $\log_a(x-1) + \log_a(x-2)$ requires $x > 1$ AND $x > 2$, yielding domain $x > 2$. Meanwhile, $\log_a((x-1)(x-2))$ allows $x < 1$ because the product of two negatives is positive. Domain simplification must be done on the *original* equation.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [logarithmic-equations, variable-exponents]
- **Source:** Common Mistakes Table

**Front:** In solving variable-base exponential equations like $f(x)^{g(x)} = f(x)^{h(x)}$, what are the three distinct cases that must be tested?

**Hint:** Think about when bases equal $1$, $0$, $-1$, or when exponents match.

**Solution:**
**Answer:** (1) Base $f(x) = 1$ (provided exponents are defined). (2) Base $f(x) = -1$ (provided exponents result in equal real values, usually integers). (3) Exponents are equal $g(x) = h(x)$ (provided $f(x) > 0$ and $f(x) \neq 1$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [logarithmic-equations, practice-mcq]
- **Source:** Adapted from quiz question lgeq-3

**Front:** What is the number of real solutions to the equation $2\log_2(\log_2 x) + \log_{1/2}\left(\frac{3}{2} + \log_2 x\right) = 1$?

**Hint:** Let $t = \log_2 x > 0$, convert base $1/2$ to base $2$, and solve the resulting quadratic in $t$.

**Solution:**
**Answer:** **Answer:** Exactly 1 real solution. Setting $t = \log_2 x > 0$, the equation reduces to $\frac{2t^2}{3/2 + t} = 2 \implies t^2 - 2t - 3 = 0$, giving $t = 3$ or $t = -1$. Rejecting $t = -1$ leaves $t = 3 \implies x = 8$.
