---
deckId: "jee-mathematics-fundamentals-of-mathematics-fom-principal-properties-of-logarithms-deck-01"
lessonId: "jee-mathematics-fundamentals-of-mathematics-fom-principal-properties-of-logarithms"
title: "Principal Properties of Logarithms - Deck 1"
subject: "Mathematics"
chapter: "Fundamentals of Mathematics (FOM)"
description: "Flashcards covering definitions, product/quotient/power rules, derivations, applications, traps, and quiz practice for principal properties of logarithms."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [logarithm, definition, domain]
- **Source:** lesson-intro

**Front:**
What is the fundamental domain condition for the base $a$ and argument $N$ in the logarithmic expression $\log_a N = x$?

**Hint:**
Think about what powers of a negative number or zero mean, and whether a base of 1 is allowed.

**Solution:**
**Answer:** $a > 0$, $a \neq 1$, and $N > 0$.
1. The base $a$ must be strictly positive and cannot equal $1$ to ensure a unique, non-trivial exponential mapping.
2. The argument $N$ must be strictly positive because any real power of a positive base $a^x$ is always strictly greater than zero.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [logarithm, basic-identities, zero]
- **Source:** lesson-intro

**Front:**
What is the value of $\log_a 1$ for any valid base $a$ ($a > 0, a \neq 1$), and why?

**Hint:**
Consider the corresponding exponential equation $a^x = 1$.

**Solution:**
**Answer:** $\log_a 1 = 0$.
1. By definition, $\log_a 1 = x$ is equivalent to $a^x = 1$.
2. Any non-zero real number raised to the power $0$ equals $1$ ($a^0 = 1$), hence $x = 0$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [logarithm, basic-identities, unity-base]
- **Source:** lesson-intro

**Front:**
What is the value of $\log_a a$ for any valid base $a$ ($a > 0, a \neq 1$), and why?

**Hint:**
Translate $\log_a a = x$ into exponential form.

**Solution:**
**Answer:** $\log_a a = 1$.
1. By definition, $\log_a a = x$ translates to $a^x = a$.
2. Since $a = a^1$, comparing exponents gives $x = 1$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [product-rule, logarithms, algebra]
- **Source:** product-rule

**Front:**
State the Product Rule for logarithms and specify the required domain conditions for its validity.

**Hint:**
Relate multiplication of numbers to addition of exponents.

**Solution:**
**Answer:** $\log_a(mn) = \log_a m + \log_a n$ for $m > 0, n > 0, a > 0, a \neq 1$.
1. The logarithm of a product is equal to the sum of the logarithms of its individual factors.
2. Both $m$ and $n$ must be strictly positive for each individual logarithmic term to be defined.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [product-rule, proof, exponent-laws]
- **Source:** product-rule-proof

**Front:**
Outline the step-by-step proof of the Product Rule $\log_a(mn) = \log_a m + \log_a n$.

**Hint:**
Let $u = \log_a m$ and $v = \log_a n$, write them in exponential form, and multiply them.

**Solution:**
**Answer:** Exponential conversion and addition of exponents.
1. Let $\log_a m = u \implies m = a^u$ and $\log_a n = v \implies n = a^v$.
2. Multiply $m$ and $n$: $mn = a^u a^v = a^{u+v}$.
3. Convert back to logarithmic form: $\log_a(mn) = u + v = \log_a m + \log_a n$.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [product-rule, evaluation, calculation]
- **Source:** example-1

**Front:**
Evaluate the expression $\log_6 2 + \log_6 3$ using logarithmic properties.

**Hint:**
Both terms have the same base $6$. Combine them using the Product Rule.

**Solution:**
**Answer:** $1$.
1. Check domain: base $6 > 0$ ($6 \neq 1$) and arguments $2, 3 > 0$.
2. Apply the Product Rule: $\log_6 2 + \log_6 3 = \log_6(2 \times 3) = \log_6 6$.
3. Since $\log_a a = 1$, $\log_6 6 = 1$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [quotient-rule, logarithms, division]
- **Source:** quotient-rule

**Front:**
State the Quotient Rule for logarithms and specify the required domain conditions.

**Hint:**
Relate division of numbers to subtraction of exponents.

**Solution:**
**Answer:** $\log_a\left(\frac{m}{n}\right) = \log_a m - \log_a n$ for $m > 0, n > 0, a > 0, a \neq 1$.
1. The logarithm of a fraction equals the logarithm of the numerator minus the logarithm of the denominator.
2. Both $m$ and $n$ must be strictly positive.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [quotient-rule, proof, exponent-laws]
- **Source:** quotient-rule-proof

**Front:**
Outline the step-by-step proof of the Quotient Rule $\log_a\left(\frac{m}{n}\right) = \log_a m - \log_a n$.

**Hint:**
Set $\log_a m = u$ and $\log_a n = v$, express $m$ and $n$ as powers of $a$, and divide $\frac{m}{n}$.

**Solution:**
**Answer:** Exponential conversion and subtraction of exponents.
1. Let $\log_a m = u \implies m = a^u$ and $\log_a n = v \implies n = a^v$.
2. Divide: $\frac{m}{n} = \frac{a^u}{a^v} = a^{u-v}$.
3. Convert to logarithmic form: $\log_a\left(\frac{m}{n}\right) = u - v = \log_a m - \log_a n$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quotient-rule, cyclic-expression, exponents]
- **Source:** example-2

**Front:**
If $\log_e x - \log_e y = a$, $\log_e y - \log_e z = b$, and $\log_e z - \log_e x = c$, what is the value of $\left(\frac{x}{y}\right)^{b-c} \times \left(\frac{y}{z}\right)^{c-a} \times \left(\frac{z}{x}\right)^{a-b}$?

**Hint:**
Use the Quotient Rule to write each log difference as a single log, convert to exponential form, and sum the exponents.

**Solution:**
**Answer:** $1$.
1. Apply Quotient Rule: $\frac{x}{y} = e^a$, $\frac{y}{z} = e^b$, $\frac{z}{x} = e^c$.
2. Substitute into expression: $(e^a)^{b-c}(e^b)^{c-a}(e^c)^{a-b} = e^{ab - ac + bc - ba + ca - cb}$.
3. The exponent sums to $0$, so $e^0 = 1$.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [power-rule, logarithms, exponents]
- **Source:** power-rule

**Front:**
State the Power Rule for logarithms and state the domain constraints on $m$ and $x$.

**Hint:**
What happens to an exponent inside a logarithm argument when simplified?

**Solution:**
**Answer:** $\log_a(m^x) = x \log_a m$ for $m > 0, a > 0, a \neq 1$, and $x \in \mathbb{R}$.
1. An exponent on the argument can be pulled out to the front as a scalar multiplier.
2. The argument $m$ must be positive, while the exponent $x$ can be any real number.

---

## Card 11
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [power-rule, proof, exponent-laws]
- **Source:** power-rule-proof

**Front:**
Outline the derivation of the Power Rule $\log_a(m^x) = x \log_a m$.

**Hint:**
Let $\log_a m = u$, raise both sides to power $x$, and convert back to logarithmic form.

**Solution:**
**Answer:** Raising exponential form to power $x$.
1. Let $\log_a m = u \implies m = a^u$.
2. Raise both sides to power $x$: $m^x = (a^u)^x = a^{ux}$.
3. Convert to logarithmic form: $\log_a(m^x) = ux = x \log_a m$.

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [reciprocal, logarithms, power-rule]
- **Source:** reciprocal-rule

**Front:**
What is the simplified form of $\log_a\left(\frac{1}{m}\right)$ using the Power Rule?

**Hint:**
Express $\frac{1}{m}$ as $m^{-1}$ and apply the Power Rule.

**Solution:**
**Answer:** $-\log_a m$.
1. Write $\frac{1}{m}$ as $m^{-1}$.
2. Apply the Power Rule: $\log_a(m^{-1}) = -1 \cdot \log_a m = -\log_a m$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical-simplification, power-rule, product-rule]
- **Source:** example-3

**Front:**
Evaluate the numerical expression $2\log\left(\frac{2}{5}\right) + 3\log\left(\frac{25}{8}\right) - \log\left(\frac{625}{128}\right)$.

**Hint:**
Bring coefficients inside as powers, rewrite subtraction as division or reciprocal multiplication, and factor into primes.

**Solution:**
**Answer:** $0$.
1. Apply Power Rule: $\log\left(\frac{2^2}{5^2}\right) + \log\left(\frac{5^6}{2^9}\right) + \log\left(\frac{2^7}{5^4}\right)$.
2. Combine via Product Rule: $\log\left(\frac{2^9}{2^9} \times \frac{5^6}{5^6}\right) = \log(1)$.
3. $\log(1) = 0$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [algebraic-proof, completing-square, logarithms]
- **Source:** example-4

**Front:**
If $a^2 + b^2 = 23ab$ for $a, b > 0$, prove that $\log\left(\frac{a+b}{5}\right) = \frac{1}{2}(\log a + \log b)$.

**Hint:**
Complete the square on $a^2 + b^2$ to find $(a+b)^2$, then take the square root and apply log rules.

**Solution:**
**Answer:** Proved via $(a+b)^2 = 25ab \implies a+b = 5\sqrt{ab}$.
1. $a^2 + b^2 = 23ab \implies (a+b)^2 - 2ab = 23ab \implies (a+b)^2 = 25ab$.
2. Since $a, b > 0$, $a+b = 5\sqrt{ab} \implies \frac{a+b}{5} = \sqrt{ab} = (ab)^{1/2}$.
3. Taking log: $\log\left(\frac{a+b}{5}\right) = \frac{1}{2}\log(ab) = \frac{1}{2}(\log a + \log b)$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [variable-change, exponential-form, logarithms]
- **Source:** example-5

**Front:**
If $\log_a x = p$ and $\log_b(x^2) = q$ where $a, b, x \in \mathbb{R}^+ - \{1\}$, find $\log_x \sqrt{ab}$.

**Hint:**
Convert given log equations into exponential form to express $a$ and $b$ as powers of $x$.

**Solution:**
**Answer:** $\frac{1}{2p} + \frac{1}{q}$.
1. $a = x^{1/p}$ and $b = x^{2/q}$.
2. $\sqrt{ab} = (x^{1/p} x^{2/q})^{1/2} = x^{\frac{1}{2p} + \frac{1}{q}}$.
3. $\log_x \sqrt{ab} = \frac{1}{2p} + \frac{1}{q}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [trap, domain-error, power-rule]
- **Source:** common-mistakes

**Front:**
Why is the algebraic identity $\log_a(x^2) = 2\log_a x$ incomplete or invalid if $x$ is allowed to be negative ($x < 0$)?

**Hint:**
Check the domain of both sides of the equation separately when $x = -2$.

**Solution:**
**Answer:** $\log_a x$ is undefined for $x < 0$.
1. While $x^2 > 0$ for any non-zero real $x$, making $\log_a(x^2)$ valid for all $x \neq 0$, the right-hand side $2\log_a x$ requires $x > 0$.
2. For $x < 0$, the correct identity is $\log_a(x^2) = 2\log_a \lvert x \rvert$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, linearity-error, logarithms]
- **Source:** common-mistakes

**Front:**
Explain the common fallacy $\log_a(m + n) = \log_a m + \log_a n$ and give a counterexample.

**Hint:**
Test numbers like $m = 3$ and $n = 4$ with base 10 or 2.

**Solution:**
**Answer:** Logarithms do not distribute over addition.
1. $\log_a(m+n)$ cannot be split; $\log_a m + \log_a n equals \log_a(mn)$.
2. Counterexample: $\log_{10}(3 + 4) = \log_{10}(7)$, whereas $\log_{10} 3 + \log_{10} 4 = \log_{10}(12)$. Clearly $\log_{10} 7 \neq \log_{10} 12$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [trap, notation, power-rule]
- **Source:** common-mistakes

**Front:**
What is the fundamental difference between $\log_a(m^x)$ and $(\log_a m)^x$?

**Hint:**
Where does the exponent $x$ apply in each expression?

**Solution:**
**Answer:** Argument exponentiation vs. logarithm exponentiation.
1. $\log_a(m^x) = x \log_a m$ applies the exponent strictly to the argument $m$, which allows pulling $x$ out as a linear coefficient.
2. $(\log_a m)^x$ means the entire logarithmic value is raised to the power $x$, which cannot be simplified using the Power Rule.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [graphs, inverse-functions, visualization]
- **Source:** lesson-intro
- **Asset:** assets/log-exp-inverse.webp

**Front:**
How are the graphs of $y = a^x$ and $y = \log_a x$ geometrically related in the Cartesian plane?

**Hint:**
Look at the line $y = x$ on the coordinate plane.

**Solution:**
**Answer:** Symmetric (reflections) across the line $y = x$.
1. Because exponential and logarithmic functions are inverses of each other, reflecting any point $(u, v)$ on $y = a^x$ across the line $y = x$ yields $(v, u)$ on $y = \log_a x$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, simplification, evaluation]
- **Source:** quiz-adaptation

**Front:**
Find the value of $3\log 2 + \log\left(\frac{25}{8}\right) - 2\log 5$.

**Hint:**
Move coefficients inside as powers using the Power Rule, then combine all terms into a single logarithm.

**Solution:**
**Answer:** $0$.
1. Apply Power Rule: $\log(2^3) + \log\left(\frac{25}{8}\right) - \log(5^2) = \log 8 + \log\left(\frac{25}{8}\right) - \log 25$.
2. Combine terms: $\log\left(8 \times \frac{25}{8} \times \frac{1}{25}\right) = \log(1) = 0$.

