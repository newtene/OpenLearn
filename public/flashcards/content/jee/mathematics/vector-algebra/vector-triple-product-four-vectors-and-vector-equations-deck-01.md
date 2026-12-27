---
deckId: "jee-mathematics-vector-algebra-vector-triple-product-four-vectors-and-vector-equations-deck-01"
lessonId: "jee-mathematics-vector-algebra-vector-triple-product-four-vectors-and-vector-equations"
title: "Vector Triple Product and Expansions"
subject: "Mathematics"
chapter: "Vector Algebra"
description: "Core definitions, expansion formulas, geometric interpretations, and basic identities of vector triple products."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vector-triple-product, definition, geometry]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** What is a vector triple product, and how is it represented for three vectors $\vec{a}$, $\vec{b}$, and $\vec{c}$?

**Hint:** Think about nested cross products and whether the final result is a scalar or a vector.

**Solution:**
**Answer:** A vector triple product is an expression of the form $\vec{a} \times (\vec{b} \times \vec{c})$ or $(\vec{a} \times \vec{b}) \times \vec{c}$. It results in a new vector.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vector-triple-product, bac-cab, expansion]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** State the BAC-CAB expansion formula for $\vec{a} \times (\vec{b} \times \vec{c})$.

**Hint:** Remember the memory aid: outer dotted with far, times near, minus outer dotted with near, times far.

**Solution:**
**Answer:** $\vec{a} \times (\vec{b} \times \vec{c}) = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vector-triple-product, expansion, right-multiplication]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** State the expansion formula for the right-nested vector triple product $(\vec{a} \times \vec{b}) \times \vec{c}$.

**Hint:** Use anti-commutativity or apply the same outer-inner dot product logic.

**Solution:**
**Answer:** $(\vec{a} \times \vec{b}) \times \vec{c} = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{b} \cdot \vec{c})\vec{a}$.

---

## Card 4
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [vector-triple-product, geometry, plane]
- **Asset:** assets/vector-triple-product.webp
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** Geometrically, what is the plane of orientation for the vector $\vec{a} \times (\vec{b} \times \vec{c})$ relative to $\vec{b}$ and $\vec{c}$?

**Hint:** Look at the asset diagram showing the inner cross product and the outer cross product.

**Solution:**
**Answer:** The resulting vector lies entirely in the plane of vectors $\vec{b}$ and $\vec{c}$, and is perpendicular to vector $\vec{a}$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [vector-triple-product, associativity, cross-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** Is the cross product associative? Explain using $\vec{a} \times (\vec{b} \times \vec{c})$ and $(\vec{a} \times \vec{b}) \times \vec{c}$.

**Hint:** Compare the planes in which the two resulting vectors lie.

**Solution:**
**Answer:** No, the cross product is not associative: $(\vec{a} \times \vec{b}) \times \vec{c} \neq \vec{a} \times (\vec{b} \times \vec{c})$. The left form lies in the plane of $\vec{a}$ and $\vec{b}$, while the right form lies in the plane of $\vec{b}$ and $\vec{c}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [vector-triple-product, proof, linear-combination]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** Outline the first two steps in deriving $\vec{a} \times (\vec{b} \times \vec{c}) = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c}$.

**Hint:** Use the fact that the result is coplanar with $\vec{b}$ and $\vec{c}$, and orthogonal to $\vec{a}$.

**Solution:**
**Answer:** 
1. Since $\vec{a} \times (\vec{b} \times \vec{c})$ is orthogonal to $\vec{b} \times \vec{c}$, it lies in the span of $\vec{b}$ and $\vec{c}$ so $\vec{a} \times (\vec{b} \times \vec{c}) = x\vec{b} + y\vec{c}$.
2. Taking the dot product with $\vec{a}$ gives $\vec{a} \cdot (x\vec{b} + y\vec{c}) = 0 \implies x(\vec{a} \cdot \vec{b}) + y(\vec{a} \cdot \vec{c}) = 0$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-triple-product, orthogonality, dot-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\vec{a} \cdot \vec{b} = 0$ and $\vec{a} \cdot \vec{c} = -7$, simplify $\vec{a} \times (\vec{b} \times \vec{c})$ in terms of $\vec{b}$ and $\vec{c}$.

**Hint:** Apply the expansion formula directly and plug in the given dot product values.

**Solution:**
**Answer:** $\vec{a} \times (\vec{b} \times \vec{c}) = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c} = -7\vec{b} - (0)\vec{c} = -7\vec{b}$.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [scalar-product, four-vectors, determinant]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** How is the scalar product of four vectors $(\vec{a} \times \vec{b}) \cdot (\vec{c} \times \vec{d})$ expressed as a $2 \times 2$ determinant?

**Hint:** The entries of the determinant are pairwise dot products between the two sets of vectors.

**Solution:**
**Answer:** $(\vec{a} \times \vec{b}) \cdot (\vec{c} \times \vec{d}) = \begin{vmatrix} \vec{a} \cdot \vec{c} & \vec{a} \cdot \vec{d} \\ \vec{b} \cdot \vec{c} & \vec{b} \cdot \vec{d} \end{vmatrix}$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [lagrange-identity, scalar-product, four-vectors]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** By setting $\vec{c} = \vec{a}$ and $\vec{d} = \vec{b}$ in the scalar product of four vectors formula, what classic identity do you obtain?

**Hint:** It relates the magnitude squared of a cross product to dot products.

**Solution:**
**Answer:** Lagrange's Identity: $|\vec{a} \times \vec{b}|^2 = (\vec{a} \cdot \vec{a})(\vec{b} \cdot \vec{b}) - (\vec{a} \cdot \vec{b})^2 = |\vec{a}|^2|\vec{b}|^2 - (\vec{a} \cdot \vec{b})^2$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [four-vectors, scalar-product, unit-vectors]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\vec{a}$ and $\vec{b}$ are unit vectors inclined at an angle of $60^\circ$, find the value of $(\vec{a} \times \vec{b}) \cdot (\vec{a} \times \vec{b})$.

**Hint:** Use the $2 \times 2$ determinant formula with $\vec{c} = \vec{a}$ and $\vec{d} = \vec{b}$.

**Solution:**
**Answer:** 
1. $(\vec{a} \times \vec{b}) \cdot (\vec{a} \times \vec{b}) = \begin{vmatrix} \vec{a} \cdot \vec{a} & \vec{a} \cdot \vec{b} \\ \vec{b} \cdot \vec{a} & \vec{b} \cdot \vec{b} \end{vmatrix} = (1)(1) - (\cos 60^\circ)^2$.
2. Evaluating gives $1 - \left(\frac{1}{2}\right)^2 = \frac{3}{4}$.

---

## Card 11
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [vector-product, four-vectors, geometry, planes]
- **Asset:** content/jee/mathematics/determinants/assets/intersecting-planes.webp
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** What geometric line is parallel to the vector product of four vectors $(\vec{a} \times \vec{b}) \times (\vec{c} \times \vec{d})$?

**Hint:** Look at the intersecting planes asset figure.

**Solution:**
**Answer:** It is parallel to the line of intersection of the plane containing $\vec{a}, \vec{b}$ and the plane containing $\vec{c}, \vec{d}$.

---

## Card 12
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [vector-product, four-vectors, linear-combination]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** Express $(\vec{a} \times \vec{b}) \times (\vec{c} \times \vec{d})$ as a linear combination of $\vec{c}$ and $\vec{d}$ using scalar triple products.

**Hint:** Treat $\vec{a} \times \vec{b}$ as a single vector $\vec{u}$ and expand $\vec{u} \times (\vec{c} \times \vec{d})$.

**Solution:**
**Answer:** $[\vec{a}\ \vec{b}\ \vec{d}]\vec{c} - [\vec{a}\ \vec{b}\ \vec{c}]\vec{d}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [vector-triple-product, repeated, nested]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** Evaluate $\vec{a} \times \big(\vec{a} \times (\vec{a} \times \vec{b})\big)$ assuming $\vec{a}$ and $\vec{b}$ are non-collinear vectors.

**Hint:** Expand the inner cross product first, then take $\vec{a} \times (\cdot)$.

**Solution:**
**Answer:** 
1. Inner: $\vec{a} \times (\vec{a} \times \vec{b}) = (\vec{a} \cdot \vec{b})\vec{a} - |\vec{a}|^2\vec{b}$.
2. Outer: $\vec{a} \times \big((\vec{a} \cdot \vec{b})\vec{a} - |\vec{a}|^2\vec{b}\big) = -|\vec{a}|^2(\vec{a} \times \vec{b})$.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [vector-triple-product, repeated, recurrence]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\underbrace{\vec{a} \times (\vec{a} \times (\vec{a} \times \cdots \times (\vec{a} \times}_{n\text{ times}} (\vec{a} \times \vec{b}))\cdots)) = \lambda(\vec{a} \times \vec{b})$ for even $n$, what is $\lambda$?

**Hint:** Notice how every 2 cross products with $\vec{a}$ multiply by $-|\vec{a}|^2$.

**Solution:**
**Answer:** $\lambda = \left(-|\vec{a}|^2\right)^{n/2} = (-1)^{n/2}|\vec{a}|^n$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, vector-triple-product, sign-error]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** What is the common sign error when applying the BAC-CAB rule for $\vec{a} \times (\vec{b} \times \vec{c})$?

**Hint:** Which term gets the negative sign?

**Solution:**
**Answer:** Swapping the order to $(\vec{a} \cdot \vec{b})\vec{c} - (\vec{a} \cdot \vec{c})\vec{b}$. The correct formula subtracts $(\vec{a} \cdot \vec{b})\vec{c}$, keeping the middle vector $\vec{b}$ attached to $(\vec{a} \cdot \vec{c})$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, associativity, cross-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** A student claims that $(\vec{a} \times \vec{b}) \times \vec{c} = \vec{a} \times (\vec{b} \times \vec{c})$ because cross product is a vector operation. Why is this false?

**Hint:** Consider the planes in which the two vectors lie.

**Solution:**
**Answer:** False. The left expression lies in the plane of $\vec{a}$ and $\vec{b}$, whereas the right expression lies in the plane of $\vec{b}$ and $\vec{c}$. They are generally distinct vectors.

---

## Card 17
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-derivative, vector-triple-product, formula]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.quiz.json

**Front:** Which of the following correctly gives $\vec{a} \times (\vec{b} \times \vec{c})$? (From standard JEE multiple-choice questions)

**Hint:** Recall the BAC-CAB mnemonic.

**Solution:**
**Answer:** $(\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c}$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, geometry, four-vectors]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.quiz.json

**Front:** Geometrically, what is the line of direction for $(\vec{a} \times \vec{b}) \times (\vec{c} \times \vec{d})$?

**Hint:** It is perpendicular to both normals.

**Solution:**
**Answer:** The line of intersection of the plane containing $\vec{a}, \vec{b}$ and the plane containing $\vec{c}, \vec{d}$.

---

## Card 19
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [four-vectors, linear-combination, non-coplanar]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** Under what condition can any fourth vector $\vec{d}$ be expressed as a linear combination of three non-coplanar vectors $\vec{a}, \vec{b}, \vec{c}$?

**Hint:** Look at the scalar triple product denominator in the expansion.

**Solution:**
**Answer:** Provided $[\vec{a}\ \vec{b}\ \vec{c}] \neq 0$ (i.e., $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar), any vector can be written as $\vec{d} = x\vec{a} + y\vec{b} + z\vec{c}$.

---

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [vector-triple-product, cyclic, symmetry]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** Evaluate the sum $\hat{i} \times (\vec{a} \times \hat{i}) + \hat{j} \times (\vec{a} \times \hat{j}) + \hat{k} \times (\vec{a} \times \hat{k})$ for any vector $\vec{a}$.

**Hint:** Expand each term using the vector triple product formula and sum.

**Solution:**
**Answer:** 
1. Each term expands to $\hat{i} \times (\vec{a} \times \hat{i}) = \vec{a} - (\hat{i} \cdot \vec{a})\hat{i}$.
2. Summing all three gives $3\vec{a} - \big((\hat{i}\cdot\vec{a})\hat{i} + (\hat{j}\cdot\vec{a})\hat{j} + (\hat{k}\cdot\vec{a})\hat{k}\big) = 3\vec{a} - \vec{a} = 2\vec{a}$.
