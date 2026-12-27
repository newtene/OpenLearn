---
deckId: "jee-mathematics-probability-random-variables-and-expectation-deck-01"
lessonId: "jee-mathematics-probability-random-variables-and-expectation"
title: "Random Variables, Discrete Distributions, Mean, Variance, and Expectation"
subject: "Mathematics"
chapter: "Probability"
description: "Comprehensive flashcards covering random variable classification, discrete probability distribution validity, mean, variance shortcut formula, standard deviation, and mathematical expectation in games of chance."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [random-variable, discrete-vs-continuous, definitions]
- **Source:** lesson notes ("Discrete vs. Continuous Random Variables")

**Front:** What is a random variable, and what distinguishes a discrete random variable from a continuous random variable?

**Hint:** Think about whether the possible values are obtained by counting isolated numbers or measuring across an interval.

**Solution:**
**Answer:** A random variable is a real-valued function whose domain is the sample space of a random experiment.
1. **Discrete Random Variable:** Takes only finitely many or countably distinct isolated values (typically obtained by *counting*).
2. **Continuous Random Variable:** Takes any value within a continuous real interval (typically obtained by *measuring*).

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [probability-distribution, discrete-random-variable, axioms]
- **Source:** lesson notes ("Probability Distribution of a Discrete Random Variable")

**Front:** What constitutes the probability distribution of a discrete random variable, and what are the two fundamental axiomatic conditions every valid probability function $P(x_i) = p_i$ must satisfy?

**Hint:** Consider the sum of all probabilities and the allowable range for each individual probability value.

**Solution:**
**Answer:** The probability distribution of a discrete random variable is the set of pairs $(x_i, p_i)$ pairing each possible value $x_i$ with its probability $p_i = P(x = x_i)$. The two fundamental axioms are:
1. Non-negativity: $p_i \ge 0$ for every $i$.
2. Normalization: $\sum_{i=1}^n p_i = 1$ over all mutually exclusive and exhaustive outcomes.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [mathematical-expectation, games-of-chance, rewards]
- **Source:** lesson notes ("Mathematical Expectation (P x M)")

**Front:** How is mathematical expectation defined in terms of probability of success and financial reward, and what does it represent conceptually?

**Hint:** Think of the product of winning probability and stake/prize money in a game of chance.

**Solution:**
**Answer:** Mathematical expectation is defined as the product $P \times M$, where $P$ is the probability of success and $M$ is the reward received upon success. Conceptually, it represents the fair long-term average payout or player's equitable share in a game of chance.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [probability-distribution, normalization, axioms]
- **Source:** lesson notes ("Probability Distribution of a Discrete Random Variable")

**Front:** What equation expresses the total probability axiom for a discrete random variable taking values $x_1, x_2, \dots, x_n$ with probabilities $p_1, p_2, \dots, p_n$?

**Hint:** The sum of probabilities across all exhaustive and mutually exclusive outcomes must equal what number?

**Solution:**
**Answer:** The normalization equation is:
$$\sum_{i=1}^n p_i = p_1 + p_2 + \dots + p_n = 1$$
along with $p_i \ge 0$ for all $1 \le i \le n$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [mean, weighted-average, discrete-distribution]
- **Source:** lesson notes ("Mean, Variance, and Standard Deviation")

**Front:** What is the formula for the mean ($\mu$) (or expected value $E(X)$) of a discrete random variable $X$ taking values $x_i$ with probabilities $p_i$?

**Hint:** It is a probability-weighted average of all possible values of $X$.

**Solution:**
**Answer:** The mean $\mu$ is given by:
$$\mu = \sum_{i=1}^n x_i p_i$$
provided that $\sum_{i=1}^n p_i = 1$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [variance, shortcut-formula, dispersion]
- **Source:** lesson notes ("Mean, Variance, and Standard Deviation")

**Front:** What are the two equivalent formulas for the variance ($\sigma^2$) of a discrete random variable $X$?

**Hint:** One formula uses squared deviations from the mean; the other uses the mean of squares minus the square of the mean.

**Solution:**
**Answer:** The two equivalent formulas for variance $\sigma^2$ are:
1. Definition formula: $\sigma^2 = \sum_{i=1}^n p_i (x_i - \mu)^2$
2. Shortcut formula: $\sigma^2 = \sum_{i=1}^n p_i x_i^2 - \mu^2$

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [standard-deviation, variance, dispersion]
- **Source:** lesson notes ("Mean, Variance, and Standard Deviation")

**Front:** How is the standard deviation ($SD$) of a discrete random variable related to its variance ($\sigma^2$)?

**Hint:** It brings the unit of spread back to the original linear units of $X$.

**Solution:**
**Answer:** The standard deviation is the non-negative square root of the variance:
$$SD = +\sqrt{\sigma^2}$$

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [variance-derivation, algebraic-expansion, expectation]
- **Source:** lesson notes ("Step-by-Step Derivation of the Shortcut Formula")

**Front:** Outline the step-by-step algebraic expansion of $\sum p_i (x_i - \mu)^2$ to derive the shortcut variance formula $\sigma^2 = \sum p_i x_i^2 - \mu^2$.

**Hint:** Expand the binomial $(x_i - \mu)^2 = x_i^2 - 2\mu x_i + \mu^2$ and distribute the summation over the three terms.

**Solution:**
**Answer:** 
1. Expand the square: $\sum p_i (x_i^2 - 2\mu x_i + \mu^2)$.
2. Distribute summation: $\sum p_i x_i^2 - 2\mu \sum p_i x_i + \mu^2 \sum p_i$.
3. Substitute $\sum p_i x_i = \mu$ and $\sum p_i = 1$:
$$\sum p_i x_i^2 - 2\mu(\mu) + \mu^2(1) = \sum p_i x_i^2 - \mu^2$$

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [unknown-constant, probability-distribution, sum-to-one]
- **Source:** lesson notes ("Example 2: Finding an Unknown Constant in a Probability Distribution")

**Front:** If a discrete random variable $X$ takes values $1, 2, 3, 4$ with probabilities $k, 2k, 3k, 4k$ respectively, what is the value of $k$?

**Hint:** Sum all probability terms, set the sum equal to $1$, and solve for $k$.

**Solution:**
**Answer:** 
1. Sum the probabilities: $k + 2k + 3k + 4k = 10k$.
2. Equate to $1$: $10k = 1$.
3. Solve for $k$: $k = \frac{1}{10}$.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conditional-probability, combinations, drawing-without-replacement]
- **Source:** lesson notes ("Example 3: Probability Distribution of Red Balls Drawn Without Replacement")

**Front:** When drawing $3$ balls without replacement from a bag with $5$ white and $4$ red balls, what is the probability of getting exactly $x = 1$ red ball?

**Hint:** Account for all three mutually exclusive positions where the single red ball can appear in the 3 draws ($R\bar{R}\bar{R}$, $\bar{R}R\bar{R}$, $\bar{R}\bar{R}R$).

**Solution:**
**Answer:** 
1. Total balls $= 9$. The red ball can be drawn on the 1st, 2nd, or 3rd draw.
2. Sum the three sequential probabilities:
$$\left(\frac{4}{9} \times \frac{5}{8} \times \frac{4}{7}\right) + \left(\frac{5}{9} \times \frac{4}{8} \times \frac{4}{7}\right) + \left(\frac{5}{9} \times \frac{4}{8} \times \frac{4}{7}\right)$$
3. Simplifying gives $\frac{80 + 80 + 80}{504} = \frac{240}{504} = \frac{10}{21}$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [mean-computation, tabular-data, weighted-average]
- **Source:** lesson notes ("Example 4: Tabular Mean Computation")

**Front:** Find the mean $\mu$ for a discrete random variable with values $x_i \in \{1, 2, 3, 4, 5, 6\}$ and corresponding probabilities $p_i \in \{0.1, 0.2, 0.1, 0.3, 0.2, 0.1\}$.

**Hint:** Compute $\sum x_i p_i$ by multiplying each value by its probability and adding them up.

**Solution:**
**Answer:** 
1. Verify $\sum p_i = 0.1 + 0.2 + 0.1 + 0.3 + 0.2 + 0.1 = 1$.
2. Compute $\mu = 1(0.1) + 2(0.2) + 3(0.1) + 4(0.3) + 5(0.2) + 6(0.1)$.
3. $\mu = 0.1 + 0.4 + 0.3 + 1.2 + 1.0 + 0.6 = 3.6$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [mean-variance, hypergeometric, combinations]
- **Source:** lesson notes ("Example 5: Mean and Variance of Bad Eggs Drawn")

**Front:** If $3$ eggs are drawn simultaneously from a basket containing $2$ bad eggs and $10$ good eggs, what is the mean number ($\mu$) of bad eggs drawn?

**Hint:** Use combinations ${}^{12}C_3 = 220$ for the denominator and compute probabilities for $x = 0, 1, 2$.

**Solution:**
**Answer:** 
1. Probabilities: $P(0) = \frac{{}^{10}C_3}{{}^{12}C_3} = \frac{6}{11}$, $P(1) = \frac{{}^{2}C_1{}^{10}C_2}{{}^{12}C_3} = \frac{9}{22}$, $P(2) = \frac{{}^{2}C_2{}^{10}C_1}{{}^{12}C_3} = \frac{1}{22}$.
2. Mean $\mu = \sum x_i p_i = 0\left(\frac{6}{11}\right) + 1\left(\frac{9}{22}\right) + 2\left(\frac{1}{22}\right) = \frac{11}{22} = \frac{1}{2}$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tournament-expectation, proportional-probability, prize-pool]
- **Source:** lesson notes ("Example 6: 4-Player Tournament Prize Expectation")

**Front:** In a 4-player tournament where player $P_i$'s winning probability is proportional to $i$ ($i = 1,2,3,4$), what is the expected payout for player $P_2$ from a Rs. $10,000$ prize pool?

**Hint:** Find the normalization constant $k$ such that $\sum ki = 1$, then multiply $P(P_2)$ by $10,000$.

**Solution:**
**Answer:** 
1. $\sum_{i=1}^4 ki = 10k = 1 \implies k = \frac{1}{10}$.
2. $P(P_2) = \frac{2}{10} = \frac{1}{5}$.
3. Expectation $= \frac{1}{5} \times 10,000 = \text{Rs. } 2000$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [interrupted-game, fair-division, conditional-probability]
- **Source:** lesson notes ("Example 7: Fair Division of Prize Money in an Interrupted Game")

**Front:** Two players of equal skill $A$ and $B$ stop playing when $A$ needs $3$ points and $B$ needs $2$ points to win a Rs. $16,000$ prize. What is $A$'s fair share?

**Hint:** List all mutually exclusive ways $A$ can reach 3 points before $B$ reaches 2 points in at most 4 rounds ($AAA, BAAA, ABAA, AABA$).

**Solution:**
**Answer:** 
1. $A$'s winning probability is $P(AAA) + P(BAAA) + P(ABAA) + P(AABA) = \frac{1}{8} + \frac{1}{16} + \frac{1}{16} + \frac{1}{16} = \frac{5}{16}$.
2. $A$'s expectation $= \frac{5}{16} \times 16,000 = \text{Rs. } 5000$.

## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [discrete-vs-continuous, tabular-comparison, characteristics]
- **Source:** lesson notes ("Discrete vs. Continuous Random Variables table")

**Front:** How do discrete and continuous random variables differ in the nature of their values and typical experimental actions?

**Hint:** Contrast countable isolated values (counting) with unbroken intervals (measuring).

**Solution:**
**Answer:** 
1. **Discrete Random Variable:** Takes isolated, countable (finitely many) values; typical action is *counting* (e.g., number of bad eggs).
2. **Continuous Random Variable:** Takes any value within a continuous real interval; typical action is *measuring* (e.g., height or weight).

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [mean-vs-variance, center-vs-spread, statistical-measures]
- **Source:** lesson notes ("Mean, Variance, and Standard Deviation")

**Front:** What statistical properties do the mean ($\mu$) and variance ($\sigma^2$) measure respectively in a probability distribution?

**Hint:** One measures central tendency (expected center of mass), while the other measures dispersion or scatter around that center.

**Solution:**
**Answer:** 
1. **Mean ($\mu$):** Measures the central tendency (probability-weighted center of gravity) of the random variable.
2. **Variance ($\sigma^2$):** Measures the dispersion or spread of the values around the mean $\mu$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [variance-trap, minus-mu-squared, common-mistakes]
- **Source:** lesson notes ("Common Mistakes and JEE Traps #1")

**Front:** What is the critical error students make when computing variance using the formula $\sigma^2 = \sum p_i x_i^2$, and what is the correct formula?

**Hint:** Remember that the spread formula requires subtracting the squared mean.

**Solution:**
**Answer:** 
- **Wrong:** Forgetting to subtract $\mu^2$, i.e., writing $\sigma^2 = \sum p_i x_i^2$.
- **Right:** $\sigma^2 = \sum p_i x_i^2 - \mu^2$. Omitting $-\mu^2$ overestimates variance.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [variance-calculation, squaring-probabilities, common-mistakes]
- **Source:** lesson notes ("Common Mistakes and JEE Traps #2")

**Front:** In computing the first term of variance $\sum p_i x_i^2$, what improper term do students sometimes square instead of $x_i$?

**Hint:** Make sure you square the variable values $x_i$, not the probabilities $p_i$.

**Solution:**
**Answer:** 
- **Wrong:** Squaring probabilities ($p_i^2 x_i$) or squaring the sum $(\sum p_i x_i)^2$.
- **Right:** Square only the random variable values ($x_i^2$), multiply by $p_i$, and then sum them up.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [probability-mass-function, graphical-representation, discrete-distribution]
- **Source:** lesson notes ("Probability mass function of a discrete random variable")
- **Asset:** assets/discrete-probability-distribution.webp

**Front:** What does the graphical representation of a discrete probability distribution (probability mass function) typically display on its horizontal and vertical axes?

**Hint:** The x-axis represents the possible values $x_i$, and the y-axis represents their probabilities $P(x_i)$.

**Solution:**
**Answer:** 
1. **Horizontal Axis ($x$-axis):** Displays the distinct possible values $x_1, x_2, \dots, x_n$ of the discrete random variable.
2. **Vertical Axis ($y$-axis):** Displays the corresponding probability values $P(x_i) = p_i$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [self-test, variance-calculation, quick-check]
- **Source:** lesson notes ("Quick Check #1")

**Front:** If a discrete random variable $X$ takes values $0, 1, 2$ with probabilities $\frac{1}{4}, \frac{1}{2}, \frac{1}{4}$ respectively, what is its variance $\sigma^2$?

**Hint:** Compute $\mu = 1$, then compute $\sum p_i x_i^2 = \frac{3}{2}$, and apply $\sigma^2 = \sum p_i x_i^2 - \mu^2$.

**Solution:**
**Answer:** 
1. Mean $\mu = 0\left(\frac{1}{4}\right) + 1\left(\frac{1}{2}\right) + 2\left(\frac{1}{4}\right) = 1$.
2. $\sum p_i x_i^2 = 0^2\left(\frac{1}{4}\right) + 1^2\left(\frac{1}{2}\right) + 2^2\left(\frac{1}{4}\right) = \frac{3}{2}$.
3. Variance $\sigma^2 = \frac{3}{2} - 1^2 = \frac{1}{2}$.
