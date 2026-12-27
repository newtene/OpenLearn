# Cramer's Rule and Systems of Linear Equations

## Introduction

Solving simultaneous linear equations is one of the most frequent tasks in algebra, coordinate geometry, physics, and engineering. In two variables, you can easily eliminate one variable by substitution; in three or more variables, brute-force elimination becomes tedious and error-prone especially when coefficients contain unknown parameters like $k$ or $\lambda$.

**Cramer's Rule** turns the entire problem of solving a linear system into evaluating determinants. Think of determinants as a diagnostic scanner: before you even solve for $x, y, z$, the values of a few determinants ($D, D_1, D_2, D_3$) tell you immediately whether the system has a single unique solution, infinitely many solutions, or no solution at all.

**Prerequisites:**
- Evaluating $2 \times 2$ and $3 \times 3$ determinants (expansion by rows/columns or Sarrus diagram)
- Row and column operations on determinants
- Basic properties of straight lines in 2D and planes in 3D

---

## Classification of Simultaneous Linear Equations

Any system of simultaneous linear equations can be classified based on whether a solution exists and, if so, how many solutions exist.

```mermaid
flowchart TD
    A["Simultaneous Linear Equations"] --> B["Consistent\n(At least one solution)"]
    A --> C["Inconsistent\n(No solution)"]
    B --> D["Unique Solution\n(Exactly one solution)"]
    B --> E["Infinite Solutions"]
    D --> F["Trivial Solution\n(All variables = 0 is the only solution)"]
    E --> G["Non-Trivial Solution\n(At least one variable is non-zero)"]
```

- **Consistent System:** A system that has **at least one solution** (either a unique solution or infinitely many solutions).
- **Inconsistent System:** A system that has **no solution**.
- **Trivial Solution:** All variables equal to zero ($x = 0, y = 0, z = 0$) is the **only** solution.
- **Non-Trivial Solution:** At least one variable is **non-zero** in a solution that satisfies the system.

---

## Two-Variable Systems of Linear Equations

Consider a system of two linear equations in two variables $x$ and $y$:

![Two parallel straight lines in the xy-plane](assets/parallel-lines.webp)
*Figure: Parallel distinct lines represent an inconsistent two-variable system with no solution.*

![Two straight lines intersecting at a single point in the xy-plane](assets/intersecting-lines.webp)
*Figure: Intersecting lines in the xy-plane represent a consistent two-variable system with a unique solution.*

$$
a_1 x + b_1 y + c_1 = 0
$$

$$
a_2 x + b_2 y + c_2 = 0
$$

Geometrically, each equation represents a straight line in the $xy$-plane. The solution $(x, y)$ is the point (or set of points) common to both lines. Comparing the ratios of coefficients gives three mutually exclusive cases (assuming $a_2, b_2, c_2 \neq 0$):

| Type of Equations | Geometric Meaning | Coefficient Ratio Condition | Number of Solutions |
| :--- | :--- | :--- | :--- |
| **Consistent Equations** | Intersecting lines | $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$ | Definite and unique solution ($1$) |
| **Inconsistent Equations** | Parallel lines (distinct) | $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$ | No solution ($0$) |
| **Dependent Equations** | Identical (coincident) lines | $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ | Infinite solutions ($\infty$) |

Notice that $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$ is equivalent to $a_1 b_2 - a_2 b_1 \neq 0$, which is simply the $2 \times 2$ determinant condition:

$$
D = \begin{vmatrix} a_1 & b_1 \\ a_2 & b_2 \end{vmatrix} \neq 0
$$

### Concurrent Lines and Three Equations in Two Variables

Now suppose we have **three** linear equations in **two** variables $x$ and $y$:

![Three straight lines intersecting at a common point](assets/three-intersecting-lines.webp)
*Figure: Three concurrent lines share a single common solution, requiring their 3x3 determinant to vanish.*

$$
a_1 x + b_1 y + c_1 = 0, \quad a_2 x + b_2 y + c_2 = 0, \quad a_3 x + b_3 y + c_3 = 0
$$

If these three equations are satisfied by the same values of $x$ and $y$ (meaning the three lines are **concurrent**), eliminating $x$ and $y$ yields the determinant condition:

$$
\Delta = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0
$$

**Crucial Edge Case:** $\Delta = 0$ is a **necessary** condition for consistency of three linear equations in two variables, **not a sufficient** one! Why? Because $\Delta = 0$ also holds when all three lines are **parallel** (where no common point exists, making the system inconsistent). Therefore, after finding parameter values from $\Delta = 0$, always substitute them back into the equations to verify that the lines actually intersect at a common point (or coincide).

### Example 1: Consistency of Three Equations in Two Variables

If the system of equations $x + \lambda y + 1 = 0$, $\lambda x + y + 1 = 0$, and $x + y + \lambda = 0$ is consistent, find the values of $\lambda$.

**Idea / Strategy:** A system of three linear equations in two variables $x$ and $y$ is consistent only if the determinant of its coefficients and constants vanishes ($\Delta = 0$). Set up the $3 \times 3$ determinant, solve the resulting cubic in $\lambda$, and verify each root by substituting back.

**Step 1: Set up the consistency determinant.**

$$
\Delta = \begin{vmatrix} 1 & \lambda & 1 \\ \lambda & 1 & 1 \\ 1 & 1 & \lambda \end{vmatrix} = 0
$$

**Step 2: Expand along the first row.**

$$
1(\lambda - 1) - \lambda(\lambda^2 - 1) + 1(\lambda - 1) = 0
$$

$$
(\lambda - 1) - \lambda^3 + \lambda + (\lambda - 1) = 0
$$

$$
-\lambda^3 + 3\lambda - 2 = 0 \implies \lambda^3 - 3\lambda + 2 = 0
$$

**Step 3: Factor the cubic.**
By inspection, $\lambda = 1$ is a root ($1 - 3 + 2 = 0$). Factoring out $(\lambda - 1)$:

$$
(\lambda - 1)(\lambda^2 + \lambda - 2) = 0 \implies (\lambda - 1)^2(\lambda + 2) = 0
$$

Thus, $\lambda = 1$ or $\lambda = -2$.

**Step 4: Edge-case verification (sufficiency check).**
- For $\lambda = 1$: All three equations become $x + y + 1 = 0$ (identical lines), so there are infinitely many solutions consistent.
- For $\lambda = -2$: The equations are $x - 2y + 1 = 0$, $-2x + y + 1 = 0$, and $x + y - 2 = 0$. Solving the first two gives $(x, y) = (1, 1)$, which satisfies $1 + 1 - 2 = 0$ consistent.

Hence, $\lambda = 1$ or $\lambda = -2$.

### Example 2: Parametric Consistency Using Column Operations

Find the values of $\lambda$ if the following equations are consistent:

$$
x + y - 3 = 0, \quad (1 + \lambda)x + (2 + \lambda)y - 8 = 0, \quad x - (1 + \lambda)y + (2 + \lambda) = 0
$$

**Idea / Strategy:** Form the $3 \times 3$ determinant $\Delta = 0$ and use column operations to create zeros in the first row before expanding. This avoids messy algebra.

**Step 1: Write the determinant condition.**

$$
\Delta = \begin{vmatrix} 1 & 1 & -3 \\ 1 + \lambda & 2 + \lambda & -8 \\ 1 & -(1 + \lambda) & 2 + \lambda \end{vmatrix} = 0
$$

**Step 2: Apply $C_2 \to C_2 - C_1$ and $C_3 \to C_3 + 3C_1$.**

$$
\begin{vmatrix} 1 & 0 & 0 \\ 1 + \lambda & 1 & 3\lambda - 5 \\ 1 & -2 - \lambda & 5 + \lambda \end{vmatrix} = 0
$$

**Step 3: Expand along $R_1$ and solve for $\lambda$.**

$$
1 \cdot \left[(5 + \lambda) - (3\lambda - 5)(-2 - \lambda)\right] = 0
$$

$$
(5 + \lambda) + (3\lambda - 5)(\lambda + 2) = 0
$$

$$
5 + \lambda + 3\lambda^2 + \lambda - 10 = 0
$$

$$
3\lambda^2 + 2\lambda - 5 = 0 \implies (3\lambda + 5)(\lambda - 1) = 0
$$

Therefore, $\lambda = 1$ or $\lambda = -\frac{5}{3}$.

*(Quick check: for $\lambda = 1$, the equations are $x + y = 3$, $2x + 3y = 8$, $x - 2y = -3$, which all intersect at $(1, 2)$. For $\lambda = -\frac{5}{3}$, the slopes are distinct, so the lines are not parallel and intersect at a unique point.)*

---

## Three-Variable Systems and Cramer's Rule

Consider a system of three linear equations in three variables $x, y, z$:

![Three planes intersecting in three-dimensional space](assets/intersecting-planes.webp)
*Figure: Geometric representation of a three-variable linear system as planes in 3D space.*

$$
a_1 x + b_1 y + c_1 z = d_1 \quad \text{--- (i)}
$$

$$
a_2 x + b_2 y + c_2 z = d_2 \quad \text{--- (ii)}
$$

$$
a_3 x + b_3 y + c_3 z = d_3 \quad \text{--- (iii)}
$$

Define the **coefficient determinant** $D$ and the three **replaced determinants** $D_1, D_2, D_3$ (obtained by replacing the 1st, 2nd, and 3rd columns of $D$, respectively, with the constant column $(d_1, d_2, d_3)^T$):

$$
D = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}, \quad D_1 = \begin{vmatrix} d_1 & b_1 & c_1 \\ d_2 & b_2 & c_2 \\ d_3 & b_3 & c_3 \end{vmatrix}, \quad D_2 = \begin{vmatrix} a_1 & d_1 & c_1 \\ a_2 & d_2 & c_2 \\ a_3 & d_3 & c_3 \end{vmatrix}, \quad D_3 = \begin{vmatrix} a_1 & b_1 & d_1 \\ a_2 & b_2 & d_2 \\ a_3 & b_3 & d_3 \end{vmatrix}
$$

### Derivation of Cramer's Rule

Let $A_1, A_2, A_3$ be the cofactors of $a_1, a_2, a_3$ in $D$. Multiply equations (i), (ii), and (iii) by $A_1, A_2, A_3$ respectively and add them together:

$$
(a_1 A_1 + a_2 A_2 + a_3 A_3)x + (b_1 A_1 + b_2 A_2 + b_3 A_3)y + (c_1 A_1 + c_2 A_2 + c_3 A_3)z = d_1 A_1 + d_2 A_2 + d_3 A_3
$$

By the cofactor expansion property:
- $a_1 A_1 + a_2 A_2 + a_3 A_3 = D$
- The sum of products of elements of any column with the cofactors of **another** column is always zero, so $b_1 A_1 + b_2 A_2 + b_3 A_3 = 0$ and $c_1 A_1 + c_2 A_2 + c_3 A_3 = 0$.
- $d_1 A_1 + d_2 A_2 + d_3 A_3 = D_1$ (expanding $D_1$ along its first column).

This gives:

$$
D \cdot x = D_1
$$

Similarly, multiplying by the cofactors of the second and third columns gives:

$$
D \cdot y = D_2 \quad \text{and} \quad D \cdot z = D_3
$$

When $D \neq 0$, we can divide by $D$ to obtain **Cramer's Rule**:

$$
x = \frac{D_1}{D}, \quad y = \frac{D_2}{D}, \quad z = \frac{D_3}{D}
$$

### All Four Consistency Cases for Three-Variable Systems

Even when $D = 0$, the relations $D x = D_1$, $D y = D_2$, $D z = D_3$ remain true and immediately reveal the nature of the solution:

| Case | Determinant Condition | Nature of System | Conclusion |
| :--- | :--- | :--- | :--- |
| **1** | $D \neq 0$ and at least one of $D_1, D_2, D_3 \neq 0$ | Consistent | **Unique non-trivial solution** |
| **2** | $D \neq 0$ and $D_1 = D_2 = D_3 = 0$ | Consistent | **Trivial solution only** ($x = y = z = 0$) |
| **3** | $D = 0$ and at least one of $D_1, D_2, D_3 \neq 0$ | Inconsistent | **No solution** |
| **4** | $D = D_1 = D_2 = D_3 = 0$ | Consistent or Inconsistent | **Infinite solutions OR no solution** |

**Important Special Case in Case 4 (Parallel Planes):**
Consider the system:

$$
a_1 x + b_1 y + c_1 z = d_1
$$

$$
a_1 x + b_1 y + c_1 z = d_2
$$

$$
a_1 x + b_1 y + c_1 z = d_3
$$

where at least two of $d_1, d_2, d_3$ are unequal. Here all three rows of $D$ are identical, and in $D_1, D_2, D_3$ two columns of the same coefficients remain identical, so $D = D_1 = D_2 = D_3 = 0$. Yet geometrically, these equations represent **three parallel planes** (not all coincident), so the system has **no solution** (inconsistent). Never assume $D = D_1 = D_2 = D_3 = 0$ automatically guarantees infinite solutions!

### Example 3: Determining the Nature of a Solution

Find the nature of the solution for the system of equations:

$$
x + 2y + 3z = 1, \quad 2x + 3y + 4z = 3, \quad 3x + 4y + 5z = 0
$$

**Idea / Strategy:** Compute $D$ first. If $D = 0$, compute $D_1$ (and $D_2, D_3$ if needed). If any $D_i \neq 0$ while $D = 0$, the system is immediately inconsistent.

**Step 1: Compute $D$.**

$$
D = \begin{vmatrix} 1 & 2 & 3 \\ 2 & 3 & 4 \\ 3 & 4 & 5 \end{vmatrix}
$$

Expanding along $R_1$:

$$
D = 1(15 - 16) - 2(10 - 12) + 3(8 - 9) = -1 + 4 - 3 = 0
$$

**Step 2: Compute $D_1$.**

$$
D_1 = \begin{vmatrix} 1 & 2 & 3 \\ 3 & 3 & 4 \\ 0 & 4 & 5 \end{vmatrix}
$$

Expanding along $C_1$:

$$
D_1 = 1(15 - 16) - 3(10 - 12) + 0 = -1 + 6 = 5
$$

**Step 3: Conclude.**
Since $D = 0$ and $D_1 = 5 \neq 0$ (Case 3), the system is inconsistent and has **no solution**.

### Example 4: Condition for Consistency with Right-Hand Side Parameters

Let $p, q, r$ be real numbers such that $p + q + r \neq 0$. Find the condition for the system of linear equations

$$
x + 2y - 3z = p, \quad 2x + 6y - 11z = q, \quad x - 2y + 7z = r
$$

to have at least one solution.

**Idea / Strategy:** Evaluate $D$. Since $D$ turns out to be $0$, having at least one solution requires $D_1 = D_2 = D_3 = 0$ (otherwise $D = 0$ with some $D_i \neq 0$ gives no solution).

**Step 1: Compute $D$.**

$$
D = \begin{vmatrix} 1 & 2 & -3 \\ 2 & 6 & -11 \\ 1 & -2 & 7 \end{vmatrix}
$$

Expanding along $R_1$:

$$
D = 1(42 - 22) - 2(14 + 11) - 3(-4 - 6) = 20 - 50 + 30 = 0
$$

**Step 2: Compute $D_1$ and set it to zero.**

$$
D_1 = \begin{vmatrix} p & 2 & -3 \\ q & 6 & -11 \\ r & -2 & 7 \end{vmatrix}
$$

Expanding along $C_1$:

$$
D_1 = p(42 - 22) - q(14 - 6) + r(-22 + 18) = 20p - 8q - 4r = 4(5p - 2q - r)
$$

Setting $D_1 = 0$ gives:

$$
5p - 2q - r = 0
$$

**Step 3: Verify $D_2$ and $D_3$ (edge-case check).**
Substituting $r = 5p - 2q$ into $D_2$ and $D_3$:
- $D_2 = \begin{vmatrix} 1 & p & -3 \\ 2 & q & -11 \\ 1 & r & 7 \end{vmatrix} = 10q + 5r - 25p = 5(2q + r - 5p) = 0$.
- $D_3 = \begin{vmatrix} 1 & 2 & p \\ 2 & 6 & q \\ 1 & -2 & r \end{vmatrix} = 4q + 2r - 10p = 2(2q + r - 5p) = 0$.

Since the first two planes $x + 2y - 3z = p$ and $2x + 6y - 11z = q$ are not parallel (ratios $1/2 \neq 2/6$), they intersect in a line, and $5p - 2q - r = 0$ ensures the third plane contains that entire line giving infinitely many solutions.

Therefore, the required condition is $5p - 2q - r = 0$.

---

## Homogeneous Systems of Linear Equations

A **homogeneous system** is one in which every constant term on the right-hand side is zero:

$$
a_1 x + b_1 y + c_1 z = 0
$$

$$
a_2 x + b_2 y + c_2 z = 0
$$

$$
a_3 x + b_3 y + c_3 z = 0
$$

Here $d_1 = d_2 = d_3 = 0$, which immediately forces:

$$
D_1 = D_2 = D_3 = 0
$$

Because $(x, y, z) = (0, 0, 0)$ always satisfies all three equations, a homogeneous system is **always consistent**. It can never have "no solution." Instead, the determinant $D$ decides between two possibilities:

1. **If $D \neq 0$:** By Cramer's Rule, $x = \frac{0}{D} = 0$, $y = 0$, $z = 0$. The system has **only the trivial solution**.
2. **If $D = 0$:** The system has **infinitely many solutions**, meaning it possesses **non-trivial (non-zero) solutions** (where $x, y, z$ are not all zero).

### Example 5: Values of $k$ for Only the Trivial Solution

Find the set of all values of $k$ for which the system of equations

$$
x - ky + z = 0, \quad kx + 3y - kz = 0, \quad 3x + y - z = 0
$$

has **only the trivial solution**.

**Idea / Strategy:** A homogeneous system has only the trivial solution if and only if $D \neq 0$. Find where $D = 0$ first, then exclude those values from $\mathbb{R}$.

**Step 1: Compute $D$.**

$$
D = \begin{vmatrix} 1 & -k & 1 \\ k & 3 & -k \\ 3 & 1 & -1 \end{vmatrix}
$$

Expanding along $R_1$:

$$
D = 1(-3 + k) - (-k)(-k + 3k) + 1(k - 9)
$$

$$
D = k - 3 + 2k^2 + k - 9 = 2k^2 + 2k - 12 = 2(k^2 + k - 6)
$$

**Step 2: Factor $D$ and find where $D = 0$.**

$$
2(k + 3)(k - 2) = 0 \implies k = 2, -3
$$

**Step 3: State the set for $D \neq 0$.**
The system has only the trivial solution when $k \neq 2$ and $k \neq -3$, i.e., $k \in \mathbb{R} - \{2, -3\}$.

### Example 6: Non-Zero Solution Condition in a Homogeneous System

If the system of linear equations $x + 2ay + az = 0$, $x + 3by + bz = 0$, and $x + 4cy + cz = 0$ has a non-zero solution, find the relation satisfied by $a, b, c$.

**Idea / Strategy:** A homogeneous system has a non-zero (non-trivial) solution if and only if $D = 0$. Set up $D = 0$ and simplify.

**Step 1: Write $D = 0$.**

$$
D = \begin{vmatrix} 1 & 2a & a \\ 1 & 3b & b \\ 1 & 4c & c \end{vmatrix} = 0
$$

**Step 2: Expand along $R_1$ (or use $R_2 \to R_2 - R_1$, $R_3 \to R_3 - R_1$).**
Expanding directly along $R_1$:

$$
1(3bc - 4bc) - 2a(c - b) + a(4c - 3b) = 0
$$

$$
-bc - 2ac + 2ab + 4ac - 3ab = 0
$$

$$
2ac - ab - bc = 0 \implies 2ac = ab + bc
$$

*(Note: If $a, b, c \neq 0$, dividing by $abc$ gives $\frac{2}{b} = \frac{1}{a} + \frac{1}{c}$, meaning $a, b, c$ are in Harmonic Progression.)*

---

## Quick Formula Summary

| Concept | Formula / Condition | Domain / Applicability |
| :--- | :--- | :--- |
| **2-Variable Unique Solution** | $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$ (intersecting lines) | $a_2, b_2 \neq 0$ |
| **2-Variable No Solution** | $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$ (parallel lines) | $a_2, b_2, c_2 \neq 0$ |
| **2-Variable Infinite Solutions** | $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ (identical lines) | $a_2, b_2, c_2 \neq 0$ |
| **3 Lines in 2D Consistency** | $\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0$ | Necessary condition; check not all parallel |
| **Cramer's Rule (3 Variables)** | $x = \frac{D_1}{D},\; y = \frac{D_2}{D},\; z = \frac{D_3}{D}$ | $D \neq 0$ (unique solution) |
| **3-Variable Inconsistent** | $D = 0$ and at least one $D_i \neq 0$ | No solution |
| **3-Variable Ambiguous Case** | $D = D_1 = D_2 = D_3 = 0$ | Infinite solutions OR no solution (e.g., parallel planes) |
| **Homogeneous System ($d_i = 0$)** | $D \neq 0 \implies$ trivial only; $D = 0 \implies$ non-trivial | Always consistent |

---

## Common Mistakes and JEE Traps

| Wrong Approach | Right Approach |
| :--- | :--- |
| **Trap 1:** Assuming $D = D_1 = D_2 = D_3 = 0$ always means infinitely many solutions. | Three parallel planes (e.g., $x + y + z = 1, 2, 3$) also give $D = D_1 = D_2 = D_3 = 0$ but have **no solution**. Always check the planes' equations directly! |
| **Trap 2:** For three equations in two variables ($a_i x + b_i y + c_i = 0$), assuming $\Delta = 0$ is sufficient for consistency. | $\Delta = 0$ also holds when all three lines are parallel. Always plug parameter values back to confirm intersection. |
| **Trap 3:** Writing the constant terms on the LHS ($a_i x + b_i y + c_i z + d_i = 0$) and plugging $+d_i$ into $D_1, D_2, D_3$ without flipping signs. | Standard Cramer's Rule requires constants on the **RHS**: $a_i x + b_i y + c_i z = d_i$. Move constants to the RHS before forming $D_1, D_2, D_3$. |
| **Trap 4:** Thinking a homogeneous system can have "no solution" when $D = 0$. | A homogeneous system **always** has $(0, 0, 0)$ as a solution, so it is never inconsistent. $D = 0$ means infinitely many (non-trivial) solutions. |

---

## Quick Check (Try It Yourself)

**Question 1:** For what value(s) of $k$ does the homogeneous system $2x + 3y - z = 0$, $x + ky + 2z = 0$, $3x + 4y + z = 0$ have a **non-trivial** solution?

<details>
<summary>Show Answer & Explanation</summary>

A homogeneous system has a non-trivial solution when $D = 0$:

$$
D = \begin{vmatrix} 2 & 3 & -1 \\ 1 & k & 2 \\ 3 & 4 & 1 \end{vmatrix} = 0
$$

Expanding along $R_1$:

$$
2(k - 8) - 3(1 - 6) - 1(4 - 3k) = 0
$$

$$
2k - 16 + 15 - 4 + 3k = 0 \implies 5k - 5 = 0 \implies k = 1
$$

</details>

**Question 2:** Determine whether the system $x + y + z = 2$, $x + y + z = 5$, $2x + 2y + 2z = 7$ has infinite solutions or no solution, given that $D = D_1 = D_2 = D_3 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

The three equations represent **parallel planes** with normal vector $(1, 1, 1)$ and different constant distances ($2, 5, 7/2$). Because parallel distinct planes never intersect, the system has **no solution** (inconsistent), even though $D = D_1 = D_2 = D_3 = 0$.

</details>

**Question 3:** If the two-variable system $3x + 4y = 5$ and $6x + ky = 10$ has infinitely many solutions, find $k$.

<details>
<summary>Show Answer & Explanation</summary>

For infinitely many solutions (identical lines), all coefficient ratios must be equal:

$$
\frac{3}{6} = \frac{4}{k} = \frac{5}{10} \implies \frac{1}{2} = \frac{4}{k} \implies k = 8
$$

</details>

