---
deckId: "jee-mathematics-probability-bayes-theorem-deck-02"
lessonId: "jee-mathematics-probability-bayes-theorem"
title: "Bayes Theorem Deck 2: Multi-Source Applications, Tests, and Transfers"
subject: "Mathematics"
chapter: "Probability"
description: "Advanced applications including multi-bag urn transfers, factory manufacturing quotas, test-knowledge exams, and trap analysis."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [bayes-theorem, multi-source, posterior]
- **Source:** bayes-theorem.md

**Front:**
In multi-source problems like factory machine production shares, what role do the machine output percentages play in Bayes' Theorem?

**Hint:**
They serve as the prior probabilities $P(B_i)$ for each manufacturing source.

**Solution:**
**Answer:**
1. They act as the prior probabilities $P(B_1), P(B_2), \dots, P(B_n)$ of a randomly selected item originating from each machine.
2. They must sum to $1$ ($100\%$) to satisfy the partition exhaustiveness condition.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [bayes-theorem, conditional-probability, multiple-events]
- **Source:** bayes-theorem.md

**Front:**
How do you compute the conditional defect probability $P(E \mid B_i)$ when a machine produces a known percentage of defective items?

**Hint:**
Convert the given defective percentage into a decimal or fraction.

**Solution:**
**Answer:**
1. If machine $B_i$ produces $k\%$ defective bolts, then $P(E \mid B_i) = \frac{k}{100}$.
2. The non-defective (good) probability is its complement: $P(E' \mid B_i) = 1 - \frac{k}{100}$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [bayes-theorem, urn-transfer, derivation]
- **Source:** bayes-theorem.md

**Front:**
When balls are transferred between two urns/bags prior to a final draw, how do you set up the mutually exclusive cases for the first transfer?

**Hint:**
Consider the possible compositions of transferred subsets (e.g., all green vs. one red and several green).

**Solution:**
**Answer:**
1. Identify all possible compositions of the transferred batch that respect the source urn's contents.
2. Let each composition represent a partition event $E_1, E_2, \dots$, and compute its probability using combination formulas ($\text{e.g., } {}^nC_r$).

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [bayes-theorem, bags, urns]
- **Source:** bayes-theorem.md

**Front:**
Bag $A$ has $2W, 3R$ balls and Bag $B$ has $4W, 5R$ balls. A bag is chosen at random and a ball drawn is found to be red ($E$). What are the prior probabilities $P(E_1)$ and $P(E_2)$?

**Hint:**
Both bags are equally likely to be selected.

**Solution:**
**Answer:**
1. $P(E_1)$ (choosing Bag $A$) = $\frac{1}{2}$.
2. $P(E_2)$ (choosing Bag $B$) = $\frac{1}{2}$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [bayes-theorem, bags, red-ball]
- **Source:** bayes-theorem.md

**Front:**
For Bag $A$ ($2W, 3R$) and Bag $B$ ($4W, 5R$), find the conditional probabilities $P(E \mid E_1)$ and $P(E \mid E_2)$ of drawing a red ball from each bag.

**Hint:**
Total balls in Bag $A$ is $5$; total balls in Bag $B$ is $9$.

**Solution:**
**Answer:**
1. $P(E \mid E_1) = \frac{3}{2+3} = \frac{3}{5}$.
2. $P(E \mid E_2) = \frac{5}{4+5} = \frac{5}{9}$.

---

## Card 6
- **Type:** application
- **Difficulty:** hard
- **Tags:** [bayes-theorem, bags, posterior]
- **Source:** bayes-theorem.md

**Front:**
Using Bag $A$ ($2W, 3R$) and Bag $B$ ($4W, 5R$), calculate the posterior probability $P(E_2 \mid E)$ that the red ball came from Bag $B$.

**Hint:**
Evaluate $\frac{\frac{1}{2} \times \frac{5}{9}}{\frac{1}{2} \times \frac{3}{5} + \frac{1}{2} \times \frac{5}{9}}$.

**Solution:**
**Answer:**
1. Numerator: $\frac{1}{2} \times \frac{5}{9} = \frac{5}{18}$.
2. Denominator: $\frac{3}{10} + \frac{5}{18} = \frac{27 + 25}{90} = \frac{52}{90} = \frac{26}{45}$.
3. $P(E_2 \mid E) = \frac{5/18}{52/90} = \frac{5}{18} \times \frac{90}{52} = \frac{25}{52}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [bayes-theorem, factory, machines]
- **Source:** bayes-theorem.md

**Front:**
Machines $A, B, C$ produce $25\%, 35\%, 40\%$ of bolts with defective rates $5\%, 4\%, 2\%$. What is the total probability $P(E)$ of drawing a defective bolt?

**Hint:**
Sum $P(B_j)P(E \mid B_j)$ for all three machines.

**Solution:**
**Answer:**
1. $P(E) = (0.25 \times 0.05) + (0.35 \times 0.04) + (0.40 \times 0.02)$.
2. $P(E) = 0.0125 + 0.0140 + 0.0080 = 0.0345 = \frac{69}{2000}$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [bayes-theorem, factory, posterior]
- **Source:** bayes-theorem.md

**Front:**
For the three-machine factory problem ($A: 25\%, B: 35\%, C: 40\%$ with defect rates $5\%, 4\%, 2\%$), find the posterior probability $P(B_2 \mid E)$ that a defective bolt came from machine $B$.

**Hint:**
Divide machine $B$'s joint defective probability $0.0140$ by total defective probability $0.0345$.

**Solution:**
**Answer:**
1. Joint defective for $B$: $0.35 \times 0.04 = 0.0140$.
2. Total defective: $0.0345$.
3. $P(B_2 \mid E) = \frac{0.0140}{0.0345} = \frac{140}{345} = \frac{28}{69}$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [bayes-theorem, exam-knowledge, student-test]
- **Source:** bayes-theorem.md

**Front:**
In an MCQ test with $4$ choices, a student guesses ($A_1$), copies ($A_2$), or knows ($A_3$) with $P(A_1)=1/3$, $P(A_2)=1/6$. Find the prior probability $P(A_3)$ that the student knew the answer.

**Hint:**
Use exhaustiveness: $P(A_1) + P(A_2) + P(A_3) = 1$.

**Solution:**
**Answer:**
1. $\sum P(A_j) = 1 \implies \frac{1}{3} + \frac{1}{6} + P(A_3) = 1$.
2. $\frac{1}{2} + P(A_3) = 1 \implies P(A_3) = \frac{1}{2}$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [bayes-theorem, exam-knowledge, posterior]
- **Source:** bayes-theorem.md

**Front:**
With $P(A_1)=1/3, P(A_2)=1/6, P(A_3)=1/2$ and correct answer probabilities $1/4, 1/8, 1$ for guessing, copying, knowing, calculate $P(A_3 \mid A)$ (knowing given correct).

**Hint:**
Denominator is $\frac{1}{3}\left(\frac{1}{4}\right) + \frac{1}{6}\left(\frac{1}{8}\right) + \frac{1}{2}(1) = \frac{29}{48}$.

**Solution:**
**Answer:**
1. Numerator (knowing correct): $\frac{1}{2} \times 1 = \frac{1}{2}$.
2. Denominator: $\frac{1}{12} + \frac{1}{48} + \frac{1}{2} = \frac{4 + 1 + 24}{48} = \frac{29}{48}$.
3. $P(A_3 \mid A) = \frac{1/2}{29/48} = \frac{24}{29}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [bayes-theorem, ball-transfer, urns]
- **Source:** bayes-theorem.md

**Front:**
Bag $A$ has $1R, 9G$ and Bag $B$ has $10G$. $9$ balls transfer $A \to B$, then $9$ balls transfer $B \to A$. What is the probability of Case 1 ($9G$ transferred initially) yielding red in Bag $A$ at the end?

**Hint:**
In Case 1, Bag $A$ retains its single red ball, and transferring $9G$ back is certain.

**Solution:**
**Answer:**
1. Probability of transferring $9G$ from $A$ to $B$: $\frac{{}^9C_9}{{}^{10}C_9} = \frac{1}{10}$.
2. Probability of red staying in Bag $A$ (it was never moved): $1$.
3. Joint probability for Case 1: $\frac{1}{10} \times 1 = \frac{1}{10}$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [bayes-theorem, ball-transfer, urns]
- **Source:** bayes-theorem.md

**Front:**
For the same $9$-ball transfer problem between Bag $A$ ($1R, 9G$) and Bag $B$, what is the joint probability of Case 2 ($1R+8G$ transferred $A \to B$, and then $1R+8G$ transferred back $B \to A$) maintaining red in Bag $A$?

**Hint:**
Multiply $\frac{{}^9C_8 \times {}^1C_1}{{}^{10}C_9}$ by the return transfer probability $\frac{{}^{18}C_8 \times {}^1C_1}{{}^{19}C_9}$.

**Solution:**
**Answer:**
1. $A \to B$ transfer of $1R+8G$: $\frac{9}{10}$.
2. $B \to A$ return of $1R+8G$: $\frac{{}^{18}C_8}{{}^{19}C_9} = \frac{9}{19}$.
3. Joint probability: $\frac{9}{10} \times \frac{9}{19} = \frac{81}{190}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [bayes-theorem, equal-vs-unequal, comparison]
- **Source:** bayes-theorem.md

**Front:**
Compare how calculation complexity changes between equal prior problems (e.g., standard fair coin boxes) and unequal prior problems (e.g., factory production shares).

**Hint:**
Look at whether prior terms $P(B_i)$ cancel out or must be explicitly computed in every term.

**Solution:**
**Answer:**
1. **Equal priors:** $P(B_i)$ are identical and cancel out from numerators and denominators if every box has the same number of items.
2. **Unequal priors:** $P(B_i)$ scale each branch differently and must be explicitly retained and multiplied in both numerator and denominator sums.

---

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [bayes-theorem, single-stage-vs-multi-stage, comparison]
- **Source:** bayes-theorem.md

**Front:**
Contrast single-stage updating (like drawing once from an urn) with multi-stage updating (like iterative transfers or sequential coin tosses) using Bayes' Theorem.

**Hint:**
Consider whether the posterior probability from step 1 becomes the prior probability for step 2.

**Solution:**
**Answer:**
1. **Single-stage:** Applies Bayes' theorem once using initial priors and single-step conditional likelihoods.
2. **Multi-stage:** Posterior probabilities computed after observing evidence in stage 1 naturally become the updated prior probabilities for sequential updates in stage 2.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [bayes-theorem, trap, combination-coefficients]
- **Source:** bayes-theorem.md

**Front:**
**Trap:** When computing probabilities for ball transfers involving combinations like ${}^9C_8 \times {}^1C_1$, what common combinatorial counting error do students make?

**Hint:**
Check whether hypergeometric denominators account for total available balls correctly.

**Solution:**
**Answer:**
1. Forgetting to divide by the total selection denominator (e.g., ${}^{10}C_9$ or ${}^{19}C_9$).
2. Mixing up combinations with permutations or miscounting the number of target items in the urn.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [bayes-theorem, trap, percentage-decimal]
- **Source:** bayes-theorem.md

**Front:**
**Trap:** A problem states machine defect rates are $5\%, 4\%, 2\%$. A student substitutes $5, 4, 2$ directly into Bayes' formula instead of $0.05, 0.04, 0.02$. Why does this distort the answer?

**Hint:**
Check if the denominator and numerator scale uniformly by $100$.

**Solution:**
**Answer:**
1. Substituting whole percentages instead of decimals changes the relative scale unless priors are also expressed in matching percentage units.
2. Mixing percentages ($25\%$) with raw integers ($5$) destroys probability normalization ($P \le 1$).

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [bayes-theorem, visualization, transfer-diagram]
- **Source:** bayes-theorem.md

**Front:**
How does visualizing a multi-bag transfer process as a branching tree help identify mutually exclusive cases $E_1$ and $E_2$?

**Hint:**
Each branch represents a distinct composition of balls transferred between bags.

**Solution:**
**Answer:**
1. Each branch at node 1 corresponds to a distinct transfer composition (e.g., all green vs. one red).
2. Sub-branches at node 2 represent the return transfer outcomes, ensuring complete coverage and mutual exclusivity without double counting.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [bayes-theorem, self-test, factory-problem]
- **Source:** bayes-theorem.md

**Front:**
In a factory, machines $1, 2, 3$ produce $30\%, 50\%, 20\%$ of items with $1\%, 2\%, 3\%$ defect rates. What is the denominator sum in Bayes' theorem for finding $P(M_2 \mid \text{defective})$?

**Hint:**
Compute $(0.30 \times 0.01) + (0.50 \times 0.02) + (0.20 \times 0.03)$.

**Solution:**
**Answer:**
1. Term 1: $0.30 \times 0.01 = 0.0030$.
2. Term 2: $0.50 \times 0.02 = 0.0100$.
3. Term 3: $0.20 \times 0.03 = 0.0060$.
4. Denominator sum: $0.0030 + 0.0100 + 0.0060 = 0.0190$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [bayes-theorem, self-test, transfer-posterior]
- **Source:** bayes-theorem.md

**Front:**
In the 9-ball transfer problem (Bag $A$ has $1R, 9G$, Bag $B$ has $10G$), the total probability that the red ball is in Bag $A$ at the end is $10/19$. If the red ball is found in Bag $A$, what is the posterior probability that it never left Bag $A$?

**Hint:**
Divide Case 1 probability ($1/10$) by total probability ($10/19$).

**Solution:**
**Answer:**
1. $P(E_1 \cap F) = \frac{1}{10}$.
2. $P(F) = \frac{10}{19}$.
3. $P(E_1 \mid F) = \frac{1/10}{10/19} = \frac{19}{100}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [bayes-theorem, self-test, comprehensive]
- **Source:** bayes-theorem.md

**Front:**
A test examinee guesses, copies, or knows with priors $1/3, 1/6, 1/2$. If correct answer probabilities are $1/4, 1/8, 1$, what is the probability that he guessed given that he answered correctly?

**Hint:**
Compute numerator $P(A_1)P(A \mid A_1) = \frac{1}{3} \times \frac{1}{4} = \frac{1}{12}$ and divide by total $29/48$.

**Solution:**
**Answer:**
1. Numerator (guessing correct): $\frac{1}{3} \times \frac{1}{4} = \frac{1}{12} = \frac{4}{48}$.
2. Denominator: $\frac{29}{48}$.
3. $P(A_1 \mid A) = \frac{4/48}{29/48} = \frac{4}{29}$.
