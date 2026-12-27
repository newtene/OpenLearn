---
deckId: "jee-mathematics-probability-conditional-and-multiplication-deck-02"
lessonId: "jee-mathematics-probability-conditional-and-multiplication"
title: "Multiplication Theorem and Sequential Probability Models"
subject: "Mathematics"
chapter: "Probability"
description: "Multiplication theorem for two and multiple events, sequential drawing models, and advanced JEE-level conditional problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [multiplication-theorem, definition, joint-probability]
- **Source:** conditional-and-multiplication.md

**Front:** What is the Multiplication Theorem on Probability, and what type of compound event does it help compute?
**Hint:** It relates the probability of the intersection of two events to conditional probabilities.
**Solution:**
**Answer:**
1. The Multiplication Theorem states that the probability of the simultaneous (or sequential) occurrence of two events $A$ and $B$ is equal to the product of the probability of one event and the conditional probability of the other given the first.
2. It computes the joint probability $P(A \cap B)$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multiplication-theorem, formula, two-events]
- **Source:** conditional-and-multiplication.md

**Front:** State the two equivalent mathematical formulas for the Multiplication Theorem for two events $A$ and $B$.
**Hint:** Express $P(A \cap B)$ by isolating it from $P(A \mid B)$ and $P(B \mid A)$.
**Solution:**
**Answer:**
1. Form 1 (conditioning on $B$):
$$P(A \cap B) = P(B) \cdot P(A \mid B), \quad P(B) \neq 0$$
2. Form 2 (conditioning on $A$):
$$P(A \cap B) = P(A) \cdot P(B \mid A), \quad P(A) \neq 0$$

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, derivation, proof]
- **Source:** conditional-and-multiplication.md

**Front:** Derive the multiplication theorem formula $P(A \cap B) = P(B) P(A \mid B)$ directly from the definition of conditional probability.
**Hint:** Start with the definition of $P(A \mid B)$ and cross-multiply.
**Solution:**
**Answer:**
1. By definition of conditional probability for $P(B) \neq 0$:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$
2. Multiplying both sides by $P(B)$ gives:
$$P(A \cap B) = P(B) \cdot P(A \mid B)$$
3. Since intersection is commutative ($A \cap B = B \cap A$), this is identically equal to $P(A) P(B \mid A)$ when $P(A) \neq 0$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, generalized-formula, m-events]
- **Source:** conditional-and-multiplication.md

**Front:** State the generalized multiplication theorem for $m$ events $A_1, A_2, \dots, A_m$.
**Hint:** Each subsequent term conditions on the intersection of all preceding events.
**Solution:**
**Answer:**
1. For $m$ events with non-zero intersection probability:
$$P(A_1 \cap A_2 \cap \dots \cap A_m) = P(A_1) P(A_2 \mid A_1) P(A_3 \mid A_1 \cap A_2) \cdots P(A_m \mid A_1 \cap \dots \cap A_{m-1})$$
2. Each factor conditions on the full history of all preceding occurrences.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, urn-model, worked-example]
- **Source:** conditional-and-multiplication.md

**Front:** A bag contains $10$ black and $5$ white balls. Two balls are drawn one by one without replacement. Find the probability that both balls are black.
**Hint:** Apply the multiplication theorem $P(B_1 \cap B_2) = P(B_1) P(B_2 \mid B_1)$.
**Solution:**
**Answer:**
1. Let $B_1$ be 1st ball black and $B_2$ be 2nd ball black.
2. $P(B_1) = \frac{10}{15}$ and $P(B_2 \mid B_1) = \frac{9}{14}$ (since $9$ black and $14$ total remain).
3. Computing the product:
$$P(B_1 \cap B_2) = \frac{10}{15} \times \frac{9}{14} = \frac{2}{3} \times \frac{9}{14} = \frac{3}{7}$$

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, urn-model, at-least-one]
- **Source:** conditional-and-multiplication.md

**Front:** A bag has $10$ black and $5$ white balls. Two balls are drawn successively without replacement. Find the probability that at least one ball is black.
**Hint:** Use the complement event (neither ball is black, i.e., both are white).
**Solution:**
**Answer:**
1. Probability both balls are white ($WW$):
$$P(W_1 \cap W_2) = \frac{5}{15} \times \frac{4}{14} = \frac{1}{3} \times \frac{2}{7} = \frac{2}{21}$$
2. Using the complement for at least one black:
$$P(\text{at least one black}) = 1 - P(WW) = 1 - \frac{2}{21} = \frac{19}{21}$$

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [multiplication-theorem, testing-machines, jee-level]
- **Source:** conditional-and-multiplication.md

**Front:** Four machines have exactly $2$ faulty ones. They are tested one by one randomly until both faulty ones are identified. Find the probability that only two tests are needed.
**Hint:** Testing stops in $2$ steps if either both tested are good ($GG$) or both tested are faulty ($FF$).
**Solution:**
**Answer:**
1. Let $G$ be good and $F$ be faulty. The paths ending in 2 tests are $G \cap G$ and $F \cap F$.
2. Compute $P(G \cap G) = \frac{2}{4} \times \frac{1}{3} = \frac{1}{6}$ and $P(F \cap F) = \frac{2}{4} \times \frac{1}{3} = \frac{1}{6}$.
3. Summing mutually exclusive outcomes:
$$P(\text{only 2 tests}) = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}$$

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, three-draws, urn-model]
- **Source:** conditional-and-multiplication.md

**Front:** Three balls are drawn without replacement from a bag of $5$ white and $4$ red balls. Find the probability that all three balls drawn are white ($0$ red).
**Hint:** Apply the generalized multiplication theorem for three successive non-red draws.
**Solution:**
**Answer:**
1. Initially $5$ white and $4$ red ($9$ total).
2. Applying three-stage multiplication:
$$P(W_1 \cap W_2 \cap W_3) = \frac{5}{9} \times \frac{4}{8} \times \frac{3}{7}$$
3. Simplifying:
$$\frac{60}{504} = \frac{5}{42}$$

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, three-draws, red-balls]
- **Source:** conditional-and-multiplication.md

**Front:** Three balls are drawn without replacement from a bag containing $5$ white and $4$ red balls. Find the probability that all three balls drawn are red.
**Hint:** Start with $4$ red balls out of $9$ total and decrement counts for each subsequent draw.
**Solution:**
**Answer:**
1. Initial red count is $4$, total is $9$.
2. Applying generalized multiplication:
$$P(R_1 \cap R_2 \cap R_3) = \frac{4}{9} \times \frac{3}{8} \times \frac{2}{7}$$
3. Computing the product:
$$\frac{24}{504} = \frac{1}{21}$$

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [multiplication-theorem, replacement-with-addition, jee-level]
- **Source:** conditional-and-multiplication.md

**Front:** A bag starts with $1$ red and $2$ blue balls. Each trial draws a ball, notes its color, and replaces it plus an extra ball of the same color. For $3$ trials, find the probability that all three draws are red.
**Hint:** Track the changing composition after each trial ($3 \to 4 \to 5$ total balls).
**Solution:**
**Answer:**
1. Trial 1 ($1R, 2B$, total $3$): $P(R_1) = \frac{1}{3}$.
2. Trial 2 ($2R, 2B$, total $4$): $P(R_2 \mid R_1) = \frac{2}{4} = \frac{1}{2}$.
3. Trial 3 ($3R, 2B$, total $5$): $P(R_3 \mid R_1 \cap R_2) = \frac{3}{5}$.
4. Multiplying: $\frac{1}{3} \times \frac{1}{2} \times \frac{3}{5} = \frac{1}{10}$.

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [multiplication-theorem, replacement-with-addition, exact-count]
- **Source:** conditional-and-multiplication.md

**Front:** In the same bag setup ($1$ red, $2$ blue, adding an extra ball of the drawn color each trial), find the probability of drawing **exactly one** blue ball in three trials.
**Hint:** Identify the three valid mutually exclusive sequences: $RRB$, $RBR$, and $BRR$.
**Solution:**
**Answer:**
1. Path $RRB$: $\frac{1}{3} \times \frac{1}{2} \times \frac{2}{5} = \frac{1}{15}$.
2. Path $RBR$: $\frac{1}{3} \times \frac{1}{2} \times \frac{2}{5} = \frac{1}{15}$.
3. Path $BRR$: $\frac{2}{3} \times \frac{1}{4} \times \frac{2}{5} = \frac{1}{15}$.
4. Summing the three paths: $\frac{1}{15} + \frac{1}{15} + \frac{1}{15} = \frac{3}{15} = \frac{1}{5}$.

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [multiplication-theorem, tree-diagram, visualization]
- **Source:** conditional-and-multiplication.md

**Front:** How does a probability tree diagram represent the multiplication theorem across sequential stages?
**Hint:** Think about branches, marginal probabilities on first-level edges, and conditional probabilities on second-level edges.
**Solution:**
**Answer:**
1. The first set of branches from the root node represents the initial event $A$ with probabilities like $P(A)$ and $P(A')$.
2. The subsequent branches stemming from each node represent conditional events (e.g., $P(B \mid A)$).
3. The joint probability of reaching any leaf node along a specific path equals the product of all edge probabilities along that path.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, with-vs-without-replacement, comparison]
- **Source:** conditional-and-multiplication.md

**Front:** Contrast the application of the multiplication theorem for drawing two items *with replacement* versus *without replacement*.
**Hint:** Consider whether conditional probabilities change or remain equal to marginal probabilities.
**Solution:**
**Answer:**
1. **With Replacement:** The composition of the population remains identical for every draw, so events are independent: $P(A \cap B) = P(A) \cdot P(B)$.
2. **Without Replacement:** The population composition changes after each draw, requiring dependent conditional probabilities: $P(A \cap B) = P(A) \cdot P(B \mid A)$.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, common-mistakes, trap]
- **Source:** conditional-and-multiplication.md

**Front:** Why is computing the probability of drawing two black balls without replacement as $\frac{10}{15} \times \frac{10}{15}$ incorrect?
**Hint:** Check whether the second denominator and numerator reflect the removal of a black ball.
**Solution:**
**Answer:**
1. **Wrong:** Treating successive draws without replacement as independent trials by keeping counts constant.
2. **Right:** Without replacement, drawing a black first removes one black ball and one total ball, so the second fraction must be $\frac{9}{14}$, yielding $\frac{10}{15} \times \frac{9}{14} = \frac{3}{7}$.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [multiplication-theorem, machine-testing, trap]
- **Source:** conditional-and-multiplication.md

**Front:** In the 4-machine test problem ($2$ faulty, $2$ good) where testing stops when both faulty are found, why is considering only $F \cap F$ for 2 tests a trap?
**Hint:** What happens if the first two machines tested are both good?
**Solution:**
**Answer:**
1. **Wrong:** Assuming only testing $FF$ identifies both faulty machines in 2 tests.
2. **Right:** If the first two tested machines are both good ($GG$), by elimination the remaining two untested machines *must* be the two faulty ones, so testing also terminates successfully after 2 tests. Both $GG$ and $FF$ must be included.

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, symmetry, set-intersection]
- **Source:** conditional-and-multiplication.md

**Front:** Explain why $P(A) P(B \mid A)$ must equal $P(B) P(A \mid B)$ whenever both conditional probabilities are well-defined.
**Hint:** Relate both expressions to the commutativity of set intersection $A \cap B$.
**Solution:**
**Answer:**
1. Both expressions represent the probability of the intersection of $A$ and $B$:
$$P(A \cap B) = P(A) P(B \mid A)$$
$$P(B \cap A) = P(B) P(A \mid B)$$
2. Since set intersection is commutative ($A \cap B = B \cap A$), their probabilities are identical, proving the equality.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, card-drawing, worked-example]
- **Source:** conditional-and-multiplication.md

**Front:** Two cards are drawn successively without replacement from a standard $52$-card deck. Find the probability that both cards are Aces.
**Hint:** Use the multiplication theorem with $4$ Aces initially out of $52$ cards.
**Solution:**
**Answer:**
1. Let $A_1$ be 1st card Ace and $A_2$ be 2nd card Ace.
2. $P(A_1) = \frac{4}{52} = \frac{1}{13}$.
3. Given 1st is Ace, $3$ Aces and $51$ cards remain: $P(A_2 \mid A_1) = \frac{3}{51} = \frac{1}{17}$.
4. Product: $\frac{1}{13} \times \frac{1}{17} = \frac{1}{221}$.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, card-drawing, face-cards]
- **Source:** conditional-and-multiplication.md

**Front:** Two cards are drawn without replacement from a standard $52$-card deck. Find the probability that the first is a King and the second is a Queen.
**Hint:** Count Kings and Queens in a deck and adjust totals for the second draw.
**Solution:**
**Answer:**
1. Probability 1st is King: $P(K_1) = \frac{4}{52} = \frac{1}{13}$.
2. Probability 2nd is Queen given 1st is King ($4$ Queens remain out of $51$ cards): $P(Q_2 \mid K_1) = \frac{4}{51}$.
3. Joint probability: $\frac{4}{52} \times \frac{4}{51} = \frac{1}{13} \times \frac{4}{51} = \frac{4}{663}$.

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, defectives, quality-control]
- **Source:** conditional-and-multiplication.md

**Front:** A box of $20$ computer parts contains $4$ defectives. Two parts are chosen without replacement. Find the probability that both chosen parts are non-defective.
**Hint:** There are $16$ non-defective parts initially out of $20$.
**Solution:**
**Answer:**
1. Probability 1st part is good: $\frac{16}{20} = \frac{4}{5}$.
2. Probability 2nd part is good given 1st was good ($15$ good remain out of $19$ total): $\frac{15}{19}$.
3. Joint probability: $\frac{16}{20} \times \frac{15}{19} = \frac{4}{5} \times \frac{15}{19} = \frac{12}{19}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [multiplication-theorem, quiz-rephrase, practice]
- **Source:** conditional-and-multiplication.md

**Front:** [Quiz Anchor] A box contains $6$ red and $4$ green balls. Two balls are drawn one after the other without replacement. Calculate the probability that the first ball is red and the second ball is green.
**Hint:** Multiply the probability of drawing red first by the conditional probability of green second.
**Solution:**
**Answer:**
1. Probability 1st ball is red: $P(R_1) = \frac{6}{10} = \frac{3}{5}$.
2. Probability 2nd ball is green given 1st is red ($4$ green balls remain out of $9$ total): $P(G_2 \mid R_1) = \frac{4}{9}$.
3. Multiplying: $\frac{6}{10} \times \frac{4}{9} = \frac{24}{90} = \frac{4}{15}$.
