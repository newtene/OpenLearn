---
deckId: "jee-mathematics-probability-sample-space-and-events-deck-02"
lessonId: "jee-mathematics-probability-sample-space-and-events"
title: "Random Experiment, Sample Space and Events - Deck 2"
subject: "Mathematics"
chapter: "Probability"
description: "Complementary events, advanced set relations, mutual exclusivity checks, and JEE problem analysis."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [complementary-event, set-complement]
- **Source:** lesson notes (Complement of an Event)

**Front:** How is the complement of an event $A$ (denoted $\bar{A}$, $A^c$, or $A'$) defined with respect to the sample space $S$?

**Hint:** It contains all outcomes in $S$ that do not belong to $A$.

**Solution:**
**Answer:** The complement of event $A$ is the set of all outcomes in $S$ that are not in $A$: $\bar{A} = S \setminus A$, satisfying $A \cup \bar{A} = S$ and $A \cap \bar{A} = \phi$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [complementary-event, probability-sum]
- **Source:** lesson notes (Complement of an Event)

**Front:** If $A$ is an event and $\bar{A}$ is its complement, what is the fundamental relationship between their probabilities $P(A)$ and $P(\bar{A})$?

**Hint:** Since $A$ and $\bar{A}$ are disjoint and exhaustive, their probabilities sum to the sure event probability.

**Solution:**
**Answer:** $P(A) + P(\bar{A}) = 1$, which implies $P(\bar{A}) = 1 - P(A)$.

---

## Card 3
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [mutually-exclusive, exhaustive, comparison]
- **Source:** lesson notes (Comparative Study table)

**Front:** Explain the key conceptual difference between mutually exclusive events and exhaustive events. Can two events be mutually exclusive without being exhaustive?

**Hint:** Mutually exclusive means $A \cap B = \phi$; exhaustive means $A \cup B = S$.

**Solution:**
**Answer:** Mutually exclusive means events cannot happen together ($A \cap B = \phi$), whereas exhaustive means they together cover the entire sample space ($A \cup B = S$). Yes, e.g., getting an even number and getting number $1$ on a die are mutually exclusive but not exhaustive.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mutually-exclusive, prime-even, numbers]
- **Source:** lesson notes (Example 9: Checking Mutual Exclusivity on a Number Set)

**Front:** For $S = \{3, 4, 5, 6, 7, 8, 9, 10, 11, 12\}$, let $A$ be prime numbers and $C$ be even numbers. Are $A$ and $C$ mutually exclusive? Why?

**Hint:** List $A$ and $C$ explicitly from $S$ and check if they share any common element.

**Solution:**
**Answer:** Here $A = \{3, 5, 7, 11\}$ and $C = \{4, 6, 8, 10, 12\}$. Since $A \cap C = \phi$ (no element in $S$ is both prime and even, as $2 \notin S$), $A$ and $C$ are mutually exclusive.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mutually-exclusive, prime-odd, numbers]
- **Source:** lesson notes (Example 9: Checking Mutual Exclusivity on a Number Set)

**Front:** For $S = \{3, 4, 5, 6, 7, 8, 9, 10, 11, 12\}$, let $A$ be prime numbers and $B$ be odd numbers. Are $A$ and $B$ mutually exclusive?

**Hint:** Find the intersection $A \cap B$.

**Solution:**
**Answer:** Here $A = \{3, 5, 7, 11\}$ and $B = \{3, 5, 7, 9, 11\}$. Since $A \cap B = \{3, 5, 7, 11\} \neq \phi$, $A$ and $B$ are **not** mutually exclusive.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [three-coin-toss, mutually-exclusive, exhaustive]
- **Source:** lesson notes (Example 10: Mutually Exclusive and Exhaustive Events in Three Coin Tosses)

**Front:** A coin is tossed $3$ times. Let $A$ = no head, $B$ = exactly one head, $C$ = at least two heads. Prove whether $A, B, C$ are mutually exclusive and exhaustive.

**Hint:** List $A, B, C$ as subsets of $S$ (size $8$) and verify pairwise disjointness and union.

**Solution:**
**Answer:** $A = \{TTT\}$, $B = \{HTT, THT, TTH\}$, $C = \{HHT, HTH, THH, HHH\}$. (1) $A \cup B \cup C = S$ (exhaustive). (2) $A \cap B = A \cap C = B \cap C = \phi$ (mutually exclusive). Thus, they are both mutually exclusive and exhaustive.

---

## Card 7
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [venn-diagram, mutually-exclusive, complement]
- **Source:** lesson notes (Venn Diagrams in Mutually Exclusive and Complement Events)
- **Asset:** assets/mutually-exclusive-venn.webp

**Front:** How is mutual exclusivity visually represented in a Venn diagram inside a sample space $S$?

**Hint:** Look at the geometric positioning of the two set boundaries.

**Solution:**
**Answer:** In a Venn diagram, mutually exclusive events $A$ and $B$ are drawn as **non-overlapping (disjoint) circles** inside $S$ with no intersection area ($A \cap B = \phi$).

---

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [venn-diagram, complement]
- **Source:** lesson notes (Figure: Complement Venn Diagram)
- **Asset:** assets/complement-venn.webp

**Front:** In a Venn diagram, where is the region representing the complement event $\bar{A}$ located relative to event circle $A$?

**Hint:** Think about everything inside the outer rectangle $S$ excluding circle $A$.

**Solution:**
**Answer:** The region for $\bar{A}$ covers the entire rectangular sample space $S$ **outside** the circle representing event $A$.

---

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [jee-trap, playing-cards, face-cards]
- **Source:** lesson notes (Common Mistakes and JEE Traps)

**Front:** **JEE Trap:** A student calculates the number of face cards in a $52$-card deck as $16$ by including Aces as face cards. Explain the error and state the correct count.

**Hint:** Check whether Aces have human court figures printed on them.

**Solution:**
**Answer:** **Error:** Aces do not have figures of people and are not face cards. **Correct Count:** There are exactly $12$ face cards ($4$ Kings, $4$ Queens, $4$ Jacks) and $4$ Aces separately.

---

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [jee-trap, coin-toss, indistinguishable]
- **Source:** lesson notes (Common Mistakes and JEE Traps)

**Front:** **JEE Trap:** When tossing two identical-looking coins, a student claims there are only $3$ outcomes: $\{2\text{ heads}, 1\text{ head and } 1\text{ tail}, 2\text{ tails}\}$. Why is this incorrect for probability calculations?

**Hint:** Are physical coins distinguishable by their positions or origin?

**Solution:**
**Answer:** **Error:** Treating coins as indistinguishable makes outcomes non-equally likely. **Correct Approach:** Coins are distinct physical objects (first and second coin), giving $S = \{HH, HT, TH, TT\}$ with $4$ equally likely sample points.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [jee-trap, mutually-exclusive, exhaustive]
- **Source:** lesson notes (Common Mistakes and JEE Traps)

**Front:** **JEE Trap:** A student assumes that if two events are mutually exclusive, they must automatically be exhaustive. Give a counterexample to disprove this.

**Hint:** Think of rolling a single die and choosing two disjoint subsets that do not cover $1$ to $6$.

**Solution:**
**Answer:** **Counterexample:** When rolling a die, let $A = \{1, 2\}$ and $B = \{3, 4\}$. $A \cap B = \phi$ (mutually exclusive), but $A \cup B = \{1, 2, 3, 4\} \neq S$ (not exhaustive).

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [playing-cards, red-cards, face-cards]
- **Source:** lesson notes (Quick Check 2)

**Front:** In a standard $52$-card deck, how many cards belong to the event $E$ = "a red card that is either an Ace or a Face card"?

**Hint:** Combine red Aces ($2$) and red face cards ($6$).

**Solution:**
**Answer:** Red Aces = $2$ ($A\diamondsuit, A\heartsuit$). Red face cards = $6$ ($K,Q,J$ of diamonds and hearts). Since they are disjoint, $n(E) = 2 + 6 = 8$ cards.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [sample-space, mixed-experiment]
- **Source:** lesson notes (Quick Check 3)

**Front:** A coin is tossed. If Head, a die is thrown ($1$ to $6$). If Tail, another coin is tossed ($H, T$). Write the sample space $S$ and state its size.

**Hint:** Branch $1$ gives $H1$ to $H6$; Branch $2$ gives $TH, TT$.

**Solution:**
**Answer:** $S = \{H1, H2, H3, H4, H5, H6, TH, TT\}$, with $n(S) = 8$ elements. It is a finite sample space.

---

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [set-theory, probability, demorgan]
- **Source:** lesson notes (Complement and Set Laws)

**Front:** Using set theory operations on events $A$ and $B$, express the event "neither $A$ nor $B$ occurs" in terms of $A$, $B$, and complements.

**Hint:** Translate "not $A$ and not $B$" using intersection and complement notation.

**Solution:**
**Answer:** "Neither $A$ nor $B$" means $\bar{A}$ and $\bar{B}$ both occur, which is $\bar{A} \cap \bar{B}$ (or by De Morgan's Law, $\overline{A \cup B}$).

---

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [set-theory, probability, at-least-one]
- **Source:** lesson notes (Complement and Set Laws)

**Front:** How do you express the event "at least one of the events $A$ or $B$ occurs" using set operations?

**Hint:** Think about the union of event subsets.

**Solution:**
**Answer:** "At least one of $A$ or $B$ occurs" is represented by the union of the two event subsets: $A \cup B$.

---

## Card 16
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, urn, equally-likely]
- **Source:** lesson notes (Quiz Question 5)

**Front:** A ball is drawn from an urn with $2$ White, $3$ Red, and $4$ Green balls. Let $E_1, E_2, E_3$ be the events of getting White, Red, and Green. Are they equally likely, mutually exclusive, and exhaustive?

**Hint:** Check color counts ($2, 3, 4$), whether a ball can have two colors, and if all colors are covered.

**Solution:**
**Answer:** They are mutually exclusive (disjoint colors) and exhaustive (cover all balls), but **not equally likely** because the counts ($2, 3, 4$) are unequal.

---

## Card 17
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, three-coin-toss]
- **Source:** lesson notes (Quiz Question 6)

**Front:** A coin is tossed $3$ times. Let $A$ = no head ($1$ outcome), $B$ = exactly one head ($3$ outcomes), $C$ = at least two heads ($4$ outcomes). Are they equally likely?

**Hint:** Compare the cardinality (number of sample points) of subsets $A$, $B$, and $C$.

**Solution:**
**Answer:** No, they are **not equally likely** because $|A| = 1$, $|B| = 3$, and $|C| = 4$ are different, even though they are mutually exclusive and exhaustive.

---

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [random-experiment, quiz-condition]
- **Source:** lesson notes (Quiz Question 1)

**Front:** **Quiz Concept:** When identifying a random experiment, do the possible outcomes necessarily have to be numerical values? Give an example.

**Hint:** Think about coin tosses or card draws.

**Solution:**
**Answer:** No, outcomes do not need to be numbers. For example, tossing a coin yields non-numerical outcomes Head ($H$) and Tail ($T$), or drawing a card yields suit/rank names.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [playing-cards, suits, counting]
- **Source:** lesson notes (Structure of Standard Deck)

**Front:** In a standard $52$-card deck, how many cards are neither clubs nor face cards? Show the step-by-step subtraction.

**Hint:** Total cards = $52$. Subtract clubs ($13$) and non-club face cards ($3$ hearts + $3$ diamonds = $6$).

**Solution:**
**Answer:** Total cards = $52$. Clubs = $13$. Remaining face cards outside clubs = $6$ (Kings, Queens, Jacks of hearts and diamonds). Non-club non-face cards = $52 - 13 - 6 = 33$ cards (or using inclusion-exclusion).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, card-counting]
- **Source:** lesson notes (Quiz Question 2)

**Front:** In a standard pack of $52$ playing cards, what is the exact total number of black face cards?

**Hint:** Black suits are Spades and Clubs. Each has $3$ face cards ($J, Q, K$).

**Solution:**
**Answer:** Spades have $3$ face cards and Clubs have $3$ face cards. Total black face cards = $3 + 3 = 6$.
