---
deckId: "jee-mathematics-sets-and-relations-relations-domain-range-inverse-deck-01"
lessonId: "jee-mathematics-sets-and-relations-relations-domain-range-inverse"
title: "Relations, Domain, Range, and Inverse Relations - Deck 1"
subject: "Mathematics"
chapter: "Sets and Relations"
description: "Core concepts of Cartesian products, relation definitions, counting relations, domain, range, and inverse relations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [cartesian-product, sets, foundations]
- **Source:** relations-domain-range-inverse.md

**Front:** What is the formal definition of the Cartesian product $A \times B$ of two sets $A$ and $B$?

**Hint:** Think about ordered pairs formed by taking the first entry from set $A$ and the second entry from set $B$.

**Solution:**
**Answer:** The Cartesian product $A \times B$ is the set of all ordered pairs $(a, b)$ such that the first entry belongs to $A$ and the second entry belongs to $B$:
$$
A \times B = \{(a, b) \mid a \in A,\; b \in B\}
$$

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cartesian-product, counting, cardinality]
- **Source:** relations-domain-range-inverse.md

**Front:** If set $A$ has $p$ elements and set $B$ has $q$ elements, what is the cardinality $n(A \times B)$?

**Hint:** Multiply the number of choices for the first entry by the number of choices for the second entry.

**Solution:**
**Answer:** The number of ordered pairs in $A \times B$ is the product of the cardinalities of the individual sets:
$$
n(A \times B) = pq
$$

## Card 3
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [cartesian-product, empty-set, edge-case]
- **Source:** relations-domain-range-inverse.md

**Front:** What is $A \times B$ if either set $A$ or set $B$ (or both) is the empty set $\phi$?

**Hint:** Consider whether any ordered pair can be formed when one set has zero elements.

**Solution:**
**Answer:** If either $A = \phi$ or $B = \phi$, no ordered pairs can be formed, so the Cartesian product is empty:
$$
A \times B = \phi
$$

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cartesian-product, recovery, sets]
- **Source:** relations-domain-range-inverse.md

**Front:** If $A \times B = \{(p, x), (p, y), (q, x), (q, y)\}$, how do you determine sets $A$ and $B$?

**Hint:** Extract all unique first components for set $A$ and all unique second components for set $B$.

**Solution:**
**Answer:** 
1. Collect all distinct first entries: $A = \{p, q\}$.
2. Collect all distinct second entries: $B = \{x, y\}$.
3. Verify via $n(A \times B) = 2 \times 2 = 4$, which matches the given set.

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [relations, subsets, definition]
- **Source:** relations-domain-range-inverse.md

**Front:** What is the mathematical definition of a relation $R$ from set $A$ to set $B$?

**Hint:** Express $R$ in terms of the Cartesian product $A \times B$.

**Solution:**
**Answer:** A relation $R$ from set $A$ to set $B$ is any subset of their Cartesian product:
$$
R \subseteq A \times B
$$

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [relations, counting, subsets]
- **Source:** relations-domain-range-inverse.md

**Front:** If $n(A) = m$ and $n(B) = n$, what is the total number of relations that can be defined from set $A$ to set $B$?

**Hint:** First find the total number of ordered pairs in $A \times B$, then count how many subsets that Cartesian product has.

**Solution:**
**Answer:** 
1. The Cartesian product $A \times B$ has $mn$ elements.
2. Since every relation is a subset of $A \times B$, and a set with $k$ elements has $2^k$ subsets, the total number of relations is:
$$
2^{mn}
$$

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [relations, non-empty, counting]
- **Source:** relations-domain-range-inverse.md

**Front:** If $A = \{1, 2, 3\}$ and $B = \{a, b, c\}$, how many **non-empty** relations can be defined from $A$ to $B$?

**Hint:** Compute the total number of relations first, then subtract the empty relation $\phi$.

**Solution:**
**Answer:** 
1. Here $m = 3$ and $n = 3$, so the total number of relations is $2^{3 \times 3} = 2^9 = 512$.
2. Exactly one of these is the empty relation $\phi$.
3. Subtracting $\phi$ gives $512 - 1 = 511$ non-empty relations.

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [relations, notation, image-preimage]
- **Source:** relations-domain-range-inverse.md

**Front:** If $(a, b) \in R$, how is this expressed using relation notation, and what are $b$ and $a$ called?

**Hint:** Use the $aRb$ notation, and recall the terms for second and first coordinates.

**Solution:**
**Answer:** 
1. It is written as $aRb$ (read "$a$ is related to $b$").
2. $b$ is called the **image** of $a$, and $a$ is called the **preimage** of $b$.

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [domain, range, relations]
- **Source:** relations-domain-range-inverse.md

**Front:** How are the **domain** and **range** of a relation $R$ defined mathematically?

**Hint:** Look at the sets of all first components versus all second components in the ordered pairs of $R$.

**Solution:**
**Answer:** 
- $\text{Dom}(R) = \{a \mid (a, b) \in R\} \subseteq A$
- $\text{Range}(R) = \{b \mid (a, b) \in R\} \subseteq B$

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [domain, range, inequality, relations]
- **Source:** relations-domain-range-inverse.md

**Front:** Let $A = \{1, 3, 5, 7\}$ and $B = \{2, 4, 6, 8\}$. If $R = \{(x, y) \in A \times B \mid x > y\}$, what is $\text{Dom}(R)$?

**Hint:** Test each $x \in A$ against elements of $B$ to see which $x$ has at least one $y \in B$ smaller than it.

**Solution:**
**Answer:** 
1. For $x = 1$, no $y \in B$ satisfies $1 > y$.
2. For $x = 3$, $3 > 2 \implies (3, 2) \in R$.
3. For $x = 5$, $5 > 2, 4 \implies (5, 2), (5, 4) \in R$.
4. For $x = 7$, $7 > 2, 4, 6 \implies (7, 2), (7, 4), (7, 6) \in R$.
5. Thus $\text{Dom}(R) = \{3, 5, 7\}$.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-relation, definition]
- **Source:** relations-domain-range-inverse.md

**Front:** What is the inverse relation $R^{-1}$ of a relation $R$ from $A$ to $B$, and what is its codomain structure?

**Hint:** Swap every ordered pair $(a, b)$ in $R$. What set does $R^{-1}$ map from and to?

**Solution:**
**Answer:** 
1. $R^{-1} = \{(b, a) \mid (a, b) \in R\}$.
2. $R^{-1}$ is a relation from $B$ to $A$ (i.e., $R^{-1} \subseteq B \times A$).

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-relation, domain, range]
- **Source:** relations-domain-range-inverse.md

**Front:** What is the exact relationship between the domain and range of a relation $R$ and its inverse $R^{-1}$?

**Hint:** Since $(a, b) \in R \iff (b, a) \in R^{-1}$, how do the first and second coordinates swap?

**Solution:**
**Answer:** The domain and range swap places between $R$ and $R^{-1}$:
$$
\text{Dom}(R) = \text{Range}(R^{-1}) \quad \text{and} \quad \text{Range}(R) = \text{Dom}(R^{-1})
$$

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [equations, relations, domain-range]
- **Source:** relations-domain-range-inverse.md

**Front:** Let $A = \{1, 2, \dots, 10\}$ and $R = \{(x, y) \in A \times A \mid x + 2y = 10\}$. Derive the roster form of $R$.

**Hint:** Express $y$ in terms of $x$, and test which $x \in A$ yield integer values of $y$ that also belong to $A$.

**Solution:**
**Answer:** 
1. From $x + 2y = 10$, we get $y = \frac{10 - x}{2}$.
2. For $y$ to be an integer in $A$, $10 - x$ must be a positive even integer $\le 8$, meaning $x$ must be even ($2, 4, 6, 8$).
3. Evaluating: $(2, 4), (4, 3), (6, 2), (8, 1)$.
4. Thus $R = \{(2, 4), (4, 3), (6, 2), (8, 1)\}$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-relation, equations, domain-range]
- **Source:** relations-domain-range-inverse.md

**Front:** Using $R = \{(2, 4), (4, 3), (6, 2), (8, 1)\}$ on $A = \{1, \dots, 10\}$, find $R^{-1}$ and $\text{Dom}(R^{-1})$.

**Hint:** Reverse each ordered pair in $R$ to get $R^{-1}$, then extract the set of first components.

**Solution:**
**Answer:** 
1. Reversing each pair in $R$: $R^{-1} = \{(4, 2), (3, 4), (2, 6), (1, 8)\}$.
2. The domain of $R^{-1}$ is the set of first components: $\text{Dom}(R^{-1}) = \{4, 3, 2, 1\} = \{1, 2, 3, 4\}$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [cartesian-product, commutative-property, relations]
- **Source:** relations-domain-range-inverse.md

**Front:** Is the Cartesian product operation commutative? That is, is $A \times B = B \times A$ always true?

**Hint:** Compare the ordered pair $(1, 2)$ when $A=\{1\}$ and $B=\{2\}$ versus when the sets are swapped.

**Solution:**
**Answer:** 
1. No, $A \times B \neq B \times A$ in general unless $A = B$ or $A = \phi$ or $B = \phi$.
2. For example, if $(a, b) \in A \times B$, its first entry is in $A$, whereas in $B \times A$ the first entry must be in $B$.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [domain, range, subsets]
- **Source:** relations-domain-range-inverse.md

**Front:** If $R$ is a relation from $A$ to $B$, must $\text{Dom}(R)$ equal $A$ and $\text{Range}(R)$ equal $B$? Explain.

**Hint:** Think about whether every element in $A$ or $B$ is forced to participate in relation $R$.

**Solution:**
**Answer:** 
1. No, $\text{Dom}(R)$ is only a subset of $A$, and $\text{Range}(R)$ is only a subset of $B$.
2. Elements of $A$ or $B$ that do not satisfy the relation condition are omitted from the domain and range.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, equations, boundary-values, relations]
- **Source:** relations-domain-range-inverse.md

**Front:** In the relation $x + 2y = 10$ on $A = \{1, 2, \dots, 10\}$, why is $(10, 0)$ NOT a valid ordered pair in $R$?

**Hint:** Check the boundary condition for set $A$. Does $0$ belong to $A$?

**Solution:**
**Answer:** 
1. When $x = 10$, $10 + 2y = 10 \implies y = 0$.
2. However, the set $A$ starts at $1$ ($A = \{1, 2, \dots, 10\}$), so $0 \notin A$.
3. Since both $x$ and $y$ must belong to $A$, $(10, 0)$ is invalid and excluded from $R$.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, counting, cardinality]
- **Source:** relations-domain-range-inverse.md

**Front:** A student claims the total number of relations from set $A$ ($n(A)=m$) to set $B$ ($n(B)=n$) is $m \cdot n$ or $2^{m+n}$. Why is this incorrect?

**Hint:** Recall the number of subsets of $A \times B$.

**Solution:**
**Answer:** 
1. $m \cdot n = n(A \times B)$ is the number of ordered pairs, not the number of subsets.
2. The number of relations is the number of subsets of $A \times B$, which is $2^{mn}$, not $2^{m+n}$ or $mn$.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagrams, cartesian-product, visualization]
- **Source:** relations-domain-range-inverse.md

**Front:** How is the Cartesian product $A \times B$ geometrically visualized for two finite sets $A$ and $B$?

**Hint:** Think of a grid or coordinate lattice where horizontal axes correspond to one set and vertical axes to the other.

**Solution:**
**Answer:** 
1. It is visualized as a grid (or matrix) of points where each grid intersection represents an ordered pair $(a, b)$.
2. Any relation $R$ from $A$ to $B$ is represented by selecting a subset of these grid points.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, relations, inverse-domain]
- **Source:** relations-domain-range-inverse.quiz.json

**Front:** If $R$ is a relation on $A = \{1, 2, \dots, 10\}$ given by $x + 2y = 10$, resulting in $R = \{(2, 4), (4, 3), (6, 2), (8, 1)\}$, what is $\text{Dom}(R^{-1})$?

**Hint:** Remember that $\text{Dom}(R^{-1}) = \text{Range}(R)$, which is the set of all second coordinates of $R$.

**Solution:**
**Answer:** 
1. The range of $R$ is the set of second coordinates: $\{4, 3, 2, 1\} = \{1, 2, 3, 4\}$.
2. Since $\text{Dom}(R^{-1}) = \text{Range}(R)$, we have $\text{Dom}(R^{-1}) = \{1, 2, 3, 4\}$.
