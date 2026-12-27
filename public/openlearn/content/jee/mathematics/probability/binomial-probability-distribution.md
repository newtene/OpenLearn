## Introduction

Suppose you flip a coin $10$ times, roll a pair of dice $6$ times, or attempt $9$ hurdles in a race. In each case, you are repeating the same simple experiment a fixed number of times, where each attempt has only two outcomes we care about: either the event happens (**success**) or it does not (**failure**).

Why does this matter for JEE? Many probability problems look intimidating because they ask for outcomes across $6$, $9$, or $11$ repeated steps. Trying to list the entire sample space would take forever ($2^{11} = 2048$ outcomes for $11$ steps!). **Bernoulli trials** and the **Binomial Probability Distribution** give us a compact, exact formula to compute these probabilities in seconds.

**Prerequisites:** Before starting, make sure you are comfortable with:
- Basic probability ($0 \le P(A) \le 1$ and $P(\bar{A}) = 1 - P(A)$)
- Independent events ($P(A \cap B) = P(A) P(B)$)
- Combinations (${^nC_r} = \frac{n!}{r!(n-r)!}$)

---

## Bernoulli Trials: The Four Defining Conditions

In a repeated random experiment such as tossing a coin or die repeatedly, or drawing a marble from an urn with replacement each individual toss or selection is called a **trial**. When the probability of a particular event does not change from one trial to the next, the trials are called **Bernoulli trials** (named after James Bernoulli, who studied them at the end of the seventeenth century).

Trials of a random experiment are called **Bernoulli trials** if and only if they satisfy all four of the following conditions:

1. **Finite number of trials:** There must be a fixed, finite number of trials $n$ ($n \in \mathbb{Z}^+$).
2. **Independence:** The trials must be mutually independent the outcome of one trial does not affect the outcome of any other trial.
3. **Exactly two outcomes per trial:** Each trial results in one of two mutually exclusive outcomes, labelled **success** ($S$) or **failure** ($F$).
4. **Constant probability of success:** The probability of success $P(S) = p$ remains the same in every trial, and the probability of failure is $P(F) = q = 1 - p$, so that:

$$
p + q = 1, \qquad 0 \le p \le 1
$$

```mermaid
flowchart TD
    A["Random Experiment"] --> B["n Independent Trials (Bernoulli Trials)"]
    B --> C{"Each trial has 2 outcomes"}
    C -->|"Success (S)"| D["P(S) = p"]
    C -->|"Failure (F)"| E["P(F) = q = 1 - p"]
    D --> F["p + q = 1"]
    E --> F
```

**Domain & Edge-Case Check:**
- If $p = 0$, success is impossible in every trial ($q = 1$).
- If $p = 1$, success is certain in every trial ($q = 0$).
- If items are drawn *without replacement* from a finite bag, the probability changes on each draw so those trials are **not** Bernoulli trials.

### Example 1: Identifying Bernoulli Trials in Repeated Dice Throws

A pair of dice is thrown $6$ times, and getting a doublet is considered a success. Verify whether this experiment consists of Bernoulli trials and determine $n$, $p$, and $q$.

**Idea / Strategy:** Check each of the four defining conditions of Bernoulli trials, then count the total and favourable outcomes for a single throw of a pair of dice.

1. **Finite trials:** The pair of dice is thrown $6$ times, so $n = 6$ (finite).
2. **Independence:** Each throw of the dice is unaffected by previous throws, so the trials are independent.
3. **Two outcomes:** In each throw, either we get a doublet (**success**, $S$) or we do not (**failure**, $F$).
4. **Constant probability:** In a single throw of a pair of dice, the total number of equally likely outcomes is $6 \times 6 = 36$. The doublets are $(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)$ that is, $6$ favourable outcomes. Thus, in every throw:

$$
p = P(\text{success}) = \frac{6}{36} = \frac{1}{6}
$$

$$
q = P(\text{failure}) = 1 - p = 1 - \frac{1}{6} = \frac{5}{6}
$$

Since all four conditions hold with $n = 6$, $p = \frac{1}{6}$, and $q = \frac{5}{6}$, this experiment consists of Bernoulli trials.

---

## Binomial Probability Distribution

Suppose we perform $n$ Bernoulli trials where the probability of success in each trial is $p$ and the probability of failure is $q = 1 - p$. What is the probability of getting **exactly $r$ successes** (and therefore $n - r$ failures) out of $n$ trials?

![Probability mass function plot of the binomial distribution for different values of n and p](assets/binomial-pmf.webp)
*Figure: Probability mass function of the Binomial Distribution showing how P(r) varies with the number of trials n and success probability p.*

### Formula and Derivation

For $n$ independent Bernoulli trials, the probability of getting exactly $r$ successes is:

$$
P(r \text{ successes}) = p(r) = {^nC_r} p^r q^{n-r}, \qquad r \in \{0, 1, 2, \dots, n\}
$$

**Step-by-Step Proof:**

1. Consider one specific sequence where the first $r$ trials are successes and the remaining $(n - r)$ trials are failures:

$$
\underbrace{S S S \dots S}_{r \text{ times}} \underbrace{F F F \dots F}_{(n-r) \text{ times}}
$$

2. Because all $n$ trials are independent, the probability of this specific sequence is the product of the individual probabilities:

$$
P(\underbrace{S S S \dots S}_{r \text{ times}} \underbrace{F F F \dots F}_{(n-r) \text{ times}}) = \underbrace{P(S) P(S) \dots P(S)}_{r \text{ times}} \times \underbrace{P(F) P(F) \dots P(F)}_{(n-r) \text{ times}} = p^r q^{n-r}
$$

3. However, the $r$ successes and $(n - r)$ failures do not have to occur in that exact order. The total number of distinct ways to arrange $r$ identical $S$'s and $(n - r)$ identical $F$'s is:

$$
\frac{n!}{r!(n-r)!} = {^nC_r}
$$

4. Each of these ${^nC_r}$ mutually exclusive arrangements has the exact same probability $p^r q^{n-r}$. Summing over all arrangements gives:

$$
p(r) = {^nC_r} p^r q^{n-r}
$$

### Three Standard Cases

Depending on what a question asks, we use one of three forms:

| Case | Meaning | Formula |
| --- | --- | --- |
| **Case I: Exact** | Success **exactly $r$ times** out of $n$ trials | $p(r) = {^nC_r} p^r q^{n-r}$ |
| **Case II: At least** | Success **at least $r$ times** out of $n$ trials | $P(\ge r) = {^nC_r} p^r q^{n-r} + {^nC_{r+1}} p^{r+1} q^{n-r-1} + \dots + {^nC_n} p^n$ |
| **Case III: At most** | Success **at most $r$ times** out of $n$ trials | $P(\le r) = {^nC_0} q^n + {^nC_1} p^1 q^{n-1} + {^nC_2} p^2 q^{n-2} + \dots + {^nC_r} p^r q^{n-r}$ |

### Example 2: Exact, At Least, and At Most Probabilities for Doublets

A pair of dice is thrown $6$ times, and getting a doublet is considered a success. Compute the probability of:
(i) no success
(ii) exactly one success
(iii) at least one success
(iv) at most one success

**Idea / Strategy:** From Example 1, we have $n = 6$, $p = \frac{1}{6}$, and $q = \frac{5}{6}$. Substitute the appropriate values of $r$ into $p(r) = {^6C_r} \left(\frac{1}{6}\right)^r \left(\frac{5}{6}\right)^{6-r}$.

**(i) No success ($r = 0$):**

$$
p(0) = {^6C_0} \left(\frac{1}{6}\right)^0 \left(\frac{5}{6}\right)^6 = 1 \times 1 \times \left(\frac{5}{6}\right)^6 = \left(\frac{5}{6}\right)^6
$$

**(ii) Exactly one success ($r = 1$):**

$$
p(1) = {^6C_1} \left(\frac{1}{6}\right)^1 \left(\frac{5}{6}\right)^5 = 6 \times \frac{1}{6} \times \left(\frac{5}{6}\right)^5 = \left(\frac{5}{6}\right)^5
$$

**(iii) At least one success ($r = 1, 2, 3, 4, 5, 6$):**

Summing over $r = 1$ to $6$:

$$
P(r \ge 1) = \sum_{r=1}^{6} {^6C_r} \left(\frac{1}{6}\right)^r \left(\frac{5}{6}\right)^{6-r} = {^6C_1}\left(\frac{1}{6}\right)\left(\frac{5}{6}\right)^5 + {^6C_2}\left(\frac{1}{6}\right)^2\left(\frac{5}{6}\right)^4 + {^6C_3}\left(\frac{1}{6}\right)^3\left(\frac{5}{6}\right)^3 + {^6C_4}\left(\frac{1}{6}\right)^4\left(\frac{5}{6}\right)^2 + {^6C_5}\left(\frac{1}{6}\right)^5\left(\frac{5}{6}\right) + {^6C_6}\left(\frac{1}{6}\right)^6
$$

Using the complement rule $P(r \ge 1) = 1 - p(0)$, this simplifies cleanly to:

$$
P(r \ge 1) = 1 - \left(\frac{5}{6}\right)^6
$$

**(iv) At most one success ($r = 0, 1$):**

$$
P(r \le 1) = \sum_{r=0}^{1} {^6C_r} \left(\frac{1}{6}\right)^r \left(\frac{5}{6}\right)^{6-r} = {^6C_0}\left(\frac{1}{6}\right)^0\left(\frac{5}{6}\right)^6 + {^6C_1}\left(\frac{1}{6}\right)^1\left(\frac{5}{6}\right)^5
$$

$$
= \left(\frac{5}{6}\right)^6 + \left(\frac{5}{6}\right)^5 = \left(\frac{5}{6}\right)^5 \left(\frac{5}{6} + 1\right) = \frac{11}{6}\left(\frac{5}{6}\right)^5
$$

### Example 3: Hurdle Race Knockdown Probability

In a hurdle race, a man has to clear $9$ hurdles. The probability that he clears a hurdle is $\frac{2}{3}$ and the probability that he knocks down the hurdle is $\frac{1}{3}$. Find the probability that he knocks down fewer than $2$ hurdles.

**Idea / Strategy:** Define "knocking down a hurdle" as **success**, so $p = \frac{1}{3}$ and $q = \frac{2}{3}$ with $n = 9$. "Fewer than $2$ hurdles" means $r < 2$, i.e., $r = 0$ or $r = 1$.

Here $n = 9$, $p = \frac{1}{3}$, and $q = \frac{2}{3}$. The required probability is:

$$
P(r < 2) = \sum_{r=0}^{1} {^9C_r} \left(\frac{1}{3}\right)^r \left(\frac{2}{3}\right)^{9-r} = {^9C_0} \left(\frac{1}{3}\right)^0 \left(\frac{2}{3}\right)^9 + {^9C_1} \left(\frac{1}{3}\right)^1 \left(\frac{2}{3}\right)^8
$$

Evaluate each term:

$$
P(r < 2) = 1 \times 1 \times \left(\frac{2}{3}\right)^9 + 9 \times \frac{1}{3} \times \left(\frac{2}{3}\right)^8 = \left(\frac{2}{3}\right)^9 + 3\left(\frac{2}{3}\right)^8
$$

Factor out $\left(\frac{2}{3}\right)^8$:

$$
P(r < 2) = \left(\frac{2}{3}\right)^8 \left(\frac{2}{3} + 3\right) = \frac{11}{3} \left(\frac{2}{3}\right)^8 = \frac{11 \times 2^8}{3^9}
$$

### Example 4: The Drunkard's 11-Step Random Walk

A drunkard takes a step forward or backward. The probability that he takes a step forward is $0.4$. Find the probability that at the end of $11$ steps he is one step away from the starting point.

**Idea / Strategy:** "One step away from the starting point" can happen in two mutually exclusive ways: either $1$ step **ahead** of the start, or $1$ step **behind** the start. Set up a linear equation for forward ($F$) and backward ($B$) steps.

Let $F$ be the number of forward steps and $B$ be the number of backward steps. Since total steps $F + B = 11$:
- **Case 1 ($1$ step ahead):** $F - B = 1 \implies F = 6$ and $B = 5$.
- **Case 2 ($1$ step behind):** $B - F = 1 \implies F = 5$ and $B = 6$.

Here $n = 11$, $p = \text{probability of a forward step} = 0.4 = \frac{2}{5}$, and $q = \text{probability of a backward step} = 1 - \frac{2}{5} = \frac{3}{5}$.

The required probability is the sum of the two cases:

$$
P(\text{one step away}) = {^{11}C_6} \left(\frac{2}{5}\right)^6 \left(\frac{3}{5}\right)^5 + {^{11}C_5} \left(\frac{2}{5}\right)^5 \left(\frac{3}{5}\right)^6
$$

Since ${^{11}C_6} = {^{11}C_5} = 462$, factor out ${^{11}C_5} \left(\frac{2}{5}\right)^5 \left(\frac{3}{5}\right)^5$:

$$
P(\text{one step away}) = {^{11}C_5} \left(\frac{2}{5}\right)^5 \left(\frac{3}{5}\right)^5 \left(\frac{2}{5} + \frac{3}{5}\right) = 462 \left(\frac{6}{25}\right)^5 \times 1 = 462 \left(\frac{6}{25}\right)^5
$$

### Example 5: Odd Number of Heads in $n$ Coin Tosses

A coin is tossed $n$ times. What is the chance that the head will present itself an odd number of times?

**Idea / Strategy:** Count the total equally likely outcomes in $n$ tosses ($2^n$) and sum the binomial coefficients for odd numbers of heads ($1, 3, 5, \dots$), or use the binomial distribution with $p = q = \frac{1}{2}$.

In $1$ throw of a coin, there are $2$ possible outcomes ($H$ or $T$). In $2$ throws, there are $2 \times 2 = 2^2$ outcomes. Continuing this way, in $n$ throws of a coin, the total number of outcomes is $2^n$.

The favourable outcomes are those in which head occurs $1$ time, $3$ times, $5$ times, and so on:

$$
\text{Favourable ways} = {^nC_1} + {^nC_3} + {^nC_5} + \dots
$$

Recall from the binomial expansion of $(1 + x)^n - (1 - x)^n$ at $x = 1$ that the sum of odd-indexed binomial coefficients equals $2^{n-1}$:

$$
{^nC_1} + {^nC_3} + {^nC_5} + \dots = 2^{n-1}
$$

Therefore, the required probability is:

$$
P = \frac{2^{n-1}}{2^n} = \frac{1}{2}
$$

Notice that this holds for **every** positive integer $n \ge 1$!

---

## Recurrence Relation for Binomial Probabilities

When you need to compute several consecutive probabilities $P(0), P(1), P(2), P(3), \dots$ computing ${^nC_r} p^r q^{n-r}$ from scratch each time is tedious. Instead, we can express $P(r+1)$ directly in terms of $P(r)$.

### Formula and Derivation

For $0 \le r \le n - 1$ and $0 < p < 1$:

$$
P(r+1) = \left(\frac{n - r}{r + 1}\right) \left(\frac{p}{1 - p}\right) P(r)
$$

**Step-by-Step Proof:**

1. Write down $P(r)$ and $P(r+1)$:

$$
p(r) = {^nC_r} p^r q^{n-r}, \qquad p(r+1) = {^nC_{r+1}} p^{r+1} q^{n-r-1}
$$

2. Take their ratio:

$$
\frac{P(r+1)}{P(r)} = \frac{{^nC_{r+1}}}{{^nC_r}} \times \frac{p^{r+1} q^{n-r-1}}{p^r q^{n-r}} = \frac{{^nC_{r+1}}}{{^nC_r}} \times \frac{p}{q}
$$

3. Simplify the ratio of combinations $\frac{{^nC_{r+1}}}{{^nC_r}}$:

$$
\frac{{^nC_{r+1}}}{{^nC_r}} = \frac{\frac{n!}{(r+1)!(n-r-1)!}}{\frac{n!}{r!(n-r)!}} = \frac{r!(n-r)!}{(r+1)!(n-r-1)!} = \frac{n - r}{r + 1}
$$

4. Substitute $q = 1 - p$ to get the recurrence relation:

$$
\frac{P(r+1)}{P(r)} = \frac{n - r}{r + 1} \times \frac{p}{1 - p} \implies P(r+1) = \left(\frac{n - r}{r + 1}\right) \left(\frac{p}{1 - p}\right) P(r)
$$

Once $P(0) = q^n$ is determined, this equation lets us compute $P(1), P(2), P(3), \dots$ sequentially.

### Example 6: Using the Recurrence Relation for Successive Probabilities

Using the recurrence relation, find $P(1)$ and $P(2)$ for the experiment in Example 2 (throwing a pair of dice $6$ times, where a doublet is a success, $p = \frac{1}{6}$), starting from $P(0) = \left(\frac{5}{6}\right)^6$.

**Idea / Strategy:** Apply $P(r+1) = \frac{n-r}{r+1} \frac{p}{1-p} P(r)$ first with $r = 0$, then with $r = 1$.

Here $n = 6$, $p = \frac{1}{6}$, and $1 - p = \frac{5}{6}$, so $\frac{p}{1 - p} = \frac{1/6}{5/6} = \frac{1}{5}$.

1. **Find $P(1)$ using $r = 0$:**

$$
P(1) = \left(\frac{6 - 0}{0 + 1}\right) \left(\frac{1}{5}\right) P(0) = 6 \times \frac{1}{5} \times \left(\frac{5}{6}\right)^6 = \left(\frac{5}{6}\right)^5
$$

2. **Find $P(2)$ using $r = 1$:**

$$
P(2) = \left(\frac{6 - 1}{1 + 1}\right) \left(\frac{1}{5}\right) P(1) = \frac{5}{2} \times \frac{1}{5} \times \left(\frac{5}{6}\right)^5 = \frac{1}{2} \left(\frac{5}{6}\right)^5
$$

Notice how both results match the direct formula ${^6C_r} (1/6)^r (5/6)^{6-r}$ without needing to recompute combinations or powers from scratch.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| --- | --- | --- |
| **Bernoulli Trial Probabilities** | $P(S) = p, \quad P(F) = q = 1 - p$ | $0 \le p \le 1$, $n$ finite independent trials |
| **Exact $r$ Successes** | $p(r) = {^nC_r} p^r q^{n-r}$ | $r \in \{0, 1, \dots, n\}$, $p + q = 1$ |
| **At Least $r$ Successes** | $P(\ge r) = \sum_{k=r}^{n} {^nC_k} p^k q^{n-k}$ | $0 \le r \le n$ |
| **At Most $r$ Successes** | $P(\le r) = \sum_{k=0}^{r} {^nC_k} p^k q^{n-k}$ | $0 \le r \le n$ |
| **Recurrence Relation** | $P(r+1) = \left(\frac{n - r}{r + 1}\right)\left(\frac{p}{1 - p}\right) P(r)$ | $0 \le r \le n - 1$, $0 < p < 1$ |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Correction (Right) |
| --- | --- |
| **Forgetting the ${^nC_r}$ factor:** Writing $P(r \text{ successes}) = p^r q^{n-r}$. | $p^r q^{n-r}$ is the probability of *one specific order*. Always multiply by ${^nC_r}$ to account for all possible positions of the $r$ successes. |
| **Confusing "fewer than $2$" with "at most $2$":** Including $r = 2$ when asked for fewer than $2$ successes. | "Fewer than $2$" means $r < 2$, so only $r = 0, 1$. "At most $2$" means $r \le 2$, so $r = 0, 1, 2$. |
| **Missing symmetric cases in random walks:** Computing only $6$ forward and $5$ backward steps when asked for "$1$ step away from start". | "One step away" includes both $+1$ ($6$ forward, $5$ backward) **and** $-1$ ($5$ forward, $6$ backward). |
| **Applying Binomial Distribution to dependent trials:** Using ${^nC_r} p^r q^{n-r}$ when balls are drawn *without replacement*. | Without replacement, $p$ changes after each draw, violating independence and constant $p$. Use combinations directly instead. |

---

## Quick Check (Try It Yourself)

1. A fair coin is tossed $5$ times. Find the probability of getting **exactly $3$ heads**.

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 5$, $p = \frac{1}{2}$, $q = \frac{1}{2}$, and $r = 3$:

$$
P(r = 3) = {^5C_3} \left(\frac{1}{2}\right)^3 \left(\frac{1}{2}\right)^2 = 10 \times \frac{1}{32} = \frac{5}{16}
$$

</details>

2. In the hurdle race from Example 3 ($9$ hurdles, probability of knocking down a hurdle is $\frac{1}{3}$), find the probability that the runner knocks down **at least $1$ hurdle**.

<details>
<summary>Show Answer & Explanation</summary>

Using the complement rule, "at least $1$ hurdle knocked down" is the complement of "$0$ hurdles knocked down" ($r = 0$):

$$
P(r \ge 1) = 1 - P(r = 0) = 1 - {^9C_0}\left(\frac{1}{3}\right)^0\left(\frac{2}{3}\right)^9 = 1 - \left(\frac{2}{3}\right)^9
$$

</details>

3. For a binomial distribution with $n = 8$ and $p = \frac{1}{4}$, use the recurrence relation to find the ratio $\frac{P(4)}{P(3)}$.

<details>
<summary>Show Answer & Explanation</summary>

Using $P(r+1) = \left(\frac{n-r}{r+1}\right)\left(\frac{p}{1-p}\right) P(r)$ with $n = 8$, $r = 3$, and $p = \frac{1}{4}$:

$$
\frac{P(4)}{P(3)} = \left(\frac{8 - 3}{3 + 1}\right) \left(\frac{1/4}{3/4}\right) = \frac{5}{4} \times \frac{1}{3} = \frac{5}{12}
$$

</details>

