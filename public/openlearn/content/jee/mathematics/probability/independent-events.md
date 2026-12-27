## Introduction

Suppose you flip a fair coin in Mumbai and your friend rolls a fair six-sided die in Delhi. Does getting Heads on your coin change the chance of your friend rolling a $6$? Of course not. Now suppose instead that you draw two cards one after another from a shuffled deck **without** putting the first card back. Does the first card affect the second draw? Yes because one card is now missing from the deck.

In JEE Mathematics, distinguishing between events that influence each other (**dependent events**) and events that do not (**independent events**) is one of the highest-yield skills in probability. It prevents the classic trap of multiplying probabilities when events are actually linked, or confusing "cannot happen together" (**mutually exclusive**) with "do not affect each other" (**independent**).

**Prerequisites:** Before starting this lesson, make sure you are comfortable with sample spaces, classical probability $P(A) = \frac{n(A)}{n(S)}$, complementary events $P(\bar{A}) = 1 - P(A)$, and conditional probability $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ for $P(B) \neq 0$.

---

## Dependent and Independent Events

Two events $A$ and $B$ are said to be **independent** if the occurrence or non-occurrence of one does not affect the probability of occurrence or non-occurrence of the other. If the occurrence of one event *does* change the probability of the other, the events are **dependent** (or contingent).

From the Multiplication Theorem of Probability, for any two events $A$ and $B$ with $P(A) \neq 0$ and $P(B) \neq 0$:

$$
P(A \cap B) = P(A) P(B \mid A) = P(B) P(A \mid B)
$$

If $A$ and $B$ are independent, knowing that $B$ has occurred gives no new information about $A$, so $P(A \mid B) = P(A)$ and $P(B \mid A) = P(B)$. Substituting this into the multiplication theorem gives the defining equation for independence:

$$
P(A \cap B) = P(A) P(B)
$$

For $n$ events $A_1, A_2, \dots, A_n$ to be **mutually independent**, every pair, triple, $\dots$, and the entire collection must satisfy the product rule:

$$
P(A_1 \cap A_2 \cap \dots \cap A_n) = P(A_1) P(A_2) \cdots P(A_n)
$$

along with all intermediate subset products (a total of $\binom{n}{2} + \binom{n}{3} + \dots + \binom{n}{n} = 2^n - n - 1$ conditions).

* **Typical independent setups:** Tossing a coin and rolling a die simultaneously; drawing balls from an urn **with replacement**; drawing cards **with replacement**.
* **Typical dependent setups:** Drawing balls or cards **without replacement**; testing machines one by one until faulty ones are identified.

### Example 1: Die Multiple of 3 and Even Number (Easy)

A fair die is thrown once. Let $E$ be the event "the number appearing is a multiple of $3$" and $F$ be the event "the number appearing is even." Determine whether $E$ and $F$ are independent.

**Idea / Strategy:** List the sample space and outcomes of $E$, $F$, and $E \cap F$, compute their probabilities, and check whether $P(E \cap F) = P(E) P(F)$.

**Step 1:** Write the sample space and the events.

$$
S = \{1, 2, 3, 4, 5, 6\}, \quad n(S) = 6
$$

$$
E = \{3, 6\}, \quad F = \{2, 4, 6\}, \quad E \cap F = \{6\}
$$

**Step 2:** Compute the individual and joint probabilities.

$$
P(E) = \frac{2}{6} = \frac{1}{3}, \quad P(F) = \frac{3}{6} = \frac{1}{2}, \quad P(E \cap F) = \frac{1}{6}
$$

**Step 3:** Test the independence condition.

$$
P(E) P(F) = \frac{1}{3} \times \frac{1}{2} = \frac{1}{6}
$$

Since $P(E \cap F) = P(E) P(F) = \frac{1}{6}$, **$E$ and $F$ are independent events.**

### Example 2: True or False Event Properties on a Die (Medium)

On throwing a fair die, let $A = \{1, 2, 3\}$, $B = \{3, 4\}$, and $C = \{3, 4, 5\}$. State whether each of the following is True or False:
1. $A$ and $B$ are independent events.
2. $A$ and $C$ are independent events.
3. $C$ and $B$ are mutually exclusive.
4. $A$ and $B$ are exhaustive.

**Idea / Strategy:** Check each definition directly using the sample space $S = \{1, 2, 3, 4, 5, 6\}$: independence via $P(X \cap Y) = P(X) P(Y)$, mutual exclusivity via $X \cap Y = \emptyset$, and exhaustiveness via $X \cup Y = S$.

**Step 1:** Compute the base probabilities.

$$
P(A) = \frac{3}{6} = \frac{1}{2}, \quad P(B) = \frac{2}{6} = \frac{1}{3}, \quad P(C) = \frac{3}{6} = \frac{1}{2}
$$

**Step 2:** Check Statement 1 ($A$ and $B$ independent).

$$
A \cap B = \{3\} \implies P(A \cap B) = \frac{1}{6}
$$

$$
P(A) P(B) = \frac{1}{2} \times \frac{1}{3} = \frac{1}{6}
$$

Since $P(A \cap B) = P(A) P(B)$, Statement 1 is **True**.

**Step 3:** Check Statement 2 ($A$ and $C$ independent).

$$
A \cap C = \{3\} \implies P(A \cap C) = \frac{1}{6}
$$

$$
P(A) P(C) = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}
$$

Since $\frac{1}{6} \neq \frac{1}{4}$, Statement 2 is **False**.

**Step 4:** Check Statement 3 ($C$ and $B$ mutually exclusive).

$$
B \cap C = \{3, 4\} \neq \emptyset
$$

Since $P(B \cap C) = \frac{2}{6} \neq 0$, Statement 3 is **False**.

**Step 5:** Check Statement 4 ($A$ and $B$ exhaustive).

$$
A \cup B = \{1, 2, 3, 4\} \neq S
$$

Since outcomes $5$ and $6$ are missing, Statement 4 is **False**.

### Example 3: Pairwise Independence in Three Coin Tosses (JEE Level)

Three fair coins are tossed simultaneously. Consider the events:
* $E$: "three heads or three tails"
* $F$: "at least two heads"
* $G$: "at most two heads"

Of the pairs $(E, F)$, $(E, G)$, and $(F, G)$, which are independent and which are dependent?

**Idea / Strategy:** Write out all $8$ equally likely outcomes of $S$, determine $E$, $F$, $G$ and their pairwise intersections, and test $P(X \cap Y) = P(X) P(Y)$ for each pair.

**Step 1:** List the sample space and events.

$$
S = \{HHH, HHT, HTH, THH, HTT, THT, TTH, TTT\}, \quad n(S) = 8
$$

$$
E = \{HHH, TTT\} \implies P(E) = \frac{2}{8} = \frac{1}{4}
$$

$$
F = \{HHH, HHT, HTH, THH\} \implies P(F) = \frac{4}{8} = \frac{1}{2}
$$

$$
G = \{HHT, HTH, THH, HTT, THT, TTH, TTT\} \implies P(G) = \frac{7}{8}
$$

**Step 2:** Find the pairwise intersections and their probabilities.

$$
E \cap F = \{HHH\} \implies P(E \cap F) = \frac{1}{8}
$$

$$
E \cap G = \{TTT\} \implies P(E \cap G) = \frac{1}{8}
$$

$$
F \cap G = \{HHT, HTH, THH\} \implies P(F \cap G) = \frac{3}{8}
$$

**Step 3:** Compare $P(X \cap Y)$ with $P(X) P(Y)$ for each pair.

* For $(E, F)$: $P(E) P(F) = \frac{1}{4} \times \frac{1}{2} = \frac{1}{8} = P(E \cap F)$ $\implies$ **Independent**.
* For $(E, G)$: $P(E) P(G) = \frac{1}{4} \times \frac{7}{8} = \frac{7}{32} \neq \frac{1}{8} = P(E \cap G)$ $\implies$ **Dependent**.
* For $(F, G)$: $P(F) P(G) = \frac{1}{2} \times \frac{7}{8} = \frac{7}{16} \neq \frac{3}{8} = P(F \cap G)$ $\implies$ **Dependent**.

---

## Independence vs. Mutual Exclusivity

Students often confuse **mutually exclusive** events with **independent** events. They describe completely different ideas:

![Venn diagram of two non-overlapping circles labeled A and B representing mutually exclusive events](assets/mutually-exclusive-venn.webp)
*Figure: Mutually exclusive events A and B have no overlap (A intersect B is empty, so P(A intersect B) = 0).*

| Feature | Mutually Exclusive Events | Independent Events |
| :--- | :--- | :--- |
| **Origin** | Come from the **same** experiment | Come from **two different** experiments (or separate trials) |
| **Meaning** | Occurrence of one **rules out** the other | Occurrence of one **does not affect** the probability of the other |
| **Intersection** | $A \cap B = \emptyset \implies P(A \cap B) = 0$ | $P(A \cap B) = P(A) P(B)$ |
| **Union Formula** | $P(A \cup B) = P(A) + P(B)$ | $P(A \cup B) = P(A) + P(B) - P(A) P(B)$ |

**Crucial Edge Case:** Can two events with non-zero probabilities ($P(A) > 0$ and $P(B) > 0$) be **both** mutually exclusive and independent?
No! If they are mutually exclusive, $P(A \cap B) = 0$. If they are independent, $P(A \cap B) = P(A) P(B) > 0$. Since $0$ cannot equal a positive number, two non-impossible events can never be both mutually exclusive and independent.

### Example 4: Union Under Mutual Exclusivity vs. Independence (Easy)

Let $P(A) = \frac{1}{2}$ and $P(B) = \frac{1}{3}$. Find $P(A \cup B)$ if:
1. $A$ and $B$ are mutually exclusive.
2. $A$ and $B$ are independent.

**Idea / Strategy:** Apply the general addition theorem $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, substituting $P(A \cap B) = 0$ for mutually exclusive events and $P(A \cap B) = P(A) P(B)$ for independent events.

**Step 1 (Mutually Exclusive):** Since $A$ and $B$ are mutually exclusive, $P(A \cap B) = 0$.

$$
P(A \cup B) = P(A) + P(B) = \frac{1}{2} + \frac{1}{3} = \frac{5}{6}
$$

**Step 2 (Independent):** Since $A$ and $B$ are independent, $P(A \cap B) = P(A) P(B)$.

$$
P(A \cap B) = \frac{1}{2} \times \frac{1}{3} = \frac{1}{6}
$$

$$
P(A \cup B) = \frac{1}{2} + \frac{1}{3} - \frac{1}{6} = \frac{5}{6} - \frac{1}{6} = \frac{4}{6} = \frac{2}{3}
$$

---

## Union Formula for Independent Events and Complement Method

For two independent events $A$ and $B$, the probability that **at least one** of them occurs is:

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) = P(A) + P(B) - P(A) P(B)
$$

Often, an even faster way to compute "at least one occurs" for $n$ independent events $A_1, A_2, \dots, A_n$ is to use the complement ("none of them occur"):

$$
P(\text{at least one occurs}) = 1 - P(\bar{A}_1 \cap \bar{A}_2 \cap \dots \cap \bar{A}_n) = 1 - P(\bar{A}_1) P(\bar{A}_2) \cdots P(\bar{A}_n)
$$

Let us see both the direct method and the complement method in action.

### Example 5: Anti-Aircraft Gun Hitting a Plane (Medium)

The probabilities that an anti-aircraft gun can hit an enemy plane at the $1\text{st}$, $2\text{nd}$, and $3\text{rd}$ shot are $0.6$, $0.7$, and $0.1$ respectively. Find the probability that the gun hits the plane.

**Idea / Strategy:** The gun hits the plane if at least one of the three independent shots hits. We can either sum the mutually exclusive ways of hitting for the first time, or subtract the probability of missing all three shots from $1$.

**Method 1 (Direct Casework):**
Let $A$, $B$, $C$ be the events of hitting on the $1\text{st}$, $2\text{nd}$, and $3\text{rd}$ shot respectively. Then $P(A) = 0.6$, $P(B) = 0.7$, $P(C) = 0.1$, and $P(\bar{A}) = 0.4$, $P(\bar{B}) = 0.3$, $P(\bar{C}) = 0.9$.

The plane is hit if it is hit on the $1\text{st}$ shot, OR missed on $1\text{st}$ and hit on $2\text{nd}$, OR missed on $1\text{st}$ and $2\text{nd}$ and hit on $3\text{rd}$:

$$
P(\text{hit}) = P(A) + P(\bar{A}) P(B) + P(\bar{A}) P(\bar{B}) P(C)
$$

$$
P(\text{hit}) = 0.6 + (0.4 \times 0.7) + (0.4 \times 0.3 \times 0.1)
$$

$$
P(\text{hit}) = 0.6 + 0.28 + 0.012 = 0.892
$$

**Method 2 (Complement Method):**
The only way the gun fails to hit is if all three shots miss:

$$
P(\text{hit}) = 1 - P(\bar{A} \cap \bar{B} \cap \bar{C}) = 1 - (0.4 \times 0.3 \times 0.9)
$$

$$
P(\text{hit}) = 1 - 0.108 = 0.892
$$

### Example 6: Missing a Surprise Test Over Two Days (Medium)

The probability that a teacher takes a surprise test on any given day is $\frac{1}{3}$. If a student is absent for $2$ days, find the probability that the student misses:
1. Exactly one test.
2. At least one test.

**Idea / Strategy:** Whether a test happens on Day 1 and Day 2 are independent events with $P(T) = \frac{1}{3}$ and $P(\bar{T}) = \frac{2}{3}$.

**Step 1 (Exactly one test):**
The student misses exactly one test if there is a test on Day 1 and no test on Day 2 ($T\bar{T}$), OR no test on Day 1 and a test on Day 2 ($\bar{T}T$).

$$
P(\text{exactly one}) = P(T) P(\bar{T}) + P(\bar{T}) P(T)
$$

$$
P(\text{exactly one}) = \left(\frac{1}{3} \times \frac{2}{3}\right) + \left(\frac{2}{3} \times \frac{1}{3}\right) = \frac{2}{9} + \frac{2}{9} = \frac{4}{9}
$$

**Step 2 (At least one test):**
* **Method 1 (Direct):** Add the three disjoint cases $T\bar{T}$, $\bar{T}T$, and $TT$:

$$
P(\text{at least one}) = \left(\frac{1}{3} \times \frac{2}{3}\right) + \left(\frac{2}{3} \times \frac{1}{3}\right) + \left(\frac{1}{3} \times \frac{1}{3}\right) = \frac{2}{9} + \frac{2}{9} + \frac{1}{9} = \frac{5}{9}
$$

* **Method 2 (Complement):** Subtract the probability of no test on either day ($\bar{T}\bar{T}$) from $1$:

$$
P(\text{at least one}) = 1 - P(\bar{T}) P(\bar{T}) = 1 - \left(\frac{2}{3} \times \frac{2}{3}\right) = 1 - \frac{4}{9} = \frac{5}{9}
$$

---

## Independence of Complementary Events

**Theorem:** If $A$ and $B$ are independent events, then:
1. $A$ and $\bar{B}$ are independent.
2. $\bar{A}$ and $B$ are independent.
3. $\bar{A}$ and $\bar{B}$ are independent.

**Intuition:** If knowing whether $A$ happened gives no clue about whether $B$ happened, then it also gives no clue about whether $B$ *failed* to happen.

### Proof for $(A, \bar{B})$ and $(\bar{A}, B)$ Using a Venn Diagram

In a Venn diagram for two events $A$ and $B$ inside sample space $S$, the set $A$ is partitioned into two **mutually exclusive** regions: the overlap $A \cap B$ and the crescent $A \cap \bar{B}$.

![Venn diagram showing two overlapping events A and B in sample space S](content/jee/mathematics/permutation-combination/assets/venn-two-sets-regions.webp)
*Figure: Overlapping events A and B inside sample space S illustrating the partition of A into its intersection and difference with B.*

$$
A = (A \cap B) \cup (A \cap \bar{B}) \quad \text{with} \quad (A \cap B) \cap (A \cap \bar{B}) = \emptyset
$$

By the addition rule for mutually exclusive events:

$$
P(A) = P(A \cap B) + P(A \cap \bar{B})
$$

Rearranging for $P(A \cap \bar{B})$ and using $P(A \cap B) = P(A) P(B)$ (since $A$ and $B$ are independent):

$$
P(A \cap \bar{B}) = P(A) - P(A \cap B) = P(A) - P(A) P(B)
$$

Factor out $P(A)$:

$$
P(A \cap \bar{B}) = P(A) \bigl(1 - P(B)\bigr) = P(A) P(\bar{B})
$$

Hence, **$A$ and $\bar{B}$ are independent.**

By exact symmetry, writing $B = (A \cap B) \cup (\bar{A} \cap B)$ gives:

$$
P(\bar{A} \cap B) = P(B) - P(A \cap B) = P(B) - P(A) P(B) = P(B) \bigl(1 - P(A)\bigr) = P(\bar{A}) P(B)
$$

Hence, **$\bar{A}$ and $B$ are independent.**

### Proof for $(\bar{A}, \bar{B})$

We want to show that $P(\bar{A} \cap \bar{B}) = P(\bar{A}) P(\bar{B})$. Start from the right-hand side:

$$
P(\bar{A}) P(\bar{B}) = \bigl(1 - P(A)\bigr)\bigl(1 - P(B)\bigr)
$$

Expand the product:

$$
P(\bar{A}) P(\bar{B}) = 1 - P(A) - P(B) + P(A) P(B)
$$

Since $A$ and $B$ are independent, replace $P(A) P(B)$ with $P(A \cap B)$:

$$
P(\bar{A}) P(\bar{B}) = 1 - \bigl[P(A) + P(B) - P(A \cap B)\bigr]
$$

By the addition theorem, the bracketed expression is $P(A \cup B)$:

$$
P(\bar{A}) P(\bar{B}) = 1 - P(A \cup B) = P(\bar{A} \cap \bar{B})
$$

Hence, **$\bar{A}$ and $\bar{B}$ are independent.**

### Example 7: Three Shooters Firing Independently at a Target (JEE Level)

Three persons $A$, $B$, and $C$ independently fire at a target. Their probabilities of hitting the target are $P(A) = \frac{1}{6}$, $P(B) = \frac{1}{4}$, and $P(C) = \frac{1}{3}$. Find the probability that:
1. Exactly one of them hits the target.
2. Exactly two of them hit the target.
3. At least one of them hits the target.

**Idea / Strategy:** Because $A$, $B$, and $C$ are independent, any combination of hits and misses (such as $A$, $\bar{B}$, $\bar{C}$) is also independent, allowing us to multiply their individual probabilities directly.

**Step 1:** List the miss probabilities.

$$
P(\bar{A}) = 1 - \frac{1}{6} = \frac{5}{6}, \quad P(\bar{B}) = 1 - \frac{1}{4} = \frac{3}{4}, \quad P(\bar{C}) = 1 - \frac{1}{3} = \frac{2}{3}
$$

**Step 2 (Exactly one hits):**
This happens in three mutually exclusive ways: $A\bar{B}\bar{C}$, $\bar{A}B\bar{C}$, or $\bar{A}\bar{B}C$.

$$
P(\text{exactly one}) = \left(\frac{1}{6} \times \frac{3}{4} \times \frac{2}{3}\right) + \left(\frac{5}{6} \times \frac{1}{4} \times \frac{2}{3}\right) + \left(\frac{5}{6} \times \frac{3}{4} \times \frac{1}{3}\right)
$$

$$
P(\text{exactly one}) = \frac{6}{72} + \frac{10}{72} + \frac{15}{72} = \frac{31}{72}
$$

**Step 3 (Exactly two hit):**
This happens in three mutually exclusive ways: $AB\bar{C}$, $A\bar{B}C$, or $\bar{A}BC$.

$$
P(\text{exactly two}) = \left(\frac{1}{6} \times \frac{1}{4} \times \frac{2}{3}\right) + \left(\frac{1}{6} \times \frac{3}{4} \times \frac{1}{3}\right) + \left(\frac{5}{6} \times \frac{1}{4} \times \frac{1}{3}\right)
$$

$$
P(\text{exactly two}) = \frac{2}{72} + \frac{3}{72} + \frac{5}{72} = \frac{10}{72} = \frac{5}{36}
$$

**Step 4 (At least one hits):**
Use the complement ("none of them hit"):

$$
P(\text{at least one}) = 1 - P(\bar{A}) P(\bar{B}) P(\bar{C}) = 1 - \left(\frac{5}{6} \times \frac{3}{4} \times \frac{2}{3}\right) = 1 - \frac{30}{72} = \frac{42}{72} = \frac{7}{12}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Independence of $A$ and $B$** | $P(A \cap B) = P(A) P(B)$ | $P(A \mid B) = P(A)$ if $P(B) > 0$ |
| **Mutual Exclusivity** | $P(A \cap B) = 0$ | $A \cap B = \emptyset$ (same experiment) |
| **Union (Independent Events)** | $P(A \cup B) = P(A) + P(B) - P(A) P(B)$ | $A, B$ independent |
| **At Least One ($n$ Independent)** | $P\left(\bigcup_{i=1}^n A_i\right) = 1 - \prod_{i=1}^n P(\bar{A}_i)$ | $A_1, \dots, A_n$ mutually independent |
| **Complement Independence** | $P(A \cap \bar{B}) = P(A) P(\bar{B})$, $P(\bar{A} \cap \bar{B}) = P(\bar{A}) P(\bar{B})$ | $A, B$ independent |
| **Mutual Independence ($n$ Events)** | All subset products hold | $2^n - n - 1$ total conditions |

---

## Common Mistakes and JEE Traps

1. **Confusing Mutual Exclusivity with Independence:**
   * **Wrong:** "$A$ and $B$ are mutually exclusive, so $P(A \cap B) = P(A) P(B)$."
   * **Right:** Mutually exclusive means $P(A \cap B) = 0$. Independent means $P(A \cap B) = P(A) P(B)$. If $P(A) > 0$ and $P(B) > 0$, they can **never** be both.
2. **Multiplying Probabilities Without Replacement:**
   * **Wrong:** Drawing two cards without replacement and computing $P(\text{Ace and Ace}) = \frac{4}{52} \times \frac{4}{52}$.
   * **Right:** Without replacement, the draws are **dependent**, so $P(\text{Ace and Ace}) = \frac{4}{52} \times \frac{3}{51}$.
3. **Assuming Pairwise Independence Implies Mutual Independence:**
   * **Wrong:** Checking only $P(A \cap B) = P(A)P(B)$, $P(B \cap C) = P(B)P(C)$, and $P(C \cap A) = P(C)P(A)$ and concluding $A, B, C$ are mutually independent.
   * **Right:** You must **also** verify $P(A \cap B \cap C) = P(A) P(B) P(C)$.

---

## Quick Check (Try It Yourself)

**1.** Two events $A$ and $B$ are independent with $P(A) = \frac{2}{5}$ and $P(B) = \frac{1}{4}$. Find $P(A \cup B)$ and $P(\bar{A} \cap B)$.

<details>
<summary>Show Answer & Explanation</summary>

Since $A$ and $B$ are independent:

$$P(A \cap B) = P(A) P(B) = \frac{2}{5} \times \frac{1}{4} = \frac{1}{10}$$

Therefore,

$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = \frac{2}{5} + \frac{1}{4} - \frac{1}{10} = \frac{8 + 5 - 2}{20} = \frac{11}{20}$$

Since $A$ and $B$ are independent, $\bar{A}$ and $B$ are also independent, with $P(\bar{A}) = 1 - \frac{2}{5} = \frac{3}{5}$:

$$P(\bar{A} \cap B) = P(\bar{A}) P(B) = \frac{3}{5} \times \frac{1}{4} = \frac{3}{20}$$

</details>

**2.** A fair die is rolled once. Let $A = \{1, 2, 3, 4\}$ and $B = \{2, 4, 6\}$. Are $A$ and $B$ independent?

<details>
<summary>Show Answer & Explanation</summary>

The sample space is $S = \{1, 2, 3, 4, 5, 6\}$ with $n(S) = 6$.

$$P(A) = \frac{4}{6} = \frac{2}{3}, \quad P(B) = \frac{3}{6} = \frac{1}{2}$$

The intersection is $A \cap B = \{2, 4\}$, so:

$$P(A \cap B) = \frac{2}{6} = \frac{1}{3}$$

Check the product:

$$P(A) P(B) = \frac{2}{3} \times \frac{1}{2} = \frac{1}{3}$$

Since $P(A \cap B) = P(A) P(B)$, **$A$ and $B$ are independent.**

</details>

**3.** The probability that a student solves a problem is $\frac{1}{2}$, and the probability that another student solves it independently is $\frac{1}{3}$. What is the probability that the problem is solved?

<details>
<summary>Show Answer & Explanation</summary>

The problem is solved if at least one of the two students solves it. Using the complement method:

$$P(\text{first fails}) = 1 - \frac{1}{2} = \frac{1}{2}, \quad P(\text{second fails}) = 1 - \frac{1}{3} = \frac{2}{3}$$

Since they work independently:

$$P(\text{problem is solved}) = 1 - \left(\frac{1}{2} \times \frac{2}{3}\right) = 1 - \frac{1}{3} = \frac{2}{3}$$

</details>

