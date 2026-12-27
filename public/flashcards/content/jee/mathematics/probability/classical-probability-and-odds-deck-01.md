---
deckId: "jee-mathematics-probability-classical-probability-and-odds-deck-01"
lessonId: "jee-mathematics-probability-classical-probability-and-odds"
title: "Classical Definition of Probability, Odds and Combinatorial Problems Deck 1"
subject: "Mathematics"
chapter: "Probability"
description: "Covers sample spaces, classical probability definition, complementary events, empirical probability, and odds conversion."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [probability, sample-space, foundations]
- **Source:** lesson-intro

**Front:**
What is a sample space ($S$) in probability theory, and what constitutes a simple (elementary) event versus a compound event?

**Hint:**
Think about the set of all possible outcomes of a random experiment and how individual outcomes relate to subsets.

**Solution:**
**Answer:**
1. The sample space ($S$) is the set of all possible distinct outcomes of a random experiment (e.g., $\{1, 2, 3, 4, 5, 6\}$ for a fair die).
2. A simple (or elementary) event consists of a single outcome from the sample space ($n(E) = 1$).
3. A compound event consists of two or more outcomes and represents a proper subset of $S$ containing multiple elementary outcomes.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [probability, mutually-exclusive, exhaustive]
- **Source:** lesson-intro

**Front:**
Define what it means for events to be mutually exclusive and exhaustive within a sample space $S$.

**Hint:**
Consider whether they can occur simultaneously and whether their collective union covers everything.

**Solution:**
**Answer:**
1. Two events $A$ and $B$ are mutually exclusive if they cannot happen at the same time, meaning $A \cap B = \phi$ (disjoint sets).
2. A set of events $A_1, A_2, \dots, A_n$ is exhaustive if their union covers the entire sample space: $\bigcup_{i=1}^n A_i = S$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [classical-probability, formula, bounds]
- **Source:** classical-definition

**Front:**
State the classical definition of probability $P(E)$ under the assumption of equally likely, mutually exclusive, and exhaustive outcomes, and state its fundamental range.

**Hint:**
Ratio of favorable outcomes to total outcomes, and its bounding values.

**Solution:**
**Answer:**
1. If $n(S) = n$ is the total number of equally likely outcomes and $n(E) = m$ are favorable to $E$, then $P(E) = \frac{m}{n} = \frac{n(E)}{n(S)}$.
2. The probability of any event always satisfies $0 \le P(E) \le 1$, where $P(\phi) = 0$ for an impossible event and $P(S) = 1$ for a sure event.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [classical-probability, phone-number, digits]
- **Source:** example-2

**Front:**
A person forgets the last two digits of a 7-digit telephone number, but remembers that both digits are distinct. If they randomly dial two distinct digits from $\{0, 1, \dots, 9\}$, what is the probability of dialing the correct number?

**Hint:**
Calculate the total number of ordered pairs of distinct digits out of 10.

**Solution:**
**Answer:**
1. The total number of equally likely ways to choose two distinct digits is $n(S) = 10 \times 9 = 90$.
2. Only $1$ pair of digits is correct, so $n(E) = 1$.
3. The required probability is $P(E) = \frac{1}{90}$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [classical-probability, telephone-number, restrictions]
- **Source:** example-2

**Front:**
Compare the probability of guessing the last two digits of a phone number when digits are known to be distinct versus when no restriction is given (digits can repeat).

**Hint:**
Find sample space sizes for $10 \times 9$ versus $10 \times 10$.

**Solution:**
**Answer:**
1. When digits are distinct, $n(S_1) = 10 \times 9 = 90$, giving $P(E_1) = \frac{1}{90}$.
2. When digits can repeat, $n(S_2) = 10 \times 10 = 100$, giving $P(E_2) = \frac{1}{100}$.
3. The restricted constraint reduces the sample space size, making the probability slightly higher ($\frac{1}{90} > \frac{1}{100}$).

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [complementary-events, formula]
- **Source:** complementary-events

**Front:**
State the complement relation for an event $A$ and its complement $\bar{A}$, and explain its derivation from outcome counts.

**Hint:**
If $m$ out of $n$ outcomes favor $A$, how many favor not $A$?

**Solution:**
**Answer:**
1. If $m$ out of $n$ outcomes favor $A$, then $n - m$ outcomes favor $\bar{A}$.
2. Thus $P(\bar{A}) = \frac{n - m}{n} = 1 - \frac{m}{n} = 1 - P(A)$.
3. This yields the fundamental identity $P(A) + P(\bar{A}) = 1$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [complementary-events, at-least-one, dice]
- **Source:** example-3

**Front:**
When rolling a pair of fair dice once, what is the probability of getting at least one $1$? Use the complement method.

**Hint:**
Find the probability that neither die shows a $1$, and subtract from $1$.

**Solution:**
**Answer:**
1. Total sample space size is $n(S) = 6 \times 6 = 36$.
2. The event "neither die shows $1$" means each die shows a number from $\{2, 3, 4, 5, 6\}$ ($5$ choices each), so $5 \times 5 = 25$ outcomes.
3. The probability of neither showing $1$ is $\frac{25}{36}$.
4. By complementation, $P(\text{at least one } 1) = 1 - \frac{25}{36} = \frac{11}{36}$.

---

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, dice, equal-likelihood]
- **Source:** common-mistakes

**Front:**
Why is it incorrect to partition rolling two dice into 4 events (1st shows 1, 2nd shows 1, both show 1, neither shows 1) and assign probability $\frac{1}{4}$ to each?

**Hint:**
Check whether these four partitioned events have equal numbers of sample outcomes.

**Solution:**
**Answer:**
1. Although these 4 events are mutually exclusive and exhaustive, they are **not equally likely**.
2. Specifically, $n(\text{both show } 1) = 1$, while $n(\text{neither shows } 1) = 25$.
3. Classical probability $P(E) = \frac{n(E)}{n(S)}$ requires the partitioned elementary outcomes to be equally likely. Failing to use equal outcomes leads to incorrect fractions like $\frac{3}{4}$.

---

## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [empirical-probability, statistical, limits]
- **Source:** empirical-probability

**Front:**
What is empirical (statistical) probability, and why is it used instead of classical probability when outcomes are not equally likely?

**Hint:**
Think about repeated physical trials and limiting relative frequencies.

**Solution:**
**Answer:**
1. When physical outcomes cannot be counted symmetrically (e.g., throwing darts), empirical probability relies on repeated trials.
2. If an event $A$ occurs $r$ times in $n$ independent trials, the relative frequency is $\frac{r}{n}$.
3. Empirical probability is defined as the limiting value $P(A) = \lim_{n \to \infty} \left(\frac{r}{n}\right)$ as trial count grows large.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [empirical-probability, trials, estimation]
- **Source:** example-4

**Front:**
If a dart player hits the bull's-eye $r$ times out of $n$ throws, why is a small sample size $n$ (such as $n = 5$) unreliable for estimating the true success probability?

**Hint:**
Consider random fluctuation and statistical stability.

**Solution:**
**Answer:**
1. Small sample sizes are heavily skewed by random short-term fluctuations and luck.
2. As $n \to \infty$, the law of large numbers stabilizes the ratio $\frac{r}{n}$.
3. A large $n$ is required to dampen variance and yield a stable estimate of the true underlying probability.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [odds, odds-in-favour, odds-against]
- **Source:** odds-definitions

**Front:**
Define "odds in favour of an event $A$" and "odds against an event $A$" in terms of favorable and unfavorable outcomes.

**Hint:**
Ratio of favorable to unfavorable versus unfavorable to favorable.

**Solution:**
**Answer:**
1. If $m$ outcomes are favorable to $A$ and $n$ are unfavorable (against $A$), then odds in favour of $A$ are $\frac{m}{n}$ (written $m : n$).
2. Odds against $A$ are $\frac{n}{m}$ (written $n : m$).

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [odds, probability-conversion, formula]
- **Source:** odds-definitions

**Front:**
Given that the probability of an event $A$ is $P(A) = \frac{a}{b}$, derive formulas for the odds in favour of $A$ and odds against $A$.

**Hint:**
Out of $b$ total parts, $a$ are favorable; how many are unfavorable?

**Solution:**
**Answer:**
1. Out of $b$ total equally likely parts, $a$ are favorable and $b - a$ are unfavorable.
2. Odds in favour of $A = a : (b - a)$.
3. Odds against $A = (b - a) : a$.

---

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** [odds, calculation, probability]
- **Source:** example-5

**Front:**
If the probability of drawing a specific winning combination is $P(A) = \frac{10}{21}$, find the odds in favour of $A$ and the odds against $A$.

**Hint:**
Here $a = 10$ and $b = 21$. Subtract $a$ from $b$ to find unfavorable outcomes.

**Solution:**
**Answer:**
1. Favorable outcomes $a = 10$, total outcomes $b = 21$.
2. Unfavorable outcomes $b - a = 21 - 10 = 11$.
3. Odds in favour of $A = 10 : 11$.
4. Odds against $A = 11 : 10$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [odds, reverse-conversion, formula]
- **Source:** odds-definitions

**Front:**
If the odds in favour of an event $A$ are given as $m : n$, how do you compute the exact probabilities $P(A)$ and $P(\bar{A})$?

**Hint:**
Total outcomes equal the sum of favorable and unfavorable parts ($m + n$).

**Solution:**
**Answer:**
1. Total equally likely parts equal $m + n$.
2. The probability of $A$ is $P(A) = \frac{m}{m + n}$.
3. The probability of the complement $\bar{A}$ is $P(\bar{A}) = \frac{n}{m + n}$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, odds, confusion]
- **Source:** common-mistakes

**Front:**
Explain the common beginner mistake when converting odds in favour ($3 : 5$) directly into probability $P(A)$, and state the correct conversion.

**Hint:**
Compare denominator in probability (total outcomes) with denominator in odds (unfavorable outcomes).

**Solution:**
**Answer:**
1. **Wrong:** Setting $P(A) = \frac{3}{5}$ by confusing odds ratio with probability.
2. **Right:** Odds $3 : 5$ mean $3$ favorable and $5$ unfavorable parts, making total parts $3 + 5 = 8$.
3. Therefore, the correct probability is $P(A) = \frac{3}{8}$.

---

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [combinatorics, permutations, combinations]
- **Source:** combinatorial-methods

**Front:**
When and why are combinatorial methods (permutations and combinations) used in calculating classical probabilities?

**Hint:**
Think about large sample spaces where manual listing is impossible.

**Solution:**
**Answer:**
1. When sample spaces are too large to list outcome-by-outcome, combinatorial counting formulas are required.
2. Permutations (${}^nP_r$) and permutations with repetition ($\frac{n!}{p!q!\dots}$) count ordered arrangements.
3. Combinations (${}^nC_r$) count unordered selections (subsets) such as committee formations or card draws.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [combinatorics, string-method, permutations]
- **Source:** example-6

**Front:**
Words are formed using all letters of the word `PEACE`. What is the probability that the two E's come together?

**Hint:**
Treat the two E's as a single block unit and use permutations with repeated items.

**Solution:**
**Answer:**
1. Total distinct words from `PEACE` (5 letters with 2 E's) is $n(S) = \frac{5!}{2!} = 60$.
2. Treating the two E's as one unit gives 4 units: `(EE)`, P, A, C. These can be arranged in $4! = 24$ ways.
3. Thus $P(\text{E's together}) = \frac{24}{60} = \frac{2}{5}$.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [combinations, urn-problems, balls]
- **Source:** example-7

**Front:**
A bag contains $5$ red and $4$ green balls. Four balls are drawn at random. What is the probability that exactly two are red and two are green?

**Hint:**
Use combinations ${}^nC_r$ to compute both sample space and favorable selections.

**Solution:**
**Answer:**
1. Total ways to draw 4 balls from 9 is $n(S) = {}^9C_4 = 126$.
2. Favorable ways to choose 2 red from 5 and 2 green from 4 is $n(E) = {}^5C_2 \times {}^4C_2 = 10 \times 6 = 60$.
3. The probability is $P(E) = \frac{60}{126} = \frac{10}{21}$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [venn-diagram, complement, geometry]
- **Source:** complementary-events

**Front:**
Describe how a Venn diagram illustrates the complement rule $P(A) + P(\bar{A}) = 1$.

**Hint:**
Consider the region inside event $A$ versus the region outside $A$ within rectangle $S$.

**Solution:**
**Answer:**
1. The sample space $S$ is represented by a bounding rectangle of total area (probability $1$).
2. Event $A$ is represented by a region inside $S$ with area $P(A)$.
3. Its complement $\bar{A}$ is the entire remaining region outside $A$ inside $S$ with area $P(\bar{A})$.
4. Together they partition $S$ completely, confirming $P(A) + P(\bar{A}) = 1$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, practice, classical-probability]
- **Source:** quiz-adaptation

**Front:**
A fair coin is tossed successively 3 times. What is the probability of getting either exactly one head or exactly two heads? (Adapted from chapter quiz)

**Hint:**
List outcomes with 1 head or 2 heads out of the 8 possible outcomes.

**Solution:**
**Answer:**
1. Total equally likely outcomes for 3 coin tosses is $n(S) = 2^3 = 8$.
2. Outcomes with 1 or 2 heads are $\{HHT, HTH, THH, HTT, THT, TTH\}$, giving $n(E) = 6$ (excluding only $HHH$ and $TTT$).
3. The required probability is $P(E) = \frac{6}{8} = \frac{3}{4}$.
