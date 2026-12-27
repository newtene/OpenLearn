---
deckId: "jee-mathematics-functions-functional-equations-and-rule-applications-deck-01"
lessonId: "jee-mathematics-functions-functional-equations-and-rule-applications"
title: "Functional Equations and Applications - Deck 1"
subject: "Mathematics"
chapter: "Functions"
description: "Core definitions, involution replacements, cyclic replacements, and standard functional equations in JEE Mathematics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [functional-equations, definitions]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md
- **Asset:** assets/function-machine.webp

**Front:**
What is a functional equation in JEE Mathematics, and how does it differ from a standard explicit function definition?

**Hint:**
Think about where the unknown entity lies in the equation compared to $y = x^2 - 3x + 2$.

**Solution:**
**Answer:**
1. A functional equation is an equation that relates an unknown function $f(x)$ evaluated at different arguments (such as $f(1/x)$ or $f(x+y)$) rather than giving an explicit formula $y = \text{expression in } x$.
2. Solving a functional equation requires using algebraic substitutions or symmetry properties to determine the exact rule of $f(x)$ for all $x$ in its domain.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [functional-equations, involutions]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md
- **Asset:** assets/reciprocal-involution.webp

**Front:**
What is an involution transformation in the context of functional equations, and what is its defining algebraic property?

**Hint:**
Consider a function $g(x)$ which, when applied twice, returns the original argument $x$.

**Solution:**
**Answer:**
1. An involution is a function $g(x)$ that is its own inverse, meaning $g(g(x)) = x$ for all valid $x$.
2. Classic examples include $g(x) = \frac{1}{x}$ and $g(x) = \frac{a}{x}$, which allow systematic variable replacement to generate a system of linear equations in $f(x)$ and $f(g(x))$.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [functional-equations, reciprocal-substitution]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
Given the functional equation $a f(x) + b f\left(\frac{1}{x}\right) = g(x)$ for $x \neq 0$ (where $a^2 \neq b^2$), what is the standard algebraic method to solve for $f(x)$?

**Hint:**
Replace $x$ with $\frac{1}{x}$ to form a second equation, then eliminate $f\left(\frac{1}{x}\right)$.

**Solution:**
**Answer:**
1. Replace $x$ with $\frac{1}{x}$ in the original equation to get $a f\left(\frac{1}{x}\right) + b f(x) = g\left(\frac{1}{x}\right)$.
2. Treat $f(x)$ and $f\left(\frac{1}{x}\right)$ as simultaneous linear variables and eliminate one to obtain an explicit expression for $f(x) = \frac{a g(x) - b g(1/x)}{a^2 - b^2}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [functional-equations, general-involution]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
If a functional equation involves $f(x)$ and $f\left(\frac{a}{x}\right)$ in the form $A f(x) + B f\left(\frac{a}{x}\right) = \phi(x)$, what substitution should be performed to solve for $f(x)$?

**Hint:**
Substitute $x$ by $\frac{a}{x}$ and note that $f\left(\frac{a}{a/x}\right) = f(x)$.

**Solution:**
**Answer:**
1. Replace $x$ with $\frac{a}{x}$ in the given equation.
2. Since $\frac{a}{a/x} = x$, the transformed equation is $A f\left(\frac{a}{x}\right) + B f(x) = \phi\left(\frac{a}{x}\right)$.
3. Solve the resulting $2 \times 2$ linear system for $f(x)$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [functional-equations, derivation]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
Derive $f(x)$ when $2f(x) + 3f\left(\frac{1}{x}\right) = x^2$ for all $x \neq 0$.

**Hint:**
Write equation (1) for $x$, write equation (2) by replacing $x$ with $1/x$, and eliminate $f(1/x)$.

**Solution:**
**Answer:**
1. Given (1): $2f(x) + 3f\left(\frac{1}{x}\right) = x^2$.
2. Replace $x \to \frac{1}{x}$ to get (2): $2f\left(\frac{1}{x}\right) + 3f(x) = \frac{1}{x^2}$.
3. Multiply (1) by 2 and (2) by 3: $4f(x) + 6f\left(\frac{1}{x}\right) = 2x^2$ and $6f\left(\frac{1}{x}\right) + 9f(x) = \frac{3}{x^2}$.
4. Subtracting the two equations yields $-5f(x) = 2x^2 - \frac{3}{x^2}$, so $f(x) = \frac{3}{5x^2} - \frac{2x^2}{5}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [functional-equations, cyclic-replacement]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
What is the three-step cyclic variable replacement associated with the transformation $x \to \frac{1}{1-x}$, and what is its period under composition?

**Hint:**
Apply the transformation $g(x) = \frac{1}{1-x}$ three successive times to see what happens.

**Solution:**
**Answer:**
1. Let $g_1(x) = \frac{1}{1-x}$. Then $g_2(x) = g(g_1(x)) = \frac{1}{1 - \frac{1}{1-x}} = \frac{x-1}{x} = 1 - \frac{1}{x}$.
2. Applying it a third time gives $g_3(x) = g(g_2(x)) = \frac{1}{1 - \left(1 - \frac{1}{x}\right)} = x$.
3. Thus, the transformation has a cyclic period of 3: $x \to \frac{1}{1-x} \to \frac{x-1}{x} \to x$.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [functional-equations, cyclic-substitution]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
When encountering a functional equation involving $f(x)$, $f\left(\frac{1}{1-x}\right)$, and $f\left(\frac{x-1}{x}\right)$, how do you set up the system of equations?

**Hint:**
Generate three equations by successively substituting $x \to \frac{1}{1-x}$ and $x \to \frac{x-1}{x}$.

**Solution:**
**Answer:**
1. Let the original equation be $E_1(x)$: $a f(x) + b f\left(\frac{1}{1-x}\right) + c f\left(\frac{x-1}{x}\right) = h(x)$.
2. Substitute $x \to \frac{1}{1-x}$ to get $E_2(x)$, and $x \to \frac{x-1}{x}$ to get $E_3(x)$.
3. Solve the resulting $3 \times 3$ linear system for $f(x)$, $f\left(\frac{1}{1-x}\right)$, and $f\left(\frac{x-1}{x}\right)$ by elimination.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [functional-equations, cauchy-equations]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
What is Cauchy's Functional Equation for addition, and what is its continuous solution for $f: \mathbb{R} \to \mathbb{R}$?

**Hint:**
The equation states that the function transforms sums into sums: $f(x+y) = f(x) + f(y)$.

**Solution:**
**Answer:**
1. Cauchy's equation is $f(x+y) = f(x) + f(y)$ for all $x, y \in \mathbb{R}$.
2. Assuming continuity (or boundedness on an interval), the general continuous solution is $f(x) = cx$, where $c = f(1)$ is an arbitrary constant.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [functional-equations, cauchy-variants]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
What are the standard continuous solutions for the remaining three classic Cauchy functional equations:
1. $f(x+y) = f(x)f(y)$
2. $f(xy) = f(x) + f(y)$
3. $f(xy) = f(x)f(y)$?

**Hint:**
Think of exponential, logarithmic, and power functions respectively.

**Solution:**
**Answer:**
1. $f(x+y) = f(x)f(y) \implies f(x) = a^x$ (for $a > 0$).
2. $f(xy) = f(x) + f(y) \implies f(x) = c \ln x$ (for $x > 0$).
3. $f(xy) = f(x)f(y) \implies f(x) = x^n$ (for appropriate domain and $n \in \mathbb{R}$).

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [functional-equations, substitution-tests]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
When given a functional equation valid for all $x, y \in \mathbb{R}$ such as $f(x+y) = f(x)f(y)$, what are the standard strategic test substitutions for $x$ and $y$?

**Hint:**
Try setting $x = 0, y = 0$, or $y = -x$, or one variable to $1$.

**Solution:**
**Answer:**
1. Set $x = 0, y = 0$ to find boundary values like $f(0)$ (e.g., $f(0) = [f(0)]^2 \implies f(0) = 0$ or $1$).
2. Set $y = -x$ to relate $f(x)$ and $f(-x)$, revealing symmetry (even/odd properties).
3. Set $x = 1$ or $y = 1$ to evaluate constants in terms of $f(1)$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [functional-equations, additive-vs-multiplicative]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
Compare the functional equations $f(x+y) = f(x) + f(y)$ and $f(x+y) = f(x)f(y)$ in terms of how they transform arithmetic operations into algebraic operations.

**Hint:**
Look at how addition in the domain maps to operations in the range (addition vs multiplication).

**Solution:**
**Answer:**
1. $f(x+y) = f(x) + f(y)$ converts domain addition into range addition (homomorphism of $(\mathbb{R}, +)$), yielding linear functions $f(x) = cx$.
2. $f(x+y) = f(x)f(y)$ converts domain addition into range multiplication (mapping an additive group to a multiplicative group), yielding exponential functions $f(x) = a^x$.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [functional-equations, domain-traps]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
What is a common trap when substituting $x \to \frac{1}{x}$ or $x \to \frac{1}{1-x}$ in functional equations, and how do you avoid it?

**Hint:**
Check the domain restrictions of the original expression versus the substituted expression.

**Solution:**
**Answer:**
1. **Trap:** Forgetting that if a relation holds for $x \in \mathbb{R} - \{0, 1\}$, replacing $x$ with $\frac{1}{1-x}$ requires that $\frac{1}{1-x} \neq 0$ and $\frac{1}{1-x} \neq 1$, which imposes additional domain constraints.
2. **Fix:** Always intersect the domain restrictions of all intermediate substitutions to ensure the resulting system of equations is valid across the entire specified domain.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [functional-equations, functional-derivation]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
If $f(x) + 2f\left(\frac{1}{x}\right) = 3x$ for $x \neq 0$, derive the explicit formula for $f(x)$.

**Hint:**
Write the equation for $x$ and $1/x$, then solve the $2 \times 2$ system.

**Solution:**
**Answer:**
1. Equation (1): $f(x) + 2f\left(\frac{1}{x}\right) = 3x$.
2. Replace $x \to \frac{1}{x}$ in Equation (2): $f\left(\frac{1}{x}\right) + 2f(x) = \frac{3}{x}$.
3. From (2), $f\left(\frac{1}{x}\right) = \frac{3}{x} - 2f(x)$. Substitute into (1): $f(x) + 2\left(\frac{3}{x} - 2f(x)\right) = 3x$.
4. $-3f(x) + \frac{6}{x} = 3x \implies 3f(x) = \frac{6}{x} - 3x \implies f(x) = \frac{2}{x} - x$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [functional-equations, polynomial-equations]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
How do you determine an unknown polynomial function $f(x)$ satisfying a functional equation such as $f(x)f(y) = f(x) + f(y) + f(xy) - 2$?

**Hint:**
Assume a general polynomial form $f(x) = ax^n + b$ or test low-degree polynomials like $f(x) = x^n + 1$.

**Solution:**
**Answer:**
1. Substitute trial polynomial forms (e.g., $f(x) = x^n + c$ or $f(x) = 1 + x^k$) into the equation.
2. Equate coefficients of identical powers of $x$ and $y$ on both sides to find possible values of parameters.
3. Verify the resulting function satisfies the equation identically across its domain.

---

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [functional-equations, visual-symmetry]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md
- **Asset:** assets/reciprocal-involution.webp

**Front:**
Referring to the reciprocal involution mapping $x \to \frac{1}{x}$, what geometric symmetry does this transformation exhibit on the Cartesian plane?

**Hint:**
Look at how points $(x, 1/x)$ reflect across the line $y = x$.

**Solution:**
**Answer:**
1. The transformation $x \to \frac{1}{x}$ is symmetric with respect to the line $y = x$.
2. Points $(x, \frac{1}{x})$ lie on the rectangular hyperbola $xy = 1$, which is invariant under the interchange of $x$ and $y$.

---

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [functional-equations, advanced-relations]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
If $f(x)$ satisfies $f(x+y) = f(x) + f(y) + xy$ for all $x, y \in \mathbb{R}$, what form does $f(x)$ take?

**Hint:**
Use partial differentiation with respect to $y$ (treating $x$ as constant) or test a quadratic polynomial $f(x) = ax^2 + bx + c$.

**Solution:**
**Answer:**
1. Test a quadratic form $f(x) = ax^2 + bx + c$.
2. Substituting $f(x+y) = a(x+y)^2 + b(x+y) + c = ax^2 + ay^2 + 2axy + bx + by + c$.
3. Comparing with $f(x) + f(y) + xy = ax^2 + bx + c + ay^2 + by + c + xy$, we find $2axy = xy + \text{linear terms}$, leading to $a = \frac{1}{2}$, $b = c = 0$, giving $f(x) = \frac{x^2}{2}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [functional-equations, continuity-trap]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
Why is the assumption of continuity (or boundedness on an interval) crucial when solving Cauchy's functional equation $f(x+y) = f(x) + f(y)$?

**Hint:**
Consider whether discontinuous solutions (Hamaker bases using the axiom of choice) exist without continuity constraints.

**Solution:**
**Answer:**
1. **Trap:** Assuming $f(x) = cx$ is the *only* solution to $f(x+y) = f(x) + f(y)$ without any regularity condition.
2. **Fact:** Without continuity, monotonicity, or boundedness, highly non-linear discontinuous solutions (pathological Hamel functions over $\mathbb{Q}$) exist. In JEE, continuity is always either explicitly given or implied.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [functional-equations, comparison]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
Compare the two-step reciprocal substitution ($x \to \frac{1}{x}$) and the three-step cyclic substitution ($x \to \frac{1}{1-x}$) regarding the linear system size they generate.

**Hint:**
Count how many distinct functional evaluations are produced by each transformation before cycling back.

**Solution:**
**Answer:**
1. Reciprocal substitution ($x \to \frac{1}{x}$) generates 2 distinct terms ($f(x)$ and $f(1/x)$), requiring a $2 \times 2$ linear system.
2. Cyclic substitution ($x \to \frac{1}{1-x}$) generates 3 distinct terms ($f(x)$, $f(\frac{1}{1-x})$, and $f(\frac{x-1}{x})$), requiring a $3 \times 3$ linear system.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [functional-equations, evaluation-shortcuts]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.md

**Front:**
If you need to find the numerical value of $f(2)$ given a functional equation like $2f(x) + 3f\left(\frac{1}{x}\right) = x^2 - 1$, is it necessary to solve for the full general formula of $f(x)$?

**Hint:**
Substitute $x = 2$ and $x = \frac{1}{2}$ directly into the equations.

**Solution:**
**Answer:**
1. No, you do not always need the general formula for $f(x)$.
2. Substitute $x = 2$ to get $2f(2) + 3f\left(\frac{1}{2}\right) = 3$.
3. Substitute $x = \frac{1}{2}$ to get $2f\left(\frac{1}{2}\right) + 3f(2) = -\frac{3}{4}$.
4. Solve this simple $2 \times 2$ numerical linear system for $f(2)$ directly.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [functional-equations, practice]
- **Source:** public/openlearn/content/jee/mathematics/functions/functional-equations-and-rule-applications.quiz.json

**Front:**
If $2f(x) - 3f\left(\frac{1}{x}\right) = x^2$ for all $x \neq 0$, what is the value of $f(2)$?

**Hint:**
Write down the equations for $x = 2$ and $x = 1/2$, then solve for $f(2)$ by elimination.

**Solution:**
**Answer:**
1. For $x = 2$: $2f(2) - 3f\left(\frac{1}{2}\right) = 4$.
2. For $x = \frac{1}{2}$: $2f\left(\frac{1}{2}\right) - 3f(2) = \frac{1}{4} \implies -3f(2) + 2f\left(\frac{1}{2}\right) = \frac{1}{4}$.
3. Multiply first equation by 2 and second by 3: $4f(2) - 6f\left(\frac{1}{2}\right) = 8$ and $-9f(2) + 6f\left(\frac{1}{2}\right) = \frac{3}{4}$.
4. Adding both equations gives $-5f(2) = 8 + \frac{3}{4} = \frac{35}{4} \implies f(2) = -\frac{7}{4}$.
