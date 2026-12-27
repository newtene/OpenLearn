# Law of Total Probability and Stochastic Tree Diagrams

## Introduction

In many real-world and JEE probability problems, an event $A$ does not happen in isolation it depends on *which* scenario or stage occurred first. For example, the probability that a randomly picked bolt is defective depends on which machine manufactured it; the probability that a new product launches depends on which board of directors wins an election; and the probability of drawing a blue ball on the third trial depends on what happened in the first two trials.

Think of the **Law of Total Probability** as a "divide and conquer" strategy. Instead of trying to compute $P(A)$ directly across a messy sample space, you split the sample space $S$ into clean, non-overlapping slices $E_1, E_2, \dots, E_n$ (a **partition**), find how likely $A$ is inside each slice, and take a weighted average. **Stochastic tree diagrams** turn this algebraic weighted average into a visual branching map, making multi-stage experiments effortless to track.

**Prerequisites:**
- Mutually exclusive and exhaustive events
- Addition theorem of probability: $P(X \cup Y) = P(X) + P(Y)$ when $X \cap Y = \phi$
- Conditional probability and the multiplication theorem: $P(A \cap E_i) = P(E_i)P(A \mid E_i)$

---

## Law of Total Probability Theorem

![Diagram illustrating a sample space partitioned into mutually exclusive and exhaustive events intersecting an arbitrary event A](assets/law-of-total-probability-partition.webp)
*Figure: Visualizing the Law of Total Probability: an event A is split into disjoint pieces across a partition of the sample space.*

### Intuition and Statement

Suppose the sample space $S$ is completely covered by $n$ **mutually exclusive** (no overlap) and **exhaustive** (together they make up all of $S$) events $E_1, E_2, \dots, E_n$, each having a non-zero probability ($P(E_i) > 0$). If $A$ is any arbitrary event in $S$ with $P(A) > 0$, then $A$ can occur *only* along with one of the $E_i$'s.

Therefore, the total probability of $A$ is the sum of the probabilities of all the mutually exclusive ways $A$ can occur:

$$
P(A) = P(A \cap E_1) + P(A \cap E_2) + \dots + P(A \cap E_n)
$$

Using the multiplication theorem $P(A \cap E_i) = P(E_i)P(A \mid E_i)$, we obtain the **Law of Total Probability**:

$$
P(A) = P(E_1)P(A \mid E_1) + P(E_2)P(A \mid E_2) + \dots + P(E_n)P(A \mid E_n) = \sum_{i=1}^{n} P(E_i)P(A \mid E_i)
$$

### Step-by-Step Proof

1. Let $S$ be the sample space of the random experiment. Since $E_1, E_2, \dots, E_n$ are **exhaustive**, their union is the entire sample space:

$$
S = E_1 \cup E_2 \cup \dots \cup E_n
$$

2. Intersecting $A$ with $S$ leaves $A$ unchanged. Using the distributive law of sets:

$$
A = S \cap A = (E_1 \cup E_2 \cup \dots \cup E_n) \cap A = (E_1 \cap A) \cup (E_2 \cap A) \cup \dots \cup (E_n \cap A)
$$

3. Since $E_1, E_2, \dots, E_n$ are **mutually exclusive**, we have $E_i \cap E_j = \phi$ for all $i \neq j$. Consequently, the pieces $(E_i \cap A)$ and $(E_j \cap A)$ are also mutually exclusive:

$$
(E_i \cap A) \cap (E_j \cap A) = (E_i \cap E_j) \cap A = \phi \cap A = \phi
$$

4. Applying the **Addition Theorem** for mutually exclusive events:

$$
P(A) = P(E_1 \cap A) + P(E_2 \cap A) + \dots + P(E_n \cap A)
$$

5. Finally, applying the **Multiplication Theorem** $P(E_i \cap A) = P(E_i)P(A \mid E_i)$ to each term gives:

$$
P(A) = P(E_1)P(A \mid E_1) + P(E_2)P(A \mid E_2) + \dots + P(E_n)P(A \mid E_n) = \sum_{i=1}^{n} P(E_i)P(A \mid E_i)
$$

### Practical Summation Form

In problem-solving, it is often convenient to write the event $A$ directly as a union of disjoint compound cases:

$$
P(A) = P(E_1 A \text{ or } E_2 A \text{ or } \dots \text{ or } E_n A) = P(E_1 A) + P(E_2 A) + \dots + P(E_n A)
$$

For a simple two-way partition $\{E_1, E_2\}$ (where $E_2 = E_1'$), this reduces to:

$$
P(A) = P(E_1)P(A \mid E_1) + P(E_2)P(A \mid E_2)
$$

---

### Example 1: Selecting from Fair, Two-Headed, and Weighted Coins (Easy)

A box contains three coins: one coin is fair, one coin is two-headed, and one coin is weighted so that the probability of head appearing is $\frac{1}{3}$. A coin is selected at random and tossed. Find the probability that (i) head appears, and (ii) tail appears.

**Idea / Strategy:** Partition the sample space by which of the three coins is selected ($E_1, E_2, E_3$), then apply the Law of Total Probability.

**Solution:**

Let $E_1, E_2,$ and $E_3$ be the events of selecting the fair coin, the two-headed coin, and the weighted coin, respectively. Since a coin is selected at random:

$$
P(E_1) = \frac{1}{3}, \quad P(E_2) = \frac{1}{3}, \quad P(E_3) = \frac{1}{3}
$$

Note that $P(E_1) + P(E_2) + P(E_3) = 1$ and the events are mutually exclusive, so they form a valid partition.

Let $H$ and $T$ be the events of getting a head and a tail, respectively. From the coin descriptions:
- Fair coin ($E_1$): $P(H \mid E_1) = \frac{1}{2}$ and $P(T \mid E_1) = \frac{1}{2}$
- Two-headed coin ($E_2$): $P(H \mid E_2) = 1$ and $P(T \mid E_2) = 0$
- Weighted coin ($E_3$): $P(H \mid E_3) = \frac{1}{3}$ and $P(T \mid E_3) = 1 - \frac{1}{3} = \frac{2}{3}$

**(i) Probability that head appears:**

$$
P(H) = P(E_1 H \text{ or } E_2 H \text{ or } E_3 H) = P(E_1)P(H \mid E_1) + P(E_2)P(H \mid E_2) + P(E_3)P(H \mid E_3)
$$

Substitute the values:

$$
P(H) = \left(\frac{1}{3} \times \frac{1}{2}\right) + \left(\frac{1}{3} \times 1\right) + \left(\frac{1}{3} \times \frac{1}{3}\right) = \frac{1}{6} + \frac{1}{3} + \frac{1}{9} = \frac{3 + 6 + 2}{18} = \frac{11}{18}
$$

**(ii) Probability that tail appears:**

Notice that $P(T \mid E_2) = 0$ (a two-headed coin cannot show a tail), so only $E_1$ and $E_3$ contribute:

$$
P(T) = P(E_1 T \text{ or } E_3 T) = P(E_1)P(T \mid E_1) + P(E_3)P(T \mid E_3)
$$

$$
P(T) = \left(\frac{1}{3} \times \frac{1}{2}\right) + \left(\frac{1}{3} \times \frac{2}{3}\right) = \frac{1}{6} + \frac{2}{9} = \frac{3 + 4}{18} = \frac{7}{18}
$$

*(Edge-case check: $P(H) + P(T) = \frac{11}{18} + \frac{7}{18} = 1$, confirming the arithmetic.)*

---

### Example 2: Defective Output from Two Machines (Easy)

Two machines $A$ and $B$ produce respectively $60\%$ and $40\%$ of the total number of items of a factory. The percentages of defective output of these machines are respectively $2\%$ and $5\%$. If an item is selected at random, what is the probability that the item is (i) defective, and (ii) non-defective?

**Idea / Strategy:** Use the two machines as a two-way partition $\{E_1, E_2\}$ of all factory output, convert percentages to decimals/fractions, and apply the Law of Total Probability.

**Solution:**

Let $E_1$ and $E_2$ be the events of selecting an item produced by machine $A$ and machine $B$, respectively. Let $D$ be the event of selecting a defective item, so $\bar{D}$ represents selecting a non-defective item.

Given:

$$
P(E_1) = 60\% = \frac{60}{100}, \quad P(E_2) = 40\% = \frac{40}{100}
$$

$$
P(D \mid E_1) = 2\% = \frac{2}{100}, \quad P(D \mid E_2) = 5\% = \frac{5}{100}
$$

**(i) Probability that the selected item is defective:**

$$
P(D) = P(E_1)P(D \mid E_1) + P(E_2)P(D \mid E_2)
$$

$$
P(D) = \left(\frac{60}{100} \times \frac{2}{100}\right) + \left(\frac{40}{100} \times \frac{5}{100}\right) = \frac{120 + 200}{10000} = \frac{320}{10000} = 0.032
$$

**(ii) Probability that the selected item is non-defective:**

For machine $A$, $P(\bar{D} \mid E_1) = 98\% = \frac{98}{100}$. For machine $B$, $P(\bar{D} \mid E_2) = 95\% = \frac{95}{100}$.

$$
P(\bar{D}) = P(E_1)P(\bar{D} \mid E_1) + P(E_2)P(\bar{D} \mid E_2)
$$

$$
P(\bar{D}) = \left(\frac{60}{100} \times \frac{98}{100}\right) + \left(\frac{40}{100} \times \frac{95}{100}\right) = \frac{5880 + 3800}{10000} = \frac{9680}{10000} = 0.968
$$

*(Check: $P(D) + P(\bar{D}) = 0.032 + 0.968 = 1$.)*

---

### Example 3: Two Sets of Candidates Introducing a New Product (Medium)

Two sets of candidates are competing for the positions on the board of directors of a company. The probabilities that the first and second sets will win are $0.6$ and $0.4$ respectively. If the first set wins, the probability of introducing a new product is $0.8$, and the corresponding probability, if the second set wins, is $0.3$. What is the probability that the new product will be introduced?

**Idea / Strategy:** Identify the mutually exclusive, exhaustive partition (which candidate set wins) and the target event (new product introduced).

**Solution:**

Let $A_1$ denote the event that the first set wins, $A_2$ denote the event that the second set wins, and $B$ denote the event that the new product is introduced.

Given:

$$
P(A_1) = 0.6, \quad P(A_2) = 0.4
$$

$$
P(B \mid A_1) = 0.8, \quad P(B \mid A_2) = 0.3
$$

By the Law of Total Probability:

$$
P(B) = P(B \cap A_1) + P(B \cap A_2) = P(A_1)P(B \mid A_1) + P(A_2)P(B \mid A_2)
$$

$$
P(B) = (0.6 \times 0.8) + (0.4 \times 0.3) = 0.48 + 0.12 = 0.6
$$

Thus, the probability that the new product will be introduced is $0.6$.

---

### Example 4: Two-Bag Ball Transfer Without Noting Colours (JEE Level)

There are two bags. The first bag (Bag-I) contains $5$ white and $3$ black balls, and the second bag (Bag-II) contains $3$ white and $5$ black balls. Two balls are drawn at random from the first bag and are put into the second bag without noting their colours. Then two balls are drawn from the second bag. Find the probability that the balls drawn are one white and one black.

**Idea / Strategy:** Partition the experiment by the composition of the $2$ transferred balls: $(2W, 0B)$, $(1W, 1B)$, or $(0W, 2B)$. Update Bag-II's contents for each case before computing the conditional probability of drawing $1$ white and $1$ black ball.

**Solution:**

Bag-I initially has $5W + 3B = 8$ balls, so $2$ balls can be chosen in $\binom{8}{2} = \frac{8 \times 7}{2} = 28$ ways.

Let $E_1, E_2,$ and $E_3$ be the events of transferring $2$ white balls, $1$ white and $1$ black ball, and $2$ black balls respectively from Bag-I to Bag-II:

$$
P(E_1) = \frac{\binom{5}{2}}{\binom{8}{2}} = \frac{10}{28} = \frac{5}{14}
$$

$$
P(E_2) = \frac{\binom{5}{1} \times \binom{3}{1}}{\binom{8}{2}} = \frac{5 \times 3}{28} = \frac{15}{28}
$$

$$
P(E_3) = \frac{\binom{3}{2}}{\binom{8}{2}} = \frac{3}{28}
$$

*(Check: $\frac{10}{28} + \frac{15}{28} + \frac{3}{28} = \frac{28}{28} = 1$.)*

Now let $A$ be the event of drawing one white and one black ball from Bag-II. After receiving $2$ balls, Bag-II has $8 + 2 = 10$ balls, so $\binom{10}{2} = 45$ total ways to draw $2$ balls:

- **Case $E_1$ ($2W$ transferred):** Bag-II now has $5W$ and $5B$.

$$
P(A \mid E_1) = \frac{\binom{5}{1} \times \binom{5}{1}}{\binom{10}{2}} = \frac{25}{45} = \frac{5}{9}
$$

- **Case $E_2$ ($1W, 1B$ transferred):** Bag-II now has $4W$ and $6B$.

$$
P(A \mid E_2) = \frac{\binom{4}{1} \times \binom{6}{1}}{\binom{10}{2}} = \frac{24}{45} = \frac{8}{15}
$$

- **Case $E_3$ ($2B$ transferred):** Bag-II now has $3W$ and $7B$.

$$
P(A \mid E_3) = \frac{\binom{3}{1} \times \binom{7}{1}}{\binom{10}{2}} = \frac{21}{45} = \frac{7}{15}
$$

Applying the Law of Total Probability:

$$
P(A) = P(E_1)P(A \mid E_1) + P(E_2)P(A \mid E_2) + P(E_3)P(A \mid E_3)
$$

$$
P(A) = \left(\frac{5}{14} \times \frac{5}{9}\right) + \left(\frac{15}{28} \times \frac{8}{15}\right) + \left(\frac{3}{28} \times \frac{7}{15}\right)
$$

$$
P(A) = \frac{25}{126} + \frac{2}{7} + \frac{1}{20} = \frac{250 + 360 + 63}{1260} = \frac{673}{1260}
$$

---

## Probabilities Through Statistical (Stochastic) Tree Diagrams

![Two-stage probability tree diagram showing conditional probabilities along branches and joint probabilities at leaves](assets/probability-tree-diagram.webp)
*Figure: A two-stage stochastic tree diagram showing how conditional branch probabilities multiply along each path.*

### Intuition and Rules

Statistical (or stochastic) tree diagrams commonly used by economists and statisticians provide a simple, visual approach to multi-stage probability problems. Instead of keeping track of conditional subscripts in your head, you draw the experiment stage by stage from left to right:

1. **Nodes** represent the state of the experiment at the start of a stage (for example, the current count of red and blue balls in a bag).
2. **Branches** from a node represent all mutually exclusive and exhaustive outcomes of that stage. Each branch is labeled with its **conditional probability** given the path leading to that node. (The probabilities of branches leaving any single node must always sum to $1$.)
3. **Path Probability (Multiplication Rule):** The probability of reaching any specific leaf (complete sequence of outcomes) is the **product** of all branch probabilities along the path from Start to that leaf.
4. **Event Probability (Law of Total Probability):** To find the probability of an event $A$, **add** the path probabilities of all leaves that satisfy $A$.

---

### Example 5: Polya-Type Ball Replacement Over 3 Trials (Medium–JEE Level)

A bag initially contains $1$ red ($R$) ball and $2$ blue ($B$) balls. A trial consists of selecting a ball at random, noting its colour, and replacing it together with an additional ball of the same colour. Given that three trials are made, draw a tree diagram illustrating the various probabilities. Hence, or otherwise, find the probability that:
1. At least one blue ball is drawn
2. Exactly one blue ball is drawn
3. Given that all three balls drawn are of the same colour, all three are red

**Idea / Strategy:** Because the composition of the bag changes after every draw depending on the previous colour, draw a 3-stage stochastic tree diagram tracking the exact $(R, B)$ counts at each node, then multiply along paths and sum the favourable leaves.

**Solution:**

```mermaid
flowchart LR
    Start["Start: 1R, 2B"] -->|"R (1/3)"| N1["2R, 2B"]
    Start -->|"B (2/3)"| N2["1R, 3B"]

    N1 -->|"R (2/4 = 1/2)"| N11["3R, 2B"]
    N1 -->|"B (2/4 = 1/2)"| N12["2R, 3B"]

    N2 -->|"R (1/4)"| N21["2R, 3B"]
    N2 -->|"B (3/4)"| N22["1R, 4B"]

    N11 -->|"R (3/5)"| L1["RRR: (1/3)(1/2)(3/5) = 1/10"]
    N11 -->|"B (2/5)"| L2["RRB: (1/3)(1/2)(2/5) = 1/15"]

    N12 -->|"R (2/5)"| L3["RBR: (1/3)(1/2)(2/5) = 1/15"]
    N12 -->|"B (3/5)"| L4["RBB: (1/3)(1/2)(3/5) = 1/10"]

    N21 -->|"R (2/5)"| L5["BRR: (2/3)(1/4)(2/5) = 1/15"]
    N21 -->|"B (3/5)"| L6["BRB: (2/3)(1/4)(3/5) = 1/10"]

    N22 -->|"R (1/5)"| L7["BBR: (2/3)(3/4)(1/5) = 1/10"]
    N22 -->|"B (4/5)"| L8["BBB: (2/3)(3/4)(4/5) = 4/10"]
```

*(Sanity check on all 8 leaves: $\frac{1}{10} + \frac{1}{15} + \frac{1}{15} + \frac{1}{10} + \frac{1}{15} + \frac{1}{10} + \frac{1}{10} + \frac{4}{10} = \frac{8}{10} + \frac{3}{15} = \frac{4}{5} + \frac{1}{5} = 1$.)*

**1. Probability that at least one blue ball is drawn:**

Let $A$ be the event "at least one blue ball is drawn." The only outcome without any blue ball is $RRR$:

$$
P(A) = 1 - P(RRR) = 1 - \left(\frac{1}{3} \times \frac{1}{2} \times \frac{3}{5}\right) = 1 - \frac{1}{10} = \frac{9}{10}
$$

**2. Probability that exactly one blue ball is drawn:**

The leaves with exactly one blue ball are $RRB$, $RBR$, and $BRR$:

$$
P(\text{exactly one } B) = P(RRB) + P(RBR) + P(BRR)
$$

$$
P(\text{exactly one } B) = \left(\frac{1}{3} \times \frac{1}{2} \times \frac{2}{5}\right) + \left(\frac{1}{3} \times \frac{1}{2} \times \frac{2}{5}\right) + \left(\frac{2}{3} \times \frac{1}{4} \times \frac{2}{5}\right) = \frac{1}{15} + \frac{1}{15} + \frac{1}{15} = \frac{3}{15} = \frac{1}{5}
$$

**3. Probability of $RRR$ given that all three balls are of the same colour:**

Let $C$ be the conditional event $RRR$ given $RRR \cup BBB$:

$$
P(BBB) = \frac{2}{3} \times \frac{3}{4} \times \frac{4}{5} = \frac{4}{10}
$$

$$
P(C) = P\left(\frac{RRR}{RRR \cup BBB}\right) = \frac{P(RRR)}{P(RRR) + P(BBB)} = \frac{\frac{1}{10}}{\frac{1}{10} + \frac{4}{10}} = \frac{\frac{1}{10}}{\frac{5}{10}} = \frac{1}{5}
$$

---

### Example 6: Revisiting the Three-Coin Problem via a Tree Diagram (Easy–Medium)

A box contains three coins $A, B,$ and $C$, where $A$ is a normal (fair) coin, $B$ is a double-headed ($DH$) coin, and $C$ is a weighted coin with $P(H) = \frac{1}{3}$. A coin is randomly selected and tossed. Using a tree diagram, find:
1. $P(H)$
2. $P(T)$

**Idea / Strategy:** Draw a 2-stage tree (Stage 1: coin selection; Stage 2: toss outcome) to visualize the exact same Law of Total Probability calculation from Example 1.

**Solution:**

```mermaid
flowchart LR
    Start["Start"] -->|"1/3"| A["Coin A (Fair)"]
    Start -->|"1/3"| B["Coin B (Double-Headed)"]
    Start -->|"1/3"| C["Coin C (Weighted)"]

    A -->|"1/2"| AH["H: 1/6"]
    A -->|"1/2"| AT["T: 1/6"]

    B -->|"1"| BH["H: 1/3"]
    B -->|"0"| BT["T: 0"]

    C -->|"1/3"| CH["H: 1/9"]
    C -->|"2/3"| CT["T: 2/9"]
```

**1. Probability that head appears:**

Sum all leaves ending in $H$:

$$
P(H) = \frac{1}{6} + \frac{1}{3} + \frac{1}{9} = \frac{3 + 6 + 2}{18} = \frac{11}{18}
$$

**2. Probability that tail appears:**

Sum all leaves ending in $T$:

$$
P(T) = \frac{1}{6} + 0 + \frac{2}{9} = \frac{3 + 4}{18} = \frac{7}{18}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Law of Total Probability** | $P(A) = \sum_{i=1}^{n} P(E_i)P(A \mid E_i)$ | $E_1, \dots, E_n$ mutually exclusive & exhaustive, $P(E_i) > 0$ |
| **Two-Way Partition Form** | $P(A) = P(E_1)P(A \mid E_1) + P(E_2)P(A \mid E_2)$ | $E_1 \cap E_2 = \phi$ and $E_1 \cup E_2 = S$ |
| **Practical Disjoint Sum** | $P(A) = P(E_1 A) + P(E_2 A) + \dots + P(E_n A)$ | $E_i A$ are pairwise mutually exclusive |
| **Tree Path Probability** | $P(\text{Path}) = P(B_1) \times P(B_2 \mid B_1) \times \dots$ | Multiply branch probabilities along a single root-to-leaf path |
| **Tree Event Probability** | $P(A) = \sum_{\text{leaves in } A} P(\text{Path})$ | Sum path probabilities of all leaves belonging to event $A$ |

---

## Common Mistakes and JEE Traps

1. **Non-exhaustive or overlapping partitions:**
   - *Wrong:* Applying $P(A) = P(E_1)P(A \mid E_1) + P(E_2)P(A \mid E_2)$ when $P(E_1) + P(E_2) \neq 1$ or when $E_1 \cap E_2 \neq \phi$.
   - *Right:* Always verify that your conditioning events $E_1, \dots, E_n$ are **pairwise disjoint** and their probabilities **sum to $1$**.

2. **Forgetting to update counts in sequential/Polya-type trees:**
   - *Wrong:* Keeping the denominator constant across trials when balls are added or removed without replacement.
   - *Right:* Write the updated $(R, B)$ count inside each node of the tree diagram *before* writing the outgoing branch probabilities.

3. **Missing permutations in "exactly $k$" tree problems:**
   - *Wrong:* Computing only $P(RRB)$ for "exactly one blue ball" in 3 trials.
   - *Right:* List *all* paths with one blue ball ($RRB$, $RBR$, $BRR$) and add their individual path probabilities especially when branch probabilities change from trial to trial, so different orders need not have identical path probabilities in general.

---

## Quick Check (Try It Yourself)

1. A box contains $3$ coins: one fair, one two-headed, and one weighted with $P(H) = \frac{1}{4}$. A coin is selected at random and tossed. Find $P(H)$.

<details>
<summary>Show Answer & Explanation</summary>

Let $E_1, E_2, E_3$ be selecting the fair, two-headed, and weighted coin, each with probability $\frac{1}{3}$.

$$P(H) = \frac{1}{3}\left(\frac{1}{2}\right) + \frac{1}{3}(1) + \frac{1}{3}\left(\frac{1}{4}\right) = \frac{1}{6} + \frac{1}{3} + \frac{1}{12} = \frac{2 + 4 + 1}{12} = \frac{7}{12}$$

</details>

2. Machines $A$ and $B$ produce $70\%$ and $30\%$ of a factory's output, with defective rates $3\%$ and $4\%$ respectively. Find the probability that a randomly selected item is defective.

<details>
<summary>Show Answer & Explanation</summary>

Using $P(E_1) = 0.70$, $P(E_2) = 0.30$, $P(D \mid E_1) = 0.03$, and $P(D \mid E_2) = 0.04$:

$$P(D) = (0.70)(0.03) + (0.30)(0.04) = 0.021 + 0.012 = 0.033$$

</details>

3. A bag initially has $1$ red and $2$ blue balls. A ball is drawn at random and replaced along with an additional ball of the same colour. Find the probability that the **second** ball drawn is red.

<details>
<summary>Show Answer & Explanation</summary>

Partition by the first draw ($R_1$ or $B_1$):
- If $R_1$ occurs (prob $\frac{1}{3}$), the bag becomes $2R, 2B$, so $P(R_2 \mid R_1) = \frac{2}{4} = \frac{1}{2}$.
- If $B_1$ occurs (prob $\frac{2}{3}$), the bag becomes $1R, 3B$, so $P(R_2 \mid B_1) = \frac{1}{4}$.

$$P(R_2) = \left(\frac{1}{3} \times \frac{1}{2}\right) + \left(\frac{2}{3} \times \frac{1}{4}\right) = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}$$

</details>

