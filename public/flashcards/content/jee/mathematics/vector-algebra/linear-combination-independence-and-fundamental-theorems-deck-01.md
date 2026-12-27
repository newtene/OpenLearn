---
deckId: "jee-mathematics-vector-algebra-linear-combination-independence-and-fundamental-theorems-deck-01"
lessonId: "jee-mathematics-vector-algebra-linear-combination-independence-and-fundamental-theorems"
title: "Linear Combination, Linear Independence, and Fundamental Theorems - Deck 1"
subject: "Mathematics"
chapter: "Vector Algebra"
description: "Comprehensive flashcards covering linear combinations, fundamental theorems in a plane and space, linear independence and dependence, and coplanarity criteria."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vector-algebra, linear-combination, fundamentals]
- **Source:** lesson-notes

**Front:**
What is a linear combination of a set of vectors $\vec{a}, \vec{b}, \vec{c}, \dots$?

**Hint:**
Think of taking building blocks, scaling each by a real number, and adding them together.

**Solution:**
**Answer:** A vector $\vec{r}$ is a linear combination of vectors $\vec{a}, \vec{b}, \vec{c}, \dots$ if it can be expressed in the form $\vec{r} = x\vec{a} + y\vec{b} + z\vec{c} + \dots$, where $x, y, z, \dots$ are real scalars.

---

## Card 2
- **Type:** application
- **Difficulty:** easy
- **Tags:** [vector-algebra, collinearity, linear-combination]
- **Source:** lesson-notes

**Front:**
What is the exact necessary and sufficient condition for two non-zero vectors $\vec{a}$ and $\vec{b}$ to be collinear (parallel)?

**Hint:**
One vector must be a scalar multiple of the other.

**Solution:**
**Answer:** Two non-zero vectors $\vec{a}$ and $\vec{b}$ are collinear if and only if there exists a non-zero real scalar $K$ such that $\vec{b} = K\vec{a}$ ($K > 0$ for like parallel, $K < 0$ for unlike parallel vectors).

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-algebra, fundamental-theorem, plane]
- **Source:** lesson-notes

**Front:**
State the Fundamental Theorem of Vector Algebra in a Plane.

**Hint:**
Consider two non-collinear vectors $\vec{a}$ and $\vec{b}$ in a plane and any third coplanar vector $\vec{r}$.

**Solution:**
**Answer:** Let $\vec{a}$ and $\vec{b}$ be two non-zero, non-collinear vectors. Any vector $\vec{r}$ coplanar with $\vec{a}$ and $\vec{b}$ can be expressed *uniquely* as a linear combination of $\vec{a}$ and $\vec{b}$: $\vec{r} = x\vec{a} + y\vec{b}$ for unique real numbers $x, y \in \mathbb{R}$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-algebra, linear-combination, problem-solving]
- **Source:** lesson-notes-example-1

**Front:**
If $\vec{a}$ and $\vec{b}$ are non-collinear vectors, how do you find the parameter $x$ for which $\vec{v}_1 = (x - 2)\vec{a} + \vec{b}$ and $\vec{v}_2 = (3 + 2x)\vec{a} - 2\vec{b}$ are collinear?

**Hint:**
Set $\vec{v}_1 = \lambda \vec{v}_2$, group the coefficients of $\vec{a}$ and $\vec{b}$, and equate each coefficient to zero.

**Solution:**
**Answer:** 
1. Write $\vec{v}_1 = \lambda \vec{v}_2 \implies \left[ x - 2 - \lambda(3 + 2x) \right]\vec{a} + (1 + 2\lambda)\vec{b} = \vec{0}$.
2. Since $\vec{a}, \vec{b}$ are non-collinear, equate coefficients: $1 + 2\lambda = 0 \implies \lambda = -\frac{1}{2}$.
3. Substitute $\lambda$ into the $\vec{a}$ coefficient: $x - 2 - \left(-\frac{1}{2}\right)(3 + 2x) = 0 \implies x = \frac{1}{4}$.

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [vector-algebra, trigonometry, linear-combination]
- **Source:** lesson-notes-example-2

**Front:**
If $\vec{a}$ and $\vec{b}$ are non-collinear vectors and $(\sin\theta - \frac{1}{2})\vec{a} + (\cos\theta - \frac{\sqrt{3}}{2})\vec{b} = \vec{0}$, what is the general solution for $\theta$?

**Hint:**
The zero vector has a unique representation in terms of non-collinear vectors. Set both scalar coefficients to zero simultaneously.

**Solution:**
**Answer:** 
1. Set coefficients to zero: $\sin\theta = \frac{1}{2}$ and $\cos\theta = \frac{\sqrt{3}}{2}$.
2. Both hold in the first quadrant where $\theta = \frac{\pi}{6}$.
3. The general solution is $\theta = 2n\pi + \frac{\pi}{6}, \; n \in \mathbb{Z}$.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vector-algebra, linear-independence, definition]
- **Source:** lesson-notes

**Front:**
When are a set of vectors $\vec{x}_1, \vec{x}_2, \dots, \vec{x}_n$ defined as **linearly independent** (LI)?

**Hint:**
Look at the homogeneous linear combination equation equating to $\vec{0}$.

**Solution:**
**Answer:** Vectors $\vec{x}_1, \vec{x}_2, \dots, \vec{x}_n$ are linearly independent if the relation $k_1\vec{x}_1 + k_2\vec{x}_2 + \dots + k_n\vec{x}_n = \vec{0}$ implies that *all* scalar coefficients must be zero ($k_1 = k_2 = \dots = k_n = 0$).

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vector-algebra, linear-dependence, definition]
- **Source:** lesson-notes

**Front:**
When are a set of vectors $\vec{x}_1, \vec{x}_2, \dots, \vec{x}_n$ defined as **linearly dependent** (LD)?

**Hint:**
Contrast with linear independence; what if you can find non-zero coefficients?

**Solution:**
**Answer:** Vectors $\vec{x}_1, \vec{x}_2, \dots, \vec{x}_n$ are linearly dependent if there exists *at least one* non-zero scalar $k_r \neq 0$ such that $k_1\vec{x}_1 + k_2\vec{x}_2 + \dots + k_n\vec{x}_n = \vec{0}$. In this case, at least one vector can be expressed as a linear combination of the others.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-algebra, determinant, scalar-triple-product, linear-independence]
- **Source:** lesson-notes

**Front:**
Given three vectors in component form expressed over a non-coplanar basis $\vec{l}, \vec{m}, \vec{n}$:
$\vec{a} = a_1\vec{l} + a_2\vec{m} + a_3\vec{n}$
$\vec{b} = b_1\vec{l} + b_2\vec{m} + b_3\vec{n}$
$\vec{c} = c_1\vec{l} + c_2\vec{m} + c_3\vec{n}$
What is the formula for their scalar triple product $[\vec{a} \;\; \vec{b} \;\; \vec{c}]$?

**Hint:**
It involves the $3 \times 3$ determinant of their scalar coefficients multiplied by $[\vec{l} \;\; \vec{m} \;\; \vec{n}]$.

**Solution:**
**Answer:** 
$$
[\vec{a} \;\; \vec{b} \;\; \vec{c}] = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix} [\vec{l} \;\; \vec{m} \;\; \vec{n}]
$$
Thus, $\vec{a}, \vec{b}, \vec{c}$ are linearly dependent if and only if the $3 \times 3$ coefficient determinant is zero.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [vector-algebra, linear-independence, geometric-criteria]
- **Source:** lesson-notes

**Front:**
Summarize the geometric conditions for 2 vectors, 3 vectors, and 4+ vectors in 3D space to be Linearly Independent (LI) versus Linearly Dependent (LD).

**Hint:**
Think of dimensions, collinearity, and coplanarity.

**Solution:**
**Answer:** 
- **2 vectors:** LI $\iff$ non-collinear ($\vec{a} \times \vec{b} \neq \vec{0}$); LD $\iff$ collinear ($\vec{a} \times \vec{b} = \vec{0}$).
- **3 vectors:** LI $\iff$ non-coplanar ($[\vec{a} \;\; \vec{b} \;\; \vec{c}] \neq 0$); LD $\iff$ coplanar ($[\vec{a} \;\; \vec{b} \;\; \vec{c}] = 0$).
- **4+ vectors in 3D:** Always linearly dependent (at most 3 vectors can be linearly independent in 3D space).

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [vector-algebra, linear-dependence, determinant]
- **Source:** lesson-notes-example-4

**Front:**
How do you determine the value of $x$ for which $\vec{a} = (1, -2, 3)$, $\vec{b} = (-2, 3, -4)$, and $\vec{c} = (1, -1, x)$ are linearly dependent?

**Hint:**
Set the $3 \times 3$ determinant formed by their component rows to zero.

**Solution:**
**Answer:** 
1. Set up the determinant: $\begin{vmatrix} 1 & -2 & 1 \\ -2 & 3 & -1 \\ 3 & -4 & x \end{vmatrix} = 0$.
2. Expand along row 1: $1(3x - 4) - (-2)(-2x + 3) + 1(8 - 9) = 0$.
3. Simplify: $3x - 4 - 4x + 6 - 1 = 0 \implies -x + 1 = 0 \implies x = 1$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-algebra, fundamental-theorem, space]
- **Source:** lesson-notes

**Front:**
State the Fundamental Theorem of Vector Algebra in Space (3D).

**Hint:**
Consider three non-coplanar vectors $\vec{a}, \vec{b}, \vec{c}$. Any vector $\vec{r}$ in space can be expressed in terms of them.

**Solution:**
**Answer:** If $\vec{a}, \vec{b}, \vec{c}$ are three non-zero, non-coplanar vectors, then any vector $\vec{r}$ in space can be expressed *uniquely* as a linear combination of these three vectors: $\vec{r} = x\vec{a} + y\vec{b} + z\vec{c}$, for unique real numbers $x, y, z \in \mathbb{R}$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-algebra, coplanarity, four-points]
- **Source:** lesson-notes

**Front:**
What are the necessary and sufficient conditions for four points $A, B, C, D$ with position vectors $\vec{a}, \vec{b}, \vec{c}, \vec{d}$ to be coplanar?

**Hint:**
There must be a linear relation among $\vec{a}, \vec{b}, \vec{c}, \vec{d}$ with a specific constraint on the sum of the scalars.

**Solution:**
**Answer:** Four points are coplanar if and only if there exist scalars $x, y, z, t$ (not all simultaneously zero) such that:
$$
x\vec{a} + y\vec{b} + z\vec{c} + t\vec{d} = \vec{0} \quad \text{and} \quad x + y + z + t = 0
$$

---

## Card 13
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vector-algebra, collinearity, three-points]
- **Source:** lesson-notes

**Front:**
What is the condition for three points with position vectors $\vec{a}, \vec{b}, \vec{c}$ to be collinear?

**Hint:**
Analogue of the four-point coplanarity condition in 1D/line.

**Solution:**
**Answer:** Three points with position vectors $\vec{a}, \vec{b}, \vec{c}$ are collinear if and only if there exist scalars $\lambda_1, \lambda_2, \lambda_3$ (not all zero) such that:
$$
\lambda_1\vec{a} + \lambda_2\vec{b} + \lambda_3\vec{c} = \vec{0} \quad \text{and} \quad \lambda_1 + \lambda_2 + \lambda_3 = 0
$$

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [vector-algebra, coplanarity, proof]
- **Source:** lesson-notes

**Front:**
Outline the derivation showing why the scalar sum condition $x + y + z + t = 0$ is required for four points $A(\vec{a}), B(\vec{b}), C(\vec{c}), D(\vec{d})$ to be coplanar.

**Hint:**
Consider the displacement vectors $\vec{AB}, \vec{AC}, \vec{AD}$ and how they relate to coplanarity.

**Solution:**
**Answer:** 
1. If $A, B, C, D$ are coplanar, the vectors $\vec{AB} = \vec{b} - \vec{a}$, $\vec{AC} = \vec{c} - \vec{a}$, and $\vec{AD} = \vec{d} - \vec{a}$ lie in the same plane, so they are linearly dependent.
2. Hence, there exist non-zero scalars $y, z, t$ such that $y(\vec{b} - \vec{a}) + z(\vec{c} - \vec{a}) + t(\vec{d} - \vec{a}) = \vec{0}$.
3. Expanding gives $-(y + z + t)\vec{a} + y\vec{b} + z\vec{c} + t\vec{d} = \vec{0}$. Setting $x = -(y + z + t)$ yields $x + y + z + t = 0$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-algebra, collinearity, problem-solving]
- **Source:** lesson-notes-example-7

**Front:**
How do you prove that three points with position vectors $\vec{a} - 2\vec{b} + 3\vec{c}$, $-2\vec{a} + 3\vec{b} - \vec{c}$, and $4\vec{a} - 7\vec{b} + 7\vec{c}$ are collinear (given $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar)?

**Hint:**
Find scalars $\lambda_1, \lambda_2, \lambda_3$ multiplying each position vector such that their linear combination is $\vec{0}$ and $\lambda_1 + \lambda_2 + \lambda_3 = 0$.

**Solution:**
**Answer:** 
1. Set $\lambda_1(\vec{a} - 2\vec{b} + 3\vec{c}) + \lambda_2(-2\vec{a} + 3\vec{b} - \vec{c}) + \lambda_3(4\vec{a} - 7\vec{b} + 7\vec{c}) = \vec{0}$.
2. Equate coefficients of $\vec{a}, \vec{b}, \vec{c}$ to zero to get a system of equations, yielding $\lambda_1 = -2, \lambda_2 = 1, \lambda_3 = 1$.
3. Check the sum: $-2 + 1 + 1 = 0$, confirming collinearity.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [vector-algebra, vector-equation, cross-product]
- **Source:** lesson-notes-example-9

**Front:**
Let $\vec{a}$ and $\vec{b}$ be non-zero perpendicular vectors. How do you solve the vector equation $\vec{r} \times \vec{b} = \vec{a}$ using the Fundamental Theorem in Space?

**Hint:**
Express $\vec{r}$ in the non-coplanar basis $\vec{a}, \vec{b}, \vec{a} \times \vec{b}$, then take the cross product with $\vec{b}$.

**Solution:**
**Answer:** 
1. Let $\vec{r} = x\vec{a} + y\vec{b} + z(\vec{a} \times \vec{b})$.
2. Compute $\vec{r} \times \vec{b} = x(\vec{a} \times \vec{b}) + z\left[(\vec{a} \cdot \vec{b})\vec{b} - |\vec{b}|^2\vec{a}\right] = \vec{a}$.
3. Using $\vec{a} \cdot \vec{b} = 0$, equate coefficients to find $x = 0$, $z = -\frac{1}{|\vec{b}|^2}$, while $y \in \mathbb{R}$ is arbitrary, giving $\vec{r} = y\vec{b} - \frac{\vec{a} \times \vec{b}}{|\vec{b}|^2}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [vector-algebra, common-mistakes, linear-independence]
- **Source:** lesson-notes-traps

**Front:**
What is the common beginner mistake when seeing the equation $x\vec{a} + y\vec{b} = \vec{0}$?

**Hint:**
Check whether the vectors $\vec{a}$ and $\vec{b}$ are guaranteed to be linearly independent.

**Solution:**
**Answer:** Assuming blindly that $x = 0$ and $y = 0$. You can only conclude $x = 0, y = 0$ if $\vec{a}$ and $\vec{b}$ are **non-collinear** (linearly independent). If $\vec{b} = 2\vec{a}$, then $2\vec{a} - \vec{b} = \vec{0}$ has non-zero coefficients ($2$ and $-1$).

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [vector-algebra, common-mistakes, coplanarity]
- **Source:** lesson-notes-traps

**Front:**
Why is it incorrect to claim that four points $A, B, C, D$ are coplanar simply because you found non-zero scalars $x, y, z, t$ satisfying $x\vec{a} + y\vec{b} + z\vec{c} + t\vec{d} = \vec{0}$?

**Hint:**
What property do *any* four vectors in 3D space share?

**Solution:**
**Answer:** Because *any* four vectors in 3D space are linearly dependent (at most 3 can be linearly independent in 3D). To prove coplanarity of the *points*, the coefficients must *also* satisfy $x + y + z + t = 0$ so the relation is origin-independent.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [vector-algebra, linear-combination, geometry]
- **Asset:** assets/linear-combination-2d.webp
- **Source:** lesson-notes

**Front:**
Describe the geometric meaning of the linear combination $\vec{r} = x\vec{a} + y\vec{b}$ for two non-collinear vectors $\vec{a}$ and $\vec{b}$ in a plane as illustrated in the lesson.

**Hint:**
Think of stretching vectors and completing a parallelogram.

**Solution:**
**Answer:** Geometrically, scaling vector $\vec{a}$ by $x$ and vector $\vec{b}$ by $y$ stretches or shrinks them along their directions. Adding them head-to-tail (or via the parallelogram law) forms a parallelogram whose diagonal vector is $\vec{r}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [vector-algebra, linear-independence, quiz-adaptation]
- **Source:** lesson-notes-quiz

**Front:**
If $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar vectors, test whether the vectors $\vec{a} - 2\vec{b}$, $2\vec{b} - 3\vec{c}$, and $3\vec{c} - \vec{a}$ are linearly independent or linearly dependent.

**Hint:**
Compute the scalar triple product (determinant of coefficients) of these three vectors.

**Solution:**
**Answer:** 
1. Set up the coefficient determinant: $\begin{vmatrix} 1 & -2 & 0 \\ 0 & 2 & -3 \\ -1 & 0 & 3 \end{vmatrix}$.
2. Expand: $1(6 - 0) - (-2)(0 - 3) + 0 = 6 - 6 = 0$.
3. Since the determinant is $0$, the box product is $0$, meaning the three vectors are **linearly dependent** (as their sum equals $\vec{0}$).
