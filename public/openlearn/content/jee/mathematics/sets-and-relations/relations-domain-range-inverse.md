# Relations, Domain, Range, and Inverse Relations

## Introduction

In everyday life and mathematics, we constantly pair objects together based on a rule: a student paired with their roll number, a number $x$ paired with a smaller number $y$, or two integers $x$ and $y$ linked by an equation like $x + 2y = 10$. In JEE Mathematics, a **relation** is the exact mathematical tool used to capture these pairings.

Think of a relation as a filter applied to all possible pairs between two sets. First, you list every conceivable pair between set $A$ and set $B$ (the **Cartesian product**). Then, you keep only the pairs that satisfy your rule. From those kept pairs, you can read off which inputs actually participate (**domain**), which outputs actually appear (**range**), and what happens when you flip the direction of every arrow (**inverse relation**).

**Prerequisites:** You should be comfortable with basic set notation ($\in$, $\notin$, $\subseteq$), roster form versus set-builder form, and counting the number of elements in a finite set, denoted $n(A)$.

## Cartesian Product: The Foundation of Relations

Before we can define a relation between two sets $A$ and $B$, we need the universe of all possible ordered pairs from $A$ to $B$.

![Diagram illustrating the Cartesian product A x B of two sets A = {x, y, z} and B = {1, 2, 3} as a 3 by 3 grid of ordered pairs.](assets/cartesian-product.webp)
*Figure: The Cartesian product A x B arranges every possible ordered pair (a, b) with first entry in A and second entry in B; any relation R from A to B is a subset of this grid.*

Given two sets $A$ and $B$, the **Cartesian product** $A \times B$ is the set of all ordered pairs $(a, b)$ where the first entry comes from $A$ and the second entry comes from $B$:

$$
A \times B = \{(a, b) \mid a \in A,\; b \in B\}
$$

For example, if $A = \{1, 2, 3\}$ and $B = \{p, q\}$, then:

$$
A \times B = \{(1, p), (1, q), (2, p), (2, q), (3, p), (3, q)\}
$$

Two key properties follow directly from this definition:

1. **Empty set property:** If either $A = \phi$ or $B = \phi$, no ordered pair $(a, b)$ can be formed, so $A \times B = \phi$.
2. **Counting property:** If $n(A) = p$ and $n(B) = q$, then each of the $p$ choices for the first entry can be paired with any of the $q$ choices for the second entry, giving:

$$
n(A \times B) = pq
$$

### Example 1: Recovering Sets from a Cartesian Product

If $A \times B = \{(p, x), (p, y), (q, x), (q, y)\}$, find $A$ and $B$.

**Idea / Strategy:** By definition, $A$ consists of all first entries of the ordered pairs in $A \times B$, and $B$ consists of all second entries.

1. Collect all distinct first components from the ordered pairs $(p, x), (p, y), (q, x), (q, y)$:

$$
A = \{p, q\}
$$

2. Collect all distinct second components from the same ordered pairs:

$$
B = \{x, y\}
$$

3. **Edge-case check:** Notice $n(A) = 2$ and $n(B) = 2$, so $n(A \times B) = 2 \times 2 = 4$, which matches the $4$ given ordered pairs.

### Example 2: Reconstructing a Full Cartesian Product from Partial Pairs

If $A$ and $B$ are two sets, $A \times B$ consists of $6$ elements, and three elements of $A \times B$ are $(2, 5)$, $(3, 7)$, and $(4, 7)$, find $A \times B$.

**Idea / Strategy:** Extract the guaranteed elements of $A$ and $B$ from the given pairs, then use $n(A \times B) = 6$ to verify that no elements are missing.

1. Since $(2, 5), (3, 7), (4, 7) \in A \times B$, the first components $2, 3, 4$ must belong to $A$, and the second components $5, 7$ must belong to $B$.
2. Thus, $A$ has at least $3$ elements ($\{2, 3, 4\}$) and $B$ has at least $2$ elements ($\{5, 7\}$).
3. Since $n(A \times B) = n(A) \cdot n(B) = 6$ and $3 \times 2 = 6$, there cannot be any additional elements in $A$ or $B$. Therefore:

$$
A = \{2, 3, 4\}, \qquad B = \{5, 7\}
$$

4. Form all $6$ ordered pairs $(a, b)$ with $a \in A$ and $b \in B$:

$$
A \times B = \{(2, 5), (2, 7), (3, 5), (3, 7), (4, 5), (4, 7)\}
$$

## Introduction to a Relation from $A$ to $B$

Let $A$ and $B$ be two sets. A **relation** $R$ from set $A$ to set $B$ is simply any subset of the Cartesian product $A \times B$:

$$
R \text{ is a relation from } A \text{ to } B \iff R \subseteq A \times B
$$

If an ordered pair $(a, b) \in R$, we write **$aRb$** (read "$a$ is related to $b$ under $R$"). In this case:
- $b$ is called the **image** of $a$ under $R$.
- $a$ is called the **preimage** of $b$ under $R$.

If $(a, b) \notin R$, we write **$a \not R b$** (read "$a$ is not related to $b$ under $R$").

### Example 3: Checking Relation Membership and $aRb$ Notation

Let $A = \{1, 2, 3\}$ and $B = \{a, b, c\}$, and consider $R = \{(1, b), (2, c), (1, a), (3, a)\}$. Verify that $R$ is a relation from $A$ to $B$, and express which elements are related using $aRb$ and $a \not R b$ notation.

**Idea / Strategy:** Check that every first coordinate lies in $A$ and every second coordinate lies in $B$ so that $R \subseteq A \times B$, then translate membership into $aRb$ statements.

1. For each pair $(x, y) \in R$:
   - In $(1, b)$: $1 \in A$ and $b \in B$.
   - In $(2, c)$: $2 \in A$ and $c \in B$.
   - In $(1, a)$: $1 \in A$ and $a \in B$.
   - In $(3, a)$: $3 \in A$ and $a \in B$.
2. Every pair in $R$ belongs to $A \times B$, so $R \subseteq A \times B$. Hence, $R$ is a valid relation from $A$ to $B$.
3. Since $(1, b), (2, c), (1, a), (3, a) \in R$, we write:

$$
1Rb, \quad 2Rc, \quad 1Ra, \quad 3Ra
$$

4. On the other hand, $(2, b) \notin R$, so we write $2 \not R b$. Similarly, $1 \not R c$, $2 \not R a$, $3 \not R b$, and $3 \not R c$.
5. In terms of images and preimages: $b$ and $a$ are images of $1$ under $R$, while $1$ and $3$ are preimages of $a$ under $R$. Notice that in a general relation, a single element of $A$ can have multiple images in $B$, and an element of $B$ can have multiple preimages in $A$.

## Total Number of Relations from $A$ to $B$

How many different relations can possibly be defined from a finite set $A$ to a finite set $B$?

**Derivation:**
Let $A$ and $B$ be two finite sets with $n(A) = m$ and $n(B) = n$.
1. By the counting property of Cartesian products, $A \times B$ contains $mn$ ordered pairs:

$$
n(A \times B) = mn
$$

2. Every relation $R$ from $A$ to $B$ is a subset of $A \times B$.
3. A finite set with $k$ elements has exactly $2^k$ subsets (for each element, we independently choose whether to include it or exclude it). Setting $k = mn$:

$$
\text{Total number of relations from } A \text{ to } B = 2^{mn}
$$

### Example 4: Counting All Possible Relations

Let $A = \{1, 2, 3\}$ and $B = \{p, q\}$. Find the total number of relations that can be defined from $A$ to $B$.

**Idea / Strategy:** Count $m = n(A)$ and $n = n(B)$, then apply the $2^{mn}$ formula.

1. Here $m = n(A) = 3$ and $n = n(B) = 2$.
2. The number of ordered pairs in $A \times B$ is $mn = 3 \times 2 = 6$.
3. Each subset of $A \times B$ defines a distinct relation from $A$ to $B$. Therefore:

$$
\text{Total number of relations} = 2^{mn} = 2^{3 \times 2} = 2^6 = 64
$$

### Example 5: Counting Non-Empty Relations (JEE Level)

Let $A = \{1, 2, 3\}$ and $B = \{a, b, c\}$. How many **non-empty** relations can be defined from $A$ to $B$?

**Idea / Strategy:** First compute the total number of relations $2^{mn}$, which includes the empty subset $\phi \subseteq A \times B$, and then subtract $1$ for the empty relation.

1. Here $m = n(A) = 3$ and $n = n(B) = 3$.
2. Total number of subsets of $A \times B$ is:

$$
2^{mn} = 2^{3 \times 3} = 2^9 = 512
$$

3. Exactly one of these $512$ subsets is the empty set $\phi$ (the empty relation, which has $0$ ordered pairs).
4. Subtracting the empty relation gives:

$$
\text{Number of non-empty relations} = 2^9 - 1 = 512 - 1 = 511
$$

## Domain and Range of a Relation

When a relation $R$ is defined from $A$ to $B$, not every element of $A$ or $B$ has to appear in $R$. The **domain** and **range** pick out only the elements that actually participate.

Let $R$ be a relation from set $A$ to set $B$.
- The **domain** of $R$ is the set of all first components (coordinates) of the ordered pairs in $R$:

$$
\text{Domain}(R) = \{a : (a, b) \in R\} \subseteq A
$$

- The **range** of $R$ is the set of all second components (coordinates) of the ordered pairs in $R$:

$$
\text{Range}(R) = \{b : (a, b) \in R\} \subseteq B
$$

Notice the strict subset relationship: $\text{Dom}(R)$ is always a subset of $A$, and $\text{Range}(R)$ is always a subset of $B$, though they need not equal $A$ and $B$.

### Example 6: Finding Domain and Range from a Rule ($x > y$)

Let $A = \{1, 3, 5, 7\}$ and $B = \{2, 4, 6, 8\}$ be two sets, and let $R$ be a relation from $A$ to $B$ defined by $(x, y) \in R \iff x > y$. Write $R$ in roster form and find $\text{Dom}(R)$ and $\text{Range}(R)$.

**Idea / Strategy:** Test each $x \in A$ against every $y \in B$ to see which pairs satisfy $x > y$, then collect the unique first coordinates for the domain and unique second coordinates for the range.

1. Test each element $x \in A$:
   - For $x = 1$: No element $y \in B = \{2, 4, 6, 8\}$ satisfies $1 > y$. So $1$ is not related to any element of $B$.
   - For $x = 3$: Only $y = 2$ satisfies $3 > y$, giving $(3, 2) \in R$ (i.e., $3R2$).
   - For $x = 5$: $y = 2$ and $y = 4$ satisfy $5 > y$, giving $(5, 2), (5, 4) \in R$ (i.e., $5R2, 5R4$).
   - For $x = 7$: $y = 2, 4, 6$ satisfy $7 > y$, giving $(7, 2), (7, 4), (7, 6) \in R$ (i.e., $7R2, 7R4, 7R6$).
2. Therefore, in roster form:

$$
R = \{(3, 2), (5, 2), (5, 4), (7, 2), (7, 4), (7, 6)\}
$$

3. Collect all first components to get the domain, and all second components to get the range:

$$
\text{Dom}(R) = \{3, 5, 7\} \subseteq A, \qquad \text{Range}(R) = \{2, 4, 6\} \subseteq B
$$

4. **Edge-case check:** Notice that $1 \in A$ is excluded from $\text{Dom}(R)$, and $8 \in B$ is excluded from $\text{Range}(R)$, because neither participates in any pair satisfying $x > y$.

### Example 7: Domain, Range, Images, and Preimages

For $A = \{1, 2, 3\}$, $B = \{a, b, c\}$, and $R = \{(1, b), (2, c), (1, a), (3, a)\}$, find $\text{Dom}(R)$ and $\text{Range}(R)$.

**Idea / Strategy:** Extract the set of all first coordinates for $\text{Dom}(R)$ and the set of all second coordinates for $\text{Range}(R)$, removing duplicates as sets do not repeat elements.

1. First coordinates appearing in $R$ are $1, 2, 1, 3$. Removing duplicates:

$$
\text{Dom}(R) = \{1, 2, 3\} = A
$$

2. Second coordinates appearing in $R$ are $b, c, a, a$. Removing duplicates:

$$
\text{Range}(R) = \{a, b, c\} = B
$$

## Inverse Relation ($R^{-1}$)

If a relation $R$ goes from $A$ to $B$, we can reverse every pairing to obtain a relation going in the opposite direction, from $B$ to $A$.

Let $A$ and $B$ be two sets and let $R$ be a relation from $A$ to $B$. The **inverse relation** of $R$, denoted by $R^{-1}$, is a relation from $B$ to $A$ defined by:

$$
R^{-1} = \{(b, a) : (a, b) \in R\}
$$

From this definition, two fundamental properties follow immediately:

1. **Membership equivalence:**

$$
(a, b) \in R \iff (b, a) \in R^{-1}
$$

2. **Domain–Range swap:** Because every $(a, b) \in R$ becomes $(b, a) \in R^{-1}$, the first components of $R$ become the second components of $R^{-1}$, and the second components of $R$ become the first components of $R^{-1}$:

$$
\text{Dom}(R) = \text{Range}(R^{-1}) \quad \text{and} \quad \text{Range}(R) = \text{Dom}(R^{-1})
$$

### Example 8: Linear Equation Relation on $\{1, 2, \dots, 10\}$ (Worked Illustration)

Let $A$ be the set of the first ten natural numbers, $A = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$, and let $R$ be a relation on $A$ defined by:

$$
(x, y) \in R \iff x + 2y = 10
$$

that is, $R = \{(x, y) : x \in A,\; y \in A \text{ and } x + 2y = 10\}$. Express $R$ and $R^{-1}$ as sets of ordered pairs, and determine:
1. $\text{Dom}(R)$ and $\text{Dom}(R^{-1})$
2. $\text{Range}(R)$ and $\text{Range}(R^{-1})$

**Idea / Strategy:** Solve $x + 2y = 10$ for $y$ in terms of $x$, test every $x \in A$ to check whether $y$ is also in $A$, list $R$, reverse each pair to get $R^{-1}$, and verify the domain–range swap.

1. Rewrite the relation condition:

$$
(x, y) \in R \iff x + 2y = 10 \iff y = \frac{10 - x}{2}, \quad \text{where } x, y \in A
$$

2. Test values of $x \in \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$:
   - If $x = 1$: $y = \frac{10 - 1}{2} = \frac{9}{2} \notin A$. Similarly, for any odd $x \in \{1, 3, 5, 7, 9\}$, $10 - x$ is odd, so $y = \frac{10 - x}{2}$ is not an integer and hence not in $A$.
   - If $x = 2$: $y = \frac{10 - 2}{2} = 4 \in A \implies (2, 4) \in R$.
   - If $x = 4$: $y = \frac{10 - 4}{2} = 3 \in A \implies (4, 3) \in R$.
   - If $x = 6$: $y = \frac{10 - 6}{2} = 2 \in A \implies (6, 2) \in R$.
   - If $x = 8$: $y = \frac{10 - 8}{2} = 1 \in A \implies (8, 1) \in R$.
   - If $x = 10$: $y = \frac{10 - 10}{2} = 0 \notin A$ (since $A$ starts at $1$).
3. Thus, $1, 3, 5, 7, 9, 10$ are not related to any element of $A$, and the relation $R$ is:

$$
R = \{(2, 4), (4, 3), (6, 2), (8, 1)\}
$$

4. Reversing each ordered pair $(x, y) \in R$ to $(y, x)$ gives the inverse relation $R^{-1}$:

$$
R^{-1} = \{(4, 2), (3, 4), (2, 6), (1, 8)\}
$$

5. Reading off the domains and ranges:

$$
\text{Dom}(R) = \{2, 4, 6, 8\} = \text{Range}(R^{-1})
$$

$$
\text{Range}(R) = \{4, 3, 2, 1\} = \text{Dom}(R^{-1})
$$

### Example 9: Inverse of an Inequality Relation (JEE Level)

Using $A = \{1, 3, 5, 7\}$ and $B = \{2, 4, 6, 8\}$ with the relation $R$ from $A$ to $B$ given by $(x, y) \in R \iff x > y$, find $R^{-1}$ in both roster form and set-builder form, and verify $\text{Dom}(R^{-1})$ and $\text{Range}(R^{-1})$.

**Idea / Strategy:** Swap the coordinates of every pair in $R$ for roster form, and swap the roles of $x$ and $y$ in the defining condition for set-builder form.

1. From Example 6, we know:

$$
R = \{(3, 2), (5, 2), (5, 4), (7, 2), (7, 4), (7, 6)\}
$$

2. Reversing each ordered pair $(x, y) \in R$ to $(y, x)$ gives $R^{-1}$ from $B$ to $A$:

$$
R^{-1} = \{(2, 3), (2, 5), (4, 5), (2, 7), (4, 7), (6, 7)\}
$$

3. In set-builder form, $(y, x) \in R^{-1} \iff (x, y) \in R \iff x > y$, which is equivalent to $y < x$:

$$
R^{-1} = \{(y, x) \in B \times A : y < x\}
$$

4. Reading off the domain and range of $R^{-1}$:

$$
\text{Dom}(R^{-1}) = \{2, 4, 6\} = \text{Range}(R), \qquad \text{Range}(R^{-1}) = \{3, 5, 7\} = \text{Dom}(R)
$$

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Cartesian Product | $A \times B = \{(a, b) \mid a \in A, b \in B\}$ | $A \times B = \phi$ if $A = \phi$ or $B = \phi$ |
| Size of Cartesian Product | $n(A \times B) = pq$ | $n(A) = p$, $n(B) = q$ |
| Relation from $A$ to $B$ | $R \subseteq A \times B$ | $aRb \iff (a, b) \in R$ |
| Total Number of Relations | $2^{mn}$ | $n(A) = m$, $n(B) = n$ |
| Domain of $R$ | $\text{Dom}(R) = \{a : (a, b) \in R\}$ | $\text{Dom}(R) \subseteq A$ |
| Range of $R$ | $\text{Range}(R) = \{b : (a, b) \in R\}$ | $\text{Range}(R) \subseteq B$ |
| Inverse Relation | $R^{-1} = \{(b, a) : (a, b) \in R\}$ | $R^{-1} \subseteq B \times A$; $(a, b) \in R \iff (b, a) \in R^{-1}$ |
| Inverse Domain & Range | $\text{Dom}(R) = \text{Range}(R^{-1})$ and $\text{Range}(R) = \text{Dom}(R^{-1})$ | Holds for any relation $R$ |

## Common Mistakes and JEE Traps

| Trap | Wrong Thinking | Right Approach |
| :--- | :--- | :--- |
| Confusing $A \times B$ with $B \times A$ | Assuming $(a, b)$ and $(b, a)$ are the same pair. | Ordered pairs depend on order: $(1, a) \in A \times B$, whereas $(a, 1) \in B \times A$. |
| Counting relations as $m \cdot n$ or $2^{m+n}$ | Thinking the number of relations from $A$ to $B$ is $mn$ or $2^{m+n}$. | $n(A \times B) = mn$ is the number of ordered pairs; the number of subsets (relations) is $2^{mn}$. |
| Including all of $A$ or $B$ in Domain/Range | Assuming $\text{Dom}(R) = A$ and $\text{Range}(R) = B$ automatically. | Only elements that actually appear in at least one pair $(a, b) \in R$ belong to $\text{Dom}(R)$ or $\text{Range}(R)$. |
| Forgetting boundary values in equation relations | In $x + 2y = 10$ on $A = \{1, \dots, 10\}$, including $(10, 0)$ because $10 + 2(0) = 10$. | Always check that **both** $x \in A$ and $y \in A$; $0 \notin \{1, 2, \dots, 10\}$, so $(10, 0) \notin R$. |

## Quick Check (Try It Yourself)

1. If $A$ has $4$ elements and $B$ has $2$ elements, how many total relations can be defined from $A$ to $B$, and how many of them are non-empty?

<details>
<summary>Show Answer & Explanation</summary>

Here $m = n(A) = 4$ and $n = n(B) = 2$, so $n(A \times B) = 4 \times 2 = 8$.

$$\text{Total number of relations} = 2^{mn} = 2^8 = 256$$

Excluding the empty relation $\phi$, the number of non-empty relations is $256 - 1 = 255$.

</details>

2. Let $A = \{1, 2, 3, 4\}$ and $B = \{1, 4, 9, 16\}$. If $R = \{(x, y) \in A \times B : y = x^2\}$, find $R$, $\text{Dom}(R)$, $\text{Range}(R)$, and $R^{-1}$.

<details>
<summary>Show Answer & Explanation</summary>

Testing each $x \in A$: $(1, 1), (2, 4), (3, 9), (4, 16)$ all have $y \in B$.

$$R = \{(1, 1), (2, 4), (3, 9), (4, 16)\}$$

$$\text{Dom}(R) = \{1, 2, 3, 4\}, \qquad \text{Range}(R) = \{1, 4, 9, 16\}$$

Reversing every ordered pair gives:

$$R^{-1} = \{(1, 1), (4, 2), (9, 3), (16, 4)\}$$

</details>

3. For the relation $R = \{(x, y) : x, y \in \{1, 2, \dots, 10\} \text{ and } x + 2y = 10\}$, why is $(1, \frac{9}{2})$ not in $R^{-1}$?

<details>
<summary>Show Answer & Explanation</summary>

For $x = 1$, $x + 2y = 10$ gives $y = \frac{9}{2}$, which is not in the set $A = \{1, 2, \dots, 10\}$. Therefore $(1, \frac{9}{2}) \notin R$. Since $(b, a) \in R^{-1} \iff (a, b) \in R$, neither $(1, \frac{9}{2})$ nor $(\frac{9}{2}, 1)$ belongs to $R^{-1}$.

</details>

