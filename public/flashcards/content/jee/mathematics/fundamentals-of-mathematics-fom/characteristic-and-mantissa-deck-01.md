---
deckId: "jee-mathematics-fundamentals-of-mathematics-fom-characteristic-and-mantissa-deck-01"
lessonId: "jee-mathematics-fundamentals-of-mathematics-fom-characteristic-and-mantissa"
title: "Characteristic and Mantissa Deck 1: Definitions and Core Properties"
subject: "Mathematics"
chapter: "Fundamentals of Mathematics (FOM)"
description: "Covers foundational definitions, non-negative mantissa rules for negative logs, base independence, and basic integer/decimal magnitude properties."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [characteristic, mantissa, logarithms, fundamentals]
- **Source:** characteristic-and-mantissa.md

**Front:**
What is the definition of the characteristic and mantissa of the logarithm of a positive number $N$ to a valid base $a$?

**Hint:**
Think of splitting $\log_a N$ into an integer component and a fractional component. What constraints apply to each?

**Solution:**
**Answer:** For a positive number $N$ and base $a > 0, a \ne 1$, $\log_a N = C + m$, where $C \in \mathbb{Z}$ is the characteristic (an integer) and $m \in [0, 1)$ is the mantissa (a non-negative fractional part).

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [mantissa, range, fraction]
- **Source:** characteristic-and-mantissa.md

**Front:**
What are the strict bounds required for the mantissa $m$ in the logarithmic decomposition $\log_a N = C + m$?

**Hint:**
Can a mantissa ever be negative or greater than or equal to $1$?

**Solution:**
**Answer:** The mantissa $m$ must always satisfy $0 \le m < 1$. It is strictly non-negative and less than $1$.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [characteristic, integer, domain]
- **Source:** characteristic-and-mantissa.md

**Front:**
Can the characteristic $C$ of a logarithm be negative, zero, or positive? Explain briefly.

**Hint:**
Consider logarithms of numbers greater than $1$, equal to $1$, and between $0$ and $1$.

**Solution:**
**Answer:** Yes. The characteristic $C$ is an integer ($C \in \mathbb{Z}$). It is positive when $N > \text{base}$, zero when $1 \le N < \text{base}$ (for base $10$), and negative when $0 < N < 1$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [negative-logarithm, adjustment, formula]
- **Source:** characteristic-and-mantissa.md

**Front:**
If $\log_{10} N = -k.abc$ (where $k \in \mathbb{N}$ and $0.abc > 0$), how do you correctly convert this into the standard $C + m$ form?

**Hint:**
You must add $1$ to the fractional part and subtract $1$ from the integer part to keep $m \in [0, 1)$.

**Solution:**
**Answer:** $-k.abc = (-k - 1) + (1 - 0.abc)$. Thus, the characteristic is $C = -k - 1$ and the mantissa is $m = 1 - 0.abc$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [computation, characteristic, mantissa]
- **Source:** characteristic-and-mantissa.md

**Front:**
Find the characteristic and mantissa of $\log_{10} N = 4.6990$.

**Hint:**
Since the number is positive and the decimal part is already non-negative, the split is direct.

**Solution:**
**Answer:** $\log_{10} N = 4 + 0.6990$. Therefore, Characteristic $= 4$ and Mantissa $= 0.6990$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [negative-logarithm, example, calculation]
- **Source:** characteristic-and-mantissa.md

**Front:**
Find the characteristic and mantissa of $\log_{10} N = -3.1245$.

**Hint:**
Apply the adjustment rule: subtract $1$ from $-3$ and add $1$ to $-0.1245$.

**Solution:**
**Answer:** $-3.1245 = (-3 - 1) + (1 - 0.1245) = -4 + 0.8755$. Thus, Characteristic $= -4$ and Mantissa $= 0.8755$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [quotient, logarithm-laws, calculation]
- **Source:** characteristic-and-mantissa.md

**Front:**
Given $\log_{10} 2 \approx 0.3010$ and $\log_{10} 3 \approx 0.4771$, compute the characteristic and mantissa of $\log_{10}(0.006)$.

**Hint:**
Express $0.006$ as $6 \times 10^{-3} = 2 \times 3 \times 10^{-3}$ and expand using logarithm laws.

**Solution:**
**Answer:** $\log_{10}(0.006) = \log_{10} 2 + \log_{10} 3 - 3 \approx 0.3010 + 0.4771 - 3 = -2.2219 = -3 + 0.7781$. Characteristic $= -3$, Mantissa $= 0.7781$.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [bounds, non-decimal-base, mantissa]
- **Source:** characteristic-and-mantissa.md

**Front:**
Derive the characteristic of $\log_2\left(\frac{1}{20}\right)$ by bounding $20$ between consecutive powers of $2$.

**Hint:**
Find integer powers of $2$ that bracket $20$, then take base-$2$ logarithms and negate.

**Solution:**
**Answer:** Since $16 < 20 < 32$, $2^4 < 20 < 2^5 \implies 4 < \log_2 20 < 5$. Negating gives $-5 < -\log_2 20 < -4$, so $\log_2(1/20) \in (-5, -4)$. The characteristic is $-5$.

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [mantissa-derivation, logarithm-properties]
- **Source:** characteristic-and-mantissa.md

**Front:**
Continuing from Card 8, derive the exact mantissa $m$ for $\log_2\left(\frac{1}{20}\right)$.

**Hint:**
Use $m = \log_2(1/20) - C$ where $C = -5$, and simplify into a single logarithm.

**Solution:**
**Answer:** $m = \log_2(1/20) - (-5) = 5 - \log_2 20 = \log_2(32) - \log_2(20) = \log_2(32/20) = \log_2(8/5)$.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [digit-counting, theorem, power]
- **Source:** characteristic-and-mantissa.md

**Front:**
State the theorem relating the characteristic $C$ ($C \ge 0$) of $\log_{10} N$ to the number of digits in the integer part of $N$.

**Hint:**
If $\log_{10} N = C + m$, what inequality does $N$ satisfy in terms of powers of $10$?

**Solution:**
**Answer:** If $\log_{10} N = C + m$ with $C \ge 0$ and $0 \le m < 1$, then $10^C \le N < 10^{C+1}$, which implies the integer part of $N$ has exactly $C + 1$ digits.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [digit-counting, calculation, powers-of-2]
- **Source:** characteristic-and-mantissa.md

**Front:**
Given $\log_{10} 2 \approx 0.3010$, find the number of digits in $2^{100}$.

**Hint:**
Calculate $\log_{10}(2^{100}) = 100 \log_{10} 2$, find its characteristic, and apply the digit theorem.

**Solution:**
**Answer:** $\log_{10}(2^{100}) = 100 \times 0.3010 = 30.10 = 30 + 0.10$. Characteristic $C = 30$. Number of digits $= C + 1 = 31$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [digit-counting, calculation, powers-of-5]
- **Source:** characteristic-and-mantissa.md

**Front:**
Given $\log_{10} 2 \approx 0.3010$, determine the number of digits in $5^{20}$.

**Hint:**
Express $\log_{10} 5$ as $\log_{10}(10/2) = 1 - \log_{10} 2$ before multiplying by $20$.

**Solution:**
**Answer:** $\log_{10} 5 = 1 - 0.3010 = 0.6990$. $\log_{10}(5^{20}) = 20 \times 0.6990 = 13.98 = 13 + 0.98$. Characteristic $C = 13$, so number of digits $= 13 + 1 = 14$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, leading-zeros, decimal]
- **Source:** characteristic-and-mantissa.md

**Front:**
If $\log_{10} N = -10.485$, what is the number of zeros after the decimal point before the first non-zero digit in $N$?

**Hint:**
Convert to standard form $C + m$ to find the characteristic $C$. Then use $|C + 1|$.

**Solution:**
**Answer:** $-10.485 = -11 + 0.515$. Characteristic $C = -11$. Number of zeros $= |-11 + 1| = 10$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [mantissa-comparison, significant-digits]
- **Source:** characteristic-and-mantissa.md

**Front:**
What does equality of mantissas between two numbers $N_1$ and $N_2$ (i.e., $\text{mantissa}(\log_{10} N_1) = \text{mantissa}(\log_{10} N_2)$) imply about their digits?

**Hint:**
Consider scientific notation $N = d \times 10^C$ where $1 \le d < 10$. What does the mantissa $\log_{10} d$ control?

**Solution:**
**Answer:** Equal mantissas mean the numbers have the exact same sequence of significant digits (they differ only by a factor of an integer power of $10$, i.e., position of the decimal point).

## Card 15
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [inequality, logarithms, bounds]
- **Source:** characteristic-and-mantissa.md

**Front:**
If $\log_{10} A = 2.45$ and $\log_{10} B = 5.45$, compare their mantissas and their significant digit sequences.

**Hint:**
Extract the fractional parts of both logarithms.

**Solution:**
**Answer:** Both have mantissa $0.45$. Therefore, $A$ and $B$ have identical significant digit sequences (differing by a factor of $10^3$).

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, negative-logarithm, mantissa]
- **Source:** characteristic-and-mantissa.md

**Front:**
Why is writing $\log_{10} N = -2.3010 \implies C = -2, \, m = -0.3010$ a fatal error in JEE problems?

**Hint:**
Check the definition requirement for mantissa $m$.

**Solution:**
**Answer:** Because the mantissa $m$ must satisfy $0 \le m < 1$. A negative fractional part violates this definition; the correct decomposition is $-3 + 0.6990$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [integer-bounds, floor-function, characteristic]
- **Source:** characteristic-and-mantissa.md

**Front:**
True or False: The characteristic $C$ of $\log_{10} x$ is always equal to $\lfloor \log_{10} x \rfloor$ for all $x > 0$. Justify briefly.

**Hint:**
Test with a negative number like $\log_{10}(0.01) = -2$ versus $\log_{10}(0.05) = -1.3010$.

**Solution:**
**Answer:** True. The characteristic is defined as the greatest integer less than or equal to the logarithm ($\lfloor \log_a N \rfloor$) for any base $a > 1$.

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [graph, common-logarithm, visualization]
- **Source:** characteristic-and-mantissa.md

**Front:**
According to the graph of $y = \log_{10} x$, in what intervals of $x$ are the logarithms positive, zero, and negative respectively?

**Hint:**
Look at where the curve crosses the $x$-axis ($x = 1$).

**Solution:**
**Answer:** For $x > 1$, $\log_{10} x > 0$ (positive characteristic/mantissa). For $x = 1$, $\log_{10} x = 0$. For $0 < x < 1$, $\log_{10} x < 0$ (negative characteristic).

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [mcq, characteristic, mantissa, practice]
- **Source:** characteristic-and-mantissa.quiz.json

**Front:**
If $\log_{10} N = -3.72$, determine the correct characteristic and mantissa.

**Hint:**
Rewrite $-3.72$ as $(-3 - 1) + (1 - 0.72)$.

**Solution:**
**Answer:** Characteristic $= -4$, Mantissa $= 0.28$. (Applying the rule $-3.72 = -4 + 0.28$).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, digit-counting, powers-of-5]
- **Source:** characteristic-and-mantissa.quiz.json

**Front:**
Given $\log_{10} 2 \approx 0.3010$, find the number of digits in $5^{20}$.

**Hint:**
Use $\log_{10} 5 = 1 - \log_{10} 2$ and multiply by $20$.

**Solution:**
**Answer:** $14$ digits. ($\log_{10}(5^{20}) = 13.98$, so $C = 13$ and digits $= 13 + 1 = 14$).
