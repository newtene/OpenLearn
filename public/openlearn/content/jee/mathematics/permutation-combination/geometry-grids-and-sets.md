# Geometric Grid, Set, and Station Problems

## Introduction

In JEE Mathematics, counting problems rarely arrive as bare "pick $r$ objects from $n$" exercises. Instead, they are disguised inside geometry (counting lines, triangles, and diagonal intersections), coordinate grids (shortest paths), set theory (counting subset pairs under intersection or union rules), and constrained selections (railway station stops and couple-free committees).

Mastering these problem families is high-leverage because they all rely on the **same core toolkit**:
- **Overcounting and subtracting invalid cases** (collinear points, degenerate triangles, repeated original lines, or equal subsets).
- **Bijections and step-encoding** (turning a grid path into a string of $H$ and $V$ moves, or turning a subset pair into a per-element choice).
- **The Multiplication Principle** for independent stages.

**Prerequisites:** Basic familiarity with $^nC_r = \frac{n!}{r!(n-r)!}$, permutations of alike objects $\frac{n!}{p!q!}$, and the Addition and Multiplication Principles.

---

## Geometric Selections: Lines, Triangles, Diagonals, and Intersections

![Regular heptagon and regular octagon with all diagonals drawn](assets/regular-polygon-diagonals.webp)
*Figure: All diagonals drawn in a regular heptagon (odd sides) and a regular octagon (even sides), illustrating interior diagonal intersections.*

### 1. Straight Lines and Triangles from Points (With Collinearity)

Suppose there are $n$ points in a plane, of which $m$ ($m < n$) are collinear, and no other three points are collinear.

- **Intuition:** Every pair of points defines a line, so we start with $^nC_2$ lines. However, the $m$ collinear points all lie on the *same* single line. Picking any $2$ of those $m$ points produces that same line over and over ($^mC_2$ times), so we subtract $^mC_2$ and add $1$ back for the single line they form.
- **Formula (Straight Lines):**

$$
\text{Total straight lines} = {}^nC_2 - {}^mC_2 + 1
$$

- **Intuition for Triangles:** Every $3$ non-collinear points form a triangle. Starting from $^nC_3$ total triples, any triple chosen entirely from the $m$ collinear points collapses into a flat line segment rather than a triangle. Unlike lines, collinear points form *zero* triangles, so we do not add $1$ back.
- **Formula (Triangles):**

$$
\text{Total triangles} = {}^nC_3 - {}^mC_3
$$

### 2. Diagonals and Triangles in a Convex $n$-Gon

Consider a convex polygon with $n$ vertices ($n \ge 3$).

- **Diagonals:** Joining any $2$ of the $n$ vertices gives $^nC_2$ line segments. Of these, $n$ segments are the sides of the polygon, and the rest are diagonals:

$$
\text{Number of diagonals} = {}^nC_2 - n = \frac{n(n-1)}{2} - n = \frac{n(n-3)}{2}
$$

- **Triangles from Vertices:** Total triangles formed by joining vertices is $^nC_3$. We can classify them by how many sides they share with the polygon:
  1. **Exactly two sides common to the polygon:** Choose any three consecutive vertices around the polygon. There are $n$ such triangles.
  2. **Exactly one side common to the polygon:** Choose one of the $n$ sides (2 adjacent vertices). The third vertex cannot be either of the 2 endpoints or the 2 vertices adjacent to them (otherwise it would share two sides), leaving $n - 4$ choices. Thus, there are $n(n-4)$ such triangles.
  3. **No side common to the polygon:** Subtract the two cases above from $^nC_3$:

$$
{}^nC_3 - n(n-4) - n = \frac{n(n-4)(n-5)}{6}
$$

### 3. Parallelograms and Chessboard Rectangles vs. Squares

- **Parallelograms:** If $m$ parallel lines in a plane are intersected by another family of $n$ parallel lines (not parallel to the first family), any parallelogram is uniquely determined by choosing $2$ lines from the first family and $2$ lines from the second family:

$$
\text{Total parallelograms} = {}^mC_2 \times {}^nC_2 = \frac{mn(m-1)(n-1)}{4}
$$

- **Chessboard ($8 \times 8$ grid of squares):** An $8 \times 8$ chessboard is formed by $9$ horizontal lines and $9$ vertical lines.
  - **Total rectangles:** Choose $2$ horizontal and $2$ vertical lines: ${}^9C_2 \times {}^9C_2 = 36 \times 36 = 1296$.
  - **Squares:** A $k \times k$ square can be placed in $(9-k)^2$ positions, so total squares $= 1^2 + 2^2 + \dots + 8^2 = \frac{8(9)(17)}{6} = 204$.
  - **Rectangles that are not squares:** $1296 - 204 = 1092$.

### 4. Intersections of Circles and Lines, Fresh Lines, and Regular Polygon Diagonals

- **Maximum intersection points of $m$ circles and $n$ straight lines:**
  - $n$ lines intersect each other in at most ${}^nC_2 \times 1$ points.
  - $m$ circles and $n$ lines intersect in at most ${}^mC_1 \times {}^nC_1 \times 2$ points (each line cuts each circle in at most 2 points).
  - $m$ circles intersect each other in at most ${}^mC_2 \times 2$ points.

$$
\text{Max intersections} = {}^nC_2 + 2mn + 2 \times {}^mC_2
$$

- **Fresh lines from intersections:** If $n$ straight lines lie in a plane with no two parallel and no three concurrent, they create ${}^nC_2$ intersection points. Joining pairs of these points produces both *new (fresh)* lines and the *original* $n$ lines. Each original line contains $n - 1$ intersection points, so it is formed ${}^{n-1}C_2$ times when joining points.
- **Interior intersections of diagonals of an odd-sided regular polygon:** In an odd-sided regular polygon ($n$ odd), no two diagonals are parallel, and choosing any $4$ vertices gives a unique convex quadrilateral whose two diagonals intersect at a unique point inside the polygon:

$$
\text{Interior intersection points} = {}^nC_4
$$

- **Triangle Inequality Check:** When forming triangles from given segment lengths (not points), a triple $(a, b, c)$ with $a \le b \le c$ forms a valid triangle if and only if $a + b > c$.

---

### Example 1: Triangles from Given Line Segments (Easy)

Given six line segments of lengths $2, 3, 4, 5, 6, 7$ units, find the number of triangles that can be formed using these segments.

**Idea / Strategy:** Count all possible triples of lengths first, then subtract the degenerate/impossible triples that violate the triangle inequality ($a + b > c$).

**Step 1:** Total ways to select $3$ segments out of $6$:

$$
{}^6C_3 = \frac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20
$$

**Step 2:** List all triples $(a, b, c)$ with $a < b < c$ that fail $a + b > c$ (i.e., $a + b \le c$):
- Starting with $2, 3$ ($2+3=5$): $(2, 3, 5)$, $(2, 3, 6)$, $(2, 3, 7)$ $\rightarrow$ $3$ triples.
- Starting with $2, 4$ ($2+4=6$): $(2, 4, 6)$, $(2, 4, 7)$ $\rightarrow$ $2$ triples.
- Starting with $2, 5$ ($2+5=7$): $(2, 5, 7)$ $\rightarrow$ $1$ triple.
- Starting with $3, 4$ ($3+4=7$): $(3, 4, 7)$ $\rightarrow$ $1$ triple.
- All triples starting with $3, 5$ or higher have $a + b \ge 8 > 7$, so they are valid.

**Step 3:** Subtract the $7$ invalid triples:

$$
\text{Valid triangles} = {}^6C_3 - 7 = 20 - 7 = 13
$$

---

### Example 2: Fresh Lines from Intersecting Straight Lines (Medium)

There are $n$ straight lines in a plane, no two of which are parallel and no three of which pass through the same point. Their points of intersection are joined. Find the maximum number of fresh (new) lines thus introduced.

**Idea / Strategy:** Count all lines formed by joining pairs of intersection points, then subtract the overcounted original $n$ lines.

**Step 1:** Find the number of intersection points $P$ of the $n$ lines:

$$
P = {}^nC_2 = \frac{n(n-1)}{2}
$$

**Step 2:** Total lines (old + new) obtained by joining pairs of these $P$ points:

$$
\text{Total lines} = {}^{P}C_2 = {}^{\frac{n(n-1)}{2}}C_2 = \frac{\frac{n(n-1)}{2}\left(\frac{n(n-1)}{2} - 1\right)}{2} = \frac{n(n-1)(n^2 - n - 2)}{8} = \frac{n(n-1)(n-2)(n+1)}{8}
$$

**Step 3:** Subtract the old lines. Each of the $n$ original lines contains $n - 1$ intersection points, so each original line is generated ${}^{n-1}C_2$ times:

$$
\text{Old lines counted} = n \times {}^{n-1}C_2 = n \times \frac{(n-1)(n-2)}{2} = \frac{4n(n-1)(n-2)}{8}
$$

**Step 4:** Subtract old lines from total lines:

$$
\text{Fresh lines} = \frac{n(n-1)(n-2)(n+1)}{8} - \frac{4n(n-1)(n-2)}{8} = \frac{n(n-1)(n-2)\bigl((n+1) - 4\bigr)}{8} = \frac{1}{8}n(n-1)(n-2)(n-3)
$$

*(Domain check: For $n = 3$, there are $3$ intersection points forming a triangle, so $0$ fresh lines; the formula gives $\frac{1}{8}(3)(2)(1)(0) = 0$. For $n = 4$, it gives $\frac{1}{8}(4)(3)(2)(1) = 3$, which matches the 3 diagonals/connectors of a complete quadrilateral.)*

---

### Example 3: Interior Diagonal Intersections in a 2009-Sided Regular Polygon (JEE Level)

Find the number of intersection points of diagonals of a $2009$-sided regular polygon that lie strictly inside the polygon.

**Idea / Strategy:** A point of intersection of two diagonals inside a convex polygon corresponds to the $4$ endpoints of those two diagonals. Check whether any two diagonals can be parallel or whether three diagonals can meet at a single interior point.

**Step 1:** Since $n = 2009$ is **odd**, no two diagonals of the regular $2009$-gon are parallel (and no three diagonals concur at an interior point).

**Step 2:** Choosing any $4$ vertices of the polygon determines a unique convex quadrilateral, whose two diagonals intersect at a unique point inside the polygon.

**Step 3:** Therefore, the number of interior intersection points equals the number of ways to choose $4$ vertices from $2009$:

$$
\text{Number of intersection points} = {}^{2009}C_4
$$

---

## Shortest-Path Grid Problems

Consider a rectangular grid formed by $n$ vertical lines and $m$ horizontal lines.
- **Intuition:** To travel from the bottom-left corner to the top-right corner along a **shortest path**, you must never move backward (left or down). Every shortest path consists of the exact same number of unit steps:
  - $(n - 1)$ horizontal steps ($H$)
  - $(m - 1)$ vertical steps ($V$)
- Since any ordering of these $(n-1)$ identical $H$'s and $(m-1)$ identical $V$'s traces a unique shortest path, the problem reduces to arranging alike objects in a row.
- **Formula:**

![North-east lattice path grid illustration](assets/ne-lattice-grid-paths.webp)
*Figure: Lattice grid illustrating shortest paths built from horizontal and vertical unit steps between vertices.*

$$
\text{Number of shortest paths} = \frac{\bigl((n-1) + (m-1)\bigr)!}{(n-1)!(m-1)!} = {}^{n+m-2}C_{n-1}
$$

- **Passing Through an Intermediate Point $C$:** If the path must pass through an intermediate grid point $C$, split the journey into two independent stages ($A \to C$ and $C \to B$) and multiply the number of shortest paths for each stage.

---

### Example 4: Ant's Shortest Path on a Grid (Easy)

The Cartesian plane is partitioned by drawing lines parallel to the $x$- and $y$-axes equidistant apart (like a chessboard). Find the number of ways in which an ant can reach from $(1, 1)$ to $(4, 5)$ via a shortest path.

**Idea / Strategy:** Count the required horizontal ($H$) and vertical ($V$) unit steps, then arrange them.

**Step 1:** Find the number of horizontal and vertical steps:
- Horizontal steps: $4 - 1 = 3$ ($3H$)
- Vertical steps: $5 - 1 = 4$ ($4V$)

**Step 2:** Total steps $= 3 + 4 = 7$. The number of distinct arrangements of $3H$ and $4V$ is:

$$
\text{Number of ways} = \frac{7!}{4! \, 3!} = {}^7C_3 = \frac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35
$$

---

### Example 5: Insect's Shortest Path via an Intermediate Point (Medium)

Find the number of ways in which an insect can reach from $A(1, 1)$ to $B(4, 5)$ via a shortest path, given that it must pass through $C(3, 3)$.

**Idea / Strategy:** Break the path into two independent segments: $A(1, 1) \to C(3, 3)$ and $C(3, 3) \to B(4, 5)$, then use the Multiplication Principle.

**Step 1 (From $A(1, 1)$ to $C(3, 3)$):**
- Horizontal steps: $3 - 1 = 2$ ($2H$)
- Vertical steps: $3 - 1 = 2$ ($2V$)
- Ways from $A$ to $C$:

$$
\frac{(2+2)!}{2! \, 2!} = {}^4C_2 = \frac{4 \times 3}{2} = 6
$$

**Step 2 (From $C(3, 3)$ to $B(4, 5)$):**
- Horizontal steps: $4 - 3 = 1$ ($1H$)
- Vertical steps: $5 - 3 = 2$ ($2V$)
- Ways from $C$ to $B$:

$$
\frac{(1+2)!}{1! \, 2!} = {}^3C_1 = 3
$$

**Step 3:** Multiply the two stages:

$$
\text{Total ways} = {}^4C_2 \times {}^3C_1 = 6 \times 3 = 18
$$

---

## Set and Subset Counting

Instead of picking subsets as whole blocks, **think element-by-element**:

![Two-set Venn diagram inside a universal set](assets/venn-two-sets-regions.webp)
*Figure: Two overlapping sets inside a universal set partition all elements into four disjoint regions.*

- **Single Subset ($B \subseteq A$ where $|A| = n$):** Each element $a \in A$ has $2$ choices ($a \in B$ or $a \notin B$), giving $2^n$ subsets.
- **Pair of Subsets $(B, C)$ of $A$:** Each element $a \in A$ has $4$ independent possibilities:
  1. $a \in B, \; a \in C$
  2. $a \in B, \; a \notin C$
  3. $a \notin B, \; a \in C$
  4. $a \notin B, \; a \notin C$

This gives $4^n$ total ordered pairs $(B, C)$.
- **Disjoint condition ($B \cap C = \phi$):** Case (1) is forbidden, leaving $3$ choices per element $\rightarrow 3^n$ ordered pairs.
- **Union condition ($B \cup C = A$):** Case (4) is forbidden, leaving $3$ choices per element $\rightarrow 3^n$ ordered pairs.
- **Fixed Intersection ($B \cap C = S_0$):** Elements in $S_0$ have $1$ choice (must be in both $B$ and $C$); the remaining $n - |S_0|$ elements each have $3$ choices (not in both).
- **Ordered vs. Unordered Pairs:** Every pair with $A \neq B$ appears twice in the ordered count as $(A, B)$ and $(B, A)$ whereas pairs with $A = B$ appear only once. To convert ordered pairs to unordered pairs, subtract the $A = B$ cases, divide by $2$, and add the $A = B$ cases back.

---

### Example 6: Disjoint Subsets of a 6-Element Set (Easy)

Let $A = \{1, 2, 3, 4, 5, 6\}$ with $B \subseteq A$ and $C \subseteq A$. In how many ways can ordered sets $B$ and $C$ be formed such that $B \cap C = \phi$?

**Idea / Strategy:** Assign each of the $6$ elements independently so that no element enters both $B$ and $C$.

**Step 1:** For any element $a \in A$, the $4$ total options are:
1. $a \in B, \; a \in C$
2. $a \in B, \; a \notin C$
3. $a \notin B, \; a \in C$
4. $a \notin B, \; a \notin C$

**Step 2:** Since $B \cap C = \phi$, option (1) is ruled out, leaving $3$ valid options for each element.

**Step 3:** Across all $6$ elements:

$$
\text{Total ways} = 3 \times 3 \times 3 \times 3 \times 3 \times 3 = 3^6
$$

---

### Example 7: Subset Pairs with Fixed Intersection and $A \neq B$ (Medium)

Let $X = \{1, 2, 3, \dots, 10\}$. Find the number of pairs $\{A, B\}$ such that $A \subseteq X$, $B \subseteq X$, $A \neq B$, and $A \cap B = \{5, 7, 8\}$.

**Idea / Strategy:** Partition $X$ into four disjoint regions: $A \cap B$, $M = B \setminus A$, $N = A \setminus B$, and $L = X \setminus (A \cup B)$, then distribute the remaining $7$ elements into $M, N, L$.

**Step 1:** Fix the intersection $A \cap B = \{5, 7, 8\}$. These $3$ elements are locked into both $A$ and $B$.

**Step 2:** The remaining $7$ elements $\{1, 2, 3, 4, 6, 9, 10\}$ must not belong to $A \cap B$, so each can be placed into any of the $3$ disjoint regions $M = B \setminus A$, $N = A \setminus B$, or $L = X \setminus (A \cup B)$. This can be done in:

$$
3^7 \text{ ways}
$$

**Step 3:** Check the condition $A \neq B$. The only way $A = B$ occurs is when $M = \phi$ and $N = \phi$, meaning all $7$ remaining elements are placed into $L$ (giving $A = B = \{5, 7, 8\}$). Subtract this $1$ invalid case:

$$
\text{Total number of pairs} = 3^7 - 1
$$

---

### Example 8: Unordered Subset Pairs with Proper Union (JEE Level)

Let $X = \{1, 2, 3, \dots, 2017\}$ and let $P \subset Q$ denote that $P$ is a proper subset of $Q$ ($P \neq Q$). Find the number of ways of selecting an **unordered** pair of sets $A$ and $B$ ($A \subset X$, $B \subset X$) such that $A \cup B \subset X$.

**Idea / Strategy:** First count all *ordered* pairs $(A, B)$ with $A \cup B \neq X$, then adjust for symmetry to get *unordered* pairs.

**Step 1:** Let $n = 2017$. For each element $x \in X$, there are $4$ choices for $(A, B)$, giving $4^n$ total ordered pairs. The pairs where $A \cup B = X$ forbid $x \notin A, x \notin B$, leaving $3$ choices per element, or $3^n$ ordered pairs. Thus:

$$
\text{Ordered pairs with } A \cup B \subset X = 4^n - 3^n
$$

**Step 2:** Identify the pairs that are **not repeated** when switching from ordered to unordered (i.e., pairs with $A = B$). If $A = B$, then $A \cup B = A \subset X$. There are $2^n$ subsets of $X$, and excluding $A = X$ leaves $2^n - 1$ such pairs.

**Step 3:** All remaining $(4^n - 3^n) - (2^n - 1)$ ordered pairs have $A \neq B$, so they come in twin pairs $(A, B)$ and $(B, A)$ representing the same unordered pair. Divide those by $2$ and add back the $(2^n - 1)$ singletons:

$$
\text{Unordered pairs} = \frac{(4^n - 3^n) - (2^n - 1)}{2} + (2^n - 1) = \frac{4^n - 3^n + 2^n - 1}{2}
$$

**Step 4:** Substitute $n = 2017$:

$$
\text{Answer} = \frac{4^{2017} - 3^{2017} + 2^{2017} - 1}{2}
$$

---

## Railway Station Stopping Problems

Suppose a train line has $n$ intermediate stations $S_1, S_2, \dots, S_n$ between two termini, and the train must stop at $3$ of these intermediate stations.

- **All $3$ consecutive:** Think of sliding a window of length $3$ across the $n$ stations: $S_1S_2S_3, S_2S_3S_4, \dots, S_{n-2}S_{n-1}S_n$. There are $(n - 2)$ such triples.
- **At least $2$ consecutive:** Choose one of the $(n - 1)$ consecutive pairs ($S_1S_2, \dots, S_{n-1}S_n$) and pair it with any of the remaining $(n - 2)$ stations. That gives $(n - 1)(n - 2)$ ways, **but** every triple of $3$ consecutive stations is counted **twice** (for example, $S_4S_5$ with $S_6$, and $S_5S_6$ with $S_4$). Subtracting the $(n - 2)$ overcounted triples gives $(n - 2)^2$.
- **No two consecutive:** Subtract the "at least $2$ consecutive" cases from the unrestricted total ${}^nC_3$.

---

### Example 9: Train Stopping at 3 of $n$ Intermediate Stations (JEE Level)

There are $n$ intermediate stations on a railway line from one terminus to another ($n \ge 5$). In how many ways can a train stop at $3$ of these intermediate stations if:
1. All three stations are consecutive
2. At least two of the stations are consecutive
3. No two of these stations are consecutive?

**Idea / Strategy:** Count (1) directly via sliding blocks, use (1) to correct the overcounting in (2), and subtract (2) from ${}^nC_3$ to get (3).

**Part (1): All three stations are consecutive**

The consecutive triples are $S_1S_2S_3, \; S_2S_3S_4, \; \dots, \; S_{n-2}S_{n-1}S_n$.

$$
\text{Number of ways} = n - 2
$$

**Part (2): At least two stations are consecutive**

- There are $(n - 1)$ consecutive pairs: $S_1S_2, \; S_2S_3, \; \dots, \; S_{n-1}S_n$.
- Each pair can be combined with any of the remaining $(n - 2)$ stations in $(n - 1)(n - 2)$ ways.
- However, each triple of $3$ consecutive stations is counted **twice** (e.g., pair $S_4S_5$ with $S_6$, and pair $S_5S_6$ with $S_4$).
- Subtracting the $(n - 2)$ excess counts:

$$
\text{Number of ways} = (n-1)(n-2) - (n-2) = (n-2)\bigl((n-1) - 1\bigr) = (n-2)^2
$$

**Part (3): No two stations are consecutive**

Subtract the "at least two consecutive" ways from the unrestricted ${}^nC_3$ ways:

$$
\text{Number of ways} = {}^nC_3 - (n-2)^2 = \frac{n(n-1)(n-2)}{6} - (n-2)^2
$$

Factor out $(n - 2)$:

$$
= (n-2)\left(\frac{n^2 - n - 6(n-2)}{6}\right) = (n-2)\left(\frac{n^2 - 7n + 12}{6}\right) = \frac{(n-2)(n-3)(n-4)}{6} = {}^{n-2}C_3
$$

---

## Couple-Free Selections

When selecting $r$ people from $n$ married couples ($2n$ people) such that **no married couple is included** in the selection:

- **Intuition:** If no couple can appear together, the $r$ selected people must come from $r$ **distinct** couples.
- **Step 1:** Choose $r$ couples out of $n$ couples in ${}^nC_r$ ways.
- **Step 2:** From each chosen couple, select $1$ person (either partner) in ${}^2C_1 = 2$ ways.
- **Formula:**

$$
\text{Couple-free selections} = {}^nC_r \times 2^r
$$

---

### Example 10: Selecting 4 People from 6 Married Couples with No Couple (Medium)

Six married couples are sitting in a room. Find the number of ways in which $4$ people can be selected so that they do not form a couple.

**Idea / Strategy:** Select $4$ distinct couples first, then pick $1$ person from each of those $4$ couples.

**Step 1:** Choose $4$ couples out of $6$:

$$
{}^6C_4 = {}^6C_2 = \frac{6 \times 5}{2} = 15
$$

**Step 2:** From each of the $4$ chosen couples, pick $1$ person in ${}^2C_1 = 2$ ways:

$$
2 \times 2 \times 2 \times 2 = 2^4 = 16
$$

**Step 3:** Multiply the stages:

$$
\text{Total ways} = {}^6C_4 \times {}^2C_1 \times {}^2C_1 \times {}^2C_1 \times {}^2C_1 = 15 \times 16 = 240
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Straight lines from $n$ points | ${}^nC_2 - {}^mC_2 + 1$ | $m < n$ points are collinear |
| Triangles from $n$ points | ${}^nC_3 - {}^mC_3$ | $m < n$ points are collinear |
| Diagonals of an $n$-gon | $\frac{n(n-3)}{2}$ | Convex polygon, $n \ge 3$ |
| Polygon triangles (no common side) | $\frac{n(n-4)(n-5)}{6}$ | Convex $n$-gon, $n \ge 6$ |
| Parallelograms from parallel lines | ${}^mC_2 \times {}^nC_2 = \frac{mn(m-1)(n-1)}{4}$ | $m$ parallel lines meet $n$ parallel lines |
| Fresh lines from $n$ lines | $\frac{1}{8}n(n-1)(n-2)(n-3)$ | No 2 parallel, no 3 concurrent |
| Interior diagonal intersections | ${}^nC_4$ | Odd-sided regular $n$-gon |
| Shortest grid paths | ${}^{n+m-2}C_{n-1}$ | $n$ vertical and $m$ horizontal lines |
| Ordered disjoint subset pairs | $3^n$ | $|X| = n$, $A \cap B = \phi$ |
| Station stops (none consecutive) | ${}^{n-2}C_3$ | $3$ stops out of $n$ stations |
| Couple-free selection of $r$ people | ${}^nC_r \times 2^r$ | $n$ couples, $r \le n$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the $+1$ for Straight Lines (or Adding $+1$ for Triangles)**
   - **Wrong:** Saying ${}^nC_2 - {}^mC_2$ lines, or ${}^nC_3 - {}^mC_3 + 1$ triangles.
   - **Right:** Collinear points still form **1** line (so ${}^nC_2 - {}^mC_2 + 1$), but they form **0** triangles (so ${}^nC_3 - {}^mC_3$).

2. **Double-Counting Consecutive Pairs in Station Problems**
   - **Wrong:** Counting "at least $2$ consecutive stations" as $(n-1)(n-2)$.
   - **Right:** Every triple of $3$ consecutive stations is counted twice in $(n-1)(n-2)$, so you must subtract $(n-2)$ to get $(n-2)^2$.

3. **Dividing by $2$ Before Separating $A = B$ in Unordered Subset Pairs**
   - **Wrong:** Writing $\frac{4^n - 3^n}{2}$ for unordered pairs $\{A, B\}$ with $A \cup B \subset X$.
   - **Right:** Symmetric pairs with $A = B$ ($2^n - 1$ of them) are not duplicated in the ordered count. Subtract them first, divide the $A \neq B$ pairs by $2$, and add $(2^n - 1)$ back: $\frac{4^n - 3^n + 2^n - 1}{2}$.

4. **Using Grid Coordinates Directly Instead of Step Differences**
   - **Wrong:** Using $4$ horizontal and $5$ vertical steps to go from $(1, 1)$ to $(4, 5)$.
   - **Right:** Steps equal coordinate differences: $(4 - 1) = 3H$ and $(5 - 1) = 4V$, giving ${}^7C_3 = 35$ paths.

---

## Quick Check (Try It Yourself)

1. How many shortest paths are there on a coordinate grid from $(0, 0)$ to $(5, 4)$ that **must** pass through $(2, 2)$?

<details>
<summary>Show Answer & Explanation</summary>

Split the path into two stages: $(0, 0) \to (2, 2)$ and $(2, 2) \to (5, 4)$.

- From $(0, 0)$ to $(2, 2)$: $2H$ and $2V$ steps $\implies {}^4C_2 = 6$ ways.
- From $(2, 2)$ to $(5, 4)$: $(5-2) = 3H$ and $(4-2) = 2V$ steps $\implies {}^5C_2 = 10$ ways.

Total shortest paths $= 6 \times 10 = 60$.

</details>

2. From $5$ married couples ($10$ people), in how many ways can a committee of $3$ people be chosen such that **no married couple** is in the committee?

<details>
<summary>Show Answer & Explanation</summary>

Choose $3$ distinct couples out of $5$, and then pick $1$ person from each chosen couple:

$${}^5C_3 \times 2^3 = 10 \times 8 = 80$$

</details>

3. A convex polygon has $44$ diagonals. How many triangles can be formed by joining its vertices such that **no side** of the triangle is a side of the polygon?

<details>
<summary>Show Answer & Explanation</summary>

First find the number of sides $n$:

$$\frac{n(n-3)}{2} = 44 \implies n(n-3) = 88 \implies n = 11$$

Now use the formula for triangles with no side common to the polygon:

$$\frac{n(n-4)(n-5)}{6} = \frac{11 \times 7 \times 6}{6} = 77$$

</details>

