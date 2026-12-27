---
deckId: "jee-mathematics-probability-conditional-and-multiplication-deck-01"
lessonId: "jee-mathematics-probability-conditional-and-multiplication"
title: "Conditional Probability Concepts and Fundamental Formulae"
subject: "Mathematics"
chapter: "Probability"
description: "Core definitions, sample space reduction, basic conditional probability formulae, and fundamental examples."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conditional-probability, definition, sample-space]
- **Source:** conditional-and-multiplication.md

**Front:** What is conditional probability, and how does knowing that an event $B$ has occurred modify the sample space?
**Hint:** Think about what happens to outcomes outside $B$ once $B$ is known to have happened.
**Solution:**
**Answer:**
1. Conditional probability $P(A \mid B)$ is the probability that event $A$ occurs given that event $B$ has already occurred.
2. Once $B$ occurs, the sample space restricts entirely to $B$, making any outcome outside $B$ impossible.
3. Therefore, only outcomes favorable to both $A$ and $B$ (i.e., $A \cap B$) contribute to the numerator.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conditional-probability, formula, definition]
- **Source:** conditional-and-multiplication.md

**Front:** State the exact mathematical formula for the conditional probability $P(A \mid B)$ in terms of probabilities, specifying any necessary domain condition.
**Hint:** Relate the favorable intersection probability to the probability of the given condition.
**Solution:**
**Answer:**
1. The conditional probability formula is given by:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$
2. **Domain Condition:** This formula is valid strictly provided $P(B) \neq 0$ (i.e., $B$ is not an impossible event).

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conditional-probability, notation, terminology]
- **Source:** conditional-and-multiplication.md

**Front:** What are the common alternative notations for the conditional probability of $A$ given $B$, and what does the vertical bar signify?
**Hint:** Consider alternative slash or fraction notations used in textbooks.
**Solution:**
**Answer:**
1. Alternative notations include $P(A \mid B)$ and $P\left(\frac{A}{B}\right)$.
2. The vertical bar $\mid$ or horizontal fraction bar signifies "given that" or "conditioned upon," separating the target event on top/left from the given condition on bottom/right.

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [conditional-probability, derivation, classical-probability]
- **Source:** conditional-and-multiplication.md

**Front:** Derive the conditional probability formula $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ starting from the classical definition of probability on a finite sample space.
**Hint:** Express favorable outcomes over total outcomes for both the intersection and the conditioning event, then divide numerator and denominator by $n(S)$.
**Solution:**
**Answer:**
1. For a finite sample space $S$ with equally likely outcomes, the conditional definition gives:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)}$$
2. Divide both numerator and denominator by $n(S)$, the total number of outcomes in $S$:
$$P(A \mid B) = \frac{\frac{n(A \cap B)}{n(S)}}{\frac{n(B)}{n(S)}}$$
3. Recognizing the classical probabilities yields:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \quad P(B) \neq 0$$

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conditional-probability, inverse-conditioning, formula]
- **Source:** conditional-and-multiplication.md

**Front:** Write the formula for the reverse conditional probability $P(B \mid A)$ in terms of $P(A \cap B)$ and state its required domain restriction.
**Hint:** Swap the roles of events $A$ and $B$ in the standard conditional probability definition.
**Solution:**
**Answer:**
1. The reverse conditional probability is:
$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}$$
2. **Domain Restriction:** This is valid provided $P(A) \neq 0$ (i.e., $A$ is not an impossible event).

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [conditional-probability, dice, worked-example]
- **Source:** conditional-and-multiplication.md

**Front:** A fair die is rolled twice. Let $A$ be the sum equal to $6$ and $B$ be the same number coming up twice. Find $P(A \mid B)$.
**Hint:** List the explicit outcomes for $B$, find which one satisfies $A$, and take the ratio.
**Solution:**
**Answer:**
1. Event $B = \{(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)\}$ so $n(B) = 6$.
2. The intersection $A \cap B$ requires both an even sum of $6$ and identical numbers, which gives $\{(3,3)\}$, so $n(A \cap B) = 1$.
3. Computing the ratio:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)} = \frac{1}{6}$$

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [conditional-probability, percentage-problem, worked-example]
- **Source:** conditional-and-multiplication.md

**Front:** In a class, $30\%$ fail Physics, $25\%$ fail Mathematics, and $15\%$ fail both. Given that a randomly selected student failed Mathematics, find the probability that they also failed Physics.
**Hint:** Assign events $A$ (Physics failure) and $B$ (Math failure) and apply the percentage probabilities.
**Solution:**
**Answer:**
1. Let $A$ be Physics failure ($P(A) = 0.30$) and $B$ be Math failure ($P(B) = 0.25$), with $P(A \cap B) = 0.15$.
2. Apply the conditional probability formula:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{0.15}{0.25} = \frac{3}{5}$$

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conditional-probability, dice, reduced-sample-space]
- **Source:** conditional-and-multiplication.md

**Front:** If a pair of dice is thrown and it is known that the sum of the numbers is even, find the probability that the sum is less than $6$.
**Hint:** Count the total even sum outcomes out of $36$, then count how many of those sums are $2$ or $4$.
**Solution:**
**Answer:**
1. Let $A$ be an even sum ($n(A) = 18$) and $B$ be a sum less than $6$.
2. For sum to be both even and less than $6$, the sum can be $2$ or $4$, giving $B \cap A = \{(1,1), (1,3), (2,2), (3,1)\}$ so $n(B \cap A) = 4$.
3. Compute the conditional probability:
$$P(B \mid A) = \frac{4}{18} = \frac{2}{9}$$

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conditional-probability, dice, distinct-outcomes]
- **Source:** conditional-and-multiplication.md

**Front:** When two dice are thrown, it is known that the two appearing numbers are distinct. Find the probability that their sum is $6$.
**Hint:** Exclude the $6$ doublets from the $36$ total outcomes to find the reduced sample space size, then count distinct pairs summing to $6$.
**Solution:**
**Answer:**
1. Excluding $6$ doublets gives a reduced sample space size of $n(S') = 36 - 6 = 30$.
2. Distinct pairs summing to $6$ are $\{(1,5), (2,4), (4,2), (5,1)\}$, numbering $4$ outcomes.
3. The required probability is:
$$P = \frac{4}{30} = \frac{2}{15}$$

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conditional-probability, urn-model, without-replacement]
- **Source:** conditional-and-multiplication.md

**Front:** A jar contains $10$ white and $6$ blue balls. Two balls are drawn without replacement. Find the probability that the second ball is white given that the first ball is white.
**Hint:** After removing one white ball, count the remaining white balls and total balls in the jar.
**Solution:**
**Answer:**
1. Let $E_1$ be 1st ball white and $E_2$ be 2nd ball white. We need $P(E_2 \mid E_1) = \frac{P(E_1 \cap E_2)}{P(E_1)}$.
2. $P(E_1) = \frac{10}{16}$, and joint probability $P(E_1 \cap E_2) = \frac{10}{16} \times \frac{9}{15}$.
3. Dividing gives:
$$P(E_2 \mid E_1) = \frac{9}{15} = \frac{3}{5}$$

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [conditional-probability, independence, comparison]
- **Source:** conditional-and-multiplication.md

**Front:** Compare $P(A \mid B)$ and $P(A)$. What does it signify physically when $P(A \mid B) = P(A)$?
**Hint:** Think about whether knowing $B$ has any impact on the likelihood of $A$.
**Solution:**
**Answer:**
1. $P(A \mid B)$ is the updated probability of $A$ knowing $B$ occurred, whereas $P(A)$ is the unconditional (marginal) probability of $A$.
2. When $P(A \mid B) = P(A)$, knowing that $B$ occurred provides no additional information or restriction regarding the occurrence of $A$.
3. This equality is the defining characteristic of statistically independent events $A$ and $B$.

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [conditional-probability, common-mistakes, conceptual-trap]
- **Source:** conditional-and-multiplication.md

**Front:** Identify the common student error in evaluating $P(A \mid B)$ regarding the denominator and numerator terms.
**Hint:** Check whether $P(A)$ or $P(B)$ belongs in the denominator.
**Solution:**
**Answer:**
1. **Wrong:** Confusing $P(A \mid B)$ with $P(B \mid A)$ and dividing by $P(A)$ instead of $P(B)$.
2. **Right:** The conditioning event (the event that has *already* occurred, appearing after the vertical bar) **always** forms the denominator: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conditional-probability, axiomatic-properties, probability-space]
- **Source:** conditional-and-multiplication.md

**Front:** Prove that conditional probability satisfies the first probability axiom: for any event $A$, $0 \le P(A \mid B) \le 1$ (assuming $P(B) \neq 0$).
**Hint:** Use the fact that $0 \le P(A \cap B) \le P(B)$.
**Solution:**
**Answer:**
1. Since $A \cap B \subseteq B$, it follows that $0 \le P(A \cap B) \le P(B)$.
2. Dividing all terms by $P(B) > 0$:
$$0 \le \frac{P(A \cap B)}{P(B)} \le \frac{P(B)}{P(B)}$$
3. Therefore, $0 \le P(A \mid B) \le 1$.

## Card 14
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [conditional-probability, axiomatic-properties, certainty]
- **Source:** conditional-and-multiplication.md

**Front:** If $B$ is a subset of $A$ ($B \subseteq A$), what is the conditional probability $P(A \mid B)$?
**Hint:** If $B$ has occurred, what does that imply about $A$ if $B$ is completely contained within $A$?
**Solution:**
**Answer:**
1. When $B \subseteq A$, the intersection $A \cap B = B$.
2. Applying the conditional formula:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{P(B)}{P(B)} = 1$$
3. This makes intuitive sense because if $B$ happened and $B$ is a subset of $A$, $A$ is guaranteed to have occurred.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [conditional-probability, complement-law, formula]
- **Source:** conditional-and-multiplication.md

**Front:** Express the conditional probability of the complement event $P(A' \mid B)$ in terms of $P(A \mid B)$.
**Hint:** Use the identity $P(A' \cap B) = P(B) - P(A \cap B)$.
**Solution:**
**Answer:**
1. By definition, $P(A' \mid B) = \frac{P(A' \cap B)}{P(B)}$.
2. Since $A' \cap B = B \setminus (A \cap B)$, we have $P(A' \cap B) = P(B) - P(A \cap B)$.
3. Substituting and simplifying:
$$P(A' \mid B) = \frac{P(B) - P(A \cap B)}{P(B)} = 1 - \frac{P(A \cap B)}{P(B)} = 1 - P(A \mid B)$$

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conditional-probability, set-theory, probability-addition]
- **Source:** conditional-and-multiplication.md

**Front:** State and justify the conditional addition rule: $P(A \cup C \mid B) = P(A \mid B) + P(C \mid B)$ when $A$ and $C$ are mutually exclusive.
**Hint:** Expand the intersection over union and divide by $P(B)$.
**Solution:**
**Answer:**
1. By definition, $P(A \cup C \mid B) = \frac{P((A \cup C) \cap B)}{P(B)} = \frac{P((A \cap B) \cup (C \cap B))}{P(B)}$.
2. Since $A$ and $C$ are mutually exclusive, $A \cap C = \emptyset$, so $A \cap B$ and $C \cap B$ are also mutually exclusive.
3. Applying additivity:
$$P(A \mid B) + P(C \mid B) = \frac{P(A \cap B) + P(C \cap B)}{P(B)} = P(A \cup C \mid B)$$

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [conditional-probability, venn-diagram, visualization]
- **Source:** conditional-and-multiplication.md

**Front:** Describe how a Venn diagram visually represents conditional probability $P(A \mid B)$ within the sample space $\Omega$.
**Hint:** Focus on how the universal set shrinks to region $B$.
**Solution:**
**Answer:**
1. The sample space $\Omega$ is represented by a bounding box, with event $B$ forming a circular region inside it.
2. Event $A$ overlaps with $B$, creating an intersection region $A \cap B$.
3. Conditioning on $B$ visually blacks out or ignores everything outside circle $B$, transforming region $B$ into the new "whole," so $P(A \mid B)$ is the area fraction of $A \cap B$ relative to circle $B$.

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [conditional-probability, marginal-probability, comparison]
- **Source:** conditional-and-multiplication.md

**Front:** Can a conditional probability $P(A \mid B)$ ever be strictly greater than the unconditional probability $P(A)$? Give an intuitive example.
**Hint:** Think about pulling a specific card from a deck knowing a clue about its suit or rank.
**Solution:**
**Answer:**
1. Yes, $P(A \mid B)$ can be greater than, equal to, or less than $P(A)$.
2. For example, let $A$ be drawing an Ace from a deck ($P(A) = \frac{4}{52} = \frac{1}{13}$) and $B$ be drawing a Spade ($P(B) = \frac{1}{4}$).
3. Given $B$ (it's a spade), the probability it is an Ace becomes $P(A \mid B) = \frac{1}{13}$, which equals $P(A)$. However, if $B$ was "it is an Ace of Spades" or if we conditioned on drawing a face card given red suit, conditional probabilities shift significantly.

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [conditional-probability, logical-fallacy, trap]
- **Source:** conditional-and-multiplication.md

**Front:** Why is the statement "$P(A \mid B) = P(B \mid A)$ always true for any two events $A$ and $B$" logically incorrect?
**Hint:** Compare the denominators of $P(A \mid B)$ and $P(B \mid A)$ when $P(A) \neq P(B)$.
**Solution:**
**Answer:**
1. **Wrong:** Assuming conditional probabilities are symmetric.
2. **Right:** $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ while $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$.
3. Unless $P(A) = P(B)$ or $P(A \cap B) = 0$, these two quantities are generally unequal.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [conditional-probability, quiz-rephrase, practice]
- **Source:** conditional-and-multiplication.md

**Front:** [Quiz Anchor] If $P(A) = 0.4$, $P(B) = 0.5$, and $P(A \cup B) = 0.7$, calculate the conditional probability $P(A \mid B)$.
**Hint:** First use the addition theorem $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ to find $P(A \cap B)$.
**Solution:**
**Answer:**
1. Find the intersection using the addition formula:
$$P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0.4 + 0.5 - 0.7 = 0.2$$
2. Apply the conditional probability formula:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{0.2}{0.5} = \frac{2}{5} = 0.4$$
