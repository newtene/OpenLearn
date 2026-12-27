---
deckId: "jee-mathematics-sets-and-relations-equivalence-relations-deck-01"
lessonId: "jee-mathematics-sets-and-relations-equivalence-relations"
title: "Equivalence Relations Flashcards Deck 1"
subject: "Mathematics"
chapter: "Sets and Relations"
description: "Core definitions, reflexive/symmetric/transitive properties, divisibility relations, Cartesian product relations, and JEE traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equivalence-relations, definition, basics]
- **Source:** equivalence-relations.md

**Front:**
What are the three fundamental properties that a relation $R$ on a non-empty set $A$ must satisfy simultaneously to be classified as an **equivalence relation**?

**Hint:**
Think about how an element relates to itself, how related elements behave when their order is reversed, and how a chain of two relations connects the endpoints.

**Solution:**
**Answer:**
1. **Reflexive:** $(a, a) \in R$ for all $a \in A$.
2. **Symmetric:** $(a, b) \in R \Rightarrow (b, a) \in R$ for all $a, b \in A$.
3. **Transitive:** $(a, b) \in R$ and $(b, c) \in R \Rightarrow (a, c) \in R$ for all $a, b, c \in A$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [reflexive-relation, definition, properties]
- **Source:** equivalence-relations.md

**Front:**
State the exact mathematical condition and quantifier required for a relation $R$ on a set $A$ to be **reflexive**.

**Hint:**
Every single element in set $A$ must be paired with itself.

**Solution:**
**Answer:**
1. Condition: $(a, a) \in R$ (or $a R a$).
2. Quantifier: For **all** $a \in A$.
3. No element in $A$ can be omitted from having its self-pair in $R$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [symmetric-relation, definition, properties]
- **Source:** equivalence-relations.md

**Front:**
State the exact logical condition for a relation $R$ on a set $A$ to be **symmetric**.

**Hint:**
If the ordered pair $(a, b)$ is present, what other pair must also be present?

**Solution:**
**Answer:**
1. Condition: $(a, b) \in R \Rightarrow (b, a) \in R$.
2. Quantifier: For all $a, b \in A$.
3. Reversing the order of any valid related pair must yield another valid pair in $R$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transitive-relation, definition, properties]
- **Source:** equivalence-relations.md

**Front:**
State the exact logical condition for a relation $R$ on a set $A$ to be **transitive**.

**Hint:**
Think of a chain: if $a$ relates to $b$, and $b$ relates to $c$, what must relate to what?

**Solution:**
**Answer:**
1. Condition: If $(a, b) \in R$ and $(b, c) \in R$, then $(a, c) \in R$.
2. Quantifier: For all $a, b, c \in A$.
3. The intermediate element $b$ bridges the connection between $a$ and $c$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [divisibility, equivalence-relations, integers]
- **Source:** equivalence-relations.md

**Asset:** assets/parallel-lines-notation-svg.webp

**Front:**
For the geometric relation "is parallel to" ($\parallel$) on the set $L$ of all straight lines in a plane, prove that **reflexivity** holds.

**Hint:**
Consider whether any straight line in a plane is parallel to itself.

**Solution:**
**Answer:**
1. Let $l_1 \in L$ be any arbitrary straight line in the plane.
2. By definition of parallelism, every line is parallel to itself ($l_1 \parallel l_1$).
3. Therefore, $(l_1, l_1) \in R$, proving that the relation is **reflexive**.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [divisibility, integers, proof]
- **Source:** equivalence-relations.md

**Front:**
When proving that the divisibility relation $x - y = np$ ($n$ is a fixed integer) is **symmetric** on $\mathbb{Z}$, how do you express the integer multiplier for $y - x$?

**Hint:**
If $x - y = np$ for some integer $p$, what happens when you multiply both sides by $-1$?

**Solution:**
**Answer:**
1. Start with $x - y = np$ for some $p \in \mathbb{Z}$.
2. Multiply both sides by $-1$: $y - x = n(-p)$.
3. Since $p \in \mathbb{Z}$, its negation $-p$ is also an integer in $\mathbb{Z}$. Thus $y - x$ is divisible by $n$, proving symmetry.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [properties, equivalence-relations, counterexample]
- **Source:** equivalence-relations.md

**Front:**
Does a relation that is both **symmetric and transitive** automatically imply that it is **reflexive**? Justify your answer.

**Hint:**
Think about an element in set $A$ that appears in no ordered pairs of $R$. Does conditional logic force its self-pair to exist?

**Solution:**
**Answer:**
1. **No**, symmetry and transitivity do not imply reflexivity.
2. Reason: Symmetry and transitivity are conditional statements ("if $(a, b) \in R$, then...").
3. If an element $a \in A$ is completely unlinked to any element in $R$, the conditional checks never trigger for $a$, leaving $(a, a) \notin R$ (violating reflexivity).

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, natural-numbers, divisibility]
- **Source:** equivalence-relations.md

**Front:**
When testing divisibility by $5$ on the set of natural numbers $\mathbb{N}$ where $x - y = 5p$, what is a common mistake regarding the set membership of the multiplier $p$, and what is the correct set for $p$?

**Hint:**
Can $x - y$ be zero or negative for elements in $\mathbb{N}$? What kind of number must $p$ be?

**Solution:**
**Answer:**
1. **Trap:** Assuming $p$ must belong to natural numbers $\mathbb{N}$.
2. **Correction:** Even though $x, y \in \mathbb{N}$, their difference $x - y$ can be $0$ (when $x = y$) or negative (when $x < y$, e.g., $2 - 7 = 5(-1)$).
3. Therefore, the multiplier $p$ must belong to the set of **integers $\mathbb{Z}$**, not $\mathbb{N}$.

---

## Card 9
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometry, triangles, equivalence-relations]
- **Source:** equivalence-relations.md

**Asset:** assets/congruent-triangles-svg.webp

**Front:**
On the set $S$ of all triangles in a plane, explain why the relation "is congruent to" ($\Delta_1 \cong \Delta_2$) satisfies **transitivity**.

**Hint:**
Use the fundamental geometric property of triangle congruence when matching three triangles $\Delta_1, \Delta_2, \Delta_3$.

**Solution:**
**Answer:**
1. Suppose $\Delta_1 \cong \Delta_2$ and $\Delta_2 \cong \Delta_3$.
2. Geometric congruence means identical shape and size.
3. If $\Delta_1$ matches $\Delta_2$ in all side lengths and angles, and $\Delta_2$ matches $\Delta_3$, then $\Delta_1$ must match $\Delta_3$ ($\Delta_1 \cong \Delta_3$). Hence transitivity holds.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [real-numbers, absolute-value, equivalence-relations]
- **Source:** equivalence-relations.md

**Front:**
On the set of real numbers $\mathbb{R}$, determine whether the relation $R$ defined by $a R b \iff |a| = |b|$ is an equivalence relation, and briefly justify.

**Hint:**
Check $|a| = |a|$, symmetry of equality, and transitivity of equality for absolute values.

**Solution:**
**Answer:**
1. **Reflexive:** $|a| = |a|$ is always true for any $a \in \mathbb{R}$.
2. **Symmetric:** If $|a| = |b|$, then $|b| = |a|$.
3. **Transitive:** If $|a| = |b|$ and $|b| = |c|$, then $|a| = |c|$.
4. Since all three hold, it **is** an equivalence relation.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [cartesian-product, natural-numbers, transitivity]
- **Source:** equivalence-relations.md

**Front:**
In the relation on $\mathbb{N} \times \mathbb{N}$ defined by $(a, b) R (c, d) \iff ad = bc$, set up the algebraic equations for transitivity given $(x_1, y_1) R (x_2, y_2)$ and $(x_2, y_2) R (x_3, y_3)$.

**Hint:**
Write out the cross-multiplication equations for both pairs and express $x_2$ in terms of the other variables.

**Solution:**
**Answer:**
1. First pair relation gives: $x_1 y_2 = y_1 x_2 \quad \text{--- (1)}$
2. Second pair relation gives: $x_2 y_3 = y_2 x_3 \quad \text{--- (2)}$
3. Since $y_3 \in \mathbb{N}$ ($y_3 \neq 0$), from (2) we get $x_2 = \frac{y_2 x_3}{y_3}$. Substituting this into (1) yields the transition step.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [cartesian-product, natural-numbers, proof]
- **Source:** equivalence-relations.md

**Front:**
Continuing from Card 11, complete the cancellation step in $\mathbb{N} \times \mathbb{N}$ to prove $(x_1, y_1) R (x_3, y_3)$. Why is division by $y_2$ valid?

**Hint:**
Look at $x_1 y_2 = y_1 \left(\frac{y_2 x_3}{y_3}\right)$. What can you cancel from both sides because elements are in $\mathbb{N}$?

**Solution:**
**Answer:**
1. Equation after substitution: $x_1 y_2 = \frac{y_1 y_2 x_3}{y_3}$.
2. Multiply both sides by $y_3$: $x_1 y_2 y_3 = y_1 y_2 x_3$.
3. Since $y_2 \in \mathbb{N}$, $y_2 \neq 0$, so we can safely divide both sides by $y_2$ to get $x_1 y_3 = y_1 x_3$.
4. This gives $(x_1, y_1) R (x_3, y_3)$, proving transitivity.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inequality, real-numbers, properties]
- **Source:** equivalence-relations.md

**Front:**
Compare the relations $a R b \iff a \geq b$ and $a R b \iff |a| = |b|$ on $\mathbb{R}$ with respect to **symmetry**. Which one is symmetric and why?

**Hint:**
Test $3 \geq 2$ versus $2 \geq 3$, and compare with $|-3| = |3|$.

**Solution:**
**Answer:**
1. $a \geq b$ is **not symmetric**: $3 \geq 2$ is true, but $2 \geq 3$ is false.
2. $|a| = |b|$ **is symmetric**: If $|a| = |b|$, then immediately $|b| = |a|$. Equality of absolute values is bidirectional.

---

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [identity-relation, equivalence-relations, terminology]
- **Source:** equivalence-relations.md

**Front:**
What is the difference between an **identity relation** $I_A$ on a set $A$ and a general **reflexive relation** on $A$?

**Hint:**
Think about whether off-diagonal pairs $(a, b)$ where $a \neq b$ are allowed in each type of relation.

**Solution:**
**Answer:**
1. **Identity Relation $I_A$:** Contains **only** self-pairs $\{(a, a) : a \in A\}$ with zero off-diagonal elements.
2. **Reflexive Relation:** Must contain all self-pairs $(a, a)$ for every $a \in A$, but **may also** contain additional ordered pairs $(a, b)$ where $a \neq b$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, symmetry, inequality]
- **Source:** equivalence-relations.md

**Front:**
Why does the relation $a R b \iff a \geq b$ on $\mathbb{R}$ fail the symmetry test even though $a \geq a$ holds when $a = b$?

**Hint:**
Does symmetry require a property to hold for *some* pairs or *all* pairs in the relation?

**Solution:**
**Answer:**
1. Trap: Thinking that because $a \geq a$ is symmetric, the whole relation is symmetric.
2. Correction: Symmetry requires $(a, b) \in R \Rightarrow (b, a) \in R$ for **all** pairs in $R$. While $a = b$ is symmetric, pairs where $a > b$ (e.g., $5 \geq 3$) fail because $3 \geq 5$ is false.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [divisibility, congruence, integer-multiples]
- **Source:** equivalence-relations.md

**Front:**
Write the algebraic equation representing the statement "$x - y$ is divisible by $n$" for integers $x, y, n$, specifying the domain of the multiplier.

**Hint:**
Divisibility means the remainder is zero, so $x - y$ is an integer multiple of $n$.

**Solution:**
**Answer:**
1. Equation: $x - y = np$
2. Domain: $x, y, n \in \mathbb{Z}$ (with $n \neq 0$), and multiplier $p \in \mathbb{Z}$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [finite-sets, testing-properties, relations]
- **Source:** equivalence-relations.md

**Front:**
Given a finite set $A = \{1, 2, 3\}$ and relation $R = \{(1, 1), (2, 2)\}$, is $R$ **transitive**? Explain briefly.

**Hint:**
Check if there are any chained pairs $(a, b)$ and $(b, c)$ that demand a missing $(a, c)$ pair.

**Solution:**
**Answer:**
1. **Yes**, $R$ is transitive.
2. Reason: There are no chains of the form $(1, 2)$ and $(2, 3)$ present. The only pairs are $(1, 1)$ and $(2, 2)$, which vacuously satisfy transitivity since $(1, 1)$ combined with $(1, 1)$ gives $(1, 1) \in R$.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [divisibility, transitivity, proof-steps]
- **Source:** equivalence-relations.md

**Front:**
When proving **transitivity** for the divisibility relation $x - y = np$ and $y - z = nq$, how do you combine the two equations to show $(x - z)$ is divisible by $n$?

**Hint:**
Add the two equations together and factor out $n$.

**Solution:**
**Answer:**
1. Given: $x - y = np$ and $y - z = nq$ for $p, q \in \mathbb{Z}$.
2. Add equations: $(x - y) + (y - z) = np + nq$.
3. Simplify left side and factor right side: $x - z = n(p + q)$.
4. Since $p, q \in \mathbb{Z}$, $p + q \in \mathbb{Z}$, proving $x - z$ is a multiple of $n$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometry, parallel-lines, equivalence-relations]
- **Source:** equivalence-relations.md

**Asset:** assets/parallel-lines-notation-svg.webp

**Front:**
Based on the geometric properties of parallel lines in a plane ($l_1 \parallel l_2$), why does **symmetry** hold for the relation?

**Hint:**
If line $l_1$ is parallel to line $l_2$, what is the geometric relationship of $l_2$ to $l_1$?

**Solution:**
**Answer:**
1. Suppose line $l_1$ is parallel to line $l_2$ ($l_1 \parallel l_2$).
2. By the symmetric nature of Euclidean parallel lines, if $l_1$ never intersects $l_2$, then $l_2$ also never intersects $l_1$.
3. Therefore, $l_2 \parallel l_1$, satisfying symmetry.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [cartesian-product, transitivity, problem-solving]
- **Source:** equivalence-relations.quiz.json

**Front:**
Let $R$ be a relation on $\mathbb{N} \times \mathbb{N}$ defined by $(a, b) R (c, d) \iff ad = bc$. If $(3, 4) R (x, 12)$ and $(x, 12) R (15, y)$, find the values of $x$ and $y$.

**Hint:**
Use cross-multiplication on the first relation to solve for $x$, then use transitivity / the second relation to solve for $y$.

**Solution:**
**Answer:**
1. From $(3, 4) R (x, 12)$: $3 \times 12 = 4x \Rightarrow 36 = 4x \Rightarrow x = 9$.
2. From $(x, 12) R (15, y)$ with $x = 9$: $9y = 12 \times 15 = 180 \Rightarrow y = \frac{180}{9} = 20$.
3. Final values: $x = 9, y = 20$ (and $x + y = 29$).
