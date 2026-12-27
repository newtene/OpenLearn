## Introduction

Every time you read a coordinate $(x, y)$ on a graph, look up a cell in a spreadsheet by its row and column, or pair students with their roll numbers, you are using a **Cartesian product**. In JEE Mathematics, the Cartesian product is the bridge between basic **Set Theory** and the study of **Relations and Functions**. Before you can define what a relation or a function is, you first need a systematic way to build all possible pairings between two sets.

Think of a Cartesian product like a restaurant menu with two categories: a set of starters $A$ and a set of main courses $B$. Every possible two-course meal is an **ordered pair** $(\text{starter}, \text{main course})$, where the order matters the first choice comes from $A$, and the second choice comes from $B$.

**Prerequisites:** You only need to be comfortable with basic set notation ($\in$, $\notin$, $\subseteq$), the empty (null) set $\phi$, and the cardinality (number of elements) $n(X)$ of a finite set $X$.

---

## 1. Definition of the Cartesian Product of Two Sets

Given two sets $A$ and $B$, the **Cartesian product** $A \times B$ (read as "$A$ cross $B$") is the set of all **ordered pairs** $(a, b)$ such that the first entry comes from set $A$ and the second entry comes from set $B$.

![Grid diagram illustrating the Cartesian product A x B of two sets A = {x, y, z} and B = {1, 2, 3}](assets/cartesian-product.webp)
*Figure: Visualizing the Cartesian product $A \times B$ as a grid of ordered pairs formed by pairing every element of $A$ with every element of $B$.*

$$
A \times B = \{(a, b) \mid a \in A, b \in B\}
$$

Because each element $(a, b)$ is an **ordered pair**, position matters:
- The first entry $a$ must belong to $A$.
- The second entry $b$ must belong to $B$.
- In general, $(a, b) \neq (b, a)$ unless $a = b$, and therefore $A \times B \neq B \times A$ when $A \neq B$ (and both are non-empty).

### Example 1: Forming the Cartesian Product of Two Finite Sets

**Problem:** Let $A = \{1, 2, 3\}$ and $B = \{p, q\}$. Find $A \times B$.

**Idea / Strategy:** Pair each element of the first set $A$ with every element of the second set $B$, keeping the element from $A$ in the first position and the element from $B$ in the second position.

**Step 1:** Take the first element $1 \in A$ and pair it with each element of $B = \{p, q\}$:

$$
(1, p), \quad (1, q)
$$

**Step 2:** Take the second element $2 \in A$ and pair it with each element of $B = \{p, q\}$:

$$
(2, p), \quad (2, q)
$$

**Step 3:** Take the third element $3 \in A$ and pair it with each element of $B = \{p, q\}$:

$$
(3, p), \quad (3, q)
$$

**Step 4:** Collect all ordered pairs into a single set:

$$
A \times B = \{(1, p), (1, q), (2, p), (2, q), (3, p), (3, q)\}
$$

**Check:** Every ordered pair has its first entry in $\{1, 2, 3\}$ and its second entry in $\{p, q\}$, and all $3 \times 2 = 6$ combinations are listed.

### Example 2: Recovering Sets $A$ and $B$ from $A \times B$

**Problem:** If $A \times B = \{(p, x), (p, y), (q, x), (q, y)\}$, find the sets $A$ and $B$.

**Idea / Strategy:** By definition of $A \times B$, the set $A$ consists of all distinct **first entries** in the ordered pairs, and the set $B$ consists of all distinct **second entries** in the ordered pairs.

**Step 1:** List all first entries from the ordered pairs $(p, x), (p, y), (q, x), (q, y)$:

$$
\text{First entries} = p, p, q, q
$$

Removing duplicates (since a set contains only distinct elements), we get:

$$
A = \{p, q\}
$$

**Step 2:** List all second entries from the ordered pairs $(p, x), (p, y), (q, x), (q, y)$:

$$
\text{Second entries} = x, y, x, y
$$

Removing duplicates, we get:

$$
B = \{x, y\}
$$

**Check:** Computing $A \times B$ for $A = \{p, q\}$ and $B = \{x, y\}$ gives $\{(p, x), (p, y), (q, x), (q, y)\}$, which matches the given set.

---

## 2. Cardinality and the Null Set Property

Two fundamental counting properties govern the size of a Cartesian product $A \times B$:

1. **Null Set Property:** If either $A$ or $B$ is the null (empty) set $\phi$, then there are no elements to pair from the empty set, so $A \times B$ is also the empty set:

$$
A = \phi \text{ or } B = \phi \implies A \times B = \phi
$$

2. **Cardinality Formula:** If $n(A) = p$ and $n(B) = q$, where $n(X)$ denotes the number of elements in set $X$, then for each of the $p$ choices of $a \in A$, there are $q$ choices of $b \in B$. By the multiplication principle:

$$
n(A \times B) = pq
$$

Note that the Null Set Property is consistent with the Cardinality Formula: if $n(A) = 0$ or $n(B) = 0$, then $n(A \times B) = 0 \cdot q = 0$ (or $p \cdot 0 = 0$), meaning $A \times B = \phi$.

### Example 3: Finding the Complete Cartesian Product from Partial Elements and Total Count

**Problem:** $A$ and $B$ are two sets such that $A \times B$ consists of $6$ elements. If three elements of $A \times B$ are $(2, 5)$, $(3, 7)$, and $(4, 7)$, find $A \times B$.

**Idea / Strategy:** Extract known elements of $A$ from the first coordinates and known elements of $B$ from the second coordinates. Then use the total cardinality $n(A \times B) = n(A) \cdot n(B) = 6$ to confirm that no elements are missing from $A$ or $B$.

**Step 1:** Identify elements of $A$ from the first entries of $(2, 5)$, $(3, 7)$, and $(4, 7)$:

$$
2, 3, 4 \in A \implies n(A) \geq 3
$$

**Step 2:** Identify elements of $B$ from the second entries of $(2, 5)$, $(3, 7)$, and $(4, 7)$:

$$
5, 7 \in B \implies n(B) \geq 2
$$

**Step 3:** Use the given total count $n(A \times B) = 6$:

$$
n(A \times B) = n(A) \times n(B) = 6
$$

Since $n(A) \geq 3$ and $n(B) \geq 2$, their product is at least $3 \times 2 = 6$. The only way $n(A) \times n(B) = 6$ holds is if $n(A) = 3$ and $n(B) = 2$ exactly. Therefore, no other elements can exist in $A$ or $B$:

$$
A = \{2, 3, 4\}, \qquad B = \{5, 7\}
$$

**Step 4:** Form all $6$ ordered pairs in $A \times B$:

$$
A \times B = \{(2, 5), (2, 7), (3, 5), (3, 7), (4, 5), (4, 7)\}
$$

**Check:** $A \times B$ contains $6$ distinct ordered pairs, and it includes $(2, 5)$, $(3, 7)$, and $(4, 7)$.

### Example 4: Empty Set Edge Case in Cartesian Products

**Problem:** Let $A = \{1, 2, 3, 4\}$ and $B = \phi$. Find $A \times B$ and $n(A \times B)$.

**Idea / Strategy:** Apply the Null Set Property directly an ordered pair $(a, b)$ requires both $a \in A$ and $b \in B$, which is impossible when $B$ has no elements.

**Step 1:** Check the cardinalities of $A$ and $B$:

$$
n(A) = 4, \qquad n(B) = 0
$$

**Step 2:** Apply the Null Set Property and Cardinality Formula:

$$
A \times B = \phi, \qquad n(A \times B) = 4 \times 0 = 0
$$

**Check:** Even though $A$ is non-empty, $B$ has no elements to serve as the second entry of any ordered pair, so $A \times B$ is empty.

---

## 3. Relations as Subsets of the Cartesian Product

Once we have the Cartesian product $A \times B$, a **relation** $R$ from set $A$ to set $B$ is defined as **any subset** of $A \times B$:

$$
R \text{ is a relation from } A \text{ to } B \iff R \subseteq A \times B
$$

If an ordered pair $(a, b) \in R$, we write $a R b$ (read as "$a$ is related to $b$ under $R$"). In this case:
- $b$ is called the **image** of $a$ under $R$.
- $a$ is called the **preimage** of $b$ under $R$.

If $(a, b) \notin R$, we write $a \not R b$.

**Total Number of Relations:** Suppose $n(A) = m$ and $n(B) = n$. Then $A \times B$ consists of $mn$ ordered pairs. Since every relation from $A$ to $B$ is a subset of $A \times B$, and a set with $k$ elements has $2^k$ subsets, the total number of relations defined from set $A$ to set $B$ is:

$$
\text{Number of relations from } A \text{ to } B = 2^{mn}
$$

### Example 5: Identifying a Relation, Membership, Image, and Preimage

**Problem:** Let $A = \{1, 2, 3\}$ and $B = \{a, b, c\}$. Consider $R = \{(1, b), (2, c), (1, a), (3, a)\}$. Verify whether $R$ is a relation from $A$ to $B$, express membership using $R$ notation, and identify the image of $2$ and the preimages of $a$.

**Idea / Strategy:** Check whether every ordered pair in $R$ belongs to $A \times B$ (i.e., first coordinate in $A$ and second coordinate in $B$). Then use $(x, y) \in R \iff x R y$ to read off images and preimages.

**Step 1:** Verify that $R \subseteq A \times B$:
- In $(1, b)$: $1 \in A$ and $b \in B$.
- In $(2, c)$: $2 \in A$ and $c \in B$.
- In $(1, a)$: $1 \in A$ and $a \in B$.
- In $(3, a)$: $3 \in A$ and $a \in B$.

Since every element of $R$ is in $A \times B$, $R \subseteq A \times B$, so $R$ is a relation from $A$ to $B$.

**Step 2:** Express membership in $R$ notation:
- Since $(1, b), (2, c), (1, a), (3, a) \in R$, we write $1 R b$, $2 R c$, $1 R a$, and $3 R a$.
- Since $(2, b) \notin R$, we write $2 \not R b$.

**Step 3:** Identify the image and preimage:
- Because $(2, c) \in R$, $c$ is the **image** of $2$ under $R$.
- Because $(1, a) \in R$ and $(3, a) \in R$, both $1$ and $3$ are **preimages** of $a$ under $R$.

**Check:** All first entries belong to $A$, all second entries belong to $B$, and $(2, b)$ is indeed absent from $R$.

### Example 6: Counting the Total Number of Relations Between Two Finite Sets

**Problem:** Let $A = \{1, 2, 3\}$ and $B = \{p, q\}$. Find the total number of relations that can be defined from $A$ to $B$. Also find the total number of non-empty relations from $A$ to $B$.

**Idea / Strategy:** First compute $n(A \times B) = n(A) \cdot n(B)$. Every subset of $A \times B$ is a relation, so use $2^{n(A) \cdot n(B)}$. For non-empty relations, subtract the single empty relation $\phi$.

**Step 1:** Find the cardinalities of $A$ and $B$:

$$
n(A) = 3, \qquad n(B) = 2
$$

**Step 2:** Find the number of ordered pairs in $A \times B$:

$$
n(A \times B) = 3 \times 2 = 6
$$

**Step 3:** Compute the total number of relations (subsets of $A \times B$):

$$
\text{Total relations} = 2^{3 \times 2} = 2^6 = 64
$$

**Step 4:** Subtract the empty relation $\phi$ to get the number of non-empty relations:

$$
\text{Non-empty relations} = 64 - 1 = 63
$$

**Check:** Both $\phi$ (the empty relation) and $A \times B$ itself are subsets of $A \times B$, so $2^6 = 64$ counts all possible relations, and $63$ excludes only $\phi$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Cartesian product | $A \times B = \{(a, b) \mid a \in A, b \in B\}$ | $A, B$ are any two sets; ordered pairs |
| Null set product | $A \times B = \phi$ | $A = \phi$ or $B = \phi$ |
| Cardinality of $A \times B$ | $n(A \times B) = pq$ | $n(A) = p$, $n(B) = q$ (finite sets) |
| Relation from $A$ to $B$ | $R \subseteq A \times B$ | $(a, b) \in R \iff a R b$; $b$ is image of $a$, $a$ is preimage of $b$ |
| Total number of relations | $2^{mn}$ | $n(A) = m$, $n(B) = n$ (finite sets) |

---

## Common Mistakes and JEE Traps

1. **Treating ordered pairs like sets (ignoring order):**
   - **Wrong:** Assuming $(1, p) = (p, 1)$, or thinking $A \times B = B \times A$ in general.
   - **Right:** $(a, b) = (c, d) \iff a = c \text{ and } b = d$. Thus $A \times B \neq B \times A$ unless $A = B$ or at least one of $A, B$ is $\phi$.

2. **Confusing $n(A \times B)$ with $2^{mn}$:**
   - **Wrong:** Saying $A \times B$ has $2^{mn}$ elements when $n(A) = m$ and $n(B) = n$.
   - **Right:** $A \times B$ has $mn$ elements (ordered pairs). It is the **number of relations** from $A$ to $B$ (the number of subsets of $A \times B$) that equals $2^{mn}$.

3. **Swapping image and preimage:**
   - **Wrong:** In $(a, b) \in R$, calling $a$ the image of $b$.
   - **Right:** When $a R b$ and $(a, b) \in R$, the second entry $b$ is the **image** of $a$, and the first entry $a$ is the **preimage** of $b$ under $R$.

4. **Forgetting that $\phi$ is a valid relation:**
   - **Wrong:** Counting $2^{mn} - 1$ as the total number of relations from $A$ to $B$.
   - **Right:** Since $\phi \subseteq A \times B$, the empty set is a valid relation from $A$ to $B$, so the total number of relations is $2^{mn}$. Only **non-empty** relations number $2^{mn} - 1$.

---

## Quick Check (Try It Yourself)

**Question 1:** If $A \times B = \{(a, 1), (a, 2), (b, 1), (b, 2), (c, 1), (c, 2)\}$, find the sets $A$ and $B$.

<details>
<summary>Show Answer & Explanation</summary>

Collect all distinct first entries to form $A$ and all distinct second entries to form $B$:

$$
A = \{a, b, c\}, \qquad B = \{1, 2\}
$$

</details>

**Question 2:** Sets $A$ and $B$ satisfy $n(A \times B) = 10$. If $(1, x)$, $(2, y)$, $(3, x)$, $(4, y)$, and $(5, x)$ are elements of $A \times B$, find $n(A)$ and $n(B)$.

<details>
<summary>Show Answer & Explanation</summary>

From the first entries, $\{1, 2, 3, 4, 5\} \subseteq A$, so $n(A) \geq 5$. From the second entries, $\{x, y\} \subseteq B$, so $n(B) \geq 2$.

Since $n(A \times B) = n(A) \cdot n(B) = 10$ and $5 \times 2 = 10$, we must have:

$$
n(A) = 5, \qquad n(B) = 2
$$

</details>

**Question 3:** If $n(A) = 2$ and $n(B) = 3$, how many relations can be defined from $A$ to $B$?

<details>
<summary>Show Answer & Explanation</summary>

Using the formula for the total number of relations from $A$ to $B$:

$$
\text{Number of relations} = 2^{n(A) \cdot n(B)} = 2^{2 \times 3} = 2^6 = 64
$$

</details>

