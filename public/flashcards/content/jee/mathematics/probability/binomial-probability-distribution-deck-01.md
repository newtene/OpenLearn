---
deckId: "jee-mathematics-probability-binomial-probability-distribution-deck-01"
lessonId: "jee-mathematics-probability-binomial-probability-distribution"
title: "Bernoulli Trials and Binomial Probability Distribution"
subject: "Mathematics"
chapter: "Probability"
description: "Comprehensive flashcards covering Bernoulli trials conditions, binomial probability mass function formula, exact, at least, and at most cases, recurrence relations, and classic JEE problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [bernoulli-trials, probability, definition]
- **Source:** lesson-intro

**Front:** What are the four defining conditions that a sequence of random trials must satisfy to be classified as Bernoulli trials?

**Hint:** Think about trial count, independence, outcome count, and probability constancy across trials.

**Solution:**
**Answer:** A sequence of trials forms Bernoulli trials if and only if:
1. There is a fixed, finite number of trials $n$.
2. The trials are mutually independent.
3. Each trial results in exactly two mutually exclusive outcomes: success ($S$) or failure ($F$).
4. The probability of success $p$ remains constant across every trial ($p + q = 1$).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [bernoulli-trials, parameters, success-failure]
- **Source:** lesson-intro

**Front:** In a Bernoulli trial with success probability $p$, what represents the failure probability $q$, and what is the fundamental algebraic relation between $p$ and $q$?

**Hint:** The sum of probabilities of all possible mutually exclusive outcomes in a single trial equals one.

**Solution:**
**Answer:**
1. The failure probability is $q = 1 - p$.
2. The fundamental relation is $p + q = 1$, with $0 \le p \le 1$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [sampling, bernoulli-trials, edge-cases]
- **Source:** lesson-intro

**Front:** Why does drawing balls *without replacement* from a finite urn violate the conditions of Bernoulli trials?

**Hint:** Consider how the composition of the urn changes after each draw and how that affects the probability of success on subsequent draws.

**Solution:**
**Answer:**
1. Drawing without replacement alters the total number of items and favourable items in the urn after each draw.
2. Consequently, the probability of success $p$ changes from trial to trial, violating the constant probability condition required for Bernoulli trials.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [binomial-distribution, formula, pmf]
- **Source:** binomial-probability-distribution

**Front:** What is the general binomial probability formula $P(r \text{ successes})$ for getting exactly $r$ successes in $n$ independent Bernoulli trials with success probability $p$?

**Hint:** Combine the probability of one specific sequence of $r$ successes and $n-r$ failures with the number of ways to arrange them.

**Solution:**
**Answer:**
1. The probability of a specific sequence of $r$ successes and $n-r$ failures is $p^r q^{n-r}$.
2. The number of ways to arrange $r$ successes among $n$ trials is the combination ${^nC_r}$.
3. Therefore, $p(r) = {^nC_r} p^r q^{n-r}$ for $r \in \{0, 1, 2, \dots, n\}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [binomial-distribution, cumulative-probability, at-least]
- **Source:** binomial-probability-distribution

**Front:** How do you set up the formula for finding the probability of getting **at least $r$ successes** in $n$ independent Bernoulli trials?

**Hint:** "At least $r$ successes" means $r$ or more successes, so sum the exact probabilities from $r$ up to $n$, or use the complement.

**Solution:**
**Answer:**
1. Sum the exact binomial probabilities from $k = r$ to $n$:
$$P(\ge r) = \sum_{k=r}^{n} {^nC_k} p^k q^{n-k}$$
2. Alternatively, use the complement rule for small $r$:
$$P(\ge r) = 1 - \sum_{k=0}^{r-1} {^nC_k} p^k q^{n-k}$$

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [binomial-distribution, cumulative-probability, at-most]
- **Source:** binomial-probability-distribution

**Front:** What is the formula for the cumulative probability of getting **at most $r$ successes** in $n$ independent Bernoulli trials?

**Hint:** "At most $r$" means anywhere from $0$ up to $r$ successes inclusive.

**Solution:**
**Answer:**
1. Sum all exact binomial probabilities from $k = 0$ up to $k = r$:
$$P(\le r) = \sum_{k=0}^{r} {^nC_k} p^k q^{n-k}$$
2. This expands to ${^nC_0} q^n + {^nC_1} p^1 q^{n-1} + \dots + {^nC_r} p^r q^{n-r}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [binomial-distribution, proof, combinatorics]
- **Source:** binomial-probability-distribution

**Front:** Outline the step-by-step derivation for why a single specific sequence of $r$ successes followed by $n-r$ failures has probability $p^r q^{n-r}$.

**Hint:** Use the multiplication rule for independent events across the individual trials.

**Solution:**
**Answer:**
1. Let the first $r$ trials be successes ($S$) and the remaining $n-r$ trials be failures ($F$).
2. By independence, the probability of this joint sequence is the product of individual probabilities:
$$P(\underbrace{S \dots S}_{r} \underbrace{F \dots F}_{n-r}) = \underbrace{P(S)\dots P(S)}_{r} \times \underbrace{P(F)\dots P(F)}_{n-r}$$
3. Substituting $P(S) = p$ and $P(F) = q$ gives $p^r q^{n-r}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [binomial-distribution, recurrence-relation, proof]
- **Source:** recurrence-relation

**Front:** State the recurrence relation expressing $P(r+1)$ in terms of $P(r)$ for a binomial distribution, and explain how the ratio of combinations $\frac{{^nC_{r+1}}}{{^nC_r}}$ simplifies.

**Hint:** Take the ratio $\frac{P(r+1)}{P(r)}$ and express factorials in expanded form.

**Solution:**
**Answer:**
1. The recurrence relation is:
$$P(r+1) = \left(\frac{n - r}{r + 1}\right) \left(\frac{p}{1 - p}\right) P(r)$$
2. The combination ratio simplifies as:
$$\frac{{^nC_{r+1}}}{{^nC_r}} = \frac{\frac{n!}{(r+1)!(n-r-1)!}}{\frac{n!}{r!(n-r)!}} = \frac{r!(n-r)!}{(r+1)!(n-r-1)!} = \frac{n - r}{r + 1}$$

---

## Card 9
- **Asset:** assets/binomial-pmf.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [binomial-distribution, pmf, graphical-interpretation]
- **Source:** binomial-probability-distribution

**Front:** According to the probability mass function plot of the binomial distribution, how does changing the success probability $p$ (e.g., from $0.2$ to $0.5$ to $0.8$) affect the symmetry and shape of the distribution for a fixed $n$?

**Hint:** Consider whether the distribution is skewed or symmetric when $p = 0.5$ versus when $p \neq 0.5$.

**Solution:**
**Answer:**
1. When $p = 0.5$, the PMF is perfectly symmetric around its mean $\mu = np$.
2. When $p < 0.5$ (e.g., $0.2$), the distribution is positively skewed (right-tailed).
3. When $p > 0.5$ (e.g., $0.8$), the distribution is negatively skewed (left-tailed).

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [binomial-distribution, dice, exact-probability]
- **Source:** binomial-probability-distribution

**Front:** A fair die is rolled $5$ times, and getting a $6$ is a success. Set up the expression for the probability of getting exactly $2$ successes.

**Hint:** Identify $n, p, q,$ and $r$, then apply the binomial probability formula $p(r) = {^nC_r} p^r q^{n-r}$.

**Solution:**
**Answer:**
1. Here $n = 5$, $p = \frac{1}{6}$, $q = \frac{5}{6}$, and $r = 2$.
2. Applying the formula:
$$p(2) = {^5C_2} \left(\frac{1}{6}\right)^2 \left(\frac{5}{6}\right)^3$$
3. Evaluating gives $10 \times \frac{1}{36} \times \frac{125}{216} = \frac{625}{3888}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [binomial-distribution, hurdle-race, complement]
- **Source:** binomial-probability-distribution

**Front:** In a hurdle race where a runner clears $9$ hurdles with success probability $p = \frac{2}{3}$ (clearing) and failure probability $q = \frac{1}{3}$ (knocking down), how do you set up the probability of knocking down **fewer than $2$ hurdles**?

**Hint:** Define success as knocking down a hurdle ($p = \frac{1}{3}$), and translate "fewer than $2$" into specific values of $r$.

**Solution:**
**Answer:**
1. Let success ($S$) be knocking down a hurdle, so $p = \frac{1}{3}$ and $q = \frac{2}{3}$ with $n = 9$.
2. "Fewer than $2$ hurdles" means $r < 2$, which corresponds to $r = 0$ or $r = 1$.
3. Sum the two cases:
$$P(r < 2) = {^9C_0}\left(\frac{1}{3}\right)^0\left(\frac{2}{3}\right)^9 + {^9C_1}\left(\frac{1}{3}\right)^1\left(\frac{2}{3}\right)^8$$

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [random-walk, binomial-distribution, symmetry]
- **Source:** binomial-probability-distribution

**Front:** A drunkard takes $11$ steps, each forward with probability $0.4$ or backward with probability $0.6$. When finding the probability of being **one step away** from the starting point, what are the two mutually exclusive $(F, B)$ cases for forward ($F$) and backward ($B$) steps?

**Hint:** "One step away" means net displacement is either $+1$ or $-1$ from the start.

**Solution:**
**Answer:**
1. Total steps $F + B = 11$.
2. **Case 1 ($1$ step ahead):** $F - B = 1 \implies F = 6, B = 5$.
3. **Case 2 ($1$ step behind):** $B - F = 1 \implies F = 5, B = 6$.
4. The total probability is the sum of these two mutually exclusive binomial probabilities.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [coin-toss, binomial-coefficients, series-summation]
- **Source:** binomial-probability-distribution

**Front:** When finding the probability that a coin tossed $n$ times shows an **odd number of heads**, how does the binomial series expansion of $(1+x)^n$ help evaluate the sum of odd coefficients ${^nC_1} + {^nC_3} + {^nC_5} + \dots$?

**Hint:** Evaluate $(1+x)^n - (1-x)^n$ at $x = 1$.

**Solution:**
**Answer:**
1. The total outcomes in $n$ tosses is $2^n$, and the favourable outcomes for odd heads is ${^nC_1} + {^nC_3} + {^nC_5} + \dots$.
2. Using the binomial expansion difference $(1+x)^n - (1-x)^n$, setting $x = 1$ isolates the sum of odd-indexed binomial coefficients as $2^{n-1}$.
3. Thus the probability is $\frac{2^{n-1}}{2^n} = \frac{1}{2}$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [binomial-distribution, terminology, at-least-vs-at-most]
- **Source:** binomial-probability-distribution

**Front:** Contrast the exact range of $r$ values included when calculating **"at least $r$ successes"** versus **"at most $r$ successes"** in $n$ trials.

**Hint:** Look at the boundary direction: does "at least" go up to $n$ or down to $0$?

**Solution:**
**Answer:**
1. **At least $r$ successes:** Includes $r, r+1, r+2, \dots, n$ (summing from $k=r$ to $n$, or $1 - \sum_{k=0}^{r-1}$).
2. **At most $r$ successes:** Includes $0, 1, 2, \dots, r$ (summing from $k=0$ to $r$).

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [conditional-probability, independence, sampling]
- **Source:** binomial-probability-distribution

**Front:** Why can you apply the binomial distribution when drawing balls from an urn *with replacement*, but why does it fail when drawing *without replacement*?

**Hint:** Check condition 2 (independence) and condition 4 (constant probability of success).

**Solution:**
**Answer:**
1. **With replacement:** Each draw is independent and the proportion of success items in the urn remains constant ($p$ is fixed). Bernoulli conditions hold.
2. **Without replacement:** Draws are dependent and the probability of success changes after each draw, violating Bernoulli trial assumptions.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, binomial-formula, combinations]
- **Source:** common-mistakes

**Front:** What is the most common conceptual error students make regarding the combination factor ${^nC_r}$ in the binomial probability formula, and what does $p^r q^{n-r}$ actually represent by itself?

**Hint:** Think about whether successes and failures have to occur in one rigid order.

**Solution:**
**Answer:**
1. **Trap:** Forgetting ${^nC_r}$ and writing $P(r) = p^r q^{n-r}$.
2. **Correction:** $p^r q^{n-r}$ is the probability of *one specific ordered sequence* (e.g., first $r$ trials success, rest failure). Multiplying by ${^nC_r}$ accounts for all possible orderings of the $r$ successes among $n$ trials.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, inequality-interpretation, counting]
- **Source:** common-mistakes

**Front:** A student calculates the probability of getting "fewer than $2$ successes" in $5$ trials by summing binomial probabilities for $r = 0, 1,$ and $2$. What is the flaw in this calculation?

**Hint:** Does "fewer than $2$" strictly include or exclude the number $2$?

**Solution:**
**Answer:**
1. **Trap:** Including $r = 2$ when evaluating "fewer than $2$".
2. **Correction:** "Fewer than $2$" means $r < 2$, which strictly includes only $r = 0$ and $r = 1$. Including $r = 2$ calculates "at most $2$".

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, random-walk, symmetry]
- **Source:** common-mistakes

**Front:** When a problem asks for the probability of being $1$ step away from the origin after $n$ steps in a 1D random walk, why is computing only the positive displacement case ($+1$) a trap?

**Hint:** Can a position be $1$ step away in more than one direction on a line?

**Solution:**
**Answer:**
1. **Trap:** Only calculating the forward-heavy case ($F - B = 1$) and ignoring the backward-heavy case ($B - F = 1$).
2. **Correction:** Being "one step away" is symmetric and can occur via $1$ step ahead or $1$ step behind. Both mutually exclusive cases must be added.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, conceptual, bernoulli-trials]
- **Source:** openlearn-quiz

**Front:** In a sequence of Bernoulli trials, what happens to the probability of success $p$ from one trial to the next?

**Hint:** Review the four defining conditions of Bernoulli trials.

**Solution:**
**Answer:**
1. By definition, Bernoulli trials require the probability of success $p$ to remain **strictly constant** across every trial ($p + q = 1$).
2. It neither increases nor decreases from trial to trial.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, calculation, binomial-distribution]
- **Source:** openlearn-quiz

**Front:** If a fair coin is tossed $5$ times, what is the exact probability of getting exactly $3$ heads?

**Hint:** Use $n = 5$, $p = \frac{1}{2}$, $q = \frac{1}{2}$, and $r = 3$ in $p(r) = {^nC_r} p^r q^{n-r}$.

**Solution:**
**Answer:**
1. Substitute $n = 5, r = 3, p = \frac{1}{2}, q = \frac{1}{2}$:
$$p(3) = {^5C_3} \left(\frac{1}{2}\right)^3 \left(\frac{1}{2}\right)^2$$
2. Since ${^5C_3} = 10$ and $\left(\frac{1}{2}\right)^5 = \frac{1}{32}$, the probability is $\frac{10}{32} = \frac{5}{16}$.

---
