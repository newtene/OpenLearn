---
deckId: "jee-mathematics-limits-squeeze-play-theorem-deck-01"
lessonId: "jee-mathematics-limits-squeeze-play-theorem"
title: "Squeeze Play and Sandwich Theorem Deck 1"
subject: "Mathematics"
chapter: "Limits"
description: "Core concepts, formal statement, oscillation bounds, parabolic/linear envelopes, and greatest integer sum limits for Squeeze Play Theorem."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** limits, squeeze-theorem, foundations
- **Source:** squeeze-play-theorem.md

**Front:**
What is the alternative common name for the Squeeze Play Theorem in calculus?

**Hint:**
Think of food items placed between two slices of bread.

**Solution:**
**Answer:** The Sandwich Theorem (or Pinching Theorem).

1. It is called the Sandwich Theorem because a function $g(x)$ is "sandwiched" between a lower bound $f(x)$ and an upper bound $h(x)$.
2. When both outer bounds converge to the same height $l$, the middle function is forced (or squeezed/pinched) to approach $l$ as well.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** limits, squeeze-theorem, conditions
- **Source:** squeeze-play-theorem.md

**Front:**
Under what primary condition on the bounding functions $f(x)$ and $h(x)$ does the Squeeze Play Theorem guarantee the limit of $g(x)$?

**Hint:**
Look at the relationship between the limits of the two outer functions at $x = a$.

**Solution:**
**Answer:** Both outer functions must converge to the exact same finite limit $l$ as $x \to a$.

1. Formally, if $\lim_{x \to a} f(x) = l$ and $\lim_{x \to a} h(x) = l$, then $\lim_{x \to a} g(x) = l$.
2. If the lower and upper bounds approach different limits, the theorem yields no conclusion about $\lim_{x \to a} g(x)$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** limits, squeeze-theorem, neighborhood
- **Source:** squeeze-play-theorem.md

**Front:**
Must the inequality $f(x) \le g(x) \le h(x)$ hold *at* the exact point $x = a$ for the Squeeze Play Theorem to apply?

**Hint:**
Recall the definition of a limit, which concerns behavior in a neighborhood *excluding* the point itself.

**Solution:**
**Answer:** No, the inequality does not need to hold at $x = a$.

1. The Squeeze Play Theorem requires $f(x) \le g(x) \le h(x)$ for all $x$ in an open neighbourhood of $x = a$, *except possibly at $x = a$ itself*.
2. Limits examine what happens as $x$ approaches $a$, so the value of any function at $x = a$ is irrelevant.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** limits, trigonometric-bounds, sine
- **Source:** squeeze-play-theorem.md

**Front:**
What is the universal fundamental inequality for the sine function of any real angle $\theta$ used to bound oscillating limits?

**Hint:**
Think of the range of the sine wave on the unit circle.

**Solution:**
**Answer:** $-1 \le \sin\theta \le 1$ for all real $\theta$.

1. This fundamental bound holds for any real argument, including compound angles like $\frac{1}{x}$ or $x^2$.
2. It forms the foundation for evaluating limits involving oscillating terms such as $\sin\left(\frac{1}{x}\right)$ as $x \to 0$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** limits, greatest-integer, inequality
- **Source:** squeeze-play-theorem.md

**Front:**
State the fundamental double inequality relating any real number $u$ to its greatest integer function $[u]$.

**Hint:**
The greatest integer $[u]$ is bounded below by $u - 1$ (exclusive) and above by $u$ (inclusive).

**Solution:**
**Answer:** $u - 1 < [u] \le u$ for all real numbers $u$.

1. This inequality replaces the discontinuous step function $[u]$ with two continuous linear expressions ($u - 1$ and $u$).
2. It is the crucial tool for evaluating limits of sums involving greatest integer terms using the Squeeze Play Theorem.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** limits, summation, arithmetic-progression
- **Source:** squeeze-play-theorem.md

**Front:**
What is the standard algebraic summation formula for the sum of the first $n$ natural numbers $1 + 2 + 3 + \dots + n$?

**Hint:**
Think of Gauss's formula for arithmetic progressions with first term $1$ and common difference $1$.

**Solution:**
**Answer:** $\sum_{r=1}^{n} r = \frac{n(n+1)}{2}$.

1. This identity is used when summing linear terms like $x + 2x + \dots + nx = x \cdot \frac{n(n+1)}{2}$.
2. Combining this with division by $n^2$ allows the limit as $n \to \infty$ to be evaluated cleanly.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** limits, squeeze-theorem, x2-sin-1-over-x
- **Source:** squeeze-play-theorem.md

**Front:**
Outline the key steps to prove $\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right) = 0$ using the Squeeze Play Theorem.

**Hint:**
Start with $-1 \le \sin\left(\frac{1}{x}\right) \le 1$ and multiply by $x^2$.

**Solution:**
**Answer:**
1. For $x \neq 0$, establish $-1 \le \sin\left(\frac{1}{x}\right) \le 1$.
2. Multiply by $x^2 > 0$ to get $-x^2 \le x^2 \sin\left(\frac{1}{x}\right) \le x^2$.
3. Take limits of the bounding parabolas: $\lim_{x \to 0} (-x^2) = 0$ and $\lim_{x \to 0} x^2 = 0$.
4. By Squeeze Play, $\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right) = 0$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** limits, squeeze-theorem, x-sin-1-over-x
- **Source:** squeeze-play-theorem.md

**Front:**
How do you account for the sign of $x$ when applying the Squeeze Play Theorem to evaluate $\lim_{x \to 0} x \sin\left(\frac{1}{x}\right)$?

**Hint:**
Multiplying an inequality by a negative number reverses the inequality sign.

**Solution:**
**Answer:**
1. For $x > 0$, multiplying $-1 \le \sin\left(\frac{1}{x}\right) \le 1$ by $x$ gives $-x \le x \sin\left(\frac{1}{x}\right) \le x$.
2. For $x < 0$, multiplying by $x$ reverses the inequality to $x \le x \sin\left(\frac{1}{x}\right) \le -x$.
3. Combining both using absolute value gives $-|x| \le x \sin\left(\frac{1}{x}\right) \le |x|$.
4. Since $\lim_{x \to 0} (-|x|) = 0 = \lim_{x \to 0} |x|$, the limit is $0$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** limits, greatest-integer-sum, squeeze-theorem
- **Source:** squeeze-play-theorem.md

**Front:**
Evaluate $\lim_{n \to \infty} \frac{[x] + [2x] + [3x] + \dots + [nx]}{n^2}$ where $[\cdot]$ is the greatest integer function.

**Hint:**
Use $rx - 1 < [rx] \le rx$ for each term, sum from $r=1$ to $n$, and divide by $n^2$.

**Solution:**
**Answer:** $\frac{x}{2}$.

1. Summing $rx - 1 < [rx] \le rx$ gives $\frac{xn(n+1)}{2} - n < \sum [rx] \le \frac{xn(n+1)}{2}$.
2. Dividing by $n^2$ yields $\frac{x}{2}\left(1 + \frac{1}{n}\right) - \frac{1}{n}$ and $\frac{x}{2}\left(1 + \frac{1}{n}\right)$.
3. Taking $n \to \infty$, both bounds converge to $\frac{x}{2}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** limits, greatest-integer, calculation
- **Source:** squeeze-play-theorem.md

**Front:**
What is the value of $\lim_{n \to \infty} \frac{[1] + [2] + [3] + \dots + [6n]}{n^2}$ using the greatest integer sum limit formula?

**Hint:**
Apply the general result $\lim_{n \to \infty} \frac{[x] + [2x] + \dots + [nx]}{n^2} = \frac{x}{2}$ with $x = 6$.

**Solution:**
**Answer:** $3$.

1. Using the formula $\lim_{n \to \infty} \frac{\sum_{r=1}^{n} [rx]}{n^2} = \frac{x}{2}$ with $x = 6$, we get $\frac{6}{2} = 3$.
2. Alternatively, since $6r$ is an integer for all natural numbers $r$, $[6r] = 6r$, and the sum is $\frac{6n(n+1)}{2} = 3n^2 + 3n$, dividing by $n^2$ gives $3$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** limits, product-rule, squeeze-theorem
- **Source:** squeeze-play-theorem.md

**Front:**
Why does the standard Product Rule for limits fail when evaluating $\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right)$?

**Hint:**
Check whether both individual factor limits exist finitely as $x \to 0$.

**Solution:**
**Answer:** The Product Rule requires both individual limits to exist finitely, but $\lim_{x \to 0} \sin\left(\frac{1}{x}\right)$ does not exist.

1. As $x \to 0$, $\sin\left(\frac{1}{x}\right)$ oscillates infinitely between $-1$ and $1$ without settling.
2. Because the second factor's limit does not exist, the theorem $\lim [fg] = \lim f \cdot \lim g$ cannot be applied.

---

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** limits, bounding-envelopes, comparison
- **Source:** squeeze-play-theorem.md

**Front:**
Compare the bounding envelopes used for $x^2 \sin\left(\frac{1}{x}\right)$ versus $x \sin\left(\frac{1}{x}\right)$ near $x = 0$.

**Hint:**
Look at the degree of $x$ multiplying the sine bound in each expression.

**Solution:**
**Answer:** Parabolic envelopes ($y = \pm x^2$) for $x^2 \sin\left(\frac{1}{x}\right)$ versus absolute linear envelopes ($y = \pm |x|$ or $y = \pm x$) for $x \sin\left(\frac{1}{x}\right)$.

1. For $x^2 \sin\left(\frac{1}{x}\right)$, $x^2 > 0$ for all $x \neq 0$, giving simple bounds $-x^2 \le \text{expr} \le x^2$.
2. For $x \sin\left(\frac{1}{x}\right)$, $x$ changes sign across $0$, requiring absolute values $-|x| \le \text{expr} \le |x|$ to maintain correct inequality direction on both sides.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** limits, traps, product-rule-abuse
- **Source:** squeeze-play-theorem.md

**Front:**
Identify the error in this reasoning: "$\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right) = \left(\lim_{x \to 0} x^2\right) \cdot \left(\lim_{x \to 0} \sin\left(\frac{1}{x}\right)\right) = 0 \cdot (\text{oscillating value}) = 0$."

**Hint:**
Is "oscillating value between $-1$ and $1$" a valid finite limit?

**Solution:**
**Answer:** Treating an oscillating value with no limit as if it can be multiplied algebraically.

1. $\lim_{x \to 0} \sin\left(\frac{1}{x}\right)$ does not exist. You cannot substitute a non-existent limit into a product rule calculation.
2. The correct evaluation must use the Squeeze Play Theorem with bounds $-x^2$ and $x^2$.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** limits, traps, sign-error
- **Source:** squeeze-play-theorem.md

**Front:**
What error occurs when multiplying $-1 \le \sin\left(\frac{1}{x}\right) \le 1$ by $x$ for negative values of $x$ without reversing inequality signs?

**Hint:**
What happens to inequality directions when multiplying by a negative number?

**Solution:**
**Answer:** Writing $-x \le x \sin\left(\frac{1}{x}\right) \le x$ for $x < 0$, which is false.

1. Multiplying by a negative number $x$ reverses the inequality directions: $x \le x \sin\left(\frac{1}{x}\right) \le -x$.
2. To correctly cover both sides of zero, one must use absolute value bounds: $-|x| \le x \sin\left(\frac{1}{x}\right) \le |x|$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** limits, traps, inconclusive-bounds
- **Source:** squeeze-play-theorem.md

**Front:**
What conclusion can be drawn from the inequality $1 - x^2 \le g(x) \le 3 + x^2$ as $x \to 0$?

**Hint:**
Check the limits of the lower bound ($1 - x^2$) and upper bound ($3 + x^2$) as $x \to 0$.

**Solution:**
**Answer:** No conclusion can be drawn; the Squeeze Play Theorem is inconclusive.

1. $\lim_{x \to 0} (1 - x^2) = 1$, while $\lim_{x \to 0} (3 + x^2) = 3$.
2. Because the lower and upper bounds converge to different limits ($1 \neq 3$), the Squeeze Play Theorem does not apply.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** limits, squeeze-theorem, geometric-visualization, assets
- **Source:** squeeze-play-theorem.md
- **Asset:** assets/squeeze-theorem-generic.webp

**Front:**
In the standard graphical representation of the Squeeze Play Theorem, what do the curves $f(x)$ and $h(x)$ represent relative to $g(x)$?

**Hint:**
Refer to the lower and upper bounding slices enclosing the middle curve.

**Solution:**
**Answer:** $f(x)$ is the lower bound (lower slice) and $h(x)$ is the upper bound (upper slice) trapping $g(x)$.

1. As shown in `assets/squeeze-theorem-generic.webp`, $g(x)$ is squeezed between $f(x)$ and $h(x)$.
2. At $x = a$, both bounding curves meet at the common height $l$, forcing $g(x)$ to share that exact limit.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** limits, parabolic-envelope, visualization, assets
- **Source:** squeeze-play-theorem.md
- **Asset:** assets/x2-sin-1-over-x.webp

**Front:**
What bounding curves enclose the oscillating graph of $y = x^2 \sin\left(\frac{1}{x}\right)$ near the origin as illustrated in `assets/x2-sin-1-over-x.webp`?

**Hint:**
Think of the parabola formed by multiplying the sine bounds $\pm 1$ by $x^2$.

**Solution:**
**Answer:** The parabolas $y = x^2$ (upper bound) and $y = -x^2$ (lower bound).

1. As depicted in `assets/x2-sin-1-over-x.webp`, the oscillations of $x^2 \sin\left(\frac{1}{x}\right)$ are pinched tightly between $x^2$ and $-x^2$ as $x \to 0$.
2. Both bounding parabolas pinch down to $0$ at the origin.

---

## Card 18
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** limits, squeeze-theorem, self-test
- **Source:** squeeze-play-theorem.quiz.json

**Front:**
If $f(x) \le g(x) \le h(x)$ near $x = a$ and $\lim_{x \to a} f(x) = \lim_{x \to a} h(x) = 5$, what is $\lim_{x \to a} g(x)$?

**Hint:**
Apply the direct statement of the Squeeze Play Theorem.

**Solution:**
**Answer:** $5$.

1. By the Squeeze Play Theorem, when the lower and upper bounds both converge to the same finite limit $l$ ($5$ in this case), the middle function $g(x)$ must also converge to $l$.
2. The value of $g(a)$ at the point itself has no effect on the limit.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** limits, greatest-integer, self-test
- **Source:** squeeze-play-theorem.quiz.json

**Front:**
Using the greatest integer inequality $x - 1 < [x] \le x$, what is the value of $\lim_{n \to \infty} \frac{[4] + [5] + [6] + \dots + [4n]}{n^2}$?

**Hint:**
Use the general formula $\lim_{n \to \infty} \frac{\sum_{r=1}^{n} [rx]}{n^2} = \frac{x}{2}$ with $x = 4$.

**Solution:**
**Answer:** $2$.

1. Substituting $x = 4$ into the standard greatest integer sum limit result $\frac{x}{2}$ yields $\frac{4}{2} = 2$.
2. Alternatively, observe that for large $n$, each term $[4r] \approx 4r$, and $\sum_{r=1}^{n} 4r = \frac{4n(n+1)}{2} = 2n^2 + 2n$, which divided by $n^2$ gives $2$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** limits, greatest-integer-sum, self-test
- **Source:** squeeze-play-theorem.quiz.json

**Front:**
Where $[\cdot]$ denotes the greatest integer function, what is the evaluated limit $\lim_{n \to \infty} \frac{[3x] + [6x] + [9x] + \dots + [3nx]}{n^2}$?

**Hint:**
Apply the greatest integer inequality $3rx - 1 < [3rx] \le 3rx$ and sum from $r=1$ to $n$.

**Solution:**
**Answer:** $\frac{3x}{2}$.

1. Summing $3rx - 1 < [3rx] \le 3rx$ for $r = 1, \dots, n$ gives $\frac{3xn(n+1)}{2} - n < \sum [3rx] \le \frac{3xn(n+1)}{2}$.
2. Dividing by $n^2$ and taking $n \to \infty$, the lower and upper bounds both converge to $\frac{3x}{2}$.
3. Therefore, by the Squeeze Play Theorem, the limit is $\frac{3x}{2}$.
