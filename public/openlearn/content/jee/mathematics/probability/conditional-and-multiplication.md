# Conditional Probability and Multiplication Theorem

## Introduction

In real-world random experiments, information rarely arrives all at once. Often, we already know that a certain event $B$ has occurred, and we want to update the probability that another event $A$ will occur. For example, if you roll a pair of dice and someone peeks and tells you "the sum is even," the sample space immediately shrinks from $36$ equally likely outcomes to just the $18$ outcomes with an even sum. Conditional probability gives us the exact mathematical rule for updating probabilities when partial information is known, and the multiplication theorem turns that rule around to compute the probability of multiple events happening together or in sequence.

**Prerequisites:** Basic set theory (union $A \cup B$, intersection $A \cap B$, complement $A'$), sample space $S$, and the classical definition of probability $P(A) = \frac{n(A)}{n(S)}$ for equally likely outcomes.

---

## Conditional Probability

![Euler diagram showing sample space Omega with event A overlapping events B1, B2, and B3 to illustrate conditional probability](assets/conditional-probability-venn.webp)
*Figure: Conditional probability restricts the sample space Omega to the given event B_i and measures the fraction overlapping with A.*

### Intuition and Definition

Let $A$ and $B$ be any two events associated with a random experiment. The probability of occurrence of event $A$ when event $B$ has already occurred is called the **conditional probability** of $A$ given $B$, and is denoted by $P(A \mid B)$ or $P\left(\frac{A}{B}\right)$.

Think of $B$ as the **new, restricted sample space**. Once $B$ has occurred, any outcome outside $B$ is impossible. Therefore, the only outcomes that count as favourable to $A$ are those that lie inside **both** $A$ and $B$, namely $A \cap B$.

### Formula and Step-by-Step Derivation

By definition, for a finite sample space $S$ of equally likely outcomes:

$$
P(A \mid B) = \frac{\text{Number of cases favourable to } B \text{ which are also favourable to } A}{\text{Number of cases favourable to } B} = \frac{n(A \cap B)}{n(B)}
$$

Dividing both the numerator and the denominator by $n(S)$ (the total number of cases in the sample space $S$):

$$
P(A \mid B) = \frac{\frac{n(A \cap B)}{n(S)}}{\frac{n(B)}{n(S)}} = \frac{P(A \cap B)}{P(B)}, \quad \text{provided } P(B) \neq 0
$$

**Domain / Edge-Case Check:** The conditional probability $P(A \mid B)$ is meaningful **only when $P(B) \neq 0$**, i.e., when $B$ is not an impossible event. Similarly, if $A$ is the given event:

$$
P(B \mid A) = \frac{P(A \cap B)}{P(A)}, \quad \text{provided } P(A) \neq 0
$$

### Example 1: Rolling a Fair Die Twice (Easy)

Roll a fair die twice. Let $A$ be the event that the sum of the two rolls equals $6$, and let $B$ be the event that the same number comes up twice. Find $P(A \mid B)$.

**Idea / Strategy:** List the outcomes in $A$ and $B$, find their intersection $A \cap B$, and apply $P(A \mid B) = \frac{n(A \cap B)}{n(B)}$ since all $36$ outcomes are equally likely.

**Step 1:** Write out the events $A$ and $B$:

$$
A = \{(1, 5), (2, 4), (3, 3), (4, 2), (5, 1)\}
$$

$$
B = \{(1, 1), (2, 2), (3, 3), (4, 4), (5, 5), (6, 6)\}
$$

**Step 2:** Find the intersection $A \cap B$ and count outcomes:

$$
A \cap B = \{(3, 3)\} \implies n(A \cap B) = 1, \quad n(B) = 6
$$

**Step 3:** Check domain ($P(B) = \frac{6}{36} \neq 0$) and compute $P(A \mid B)$:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{n(A \cap B)}{n(B)} = \frac{1}{6}
$$

### Example 2: Physics and Mathematics Failure (Easy)

In a class, $30\%$ of the students failed in Physics, $25\%$ failed in Mathematics, and $15\%$ failed in both Physics and Mathematics. If a student selected at random failed in Mathematics, find the probability that he failed in Physics also.

**Idea / Strategy:** Translate the percentages into probabilities of $A$, $B$, and $A \cap B$, then compute $P(A \mid B)$.

**Step 1:** Define the events and write the given probabilities:
Let $A$ be the event "failed in Physics" and $B$ be the event "failed in Mathematics."

$$
P(A) = \frac{30}{100}, \quad P(B) = \frac{25}{100}, \quad P(A \cap B) = \frac{15}{100}
$$

**Step 2:** Check domain ($P(B) = \frac{25}{100} \neq 0$) and apply the conditional probability formula:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{15/100}{25/100} = \frac{15}{25} = \frac{3}{5}
$$

### Example 3: Pair of Dice with Even Sum Less Than 6 (Medium)

If a pair of dice is thrown and it is known that the sum of the numbers is even, find the probability that the sum is less than $6$.

**Idea / Strategy:** Let $A$ be the given condition (even sum) and $B$ be the target event (sum $< 6$). Count the outcomes in $A$ and in $B \cap A$ out of $n(S) = 36$.

**Step 1:** Find $P(A)$:
When a pair of dice is thrown, $n(S) = 36$. Exactly half of the $36$ ordered pairs have an even sum, so $n(A) = 18$ and:

$$
P(A) = \frac{18}{36}
$$

**Step 2:** Find $P(B \cap A)$:
For the sum to be both even and less than $6$, the sum must be $2$ or $4$:

$$
B \cap A = \{(1, 1), (1, 3), (2, 2), (3, 1)\} \implies n(B \cap A) = 4
$$

$$
P(B \cap A) = \frac{4}{36}
$$

**Step 3:** Check domain ($P(A) = \frac{18}{36} \neq 0$) and compute $P(B \mid A)$:

$$
P(B \mid A) = \frac{P(B \cap A)}{P(A)} = \frac{4/36}{18/36} = \frac{4}{18} = \frac{2}{9}
$$

### Example 4: Distinct Dice Outcomes (Medium)

If $2$ numbers appearing on a pair of dice are different, find the probability that:
(i) their sum is $6$,
(ii) one face is $1$,
(iii) the sum exceeds $9$,
(iv) the sum is even.

**Idea / Strategy:** Use the reduced sample space directly. Out of $36$ total outcomes, exclude the $6$ doublets $\{(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)\}$, leaving $n(S') = 30$ equally likely outcomes.

**Step 1 (Part i   Sum is 6):**
Favourable outcomes with distinct numbers: $\{(1, 5), (2, 4), (4, 2), (5, 1)\}$, so $n(F) = 4$.

$$
P = \frac{4}{30} = \frac{2}{15}
$$

**Step 2 (Part ii   One face is 1):**
Favourable outcomes with distinct numbers: $\{(1, 2), (2, 1), (1, 3), (3, 1), (1, 4), (4, 1), (1, 5), (5, 1), (1, 6), (6, 1)\}$, so $n(F) = 10$.

$$
P = \frac{10}{30} = \frac{1}{3}
$$

**Step 3 (Part iii   Sum exceeds 9):**
Sums greater than $9$ are $10, 11, 12$. Excluding doublets $(5, 5)$ and $(6, 6)$, the favourable outcomes are $\{(4, 6), (6, 4), (5, 6), (6, 5)\}$, so $n(F) = 4$.

$$
P = \frac{4}{30} = \frac{2}{15}
$$

**Step 4 (Part iv   Sum is even):**
Favourable outcomes with distinct numbers: $\{(1, 3), (2, 4), (3, 1), (4, 2), (5, 1), (1, 5), (2, 6), (3, 5), (4, 6), (5, 3), (6, 2), (6, 4)\}$, so $n(F) = 12$.

$$
P = \frac{12}{30} = \frac{2}{5}
$$

### Example 5: Jar with 10 White and 6 Blue Balls Without Replacement (Medium)

A jar contains $10$ white balls and $6$ blue balls, all of equal size. Two balls are drawn without replacement. Find the probability that the second ball is white if it is known that the first is white.

**Idea / Strategy:** Define $E_1$ (first ball is white) and $E_2$ (second ball is white). Compute $P(E_2 \mid E_1)$ using the conditional probability formula, or directly from the remaining balls in the jar.

**Step 1:** Find $P(E_1)$:
There are $10 + 6 = 16$ balls in total, of which $10$ are white:

$$
P(E_1) = \frac{10}{16}
$$

**Step 2:** Find $P(E_1 \cap E_2)$:
After one white ball is drawn without replacement, $9$ white balls and $6$ blue balls remain ($15$ balls total):

$$
P(E_1 \cap E_2) = \frac{10}{16} \times \frac{9}{15}
$$

**Step 3:** Compute $P(E_2 \mid E_1)$:

$$
P(E_2 \mid E_1) = \frac{P(E_1 \cap E_2)}{P(E_1)} = \frac{\frac{10}{16} \times \frac{9}{15}}{\frac{10}{16}} = \frac{9}{15} = \frac{3}{5}
$$

---

## Multiplication Theorem on Probability

![Probability tree diagram showing sequential branches for events A and B with conditional probabilities along the second-stage edges](assets/probability-tree-diagram.webp)
*Figure: Tree diagram illustrating the multiplication rule: multiplying the probability of the first branch by the conditional probability of the second.*

### Intuition and Formula

Often we want to find the probability that **both** event $A$ and event $B$ occur written $P(A \cap B)$ or $P(AB)$ especially in two-step experiments where the outcome of the first step affects the second step (like drawing balls without replacement).

Rearranging the conditional probability definition gives the **Multiplication Theorem on Probability**:

1. From $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ (for $P(B) \neq 0$):

$$
P(A \cap B) = P(B) \cdot P(A \mid B)
$$

2. From $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ (for $P(A) \neq 0$, since $A \cap B = B \cap A$):

$$
P(A \cap B) = P(A) \cdot P(B \mid A)
$$

Combining both forms:

$$
P(A \cap B) = P(A) P(B \mid A) = P(B) P(A \mid B), \quad \text{provided } P(A) \neq 0 \text{ and } P(B) \neq 0
$$

```mermaid
flowchart LR
    S["Start"] -->|"P(A)"| A["Event A"]
    S -->|"P(A')"| Ac["Event A'"]
    A -->|"P(B | A)"| AB["A and B: P(A) P(B | A)"]
    A -->|"P(B' | A)"| ABc["A and B': P(A) P(B' | A)"]
```

### Example 6: 10 Black and 5 White Balls Without Replacement (Medium)

A bag contains $10$ black and $5$ white balls. Two balls are drawn randomly one by one without replacement from the bag. Find the probability that:
(i) both balls are black,
(ii) at least one ball is black.

**Idea / Strategy:** For part (i), multiply the probability of drawing a black ball first by the conditional probability of drawing a second black ball given the first was black. For part (ii), sum the three mutually exclusive cases ($BW$, $WB$, $BB$) or use the complement $1 - P(WW)$.

**Step 1 (Part i   Both balls are black):**
Total balls $= 10 + 5 = 15$. Let $B_1$ be drawing black on the 1st draw and $B_2$ be drawing black on the 2nd draw:

$$
P(B_1 \cap B_2) = P(B_1) P(B_2 \mid B_1) = \frac{{}^{10}C_1}{{}^{15}C_1} \times \frac{{}^{9}C_1}{{}^{14}C_1} = \frac{10 \times 9}{15 \times 14} = \frac{90}{210} = \frac{3}{7}
$$

**Step 2 (Part ii   At least one ball is black):**
The total ordered ways for two draws is $n(S) = 15 \times 14 = 210$. The event "at least one black" consists of $BW$, $WB$, or $BB$:

$$
P(\text{at least one black}) = \frac{{}^{10}C_1 \times {}^{5}C_1}{15 \times 14} + \frac{{}^{5}C_1 \times {}^{10}C_1}{15 \times 14} + \frac{{}^{10}C_1 \times {}^{9}C_1}{15 \times 14}
$$

$$
= \frac{50}{210} + \frac{50}{210} + \frac{90}{210} = \frac{190}{210} = \frac{19}{21}
$$

*(Quick Check via Complement: $1 - P(WW) = 1 - \frac{5}{15} \times \frac{4}{14} = 1 - \frac{2}{21} = \frac{19}{21}$.)*

### Example 7: Testing 4 Machines with 2 Faulty (JEE Level)

There are four machines and it is known that exactly two of them are faulty. They are tested one by one in a random order till both the faulty machines are identified. Find the probability that only two tests are needed.

**Idea / Strategy:** Think carefully about when testing stops after $2$ tests. If the first two tested machines are both faulty ($FF$), both faulty machines are identified. If the first two tested machines are both good ($GG$), then the remaining two untested machines *must* be the two faulty ones, so testing also stops after $2$ tests!

**Step 1:** Express the required event as the union of two mutually exclusive sequential events:
Let $G$ denote testing a good machine and $F$ denote testing a faulty machine. Initially there are $2$ good and $2$ faulty machines ($4$ total).

$$
P(\text{only 2 tests needed}) = P(G \cap G) + P(F \cap F)
$$

**Step 2:** Apply the multiplication theorem to each branch:

$$
P(G \cap G) = P(G) \cdot P(G \mid G) = \frac{2}{4} \times \frac{1}{3} = \frac{1}{6}
$$

$$
P(F \cap F) = P(F) \cdot P(F \mid F) = \frac{2}{4} \times \frac{1}{3} = \frac{1}{6}
$$

**Step 3:** Add the probabilities of the two mutually exclusive cases:

$$
P(\text{only 2 tests needed}) = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}
$$

---

## Generalized Form of Multiplication Theorem

### Formula for $m$ Events

Suppose $A_1, A_2, \dots, A_m$ are $m$ events associated with a random experiment such that $P(A_1 \cap A_2 \cap \dots \cap A_m) \neq 0$. By applying the two-event multiplication rule repeatedly:

$$
P(A_1 \cap A_2 \cap \dots \cap A_m) = P(A_1) P(A_2 \mid A_1) P(A_3 \mid A_1 \cap A_2) \cdots P(A_m \mid A_1 \cap A_2 \cap \dots \cap A_{m-1})
$$

Notice the pattern: each successive factor conditions on **all** the events that have already occurred before it.

### Example 8: Three Balls Drawn Without Replacement (Medium)

Three balls are drawn one by one without replacement from a bag containing $5$ white and $4$ red balls. Find the probability that:
(i) none of the balls drawn is red (all $3$ are white),
(ii) all $3$ balls drawn are red.

**Idea / Strategy:** Apply the generalized multiplication theorem for $m = 3$ sequential draws, updating the remaining counts after each draw.

**Step 1 (Part i   All 3 white, i.e., $0$ red balls):**
Let $R_i$ be the event of drawing a red ball on the $i$-th draw ($i = 1, 2, 3$), and $R_i'$ be drawing a white ball. Initially, there are $5$ white and $4$ red balls ($9$ total):

$$
P(R_1' \cap R_2' \cap R_3') = P(R_1') P(R_2' \mid R_1') P(R_3' \mid R_1' \cap R_2') = \frac{5}{9} \times \frac{4}{8} \times \frac{3}{7} = \frac{60}{504} = \frac{5}{42}
$$

**Step 2 (Part ii   All 3 red balls):**

$$
P(R_1 \cap R_2 \cap R_3) = P(R_1) P(R_2 \mid R_1) P(R_3 \mid R_1 \cap R_2) = \frac{4}{9} \times \frac{3}{8} \times \frac{2}{7} = \frac{24}{504} = \frac{1}{21}
$$

### Example 9: Replacement with an Additional Ball of the Same Colour (JEE Level)

A bag initially contains $1$ red ball and $2$ blue balls. A trial consists of selecting a ball at random, noting its colour, and replacing it together with an additional ball of the same colour. Given that three trials are made, find the probability that:
(i) all three balls drawn are red,
(ii) at least one blue ball is drawn,
(iii) exactly one blue ball is drawn.

**Idea / Strategy:** Because an extra ball of the drawn colour is added after each trial, the total number of balls increases from $3$ to $4$ to $5$. Multiply conditional probabilities along each path of the $3$-stage tree.

**Step 1 (Part i   All three are red, $RRR$):**
- Trial 1 ($1R, 2B$): $P(R_1) = \frac{1}{3}$.
- Trial 2 ($2R, 2B$): $P(R_2 \mid R_1) = \frac{2}{4} = \frac{1}{2}$.
- Trial 3 ($3R, 2B$): $P(R_3 \mid R_1 \cap R_2) = \frac{3}{5}$.

$$
P(RRR) = \frac{1}{3} \times \frac{1}{2} \times \frac{3}{5} = \frac{1}{10}
$$

**Step 2 (Part ii   At least one blue ball):**
Use the complement of $RRR$:

$$
P(\text{at least one blue}) = 1 - P(RRR) = 1 - \frac{1}{10} = \frac{9}{10}
$$

**Step 3 (Part iii   Exactly one blue ball):**
The three mutually exclusive sequences with one blue ball are $RRB$, $RBR$, and $BRR$:

$$
P(RRB) = \frac{1}{3} \times \frac{1}{2} \times \frac{2}{5} = \frac{1}{15}
$$

$$
P(RBR) = \frac{1}{3} \times \frac{1}{2} \times \frac{2}{5} = \frac{1}{15}
$$

$$
P(BRR) = \frac{2}{3} \times \frac{1}{4} \times \frac{2}{5} = \frac{1}{15}
$$

Summing the three paths:

$$
P(\text{exactly one blue}) = \frac{1}{15} + \frac{1}{15} + \frac{1}{15} = \frac{3}{15} = \frac{1}{5}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Conditional Probability of $A$ given $B$ | $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ | $P(B) \neq 0$ |
| Conditional Probability of $B$ given $A$ | $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ | $P(A) \neq 0$ |
| Multiplication Theorem (2 events) | $P(A \cap B) = P(A) P(B \mid A) = P(B) P(A \mid B)$ | $P(A) \neq 0$ and $P(B) \neq 0$ |
| Generalized Multiplication Theorem ($m$ events) | $P(A_1 \cap \dots \cap A_m) = P(A_1) P(A_2 \mid A_1) \cdots P(A_m \mid A_1 \cap \dots \cap A_{m-1})$ | $P(A_1 \cap \dots \cap A_{m-1}) \neq 0$ |

---

## Common Mistakes and JEE Traps

1. **Confusing $P(A \mid B)$ with $P(B \mid A)$:**
   - **Wrong:** Thinking "given $B$" means dividing by $P(A)$.
   - **Right:** The event after the vertical bar (the *given* condition) ALWAYS goes in the denominator: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$.

2. **Forgetting to stop early in sequential testing problems (Illustration 31 trap):**
   - **Wrong:** In testing $4$ machines ($2$ faulty, $2$ good) until both faulty are identified, assuming only $FF$ ends the test in $2$ steps (giving $\frac{1}{6}$).
   - **Right:** Getting $GG$ in the first two tests also identifies both faulty machines (the remaining two must be faulty), so $P = P(GG) + P(FF) = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}$.

3. **Using with-replacement denominators in without-replacement draws:**
   - **Wrong:** Computing $P(\text{both black})$ from $10$ black and $5$ white balls as $\frac{10}{15} \times \frac{10}{15}$.
   - **Right:** Reduce both the favourable count and the total count after each draw without replacement: $\frac{10}{15} \times \frac{9}{14} = \frac{3}{7}$.

---

## Quick Check (Try It Yourself)

**Question 1:** A fair die is rolled. Let $A = \{1, 2, 3, 4\}$ and $B = \{2, 4, 6\}$. Find $P(A \mid B)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $B = \{2, 4, 6\}$ so $n(B) = 3$, and $A \cap B = \{2, 4\}$ so $n(A \cap B) = 2$.

$$P(A \mid B) = \frac{n(A \cap B)}{n(B)} = \frac{2}{3}$$

</details>

**Question 2:** In a class, $40\%$ of students passed in Physics, $30\%$ passed in Chemistry, and $20\%$ passed in both. If a student passed in Physics, what is the probability that they also passed in Chemistry?

<details>
<summary>Show Answer & Explanation</summary>

Let $A$ be "passed in Physics" ($P(A) = 0.40$) and $B$ be "passed in Chemistry" ($P(B) = 0.30$), with $P(A \cap B) = 0.20$.

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)} = \frac{0.20}{0.40} = \frac{1}{2}$$

</details>

**Question 3:** Two cards are drawn successively without replacement from a well-shuffled pack of $52$ cards. Find the probability that both cards are Aces.

<details>
<summary>Show Answer & Explanation</summary>

There are $4$ Aces in $52$ cards. Using the multiplication theorem:

$$P(A_1 \cap A_2) = P(A_1) P(A_2 \mid A_1) = \frac{4}{52} \times \frac{3}{51} = \frac{1}{13} \times \frac{1}{17} = \frac{1}{221}$$

</details>

