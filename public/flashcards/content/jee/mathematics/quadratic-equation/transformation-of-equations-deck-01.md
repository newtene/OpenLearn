---
deckId: "jee-mathematics-quadratic-equation-transformation-of-equations-deck-01"
lessonId: "jee-mathematics-quadratic-equation-transformation-of-equations"
title: "Transformation of Quadratic and Cubic Equations - Deck 1"
subject: "Mathematics"
chapter: "Quadratic Equation"
description: "Core concepts, linear shifts, reciprocal transformations, squaring roots, rational transformations, and cubic equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transformation-of-equations, definitions, core-concepts]
- **Source:** lesson-intro

**Front:** What is the primary purpose of the algebraic transformation of equations in the theory of equations?

**Hint:** Think about what you would have to do if you tried to compute symmetric sums and products for complex rational roots of high-degree polynomials by hand.

**Solution:**
**Answer:** It provides a direct algebraic shortcut to form a new polynomial equation whose roots are related to the roots of a given equation by a specific function $f(\alpha)$, avoiding tedious manual computation of symmetric sums and products.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transformation-of-equations, general-method, algorithm]
- **Source:** section-1

**Front:** State the four standard steps of the general transformation method for finding an equation with roots $f(\alpha)$ and $f(\beta)$.

**Hint:** Think about setting a new variable, inverting, substituting, and cleaning up.

**Solution:**
**Answer:** (1) Set the new root variable $y = f(\alpha)$; (2) Invert the relation to express the old root $\alpha = g(y)$; (3) Substitute $\alpha = g(y)$ into the original equation $a\alpha^2 + b\alpha + c = 0$; (4) Simplify into polynomial form and replace $y$ with $x$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [transformation-of-equations, linear-shift, proofs]
- **Source:** example-1

**Front:** Derive the quadratic equation whose roots are shifted by $+k$ (i.e., $\alpha + k$ and $\beta + k$) given that $\alpha, \beta$ are roots of $ax^2 + bx + c = 0$.

**Hint:** Let $y = \alpha + k$, express $\alpha = y - k$, and substitute into the original quadratic.

**Solution:**
**Answer:** Setting $y = \alpha + k \implies \alpha = y - k$. Substituting into $a\alpha^2 + b\alpha + c = 0$ gives $a(y-k)^2 + b(y-k) + c = 0$, which expands to $ay^2 - (2ak - b)y + (ak^2 - bk + c) = 0$. Replacing $y$ with $x$ gives $ax^2 - (2ak - b)x + (ak^2 - bk + c) = 0$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transformation-of-equations, linear-shift, shortcut]
- **Source:** example-1

**Front:** What is the quick substitution shortcut to find the equation whose roots are each decreased by $k$ (i.e., $\alpha - k$ and $\beta - k$)?

**Hint:** If shifting roots by $+k$ replaces $x$ with $x - k$, what does shifting by $-k$ do?

**Solution:**
**Answer:** Replace every occurrence of $x$ in the original equation $P(x) = 0$ with $(x + k)$. Thus, the new equation is $P(x + k) = 0$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [transformation-of-equations, linear-shift, problem-solving]
- **Source:** example-1

**Front:** If $\alpha$ and $\beta$ are the roots of $x^2 - 4x + 5 = 0$, find the equation whose roots are $\alpha + 2$ and $\beta + 2$.

**Hint:** Use the shift substitution $x \to x - 2$ in the given polynomial.

**Solution:**
**Answer:** Substitute $x = y - 2$ into $x^2 - 4x + 5 = 0$: $(y-2)^2 - 4(y-2) + 5 = 0 \implies y^2 - 4y + 4 - 4y + 8 + 5 = 0 \implies y^2 - 8y + 17 = 0$. Replacing $y$ with $x$ gives $x^2 - 8x + 17 = 0$.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transformation-of-equations, reciprocal-roots, domain-check]
- **Source:** example-2

**Front:** When transforming roots to $-\frac{k}{\alpha}$ and $-\frac{k}{\beta}$, what domain restriction must be placed on the original quadratic equation $ax^2 + bx + c = 0$?

**Hint:** Look at the constant term and the product of roots $\alpha\beta = \frac{c}{a}$.

**Solution:**
**Answer:** The constant term $c$ must be non-zero ($c \neq 0$), because none of the original roots can be zero ($\alpha \neq 0, \beta \neq 0$).

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [transformation-of-equations, reciprocal-roots, formula]
- **Source:** example-2

**Front:** If $\alpha, \beta$ are roots of $ax^2 + bx + c = 0$, what is the resulting equation whose roots are $-\frac{2}{\alpha}$ and $-\frac{2}{\beta}$?

**Hint:** Set $y = -\frac{2}{\alpha} \implies \alpha = -\frac{2}{y}$ and substitute into $a\alpha^2 + b\alpha + c = 0$.

**Solution:**
**Answer:** Substituting $\alpha = -\frac{2}{y}$ gives $a\left(\frac{4}{y^2}\right) + b\left(-\frac{2}{y}\right) + c = 0$. Multiplying by $y^2$ yields the quadratic equation $cx^2 - 2bx + 4a = 0$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [transformation-of-equations, reciprocal-roots, problem-solving]
- **Source:** example-2 (quiz toe-1)

**Front:** If $\alpha$ and $\beta$ are the roots of $2x^2 - 5x + 3 = 0$, find the equation whose roots are $-\frac{2}{\alpha}$ and $-\frac{2}{\beta}$.

**Hint:** Apply the general reciprocal-scaled transformation formula $cx^2 - 2bx + 4a = 0$ where $a = 2, b = -5, c = 3$.

**Solution:**
**Answer:** Here $a = 2, b = -5, c = 3$. Using $cx^2 - 2bx + 4a = 0$ gives $3x^2 - 2(-5)x + 4(2) = 0 \implies 3x^2 + 10x + 8 = 0$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [transformation-of-equations, reciprocal, standard-reciprocal]
- **Source:** section-1

**Front:** Compare the equation obtained by transforming roots to $\frac{1}{\alpha}, \frac{1}{\beta}$ versus transforming roots to $-\frac{1}{\alpha}, -\frac{1}{\beta}$.

**Hint:** For $\frac{1}{\alpha}$, substitute $x = \frac{1}{y}$. For $-\frac{1}{\alpha}$, substitute $x = -\frac{1}{y}$.

**Solution:**
**Answer:** For $\frac{1}{\alpha}, \frac{1}{\beta}$, replacing $x$ with $\frac{1}{x}$ in $ax^2 + bx + c = 0$ reverses the coefficients to $cx^2 + bx + a = 0$. For $-\frac{1}{\alpha}, -\frac{1}{\beta}$, replacing $x$ with $-\frac{1}{x}$ yields $cx^2 - bx + a = 0$.

---

## Card 10
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [transformation-of-equations, rational-transformation, domain]
- **Source:** example-3

**Front:** In transforming roots to $\frac{\alpha}{\alpha + 1}$ and $\frac{\beta}{\beta + 1}$, what condition must $a - b + c$ satisfy? Explain why.

**Hint:** Consider what happens if $\alpha = -1$ is plugged into $ax^2 + bx + c = 0$.

**Solution:**
**Answer:** We must have $a - b + c \neq 0$. This ensures that $\alpha \neq -1$, because if $\alpha = -1$ were a root, the denominator $\alpha + 1$ would be zero, making the transformed root undefined.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [transformation-of-equations, rational-transformation, proofs]
- **Source:** example-3

**Front:** Derive the equation whose roots are $\frac{\alpha}{\alpha + 1}$ and $\frac{\beta}{\beta + 1}$ given $ax^2 + bx + c = 0$.

**Hint:** Set $y = \frac{\alpha}{\alpha + 1}$, solve for $\alpha = \frac{y}{1 - y}$, and substitute into $a\alpha^2 + b\alpha + c = 0$.

**Solution:**
**Answer:** Setting $y = \frac{\alpha}{\alpha + 1} \implies \alpha = \frac{y}{1-y}$. Substituting into $a\alpha^2 + b\alpha + c = 0$ gives $a\left(\frac{y}{1-y}\right)^2 + b\left(\frac{y}{1-y}\right) + c = 0$. Multiplying by $(1-y)^2$ gives $ay^2 + by(1-y) + c(1-y)^2 = 0$, which simplifies to $(a+c-b)x^2 + (b-2c)x + c = 0$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [transformation-of-equations, rational-transformation, problem-solving]
- **Source:** example-3 (quiz toe-4)

**Front:** If $\alpha, \beta$ are the roots of $2x^2 + 3x - 1 = 0$, find the quadratic equation whose roots are $\frac{\alpha}{\alpha + 1}$ and $\frac{\beta}{\beta + 1}$.

**Hint:** Use the general formula $(a+c-b)x^2 + (b-2c)x + c = 0$ with $a = 2, b = 3, c = -1$.

**Solution:**
**Answer:** Here $a = 2, b = 3, c = -1$. The coefficient of $x^2$ is $2 + (-1) - 3 = -2$; the linear coefficient is $3 - 2(-1) = 5$; the constant term is $-1$. Thus $-2x^2 + 5x - 1 = 0 \implies 2x^2 - 5x + 1 = 0$.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [transformation-of-equations, non-linear, radicals]
- **Source:** section-2

**Front:** Why does the direct substitution method for non-linear transformations like $y = \alpha^2$ or $y = \sqrt{\alpha}$ produce a radical equation that requires squaring both sides?

**Hint:** Think about inverting $y = \alpha^2$ to get $\alpha = \pm\sqrt{y}$.

**Solution:**
**Answer:** Inverting a power or non-linear relation introduces square roots or fractional exponents (e.g., $\alpha = \sqrt{y}$). Substituting this into the polynomial leaves a radical term (like $b\sqrt{y}$), which must be isolated and squared to eliminate the root.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [transformation-of-equations, squaring-roots, proofs]
- **Source:** example-4

**Front:** Derive the equation whose roots are $\alpha^2$ and $\beta^2$ given that $\alpha, \beta$ are the roots of $ax^2 + bx + c = 0$.

**Hint:** Set $y = \alpha^2 \implies \alpha = \sqrt{y}$, substitute into $ay + b\sqrt{y} + c = 0$, isolate the radical, and square.

**Solution:**
**Answer:** Substituting $\alpha = \sqrt{y}$ into $a\alpha^2 + b\alpha + c = 0$ gives $ay + b\sqrt{y} + c = 0 \implies b\sqrt{y} = -(ay + c)$. Squaring both sides: $b^2 y = (ay + c)^2 \implies a^2y^2 + (2ac - b^2)y + c^2 = 0$. Replacing $y$ with $x$ gives $a^2x^2 + (2ac - b^2)x + c^2 = 0$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [transformation-of-equations, squaring-roots, problem-solving]
- **Source:** example-4 (quiz toe-3)

**Front:** If $\alpha$ and $\beta$ are the roots of $x^2 - 3x + 4 = 0$, find the equation whose roots are $\alpha^2$ and $\beta^2$.

**Hint:** Use the squared roots formula $a^2x^2 + (2ac - b^2)x + c^2 = 0$ with $a = 1, b = -3, c = 4$.

**Solution:**
**Answer:** Here $a = 1, b = -3, c = 4$. Leading coefficient $a^2 = 1$; middle coefficient $2(1)(4) - (-3)^2 = 8 - 9 = -1$; constant term $c^2 = 16$. Thus the equation is $x^2 - x + 16 = 0$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [transformation-of-equations, polynomial-reduction, traps]
- **Source:** example-5

**Front:** A student tries to find the equation with roots $\alpha^2 - 3\alpha + 7$ by setting $y = \alpha^2 - 3\alpha + 7$ and inverting a quadratic. Why is this unnecessarily complicated if $\alpha$ is a root of $x^2 - 3x + 5 = 0$?

**Hint:** Check what $\alpha^2 - 3\alpha + 5$ equals because $\alpha$ satisfies the original equation.

**Solution:**
**Answer:** Since $\alpha$ satisfies $x^2 - 3x + 5 = 0$, we have $\alpha^2 - 3\alpha = -5$ directly. Thus $\alpha^2 - 3\alpha + 7 = -5 + 7 = 2$ for both roots, making the new roots constant ($2$ and $2$), yielding $x^2 - 4x + 4 = 0$ instantly without heavy algebraic inversion.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [transformation-of-equations, cubic-equations, reciprocal-products]
- **Source:** example-6 (quiz toe-5)

**Front:** If $\alpha, \beta, \gamma$ are the roots of $2x^3 - 3x^2 + 4x + 5 = 0$, what substitution links $\frac{1}{\alpha\beta}$ to the third root $\gamma$?

**Hint:** Use the cubic product relation $\alpha\beta\gamma = -\frac{d}{a}$ and multiply numerator and denominator of $\frac{1}{\alpha\beta}$ by $\gamma$.

**Solution:**
**Answer:** $y = \frac{1}{\alpha\beta} = \frac{\gamma}{\alpha\beta\gamma} = \frac{\gamma}{-5/2} = -\frac{2\gamma}{5}$, which gives $\gamma = -\frac{5y}{2}$. Substituting this into the original cubic yields $25x^3 + 15x^2 + 8x - 4 = 0$.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [transformation-of-equations, depressed-cubic, proofs]
- **Source:** example-7

**Front:** If $\alpha, \beta, \gamma$ are the roots of the depressed cubic $x^3 + qx + r = 0$, derive the equation whose roots are $\alpha + \beta, \beta + \gamma, \gamma + \alpha$.

**Hint:** Use Vieta's sum $\alpha + \beta + \gamma = 0$ to express $\alpha + \beta = -\gamma$.

**Solution:**
**Answer:** Since $\alpha + \beta + \gamma = 0$, we have $\alpha + \beta = -\gamma$. Setting $y = -\gamma \implies \gamma = -y$. Substituting into $\gamma^3 + q\gamma + r = 0$ gives $(-y)^3 + q(-y) + r = 0 \implies y^3 + qy - r = 0$. Replacing $y$ with $x$ gives $x^3 + qx - r = 0$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [transformation-of-equations, geometry, graphs]
- **Source:** lesson-intro

**Front:** Describe how translating or transforming the roots of a quadratic equation $ax^2 + bx + c = 0$ geometrically affects the parabola plotted on the $xy$-plane.

**Hint:** Consider where the parabola intersects the $x$-axis before and after transformation.

**Solution:**
**Answer:** The roots represent the $x$-intercepts (zeros) of the parabola $y = ax^2 + bx + c$. Transforming the roots by a function $f(x)$ shifts, scales, or reflects the points where the parabola crosses the $x$-axis along the horizontal axis, while preserving the vertical scaling factor $a$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [transformation-of-equations, practice, assessment]
- **Source:** quiz toe-6

**Front:** If $\alpha, \beta, \gamma$ are the roots of $x^3 + 5x - 2 = 0$, what is the equation whose roots are $\alpha + \beta, \beta + \gamma, \gamma + \alpha$?

**Hint:** Use the fact that the sum of all three roots is $0$, so $\alpha + \beta = -\gamma$, and substitute $x = -y$ into the cubic.

**Solution:**
**Answer:** Since $\alpha + \beta + \gamma = 0$, we get $\alpha + \beta = -\gamma$. Substituting $\gamma = -x$ into $x^3 + 5x - 2 = 0$ gives $(-x)^3 + 5(-x) - 2 = 0 \implies -x^3 - 5x - 2 = 0 \implies x^3 + 5x + 2 = 0$.
