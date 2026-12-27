---
deckId: "jee-mathematics-permutation-combination-geometry-grids-and-sets-deck-01"
lessonId: "jee-mathematics-permutation-combination-geometry-grids-and-sets"
title: "Geometric Grid Set and Station Problems Deck 1"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Covers straight lines and triangles from points, convex polygon diagonals, grid shortest paths, set subset pairs, and railway station stopping problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [geometry, lines, collinearity]
- **Source:** geometry-grids-and-sets.md
- **Asset:** assets/regular-polygon-diagonals.webp
- **Front:** What is the fundamental formula for the number of straight lines formed by $n$ points in a plane when no three points are collinear?
- **Hint:** Think of picking any two distinct points to define a unique line.
- **Solution:** **Answer:** ${}^nC_2 = \frac{n(n-1)}{2}$.
  - **Step 1:** Every straight line in a plane is uniquely determined by choosing $2$ distinct points.
  - **Step 2:** The number of ways to choose $2$ points out of $n$ is given by the combination formula ${}^nC_2$.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [geometry, collinearity, lines]
- **Source:** geometry-grids-and-sets.md
- **Asset:** assets/regular-polygon-diagonals.webp
- **Front:** If $n$ points are given in a plane, of which $m$ are collinear ($m < n$) and no other three points are collinear, how many straight lines do they determine?
- **Hint:** Correct for the overcounting of lines formed by the $m$ collinear points and add back the single line they collectively form.
- **Solution:** **Answer:** ${}^nC_2 - {}^mC_2 + 1$.
  - **Step 1:** Start with all possible pairs of points giving ${}^nC_2$ lines.
  - **Step 2:** The $m$ collinear points produce ${}^mC_2$ pairs, but they all lie on the exact same single line.
  - **Step 3:** Subtract ${}^mC_2$ and add $1$ back for the unique line formed by the $m$ points.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [geometry, triangles, collinearity]
- **Source:** geometry-grids-and-sets.md
- **Asset:** assets/regular-polygon-diagonals.webp
- **Front:** Given $n$ points in a plane with $m$ collinear points ($m < n$ and no other three collinear), how many triangles can be formed?
- **Hint:** Collinear points form flat line segments rather than triangles.
- **Solution:** **Answer:** ${}^nC_3 - {}^mC_3$.
  - **Step 1:** Total triples of points chosen from $n$ points is ${}^nC_3$.
  - **Step 2:** Any triple chosen entirely from the $m$ collinear points forms a flat line segment (zero triangles), so subtract ${}^mC_3$.
  - **Step 3:** No $1$ is added back because collinear points form no triangles.

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [geometry, polygon, diagonals]
- **Source:** geometry-grids-and-sets.md
- **Asset:** assets/regular-polygon-diagonals.webp
- **Front:** How many diagonals can be drawn in a convex polygon with $n$ vertices ($n \ge 3$)?
- **Hint:** Subtract the polygon's perimeter sides from the total line segments joining its vertices.
- **Solution:** **Answer:** $\frac{n(n-3)}{2}$.
  - **Step 1:** Total line segments joining $n$ vertices is ${}^nC_2 = \frac{n(n-1)}{2}$.
  - **Step 2:** Exactly $n$ of these segments are the sides (perimeter) of the polygon.
  - **Step 3:** Subtract $n$ from ${}^nC_2$ to get $\frac{n(n-1)}{2} - n = \frac{n(n-3)}{2}$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [geometry, parallelograms, grids]
- **Source:** geometry-grids-and-sets.md
- **Front:** If a family of $m$ parallel lines is intersected by another family of $n$ parallel lines (not parallel to the first), how many parallelograms are formed?
- **Hint:** Choose two lines from the first family and two lines from the second family.
- **Solution:** **Answer:** ${}^mC_2 \times {}^nC_2 = \frac{mn(m-1)(n-1)}{4}$.
  - **Step 1:** Every parallelogram is bounded by two horizontal-like and two vertical-like parallel lines.
  - **Step 2:** Choose $2$ lines from the $m$ parallel lines in ${}^mC_2$ ways.
  - **Step 3:** Choose $2$ lines from the $n$ parallel lines in ${}^nC_2$ ways and multiply.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [geometry, chessboard, squares]
- **Source:** geometry-grids-and-sets.md
- **Front:** What is the total number of squares in a standard $n \times n$ chessboard grid?
- **Hint:** Sum the squares of integers from $1$ to $n$: $1^2 + 2^2 + \dots + n^2$.
- **Solution:** **Answer:** $\frac{n(n+1)(2n+1)}{6}$.
  - **Step 1:** A $k \times k$ square can be placed in $(n - k + 1)^2$ positions on an $n \times n$ grid.
  - **Step 2:** Summing for $k = 1, 2, \dots, n$ yields $1^2 + 2^2 + \dots + n^2$.
  - **Step 3:** Apply the standard sum of squares formula $\frac{n(n+1)(2n+1)}{6}$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [geometry, fresh-lines, intersections]
- **Source:** geometry-grids-and-sets.md
- **Front:** Derive the number of fresh (new) lines introduced when all intersection points of $n$ straight lines (no two parallel, no three concurrent) are joined in pairs.
- **Hint:** Count total intersection points $P = {}^nC_2$, find total lines ${}^PC_2$, then subtract old lines $n \times {}^{n-1}C_2$.
- **Solution:** **Answer:** $\frac{1}{8}n(n-1)(n-2)(n-3)$.
  - **Step 1:** $n$ lines intersect in $P = {}^nC_2 = \frac{n(n-1)}{2}$ points.
  - **Step 2:** Joining pairs gives ${}^PC_2 = \frac{n(n-1)(n^2-n-2)}{8}$ total lines.
  - **Step 3:** Each original line contains $n-1$ intersection points and is counted ${}^{n-1}C_2$ times ($n \times \frac{(n-1)(n-2)}{2}$).
  - **Step 4:** Subtracting old lines leaves $\frac{1}{8}n(n-1)(n-2)(n-3)$.

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [geometry, polygon, diagonals, intersections]
- **Source:** geometry-grids-and-sets.md
- **Asset:** assets/regular-polygon-diagonals.webp
- **Front:** How many interior intersection points do the diagonals of an $n$-sided regular polygon have when $n$ is odd?
- **Hint:** Every interior intersection point corresponds to a unique convex quadrilateral formed by choosing 4 vertices.
- **Solution:** **Answer:** ${}^nC_4$.
  - **Step 1:** When $n$ is odd, no two diagonals are parallel and no three diagonals concur at any interior point.
  - **Step 2:** Choosing any $4$ vertices of the polygon forms a unique convex quadrilateral.
  - **Step 3:** The two diagonals of this quadrilateral intersect at a unique point strictly inside the polygon, giving ${}^nC_4$ interior points.

## Card 9
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometry, grid, shortest-path]
- **Source:** geometry-grids-and-sets.md
- **Asset:** assets/ne-lattice-grid-paths.webp
- **Front:** Explain how the shortest-path problem on a rectangular grid from vertex $(x_1, y_1)$ to $(x_2, y_2)$ reduces to arranging alike objects.
- **Hint:** Count the required horizontal ($H$) and vertical ($V$) unit steps.
- **Solution:** **Answer:** ${}^{h+v}C_h$ where $h = x_2 - x_1$ and $v = y_2 - y_1$.
  - **Step 1:** To travel the shortest distance without moving backward, an ant must take exactly $h$ horizontal steps and $v$ vertical steps.
  - **Step 2:** Every shortest path is an arrangement of $h$ identical $H$ moves and $v$ identical $V$ moves.
  - **Step 3:** The number of unique arrangements is given by permutations of alike objects $\frac{(h+v)!}{h! \, v!} = {}^{h+v}C_h$.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [geometry, grid, intermediate-point]
- **Source:** geometry-grids-and-sets.md
- **Front:** An ant moves from $A(1, 1)$ to $B(4, 5)$ along shortest grid paths passing through $C(3, 3)$. How many paths exist?
- **Hint:** Split the path into two independent segments $A \to C$ and $C \to B$, then apply the Multiplication Principle.
- **Solution:** **Answer:** $18$.
  - **Step 1:** From $(1,1)$ to $(3,3)$, $h = 2, v = 2$. Paths $= \frac{4!}{2!2!} = {}^4C_2 = 6$.
  - **Step 2:** From $(3,3)$ to $(4,5)$, $h = 1, v = 2$. Paths $= \frac{3!}{1!2!} = {}^3C_1 = 3$.
  - **Step 3:** Total paths $= 6 \times 3 = 18$.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [sets, subsets, counting]
- **Source:** geometry-grids-and-sets.md
- **Asset:** assets/venn-two-sets-regions.webp
- **Front:** How many ordered pairs of subsets $(B, C)$ can be formed from a set $A$ of cardinality $n$?
- **Hint:** Consider the independent choices available for each element of $A$.
- **Solution:** **Answer:** $4^n$.
  - **Step 1:** For any element $a \in A$, there are $4$ independent placement options: $(a \in B, a \in C)$, $(a \in B, a \notin C)$, $(a \notin B, a \in C)$, or $(a \notin B, a \notin C)$.
  - **Step 2:** Across all $n$ elements, apply the Multiplication Principle to get $4 \times 4 \times \dots \times 4 = 4^n$.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [sets, disjoint, subsets]
- **Source:** geometry-grids-and-sets.md
- **Asset:** assets/venn-two-sets-regions.webp
- **Front:** If $A$ is a set with $n$ elements, how many ordered pairs of subsets $(B, C)$ satisfy the disjoint condition $B \cap C = \phi$?
- **Hint:** For each element, forbid the case where it belongs to both $B$ and $C$.
- **Solution:** **Answer:** $3^n$.
  - **Step 1:** Each element has $4$ total placement options between $B$ and $C$.
  - **Step 2:** The condition $B \cap C = \phi$ forbids the option where an element belongs to both $B$ and $C$, leaving $3$ valid options per element.
  - **Step 3:** Total ordered pairs $= 3^n$.

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [sets, fixed-intersection, counting]
- **Source:** geometry-grids-and-sets.md
- **Asset:** assets/venn-two-sets-regions.webp
- **Front:** Let $X = \{1, 2, \dots, n\}$. Derive the number of pairs $\{A, B\}$ of subsets of $X$ such that $A \neq B$ and $A \cap B = S_0$, where $|S_0| = k$.
- **Hint:** Elements in $S_0$ are locked; remaining $n-k$ elements have 3 choices each. Then subtract $A=B$.
- **Solution:** **Answer:** $3^{n-k} - 1$.
  - **Step 1:** The $k$ elements in $S_0$ must belong to both $A$ and $B$ ($1$ choice each).
  - **Step 2:** Each of the remaining $n - k$ elements can be placed in $A \setminus B$, $B \setminus A$, or $X \setminus (A \cup B)$ ($3$ choices each), giving $3^{n-k}$ ordered pairs.
  - **Step 3:** Subtract the $1$ case where all $n-k$ elements go to $X \setminus (A \cup B)$ which gives $A = B = S_0$, yielding $3^{n-k} - 1$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [sets, ordered-vs-unordered, subsets]
- **Source:** geometry-grids-and-sets.md
- **Asset:** assets/venn-two-sets-regions.webp
- **Front:** What is the structural difference in counting ordered pairs $(A, B)$ versus unordered pairs $\{A, B\}$ of subsets?
- **Hint:** Ordered pairs distinguish $(A, B)$ from $(B, A)$ unless $A = B$.
- **Solution:** **Answer:** Ordered pairs treat $(A, B)$ and $(B, A)$ as distinct; unordered pairs treat them as identical.
  - **Step 1:** Pairs with $A \neq B$ appear twice in ordered counts ($[A, B]$ and $[B, A]$).
  - **Step 2:** Pairs with $A = B$ appear only once.
  - **Step 3:** To convert ordered counts to unordered, divide the $A \neq B$ cases by $2$ and add back the $A = B$ singletons.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [sets, proper-subset, counting]
- **Source:** geometry-grids-and-sets.md
- **Asset:** assets/venn-two-sets-regions.webp
- **Front:** Why does calculating unordered pairs of subsets $(A, B)$ satisfying $A \cup B \subset X$ require subtracting $2^n - 1$ singletons before dividing by $2$?
- **Hint:** Consider whether pairs where $A = B$ are duplicated when dividing by $2$.
- **Solution:** **Answer:** Because pairs with $A = B$ appear only once in ordered lists and should not be halved.
  - **Step 1:** Total ordered pairs with $A \cup B \subset X$ is $4^n - 3^n$.
  - **Step 2:** Pairs where $A = B$ ($2^n - 1$ such sets) appear only once as $(A, A)$ in the ordered count.
  - **Step 3:** Only the $A \neq B$ pairs come in symmetric pairs, so we subtract $A = B$ before dividing by $2$, then add $A = B$ back.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [stations, railway, combinations]
- **Source:** geometry-grids-and-sets.md
- **Front:** A train stops at $3$ out of $n$ intermediate stations. In how many ways can it do so such that all $3$ stations are consecutive?
- **Hint:** Slide a window of length $3$ across the $n$ stations.
- **Solution:** **Answer:** $n - 2$.
  - **Step 1:** The consecutive triples of stations are $S_1S_2S_3, S_2S_3S_4, \dots, S_{n-2}S_{n-1}S_n$.
  - **Step 2:** The starting station of each triple can be any index from $1$ to $n - 2$.
  - **Step 3:** Thus, there are exactly $n - 2$ such stopping configurations.

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [stations, railway, consecutive]
- **Source:** geometry-grids-and-sets.md
- **Front:** Derive the number of ways a train can stop at $3$ out of $n$ intermediate stations such that **at least two** of the stations are consecutive.
- **Hint:** Combine any of the $n-1$ consecutive pairs with any remaining station, then subtract overcounted triples.
- **Solution:** **Answer:** $(n - 2)^2$.
  - **Step 1:** There are $n - 1$ consecutive pairs of stations. Each can be paired with any of the remaining $n - 2$ stations, giving $(n-1)(n-2)$ selections.
  - **Step 2:** Every block of $3$ consecutive stations is counted twice in this product.
  - **Step 3:** Subtracting the $n - 2$ overcounted triples gives $(n-1)(n-2) - (n-2) = (n-2)^2$.

## Card 18
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [stations, railway, non-consecutive]
- **Source:** geometry-grids-and-sets.md
- **Front:** What is the formula for the number of ways a train can stop at $3$ out of $n$ intermediate stations such that **no two** stations are consecutive?
- **Hint:** Subtract the "at least two consecutive" count from the unrestricted total ${}^nC_3$.
- **Solution:** **Answer:** ${}^{n-2}C_3$.
  - **Step 1:** Unrestricted ways to choose $3$ stations is ${}^nC_3$.
  - **Step 2:** Subtract ways with at least two consecutive stations: ${}^nC_3 - (n-2)^2$.
  - **Step 3:** Simplifying algebraic terms yields $\frac{(n-2)(n-3)(n-4)}{6} = {}^{n-2}C_3$.

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [combinations, couple-free, selections]
- **Source:** geometry-grids-and-sets.md
- **Front:** In how many ways can $r$ people be selected from $n$ married couples such that **no married couple** is included in the selection?
- **Hint:** Pick $r$ distinct couples, then choose 1 person from each.
- **Solution:** **Answer:** ${}^nC_r \times 2^r$.
  - **Step 1:** To ensure no married couple is selected, the $r$ people must come from $r$ distinct couples.
  - **Step 2:** Choose $r$ couples out of $n$ in ${}^nC_r$ ways.
  - **Step 3:** From each chosen couple, select either the husband or wife in ${}^2C_1 = 2$ ways, giving $2^r$ total combinations.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [geometry, triangles, segments]
- **Source:** geometry-grids-and-sets.md
- **Front:** Given six line segments of lengths $2, 3, 4, 5, 6, 7$ units, how many valid triangles can be formed?
- **Hint:** Subtract the triples $(a, b, c)$ with $a \le b \le c$ that violate the triangle inequality $a + b \le c$ from ${}^6C_3$.
- **Solution:** **Answer:** $13$.
  - **Step 1:** Total ways to select $3$ segments is ${}^6C_3 = 20$.
  - **Step 2:** List the $7$ invalid triples violating $a+b > c$: $(2,3,5), (2,3,6), (2,3,7), (2,4,6), (2,4,7), (2,5,7), (3,4,7)$.
  - **Step 3:** Valid triangles $= 20 - 7 = 13$.
