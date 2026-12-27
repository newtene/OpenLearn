---
deckId: "jee-mathematics-probability-sample-space-and-events-deck-01"
lessonId: "jee-mathematics-probability-sample-space-and-events"
title: "Random Experiment, Sample Space and Events - Deck 1"
subject: "Mathematics"
chapter: "Probability"
description: "Core definitions of random experiments, sample spaces, sample points, and fundamental event classifications."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [random-experiment, basics]
- **Source:** lesson notes (Random Experiment and Trial)

**Front:** What are the two fundamental conditions that an action or operation must satisfy to be classified as a random experiment in probability theory?

**Hint:** Think about whether you know the result beforehand and whether multiple outcomes are possible.

**Solution:**
**Answer:** An action is a random experiment if: (1) it has more than one possible outcome, and (2) it is impossible to predict the exact outcome in advance of performing the trial.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [sample-space, terminology]
- **Source:** lesson notes (Sample Space, Sample Point)

**Front:** What is a sample space ($S$) associated with a random experiment, and what is an individual element within $S$ called?

**Hint:** Consider the complete set of all possible results of an experiment.

**Solution:**
**Answer:** A sample space $S$ is the set consisting of all possible outcomes of a random experiment. Each individual outcome (element) in $S$ is called a sample point.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trial, terminology]
- **Source:** lesson notes (Random Experiment and Trial)

**Front:** In the context of probability and random experiments, how is a trial precisely defined?

**Hint:** Think about what happens every time you execute the random experiment once.

**Solution:**
**Answer:** A trial is defined as each individual performance or execution of a random experiment. For example, rolling a die once is one trial.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [sample-space, coins]
- **Source:** lesson notes (Example 2: Two Distinguishable Coins)

**Front:** Write down the finite sample space $S$ when two distinguishable coins (e.g., a one-rupee coin and a two-rupee coin) are tossed once.

**Hint:** List all ordered pairs $(\text{first coin}, \text{second coin})$ where each entry can be $H$ or $T$.

**Solution:**
**Answer:** The sample space is $S = \{HH, HT, TH, TT\}$, where $n(S) = 4$. Order matters because the coins are distinguishable.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [sample-space, children]
- **Source:** lesson notes (Example 3: Genders of Three Children)

**Front:** What is the sample space for a family with exactly three children, recording the genders from oldest to youngest?

**Hint:** Each child has $2$ possible genders ($B$ or $G$), giving $2^3 = 8$ ordered triples.

**Solution:**
**Answer:** The sample space is $S = \{BBB, BBG, BGB, BGG, GBB, GBG, GGB, GGG\}$, having $n(S) = 8$ sample points.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [sample-space, conditional-branching]
- **Source:** lesson notes (Example 4: Two Coin Tosses Followed by a Die)

**Front:** A coin is tossed twice. If a head appears on the second throw, a die is thrown. What is the resulting sample space $S$?

**Hint:** First list all $4$ outcomes of two coin tosses. Only those ending in $H$ branch into die rolls ($1$ to $6$).

**Solution:**
**Answer:** The sample space is $S = \{TT, HT, TH1, TH2, TH3, TH4, TH5, TH6, HH1, HH2, HH3, HH4, HH5, HH6\}$, containing $2 + 6 + 6 = 14$ points.

---

## Card 7
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [sample-space, tree-diagram, urn]
- **Source:** lesson notes (Example 5: Coin Toss Branching to Balls or a Die)
- **Asset:** assets/three-coin-tree.webp

**Front:** A coin is tossed. If Head, a ball is drawn from $3$ blue and $4$ white balls; if Tail, a die is thrown. What is the sample space $S$?

**Hint:** Label the blue balls $B_1, B_2, B_3$, white balls $W_1, W_2, W_3, W_4$, and die faces $1$ to $6$.

**Solution:**
**Answer:** The sample space is $S = \{HB_1, HB_2, HB_3, HW_1, HW_2, HW_3, HW_4, T1, T2, T3, T4, T5, T6\}$, with $n(S) = 7 + 6 = 13$.

---

## Card 8
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [infinite-sample-space, sequences]
- **Source:** lesson notes (Example 6: Repeated Coin Tosses Until a Head Appears)

**Front:** Describe the sample space for the experiment of tossing a coin repeatedly until the first Head ($H$) appears. Is it finite or infinite?

**Hint:** The first head could appear on the $1\text{st}$ toss ($H$), $2\text{nd}$ toss ($TH$), $3\text{rd}$ toss ($TTH$), and so on indefinitely.

**Solution:**
**Answer:** The sample space is $S = \{H, TH, TTH, TTTH, TTTTH, \dots\}$. It is a countably infinite sample space because there is no upper bound on the number of tails.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [event, subsets]
- **Source:** lesson notes (Event, Impossible Event, and Sure Event)

**Front:** In probability theory, how is an event ($A$) formally defined in relation to the sample space ($S$)?

**Hint:** Think about set theory concepts when selecting specific outcomes from the menu of all possibilities.

**Solution:**
**Answer:** An event $A$ is formally defined as any subset of the sample space $S$ ($A \subseteq S$). An event occurs if the trial's outcome belongs to subset $A$.

---

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [impossible-event, sure-event]
- **Source:** lesson notes (Special Events)

**Front:** What do the empty set ($\phi$) and the entire sample space ($S$) represent when interpreted as special events in probability?

**Hint:** One of them can never happen, while the other is guaranteed to happen on every single trial.

**Solution:**
**Answer:** The empty set $\phi$ represents the impossible event (contains $0$ outcomes and can never occur), while the entire sample space $S$ represents the sure event (guaranteed to occur on every trial).

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [events, coin-toss, subsets]
- **Source:** lesson notes (Example 7: Writing Events as Subsets)

**Front:** For the experiment of tossing $2$ coins where $S = \{HH, HT, TH, TT\}$, write down the subset corresponding to event $E$ = "exactly one tail".

**Hint:** Look for outcomes containing exactly one $T$.

**Solution:**
**Answer:** The subset for event $E$ is $\{HT, TH\}$.

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [playing-cards, deck-structure]
- **Source:** lesson notes (Structure of a Standard 52-Card Deck)

**Front:** In a standard $52$-card pack, how many suits are there, how many cards are in each suit, and how many total red and black cards exist?

**Hint:** Suits are Spades, Clubs, Diamonds, Hearts ($13$ cards each). Red = Hearts + Diamonds; Black = Spades + Clubs.

**Solution:**
**Answer:** There are $4$ suits ($13$ cards each). There are $26$ red cards ($13$ hearts + $13$ diamonds) and $26$ black cards ($13$ spades + $13$ clubs).

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [playing-cards, face-cards, ace]
- **Source:** lesson notes (Key Categories to Remember)

**Front:** How many face cards (court cards) are in a standard $52$-card deck, and is an Ace ($A$) considered a face card?

**Hint:** Face cards are King, Queen, Jack across all $4$ suits ($4 \times 3$). Aces are separate.

**Solution:**
**Answer:** There are $12$ face cards ($4$ Kings, $4$ Queens, $4$ Jacks). An Ace is **not** a face card; there are $4$ Aces separately.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [playing-cards, intersection]
- **Source:** lesson notes (Example 8: Black Face Card from a 52-Card Deck)

**Front:** A single card is drawn at random from a standard $52$-card deck. How many sample points belong to the event $E$ = "the chosen card is a black face card"?

**Hint:** Black suits are Spades and Clubs. Each has $3$ face cards ($J, Q, K$).

**Solution:**
**Answer:** The black suits are Spades ($\spadesuit$) and Clubs ($\clubsuit$). Each has $3$ face cards ($J, Q, K$), so $n(E) = 3 + 3 = 6$ sample points.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [simple-event, compound-event]
- **Source:** lesson notes (Types of Events - Simple and Compound)

**Front:** What is the fundamental difference between a simple (elementary) event and a compound event?

**Hint:** Count the number of sample points contained within the event subset.

**Solution:**
**Answer:** A simple event consists of a single sample point of $S$, whereas a compound event consists of more than one sample point.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [compound-event, set-intersection]
- **Source:** lesson notes (Compound Event Notation)

**Front:** If $A$ and $B$ are two events defined on a sample space $S$, what set operation denotes the simultaneous occurrence of both $A$ and $B$?

**Hint:** Think about elements belonging to both sets $A$ and $B$.

**Solution:**
**Answer:** The simultaneous occurrence of both $A$ and $B$ is denoted by $A \cap B$ (also written as $AB$ or $A \ \& \ B$).

---

## Card 17
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [mutually-exclusive, disjoint-sets]
- **Source:** lesson notes (Types of Events - Mutually Exclusive)

**Front:** What condition must two events $A$ and $B$ satisfy to be called mutually exclusive (disjoint), and what is their intersection probability $P(A \cap B)$?

**Hint:** Can they happen at the same time? What is their intersection set?

**Solution:**
**Answer:** Two events are mutually exclusive if they cannot occur simultaneously, meaning $A \cap B = \phi$. Consequently, their intersection probability is $P(A \cap B) = 0$.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equally-likely, random]
- **Source:** lesson notes (Types of Events - Equally Likely)

**Front:** What does it mean for events to be equally likely, and what does the phrase "at random" signify in a probability problem?

**Hint:** Think about whether any outcome has an unfair advantage or higher preference than others.

**Solution:**
**Answer:** Events are equally likely when each individual event has the exact same chance of occurring. The phrase "at random" means all sample points in $S$ are equally likely.

---

## Card 19
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [exhaustive-events, sample-space-union]
- **Source:** lesson notes (Types of Events - Exhaustive)

**Front:** When is a collection of events $A_1, A_2, \dots, A_n$ said to form a set of exhaustive events?

**Hint:** Their union must cover the entire canvas of possibilities.

**Solution:**
**Answer:** Events $A_1, A_2, \dots, A_n$ are exhaustive if their union covers the entire sample space: $A_1 \cup A_2 \cup \dots \cup A_n = S$, meaning $P(A_1 \cup A_2 \cup \dots \cup A_n) = 1$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, mutually-exclusive, exhaustive]
- **Source:** lesson notes (Example 10 / Quick Check 1)

**Front:** For a die throw with $S = \{1, 2, 3, 4, 5, 6\}$, let $E_1 = \{1, 2, 3\}$ and $E_2 = \{3, 4, 5, 6\}$. Are $E_1$ and $E_2$ mutually exclusive? Are they exhaustive?

**Hint:** Check $E_1 \cap E_2$ and $E_1 \cup E_2$.

**Solution:**
**Answer:** (1) $E_1 \cap E_2 = \{3\} \neq \phi$, so they are **not mutually exclusive**. (2) $E_1 \cup E_2 = \{1, 2, 3, 4, 5, 6\} = S$, so they **are exhaustive**.
