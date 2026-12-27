---
deckId: "jee-mathematics-inverse-trigonometric-functions-addition-and-subtraction-formulas-deck-02"
lessonId: "jee-mathematics-inverse-trigonometric-functions-addition-and-subtraction-formulas"
title: "Addition and Subtraction Formulas for Inverse Trigonometric Functions - Deck 2"
subject: "Mathematics"
chapter: "Inverse Trigonometric Functions"
description: "Covers advanced multi-term arctan sums, telescoping inverse trigonometric series, and equation solving."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [itf, multi-term, series]
- **Source:** lesson-notes-three-term

**Front:**
What is the formula for the sum of three inverse tangent terms $\tan^{-1} x + \tan^{-1} y + \tan^{-1} z$ for positive $x, y, z$ when $xy + yz + zx < 1$?

**Hint:**
Apply the binary arctan addition formula twice consecutively.

**Solution:**
**Answer:** For $x, y, z > 0$ and $xy + yz + zx < 1$:
$$\tan^{-1} x + \tan^{-1} y + \tan^{-1} z = \tan^{-1}\left(\frac{x + y + z - xyz}{1 - xy - yz - zx}\right)$$

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [itf, telescoping, series]
- **Source:** lesson-notes-telescoping

**Front:**
How is the general term $T_n = \frac{1}{n^2 - n + 1}$ typically split to evaluate telescoping sums involving inverse tangents?

**Hint:**
Rewrite the denominator as $1 + n(n-1)$ and the numerator as $n - (n-1)$.

**Solution:**
**Answer:** 
$$T_n = \tan^{-1}\left(\frac{1}{1 + n(n - 1)}\right) = \tan^{-1}(n) - \tan^{-1}(n - 1)$$

---

## Card 3
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [itf, telescoping, series]
- **Source:** lesson-notes-shifted-telescoping

**Front:**
How can the term $T_r = \frac{2}{(r+1)^2}$ be decomposed into a difference of two inverse tangents with a gap of $2$?

**Hint:**
Express the denominator as $1 + r(r+2)$ and the numerator as $(r+2) - r$.

**Solution:**
**Answer:** 
$$T_r = \tan^{-1}\left(\frac{(r + 2) - r}{1 + r(r + 2)}\right) = \tan^{-1}(r + 2) - \tan^{-1}(r)$$

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [itf, equations, limits]
- **Source:** lesson-notes-equations

**Front:**
When solving an equation of the form $\tan^{-1} x + \tan^{-1}(1 - x) = \text{constant}$, what is the mandatory final verification step before accepting solutions?

**Hint:**
Can extraneous roots be introduced when taking tangents of both sides?

**Solution:**
**Answer:** We must check domain restrictions and verify that every candidate root satisfies the original equation without causing domain violations or logarithmic/branch contradictions (e.g. ensuring all arguments inside $\tan^{-1}$ remain valid).

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [itf, three-term, derivation]
- **Source:** lesson-notes-three-term

**Front:**
Outline the derivation of the three-term sum $\tan^{-1} x + \tan^{-1} y + \tan^{-1} z$ assuming $xy + yz + zx < 1$.

**Hint:**
Combine $\tan^{-1} x + \tan^{-1} y$ first, then add $\tan^{-1} z$.

**Solution:**
**Answer:** 
1. Let $S_{12} = \tan^{-1}\left(\frac{x + y}{1 - xy}\right)$ (assuming $xy < 1$).
2. Add $\tan^{-1} z$ to $S_{12}$: $\tan^{-1}\left(\frac{\frac{x+y}{1-xy} + z}{1 - \frac{x+y}{1-xy}z}\right)$.
3. Simplify the complex fraction to obtain $\tan^{-1}\left(\frac{x + y + z - xyz}{1 - xy - yz - zx}\right)$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [itf, telescoping, limits]
- **Source:** lesson-notes-shifted-telescoping

**Front:**
Why does the infinite sum $\sum_{r=1}^{\infty} \tan^{-1}\left(\frac{2}{(r+1)^2}\right)$ yield $\tan^{-1}(3)$ rather than $\pi/2$?

**Hint:**
Evaluate the surviving terms after telescoping as $n \to \infty$.

**Solution:**
**Answer:** 
1. Partial sum: $S_n = \tan^{-1}(n+1) + \tan^{-1}(n+2) - \tan^{-1}(1) - \tan^{-1}(2)$.
2. As $n \to \infty$, $\tan^{-1}(n+1) \to \frac{\pi}{2}$ and $\tan^{-1}(n+2) \to \frac{\pi}{2}$, giving $\pi - \left(\frac{\pi}{4} + \tan^{-1} 2\right)$.
3. Using $\tan^{-1} 2 + \tan^{-1} 3 = \frac{3\pi}{4}$ or combining terms gives $\tan^{-1}(3)$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [itf, evaluation, calculation]
- **Source:** lesson-notes-example-4

**Front:**
Evaluate the infinite series $\sum_{n=1}^{\infty} \tan^{-1}\left(\frac{1}{n^2 - n + 1}\right)$.

**Hint:**
Use the telescoping form $\tan^{-1}(n) - \tan^{-1}(n-1)$ and take the limit as $n \to \infty$.

**Solution:**
**Answer:** 
1. $T_n = \tan^{-1}(n) - \tan^{-1}(n-1)$.
2. $S_n = (\tan^{-1} 1 - \tan^{-1} 0) + (\tan^{-1} 2 - \tan^{-1} 1) + \dots + (\tan^{-1} n - \tan^{-1}(n-1)) = \tan^{-1}(n)$.
3. $\lim_{n \to \infty} \tan^{-1}(n) = \frac{\pi}{2}$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [itf, evaluation, calculation]
- **Source:** lesson-notes-example-5

**Front:**
Evaluate $\sum_{r=1}^{\infty} \tan^{-1}\left(\frac{2}{(r + 1)^2}\right)$.

**Hint:**
Rewrite as $\tan^{-1}(r+2) - \tan^{-1}(r)$, write out partial sums, and take $n \to \infty$.

**Solution:**
**Answer:** 
1. $T_r = \tan^{-1}(r+2) - \tan^{-1}(r)$.
2. $S_n = \tan^{-1}(n+1) + \tan^{-1}(n+2) - \tan^{-1}(1) - \tan^{-1}(2)$.
3. As $n \to \infty$, $\frac{\pi}{2} + \frac{\pi}{2} - \frac{\pi}{4} - \tan^{-1}(2) = \frac{3\pi}{4} - \tan^{-1}(2) = \tan^{-1}(3)$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [itf, evaluation, calculation]
- **Source:** lesson-notes-example-2

**Front:**
Evaluate $\sin^{-1}\left(\frac{12}{13}\right) + \cot^{-1}\left(\frac{4}{3}\right) + \tan^{-1}\left(\frac{63}{16}\right)$.

**Hint:**
Convert all terms to $\tan^{-1}$ and check $xy > 1$ for the first two terms.

**Solution:**
**Answer:** 
1. $\sin^{-1}\left(\frac{12}{13}\right) = \tan^{-1}\left(\frac{12}{5}\right)$ and $\cot^{-1}\left(\frac{4}{3}\right) = \tan^{-1}\left(\frac{3}{4}\right)$.
2. Product $xy = \frac{12}{5} \cdot \frac{3}{4} = \frac{9}{5} > 1$, so sum = $\pi + \tan^{-1}\left(-\frac{63}{16}\right) = \pi - \tan^{-1}\left(\frac{63}{16}\right)$.
3. Adding $\tan^{-1}\left(\frac{63}{16}\right)$ gives $\pi$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [itf, equations, calculation]
- **Source:** lesson-notes-example-3

**Front:**
Solve for $x$: $\tan^{-1} x + \tan^{-1}(1 - x) = \tan\left(2\tan^{-1}\frac{1}{2}\right) \cdot \frac{3\pi}{16}$.

**Hint:**
First evaluate $\tan(2\tan^{-1}\frac{1}{2}) = \frac{4}{3}$, simplifying the right side to $\frac{\pi}{4}$.

**Solution:**
**Answer:** 
1. RHS simplifies to $\frac{3\pi}{16} \cdot \frac{4}{3} = \frac{\pi}{4}$.
2. Taking $\tan$ of both sides: $\frac{x + (1-x)}{1 - x(1-x)} = 1 \implies x^2 - x = 0$.
3. Solutions are $x = 0$ and $x = 1$ (both valid).

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [itf, comparison, series]
- **Source:** lesson-notes-telescoping

**Front:**
Compare the telescoping cancellation pattern of $T_n = \tan^{-1}(n) - \tan^{-1}(n-1)$ versus $T_r = \tan^{-1}(r+2) - \tan^{-1}(r)$.

**Hint:**
How many terms survive at the boundaries as $n \to \infty$ in each case?

**Solution:**
**Answer:** 
- For $T_n = \tan^{-1}(n) - \tan^{-1}(n-1)$ (gap 1), only 1 term survives at each end ($-\tan^{-1}(0)$ and $\tan^{-1}(n)$).
- For $T_r = \tan^{-1}(r+2) - \tan^{-1}(r)$ (gap 2), 2 terms survive at each end ($\tan^{-1}(1), \tan^{-1}(2)$ and $\tan^{-1}(n+1), \tan^{-1}(n+2)$).

---

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [itf, comparison, limits]
- **Source:** lesson-notes-shifted-telescoping

**Front:**
Why does $\sum_{n=1}^{\infty} \tan^{-1}\left(\frac{1}{n^2 - n + 1}\right)$ converge to $\frac{\pi}{2}$ while $\sum_{r=1}^{\infty} \tan^{-1}\left(\frac{2}{(r+1)^2}\right)$ converges to $\tan^{-1}(3)$?

**Hint:**
Examine the exact residual terms left after partial summation in both series.

**Solution:**
**Answer:** 
- The gap-1 series leaves $\tan^{-1}(\infty) - \tan^{-1}(0) = \frac{\pi}{2} - 0 = \frac{\pi}{2}$.
- The gap-2 series leaves $\lim_{n\to\infty}[\tan^{-1}(n+1) + \tan^{-1}(n+2)] - \tan^{-1}(1) - \tan^{-1}(2) = \pi - \frac{\pi}{4} - \tan^{-1}(2) = \tan^{-1}(3)$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [itf, common-mistakes, trap]
- **Source:** lesson-notes-traps

**Front:**
What is the danger when applying the three-term arctan sum formula without checking $xy + yz + zx < 1$?

**Hint:**
What happens to the denominator $1 - xy - yz - zx$ and the principal branch when the sum of three angles exceeds $\frac{\pi}{2}$ or $\pi$?

**Solution:**
**Answer:** If $xy + yz + zx \ge 1$, the denominator becomes zero or negative, causing the formula to yield values outside the valid principal branch or undefined ratios unless proper $\pi$ shifts are incorporated.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [itf, common-mistakes, trap]
- **Source:** lesson-notes-traps

**Front:**
Identify the error in assuming $\sum_{r=1}^{\infty} \tan^{-1}\left(\frac{2}{(r+1)^2}\right) = \frac{\pi}{2}$ simply because it is an infinite arctan series.

**Hint:**
Did all intermediate terms cancel out leaving only $\tan^{-1}(\infty) - \tan^{-1}(1)$?

**Solution:**
**Answer:** 
- **Error:** Assuming every telescoping arctan series evaluates to $\frac{\pi}{2}$.
- **Correct Approach:** Because the gap is 2, two positive terms ($\tan^{-1} 1$ and $\tan^{-1} 2$) survive at the lower limit, shifting the sum to $\tan^{-1}(3)$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [itf, flowchart, logic]
- **Asset:** assets/arctan-arccot.webp
- **Source:** lesson-notes-flowchart

**Front:**
According to the workflow logic for $\tan^{-1} x + \tan^{-1} y$ ($x > 0, y > 0$), what output is produced when $xy = 1$?

**Hint:**
Check the branch table for $xy = 1$.

**Solution:**
**Answer:** Exactly $\frac{\pi}{2}$.

---

## Card 16
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [itf, quiz, practice]
- **Source:** lesson-notes-quiz-anchor

**Front:**
What is the sum of the series $\sum_{n=1}^{\infty} \tan^{-1}\left(\frac{4n}{n^4 - 2n^2 + 5}\right)$? *(Hint: factor denominator as $(n^2 - 1)^2 + 4$ or $(n^2 - n + 2)(n^2 + n + 2)$)*

**Hint:**
Express the numerator as $(n^2+n+2) - (n^2-n+2)$ divided by $1 + (n^2-n+2)(n^2+n+2)$.

**Solution:**
**Answer:** 
1. Denominator $n^4 - 2n^2 + 5 = (n^2-1)^2 + 4 = 1 + (n^2-n+2)(n^2+n+2)$ (or similar telescoping factorization).
2. $T_n = \tan^{-1}(n^2+n+2) - \tan^{-1}(n^2-n+2) = \tan^{-1}(n(n+1)+2) - \tan^{-1}(n(n-1)+2)$.
3. For $n=1$, $\tan^{-1}(4) - \tan^{-1}(2)$; for $n=2$, $\tan^{-1}(8) - \tan^{-1}(4)$, etc. Telescoping gives $\lim_{n\to\infty} \tan^{-1}(n^2+n+2) - \tan^{-1}(2) = \frac{\pi}{2} - \tan^{-1}(2) = \cot^{-1}(2)$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [itf, evaluation, calculation]
- **Source:** lesson-notes-quick-check

**Front:**
Evaluate $\tan^{-1}(2) + \tan^{-1}(3) + \tan^{-1}(1)$.

**Hint:**
First combine $\tan^{-1}(2) + \tan^{-1}(3)$ noting $xy = 6 > 1$.

**Solution:**
**Answer:** 
1. Since $xy = 6 > 1$, $\tan^{-1}(2) + \tan^{-1}(3) = \pi + \tan^{-1}\left(\frac{5}{1-6}\right) = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$.
2. Add $\tan^{-1}(1) = \frac{\pi}{4}$: $\frac{3\pi}{4} + \frac{\pi}{4} = \pi$.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [itf, evaluation, calculation]
- **Source:** lesson-notes-quick-check

**Front:**
Evaluate $\sin^{-1}\left(\frac{3}{5}\right) - \sin^{-1}\left(\frac{8}{17}\right)$.

**Hint:**
Use the sine subtraction formula $\sin^{-1} x - \sin^{-1} y = \sin^{-1}\left(x\sqrt{1-y^2} - y\sqrt{1-x^2}\right)$.

**Solution:**
**Answer:** 
$$\sin^{-1}\left(\frac{3}{5}\cdot\frac{15}{17} - \frac{8}{17}\cdot\frac{4}{5}\right) = \sin^{-1}\left(\frac{45 - 32}{85}\right) = \sin^{-1}\left(\frac{13}{85}\right)$$

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [itf, evaluation, calculation]
- **Source:** lesson-notes-quick-check

**Front:**
Evaluate $\cos^{-1}\left(\frac{12}{13}\right) - \cos^{-1}\left(\frac{4}{5}\right)$.

**Hint:**
Compare $x = \frac{12}{13}$ and $y = \frac{4}{5}$. Since $x > y$, use the negative branch.

**Solution:**
**Answer:** 
1. $x = \frac{12}{13} = \frac{60}{65}$, $y = \frac{4}{5} = \frac{52}{65}$. Since $x > y$, use $-\cos^{-1}(xy + \sqrt{1-x^2}\sqrt{1-y^2})$.
2. $-\cos^{-1}\left(\frac{12}{13}\cdot\frac{4}{5} + \frac{5}{13}\cdot\frac{3}{5}\right) = -\cos^{-1}\left(\frac{48+15}{65}\right) = -\cos^{-1}\left(\frac{63}{65}\right)$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [itf, quiz, practice]
- **Source:** lesson-notes-quiz-anchor

**Front:**
What is the value of $\tan^{-1}\left(\frac{1}{3}\right) + \tan^{-1}\left(\frac{1}{5}\right) + \tan^{-1}\left(\frac{1}{7}\right) + \tan^{-1}\left(\frac{1}{8}\right)$?

**Hint:**
Pair them up as $(\tan^{-1}\frac{1}{3} + \tan^{-1}\frac{1}{5})$ and $(\tan^{-1}\frac{1}{7} + \tan^{-1}\frac{1}{8})$, then combine the two results.

**Solution:**
**Answer:** 
1. First pair: $\tan^{-1}\left(\frac{\frac{1}{3}+\frac{1}{5}}{1 - \frac{1}{15}}\right) = \tan^{-1}\left(\frac{8/12}{14/12}\right) = \tan^{-1}\left(\frac{4}{7}\right)$.
2. Second pair: $\tan^{-1}\left(\frac{\frac{1}{7}+\frac{1}{8}}{1 - \frac{1}{56}}\right) = \tan^{-1}\left(\frac{15/56}{55/56}\right) = \tan^{-1}\left(\frac{3}{11}\right)$.
3. Combine $\tan^{-1}\frac{4}{7} + \tan^{-1}\frac{3}{11}$: $xy = \frac{12}{77} < 1$, giving $\tan^{-1}\left(\frac{\frac{4}{7}+\frac{3}{11}}{1 - \frac{12}{77}}\right) = \tan^{-1}\left(\frac{65/77}{65/77}\right) = \tan^{-1}(1) = \frac{\pi}{4}$.
