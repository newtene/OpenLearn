# Random Experiment, Sample Space and Events

## Introduction

Probability begins with a simple, everyday observation: some actions have outcomes we cannot predict with certainty before we perform them. In classical probability first systematized through careful observation of coin tosses, dice throws, card draws, and drawing balls from an urn we build a mathematical framework to list every possible outcome and measure the chance of specific situations occurring.

Think of a **random experiment** as setting up a fair game, the **sample space** as the complete menu of every possible result that could happen, and an **event** as the specific subset of results you are rooting for.

**Prerequisites:** Basic set theory (sets, subsets, union $\cup$, intersection $\cap$, complement, and the empty set $\phi$).

---

## Random Experiment and Trial

### Intuition and Definition

In everyday life, if you drop a stone, you know it will fall. That is deterministic. By contrast, a **random experiment** is an action or operation that results in two or more well-defined outcomes, where you cannot predict which one will occur on a given attempt.

An experiment is called a **random experiment** if it satisfies the following **two conditions**:
1. It has **more than one** possible outcome.
2. It is **not possible to predict** the outcome in advance.

**Standard Examples:**
- Tossing a coin.
- Throwing a die.
- Drawing a card from a well-shuffled deck of $52$ playing cards.

**Trial:** Each performance of a random experiment is called a **trial**. For instance, if you toss a coin $3$ times, each individual toss is one trial.

### Example 1: Identifying a Random Experiment (Easy)

**Problem:** Determine whether each of the following is a random experiment, checking both conditions: (a) tossing a fair coin, and (b) drawing a card from a well-shuffled deck of $52$ playing cards.

**Idea / Strategy:** Check whether the action has more than one well-defined outcome and whether the specific outcome cannot be predicted in advance.

**Solution:**
1. **Tossing a fair coin:**
   - Condition 1 (more than one outcome): Possible outcomes are Head ($H$) and Tail ($T$), which is $2 > 1$ outcomes.
   - Condition 2 (unpredictable in advance): Before the coin lands, we cannot predict with certainty whether $H$ or $T$ will appear.
   - **Conclusion:** Yes, tossing a coin is a random experiment.

2. **Drawing a card from a well-shuffled deck of $52$ playing cards:**
   - Condition 1 (more than one outcome): Any of the $52$ distinct cards can be drawn.
   - Condition 2 (unpredictable in advance): Because the deck is well-shuffled, the specific card cannot be predicted beforehand.
   - **Conclusion:** Yes, it is a random experiment.

---

## Sample Space, Sample Point, and Finite vs. Infinite Sample Spaces

![Tree diagram showing all 8 outcomes of three fair coin flips](assets/three-coin-tree.webp)
*Figure: Tree diagram illustrating how sequential coin flips branch to form the 8 sample points of a sample space.*

### Intuition and Definition

Once we have a random experiment, we need a complete list of every possible result so nothing is left out.

- **Sample Space ($S$):** A set $S$ that consists of all possible outcomes of a random experiment.
- **Sample Point:** Each individual outcome (element) in $S$.

Often, more than one sample space can describe the outcomes of an experiment, **but there is usually only one that provides the most information**. For example, in throwing a die, all three of these are valid sample spaces:
1. $\{\text{even number}, \text{odd number}\}$
2. $\{\text{a number less than } 3, \text{a number equal to } 3, \text{a number greater than } 3\}$
3. $\{1, 2, 3, 4, 5, 6\}$

Here, the **third sample space** $\{1, 2, 3, 4, 5, 6\}$ is the one that provides the **most information** because every individual face of the die is recorded.

**Finite vs. Infinite Sample Space:**
- **Finite Sample Space:** If a sample space has a finite number of sample points.
  - *Example:* In a toss of a coin, either a head ($H$) or tail ($T$) comes up, so $S = \{H, T\}$, which has $2$ elements (finite).
- **Infinite Sample Space:** If a sample space has an infinite number of sample points.
  - *Example:* Selecting a number from the set of natural numbers gives $S = \{1, 2, 3, 4, \dots\}$, which is infinite.

### Example 2: Tossing Two Distinguishable Coins (Easy)

**Problem:** Two coins (a one-rupee coin and a two-rupee coin) are tossed once. Find the sample space.

**Idea / Strategy:** Because the coins are distinguishable (one-rupee vs. two-rupee), we can identify the "first coin" and the "second coin". Order matters: $(H, T)$ is different from $(T, H)$.

**Solution:**
Each coin can turn up either Head ($H$) or Tail ($T$). Listing every ordered pair $(\text{first coin}, \text{second coin})$:
- Heads on both coins: $(H, H) = HH$
- Head on first coin and Tail on the other: $(H, T) = HT$
- Tail on first coin and Head on the other: $(T, H) = TH$
- Tail on both coins: $(T, T) = TT$

Thus, the finite sample space is:

$$
S = \{HH, HT, TH, TT\}
$$

Here, $n(S) = 4$.

### Example 3: Genders of Three Children in a Family (Easy)

**Problem:** Suppose that each child born is equally likely to be a boy ($B$) or a girl ($G$). Consider a family with exactly three children. List the eight elements in the sample space whose outcomes are all possible genders of the three children.

**Idea / Strategy:** Each of the $3$ birth positions has $2$ possibilities ($B$ or $G$). By listing all ordered triples from oldest to youngest, we get $2 \times 2 \times 2 = 8$ sample points.

**Solution:**
Listing all ordered triples $(c_1, c_2, c_3)$:

$$
S = \{BBB, BBG, BGB, BGG, GBB, GBG, GGB, GGG\}
$$

This is a finite sample space with $n(S) = 8$.

### Example 4: Two Coin Tosses Followed by a Die (Medium)

**Problem:** When a coin is tossed twice, if head appears in the second throw, then a die is thrown. Write down the sample space of the experiment.

**Idea / Strategy:** First list all $4$ outcomes of tossing a coin twice: $\{TT, HT, TH, HH\}$. Check the condition on the **second** throw: only $TH$ and $HH$ end in $H$, so only those two branches continue by throwing a die ($1$ to $6$).

**Solution:**
1. The first two coin tosses give $\{TT, HT, TH, HH\}$.
2. Outcomes $TT$ and $HT$ have a Tail on the second throw, so the experiment stops there.
3. Outcomes $TH$ and $HH$ have a Head on the second throw, so a die is thrown, pairing each with $1, 2, 3, 4, 5, 6$.

Therefore, the complete sample space is:

$$
S = \{TT, HT, TH1, TH2, TH3, TH4, TH5, TH6, HH1, HH2, HH3, HH4, HH5, HH6\}
$$

This is a finite sample space with $2 + 6 + 6 = 14$ sample points.

### Example 5: Coin Toss Branching to Balls or a Die (Medium)

**Problem:** A coin is tossed. If it shows head, we draw a ball from a bag consisting of $3$ blue and $4$ white balls; if it shows tail, we throw a die. Describe the sample space of this experiment.

**Idea / Strategy:** Treat balls of the same color as distinguishable by labeling them $B_1, B_2, B_3$ (blue) and $W_1, W_2, W_3, W_4$ (white). Split the experiment into two mutually exclusive branches based on the coin outcome ($H$ or $T$).

```mermaid
flowchart TD
    Start["Toss a Coin"] --> H["Head (H)"]
    Start --> T["Tail (T)"]
    H --> B["Blue Balls: HB1, HB2, HB3"]
    H --> W["White Balls: HW1, HW2, HW3, HW4"]
    T --> D["Throw a Die: T1, T2, T3, T4, T5, T6"]
```

**Solution:**
- If Head ($H$) appears, we draw one of the $3 + 4 = 7$ balls, giving outcomes $HB_1, HB_2, HB_3, HW_1, HW_2, HW_3, HW_4$.
- If Tail ($T$) appears, we throw a die, giving outcomes $T1, T2, T3, T4, T5, T6$.

Combining both branches, the sample space is:

$$
S = \{HB_1, HB_2, HB_3, HW_1, HW_2, HW_3, HW_4, T1, T2, T3, T4, T5, T6\}
$$

Here, $n(S) = 7 + 6 = 13$.

### Example 6: Repeated Coin Tosses Until a Head Appears (JEE Level)

**Problem:** Consider the experiment in which a coin is tossed repeatedly until a head comes up. Describe the sample space.

**Idea / Strategy:** There is no upper limit on how many tails can appear before the first head! Head may appear on the $1\text{st}$ toss, $2\text{nd}$ toss, $3\text{rd}$ toss, and so on without end.

**Solution:**
- Head on $1\text{st}$ toss: $H$
- Tail on $1\text{st}$, Head on $2\text{nd}$: $TH$
- Tails on $1\text{st}$ and $2\text{nd}$, Head on $3\text{rd}$: $TTH$
- Continuing indefinitely:

$$
S = \{H, TH, TTH, TTTH, TTTTH, \dots\}
$$

This is a classic example of a countably **infinite sample space**.

---

## Event, Impossible Event, and Sure Event

### Intuition and Definition

An **event** is an occurrence or situation associated with a random experiment. For example:
1. In a toss of a coin, it shows head.
2. Scoring a six on the throw of a die.
3. Winning the first prize in a raffle.
4. Being dealt a hand of four cards which are all clubs.

Mathematically, an **event ($A$) is a subset of the sample space ($S$)**, written $A \subseteq S$. If the outcome of an experiment is an element of $A$, we say that **event $A$ has occurred**.

The probability of occurrence of an event $A$ is denoted by $P(A)$.

**Special Events:**
- **Impossible Event ($\phi$):** The empty subset $\phi \subset S$ contains no sample points and can never occur.
- **Sure Event ($S$):** The entire sample space $S \subseteq S$ contains all possible outcomes and is guaranteed to occur on every trial.

### Example 7: Writing Events as Subsets of $S$ (Easy)

**Problem:** Write the sample space $S$ and the specified events for each experiment:
1. Throwing a coin: $E_1$ = Head occurs, $E_2$ = Tail occurs.
2. Throwing $2$ coins: $E_1$ = At least one head, $E_2$ = Exactly one tail.
3. Throwing a die: $E_1$ = Getting an even number.

**Idea / Strategy:** Write out the full sample space $S$ first, then select every sample point in $S$ that satisfies the verbal description of each event.

**Solution:**
1. **Throwing a coin:**
   - $S = \{H, T\}$
   - $E_1 = \{H\}$
   - $E_2 = \{T\}$

2. **Throwing $2$ coins:**
   - $S = \{HH, HT, TH, TT\}$
   - $E_1$ (at least one head, i.e., $1$ or $2$ heads) $= \{HT, HH, TH\}$
   - $E_2$ (exactly one tail) $= \{HT, TH\}$

3. **Throwing a die:**
   - $S = \{1, 2, 3, 4, 5, 6\}$
   - $E_1$ (even number) $= \{2, 4, 6\}$

---

## Recognition of Playing Cards

![The four playing card suits: clubs, diamonds, hearts, and spades](assets/card-suits.webp)
*Figure: The four suits of a standard 52-card deck: red Diamonds and Hearts, and black Spades and Clubs.*

### Structure of a Standard 52-Card Deck

Many JEE probability problems use a standard pack of playing cards. A standard pack consists of **$52$ cards** divided into **$4$ suits** of **$13$ cards each**:

| Color | Suit | Number of Cards | Ranks in Each Suit |
| :--- | :--- | :---: | :--- |
| **Red Cards** ($26$) | **Diamonds** ($\diamondsuit$) | $13$ | $A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K$ |
| **Red Cards** ($26$) | **Hearts** ($\heartsuit$) | $13$ | $A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K$ |
| **Black Cards** ($26$) | **Spades** ($\spadesuit$) | $13$ | $A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K$ |
| **Black Cards** ($26$) | **Clubs** ($\clubsuit$) | $13$ | $A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K$ |

**Key Categories to Remember:**
- **Aces ($A$):** $4$ cards total ($1$ in each suit). Note that **Ace is NOT a face card**.
- **Face Cards (or Court Cards):** The **$12$ cards** consisting of King ($K$), Queen ($Q$), and Jack ($J$) each having a figure of a person designed on it. There are $4$ Kings, $4$ Queens, and $4$ Jacks ($4 + 4 + 4 = 12$).

### Example 8: Black Face Card from a 52-Card Deck (Easy)

**Problem:** An ordinary deck of cards contains $52$ cards divided into four suits. The red suits are diamonds and hearts, and black suits are clubs and spades. The cards $J$, $Q$, and $K$ are called face cards. Suppose we pick one card from the deck at random.
1. What is the sample space of the experiment?
2. What is the event that the chosen card is a black face card?

**Idea / Strategy:** Identify the total number of outcomes in $S$, then filter by two simultaneous conditions: **black suit** (spades or clubs) AND **face card** ($J, Q, K$).

**Solution:**
1. The outcomes in the sample space $S$ are all $52$ cards in the deck, so $n(S) = 52$.
2. Let $E$ be the event that a black face card is chosen. The black suits are spades ($\spadesuit$) and clubs ($\clubsuit$), and each has $3$ face cards ($J, Q, K$). Symbolically:

$$
E = \{J\clubsuit, Q\clubsuit, K\clubsuit, J\spadesuit, Q\spadesuit, K\spadesuit\}
$$

Thus, $E$ contains $6$ sample points.

---

## Types of Events

### 1. Simple (Elementary) Event and Compound Event

- **Simple (or Elementary) Event:** An event consisting of a **single** sample point of $S$.
  - *Example:* In tossing one coin, $\{H\}$ and $\{T\}$ are simple events.
- **Compound Event:** An event that has **more than one** sample point.
  - If $A$ and $B$ are two given events, then $A \cap B$ (also denoted $AB$ or $A \ \& \ B$) represents the simultaneous occurrence of both $A$ and $B$.

### 2. Mutually Exclusive Events

Two events are said to be **mutually exclusive** (or disjoint or incompatible) if the occurrence of one precludes (rules out) the simultaneous occurrence of the other.

![Venn diagram of two non-overlapping sets A and B inside sample space S](assets/mutually-exclusive-venn.webp)
*Figure: Mutually exclusive events A and B have no sample points in common ($A \cap B = \phi$).*

In set notation, $A$ and $B$ cannot happen together, so:

$$
A \cap B = \phi \implies P(A \cap B) = 0
$$

### 3. Equally Likely Events

Events are said to be **equally likely** when each event is as likely to occur as any other event. Note that the phrase **"at random"** or **"randomly"** in a problem means that all possibilities are equally likely.

### 4. Exhaustive Events

Events $A, B, C, \dots, N$ are said to be **exhaustive events** if no event outside this set can result as an outcome of the experiment. That is, their union covers the entire sample space:

$$
A \cup B \cup C \cup \dots \cup N = S \implies P(A \cup B \cup C \cup \dots \cup N) = 1
$$

For two events $A$ and $B$ defined on $S$, $A$ and $B$ are exhaustive if $A \cup B = S \implies P(A \cup B) = 1$.

### 5. Complement of an Event

The set of all outcomes that are in $S$ **but not in $A$** is called the **complement** of event $A$, denoted by $\bar{A}$, $A^c$, $A'$, or "not $A$". By definition:

![Venn diagram showing event A and its complement outside A within sample space](assets/complement-venn.webp)
*Figure: The complement of event A consists of all sample points in the sample space that are not in A.*

$$
A \cup \bar{A} = S \quad \text{and} \quad A \cap \bar{A} = \phi
$$

### Comparative Study of Equally Likely, Mutually Exclusive, and Exhaustive Events

| S.No. | Experiment | Events | Equally Likely? | Mutually Exclusive? | Exhaustive? |
| :---: | :--- | :--- | :---: | :---: | :---: |
| 1. | Throwing of a die | $A$: odd face $\{1, 3, 5\}$; $B$: composite $\{4, 6\}$ | No | Yes | No |
| 2. | Drawing a ball from $2$ White, $3$ Red, $4$ Green balls | $E_1$: White ball; $E_2$: Red ball; $E_3$: Green ball | No | Yes | Yes |
| 3. | Throwing a pair of dice | $A$: doublet $\{11, 22, 33, 44, 55, 66\}$; $B$: total $\ge 10$ $\{46, 64, 55, 56, 65, 66\}$ | Yes | No | No |
| 4. | Drawing a card from a well-shuffled pack of $52$ cards | $E_1$: heart; $E_2$: spade; $E_3$: diamond; $E_4$: club | Yes | Yes | Yes |
| 5. | Drawing a card from a well-shuffled pack of $52$ cards | $A$: heart; $B$: face card | No | No | No |

### Example 9: Checking Mutual Exclusivity on a Number Set (Medium)

**Problem:** Consider choosing a number at random from the set $S = \{3, 4, 5, 6, 7, 8, 9, 10, 11, 12\}$. Let:
- $A$: selection of a prime number
- $B$: selection of an odd number
- $C$: selection of an even number

Which pairs among $(A, C)$ and $(A, B)$ are mutually exclusive?

**Idea / Strategy:** List the exact elements of $A$, $B$, and $C$ from $S$, then compute their intersections $A \cap C$ and $A \cap B$.

**Solution:**
Listing each event as a subset of $S$:
- $A = \{3, 5, 7, 11\}$
- $B = \{3, 5, 7, 9, 11\}$
- $C = \{4, 6, 8, 10, 12\}$

Now check intersections:
1. $A \cap C = \phi$ (none of the numbers in $S$ is both prime and even, since $2 \notin S$). Therefore, **$A$ and $C$ are mutually exclusive**.
2. $A \cap B = \{3, 5, 7, 11\} \neq \phi$ (these numbers are both prime and odd). Therefore, **$A$ and $B$ are not mutually exclusive**.

### Example 10: Mutually Exclusive and Exhaustive Events in Three Coin Tosses (JEE Level)

**Problem:** A coin is tossed three times. Consider the events:
- $A$: "no head appears"
- $B$: "exactly one head appears"
- $C$: "at least two heads appear"

Do $A, B, C$ form a set of mutually exclusive and exhaustive events?

**Idea / Strategy:** Write the $8$-element sample space $S$, list $A, B, C$ explicitly, then verify two conditions: (1) $A \cup B \cup C = S$ (exhaustive), and (2) all pairwise intersections $A \cap B$, $A \cap C$, $B \cap C$ equal $\phi$ (mutually exclusive).

**Solution:**
The sample space of tossing a coin three times is:

$$
S = \{HHH, HHT, HTH, THH, HTT, THT, TTH, TTT\}
$$

Writing each event explicitly:
- $A = \{TTT\}$
- $B = \{HTT, THT, TTH\}$
- $C = \{HHT, HTH, THH, HHH\}$

1. **Check Exhaustiveness:**

$$
A \cup B \cup C = \{TTT, HTT, THT, TTH, HHT, HTH, THH, HHH\} = S
$$

So $A, B, C$ are **exhaustive**.

2. **Check Mutual Exclusivity:**

$$
A \cap B = \phi, \quad A \cap C = \phi, \quad B \cap C = \phi
$$

So $A, B, C$ are pairwise disjoint, i.e., **mutually exclusive**.

**Conclusion:** Yes, $A, B$, and $C$ form a set of mutually exclusive and exhaustive events.

---

## Quick Formula Summary

| Concept | Formula / Notation | Condition / Domain |
| :--- | :--- | :--- |
| Sample Space & Event | $A \subseteq S$ | $A$ is any subset of $S$ |
| Impossible Event | $\phi \subset S$ | Contains $0$ sample points |
| Sure Event | $S \subseteq S$ | Contains all sample points |
| Mutually Exclusive Events | $A \cap B = \phi \implies P(A \cap B) = 0$ | $A$ and $B$ cannot occur together |
| Exhaustive Events | $A \cup B = S \implies P(A \cup B) = 1$ | For $2$ events covering all of $S$ |
| Complement of Event $A$ | $\bar{A} = S \setminus A$ | Also written $A^c$ or $A'$ ("not $A$") |

---

## Common Mistakes and JEE Traps

| Mistake | Why It Is Wrong | Correct Approach |
| :--- | :--- | :--- |
| Treating Ace ($A$) as a face card | In a $52$-card deck, only $K, Q, J$ have a person's figure on them. | There are $12$ face cards ($4K + 4Q + 4J$) and $4$ Aces separately. |
| Confusing "mutually exclusive" with "exhaustive" | Two events can be mutually exclusive without covering $S$ (e.g., $\{1,3,5\}$ and $\{4,6\}$ on a die miss $2$), or exhaustive without being mutually exclusive. | Check **both** $A \cap B = \phi$ (mutually exclusive) and $A \cup B = S$ (exhaustive) separately. |
| Treating $\{HT, TH\}$ as a single outcome when tossing two coins | Even if two coins look identical, they are distinct physical objects (first coin, second coin). | Always treat coins/dice as distinguishable: $S = \{HH, HT, TH, TT\}$ has $4$ equally likely points, not $3$. |
| Thinking "at random" only means mutually exclusive | "At random" refers to the probability of individual outcomes, not whether events overlap. | "At random" means all sample points in $S$ are **equally likely**. |

---

## Quick Check (Try It Yourself)

**Question 1:** A die is thrown. Let $E_1 = \{1, 2, 3\}$ and $E_2 = \{3, 4, 5, 6\}$. Are $E_1$ and $E_2$ mutually exclusive? Are they exhaustive?

<details>
<summary>Show Answer & Explanation</summary>

Here $S = \{1, 2, 3, 4, 5, 6\}$.

- $E_1 \cap E_2 = \{3\} \neq \phi$, so $E_1$ and $E_2$ are **not mutually exclusive**.
- $E_1 \cup E_2 = \{1, 2, 3, 4, 5, 6\} = S$, so $E_1$ and $E_2$ **are exhaustive**.

</details>

**Question 2:** In a standard $52$-card deck, how many cards belong to the event $E$ = "a red card that is either an Ace or a Face card"?

<details>
<summary>Show Answer & Explanation</summary>

The two red suits are Diamonds ($\diamondsuit$) and Hearts ($\heartsuit$).

- Red Aces: $A\diamondsuit, A\heartsuit$ ($2$ cards).
- Red Face cards ($K, Q, J$): $K\diamondsuit, Q\diamondsuit, J\diamondsuit, K\heartsuit, Q\heartsuit, J\heartsuit$ ($6$ cards).

Since Aces and Face cards do not overlap, $n(E) = 2 + 6 = 8$ cards.

</details>

**Question 3:** A coin is tossed. If it shows Head, a die is thrown; if it shows Tail, a coin is tossed again. Write the sample space $S$ and state whether it is finite or infinite.

<details>
<summary>Show Answer & Explanation</summary>

- If Head ($H$) appears, throwing a die gives $H1, H2, H3, H4, H5, H6$.
- If Tail ($T$) appears, tossing a coin gives $TH, TT$.

Thus:

$$S = \{H1, H2, H3, H4, H5, H6, TH, TT\}$$

Since $S$ has $8$ elements, it is a **finite sample space**.

</details>

