---
deckId: "jee-mathematics-sets-and-relations-types-of-relations-deck-01"
lessonId: "jee-mathematics-sets-and-relations-types-of-relations"
title: "Types of Relations: Definitions, Reflexive, Symmetric & Transitive"
subject: "Mathematics"
chapter: "Sets and Relations"
description: "Core flashcards covering void, universal, identity, reflexive, symmetric, and transitive relations with JEE examples and traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [relations, void-relation, definitions]
- **Source:** lesson notes section 1

**Front:** What is a void (empty) relation on a set $A$? Give its mathematical definition as a subset of $A \times A$.

**Hint:** Think about the subset relationship involving the empty set and the Cartesian product $A \times A$.

**Solution:**
**Answer:** A relation $R$ on a set $A$ is called a void or empty relation if no pair of elements in $A$ satisfies the relation rule. Mathematically, $R = \emptyset \subseteq A \times A$.

---

## Card 2
- **Type:** application
- **Difficulty:** easy
- **Tags:** [relations, void-relation, finite-sets]
- **Source:** lesson notes Example 1

**Front:** Let $A = \{1, 2, 3\}$. Why is the relation $R = \{(a, b) \in A \times A : a - b = 10\}$ a void relation?

**Hint:** Calculate the maximum possible difference $a - b$ for $a, b \in \{1, 2, 3\}$.

**Solution:**
**Answer:** 
1. The largest element in $A$ is $3$ and the smallest is $1$, so the maximum possible value of $a - b$ is $3 - 1 = 2$.
2. Since $2 < 10$, no ordered pair in $A \times A$ satisfies $a - b = 10$.
3. Thus $R = \emptyset$, making it a void relation.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [relations, universal-relation, definitions]
- **Source:** lesson notes section 2

**Front:** Define the universal relation on a set $A$ in terms of the Cartesian product $A \times A$.

**Hint:** Consider the largest possible subset of $A \times A$.

**Solution:**
**Answer:** A relation $R$ on a set $A$ is called a universal relation if every element of $A$ is related to every element of $A$. Mathematically, $R = A \times A$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [relations, universal-relation, real-numbers]
- **Source:** lesson notes Example 2

**Front:** Let $A = \{1, 2, 3\}$. Show that the relation $R = \{(a, b) \in A \times A : |a - b| \ge 0\}$ is the universal relation on $A$.

**Hint:** Recall the fundamental property of absolute values for real numbers.

**Solution:**
**Answer:**
1. For any real numbers $a$ and $b$, the absolute value $|a - b|$ is always non-negative ($|a - b| \ge 0$).
2. This condition holds true for all $3 \times 3 = 9$ ordered pairs in $A \times A$.
3. Therefore, $R = A \times A$, which is the universal relation.

---

## Card 5
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [relations, identity-relation, definitions]
- **Source:** lesson notes section 3

**Front:** What are the two simultaneous conditions required for a relation $R$ on a set $A$ to be an identity relation $I_A$?

**Hint:** Think about elements being paired with themselves versus other elements.

**Solution:**
**Answer:**
1. Every element $a \in A$ must have its self-pair $(a, a) \in I_A$.
2. No off-diagonal pair $(a, b)$ with $a \neq b$ can belong to $I_A$ (every element is related to itself only).

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [relations, identity-relation, reflexive-relation]
- **Source:** lesson notes section 3 & 4

**Front:** What is the key distinction between an identity relation and a reflexive relation on a set $A$?

**Hint:** Consider whether off-diagonal pairs $(a, b)$ with $a \neq b$ are allowed.

**Solution:**
**Answer:**
1. An identity relation requires every element to be related to *itself only* (no extra pairs allowed).
2. A reflexive relation requires every element to be related to *itself*, but *allows* extra pairs $(a, b)$ where $a \neq b$.
3. Thus, every identity relation is reflexive, but not every reflexive relation is an identity relation.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [relations, identity-relation, finite-sets]
- **Source:** lesson notes Example 3

**Front:** On $A = \{1, 2, 3\}$, determine if $R_2 = \{(1, 1), (2, 2), (3, 3), (1, 3)\}$ is an identity relation.

**Hint:** Check both requirements of the identity relation.

**Solution:**
**Answer:**
1. All diagonal pairs $(1, 1), (2, 2), (3, 3)$ are present in $R_2$.
2. However, the off-diagonal pair $(1, 3)$ is also present, violating the "itself only" requirement.
3. Therefore, $R_2$ is **not** an identity relation.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [relations, reflexive-relation, definitions]
- **Source:** lesson notes section 4

**Front:** State the formal mathematical condition for a relation $R$ on a set $A$ to be reflexive.

**Hint:** Involves $(a, a)$ for all $a \in A$.

**Solution:**
**Answer:** A relation $R$ on a set $A$ is reflexive if $(a, a) \in R$ for every element $a \in A$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [relations, reflexive-relation, real-numbers]
- **Source:** lesson notes Example 5

**Front:** Is the relation $R$ defined on the set of real numbers $\mathbb{R}$ by $a R b \iff a \ge b$ reflexive? Explain in one step.

**Hint:** Test if $a \ge a$ holds for all real numbers $a$.

**Solution:**
**Answer:**
1. Substituting $b = a$ into the definition gives $a \ge a$.
2. Since $a = a$ is universally true for all $a \in \mathbb{R}$, $(a, a) \in R$ holds for all $a$.
3. Hence, $R$ is reflexive.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [relations, symmetric-relation, definitions]
- **Source:** lesson notes section 5

**Front:** Write the conditional logic statement that defines a symmetric relation $R$ on a set $A$.

**Hint:** If $(a, b)$ is in $R$, what must also be in $R$?

**Solution:**
**Answer:** A relation $R$ on a set $A$ is symmetric if for all $a, b \in A$:
$$(a, b) \in R \implies (b, a) \in R$$

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [relations, symmetric-relation, geometry]
- **Source:** lesson notes Example 6

**Front:** Let $L$ be the set of all lines in a plane. Prove that the perpendicularity relation $(x, y) \in R \iff x \perp y$ is symmetric.

**Hint:** If line $x$ is perpendicular to line $y$, what is the geometric relationship of $y$ to $x$?

**Solution:**
**Answer:**
1. Assume $(x, y) \in R$, which means line $x$ is perpendicular to line $y$ ($x \perp y$).
2. By geometric symmetry, if $x$ is perpendicular to $y$, then $y$ is also perpendicular to $x$ ($y \perp x$).
3. Thus $(y, x) \in R$, proving the relation is symmetric.

---

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [relations, transitive-relation, definitions]
- **Source:** lesson notes section 6

**Front:** State the conditional logic statement defining a transitive relation $R$ on a set $A$.

**Hint:** Involves three elements $a, b, c \in A$ forming a chain.

**Solution:**
**Answer:** A relation $R$ on a set $A$ is transitive if for all $a, b, c \in A$:
$$(a, b) \in R \text{ and } (b, c) \in R \implies (a, c) \in R$$

---

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [relations, transitive-relation, natural-numbers]
- **Source:** lesson notes Example 8

**Front:** Show that the "less than" relation $x R y \iff x < y$ on the set of natural numbers $\mathbb{N}$ is transitive.

**Hint:** Use the transitive property of inequalities.

**Solution:**
**Answer:**
1. Let $x, y, z \in \mathbb{N}$ such that $x < y$ and $y < z$.
2. By the order property of natural numbers, combining $x < y$ and $y < z$ yields $x < z$.
3. Since $x < z$ translates to $(x, z) \in R$, the relation is transitive.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [relations, transitive-relation, geometry]
- **Source:** lesson notes Example 9

**Front:** Let $L$ be the set of lines in a plane. Show that the parallelism relation $\ell_1 \parallel \ell_2$ is transitive.

**Hint:** Consider two lines both parallel to a third line.

**Solution:**
**Answer:**
1. Suppose $\ell_1 \parallel \ell_2$ and $\ell_2 \parallel \ell_3$.
2. By Euclidean geometry, two lines parallel to the same straight line are parallel to each other, so $\ell_1 \parallel \ell_3$.
3. Therefore, $(\ell_1, \ell_3) \in R$, proving transitivity.

---

## Card 15
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [relations, asymmetric-relation, antisymmetric-relation]
- **Source:** lesson notes section 7 & 8

**Front:** What is the fundamental difference between an asymmetric relation and an antisymmetric relation regarding self-pairs $(a, a)$?

**Hint:** Can an asymmetric relation contain self-loops? What about antisymmetric?

**Solution:**
**Answer:**
1. An **asymmetric** relation *never* allows self-pairs $(a, a)$ because $(a, a) \in R \implies (a, a) \notin R$ (contradiction).
2. An **antisymmetric** relation *allows* self-pairs $(a, a)$ (since $(a, a) \in R$ and $(a, a) \in R \implies a = a$, which is trivially true).

---

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [relations, counting-relations, jee-formulas]
- **Source:** general set theory / relations formulas

**Front:** If a finite set $A$ has $n$ elements, how many total relations can be defined on $A$, and how many of those are reflexive?

**Hint:** Count the total subsets of $A \times A$, and consider the diagonal vs off-diagonal choices for reflexivity.

**Solution:**
**Answer:**
1. Total relations = $2^{n^2}$ (since $A \times A$ has $n^2$ elements).
2. Reflexive relations = $2^{n^2 - n}$ (each of the $n$ diagonal elements must be in $R$, leaving $n^2 - n$ off-diagonal pairs with 2 choices each).

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [relations, common-mistakes, reflexive-vs-identity]
- **Source:** lesson notes Common Mistakes #1

**Front:** **JEE Trap:** On $A = \{1, 2, 3\}$, is $R = \{(1, 1), (2, 2), (3, 3), (1, 3)\}$ an identity relation? Explain why students often get this wrong.

**Hint:** Check the strict requirement of the identity relation versus reflexivity.

**Solution:**
**Answer:**
1. **No**, $R$ is *not* an identity relation; it is a *reflexive* relation.
2. Students confuse reflexivity with identity. While all diagonal pairs are present (making it reflexive), the extra pair $(1, 3)$ violates the requirement that elements must be related to *themselves only*.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [relations, common-mistakes, symmetry-transitivity]
- **Source:** lesson notes Common Mistakes #2

**Front:** **JEE Trap:** If a relation $R$ on a set $A$ is both symmetric and transitive, does it *always* follow that $R$ is reflexive? Give a counterexample.

**Hint:** Think about isolated elements in $A$ that do not appear in any ordered pair.

**Solution:**
**Answer:**
1. **No**, it does not guarantee reflexivity.
2. Counterexample: Let $A = \{1, 2\}$ and $R = \{(1, 1)\}$. 
3. $R$ is symmetric and transitive vacuously, but *not* reflexive because $(2, 2) \notin R$ (element $2$ is isolated).

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [relations, visualization, transitive-relation]
- **Source:** lesson notes Figure (transitive-relation.webp)
- **Asset:** assets/transitive-relation.webp

**Front:** In a directed graph representation of a relation, what visual triangle pattern represents the transitivity property?

**Hint:** Think of directed edges between three vertices $a, b, and c$.

**Solution:**
**Answer:**
1. If there is a directed edge from $a$ to $b$ and another from $b$ to $c$, transitivity requires a direct shortcut edge from $a$ to $c$.
2. Visually, whenever two consecutive sides of a 3-vertex path ($a \to b \to c$) exist, the third closing edge ($a \to c$) must also be present.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [relations, jee-mcq, practice]
- **Source:** lesson notes Quick Check / Quiz adaptation

**Front:** On the set $\mathbb{N}$ of natural numbers, consider $R = \{(x, y) : x \text{ divides } y\}$. Which properties does $R$ possess among reflexive, symmetric, antisymmetric, and transitive?

**Hint:** Test $x \mid x$, test $2 \mid 4$ vs $4 \mid 2$, test divisibility antisymmetry and transitivity.

**Solution:**
**Answer:**
1. **Reflexive:** $x \mid x$ is true for all $x \in \mathbb{N}$.
2. **Antisymmetric:** If $x \mid y$ and $y \mid x$, then $x = y$.
3. **Transitive:** If $x \mid y$ and $y \mid z$, then $x \mid z$.
4. **Result:** $R$ is reflexive, antisymmetric, and transitive (a partial order).
