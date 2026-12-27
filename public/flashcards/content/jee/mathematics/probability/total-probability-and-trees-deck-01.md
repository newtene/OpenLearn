---
deckId: "jee-mathematics-probability-total-probability-and-trees-deck-01"
lessonId: "jee-mathematics-probability-total-probability-and-trees"
title: "Law of Total Probability and Stochastic Tree Diagrams Deck 1"
subject: "Mathematics"
chapter: "Probability"
description: "Comprehensive flashcard deck covering the definition of partitions, proof and statement of the Law of Total Probability, stochastic tree diagram mechanics, and multi-stage coin and urn problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [probability, partition, exhaustive-events]
- **Source:** lesson-intro

**Front:** What is a mathematical partition of a sample space $S$ in the context of the Law of Total Probability?
**Hint:** Think about dividing a cake into pieces with two key properties: no overlapping and no crumbs left behind.
**Solution:**
**Answer:** A collection of events $E_1, E_2, \dots, E_n$ is a partition of $S$ if they are pairwise mutually exclusive ($E_i \cap E_j = \phi$ for $i \neq j$), collectively exhaustive ($E_1 \cup E_2 \cup \dots \cup E_n = S$), and each has non-zero probability ($P(E_i) > 0$).

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [law-of-total-probability, summation, formula]
- **Source:** lesson-theorem

**Front:** State the standard formula for the Law of Total Probability for an arbitrary event $A$ given a partition $E_1, E_2, \dots, E_n$.
**Hint:** Express $P(A)$ as a sum of intersection probabilities using the multiplication rule.
**Solution:**
**Answer:** $P(A) = \sum_{i=1}^{n} P(E_i)P(A \mid E_i) = P(E_1)P(A \mid E_1) + P(E_2)P(A \mid E_2) + \dots + P(E_n)P(A \mid E_n)$.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [proof, distributive-law, disjoint-sets]
- **Source:** lesson-proof

**Front:** Outline the core set-theoretic steps used to prove the Law of Total Probability starting from $S = E_1 \cup E_2 \cup \dots \cup E_n$.
**Hint:** Intersect both sides with event $A$ and apply set distributivity followed by the addition theorem.
**Solution:**
**Answer:** 
1. Write $A = S \cap A = (E_1 \cup \dots \cup E_n) \cap A = (E_1 \cap A) \cup \dots \cup (E_n \cap A)$.
2. Since $E_i$ are disjoint, the pieces $E_i \cap A$ are also disjoint.
3. Apply the addition theorem: $P(A) = \sum P(E_i \cap A) = \sum P(E_i)P(A \mid E_i)$.

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [coins, weighted-coins, total-probability]
- **Source:** example-1

**Front:** A box contains 3 coins: one fair, one two-headed, and one weighted with $P(H) = \frac{1}{3}$. A coin is chosen at random and tossed. What is $P(H)$?
**Hint:** Use the three coin choices as a 3-way partition $\{E_1, E_2, E_3\}$, each with probability $\frac{1}{3}$.
**Solution:**
**Answer:** 
1. $P(H) = P(E_1)P(H \mid E_1) + P(E_2)P(H \mid E_2) + P(E_3)P(H \mid E_3)$.
2. $P(H) = \frac{1}{3}\left(\frac{1}{2}\right) + \frac{1}{3}(1) + \frac{1}{3}\left(\frac{1}{3}\right) = \frac{1}{6} + \frac{1}{3} + \frac{1}{9}$.
3. Summing gives $\frac{3+6+2}{18} = \frac{11}{18}$.

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [mutually-exclusive, exhaustive, partition-requirements]
- **Source:** common-mistakes-1

**Front:** Why does the formula $P(A) = P(E_1)P(A \mid E_1) + P(E_2)P(A \mid E_2)$ fail if $E_1$ and $E_2$ are not exhaustive?
**Hint:** Consider what fraction of the sample space $S$ is left unrepresented by the partition sum.
**Solution:**
**Answer:** 
1. If $E_1 \cup E_2 \neq S$, then $A$ can occur in regions outside $E_1$ and $E_2$.
2. The union $(E_1 \cap A) \cup (E_2 \cap A)$ will not equal all of $A$, missing probability mass.
3. The events must cover the entire sample space for the sum of probabilities to equal $P(A)$.

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [manufacturing, defective-items, machines]
- **Source:** example-2

**Front:** Machines $A$ and $B$ produce $60\%$ and $40\%$ of factory items, with defective rates $2\%$ and $5\%$. What is the probability a random item is defective?
**Hint:** Set $P(E_1) = 0.6$, $P(E_2) = 0.4$, and apply the two-way total probability formula.
**Solution:**
**Answer:** 
1. $P(D) = P(E_1)P(D \mid E_1) + P(E_2)P(D \mid E_2)$.
2. $P(D) = (0.60)(0.02) + (0.40)(0.05) = 0.012 + 0.020$.
3. $P(D) = 0.032$ (or $\frac{8}{250}$).

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [conditional-probability, product-rule, common-mistakes]
- **Source:** common-mistakes-2

**Front:** What is the most common error when computing intersection probability $P(E_i \cap A)$ in multi-stage problems without replacement?
**Hint:** Look at how denominators change in sequential draws from finite urns.
**Solution:**
**Answer:** 
1. Failing to update the bag composition and denominator for the conditional term $P(A \mid E_i)$.
2. Using static independent probabilities instead of dependent conditional probabilities when items are not replaced.

## Card 8
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [stochastic-trees, branch-probabilities, nodes]
- **Source:** tree-diagrams-intro

**Front:** In a stochastic tree diagram, what do the numbers labeled on the branches departing from any single node always sum to?
**Hint:** Every node represents the complete set of possible mutually exclusive next outcomes.
**Solution:**
**Answer:** 
1. The numbers on outgoing branches from any node must always sum to $1$.
2. This reflects the exhaustive nature of the branches representing all possible transitions from that state.

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multiplication-rule, path-probability, trees]
- **Source:** tree-diagrams-rules

**Front:** How do you compute the probability of reaching a specific terminal leaf along a root-to-leaf path in a probability tree?
**Hint:** Combine successive conditional probabilities along the branches using the multiplication rule.
**Solution:**
**Answer:** 
1. Multiply the branch probabilities along the entire path from the root node to that specific leaf: $P(\text{Path}) = P(B_1) \times P(B_2 \mid B_1) \times P(B_3 \mid B_1, B_2) \times \dots$.

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [stochastic-trees, event-probability, leaves]
- **Source:** tree-diagrams-rules

**Front:** Once all path probabilities on a tree are computed, how is the probability of a compound event $A$ found from the tree leaves?
**Hint:** Group the successful outcomes satisfying $A$.
**Solution:**
**Answer:** 
1. Add the path probabilities of all individual terminal leaves that satisfy the condition defining event $A$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [board-directors, business-probability, total-probability]
- **Source:** example-3

**Front:** Two candidate sets win board positions with probabilities $0.6$ and $0.4$. If set 1 or 2 wins, new product probabilities are $0.8$ and $0.3$. Find $P(\text{new product})$.
**Hint:** Apply the Law of Total Probability with two scenarios: $P(B) = P(A_1)P(B \mid A_1) + P(A_2)P(B \mid A_2)$.
**Solution:**
**Answer:** 
1. $P(B) = (0.6 \times 0.8) + (0.4 \times 0.3)$.
2. $P(B) = 0.48 + 0.12 = 0.60$.

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [two-way-partition, complement-probability, derivation]
- **Source:** section-practical-form

**Front:** For a binary partition $\{E, E'\}$, simplify the Law of Total Probability formula for any event $A$.
**Hint:** Substitute $E_1 = E$ and $E_2 = E'$ into the general summation formula.
**Solution:**
**Answer:** 
1. $P(A) = P(E)P(A \mid E) + P(E')P(A \mid E')$.
2. Since $P(E') = 1 - P(E)$, this gives $P(A) = P(E)P(A \mid E) + (1 - P(E))P(A \mid E')$.

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [exact-one, permutations, counting]
- **Source:** common-mistakes-3

**Front:** In a 3-trial Polya urn problem, why is computing only $P(RRB)$ insufficient when asked for the probability of "exactly one blue ball"?
**Hint:** Blue can appear on trial 1, trial 2, or trial 3.
**Solution:**
**Answer:** 
1. "Exactly one blue" can occur in 3 distinct ordered arrangements: $RRB$, $RBR$, and $BRR$.
2. You must sum the path probabilities of all valid permutations because branch probabilities change across trials.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [polya-urn, tree-diagrams, red-blue-balls]
- **Source:** example-5-part-1

**Front:** A bag has $1R, 2B$. Each trial draws a ball, notes colour, and replaces it with an extra ball of the same colour. Find $P(\text{at least one } B)$ over 3 trials.
**Hint:** Use the complement event: find the probability of drawing zero blue balls ($RRR$).
**Solution:**
**Answer:** 
1. $P(RRR) = \frac{1}{3} \times \frac{2}{4} \times \frac{3}{5} = \frac{1}{10}$.
2. $P(\text{at least one } B) = 1 - P(RRR) = 1 - \frac{1}{10} = \frac{9}{10}$.

## Card 15
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conditional-probability, bayes-foundation, total-probability]
- **Source:** lesson-intro

**Front:** What role does the Law of Total Probability play in the denominator of Bayes' Theorem?
**Hint:** Bayes' theorem formula uses $P(A)$ in the denominator, which is expanded using total probability.
**Solution:**
**Answer:** 
1. The denominator of Bayes' Theorem is $P(A) = \sum P(E_i)P(A \mid E_i)$, which is precisely the Law of Total Probability expansion used to normalize conditional probabilities.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [independent-events, conditional-probability, total-probability]
- **Source:** conceptual-comparison

**Front:** How does the Law of Total Probability simplify when event $A$ is statistically independent of every partition event $E_i$?
**Hint:** If $A$ and $E_i$ are independent, what is $P(A \mid E_i)$?
**Solution:**
**Answer:** 
1. If $A$ is independent of $E_i$, then $P(A \mid E_i) = P(A)$.
2. Then $P(A) = \sum P(E_i)P(A) = P(A) \sum P(E_i) = P(A)(1) = P(A)$, which is an identity.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [urns, ball-transfer, conditional-probability]
- **Source:** example-4-summary

**Front:** Bag 1 has $5W, 3B$ and Bag 2 has $3W, 5B$. Two unobserved balls are transferred from Bag 1 to Bag 2. What are the 3 partition cases for the transfer?
**Hint:** Consider the number of white balls transferred: $2W$, $1W1B$, or $2B$.
**Solution:**
**Answer:** 
1. $E_1$: Transfer $2$ white balls ($P(E_1) = \frac{5}{14}$).
2. $E_2$: Transfer $1$ white and $1$ black ball ($P(E_2) = \frac{15}{28}$).
3. $E_3$: Transfer $2$ black balls ($P(E_3) = \frac{3}{28}$).

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [stochastic-trees, visual-problem-solving, economics]
- **Source:** tree-diagrams-benefits

**Front:** State two major advantages of using stochastic tree diagrams over algebraic set formulas in complex multi-stage probability problems.
**Hint:** Think about visualization and sequential ordering of random events.
**Solution:**
**Answer:** 
1. Trees visually break down multi-step experiments chronologically from left to right.
2. They make tracking changing sample space counts (like urn contents after draws) transparent and prevent missed combinatorial cases.

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [disjoint-events, sample-space, common-errors]
- **Source:** trap-partition-overlap

**Front:** Why is $\{E_1, E_2\}$ where $E_1 = \text{sum} \ge 8$ and $E_2 = \text{sum} \le 8$ on two dice not a valid partition for total probability?
**Hint:** Check the intersection $E_1 \cap E_2$.
**Solution:**
**Answer:** 
1. The outcome where sum equals $8$ belongs to both $E_1$ and $E_2$.
2. Thus $E_1$ and $E_2$ are not mutually exclusive ($E_1 \cap E_2 \neq \phi$), violating the partition requirement.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-mcq, total-probability, practice]
- **Source:** quiz-adaptation-tot-3

**Front:** Candidate sets $A_1, A_2$ win board elections with probabilities $0.6$ and $0.4$. New product introduction probabilities given $A_1$ or $A_2$ are $0.8$ and $0.3$. What is $P(\text{product introduced})$?
**Hint:** Compute $P(B) = P(A_1)P(B \mid A_1) + P(A_2)P(B \mid A_2)$.
**Solution:**
**Answer:** 
1. $P(B) = (0.6 \times 0.8) + (0.4 \times 0.3) = 0.48 + 0.12$.
2. $P(B) = 0.60$.
