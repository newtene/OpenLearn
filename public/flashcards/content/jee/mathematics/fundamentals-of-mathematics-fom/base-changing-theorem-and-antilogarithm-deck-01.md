---
deckId: "jee-mathematics-fundamentals-of-mathematics-fom-base-changing-theorem-and-antilogarithm-deck-01"
lessonId: "jee-mathematics-fundamentals-of-mathematics-fom-base-changing-theorem-and-antilogarithm"
title: "Base Changing Theorem and Logarithm Conversions Deck 1"
subject: "Mathematics"
chapter: "Fundamentals of Mathematics (FOM)"
description: "Master definitions, derivations, base changing theorem, reciprocal base property, and standard conversion identities for logarithms."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [logarithm, base-changing, foundations]
- **Source:** lesson-text

**Front:**
What is the core purpose of the Base Changing Theorem in logarithmic arithmetic?

**Hint:**
Think about currency conversion when comparing two different monetary units.

**Solution:**
**Answer:**
1. It allows expressing the logarithm of a number to any base in terms of logarithms to a common, convenient base (e.g., base $10$ or base $e$).
2. It provides a systematic bridge to evaluate mixed-base logarithmic expressions where direct simplification is impossible.
3. Formula: $\log_b m = \frac{\log_a m}{\log_a b}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [base-changing, formula, standard-identities]
- **Source:** lesson-text

**Front:**
State the general Base Changing Theorem formula along with all necessary domain restrictions on $a$, $b$, and $m$.

**Hint:**
Remember that bases must be positive and not equal to $1$, and arguments must be strictly positive.

**Solution:**
**Answer:**
1. Formula: $\log_b m = \frac{\log_a m}{\log_a b}$.
2. Restrictions: $a > 0$, $a \neq 1$, $b > 0$, $b \neq 1$, and $m > 0$.
3. The common base $a$ can be any valid positive real number different from $1$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, base-changing, proof]
- **Source:** lesson-text

**Front:**
Provide the step-by-step algebraic derivation of the Base Changing Theorem $\log_b m = \frac{\log_a m}{\log_a b}$.

**Hint:**
Set $x = \log_b m$, rewrite in exponential form, and take $\log_a$ of both sides.

**Solution:**
**Answer:**
1. Let $x = \log_b m$, which implies $b^x = m$ by definition.
2. Take logarithm to base $a$ on both sides: $\log_a(b^x) = \log_a m$.
3. Apply power property: $x \log_a b = \log_a m$.
4. Since $b \neq 1$, $\log_a b \neq 0$, so divide by $\log_a b$ to get $x = \frac{\log_a m}{\log_a b}$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [evaluation, base-changing, product-rule]
- **Source:** lesson-text

**Front:**
Evaluate the product $\log_2 5 \times \log_5 8$ using the Base Changing Theorem.

**Hint:**
Convert both logarithms to common base $10$ or $e$ and look for telescoping cancellation.

**Solution:**
**Answer:**
1. Rewrite using common base $10$: $\frac{\log 5}{\log 2} \times \frac{\log 8}{\log 5}$.
2. Cancel the common term $\log 5$ from numerator and denominator: $\frac{\log 8}{\log 2} = \log_2 8$.
3. Since $8 = 2^3$, evaluate $\log_2(2^3) = 3 \log_2 2 = 3$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [reciprocal-base, property, identities]
- **Source:** lesson-text

**Front:**
State the Reciprocal Base Property relating $\log_b a$ and $\log_a b$, and give its product form.

**Hint:**
Substitute $m = a$ into the standard Base Changing Theorem.

**Solution:**
**Answer:**
1. Setting $m = a$ in $\log_b m = \frac{\log_a m}{\log_a b}$ gives $\log_b a = \frac{1}{\log_a b}$.
2. Product form: $\log_b a \times \log_a b = 1$.
3. Valid for all $a, b > 0$ and $a, b \neq 1$. Swapping base and argument inverts the logarithm.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, common-log, natural-log]
- **Source:** lesson-text

**Front:**
Compare common logarithms ($\log_{10} x$) and natural logarithms ($\ln x$), stating their base and primary domain of application.

**Hint:**
Think about scientific calculations versus calculus and theoretical analysis.

**Solution:**
**Answer:**
1. **Common Logarithm:** Base $10$, denoted $\log_{10} x$; used in numerical tables, scientific notation, characteristic and mantissa.
2. **Natural Logarithm:** Base $e \approx 2.718$, denoted $\ln x$ or $\log_e x$; used in calculus, differential equations, and advanced mathematics.
3. In JEE calculus, $\log x$ without a written base universally means $\log_e x$.

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, notation, jee-traps]
- **Source:** lesson-text

**Front:**
What is a common JEE trap regarding unbased logarithmic notation like $\log 10$?

**Hint:**
Consider whether base $10$ or base $e$ is implied when no base is written in calculus versus arithmetic.

**Solution:**
**Answer:**
1. In high school arithmetic and physics, $\log 10$ usually implies base $10$, yielding $1$.
2. In JEE calculus and advanced algebra, $\log x$ with no written base means $\log_e x$ ($\ln x$).
3. Thus, $\log 10$ in calculus equals $\ln 10 \approx 2.303$, not $1$. Always check the context.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [conversion, base-e, base-10]
- **Source:** lesson-text

**Front:**
State the conversion formulas between natural logarithms ($\ln a$) and common logarithms ($\log_{10} a$).

**Hint:**
Use the Base Changing Theorem with base $e$ and base $10$, using $\ln 10 \approx 2.303$.

**Solution:**
**Answer:**
1. $\log_e a = \frac{\log_{10} a}{\log_{10} e} = 2.303 \times \log_{10} a$.
2. $\log_{10} a = \frac{\log_e a}{\log_e 10} = 0.434 \times \log_e a$.
3. The factors $2.303$ and $0.434$ are reciprocals of each other ($\ln 10 \approx 2.303$).

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [antilogarithm, definition, exponential-form]
- **Source:** lesson-text

**Front:**
Define the antilogarithm of a number $m$ to base $a$ and express it in exponential form.

**Hint:**
If a logarithm answers 'what power gives $n$', what does an antilogarithm ask?

**Solution:**
**Answer:**
1. Definition: The positive real number $n$ is the antilogarithm of $m$ to base $a$ if $\log_a n = m$.
2. Symbolically: $n = \text{antilog}_a(m) \iff a^m = n$.
3. Evaluating an antilogarithm is simply standard exponentiation.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [antilogarithm, evaluation, fractional-exponents]
- **Source:** lesson-text

**Front:**
Evaluate $\text{antilog}_4(1.5)$ and $\text{antilog}_{10}(-2)$ step by step.

**Hint:**
Convert $1.5$ to $\frac{3}{2}$ and express negative exponents as fractions.

**Solution:**
**Answer:**
1. $\text{antilog}_4(1.5) = 4^{3/2} = (2^2)^{3/2} = 2^3 = 8$.
2. $\text{antilog}_{10}(-2) = 10^{-2} = \frac{1}{10^2} = \frac{1}{100} = 0.01$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [exponent-base-swap, formula, advanced-identities]
- **Source:** lesson-text

**Front:**
State the Exponent-Base Swap identity and give its domain conditions.

**Hint:**
The base and the argument in the exponent can be swapped without changing the value.

**Solution:**
**Answer:**
1. Formula: $a^{\log_b c} = c^{\log_b a}$.
2. Conditions: $a > 0$, $c > 0$, $b > 0$, and $b \neq 1$.
3. Proof involves taking $\log_b$ on both sides and utilizing commutativity of multiplication.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, exponent-base-swap, proof]
- **Source:** lesson-text

**Front:**
Derive the Exponent-Base Swap identity $a^{\log_b c} = c^{\log_b a}$ using logarithmic properties.

**Hint:**
Take $\log_b$ of both sides and show that both evaluate to $\log_b a \times \log_b c$.

**Solution:**
**Answer:**
1. Take $\log_b$ of left side: $\log_b(a^{\log_b c}) = \log_b c \times \log_b a$.
2. Take $\log_b$ of right side: $\log_b(c^{\log_b a}) = \log_b a \times \log_b c$.
3. Since multiplication is commutative, the logarithms of both sides are equal.
4. Because $\log_b x$ is a one-to-one function, the arguments must be equal: $a^{\log_b c} = c^{\log_b a}$.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [base-power-formula, formula, exponents]
- **Source:** lesson-text

**Front:**
State the Base Power Formula for logarithms, $\log_{a^k} m$, and specify the condition on $k$.

**Hint:**
An exponent on the base comes out as a reciprocal multiplier.

**Solution:**
**Answer:**
1. Formula: $\log_{a^k} m = \frac{1}{k} \log_a m$.
2. Conditions: $a > 0$, $a \neq 1$, $m > 0$, and $k \neq 0$.
3. Contrast with argument power: $\log_a(m^k) = k \log_a m$.

---

## Card 14
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, base-power-formula, proof]
- **Source:** lesson-text

**Front:**
Derive the Base Power Formula $\log_{a^k} m = \frac{1}{k} \log_a m$ using the Base Changing Theorem.

**Hint:**
Convert $\log_{a^k} m$ to base $a$ using the standard Base Changing Theorem.

**Solution:**
**Answer:**
1. Apply Base Changing Theorem to base $a$: $\log_{a^k} m = \frac{\log_a m}{\log_a(a^k)}$.
2. Use power property on denominator: $\log_a(a^k) = k \log_a a = k \times 1 = k$.
3. Substitute back: $\log_{a^k} m = \frac{\log_a m}{k} = \frac{1}{k} \log_a m$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, base-power-trap, jee-traps]
- **Source:** lesson-text

**Front:**
Identify and correct the common confusion between $\log_{a^k} m$ and $\log_a(m^k)$.

**Hint:**
Where does the exponent $k$ go when it is on the base versus when it is on the argument?

**Solution:**
**Answer:**
1. **Wrong:** $\log_{a^k} m = k \log_a m$ (treating base exponent like argument exponent).
2. **Right:** $\log_{a^k} m = \frac{1}{k} \log_a m$, whereas $\log_a(m^k) = k \log_a m$.
3. Exponent on the base comes out as a reciprocal ($\frac{1}{k}$); exponent on the argument comes out directly ($k$).

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [irrationality, contradiction, base-changing]
- **Source:** lesson-text

**Front:**
Outline the proof by contradiction showing that $\log_4 18$ is an irrational number.

**Hint:**
Simplify $\log_4 18$ to $\log_2 3 + \frac{1}{2}$ and assume $\log_2 3 = \frac{p}{q}$ to reach $3^q = 2^p$.

**Solution:**
**Answer:**
1. Simplify: $\log_4 18 = \log_4(3^2 \times 2) = 2\log_4 3 + \log_4 2 = \log_2 3 + \frac{1}{2}$.
2. Assume $\log_2 3 = \frac{p}{q}$ (rational), so $3^q = 2^p$.
3. Contradiction: $3^q$ is always odd and $2^p$ is always even for natural numbers $p, q$.
4. Thus $\log_2 3$ is irrational, and adding $\frac{1}{2}$ keeps $\log_4 18$ irrational.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [evaluation, base-conversion, logarithmic-identities]
- **Source:** lesson-text

**Front:**
Evaluate the product of six terms: $\log_3 4 \times \log_4 5 \times \log_5 6 \times \log_6 7 \times \log_7 8 \times \log_8 9$.

**Hint:**
Convert each term to a common base (or fraction form) and observe the telescoping cancellations.

**Solution:**
**Answer:**
1. Convert to common base: $\frac{\log 4}{\log 3} \times \frac{\log 5}{\log 4} \times \frac{\log 6}{\log 5} \times \frac{\log 7}{\log 6} \times \frac{\log 8}{\log 7} \times \frac{\log 9}{\log 8}$.
2. Intermediate numerator and denominator terms cancel out completely.
3. Remaining term: $\frac{\log 9}{\log 3} = \log_3 9 = \log_3(3^2) = 2$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [evaluation, advanced-simplification, exponents]
- **Source:** lesson-text

**Front:**
Evaluate the expression $81^{1/\log_5 3} + 27^{\log_9 36}$ step by step.

**Hint:**
Use $\frac{1}{\log_b a} = \log_a b$ and express bases as powers of $3$.

**Solution:**
**Answer:**
1. First term: $81^{1/\log_5 3} = 81^{\log_3 5} = (3^4)^{\log_3 5} = 3^{4\log_3 5} = 3^{\log_3(5^4)} = 5^4 = 625$.
2. Second term: $27^{\log_9 36} = (3^3)^{\log_{3^2} 36} = 3^{3 \times \frac{1}{2}\log_3 36} = 3^{\log_3(36^{3/2})} = 36^{3/2} = (6^2)^{3/2} = 6^3 = 216$.
3. Sum = $625 + 216 = 841$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [graphs, visual-properties, log-bases]
- **Source:** lesson-text

**Front:**
Describe the graphical relationship between $y = \log_2 x$, $y = \ln x$, and $y = \log_{10} x$ in the Cartesian plane.

**Hint:**
All three logarithmic curves share a common $x$-intercept at a specific point.

**Solution:**
**Answer:**
1. All three curves pass through the exact same point $(1, 0)$ because $\log_a(1) = 0$ for any valid base $a$.
2. For $x > 1$, curves with smaller bases rise faster and lie higher (e.g., $\log_2 x$ is above $\ln x$, which is above $\log_{10} x$).
3. All three functions are strictly increasing for $x > 0$ and have the vertical line $x = 0$ (y-axis) as a vertical asymptote.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-style, conceptual-check, base-changing]
- **Source:** lesson-text

**Front:**
If $\log_3 2 = a$ and $\log_5 3 = b$, express $\log_{15} 18$ in terms of $a$ and $b$.

**Hint:**
Change base to $3$, rewrite $18$ as $2 \times 3^2$ and $15$ as $3 \times 5$, then substitute $\log_5 3 = \frac{1}{b}$.

**Solution:**
**Answer:**
1. Convert to base $3$: $\log_{15} 18 = \frac{\log_3 18}{\log_3 15} = \frac{\log_3(2 \times 3^2)}{\log_3(3 \times 5)}$.
2. Expand: $\frac{\log_3 2 + 2\log_3 3}{1 + \log_3 5} = \frac{a + 2}{1 + \log_3 5}$.
3. Since $\log_5 3 = b \implies \log_3 5 = \frac{1}{b}$, substitute to get $\frac{a + 2}{1 + \frac{1}{b}} = \frac{b(a+2)}{b+1}$.
