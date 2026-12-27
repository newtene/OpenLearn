# Equivalence Relations

## Introduction

In everyday life and in mathematics, we constantly group objects that share a common property two fractions like $\frac{1}{2}$ and $\frac{2}{4}$ represent the same value, two triangles with identical side lengths and angles have the same shape and size, and two lines in a plane pointing in the exact same direction are parallel. **Equivalence relations** formalize this idea of "sameness" on any set $A$.

Before diving in, make sure you are comfortable with basic set notation ($a \in A$, $A \times B$), ordered pairs $(a, b)$, and the general definition of a relation $R \subseteq A \times A$ on a set $A$.

---

## Definition of an Equivalence Relation

A relation $R$ on a set $A$ is called an **equivalence relation** on $A$ if and only if it satisfies all three of the following properties simultaneously:

1. **Reflexive:** Every element of $A$ is related to itself.

$$
(a, a) \in R \quad \text{for all } a \in A
$$

2. **Symmetric:** Whenever $a$ is related to $b$, $b$ is also related to $a$.

$$
(a, b) \in R \Rightarrow (b, a) \in R \quad \text{for all } a, b \in A
$$

3. **Transitive:** Whenever $a$ is related to $b$ and $b$ is related to $c$, $a$ is related to $c$.

$$
(a, b) \in R \text{ and } (b, c) \in R \Rightarrow (a, c) \in R \quad \text{for all } a, b, c \in A
$$

We often write $a R b$ as shorthand for $(a, b) \in R$.

### Parallel Lines in a Plane

Consider the set $L$ of all straight lines in a plane, and define a relation $R$ on $L$ by:

![Diagram showing two parallel straight lines marked with matching directional arrows](assets/parallel-lines-notation-svg.webp)
*Figure: Parallel lines in a plane, illustrating an equivalence relation where every line is parallel to itself and parallelism is symmetric and transitive.*

$$
(l_1, l_2) \in R \iff \text{line } l_1 \text{ is parallel to line } l_2 \quad (l_1 \parallel l_2)
$$

Checking the three properties:
- **Reflexive:** Every line is parallel to itself ($l_1 \parallel l_1$), so $(l_1, l_1) \in R$ for all $l_1 \in L$.
- **Symmetric:** If $l_1 \parallel l_2$, then $l_2 \parallel l_1$, so $(l_1, l_2) \in R \Rightarrow (l_2, l_1) \in R$.
- **Transitive:** If $l_1 \parallel l_2$ and $l_2 \parallel l_3$, then $l_1 \parallel l_3$, so $(l_1, l_2) \in R$ and $(l_2, l_3) \in R \Rightarrow (l_1, l_3) \in R$.

Hence, "is parallel to" on the set of all lines in a plane is an **equivalence relation**.

### Crucial Note: Symmetric and Transitive Does Not Imply Reflexive

It is **not necessary** that every relation which is symmetric and transitive is also reflexive.

Why? Symmetry and transitivity are conditional ("if $(a, b) \in R$, then..."). If an element $a \in A$ is not paired with any element in $R$ at all, symmetry and transitivity never force $(a, a)$ to be in $R$. Reflexivity, by contrast, is unconditional: it demands $(a, a) \in R$ for **every** $a \in A$.

### Example 1: Testing Three Relations on $A = \{a, b, c\}$

Three relations $R_1$, $R_2$, and $R_3$ are defined on the set $A = \{a, b, c\}$ as follows:

1. $R_1 = \{(a, a), (a, b), (a, c), (b, b), (b, c), (c, a), (c, b), (c, c)\}$
2. $R_2 = \{(a, b), (b, a), (a, c), (c, a)\}$
3. $R_3 = \{(a, b), (b, c), (c, a)\}$

Find whether each of $R_1$, $R_2$, and $R_3$ is reflexive, symmetric, and transitive.

**Idea / Strategy:** For a small finite set, check all three conditions element by element: look for $(x, x)$ for every $x \in A$ (reflexivity), reversed pairs $(y, x)$ for every $(x, y) \in R$ (symmetry), and chained pairs $(x, z)$ whenever $(x, y), (y, z) \in R$ (transitivity). One counterexample is enough to disprove a property.

**Solution:**

**For $R_1$:**
- **Reflexive:** Clearly, $(a, a), (b, b), (c, c) \in R_1$. So $R_1$ is **reflexive** on $A$.
- **Symmetric:** We observe that $(a, b) \in R_1$, but $(b, a) \notin R_1$. So $R_1$ is **not symmetric** on $A$.
- **Transitive:** We find that $(b, c) \in R_1$ and $(c, a) \in R_1$, but $(b, a) \notin R_1$. So $R_1$ is **not transitive** on $A$.

**For $R_2$:**
- **Reflexive:** Since $(a, a), (b, b), (c, c) \notin R_2$, $R_2$ is **not reflexive** on $A$.
- **Symmetric:** Interchanging the components of every ordered pair in $R_2$ gives $(b, a), (a, b), (c, a), (a, c)$, all of which are in $R_2$. So $R_2$ is **symmetric** on $A$.
- **Transitive:** Clearly $(c, a) \in R_2$ and $(a, b) \in R_2$, but $(c, b) \notin R_2$. So $R_2$ is **not transitive** on $A$.

**For $R_3$:**
- **Reflexive:** None of $(a, a), (b, b), (c, c)$ belongs to $R_3$. So $R_3$ is **not reflexive** on $A$.
- **Symmetric:** Clearly $(b, c) \in R_3$, but $(c, b) \notin R_3$. So $R_3$ is **not symmetric** on $A$.
- **Transitive:** Clearly $(b, c) \in R_3$ and $(c, a) \in R_3$, but $(b, a) \notin R_3$. So $R_3$ is **not transitive** on $A$.

None of $R_1, R_2, R_3$ is an equivalence relation on $A$.

### Example 2: Congruence of Triangles in a Plane

Show that the relation "is congruent to" on the set $S$ of all triangles in a plane is an equivalence relation.

![Diagram illustrating congruent triangles with matching sides and angles](assets/congruent-triangles-svg.webp)
*Figure: Congruent triangles have identical shape and size, forming an equivalence relation on the set of all triangles in a plane.*

**Idea / Strategy:** Translate the geometric relation $\Delta_1 \cong \Delta_2$ into ordered pairs $(\Delta_1, \Delta_2) \in R$ and verify reflexivity, symmetry, and transitivity using the basic geometric properties of congruence.

**Solution:**

Let $S$ be the set of all triangles in a plane, and let $R$ be the relation on $S$ defined by:

$$
(\Delta_1, \Delta_2) \in R \iff \text{triangle } \Delta_1 \text{ is congruent to triangle } \Delta_2 \quad (\Delta_1 \cong \Delta_2)
$$

1. **Reflexivity:** For each triangle $\Delta \in S$, every triangle is congruent to itself:

$$
\Delta \cong \Delta \Rightarrow (\Delta, \Delta) \in R \quad \text{for all } \Delta \in S
$$

So $R$ is **reflexive** on $S$.

2. **Symmetry:** Let $\Delta_1, \Delta_2 \in S$ such that $(\Delta_1, \Delta_2) \in R$. Then:

$$
(\Delta_1, \Delta_2) \in R \Rightarrow \Delta_1 \cong \Delta_2 \Rightarrow \Delta_2 \cong \Delta_1 \Rightarrow (\Delta_2, \Delta_1) \in R
$$

So $R$ is **symmetric** on $S$.

3. **Transitivity:** Let $\Delta_1, \Delta_2, \Delta_3 \in S$ such that $(\Delta_1, \Delta_2) \in R$ and $(\Delta_2, \Delta_3) \in R$. Then:

$$
(\Delta_1, \Delta_2) \in R \text{ and } (\Delta_2, \Delta_3) \in R \Rightarrow \Delta_1 \cong \Delta_2 \text{ and } \Delta_2 \cong \Delta_3 \Rightarrow \Delta_1 \cong \Delta_3 \Rightarrow (\Delta_1, \Delta_3) \in R
$$

So $R$ is **transitive** on $S$.

Hence, $R$ being reflexive, symmetric, and transitive is an **equivalence relation** on $S$.

### Example 3: Comparing $a \geq b$ and $|a| = |b|$ on $\mathbb{R}$

Let a relation $R$ be defined on the set $\mathbb{R}$ of real numbers as follows:
(i) $a R b \iff a \geq b$
(ii) $a R b \iff |a| = |b|$
Determine which of the above relations are equivalence relations.

**Idea / Strategy:** Test all three properties on $\mathbb{R}$ for each relation. For (i), watch out for asymmetry when $a > b$; for (ii), use properties of equality on absolute values.

**Solution:**

**(i) $a R b \iff a \geq b$ on $\mathbb{R}$:**

- **Reflexive:** For any $a \in \mathbb{R}$, we have $a \geq a$ (since $a = a$). Therefore, $a R a$ for all $a \in \mathbb{R}$, so $R$ is **reflexive**.
- **Symmetric:** Suppose $a R b$, so $a \geq b$. If $a > b$, then $b \geq a$ is false, so $a R b$ does not imply $b R a$ (for instance, $3 \geq 2$ so $3 R 2$, but $2 \not\geq 3$). Therefore, $R$ is **not symmetric**.
- **Transitive:** Suppose $a R b$ and $b R c$. Then $a \geq b$ and $b \geq c$, which implies $a \geq c$, so $a R c$. Therefore, $R$ is **transitive**.

Since $R$ is reflexive and transitive but **not symmetric**, $R$ is **not an equivalence relation** on $\mathbb{R}$.

**(ii) $a R b \iff |a| = |b|$ on $\mathbb{R}$:**

- **Reflexive:** For any $a \in \mathbb{R}$, $|a| = |a|$, so $a R a$ for all $a \in \mathbb{R}$. Thus $R$ is **reflexive**.
- **Symmetric:** Suppose $a R b$. Then $|a| = |b| \Rightarrow |b| = |a| \Rightarrow b R a$. Thus $R$ is **symmetric**.
- **Transitive:** Suppose $a R b$ and $b R c$. Then $|a| = |b|$ and $|b| = |c| \Rightarrow |a| = |c| \Rightarrow a R c$. Thus $R$ is **transitive**.

Since $R$ is reflexive, symmetric, and transitive, $R$ is an **equivalence relation** on $\mathbb{R}$.

---

## Equivalence Relations Based on Divisibility

A classic JEE family of equivalence relations defines $x R y$ by "$x - y$ is divisible by a fixed integer $n$" (or a specific number like $5$).

The core algebraic idea is to rewrite "$x - y$ is divisible by $n$" as an equation using an integer multiplier:

$$
x - y = np \quad \text{for some } p \in \mathbb{Z}
$$

From this single equation, the three proofs follow cleanly:
- **Reflexivity:** $x - x = 0 = 0 \times n$, and $0 \in \mathbb{Z}$.
- **Symmetry:** Negate the equation: $y - x = n(-p)$, and $-p \in \mathbb{Z}$ whenever $p \in \mathbb{Z}$.
- **Transitivity:** Add two equations: $(x - y) + (y - z) = np + nq \Rightarrow x - z = n(p + q)$, and $p + q \in \mathbb{Z}$ whenever $p, q \in \mathbb{Z}$.

### Example 4: Divisibility by $5$ on Natural Numbers $\mathbb{N}$

Prove that the relation $R$ on the set $\mathbb{N}$ of natural numbers defined by $x R y \iff (x - y)$ is divisible by $5$ is an equivalence relation.

**Idea / Strategy:** Even though $x$ and $y$ are natural numbers ($\mathbb{N}$), the quotient $p$ in $x - y = 5p$ can be zero or negative (for example, $2 - 7 = 5(-1)$). Always specify $p, q \in \mathbb{Z}$ (integers), not $\mathbb{N}$.

**Solution:**

1. **Reflexive:** Let $x \in \mathbb{N}$. Then:

$$
x - x = 0 = 0 \times 5
$$

Since $0$ is an integer, $x - x$ is divisible by $5$, so $x R x$ for all $x \in \mathbb{N}$. Thus $R$ is **reflexive**.

2. **Symmetric:** Let $x, y \in \mathbb{N}$ such that $x R y$. Then $(x - y)$ is divisible by $5$, so:

$$
x - y = 5p \quad \text{for some } p \in \mathbb{Z}
$$

Multiplying both sides by $-1$:

$$
y - x = 5(-p)
$$

Since $p \in \mathbb{Z} \Rightarrow -p \in \mathbb{Z}$, $(y - x)$ is divisible by $5$, which means $y R x$. Thus $R$ is **symmetric**.

3. **Transitive:** Let $x, y, z \in \mathbb{N}$ such that $x R y$ and $y R z$. Then:

$$
x - y = 5p \quad \text{and} \quad y - z = 5q \quad \text{for some } p, q \in \mathbb{Z}
$$

Adding the two equations:

$$
(x - y) + (y - z) = 5p + 5q \Rightarrow x - z = 5(p + q)
$$

Since $p, q \in \mathbb{Z} \Rightarrow p + q \in \mathbb{Z}$, $(x - z)$ is divisible by $5$, so $x R z$. Thus $R$ is **transitive**.

Since $R$ is reflexive, symmetric, and transitive, $R$ is an **equivalence relation** on $\mathbb{N}$.

### Example 5: Divisibility by $n$ on Integers $\mathbb{Z}$

Prove that the relation $R$ on the set $\mathbb{Z}$ of all integers defined by $(x, y) \in R \iff x - y$ is divisible by $n$ is an equivalence relation on $\mathbb{Z}$.

**Idea / Strategy:** Generalize the divisibility-by-$5$ argument to any fixed nonzero integer $n$. Express divisibility as $a - b = np$ with $p \in \mathbb{Z}$ and verify closure of $\mathbb{Z}$ under negation and addition.

**Solution:**

1. **Reflexivity:** For any $a \in \mathbb{Z}$, we have:

$$
a - a = 0 = 0 \times n
$$

Thus $a - a$ is divisible by $n$, so $(a, a) \in R$ for all $a \in \mathbb{Z}$. Hence $R$ is **reflexive** on $\mathbb{Z}$.

2. **Symmetry:** Let $(a, b) \in R$. Then $(a - b)$ is divisible by $n$, so:

$$
a - b = np \quad \text{for some } p \in \mathbb{Z}
$$

$$
\Rightarrow b - a = n(-p)
$$

Since $p \in \mathbb{Z} \Rightarrow -p \in \mathbb{Z}$, $(b - a)$ is divisible by $n$, so $(b, a) \in R$. Thus $(a, b) \in R \Rightarrow (b, a) \in R$ for all $a, b \in \mathbb{Z}$, and $R$ is **symmetric** on $\mathbb{Z}$.

3. **Transitivity:** Let $a, b, c \in \mathbb{Z}$ such that $(a, b) \in R$ and $(b, c) \in R$. Then:

$$
a - b = np \quad \text{and} \quad b - c = nq \quad \text{for some } p, q \in \mathbb{Z}
$$

Adding these two equations:

$$
(a - b) + (b - c) = np + nq \Rightarrow a - c = n(p + q)
$$

Since $p, q \in \mathbb{Z} \Rightarrow p + q \in \mathbb{Z}$, $(a - c)$ is divisible by $n$, so $(a, c) \in R$. Thus $R$ is **transitive** on $\mathbb{Z}$.

Since $R$ is reflexive, symmetric, and transitive, $R$ is an **equivalence relation** on $\mathbb{Z}$.

---

## Equivalence Relations on Ordered Pairs ($A \times A$)

Sometimes the underlying set is itself a Cartesian product, such as $\mathbb{N} \times \mathbb{N}$. Here, each **element** of the set is an ordered pair $(a, b)$, and the relation connects two ordered pairs $(a, b)$ and $(c, d)$.

When proving transitivity for equations involving products on $\mathbb{N} \times \mathbb{N}$, we can safely divide by natural numbers because $0 \notin \mathbb{N}$ (natural numbers are positive integers $\{1, 2, 3, \dots\}$).

### Example 6: Cross-Multiplication Relation on $\mathbb{N} \times \mathbb{N}$

In the set $\mathbb{N} \times \mathbb{N}$, consider the relation $R$ defined as:

$$
(a, b) R (c, d) \iff ad = bc \quad \text{for } a, b, c, d \in \mathbb{N}
$$

Show that $R$ is an equivalence relation.

**Idea / Strategy:** Treat each pair $(x, y) \in \mathbb{N} \times \mathbb{N}$ as a single element. Use commutativity of multiplication in $\mathbb{N}$ for reflexivity and symmetry. For transitivity, substitute $x_2$ from the second equation into the first (valid because $y_3 \in \mathbb{N}$, so $y_3 \neq 0$, and $y_2 \neq 0$).

**Solution:**

1. **Reflexive:** Let $(x, y) \in \mathbb{N} \times \mathbb{N}$. By commutativity of multiplication in $\mathbb{N}$:

$$
xy = yx
$$

Therefore, $(x, y) R (x, y)$ for all $(x, y) \in \mathbb{N} \times \mathbb{N}$, so $R$ is **reflexive**.

2. **Symmetric:** Let $(x, y), (p, q) \in \mathbb{N} \times \mathbb{N}$ such that $(x, y) R (p, q)$. Then:

$$
xq = yp \Rightarrow yp = xq \Rightarrow py = qx \quad \text{(by commutativity in } \mathbb{N}\text{)}
$$

$$
\Rightarrow (p, q) R (x, y)
$$

Thus $R$ is **symmetric**.

3. **Transitive:** Let $(x_1, y_1), (x_2, y_2), (x_3, y_3) \in \mathbb{N} \times \mathbb{N}$ such that $(x_1, y_1) R (x_2, y_2)$ and $(x_2, y_2) R (x_3, y_3)$. Then:

$$
x_1 y_2 = y_1 x_2 \quad \text{(1)}
$$

$$
x_2 y_3 = y_2 x_3 \quad \text{(2)}
$$

Since $y_3 \in \mathbb{N}$ ($y_3 \neq 0$), from (2) we have $x_2 = \frac{y_2 x_3}{y_3}$. Substituting this expression for $x_2$ into (1):

$$
x_1 y_2 = y_1 \left(\frac{y_2 x_3}{y_3}\right)
$$

Multiplying both sides by $y_3$ and dividing by $y_2$ (valid since $y_2 \in \mathbb{N}$, so $y_2 \neq 0$):

$$
x_1 y_3 = y_1 x_3
$$

$$
\Rightarrow (x_1, y_1) R (x_3, y_3)
$$

Therefore, $R$ is **transitive**.

Hence, the relation $R$ defined on $\mathbb{N} \times \mathbb{N}$ is an **equivalence relation**.

---

## Quick Formula Summary

| Concept | Formula / Condition | Domain / Requirement |
|---|---|---|
| **Reflexive** | $(a, a) \in R$ | Must hold for **all** $a \in A$ |
| **Symmetric** | $(a, b) \in R \Rightarrow (b, a) \in R$ | Must hold for **all** $a, b \in A$ |
| **Transitive** | $(a, b) \in R \text{ and } (b, c) \in R \Rightarrow (a, c) \in R$ | Must hold for **all** $a, b, c \in A$ |
| **Equivalence Relation** | Reflexive + Symmetric + Transitive | All three must hold on $A$ |
| **Congruence Modulo $n$** | $x - y = np$ | $x, y \in \mathbb{Z}$ (or $\mathbb{N}$), $p \in \mathbb{Z}$ |

---

## Common Mistakes and JEE Traps

| Wrong Assumption | Why It Fails (Right Approach) |
|---|---|
| **"Symmetric + Transitive automatically implies Reflexive."** | False! If an element $a \in A$ is not related to any element, $(a, a)$ need not be in $R$. Always check reflexivity separately for **every** $a \in A$. |
| **Restricting $p$ to $\mathbb{N}$ in $x - y = 5p$ on $\mathbb{N}$.** | Even when $x, y \in \mathbb{N}$, $x - y$ can be $0$ (if $x = y$) or negative (if $x < y$). The multiplier $p$ must be in $\mathbb{Z}$, not $\mathbb{N}$. |
| **Confusing Identity Relation $I_A$ with Reflexive Relation.** | Every identity relation $I_A = \{(a, a) : a \in A\}$ is reflexive, but a reflexive relation can contain extra pairs $(a, b)$ with $a \neq b$. |
| **Testing only $a = b$ when checking symmetry of $a \geq b$.** | Symmetry must hold for **all** pairs $(a, b) \in R$. Even though $a = b$ gives $b \geq a$, choosing $a > b$ (like $3 \geq 2$) breaks symmetry. |

---

## Quick Check (Try It Yourself)

1. A relation $R$ on $A = \{1, 2, 3\}$ is defined as $R = \{(1, 1), (2, 2)\}$. Is $R$ symmetric? Is $R$ transitive? Is $R$ an equivalence relation on $A$?

<details>
<summary>Show Answer & Explanation</summary>

- **Symmetric:** Yes. Every pair in $R$ is of the form $(x, x)$, so reversing it gives $(x, x) \in R$.
- **Transitive:** Yes. Whenever $(x, y) \in R$ and $(y, z) \in R$, we have $x = y = z$, so $(x, z) \in R$.
- **Equivalence Relation:** **No**, because $R$ is **not reflexive** on $A = \{1, 2, 3\}$ since $3 \in A$ but $(3, 3) \notin R$. This directly illustrates that a symmetric and transitive relation need not be reflexive.

</details>

2. Let $R$ be a relation on $\mathbb{R}$ defined by $a R b \iff |a| = |b|$. Does $(-4, 4) \in R$? Does $(4, -4) \in R$? Which property does this pair illustrate?

<details>
<summary>Show Answer & Explanation</summary>

Since $|-4| = 4 = |4|$, we have $(-4, 4) \in R$. Reversing the order gives $|4| = |-4|$, so $(4, -4) \in R$. This illustrates **symmetry** of the relation $R$.

</details>

3. In the relation $R$ on $\mathbb{N} \times \mathbb{N}$ defined by $(a, b) R (c, d) \iff ad = bc$, check whether $(2, 3) R (6, 9)$ and $(6, 9) R (10, 15)$, and verify that $(2, 3) R (10, 15)$ holds.

<details>
<summary>Show Answer & Explanation</summary>

- For $(2, 3) R (6, 9)$: $2 \times 9 = 18$ and $3 \times 6 = 18$, so $18 = 18$ holds.
- For $(6, 9) R (10, 15)$: $6 \times 15 = 90$ and $9 \times 10 = 90$, so $90 = 90$ holds.
- For $(2, 3) R (10, 15)$: $2 \times 15 = 30$ and $3 \times 10 = 30$, so $30 = 30$ holds, confirming **transitivity** on these pairs.

</details>

