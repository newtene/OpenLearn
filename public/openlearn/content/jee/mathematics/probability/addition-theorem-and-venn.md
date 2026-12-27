# Set Operations and Addition Theorem on Probability

## Introduction

In everyday life and in JEE problems alike, we rarely care about just a single isolated outcome. Instead, we ask questions like: *What is the chance that a student qualifies for at least one of two exams?* or *What percentage of people read newspaper A or B, but not both?*

Because every event is a subset of the sample space $S$, we can translate English phrases like **"or"**, **"and"**, **"but not"**, and **"neither ... nor"** directly into **set operations** ($\cup$, $\cap$, $-$, and complements). Once events are written as sets, **Venn diagrams** let us visualize overlapping outcomes without double-counting, and the **Addition Theorem** turns those visual regions into exact probability formulas.

**Prerequisites:** You should already be familiar with basic set notation (union, intersection, complement), the definition of a sample space $S$, and the classical definition of probability $P(A) = \frac{n(A)}{n(S)}$ for equally likely outcomes.

---

## Set-Theoretic Representation of Events

Let $A$, $B$, and $C$ be events associated with a random experiment whose sample space is $S$. Every logical combination of events corresponds to a standard set operation.

### Complementary Event ("not A")

For every event $A$, the complementary event $A'$ (also written $\overline{A}$ or $A^c$) represents the event **"not $A$"**. It contains all outcomes in the sample space $S$ that are not in $A$:

$$
A' = \{\omega : \omega \in S \text{ and } \omega \notin A\} = S - A
$$

Since $A$ and $A'$ together cover $S$ with no overlap, $P(A) + P(A') = 1$, or $P(A') = 1 - P(A)$.

### The Event "A or B" (Union)

The union $A \cup B$ contains all outcomes that belong to $A$, or to $B$, or to both. In probability, $A \cup B$ represents **"either $A$ or $B$ or both"** (at least one of $A$ and $B$):

![Venn diagram showing the union A or B shaded across both circles](assets/venn-union.webp)
*Figure: Venn diagram of the union $A \cup B$, representing either $A$ or $B$ or both.*

$$
A \cup B = \{\omega : \omega \in A \text{ or } \omega \in B\}
$$

### The Event "A and B" (Intersection)

The intersection $A \cap B$ (sometimes written $AB$) contains only the outcomes common to both $A$ and $B$. It represents the simultaneous occurrence of both events:

![Venn diagram showing the overlapping region A intersect B](assets/venn-intersection.webp)
*Figure: Venn diagram of the intersection $A \cap B$, representing the simultaneous occurrence of $A$ and $B$.*

$$
A \cap B = \{\omega : \omega \in A \text{ and } \omega \in B\}
$$

### The Event "A but not B" (Set Difference)

The set difference $A - B$ (also written $A \setminus B$) consists of all outcomes that are in $A$ and **not** in $B$. Equivalently, an outcome is in $A$ and in the complement of $B$:

$$
A - B = A \setminus B = A \cap B'
$$

From a Venn diagram, $A$ is split into two disjoint parts: $A \cap B$ and $A \cap B'$. Therefore:

$$
P(A \setminus B) = P(A) - P(A \cap B)
$$

### The Event "neither A nor B" and De Morgan's Laws

An outcome belongs to **"neither $A$ nor $B$"** if it lies outside both $A$ and $B$, which means it is in $S$ but not in $A \cup B$:

$$
S - (A \cup B) = (A \cup B)' = \overline{A} \cap \overline{B}
$$

This identity is one of **De Morgan's Laws**, which are essential for converting negated compound events into intersections and unions:

$$
(A \cup B)^c = A^c \cap B^c
$$

$$
(A \cap B)^c = A^c \cup B^c
$$

In addition, **Distributive Laws** allow us to expand combinations of three events:

$$
A \cup (B \cap C) = (A \cup B) \cap (A \cup C)
$$

$$
A \cap (B \cup C) = (A \cap B) \cup (A \cap C)
$$

### Example 1: Set Operations on a Single Die Roll (Easy)

Consider the experiment of rolling a fair die. Let $A$ be the event of getting a prime number, and $B$ be the event of getting an odd number. Write the sets representing: (i) $A$ or $B$, (ii) $A$ and $B$, (iii) $A$ but not $B$, and (iv) "not $A$".

**Idea / Strategy:** List the sample space $S$ and the elements of $A$ and $B$ explicitly, then apply the definitions of union, intersection, difference, and complement.

**Step 1:** Write $S$, $A$, and $B$:

$$
S = \{1, 2, 3, 4, 5, 6\}
$$

$$
A = \{2, 3, 5\}, \quad B = \{1, 3, 5\}
$$

**Step 2:** Compute each required event:

- (i) "$A$ or $B$" $= A \cup B = \{1, 2, 3, 5\}$
- (ii) "$A$ and $B$" $= A \cap B = \{3, 5\}$
- (iii) "$A$ but not $B$" $= A - B = \{2\}$
- (iv) "not $A$" $= A' = \{1, 4, 6\}$

*(Check: $A \cup A' = \{2, 3, 5\} \cup \{1, 4, 6\} = S$, and $A \cap A' = \emptyset$.)*

---

## Venn Diagrams for Two Events

A Venn diagram draws the sample space $S$ as a rectangle and two events $A$ and $B$ as overlapping circles inside $S$. This divides $S$ into **four mutually exclusive and exhaustive regions**:

| Region | Set Notation | Meaning in Words |
| :--- | :--- | :--- |
| Only $A$ | $A \cap \overline{B}$ (or $A - B$) | $A$ occurs, $B$ does not |
| Both $A$ and $B$ | $A \cap B$ | Both $A$ and $B$ occur |
| Only $B$ | $\overline{A} \cap B$ (or $B - A$) | $B$ occurs, $A$ does not |
| Outside both | $\overline{A} \cap \overline{B}$ (or $(A \cup B)'$) | Neither $A$ nor $B$ occurs |

### Example 2: Partitioning Outcomes of Two Dice on a Venn Diagram (Easy)

In the experiment of tossing a pair of dice, let $A$ be the event of getting a doublet and $B$ be the event of getting a total score of $10$ or more. Classify the outcomes into the regions $A \cap \overline{B}$, $A \cap B$, $B \cap \overline{A}$, and $\overline{A} \cap \overline{B}$.

**Idea / Strategy:** List all $6$ outcomes in $A$ and all $6$ outcomes in $B$ out of the $36$ total outcomes in $S$, find their overlap $A \cap B$ first, and then place the remaining elements.

**Step 1:** List $A$ and $B$:

$$
A = \{11, 22, 33, 44, 55, 66\}
$$

$$
B = \{46, 64, 55, 56, 65, 66\}
$$

**Step 2:** Find the common outcomes ($A \cap B$):

$$
A \cap B = \{55, 66\}
$$

**Step 3:** Find the "only $A$" and "only $B$" regions:

$$
A \cap \overline{B} = \{11, 22, 33, 44\}
$$

$$
B \cap \overline{A} = \{46, 64, 56, 65\}
$$

**Step 4:** The remaining $36 - (4 + 2 + 4) = 26$ outcomes of $S$ lie in $\overline{A} \cap \overline{B}$ (neither a doublet nor a sum $\ge 10$).

### Example 3: Comprehensive Set-Probability Calculations with Playing Cards (Medium)

A card is drawn at random from a well-shuffled pack of $52$ cards. Let $A$ be the event of drawing a red card and $B$ be the event of drawing a face card. Find:
(i) $P(A)$, (ii) $P(B)$, (iii) $P(A \cap B)$, (iv) $P(A \cup B)$, (v) $P(A^c)$, (vi) $P(A \setminus B)$, (vii) $P(B \cap A')$, (viii) $P(A' \cup B')$, (ix) $P(A' \cap B')$, (x) $P(A^c \setminus B^c)$.

**Idea / Strategy:** Count the favourable cards in a standard $52$-card deck ($26$ red cards, $12$ face cards: $J, Q, K$ of all $4$ suits, and $6$ red face cards) and use Venn diagram identities / De Morgan's laws.

**Step 1:** Compute basic counts and probabilities ($n(S) = 52$):

- (i) There are $26$ red cards (hearts and diamonds):

$$
P(A) = \frac{26}{52} = \frac{1}{2}
$$

- (ii) There are $12$ face cards ($4$ Kings, $4$ Queens, $4$ Jacks):

$$
P(B) = \frac{12}{52} = \frac{3}{13}
$$

- (iii) There are $6$ red face cards ($J, Q, K$ of hearts and diamonds):

$$
P(A \cap B) = \frac{6}{52} = \frac{3}{26}
$$

**Step 2:** Apply the union, complement, and difference formulas:

- (iv) $P(A \cup B) = P(A) + P(B) - P(A \cap B)$:

$$
P(A \cup B) = \frac{26}{52} + \frac{12}{52} - \frac{6}{52} = \frac{32}{52} = \frac{8}{13}
$$

- (v) $P(A^c) = 1 - P(A)$ (or $26$ black cards out of $52$):

$$
P(A^c) = \frac{26}{52} = \frac{1}{2}
$$

- (vi) $P(A \setminus B) = \frac{n(A - B)}{n(S)} = \frac{26 - 6}{52}$:

$$
P(A \setminus B) = \frac{20}{52} = \frac{5}{13}
$$

- (vii) $P(B \cap A') = P(B \setminus A) = \frac{n(B - A)}{n(S)} = \frac{12 - 6}{52}$:

$$
P(B \cap A') = \frac{6}{52} = \frac{3}{26}
$$

**Step 3:** Use De Morgan's Laws for the remaining parts:

- (viii) By De Morgan's Law, $A' \cup B' = (A \cap B)'$:

$$
P(A' \cup B') = 1 - P(A \cap B) = 1 - \frac{6}{52} = \frac{46}{52} = \frac{23}{26}
$$

- (ix) By De Morgan's Law, $A' \cap B' = (A \cup B)'$:

$$
P(A' \cap B') = 1 - P(A \cup B) = 1 - \frac{32}{52} = \frac{20}{52} = \frac{5}{13}
$$

- (x) Note that $A^c \setminus B^c = A^c \cap (B^c)^c = A^c \cap B = B \setminus A$:

$$
P(A^c \setminus B^c) = P(B \setminus A) = P(B) - P(A \cap B) = \frac{12}{52} - \frac{6}{52} = \frac{6}{52} = \frac{3}{26}
$$

---

## Addition Theorem for Two Events

If $A$ and $B$ are two events associated with a random experiment, then $P(A \cup B)$ (also written $P(A + B)$) is the probability of occurrence of **at least one** of the events $A$ and $B$ (i.e., $A$ or $B$ or both).

### Theorem and Proof

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

**Step-by-step Proof (from the Venn Diagram):**
1. The region $A \cup B$ can be partitioned into two disjoint parts: $A$ and $(\overline{A} \cap B)$. Therefore:

$$
P(A \cup B) = P(A) + P(\overline{A} \cap B)
$$

2. Similarly, the set $B$ is partitioned into two disjoint parts: $(A \cap B)$ and $(\overline{A} \cap B)$. Thus:

$$
P(B) = P(A \cap B) + P(\overline{A} \cap B) \implies P(\overline{A} \cap B) = P(B) - P(A \cap B)
$$

3. Substituting $P(\overline{A} \cap B)$ into the first equation gives:

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

*(Intuition: Adding $P(A)$ and $P(B)$ counts the overlapping region $A \cap B$ twice, so we subtract $P(A \cap B)$ once to get the exact probability.)*

### Equivalent Forms of $P(A \cup B)$

Depending on what is given in a problem, any of these four equivalent forms can be used:

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

$$
P(A \cup B) = P(A) + P(\overline{A} \cap B)
$$

$$
P(A \cup B) = P(B) + P(A \cap \overline{B})
$$

$$
P(A \cup B) = 1 - P(\overline{A} \cap \overline{B})
$$

### Probability of Exactly One Event Occurring

The event **"exactly one of $A$ or $B$ occurs"** (meaning "$A$ or $B$ but not both") consists of the two disjoint regions $A \cap \overline{B}$ and $\overline{A} \cap B$:

![Venn diagram showing A or B but not both shaded](assets/venn-exactly-one.webp)
*Figure: Venn diagram of $(A \cap \overline{B}) \cup (\overline{A} \cap B)$, representing the occurrence of exactly one of $A$ or $B$.*

$$
P(\text{exactly one of } A, B) = P(A \cap \overline{B}) + P(\overline{A} \cap B)
$$

Using the Venn diagram, this is simply the union minus the intersection:

$$
P(\text{exactly one of } A, B) = P(A \cup B) - P(A \cap B) = P(A) + P(B) - 2P(A \cap B)
$$

### Example 4: Mutually Exclusive vs. Independent Events (Easy)

Let $P(A) = \frac{1}{2}$ and $P(B) = \frac{1}{3}$. Find $P(A \cup B)$ if:
(i) $A$ and $B$ are mutually exclusive,
(ii) $A$ and $B$ are independent.

**Idea / Strategy:** Use $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, substituting $P(A \cap B) = 0$ for mutually exclusive events and $P(A \cap B) = P(A)P(B)$ for independent events.

**Step 1:** When $A$ and $B$ are mutually exclusive, $P(A \cap B) = 0$:

$$
P(A \cup B) = \frac{1}{2} + \frac{1}{3} - 0 = \frac{5}{6}
$$

**Step 2:** When $A$ and $B$ are independent, $P(A \cap B) = P(A)P(B) = \frac{1}{2} \times \frac{1}{3} = \frac{1}{6}$:

$$
P(A \cup B) = \frac{1}{2} + \frac{1}{3} - \frac{1}{6} = \frac{5}{6} - \frac{1}{6} = \frac{4}{6} = \frac{2}{3}
$$

### Example 5: Qualification Complement Problem   Anil and Ashima (Medium)

Two students Anil and Ashima appeared in an examination. The probability that Anil will qualify the examination is $0.05$ and that Ashima will qualify the examination is $0.10$. The probability that both will qualify the examination is $0.02$. Find the probability that:
1. Both Anil and Ashima will not qualify the examination.
2. At least one of them will not qualify the examination.

**Idea / Strategy:** Define $E$ and $F$ as the events that Anil and Ashima qualify, respectively. Translate "both will not qualify" into $E' \cap F'$ and "at least one will not qualify" into $E' \cup F'$, then apply De Morgan's Laws and the Addition Theorem.

**Step 1:** Write the given probabilities:

$$
P(E) = 0.05, \quad P(F) = 0.10, \quad P(E \cap F) = 0.02
$$

**Step 2:** Find the probability that both will not qualify ($E' \cap F'$):

By De Morgan's Law, $E' \cap F' = (E \cup F)'$. First compute $P(E \cup F)$:

$$
P(E \cup F) = P(E) + P(F) - P(E \cap F) = 0.05 + 0.10 - 0.02 = 0.13
$$

Therefore:

$$
P(E' \cap F') = 1 - P(E \cup F) = 1 - 0.13 = 0.87
$$

**Step 3:** Find the probability that at least one of them will not qualify ($E' \cup F'$):

By De Morgan's Law, $E' \cup F' = (E \cap F)'$:

$$
P(\text{at least one will not qualify}) = 1 - P(E \cap F) = 1 - 0.02 = 0.98
$$

### Example 6: College Admission   Exactly One Selected (Medium)

$A$ and $B$ are two candidates seeking admission in a college. The probability that $A$ is selected is $0.7$ and the probability that exactly one of them is selected is $0.6$. Find the probability that $B$ is selected (assuming their selections are independent).

**Idea / Strategy:** Express "exactly one of $A, B$ is selected" as $P(A \cap B') + P(A' \cap B) = 0.6$, use independence to factor each term, and solve the linear equation for $p = P(B)$.

**Step 1:** Let $p = P(B)$. Since $P(A) = 0.7$, we have $P(A') = 1 - 0.7 = 0.3$ and $P(B') = 1 - p$.

**Step 2:** Set up the equation for exactly one candidate being selected:

$$
P(A \cap B') + P(A' \cap B) = 0.6
$$

$$
P(A)P(B') + P(A')P(B) = 0.6
$$

**Step 3:** Substitute the values and solve for $p$:

$$
(0.7)(1 - p) + (0.3)p = 0.6
$$

$$
0.7 - 0.7p + 0.3p = 0.6
$$

$$
0.7 - 0.4p = 0.6 \implies 0.4p = 0.1 \implies p = \frac{0.1}{0.4} = 0.25
$$

Thus, the probability that $B$ gets selected is $0.25$.

### Example 7: Proving a Complement Identity (JEE Level)

The probability of occurrence of at least one of two events $A$ and $B$ is $p$. If the probability that exactly one of $A, B$ occurs is $q$, prove that $P(A') + P(B') = 2 - 2p + q$.

**Idea / Strategy:** Express $P(A \cap B)$ in terms of $p$ and $q$ using $P(\text{exactly one}) = P(A \cup B) - P(A \cap B)$, then apply De Morgan's Law and the Addition Theorem to $A'$ and $B'$.

**Step 1:** From the given conditions:

$$
P(A \cup B) = p, \quad P(A \cup B) - P(A \cap B) = q
$$

Substituting $P(A \cup B) = p$ gives:

$$
p - P(A \cap B) = q \implies P(A \cap B) = p - q
$$

**Step 2:** Use De Morgan's Law $P(A' \cup B') = 1 - P(A \cap B)$:

$$
P(A' \cup B') = 1 - (p - q) = 1 - p + q
$$

**Step 3:** Apply the Addition Theorem to $A'$ and $B'$:

$$
P(A') + P(B') - P(A' \cap B') = 1 - p + q
$$

$$
P(A') + P(B') = (1 - p + q) + P(A' \cap B')
$$

**Step 4:** Replace $P(A' \cap B')$ with $1 - P(A \cup B) = 1 - p$:

$$
P(A') + P(B') = (1 - p + q) + (1 - p) = 2 - 2p + q
$$

Hence proved.

---

## Special Cases and Probability Inequalities

From the Addition Theorem $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, several key results follow immediately:

1. **Mutually Exclusive Events:** If $A$ and $B$ are mutually exclusive ($A \cap B = \emptyset$, so $P(A \cap B) = 0$), then:

$$
P(A \cup B) = P(A) + P(B)
$$

2. **Exhaustive Events:** If $A$ and $B$ are exhaustive ($A \cup B = S$), then:

$$
P(A \cup B) = 1
$$

3. **Complement of Union:** For any two events $A$ and $B$:

$$
P(A \cup B) = 1 - P(\overline{A} \cap \overline{B})
$$

4. **$n$ Mutually Exclusive and Exhaustive Events:** If $E_1, E_2, \dots, E_n$ are mutually exclusive and exhaustive, then $E_1 \cup E_2 \cup \dots \cup E_n = S$ and all pairwise intersections are empty, so:

$$
P(E_1 \cup E_2 \cup \dots \cup E_n) = 1 \implies P(E_1) + P(E_2) + \dots + P(E_n) = 1
$$

5. **Probability Inequalities:** Since $A \cap B \subseteq A \subseteq A \cup B$ and $P(A \cap B) \ge 0$:

$$
P(A \cap B) \le P(A) \le P(A \cup B) \le P(A) + P(B)
$$

*(Similarly, $P(A \cap B) \le P(B) \le P(A \cup B) \le P(A) + P(B)$.)*

### Example 8: Verifying Mutually Exclusive and Exhaustive Events (Easy)

A coin is tossed three times. Consider the events:
$A$: "no head appears",
$B$: "exactly one head appears",
$C$: "at least two heads appear".
Do $A$, $B$, and $C$ form a set of mutually exclusive and exhaustive events? Verify that their probabilities sum to $1$.

**Idea / Strategy:** Write the $8$-outcome sample space $S$, list $A$, $B$, and $C$, and check both conditions: pairwise intersections must be $\emptyset$ (mutually exclusive) and their union must equal $S$ (exhaustive).

**Step 1:** Write the sample space and the three events:

$$
S = \{HHH, HHT, HTH, THH, HTT, THT, TTH, TTT\}
$$

$$
A = \{TTT\}
$$

$$
B = \{HTT, THT, TTH\}
$$

$$
C = \{HHT, HTH, THH, HHH\}
$$

**Step 2:** Check if they are exhaustive:

$$
A \cup B \cup C = \{TTT, HTT, THT, TTH, HHT, HTH, THH, HHH\} = S
$$

So $A, B, C$ are exhaustive.

**Step 3:** Check if they are mutually exclusive:

$$
A \cap B = \emptyset, \quad A \cap C = \emptyset, \quad B \cap C = \emptyset
$$

Since they are pairwise disjoint, they are mutually exclusive.

**Step 4:** Verify the probability sum:

$$
P(A) + P(B) + P(C) = \frac{1}{8} + \frac{3}{8} + \frac{4}{8} = \frac{8}{8} = 1
$$

---

## Venn Diagram and Addition Theorem for Three Events

When three events $A$, $B$, and $C$ are drawn inside $S$, the Venn diagram divides the sample space into **8 disjoint regions**:
- **Exactly one event:** $A \cap \overline{B} \cap \overline{C}$, $B \cap \overline{A} \cap \overline{C}$, $C \cap \overline{A} \cap \overline{B}$
- **Exactly two events:** $A \cap B \cap \overline{C}$, $B \cap C \cap \overline{A}$, $A \cap C \cap \overline{B}$
- **All three events:** $A \cap B \cap C$
- **None of the three events:** $\overline{A} \cap \overline{B} \cap \overline{C}$

![Three-set Venn diagram with overlapping circles A, B, and C](assets/venn-three-sets.webp)
*Figure: Three-event Venn diagram showing all eight disjoint regions formed by events $A$, $B$, and $C$.*

### Addition Theorem for Three Events

For any three events $A$, $B$, and $C$, the probability of occurrence of **at least one** of them is:

$$
P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(C \cap A) + P(A \cap B \cap C)
$$

Compactly:

$$
P(A \cup B \cup C) = \sum P(A) - \sum P(A \cap B) + P(A \cap B \cap C)
$$

**Step-by-step Proof:**
1. Let $D = B \cup C$. Applying the two-event Addition Theorem to $A$ and $D$:

$$
P(A \cup B \cup C) = P(A \cup D) = P(A) + P(D) - P(A \cap D)
$$

2. Expand $P(D) = P(B \cup C) = P(B) + P(C) - P(B \cap C)$, and use the Distributive Law $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$:

$$
P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(B \cap C) - P\big((A \cap B) \cup (A \cap C)\big)
$$

3. Apply the two-event Addition Theorem to $(A \cap B)$ and $(A \cap C)$, noting that $(A \cap B) \cap (A \cap C) = A \cap B \cap C$:

$$
P\big((A \cap B) \cup (A \cap C)\big) = P(A \cap B) + P(A \cap C) - P(A \cap B \cap C)
$$

4. Substitute this back to obtain:

$$
P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(C \cap A) + P(A \cap B \cap C)
$$

### Probability of Exactly One of Three Events

Using the Venn diagram regions, each pairwise overlap $A \cap B$ removes a region from both $A$ and $B$ (so we subtract $2P(A \cap B)$), which removes the triple overlap $A \cap B \cap C$ three times after it was added three times so we add $3P(A \cap B \cap C)$ back:

$$
P(\text{exactly one of } A, B, C) = P(A) + P(B) + P(C) - 2\big[P(A \cap B) + P(B \cap C) + P(C \cap A)\big] + 3P(A \cap B \cap C)
$$

### Example 9: Newspaper Readership Problem (Medium)

$A$, $B$, and $C$ are three newspapers from a city. $25\%$ of the population reads $A$, $20\%$ reads $B$, $15\%$ reads $C$, $16\%$ reads both $A$ and $B$, $10\%$ reads both $B$ and $C$, $8\%$ reads both $A$ and $C$, and $4\%$ reads all three. Find the percentage of the population who read at least one of $A$, $B$, and $C$.

**Idea / Strategy:** Convert all percentages to probabilities, then substitute directly into the three-event Addition Theorem for $P(A \cup B \cup C)$.

**Step 1:** List the given probabilities:

$$P(A) = \frac{25}{100}, \quad P(B) = \frac{20}{100}, \quad P(C) = \frac{15}{100}$$

$$P(A \cap B) = \frac{16}{100}, \quad P(B \cap C) = \frac{10}{100}, \quad P(C \cap A) = \frac{8}{100}, \quad P(A \cap B \cap C) = \frac{4}{100}$$

**Step 2:** Apply the Addition Theorem for three events:

$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(C \cap A) + P(A \cap B \cap C)$$

$$P(A \cup B \cup C) = \frac{1}{100}(25 + 20 + 15 - 16 - 10 - 8 + 4) = \frac{30}{100}$$

Thus, **$30\%$** of the population reads at least one of the newspapers.

### Example 10: Three Clubs Venn Diagram Problem (JEE Level)

There are $3$ clubs $A$, $B$, $C$ in a town with $40$, $50$, and $60$ members respectively. $10$ people are members of all $3$ clubs, and $70$ are members of only one club. A member is randomly selected; find the probability that he is a member of **exactly $2$ clubs**.

**Idea / Strategy:** Label the $7$ non-empty regions of the 3-set Venn diagram with variables ($x, y, z$ for "only one club" and $a, b, c$ for "exactly two clubs"), write equations from the club totals, and solve for $a + b + c$ and the total number of members.

**Step 1:** Define the regions of the Venn diagram:
- Let $x, y, z$ be the number of members in only $A$, only $B$, and only $C$ respectively.
- Let $a, b, c$ be the number of members in $(A \cap B \cap \overline{C})$, $(A \cap C \cap \overline{B})$, and $(B \cap C \cap \overline{A})$ respectively.
- The center region $A \cap B \cap C$ has $10$ members.

**Step 2:** Write the equations from the given data:

$$x + y + z = 70 \quad \text{...(1)}$$

For club $A$ (total $40$, minus $10$ in all three):

$$x + a + b = 30 \quad \text{...(2)}$$

For club $B$ (total $50$, minus $10$ in all three):

$$y + a + c = 40 \quad \text{...(3)}$$

For club $C$ (total $60$, minus $10$ in all three):

$$z + b + c = 50 \quad \text{...(4)}$$

**Step 3:** Add equations (2), (3), and (4):

$$(x + y + z) + 2(a + b + c) = 30 + 40 + 50 = 120$$

Substitute $x + y + z = 70$ from (1):

$$70 + 2(a + b + c) = 120 \implies 2(a + b + c) = 50 \implies a + b + c = 25$$

**Step 4:** Find the total number of distinct members and the required probability:

$$\text{Total members} = (x + y + z) + (a + b + c) + 10 = 70 + 25 + 10 = 105$$

$$P(\text{member of exactly 2 clubs}) = \frac{a + b + c}{\text{Total members}} = \frac{25}{105} = \frac{5}{21}$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Event "$A$ but not $B$" | $A - B = A \cap B'$, $P(A - B) = P(A) - P(A \cap B)$ | Any two events $A, B$ |
| Event "neither $A$ nor $B$" | $S - (A \cup B) = \overline{A} \cap \overline{B} = (A \cup B)'$ | Any two events $A, B$ |
| De Morgan's Laws | $(A \cup B)' = A' \cap B'$ and $(A \cap B)' = A' \cup B'$ | Any events $A, B$ in $S$ |
| Addition Theorem (2 events) | $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ | Any two events $A, B$ |
| Equivalent Union Forms | $P(A \cup B) = P(A) + P(\overline{A} \cap B) = 1 - P(\overline{A} \cap \overline{B})$ | Any two events $A, B$ |
| Exactly One of Two Events | $P(A \cap \overline{B}) + P(\overline{A} \cap B) = P(A \cup B) - P(A \cap B)$ | Any two events $A, B$ |
| Mutually Exclusive Events | $P(A \cup B) = P(A) + P(B)$ | $P(A \cap B) = 0$ |
| $n$ M.E. & Exhaustive Events | $P(E_1) + P(E_2) + \dots + P(E_n) = 1$ | $E_i \cap E_j = \emptyset$ ($i \ne j$), $\bigcup E_i = S$ |
| Probability Inequalities | $P(A \cap B) \le P(A) \le P(A \cup B) \le P(A) + P(B)$ | Any two events $A, B$ |
| Addition Theorem (3 events) | $P(A \cup B \cup C) = \sum P(A) - \sum P(A \cap B) + P(A \cap B \cap C)$ | Any three events $A, B, C$ |
| Exactly One of Three Events | $\sum P(A) - 2\sum P(A \cap B) + 3P(A \cap B \cap C)$ | Any three events $A, B, C$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to subtract $P(A \cap B)$:**
   - **Wrong:** Writing $P(A \cup B) = P(A) + P(B)$ for any two events.
   - **Right:** $P(A \cup B) = P(A) + P(B)$ holds **only** when $A$ and $B$ are mutually exclusive ($P(A \cap B) = 0$). Always check for overlap first!

2. **Confusing "At Least One" with "Exactly One":**
   - **Wrong:** Using $P(A \cup B)$ when the question asks for "only one of $A$ or $B$".
   - **Right:** "At least one" is $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, whereas "exactly one" is $P(A \cup B) - P(A \cap B) = P(A) + P(B) - 2P(A \cap B)$.

3. **Misapplying De Morgan's Law on "At Least One Not Occurring":**
   - **Wrong:** Translating "at least one of $A, B$ will not occur" as $(A \cup B)' = A' \cap B'$.
   - **Right:** "At least one does not occur" means $A'$ or $B'$ occurs, which is $A' \cup B' = (A \cap B)'$, so its probability is $1 - P(A \cap B)$. By contrast, "neither occurs" is $A' \cap B' = (A \cup B)'$.

4. **Sign Error in the 3-Event Formula:**
   - **Wrong:** Subtracting $P(A \cap B \cap C)$ at the end of $P(A \cup B \cup C)$.
   - **Right:** Add $+P(A \cap B \cap C)$ at the end of $P(A \cup B \cup C)$ because subtracting the three pairwise intersections removes the center triple-intersection one extra time.

---

## Quick Check (Try It Yourself)

1. If $P(A) = 0.4$, $P(B) = 0.5$, and $P(A \cap B) = 0.2$, find $P(A \cup B)$ and $P(\overline{A} \cap \overline{B})$.

<details>
<summary>Show Answer & Explanation</summary>

Using the Addition Theorem for two events:

$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.4 + 0.5 - 0.2 = 0.7$$

By De Morgan's Law, $\overline{A} \cap \overline{B} = (A \cup B)'$, so:

$$P(\overline{A} \cap \overline{B}) = 1 - P(A \cup B) = 1 - 0.7 = 0.3$$

</details>

2. Using the data from Question 1 ($P(A) = 0.4$, $P(B) = 0.5$, $P(A \cap B) = 0.2$), find the probability that **exactly one** of $A$ or $B$ occurs.

<details>
<summary>Show Answer & Explanation</summary>

The probability of exactly one of $A$ or $B$ occurring is:

$$P(\text{exactly one}) = P(A \cup B) - P(A \cap B) = 0.7 - 0.2 = 0.5$$

*(Equivalently, $P(A) + P(B) - 2P(A \cap B) = 0.4 + 0.5 - 2(0.2) = 0.5$.)*

</details>

3. In a survey, $30\%$ of people like tea ($A$), $25\%$ like coffee ($B$), $20\%$ like milk ($C$), $10\%$ like both $A$ and $B$, $8\%$ like both $B$ and $C$, $5\%$ like both $A$ and $C$, and $2\%$ like all three. What percentage likes at least one of the three drinks?

<details>
<summary>Show Answer & Explanation</summary>

Apply the Addition Theorem for three events:

$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(C \cap A) + P(A \cap B \cap C)$$

$$P(A \cup B \cup C) = \frac{1}{100}(30 + 25 + 20 - 10 - 8 - 5 + 2) = \frac{54}{100}$$

So **$54\%$** of the people like at least one of the three drinks.

</details>

