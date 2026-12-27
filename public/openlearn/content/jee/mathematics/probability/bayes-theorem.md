# Bayes Theorem

## Introduction

In everyday probability, we usually reason **forward**: given a cause (like choosing a specific bag or coin), we find the probability of an outcome (like drawing a red ball or getting heads). In real life and in JEE problems, we often need to reason **backward**: we *observe* an outcome first, and we want to find the probability that it came from a particular cause.

For example, suppose a factory has three machines producing bolts, and a quality inspector picks a random bolt and discovers it is defective. Which machine most likely produced it? **Bayes' Theorem** gives us the exact mathematical rule to update our initial (prior) beliefs after seeing new evidence.

### Prerequisites

Before diving into Bayes' Theorem, make sure you are comfortable with:
1. **Conditional Probability**: $P(A|B) = \frac{P(A \cap B)}{P(B)}$, where $P(B) > 0$.
2. **Multiplication Theorem**: $P(A \cap B) = P(A) P(B|A) = P(B) P(A|B)$.
3. **Mutually Exclusive and Exhaustive Events**: A collection of events $B_1, B_2, \dots, B_n$ forms a **partition** of the sample space $S$ if $B_i \cap B_j = \emptyset$ for $i \neq j$ and $B_1 \cup B_2 \cup \dots \cup B_n = S$.

---

## Intuition: 'Event What We Have' vs. 'Event What We Want'

When reading a word problem, the hardest part for beginners is deciding which event goes before the vertical bar $|$ and which goes after it. A simple two-step mental filter solves this every time:

![Forward and reverse probability tree diagrams illustrating Bayes' theorem](assets/bayes-tree-diagrams.webp)
*Figure: Tree diagrams comparing forward conditional probabilities with reversed posterior probabilities in Bayes' theorem.*

- **Event What We Have ($A$)**: This is the **observed fact or condition** that has already happened in the problem (for example, "the coin fell head-wise", "the bolt is defective", or "the examinee answered correctly"). It always sits **after** the bar: $P(\text{what we want} \mid \text{what we have})$.
- **Event What We Want ($B_i$)**: This is the **specific cause or hypothesis** whose probability we are asked to find (for example, "it was a normal coin", "it came from machine $B$", or "the examinee knew the answer"). The remaining hypotheses $B_j$ ($j \neq i$) are the **alternative events**.

We can visualize this two-stage process as a branching tree: first, nature picks one of the mutually exclusive causes $B_1, B_2, \dots, B_n$; second, the observed event $A$ happens along each branch with conditional probability $P(A|B_j)$.

```mermaid
flowchart LR
    S((Start)) -->|P(B_1)| B1[Cause B_1]
    S -->|P(B_2)| B2[Cause B_2]
    S -->|P(B_n)| Bn[Cause B_n]
    B1 -->|P(A given B_1)| A1((Event A))
    B2 -->|P(A given B_2)| A2((Event A))
    Bn -->|P(A given B_n)| An((Event A))
```

### Example 1: Ten-Coin Box (Double-Headed, Double-Tailed, and Normal Coins)

A box contains $10$ coins: $5$ are double-headed ($DH$), $3$ are double-tailed ($DT$), and $2$ are normal ($N.C.$). A coin is drawn at random from the box and tossed, and it falls head-wise. Find the probability that it was a normal coin.

**Idea / Strategy:** Identify "what we have" ($H$: getting a head) and "what we want" ($Z$: the coin is normal). Compute $P(H)$ by summing the probabilities of getting a head across all three coin types, then take the ratio $\frac{P(H \cap Z)}{P(H)}$.

Let $X$, $Y$, and $Z$ be the events of drawing a double-headed coin, a double-tailed coin, and a normal coin, respectively. Since there are $10$ coins in total:

$$
P(X) = \frac{5}{10}, \quad P(Y) = \frac{3}{10}, \quad P(Z) = \frac{2}{10}
$$

Now list the probability of getting a head ($H$) for each type of coin:

$$
P(H|X) = 1, \quad P(H|Y) = 0, \quad P(H|Z) = \frac{1}{2}
$$

By the law of total probability, the overall probability of getting a head is:

$$
P(H) = P(X)P(H|X) + P(Y)P(H|Y) + P(Z)P(H|Z)
$$

$$
P(H) = \frac{5}{10}(1) + \frac{3}{10}(0) + \frac{2}{10}\left(\frac{1}{2}\right) = \frac{5}{10} + 0 + \frac{1}{10} = \frac{6}{10}
$$

The probability that the coin is normal *and* shows a head is:

$$
P(H \cap Z) = P(Z)P(H|Z) = \frac{2}{10} \times \frac{1}{2} = \frac{1}{10}
$$

Therefore, the required conditional probability is:

$$
P(Z|H) = \frac{P(H \cap Z)}{P(H)} = \frac{1/10}{6/10} = \frac{1}{6}
$$

---

### Example 2: Three-Coin Box (Fair, Two-Headed, and Weighted Coins)

A box contains three coins: one coin is fair ($A$), one coin is two-headed ($B$), and one coin is weighted ($C$) so that the probability of a head appearing is $\frac{1}{3}$. A coin is selected at random and tossed. Find:
1. $P(H)$, the probability that a head appears.
2. $P(A|H)$, the probability that it was the fair coin given that a head appeared.
3. $P(T)$, the probability that a tail appears.
4. $P(C|T)$, the probability that it was the weighted coin given that a tail appeared.

**Idea / Strategy:** Each coin is equally likely to be picked ($1/3$). Use total probability for parts (1) and (3), and reverse the conditioning for parts (2) and (4).

Let $A$, $B$, and $C$ be the events of selecting the fair coin, the two-headed coin, and the weighted coin, respectively:

$$
P(A) = P(B) = P(C) = \frac{1}{3}
$$

The conditional probabilities of heads ($H$) and tails ($T$) for each coin are:

$$
P(H|A) = \frac{1}{2}, \quad P(T|A) = \frac{1}{2}
$$

$$
P(H|B) = 1, \quad P(T|B) = 0
$$

$$
P(H|C) = \frac{1}{3}, \quad P(T|C) = \frac{2}{3}
$$

**Part 1:** Total probability of getting a head:

$$
P(H) = P(A)P(H|A) + P(B)P(H|B) + P(C)P(H|C) = \frac{1}{3}\left(\frac{1}{2}\right) + \frac{1}{3}(1) + \frac{1}{3}\left(\frac{1}{3}\right) = \frac{1}{6} + \frac{1}{3} + \frac{1}{9} = \frac{11}{18}
$$

**Part 2:** Probability that the coin was fair given that a head appeared:

$$
P(A|H) = \frac{P(A \cap H)}{P(H)} = \frac{\frac{1}{3} \times \frac{1}{2}}{\frac{11}{18}} = \frac{1/6}{11/18} = \frac{3}{11}
$$

**Part 3:** Total probability of getting a tail:

$$
P(T) = 1 - P(H) = 1 - \frac{11}{18} = \frac{7}{18}
$$

(Equivalently, $P(T) = \frac{1}{3}\cdot\frac{1}{2} + \frac{1}{3}\cdot 0 + \frac{1}{3}\cdot\frac{2}{3} = \frac{7}{18}$.)

**Part 4:** Probability that the coin was weighted given that a tail appeared:

$$
P(C|T) = \frac{P(C \cap T)}{P(T)} = \frac{\frac{1}{3} \times \frac{2}{3}}{\frac{7}{18}} = \frac{2/9}{7/18} = \frac{4}{7}
$$

---

## Bayes' Theorem (Part-1): Formula, Partition, and Proof

![Geometric partition proof of Bayes' theorem](assets/bayes-visual-proof.webp)
*Figure: Visual partition of the sample space showing how an event splits across mutually exclusive hypotheses.*

### Statement

If an event $A$ can occur only with one of the $n$ mutually exclusive and exhaustive events $B_1, B_2, \dots, B_n$, and the probabilities $P(A|B_1), P(A|B_2), \dots, P(A|B_n)$ are known (with $P(A) > 0$), then for any $i \in \{1, 2, \dots, n\}$:

$$
P(B_i | A) = \frac{P(B_i) P(A | B_i)}{\sum_{j=1}^{n} P(B_j) P(A | B_j)}
$$

Here:
- $A \equiv$ event what we have (the observed evidence).
- $B_i \equiv$ event what we want, and the remaining $B_j$ ($j \neq i$) are the alternative events.

### Step-by-Step Proof

1. Since $B_1, B_2, \dots, B_n$ form a partition of the sample space $S$, we can write $S = B_1 \cup B_2 \cup \dots \cup B_n$ with $B_j \cap B_k = \emptyset$ for $j \neq k$.
2. Intersecting $A$ with $S$ splits $A$ into $n$ mutually exclusive pieces:

$$
A = A \cap S = (A \cap B_1) \cup (A \cap B_2) \cup \dots \cup (A \cap B_n)
$$

3. By the addition theorem for mutually exclusive events, the total probability of $A$ is:

$$
P(A) = \sum_{j=1}^{n} P(A \cap B_j)
$$

4. By the multiplication theorem, for each $j$, $P(A \cap B_j) = P(B_j) P(A|B_j)$, and specifically for $i$:

$$
P(A \cap B_i) = P(A) P(B_i | A) = P(B_i) P(A | B_i)
$$

5. Dividing both sides by $P(A)$ (assuming $P(A) > 0$) and substituting $P(A) = \sum_{j=1}^{n} P(B_j) P(A|B_j)$ gives:

$$
P(B_i | A) = \frac{P(B_i) P(A | B_i)}{P(A)} = \frac{P(B_i) P(A | B_i)}{\sum_{j=1}^{n} P(B_j) P(A | B_j)}
$$

---

### Example 3: Three Identical Boxes with Gold and Silver Coins

Given three identical boxes I, II, and III, each containing two coins. In box I, both coins are gold coins; in box II, both are silver coins; and in box III, there is one gold and one silver coin. A person chooses a box at random and takes out a coin. If the coin is of gold, what is the probability that the other coin in the box is also of gold?

**Idea / Strategy:** "The other coin in the box is also of gold" happens if and only if the chosen box is Box I. So we want $P(E_1 | A)$ where $A$ is drawing a gold coin.

Let $E_1, E_2,$ and $E_3$ be the events that boxes I, II, and III are chosen, respectively. Since the boxes are identical and chosen at random:

$$
P(E_1) = P(E_2) = P(E_3) = \frac{1}{3}
$$

Let $A$ be the event that the coin drawn is of gold. Then:
- $P(A|E_1) = P(\text{a gold coin from box I}) = \frac{2}{2} = 1$
- $P(A|E_2) = P(\text{a gold coin from box II}) = 0$
- $P(A|E_3) = P(\text{a gold coin from box III}) = \frac{1}{2}$

The probability that the other coin in the box is also of gold equals the probability that the gold coin was drawn from box I, which is $P(E_1|A)$. By Bayes' Theorem:

$$
P(E_1|A) = \frac{P(E_1)P(A|E_1)}{P(E_1)P(A|E_1) + P(E_2)P(A|E_2) + P(E_3)P(A|E_3)}
$$

$$
P(E_1|A) = \frac{\frac{1}{3} \times 1}{\frac{1}{3} \times 1 + \frac{1}{3} \times 0 + \frac{1}{3} \times \frac{1}{2}} = \frac{\frac{1}{3}}{\frac{1}{3} + \frac{1}{6}} = \frac{\frac{1}{3}}{\frac{1}{2}} = \frac{2}{3}
$$

---

## Bayes' Theorem (Part-2): Multi-Source, Test-Knowledge, and Transfer Problems

In Part-2 applications, the prior probabilities $P(B_i)$ are often unequal (such as factory production shares or examinee behavior probabilities), or the partition arises from an intermediate random transfer between urns/bags before an observation is made.

### Example 4: Two Bags with White and Red Balls

A bag $A$ contains $2$ white and $3$ red balls, and a bag $B$ contains $4$ white and $5$ red balls. One ball is drawn at random from one of the bags and it is found to be red. Find the probability that it was drawn from bag $B$.

**Idea / Strategy:** Both bags are equally likely to be selected ($1/2$). Condition on the observed red ball ($E$) and find the posterior probability of bag $B$ ($E_2$).

Let:
- $E_1 =$ event of ball being drawn from bag $A$
- $E_2 =$ event of ball being drawn from bag $B$
- $E =$ event of ball being red

Since both bags are equally likely to be selected:

$$
P(E_1) = P(E_2) = \frac{1}{2}
$$

From the contents of each bag (bag $A$ has $2+3=5$ balls; bag $B$ has $4+5=9$ balls):

$$
P(E|E_1) = \frac{3}{5}, \quad P(E|E_2) = \frac{5}{9}
$$

By Bayes' Theorem, the required probability is:

$$
P(E_2|E) = \frac{P(E_2)P(E|E_2)}{P(E_1)P(E|E_1) + P(E_2)P(E|E_2)}
$$

$$
P(E_2|E) = \frac{\frac{1}{2} \times \frac{5}{9}}{\frac{1}{2} \times \frac{3}{5} + \frac{1}{2} \times \frac{5}{9}} = \frac{\frac{5}{9}}{\frac{27}{45} + \frac{25}{45}} = \frac{\frac{5}{9}}{\frac{52}{45}} = \frac{5}{9} \times \frac{45}{52} = \frac{25}{52}
$$

---

### Example 5: Factory Bolts from Machines A, B, and C

In a factory which manufactures bolts, machines $A$, $B$, and $C$ manufacture respectively $25\%$, $35\%$, and $40\%$ of the bolts. Of their outputs, $5$, $4$, and $2$ percent are respectively defective bolts. A bolt is drawn at random from the product and is found to be defective. What is the probability that it is manufactured by machine $B$?

**Idea / Strategy:** Convert all percentages to decimals. Verify that the production shares sum to $100\%$ ($0.25 + 0.35 + 0.40 = 1$), confirming they form a valid partition.

Let events $B_1, B_2, B_3$ be:
- $B_1$: the bolt is manufactured by machine $A$
- $B_2$: the bolt is manufactured by machine $B$
- $B_3$: the bolt is manufactured by machine $C$

Clearly $B_1, B_2, B_3$ are mutually exclusive and exhaustive, forming a partition of the sample space:

$$
P(B_1) = 0.25, \quad P(B_2) = 0.35, \quad P(B_3) = 0.40
$$

Let $E$ be the event that the bolt is defective. The conditional defect probabilities are:

$$
P(E|B_1) = 0.05, \quad P(E|B_2) = 0.04, \quad P(E|B_3) = 0.02
$$

By Bayes' Theorem:

$$
P(B_2|E) = \frac{P(B_2)P(E|B_2)}{P(B_1)P(E|B_1) + P(B_2)P(E|B_2) + P(B_3)P(E|B_3)}
$$

$$
P(B_2|E) = \frac{0.35 \times 0.04}{0.25 \times 0.05 + 0.35 \times 0.04 + 0.40 \times 0.02} = \frac{0.0140}{0.0125 + 0.0140 + 0.0080} = \frac{0.0140}{0.0345} = \frac{140}{345} = \frac{28}{69}
$$

---

### Example 6: Multiple-Choice Answer Knowledge

In a test, an examinee either guesses or copies or knows the answer to a multiple-choice question with four choices. The probability that he makes a guess is $\frac{1}{3}$ and the probability that he copies the answer is $\frac{1}{6}$. The probability that his answer is correct given that he copied it is $\frac{1}{8}$. Find the probability that he knew the answer to the question given that he correctly answered it.

**Idea / Strategy:** Find the missing prior $P(\text{knows})$ using exhaustiveness ($1 - \frac{1}{3} - \frac{1}{6}$), and deduce $P(\text{correct}|\text{guesses}) = \frac{1}{4}$ from the $4$ choices and $P(\text{correct}|\text{knows}) = 1$.

Let:
- $A_1$: the examinee guesses the answer
- $A_2$: the examinee copies the answer
- $A_3$: the examinee knows the answer
- $A$: the examinee answers correctly

Assuming $A_1, A_2,$ and $A_3$ are mutually exclusive and exhaustive:

$$
P(A_1) = \frac{1}{3}, \quad P(A_2) = \frac{1}{6}, \quad P(A_3) = 1 - \frac{1}{3} - \frac{1}{6} = \frac{1}{2}
$$

Now determine the conditional probabilities of answering correctly:
- Since there are $4$ choices, guessing gives $P(A|A_1) = \frac{1}{4}$.
- Given in the problem, copying gives $P(A|A_2) = \frac{1}{8}$.
- Knowing the answer guarantees a correct response: $P(A|A_3) = 1$.

By Bayes' Theorem, the probability that he knew the answer given he answered correctly is:

$$
P(A_3|A) = \frac{P(A_3)P(A|A_3)}{P(A_1)P(A|A_1) + P(A_2)P(A|A_2) + P(A_3)P(A|A_3)}
$$

$$
P(A_3|A) = \frac{\left(\frac{1}{2}\right)(1)}{\left(\frac{1}{3}\right)\left(\frac{1}{4}\right) + \left(\frac{1}{6}\right)\left(\frac{1}{8}\right) + \left(\frac{1}{2}\right)(1)} = \frac{\frac{1}{2}}{\frac{1}{12} + \frac{1}{48} + \frac{1}{2}} = \frac{\frac{1}{2}}{\frac{4 + 1 + 24}{48}} = \frac{\frac{1}{2}}{\frac{29}{48}} = \frac{24}{29}
$$

---

### Example 7: Two-Bag Ball Transfer and Posterior Reasoning

Bag $A$ contains $1$ red ball and $9$ green balls, while Bag $B$ contains $0$ red balls and $10$ green balls. $9$ balls are transferred from $A$ to $B$, and then $9$ balls are transferred from $B$ to $A$.
1. Find the probability that the red ball is still in Bag $A$.
2. Given that the red ball is in Bag $A$ after both transfers, find the posterior probability that it never left Bag $A$.

**Idea / Strategy:** Partition the first transfer into two mutually exclusive cases: either $9$ green balls move from $A$ to $B$ ($E_1$), or $1$ red and $8$ green balls move from $A$ to $B$ ($E_2$). Track the second transfer from $B$ back to $A$ in each case.

| Bag | Red Ball | Green Ball |
| --- | --- | --- |
| $A$ | $1$ | $9$ |
| $B$ | $0$ | $10$ |

**Part 1:** Let $F$ be the event that the red ball is in Bag $A$ after both transfers.

- **Case 1 ($E_1$): $9G$ transferred from $A$ to $B$.**
  Then Bag $A$ keeps $1R$, and Bag $B$ has $0R + 19G$. For the red ball to be in Bag $A$ at the end, $9G$ must be transferred back from $B$ to $A$ (which happens with certainty):

$$
P(E_1 \cap F) = \frac{{}^9C_9}{{}^{10}C_9} \times \frac{{}^{19}C_9}{{}^{19}C_9} = \frac{1}{10} \times 1 = \frac{1}{10}
$$

- **Case 2 ($E_2$): $1R + 8G$ transferred from $A$ to $B$.**
  Then Bag $B$ has $1R + 18G$. For the red ball to end up in Bag $A$, the $9$ balls transferred from $B$ to $A$ must consist of $1R + 8G$:

$$
P(E_2 \cap F) = \frac{{}^9C_8 \times {}^1C_1}{{}^{10}C_9} \times \frac{{}^{18}C_8 \times {}^1C_1}{{}^{19}C_9} = \frac{9}{10} \times \frac{{}^{18}C_8}{{}^{19}C_9}
$$

Simplifying $\frac{{}^{18}C_8}{{}^{19}C_9} = \frac{18!}{8!\,10!} \times \frac{9!\,10!}{19!} = \frac{9}{19}$:

$$
P(E_2 \cap F) = \frac{9}{10} \times \frac{9}{19} = \frac{81}{190}
$$

Adding both mutually exclusive cases gives:

$$
P(F) = \frac{1}{10} + \frac{81}{190} = \frac{19 + 81}{190} = \frac{100}{190} = \frac{10}{19}
$$

**Part 2:** Given $F$ (the red ball is in Bag $A$ at the end), the posterior probability that it never left Bag $A$ ($E_1$) is:

$$
P(E_1|F) = \frac{P(E_1 \cap F)}{P(F)} = \frac{1/10}{10/19} = \frac{19}{100}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| --- | --- | --- |
| Conditional Probability | $P(B_i \mid A) = \frac{P(B_i \cap A)}{P(A)}$ | $P(A) > 0$ |
| Multiplication Theorem | $P(A \cap B_i) = P(B_i)P(A \mid B_i)$ | $P(B_i) > 0$ |
| Law of Total Probability | $P(A) = \sum_{j=1}^{n} P(B_j)P(A \mid B_j)$ | $B_1, \dots, B_n$ mutually exclusive and exhaustive |
| Bayes' Theorem | $P(B_i \mid A) = \frac{P(B_i)P(A \mid B_i)}{\sum_{j=1}^{n} P(B_j)P(A \mid B_j)}$ | $P(A) > 0$; $B_1, \dots, B_n$ partition $S$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| --- | --- | --- |
| Reversing the conditional | Confusing $P(B_i \mid A)$ with $P(A \mid B_i)$ | Always put **"what we have"** after the bar and **"what we want"** before the bar |
| Ignoring unequal priors | Assuming $P(B_1) = P(B_2) = \frac{1}{2}$ when shares differ | Check if causes have unequal weights (e.g., $25\%, 35\%, 40\%$ or $5, 3, 2$ coins) |
| Forgetting a zero-probability branch | Dropping $B_2$ from the problem setup without checking | Keep all partition events; if $P(A \mid B_2) = 0$, its term is $0$ in the denominator |
| Missing complement in priors | Forgetting to compute $P(\text{knows}) = 1 - P(\text{guesses}) - P(\text{copies})$ | Verify $\sum_{j=1}^{n} P(B_j) = 1$ before substituting into Bayes' Theorem |

---

## Quick Check (Try It Yourself)

1. A box contains $4$ double-headed coins and $6$ normal coins. One coin is drawn at random and tossed, showing a head. Find the probability that it is a double-headed coin.

<details>
<summary>Show Answer & Explanation</summary>

Let $D$ be drawing a double-headed coin ($P(D) = \frac{4}{10}$) and $N$ be drawing a normal coin ($P(N) = \frac{6}{10}$). Let $H$ be getting a head, so $P(H|D) = 1$ and $P(H|N) = \frac{1}{2}$.

$$P(D|H) = \frac{\frac{4}{10}(1)}{\frac{4}{10}(1) + \frac{6}{10}\left(\frac{1}{2}\right)} = \frac{4/10}{4/10 + 3/10} = \frac{4}{7}$$

</details>

2. Bag $A$ contains $3$ white and $2$ red balls, and Bag $B$ contains $2$ white and $5$ red balls. A bag is chosen at random and a ball drawn from it is found to be white. Find the probability that it came from Bag $A$.

<details>
<summary>Show Answer & Explanation</summary>

Let $E_1, E_2$ be choosing Bag $A$ and Bag $B$ ($P(E_1) = P(E_2) = \frac{1}{2}$), and $W$ be drawing a white ball ($P(W|E_1) = \frac{3}{5}$, $P(W|E_2) = \frac{2}{7}$).

$$P(E_1|W) = \frac{\frac{1}{2} \times \frac{3}{5}}{\frac{1}{2} \times \frac{3}{5} + \frac{1}{2} \times \frac{2}{7}} = \frac{3/5}{21/35 + 10/35} = \frac{21}{31}$$

</details>

3. In a multiple-choice test with $4$ options, an examinee guesses with probability $\frac{1}{2}$, copies with probability $\frac{1}{4}$, and knows the answer with probability $\frac{1}{4}$. Given that copying yields the correct answer with probability $\frac{1}{4}$, find the probability that he knew the answer given that he answered correctly.

<details>
<summary>Show Answer & Explanation</summary>

Let $A_1, A_2, A_3$ be guessing, copying, and knowing: $P(A_1) = \frac{1}{2}, P(A_2) = \frac{1}{4}, P(A_3) = \frac{1}{4}$. Let $A$ be answering correctly: $P(A|A_1) = \frac{1}{4}, P(A|A_2) = \frac{1}{4}, P(A|A_3) = 1$.

$$P(A_3|A) = \frac{\frac{1}{4}(1)}{\frac{1}{2}\left(\frac{1}{4}\right) + \frac{1}{4}\left(\frac{1}{4}\right) + \frac{1}{4}(1)} = \frac{1/4}{2/16 + 1/16 + 4/16} = \frac{4}{7}$$

</details>

