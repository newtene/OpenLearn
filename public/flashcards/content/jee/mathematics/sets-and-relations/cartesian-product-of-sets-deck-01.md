---
deckId: "jee-mathematics-sets-and-relations-cartesian-product-of-sets-deck-01"
lessonId: "jee-mathematics-sets-and-relations-cartesian-product-of-sets"
title: "Cartesian Product of Two Sets Deck 1"
subject: "Mathematics"
chapter: "Sets and Relations"
description: "Core definitions, ordered pairs, grid visualization, and fundamental properties of Cartesian products."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** cartesian-product, ordered-pairs, set-theory
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** What is the Cartesian product $A \times B$ of two sets $A$ and $B$?

**Hint:** Think about forming all possible ordered pairs where the first element belongs to $A$ and the second to $B$.

**Solution:**
**Answer:** The Cartesian product $A \times B$ is the set of all ordered pairs $(a, b)$ such that $a \in A$ and $b \in B$, written as $A \times B = \{(a, b) \mid a \in A, b \in B\}$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ordered-pairs, equality, set-theory
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** When are two ordered pairs $(a, b)$ and $(c, d)$ considered equal?

**Hint:** Both their corresponding first and second coordinates must match simultaneously.

**Solution:**
**Answer:** Two ordered pairs $(a, b)$ and $(c, d)$ are equal if and only if their corresponding coordinates are equal, meaning $a = c$ and $b = d$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** null-set, empty-set, cartesian-product
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** What is the result of the Cartesian product $A \times B$ if either set $A$ or set $B$ is the empty set $\phi$?

**Hint:** If one set has no elements, you cannot form any pairs.

**Solution:**
**Answer:** If $A = \phi$ or $B = \phi$, then $A \times B = \phi$ because no ordered pairs can be formed without elements from both sets.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** cardinality, counting, cartesian-product
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** State the cardinality formula for the Cartesian product of two finite sets $A$ and $B$ where $n(A) = p$ and $n(B) = q$.

**Hint:** Use the fundamental counting (multiplication) principle for independent choices.

**Solution:**
**Answer:** $n(A \times B) = p \cdot q = n(A) \cdot n(B)$, representing the total number of ordered pairs in the Cartesian product.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** cardinality, subsets, power-set
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** If $n(A) = m$ and $n(B) = n$, what is the total number of relations that can be defined from set $A$ to set $B$?

**Hint:** Recall that a relation from $A$ to $B$ is any subset of $A \times B$.

**Solution:**
**Answer:** The total number of relations from $A$ to $B$ is $2^{mn}$, because $A \times B$ contains $mn$ elements and a set with $k$ elements has $2^k$ subsets.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** relations, non-empty, subsets
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** Given $n(A) = m$ and $n(B) = n$, how many non-empty relations can be defined from $A$ to $B$?

**Hint:** Start with the total number of relations and subtract the trivial empty relation $\phi$.

**Solution:**
**Answer:** The total number of non-empty relations from $A$ to $B$ is $2^{mn} - 1$, excluding the empty relation $\phi$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** distributive-law, intersection, Cartesian-product
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** State and explain the distributive property of Cartesian product over set intersection: $A \times (B \cap C)$.

**Hint:** Expand using logical equivalence for ordered pairs belonging to the intersection.

**Solution:**
**Answer:** 
1. $(x, y) \in A \times (B \cap C) \iff x \in A$ and $y \in (B \cap C)$.
2. $y \in (B \cap C) \iff y \in B$ and $y \in C$.
3. Thus, $(x, y) \in (A \times B) \cap (A \times C)$, proving $A \times (B \cap C) = (A \times B) \cap (A \times C)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** distributive-law, union, Cartesian-product
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** State the distributive property of Cartesian product over set union: $A \times (B \cup C)$.

**Hint:** Use the definition of union for the second coordinate of the ordered pair.

**Solution:**
**Answer:**
1. Let $(x, y) \in A \times (B \cup C)$.
2. Then $x \in A$ and $y \in (B \cup C)$, which means $y \in B$ or $y \in C$.
3. Distributing yields $(x, y) \in A \times B$ or $(x, y) \in A \times C$, giving $A \times (B \cup C) = (A \times B) \cup (A \times C)$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** computation, finite-sets, example
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** Let $A = \{1, 2\}$ and $B = \{3, 4, 5\}$. Find the Cartesian product $A \times B$.

**Hint:** Pair each element of $\{1, 2\}$ with every element of $\{3, 4, 5\}$.

**Solution:**
**Answer:** 
1. Pair $1$ with $3, 4, 5$: $(1, 3), (1, 4), (1, 5)$.
2. Pair $2$ with $3, 4, 5$: $(2, 3), (2, 4), (2, 5)$.
3. $A \times B = \{(1, 3), (1, 4), (1, 5), (2, 3), (2, 4), (2, 5)\}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** reverse-engineering, sets, Cartesian-product
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** If $A \times B = \{(x, 1), (x, 2), (y, 1), (y, 2)\}$, determine the sets $A$ and $B$.

**Hint:** Extract distinct first entries for set $A$ and distinct second entries for set $B$.

**Solution:**
**Answer:**
1. First entries are $x, x, y, y \implies A = \{x, y\}$.
2. Second entries are $1, 2, 1, 2 \implies B = \{1, 2\}$.
3. Thus, $A = \{x, y\}$ and $B = \{1, 2\}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** cardinality, subsets, missing-elements
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** Suppose $A \times B$ has $6$ elements. If $(1, 2)$ and $(3, 4)$ are two elements of $A \times B$ and $n(A) = 3$, what is $n(B)$?

**Hint:** Use the cardinality formula $n(A \times B) = n(A) \cdot n(B)$.

**Solution:**
**Answer:**
1. We are given $n(A \times B) = 6$ and $n(A) = 3$.
2. By the cardinality formula, $n(A \times B) = n(A) \cdot n(B)$.
3. $6 = 3 \cdot n(B) \implies n(B) = 2$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** set-operations, intersection, cartesian-product
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** If $A = \{1, 2, 3\}$ and $B = \{3, 4\}$, find $(A \cap B) \times (A \cup B)$.

**Hint:** Compute $A \cap B$ and $A \cup B$ first, then take their Cartesian product.

**Solution:**
**Answer:**
1. $A \cap B = \{3\}$ and $A \cup B = \{1, 2, 3, 4\}$.
2. $(A \cap B) \times (A \cup B) = \{3\} \times \{1, 2, 3, 4\}$.
3. Result: $\{(3, 1), (3, 2), (3, 3), (3, 4)\}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** commutativity, cartesian-product, inequality
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** Is $A \times B$ always equal to $B \times A$? Under what condition does equality hold?

**Hint:** Consider whether ordered pairs $(a, b)$ and $(b, a)$ are identical when $a \neq b$.

**Solution:**
**Answer:**
1. No, $A \times B \neq B \times A$ in general because $(a, b) \neq (b, a)$ when $a \neq b$.
2. Equality holds if and only if $A = B$ or at least one of $A$ and $B$ is the empty set $\phi$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** set-cardinality, addition-vs-multiplication
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** Contrast the cardinality of the union of disjoint sets $n(A \cup B)$ with the cardinality of their Cartesian product $n(A \times B)$ for non-empty finite sets.

**Hint:** One combines sets via addition while the other combines them via multiplication (ordered pairs).

**Solution:**
**Answer:**
1. For disjoint finite sets $A$ and $B$, $n(A \cup B) = n(A) + n(B)$ (total distinct elements).
2. The Cartesian product cardinality is $n(A \times B) = n(A) \cdot n(B)$ (total ordered pairs).
3. Addition counts elements in a combined pool; multiplication counts pairing combinations.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, commutativity, order-matters
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** **Trap:** A student claims that if $(a, b) \in A \times B$, then $(b, a)$ must also belong to $A \times B$. Why is this false?

**Hint:** Check the domain and codomain requirements for the coordinates of $(b, a)$.

**Solution:**
**Answer:**
1. For $(b, a)$ to belong to $A \times B$, we require $b \in A$ and $a \in B$.
2. However, we only know $a \in A$ and $b \in B$.
3. Unless $A = B$ or $a = b$, $b$ is not necessarily in $A$ and $a$ is not necessarily in $B$. Thus $(b, a) \notin A \times B$ in general.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, cardinality, relations-vs-product
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md

**Front:** **Trap:** A JEE aspirant calculates that $A \times B$ has $2^{mn}$ elements when $n(A) = m$ and $n(B) = n$. Identify and correct this misconception.

**Hint:** Distinguish between the number of elements in the Cartesian product and the number of its subsets.

**Solution:**
**Answer:**
1. **Misconception:** Confusing the cardinality of $A \times B$ with the number of relations (subsets) from $A$ to $B$.
2. **Correction:** $A \times B$ has exactly $mn$ elements (ordered pairs). The number of **relations** (subsets of $A \times B$) is $2^{mn}$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** geometry, visualization, grid-representation
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.md
- **Asset:** assets/cartesian-product.webp

**Front:** How is the Cartesian product of two finite sets $A = \{x, y, z\}$ and $B = \{1, 2, 3\}$ visualized geometrically in a grid?

**Hint:** Think of horizontal axes and vertical axes intersecting at grid points.

**Solution:**
**Answer:**
1. Elements of set $A$ are marked along one axis (e.g., horizontal) and elements of set $B$ along the other (vertical).
2. Each ordered pair $(a, b)$ corresponds to an intersection point (grid node) in the 2D plane.
3. The total grid points equal $n(A) \cdot n(B) = 3 \times 3 = 9$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** practice, cardinality, subset-relation
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.quiz.json

**Front:** If $A = \{1, 2, 3\}$ and $B = \{p, q\}$, what is the exact number of ordered pairs in $A \times B$?

**Hint:** Multiply the number of elements in set $A$ by the number of elements in set $B$.

**Solution:**
**Answer:**
1. Given $n(A) = 3$ and $n(B) = 2$.
2. $n(A \times B) = n(A) \cdot n(B) = 3 \times 2 = 6$.
3. There are $6$ ordered pairs.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** reconstruction, cardinality, elements
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.quiz.json

**Front:** $A \times B$ has $6$ elements. If three elements are $(2, 5), (3, 7), (4, 7)$, what is the complete set $A \times B$?

**Hint:** Deduce $A$ from first coordinates and $B$ from second coordinates, then form all products.

**Solution:**
**Answer:**
1. First coordinates give $A = \{2, 3, 4\}$; second coordinates give $B = \{5, 7\}$.
2. Since $n(A) = 3$ and $n(B) = 2$, $n(A \times B) = 6$.
3. $A \times B = \{(2, 5), (2, 7), (3, 5), (3, 7), (4, 5), (4, 7)\}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** relations, non-empty, formula
- **Source:** public/openlearn/content/jee/mathematics/sets-and-relations/cartesian-product-of-sets.quiz.json

**Front:** If $n(A) = m$ and $n(B) = n$, what formula gives the number of non-empty relations from $A$ to $B$?

**Hint:** Total relations minus the empty set relation $\phi$.

**Solution:**
**Answer:**
1. Total relations = $2^{mn}$.
2. Subtract the empty relation $\phi$.
3. Formula: $2^{mn} - 1$.
