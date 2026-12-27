---
deckId: "jee-mathematics-binomial-theorem-numerically-greatest-term-deck-01"
lessonId: "jee-mathematics-binomial-theorem-numerically-greatest-term"
title: "Numerically Greatest Term"
subject: "Mathematics"
chapter: "Binomial Theorem"
description: "Master numerically greatest terms in binomial expansions, condition ratios, Case I integer ties, Case II unique peaks, and reverse index n problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** binomial-theorem, numerically-greatest-term, definition
- **Source:** lesson-notes
- **Front:** What is defined as the "numerically greatest term" in the expansion of $(I + II)^n$?
- **Hint:** Think about the absolute value (magnitude) of terms rather than their signed algebraic values.
- **Solution:** **Answer:** A term $T_{r+1}$ whose absolute value $|T_{r+1}|$ is greater than or equal to the absolute value of every other term $T_k$ in the expansion ($|T_{r+1}| \ge |T_k|$ for all $k$).

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** binomial-theorem, term-magnitudes, unimodal
- **Source:** lesson-notes
- **Front:** How do the magnitudes $|T_1|, |T_2|, \dots, |T_{n+1}|$ typically behave as index increases in a binomial expansion?
- **Hint:** Consider the interplay between growing binomial coefficients ${}^nC_r$ and shrinking/growing powers.
- **Solution:** **Answer:** They form a unimodal sequence: magnitudes rise monotonically to a peak (the numerically greatest term) and then decrease monotonically to the end of the expansion.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** binomial-theorem, coefficient, term-comparison
- **Source:** lesson-notes
- **Front:** What is the fundamental difference between finding the "numerically greatest term" and the "numerically greatest coefficient"?
- **Hint:** Coefficients depend only on ${}^nC_r$ and constants, whereas terms include powers of $x$. How do we eliminate $x$?
- **Solution:** **Answer:** The numerically greatest term depends on the specific numerical value of $x$, whereas the numerically greatest coefficient is found by setting $x = 1$ to isolate the pure combinatorial coefficients ${}^nC_r a^{n-r} b^r$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** binomial-theorem, general-term, formula
- **Source:** lesson-notes
- **Front:** State the general term formula $T_{r+1}$ for the binomial expansion of $(I + II)^n$ where $n \in \mathbb{N}$.
- **Hint:** It involves the binomial coefficient ${}^nC_r$, the first term raised to $(n-r)$, and the second term raised to $r$.
- **Solution:** **Answer:** $T_{r+1} = {}^nC_r (I)^{n-r} (II)^r$, valid for $0 \le r \le n$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** binomial-theorem, inequality, condition
- **Source:** lesson-notes
- **Front:** State the double inequality for index $r$ that determines the numerically greatest term $T_{r+1}$ of $(I + II)^n$.
- **Hint:** It bounds $r$ between expressions involving $n$, $1$, and the absolute ratio $\left|\frac{I}{II}\right|$.
- **Solution:** **Answer:** $\frac{n + 1}{1 + \left|\frac{I}{II}\right|} - 1 \le r \le \frac{n + 1}{1 + \left|\frac{I}{II}\right|}$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** binomial-theorem, case-1, integer-tie
- **Source:** lesson-notes
- **Front:** What condition defines "Case I" for numerically greatest terms, and how many greatest terms exist?
- **Hint:** Check what happens when the expression $\frac{n + 1}{1 + \left|\frac{I}{II}\right|}$ evaluates to an exact integer $m$.
- **Solution:** **Answer:** When $\frac{n + 1}{1 + \left|\frac{I}{II}\right|} = m \in \mathbb{Z}$, there are **two** equal greatest terms: $T_m$ and $T_{m+1}$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** binomial-theorem, case-2, unique-term
- **Source:** lesson-notes
- **Front:** What condition defines "Case II" for numerically greatest terms, and how many greatest terms exist?
- **Hint:** What happens when $\frac{n + 1}{1 + \left|\frac{I}{II}\right|}$ is non-integral with integer floor $m$?
- **Solution:** **Answer:** When $\frac{n + 1}{1 + \left|\frac{I}{II}\right|} = m + f$ (where $m = \lfloor \dots \rfloor$ and $0 < f < 1$), there is a **unique** greatest term given by $T_{m+1}$ (where $r = m$).

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** binomial-theorem, unique-term, reverse-problem
- **Source:** lesson-notes
- **Front:** If a problem states that *only* the $k$-th term $T_k$ ($r = k-1$) is numerically greatest in $(I + II)^n$, write the strict inequality bounding $\frac{n+1}{1 + |I/II|}$.
- **Hint:** The value cannot be an integer, and its floor must equal $k - 1$.
- **Solution:** **Answer:** $k - 1 < \frac{n + 1}{1 + \left|\frac{I}{II}\right|} < k$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** binomial-theorem, ratio-test, inequality-1
- **Source:** lecture-derivation
- **Front:** Starting from $|T_{r+1}| \ge |T_r|$, show the intermediate step involving binomial ratio $\frac{{}^nC_r}{{}^nC_{r-1}}$.
- **Hint:** Write out the ratio of consecutive terms and substitute $\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$.
- **Solution:** **Answer:** $\left|\frac{T_{r+1}}{T_r}\right| = \frac{n - r + 1}{r} \left|\frac{II}{I}\right| \ge 1$, which rearranges to $\frac{n+1}{r} \ge 1 + \left|\frac{I}{II}\right|$.

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** binomial-theorem, ratio-test, inequality-2
- **Source:** lecture-derivation
- **Front:** Starting from $|T_{r+1}| \ge |T_{r+2}|$, derive the lower bound inequality for $r$.
- **Hint:** Consider $\left|\frac{T_{r+1}}{T_{r+2}}\right| \ge 1$ and use $\frac{{}^nC_r}{{}^nC_{r+1}} = \frac{r + 1}{n - r}$.
- **Solution:** **Answer:** $\left|\frac{T_{r+1}}{T_{r+2}}\right| = \frac{r + 1}{n - r} \left|\frac{I}{II}\right| \ge 1 \implies 1 + \left|\frac{I}{II}\right| \ge \frac{n + 1}{r + 1} \implies r \ge \frac{n + 1}{1 + |I/II|} - 1$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** binomial-theorem, calculation, numerical-example
- **Source:** lesson-notes
- **Front:** Find the numerically greatest term in $(1 + 4x)^8$ when $x = \frac{1}{3}$.
- **Hint:** Compute $n=8$, $I=1$, $II = 4(1/3) = 4/3$, and evaluate $\frac{n+1}{1 + |I/II|}$.
- **Solution:** **Answer:** $\left|\frac{I}{II}\right| = \frac{3}{4}$. Then $\frac{9}{1 + 3/4} = \frac{36}{7} = 5.14$. Since $m = 5$, the unique greatest term is $T_{5+1} = T_6$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** binomial-theorem, case-1, calculation
- **Source:** lesson-notes
- **Front:** Find the numerically greatest term(s) in $(3 - 2x)^9$ when $x = 1$.
- **Hint:** Here $n = 9$, $I = 3$, $II = -2$. Compute $\frac{n+1}{1 + |I/II|}$ and check if it's an integer.
- **Solution:** **Answer:** $\left|\frac{I}{II}\right| = \left|\frac{3}{-2}\right| = \frac{3}{2}$. $\frac{10}{1 + 3/2} = \frac{10}{5/2} = 4$. Since $4$ is an integer, $3 \le r \le 4$, so both **$T_4$ and $T_5$** are greatest.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** binomial-theorem, calculation, fractions
- **Source:** lesson-notes
- **Front:** Find the numerically greatest term in $(2 + 3x)^9$ when $x = \frac{3}{2}$.
- **Hint:** Calculate $II = 3(3/2) = 9/2$, find $|I/II|$, and evaluate $\frac{n+1}{1 + |I/II|}$.
- **Solution:** **Answer:** $I = 2$, $II = 9/2 \implies |I/II| = 4/9$. $\frac{10}{1 + 4/9} = \frac{90}{13} \approx 6.92$. With $m = 6$, the unique greatest term is $T_{6+1} = T_7$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** binomial-theorem, reverse-problem, finding-n
- **Source:** lesson-notes
- **Front:** Find the positive integer $n$ if only the 9th term of $\left(\frac{x}{5} + \frac{2}{5}\right)^n$ has the numerically greatest coefficient.
- **Hint:** Set $x = 1$, use $r = 8$ for $T_9$, and set up the strict double inequality $8 < \frac{n+1}{1 + |I/II|} < 9$.
- **Solution:** **Answer:** At $x = 1$, $I = 1/5, II = 2/5 \implies |I/II| = 1/2$. Then $8 < \frac{n+1}{1 + 1/2} < 9 \implies 12 < n + 1 < 13.5 \implies n = 12$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** binomial-theorem, comparison, case-1-vs-case-2
- **Source:** lesson-notes
- **Front:** Compare how the interval $\left[\frac{n+1}{1 + |I/II|} - 1, \frac{n+1}{1 + |I/II|}\right]$ behaves when $\frac{n+1}{1 + |I/II|}$ is an integer versus when it is a fraction.
- **Hint:** Look at how many integers fall within an interval of length 1.
- **Solution:** **Answer:** When integral, the interval has integer endpoints ($m-1$ and $m$), yielding two valid $r$ values ($T_m$ and $T_{m+1}$). When fractional, the interval spans across two integers, containing only one integer ($r = m$), yielding a unique term ($T_{m+1}$).

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** binomial-theorem, coefficient-vs-term, comparison
- **Source:** lesson-notes
- **Front:** Compare the procedure for finding the numerically greatest *term* versus the numerically greatest *coefficient* for $(ax + b)^n$ at a given $x = x_0$.
- **Hint:** Consider whether you evaluate $II$ at $x_0$ or set $x = 1$.
- **Solution:** **Answer:** For the greatest term, you substitute the specific numerical value $x_0$ into $II = b x_0$. For the greatest coefficient, you set $x = 1$ (or eliminate $x$ powers) because combinatorial coefficients do not depend on $x$.

## Card 17
- **Type:** trap
- **Difficulty:** easy
- **Tags:** binomial-theorem, common-mistakes, absolute-value
- **Source:** lesson-notes
- **Front:** What is the common trap when evaluating $\left|\frac{I}{II}\right|$ in expressions like $(3 - 2x)^n$ or $(a - b)^n$?
- **Hint:** Watch out for negative signs on terms involving subtraction.
- **Solution:** **Answer:** Forgetting to include the negative sign of the second term when $II$ is negative, or accidentally inverting the ratio to $\left|\frac{II}{I}\right|$ in the denominator of $1 + |\dots|$.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** binomial-theorem, index-trap, common-mistakes
- **Source:** lesson-notes
- **Front:** What is the index trap when concluding $r = 5$ from the ratio inequality test?
- **Hint:** Remember the relationship between the general term index $r$ and the term number $T_{r+1}$.
- **Solution:** **Answer:** Concluding that the 5th term is greatest. Since the general term is $T_{r+1}$, $r = 5$ corresponds to $T_{5+1} = \mathbf{T_6}$ (the 6th term), not the 5th.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** binomial-theorem, visualization, unimodal-curve
- **Asset:** content/jee/mathematics/probability/assets/binomial-pmf.webp
- **Source:** lesson-notes
- **Front:** How does the graphical profile of binomial term magnitudes (as shown in the lesson diagram) explain why the numerically greatest term condition works?
- **Hint:** Think about walking over a single peak or hill where elevation increases then decreases.
- **Solution:** **Answer:** The magnitude curve rises monotonically to a peak and then falls. The inequalities $|T_{r+1}| \ge |T_r|$ and $|T_{r+1}| \ge |T_{r+2}|$ mathematically capture the exact summit where the curve stops rising and begins descending.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** binomial-theorem, self-test, mcq-rephrase
- **Source:** lesson-quiz
- **Front:** If $\frac{n+1}{1 + |I/II|} = 6.4$ for a binomial expansion, what can be deduced about the numerically greatest term?
- **Hint:** Identify the integer floor $m = \lfloor 6.4 \rfloor$ and apply Case II.
- **Solution:** **Answer:** Here $m = 6$. Since $6.4$ is non-integral, Case II applies, meaning there is a unique numerically greatest term given by $T_{6+1} = \mathbf{T_7}$.
