---
deckId: "jee-mathematics-vector-algebra-vector-triple-product-four-vectors-and-vector-equations-deck-02"
lessonId: "jee-mathematics-vector-algebra-vector-triple-product-four-vectors-and-vector-equations"
title: "Solving Vector Equations and Advanced Problems"
subject: "Mathematics"
chapter: "Vector Algebra"
description: "Techniques and strategies for solving complex vector equations involving cross products, dot products, and parameters."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vector-equations, strategies, dot-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** What is the primary role of taking a dot product with a known vector when solving a vector equation containing cross products?

**Hint:** Think about the property $\vec{p} \cdot (\vec{p} \times \vec{q})$.

**Solution:**
**Answer:** It eliminates cross-product terms because $\vec{p} \cdot (\vec{p} \times \vec{q}) = 0$, allowing you to solve for unknown scalar parameters or components.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vector-equations, strategies, cross-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** When an unknown vector $\vec{x}$ is isolated inside a double cross product like $\vec{A} \times (\vec{A} \times \vec{x})$, what algebraic expansion is typically used?

**Hint:** Use the BAC-CAB expansion formula.

**Solution:**
**Answer:** The vector triple product expansion: $\vec{A} \times (\vec{A} \times \vec{x}) = (\vec{A} \cdot \vec{x})\vec{A} - |\vec{A}|^2\vec{x}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-equations, standard-system, formula]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** State the standard formula for $\vec{x}$ given the system $\vec{A} \cdot \vec{x} = c$ and $\vec{A} \times \vec{x} = \vec{B}$ (with $\vec{A} \neq \vec{0}$ and $\vec{A} \cdot \vec{B} = 0$).

**Hint:** Cross $\vec{A} \times \vec{x} = \vec{B}$ with $\vec{A}$ on the left and expand.

**Solution:**
**Answer:** $\vec{x} = \frac{c\vec{A} - (\vec{A} \times \vec{B})}{|\vec{A}|^2}$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [vector-equations, derivation, standard-system]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** Outline the derivation steps for solving $\vec{A} \cdot \vec{x} = c$ and $\vec{A} \times \vec{x} = \vec{B}$.

**Hint:** Start by crossing $\vec{A}$ into both sides of $\vec{A} \times \vec{x} = \vec{B}$.

**Solution:**
**Answer:** 
1. Take $\vec{A} \times (\vec{A} \times \vec{x}) = \vec{A} \times \vec{B}$.
2. Expand as $(\vec{A} \cdot \vec{x})\vec{A} - |\vec{A}|^2\vec{x} = \vec{A} \times \vec{B}$.
3. Substitute $\vec{A} \cdot \vec{x} = c$ and rearrange for $\vec{x}$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-equations, numerical, cross-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\vec{A} = \hat{i}$, $\vec{B} = \hat{j}$, and $c = 3$, find $\vec{x}$ satisfying $\vec{A} \cdot \vec{x} = c$ and $\vec{A} \times \vec{x} = \vec{B}$.

**Hint:** Apply the formula $\vec{x} = \frac{c\vec{A} - (\vec{A} \times \vec{B})}{|\vec{A}|^2}$.

**Solution:**
**Answer:** 
1. Here $|\vec{A}|^2 = 1$, $c\vec{A} = 3\hat{i}$.
2. Compute $\vec{A} \times \vec{B} = \hat{i} \times \hat{j} = \hat{k}$.
3. Thus $\vec{x} = 3\hat{i} - \hat{k}$.

---

## Card 6
- **Type:** application
- **Difficulty:** hard
- **Tags:** [vector-equations, cross-product, parameters]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\vec{x} \times \vec{a} = \vec{c} \times \vec{d}$ and $\vec{x} + 2\vec{d} = \vec{v} \times \vec{d}$ with $\vec{d} \cdot \vec{a} \neq 0$, express $\vec{x}$ in terms of $\vec{a}, \vec{c}, \vec{d}$.

**Hint:** Cross the first equation with $\vec{d}$ and dot the second with $\vec{d}$.

**Solution:**
**Answer:** $\vec{x} = \frac{\vec{d} \times (\vec{c} \times \vec{d}) - 2|\vec{d}|^2\vec{a}}{\vec{d} \cdot \vec{a}}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [vector-equations, derivation, auxiliary-condition]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** How do you find $\vec{d} \cdot \vec{x}$ when given $\vec{x} + 2\vec{d} = \vec{v} \times \vec{d}$?

**Hint:** Take the dot product of both sides with $\vec{d}$.

**Solution:**
**Answer:** 
1. Dot with $\vec{d}$: $\vec{d} \cdot \vec{x} + 2(\vec{d} \cdot \vec{d}) = \vec{d} \cdot (\vec{v} \times \vec{d}) = 0$.
2. Hence $\vec{d} \cdot \vec{x} = -2|\vec{d}|^2$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-equations, collinearity, line-intersection]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\vec{r} = \vec{a} + \lambda\vec{b}$ and $\vec{r} \times \vec{c} = \vec{d}$ (with $\vec{b} \cdot \vec{d} \neq 0$), what is the formula for $\lambda$?

**Hint:** Dot the line equation with $\vec{d}$ and use $\vec{r} \cdot \vec{d} = 0$.

**Solution:**
**Answer:** $\lambda = -\frac{\vec{a} \cdot \vec{d}}{\vec{b} \cdot \vec{d}}$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [vector-equations, cross-equality, scalar]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\vec{a} \times \vec{b} = \vec{d} \times \vec{b}$ with $\vec{b} \neq \vec{0}$, what does this imply about the relationship between $\vec{a}$ and $\vec{d}$?

**Hint:** Move all terms to one side and factor out the cross product.

**Solution:**
**Answer:** It implies $(\vec{a} - \vec{d}) \times \vec{b} = \vec{0}$, which means $\vec{a} - \vec{d} = \lambda\vec{b}$ for some scalar $\lambda \in \mathbb{R}$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [vector-equations, simultaneous, dot-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\vec{a} = 2\hat{i} + 3\hat{j} + \hat{k}$, $\vec{b} = \hat{i} - \hat{j} + \hat{k}$, $\vec{c} = \hat{i} + \hat{j} + \hat{k}$, and $\vec{d}$ satisfies $\vec{a} \times \vec{b} = \vec{d} \times \vec{b}$ with $\vec{d} \cdot \vec{c} = 8$, find $\vec{d} \cdot \vec{b}$.

**Hint:** Write $\vec{a} = \vec{d} + \lambda\vec{b}$, dot with $\vec{c}$ to find $\lambda$, and then compute $\vec{d} \cdot \vec{b}$.

**Solution:**
**Answer:** 
1. $\vec{a} \cdot \vec{c} = \vec{d} \cdot \vec{c} + \lambda(\vec{b} \cdot \vec{c}) \implies 6 = 8 + \lambda(1) \implies \lambda = -2$.
2. $\vec{d} = \vec{a} + 2\vec{b} = 4\hat{i} + \hat{j} + 3\hat{k}$.
3. $\vec{d} \cdot \vec{b} = (4)(1) + (1)(-1) + (3)(1) = 6$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-equations, cyclic, summation]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** Evaluate $\hat{i} \times [(\vec{a} - \hat{j}) \times \hat{i}] + \hat{j} \times [(\vec{a} - \hat{k}) \times \hat{j}] + \hat{k} \times [(\vec{a} - \hat{i}) \times \hat{k}]$.

**Hint:** Expand each term using $\vec{p} \times (\vec{q} \times \vec{p})$.

**Solution:**
**Answer:** $2\vec{a} - (\hat{i} + \hat{j} + \hat{k})$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [vector-equations, linear-independence, simultaneous]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\vec{a} \times (\vec{b} \times \vec{c}) + (\vec{a} \cdot \vec{b})\vec{b} = (4 - 2x)\vec{b} + (x^2 - 1)\vec{c}$ for non-collinear $\vec{b}, \vec{c}$, and $(\vec{c} \cdot \vec{c})\vec{a} = \vec{c}$, find $x$.

**Hint:** Expand the triple product, equate coefficients of $\vec{b}$ and $\vec{c}$, and use $\vec{a} \cdot \vec{c} = 1$.

**Solution:**
**Answer:** $x = 1$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [vector-equations, advanced, jee-advanced]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\vec{r} \times \vec{B} = \vec{C} \times \vec{B}$ and $\vec{r} \cdot \vec{A} = 0$, what vector expression does $\vec{r} - \vec{C}$ simplify to when crossed with $\vec{A}$?

**Hint:** Cross the first relation with $\vec{A}$ on the left.

**Solution:**
**Answer:** $-38(\vec{r} - \vec{C}) = -19\vec{B} \implies \vec{r} - \vec{C} = \frac{1}{2}\vec{B}$ (assuming $\vec{A} \cdot \vec{B} = -38$).

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-equations, orthogonality, magnitude]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\vec{a}$ and $\vec{b}$ are orthogonal vectors of equal magnitude $\lambda$, what is $|3\vec{a} + 4\vec{b}|$?

**Hint:** Use the dot product property $\vec{a} \cdot \vec{b} = 0$.

**Solution:**
**Answer:** $\sqrt{9|\vec{a}|^2 + 16|\vec{b}|^2} = \sqrt{25\lambda^2} = 5\lambda$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, vector-equations, cancellation-error]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** Why is it incorrect to conclude $\vec{x} = \vec{a}$ immediately from $\vec{x} \times \vec{b} = \vec{a} \times \vec{b}$?

**Hint:** What does $\vec{p} \times \vec{q} = \vec{0}$ mean geometrically?

**Solution:**
**Answer:** Because $(\vec{x} - \vec{a}) \times \vec{b} = \vec{0}$ only means $\vec{x} - \vec{a}$ is parallel to $\vec{b}$, giving $\vec{x} = \vec{a} + \lambda\vec{b}$, not a unique single vector.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, vector-equations, dot-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** When solving $\vec{A} \times \vec{x} = \vec{B}$, a student dots both sides with $\vec{B}$ to find $\vec{x}$. Why does this fail to determine $\vec{x}$?

**Hint:** Check what $\vec{B} \cdot (\vec{A} \times \vec{x})$ evaluates to when $\vec{A} \cdot \vec{B} = 0$.

**Solution:**
**Answer:** Dotting with $\vec{B}$ gives $\vec{B} \cdot (\vec{A} \times \vec{x}) = |\vec{B}|^2$, which doesn't isolate $\vec{x}$ because $\vec{x}$ is inside a cross product with $\vec{A}$. You must cross with $\vec{A}$ instead.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, vector-equations, simultaneous]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.quiz.json

**Front:** Which expression gives the solution $\vec{x}$ to $\vec{A} \cdot \vec{x} = c$ and $\vec{A} \times \vec{x} = \vec{B}$? (From quiz options)

**Hint:** Recall the negative sign in the numerator.

**Solution:**
**Answer:** $\vec{x} = \frac{c\vec{A} - (\vec{A} \times \vec{B})}{|\vec{A}|^2}$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derivative, vector-equations, advanced]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.quiz.json

**Front:** In the advanced simultaneous problem where $\vec{a} \times \vec{b} = \vec{d} \times \vec{b}$ and $\vec{d} \cdot \vec{c} = 8$, what was the value obtained for $\vec{d} \cdot \vec{b}$?

**Hint:** Look back at Example 10 in the notes.

**Solution:**
**Answer:** $6$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-equations, collinearity, parameters]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** For what value of $\alpha$ are $\vec{v}_1 = (\alpha - 2)\vec{a} + \vec{b}$ and $\vec{v}_2 = (2\alpha + 3)\vec{a} - 3\vec{b}$ collinear (for non-collinear $\vec{a}, \vec{b}$)?

**Hint:** Set $\vec{v}_1 = k\vec{v}_2$ and equate coefficients of $\vec{a}$ and $\vec{b}$.

**Solution:**
**Answer:** $\alpha = \frac{3}{5}$.

---

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [vector-equations, magnitude, orthogonal]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-triple-product-four-vectors-and-vector-equations.md

**Front:** If $\vec{a}, \vec{b}$ are orthogonal vectors of equal magnitude with $|3\vec{a} + 4\vec{b}| + |4\vec{a} - 3\vec{b}| = 20$, find $|(\vec{a} \times \vec{b}) \times \vec{a}|$.

**Hint:** Find $|\vec{a}|$ first, then evaluate $||\vec{a}|^2\vec{b}|$.

**Solution:**
**Answer:** 
1. Magnitude equation gives $5\lambda + 5\lambda = 20 \implies \lambda = 2$.
2. $(\vec{a} \times \vec{b}) \times \vec{a} = |\vec{a}|^2\vec{b} = 4\vec{b}$.
3. Magnitude is $4|\vec{b}| = 4(2) = 8$.
