## Introduction

Suppose you know the sine and cosine of $30^\circ$, and you need the exact value of $\sin 15^\circ$, $\cos 67.5^\circ$, or $\sin 18^\circ$ without a calculator. Or suppose you face a JEE expression like $(4\cos^2 9^\circ - 3)(4\cos^2 27^\circ - 3)$ or $\tan 6^\circ \tan 42^\circ \tan 66^\circ \tan 78^\circ$, where none of the angles appear in the standard $0^\circ$–$90^\circ$ table.

Multiple and submultiple angle identities act like a **zoom lens** for trigonometry:
- **Multiple angle formulas** ($2A$ and $3A$) zoom *out*, turning expressions in $A$ into expressions in $2A$ or $3A$, or breaking higher powers like $\sin^3 A$ and $\cos^2 A$ down into linear terms.
- **Submultiple angle formulas** ($\theta/2$) zoom *in*, letting us find trigonometric values of half-angles such as $22.5^\circ$ from $45^\circ$, or $67.5^\circ$ from $135^\circ$.

**Prerequisites:** Before starting, you should be comfortable with:
1. Basic trigonometric identities ($\sin^2\theta + \cos^2\theta = 1$, $\sec^2\theta - \tan^2\theta = 1$) and quadrant sign rules.
2. Allied angle reductions (e.g., $\cos(90^\circ - \theta) = \sin\theta$, $\sin(180^\circ - \theta) = \sin\theta$).
3. Compound angle formulas ($\sin(A \pm B)$, $\cos(A \pm B)$, $\tan(A \pm B)$) and product-to-sum / sum-to-product transformations.

---

## Multiple Angle Formulae for $2A$

### Intuition and Derivations

The double-angle formulas are simply the compound-angle addition formulas with $B = A$. Because $\cos 2A$ can be combined with $\sin^2 A + \cos^2 A = 1$, it appears in **four** equivalent forms each useful in different algebraic situations.

1. **Sine of $2A$:**
   Setting $B = A$ in $\sin(A + B) = \sin A\cos B + \cos A\sin B$ gives:

   

$$
\sin 2A = 2\sin A\cos A
$$

   Dividing by $1 = \cos^2 A + \sin^2 A$ and then dividing numerator and denominator by $\cos^2 A$ (when $\cos A \neq 0$) yields the **tangent-substitution form**:

   

$$
\sin 2A = \frac{2\sin A\cos A}{\cos^2 A + \sin^2 A} = \frac{2\tan A}{1 + \tan^2 A}
$$

2. **Cosine of $2A$ (Four Forms):**
   Setting $B = A$ in $\cos(A + B) = \cos A\cos B - \sin A\sin B$ gives the first form:

   

$$
\cos 2A = \cos^2 A - \sin^2 A
$$

   Replacing $\sin^2 A = 1 - \cos^2 A$ gives the second form, and replacing $\cos^2 A = 1 - \sin^2 A$ gives the third form:

   

$$
\cos 2A = 2\cos^2 A - 1 = 1 - 2\sin^2 A
$$

   Dividing $\cos^2 A - \sin^2 A$ by $\cos^2 A + \sin^2 A$ and then dividing top and bottom by $\cos^2 A$ ($\cos A \neq 0$) yields the **tangent-substitution form**:

   

$$
\cos 2A = \frac{1 - \tan^2 A}{1 + \tan^2 A}
$$

3. **Power-Reduction Identities ($1 \pm \cos 2A$):**
   Rearranging the two middle forms of $\cos 2A$ gives two of the most frequently used identities in JEE algebra and calculus:

   

$$
1 + \cos 2A = 2\cos^2 A, \qquad 1 - \cos 2A = 2\sin^2 A
$$

4. **Tangent of $2A$:**
   Setting $B = A$ in $\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A\tan B}$ gives:

   

$$
\tan 2A = \frac{2\tan A}{1 - \tan^2 A}
$$

   **Domain check:** This requires $\tan A$ to be defined ($A \neq (2n+1)\frac{\pi}{2}$) and $1 - \tan^2 A \neq 0$ ($2A \neq (2n+1)\frac{\pi}{2}$, i.e., $A \neq (2n+1)\frac{\pi}{4}$). For the tangent-substitution forms of $\sin 2A$ and $\cos 2A$, we require $A \neq (2n+1)\frac{\pi}{2}$.

### Example 1 (Easy): Simplifying Products with $1 - \cos 2\theta$

Prove that:

$$
\frac{1 - \cos 8A}{1 - \cos 4A} \times \frac{\cos 4A}{\cos 8A} = \frac{\tan 8A}{\tan 2A}
$$

*(assuming all denominators are non-zero)*

**Idea / Strategy:** Whenever you see $1 - \cos(2\theta)$, immediately convert it to $2\sin^2\theta$. Then pair $\sin\theta \cos\theta$ to rebuild $\sin 2\theta$ using $\sin 2\theta = 2\sin\theta\cos\theta$.

**Step-by-step solution:**
1. Apply $1 - \cos 2\theta = 2\sin^2\theta$ to both $1 - \cos 8A$ (with $\theta = 4A$) and $1 - \cos 4A$ (with $\theta = 2A$):

   

$$
\text{LHS} = \frac{2\sin^2 4A}{2\sin^2 2A} \times \frac{\cos 4A}{\cos 8A} = \frac{\sin^2 4A \cos 4A}{\sin^2 2A \cos 8A}
$$

2. Split $\sin^2 4A = \sin 4A \times \sin 4A$ and group $2\sin 4A \cos 4A = \sin 8A$:

   

$$
\text{LHS} = \frac{(2\sin 4A \cos 4A)\sin 4A}{2\sin^2 2A \cos 8A} = \frac{\sin 8A}{\cos 8A} \times \frac{\sin 4A}{2\sin^2 2A}
$$

3. Expand $\sin 4A = 2\sin 2A \cos 2A$ in the second fraction:

   

$$
\text{LHS} = \tan 8A \times \frac{2\sin 2A \cos 2A}{2\sin^2 2A} = \tan 8A \times \frac{\cos 2A}{\sin 2A} = \frac{\tan 8A}{\tan 2A} = \text{RHS}
$$

### Example 2 (Medium): Turning a Rational Parameter into a Double Angle

If $x = \frac{4\lambda}{1 + \lambda^2}$ and $y = \frac{2 - 2\lambda^2}{1 + \lambda^2}$, where $\lambda$ is a real parameter, find the range of $E = x^2 - xy + y^2$.

**Idea / Strategy:** Expressions of the form $\frac{2\lambda}{1+\lambda^2}$ and $\frac{1-\lambda^2}{1+\lambda^2}$ match the tangent-substitution forms of $\sin 2\theta$ and $\cos 2\theta$. Substituting $\lambda = \tan\theta$ collapses the rational functions into simple trigonometric ratios.

**Step-by-step solution:**
1. Let $\lambda = \tan\theta$, where $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.
2. Substitute into $x$ and $y$:

   

$$
x = 2\left(\frac{2\tan\theta}{1 + \tan^2\theta}\right) = 2\sin 2\theta
$$

   

$$
y = 2\left(\frac{1 - \tan^2\theta}{1 + \tan^2\theta}\right) = 2\cos 2\theta
$$

3. Compute $E = x^2 - xy + y^2$:

   

$$
E = (2\sin 2\theta)^2 - (2\sin 2\theta)(2\cos 2\theta) + (2\cos 2\theta)^2
$$

   

$$
E = 4(\sin^2 2\theta + \cos^2 2\theta) - 2(2\sin 2\theta\cos 2\theta) = 4 - 2\sin 4\theta
$$

4. Since $\theta$ ranges over $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, $4\theta$ covers $(-2\pi, 2\pi)$, so $\sin 4\theta \in [-1, 1]$. Therefore:

   

$$
4 - 2(1) \le E \le 4 - 2(-1) \implies E \in [1, 2]
$$

---

## Multiple Angle Formulae for $3A$

### Intuition and Derivations

Triple-angle formulas express $\sin 3A$, $\cos 3A$, and $\tan 3A$ purely in terms of $\sin A$, $\cos A$, and $\tan A$. They are especially powerful in JEE problems because they let you replace cubic terms ($\sin^3 A$, $\cos^3 A$) with first-degree terms, or recognize expressions like $4\cos^3 A - 3\cos A$ in disguise.

1. **Sine of $3A$:**

   

$$
\sin 3A = 3\sin A - 4\sin^3 A
$$

   **Proof:** Write $3A = A + 2A$ and expand using $\sin(A+B)$:

   

$$
\sin 3A = \sin(A + 2A) = \sin A\cos 2A + \cos A\sin 2A
$$

   Substitute $\cos 2A = 1 - 2\sin^2 A$ and $\sin 2A = 2\sin A\cos A$:

   

$$
\sin 3A = \sin A(1 - 2\sin^2 A) + \cos A(2\sin A\cos A)
$$

   

$$
= \sin A - 2\sin^3 A + 2\sin A(1 - \sin^2 A) = 3\sin A - 4\sin^3 A
$$

2. **Cosine of $3A$:**

   

$$
\cos 3A = 4\cos^3 A - 3\cos A
$$

   *(Derived identically from $\cos(A + 2A) = \cos A(2\cos^2 A - 1) - \sin A(2\sin A\cos A)$.)*

3. **Tangent of $3A$:**

   

$$
\tan 3A = \frac{3\tan A - \tan^3 A}{1 - 3\tan^2 A}
$$

   **Domain check:** Valid whenever $\tan A$ and $\tan 3A$ are defined, i.e., $A \neq (2n+1)\frac{\pi}{2}$ and $3A \neq (2n+1)\frac{\pi}{2}$ (so $1 - 3\tan^2 A \neq 0$).

### Example 3 (Easy): Numerical Check and Direct Substitution

Verify $\sin 90^\circ = 3\sin 30^\circ - 4\sin^3 30^\circ$, and evaluate $-6\sin 40^\circ + 8\sin^3 40^\circ$.

**Idea / Strategy:** Factor out a constant so the remaining bracket matches $3\sin A - 4\sin^3 A = \sin 3A$.

**Step-by-step solution:**
1. For $A = 30^\circ$:

   

$$
3\sin 30^\circ - 4\sin^3 30^\circ = 3\left(\frac{1}{2}\right) - 4\left(\frac{1}{2}\right)^3 = \frac{3}{2} - \frac{4}{8} = \frac{3}{2} - \frac{1}{2} = 1 = \sin 90^\circ
$$

2. For $-6\sin 40^\circ + 8\sin^3 40^\circ$, factor out $-2$:

   

$$
-6\sin 40^\circ + 8\sin^3 40^\circ = -2(3\sin 40^\circ - 4\sin^3 40^\circ)
$$

3. Apply $\sin 3A = 3\sin A - 4\sin^3 A$ with $A = 40^\circ$:

   

$$
= -2\sin(3 \times 40^\circ) = -2\sin 120^\circ = -2\left(\frac{\sqrt{3}}{2}\right) = -\sqrt{3}
$$

### Example 4 (Medium): Simplifying a Triple-Angle Ratio

Find the simplified value of $\frac{3\cos\theta + \cos 3\theta}{3\sin\theta - \sin 3\theta}$ (where $\sin\theta \neq 0$).

**Idea / Strategy:** Substitute the triple-angle expansions for $\cos 3\theta$ and $\sin 3\theta$ so the linear terms cancel cleanly.

**Step-by-step solution:**
1. Substitute $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$ into the numerator and $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ into the denominator:

   

$$
\frac{3\cos\theta + (4\cos^3\theta - 3\cos\theta)}{3\sin\theta - (3\sin\theta - 4\sin^3\theta)}
$$

2. Cancel the $3\cos\theta$ terms in the numerator and the $3\sin\theta$ terms in the denominator:

   

$$
= \frac{4\cos^3\theta}{4\sin^3\theta} = \cot^3\theta
$$

### Example 5 (Medium): Product-to-Difference Identity for $\tan 3A$

Prove that:

$$
\tan 3A \tan 2A \tan A = \tan 3A - \tan 2A - \tan A
$$

**Idea / Strategy:** Write $3A = A + 2A$ and apply $\tan(A + 2A)$, then cross-multiply.

**Step-by-step solution:**
1. Start with $\tan 3A = \tan(A + 2A)$:

   

$$
\tan 3A = \frac{\tan A + \tan 2A}{1 - \tan A\tan 2A}
$$

2. Cross-multiply (assuming $1 - \tan A\tan 2A \neq 0$):

   

$$
\tan 3A(1 - \tan A\tan 2A) = \tan A + \tan 2A
$$

   

$$
\tan 3A - \tan 3A\tan 2A\tan A = \tan A + \tan 2A
$$

3. Rearrange to isolate the product:

   

$$
\tan 3A\tan 2A\tan A = \tan 3A - \tan 2A - \tan A
$$

### Example 6 (JEE Level): Chained Triple-Angle Cosine Identity

Prove that:

$$
(4\cos^2 9^\circ - 3)(4\cos^2 27^\circ - 3) = \tan 9^\circ
$$

**Idea / Strategy:** Notice that $4\cos^2 A - 3$ is almost $\cos 3A = 4\cos^3 A - 3\cos A$: it is simply $\frac{\cos 3A}{\cos A}$! Multiplying and dividing by $\cos 9^\circ \cos 27^\circ$ creates a telescoping product.

**Step-by-step solution:**
1. Multiply numerator and denominator of the LHS by $\cos 9^\circ \cos 27^\circ$ (both non-zero):

   

$$
\text{LHS} = \frac{(4\cos^3 9^\circ - 3\cos 9^\circ)(4\cos^3 27^\circ - 3\cos 27^\circ)}{\cos 9^\circ \cos 27^\circ}
$$

2. Apply $4\cos^3 A - 3\cos A = \cos 3A$ to each factor in the numerator:

   

$$
\text{LHS} = \frac{\cos 27^\circ}{\cos 9^\circ} \times \frac{\cos 81^\circ}{\cos 27^\circ}
$$

3. Cancel $\cos 27^\circ$ and use $\cos 81^\circ = \cos(90^\circ - 9^\circ) = \sin 9^\circ$:

   

$$
\text{LHS} = \frac{\cos 81^\circ}{\cos 9^\circ} = \frac{\sin 9^\circ}{\cos 9^\circ} = \tan 9^\circ = \text{RHS}
$$

---

## Submultiple Angle Formulae for $\theta/2$

![Unit circle showing common angles in degrees and radians with corresponding (cos theta, sin theta) coordinates across all four quadrants](content/jee/mathematics/indefinite-integration/assets/unit-circle-angles.webp)
*Figure: Unit circle coordinates across the four quadrants, used to determine the correct sign when applying submultiple angle radical formulas.*

### Intuition and Derivations

Since the double-angle identities hold for every angle $A$, replacing $A$ by $\frac{\theta}{2}$ (so $2A = \theta$) immediately gives the **submultiple angle formulas** for $\theta$ in terms of $\frac{\theta}{2}$:

1. **Sine and Cosine of $\theta$ in terms of $\theta/2$:**

   

$$
\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2} = \frac{2\tan(\theta/2)}{1 + \tan^2(\theta/2)}
$$

   

$$
\cos\theta = \cos^2\frac{\theta}{2} - \sin^2\frac{\theta}{2} = 2\cos^2\frac{\theta}{2} - 1 = 1 - 2\sin^2\frac{\theta}{2} = \frac{1 - \tan^2(\theta/2)}{1 + \tan^2(\theta/2)}
$$

2. **Power-Reduction and Tangent Half-Angle Forms:**

   

$$
1 + \cos\theta = 2\cos^2\frac{\theta}{2}, \qquad 1 - \cos\theta = 2\sin^2\frac{\theta}{2}
$$

   

$$
\tan\frac{\theta}{2} = \frac{1 - \cos\theta}{\sin\theta} = \frac{\sin\theta}{1 + \cos\theta}, \qquad \tan\theta = \frac{2\tan(\theta/2)}{1 - \tan^2(\theta/2)}
$$

   *(Notice how $\frac{1-\cos\theta}{\sin\theta} = \frac{2\sin^2(\theta/2)}{2\sin(\theta/2)\cos(\theta/2)} = \tan\frac{\theta}{2}$ whenever $\sin\theta \neq 0$.)*

3. **Radical Formulas for $\theta/2$ (with Quadrant Sign Selection):**
   Taking square roots of $2\sin^2\frac{\theta}{2} = 1 - \cos\theta$ and $2\cos^2\frac{\theta}{2} = 1 + \cos\theta$ gives:

   

$$
\sin\frac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{2}}, \qquad \cos\frac{\theta}{2} = \pm\sqrt{\frac{1 + \cos\theta}{2}}, \qquad \tan\frac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{1 + \cos\theta}}
$$

   Similarly, since $\left(\sin\frac{\theta}{2} + \cos\frac{\theta}{2}\right)^2 = 1 + \sin\theta$ and $\left(\sin\frac{\theta}{2} - \cos\frac{\theta}{2}\right)^2 = 1 - \sin\theta$:

   

$$
2\sin\frac{\theta}{2} = \pm\sqrt{1 + \sin\theta} \pm \sqrt{1 - \sin\theta}
$$

   

$$
2\cos\frac{\theta}{2} = \pm\sqrt{1 + \sin\theta} \mp \sqrt{1 - \sin\theta}
$$

   And solving the quadratic $\tan\theta = \frac{2t}{1 - t^2}$ for $t = \tan\frac{\theta}{2}$ gives:

   

$$
\tan\frac{\theta}{2} = \frac{\pm\sqrt{1 + \tan^2\theta} - 1}{\tan\theta}
$$

   **Critical rule:** For all radical formulas, the $\pm$ sign is **not** both values you must select the unique sign based on the quadrant in which $\frac{\theta}{2}$ (and the expressions $\sin\frac{\theta}{2} \pm \cos\frac{\theta}{2}$) lies.

| Quadrant of $\theta/2$ | $\sin(\theta/2)$ | $\cos(\theta/2)$ | $\tan(\theta/2)$ |
| :--- | :--- | :--- | :--- |
| I ($0^\circ < \theta/2 < 90^\circ$) | $+$ | $+$ | $+$ |
| II ($90^\circ < \theta/2 < 180^\circ$) | $+$ | $-$ | $-$ |
| III ($180^\circ < \theta/2 < 270^\circ$) | $-$ | $-$ | $+$ |
| IV ($270^\circ < \theta/2 < 360^\circ$) | $-$ | $+$ | $-$ |

### Example 7 (Medium): Evaluating $\sin 67.5^\circ + \cos 67.5^\circ$

Find the value of $\sin 67\frac{1}{2}^\circ + \cos 67\frac{1}{2}^\circ$.

**Idea / Strategy:** Square the expression to use $\left(\sin\frac{\theta}{2} + \cos\frac{\theta}{2}\right)^2 = 1 + \sin\theta$ with $\frac{\theta}{2} = 67.5^\circ$ ($\theta = 135^\circ$), then choose the sign using the quadrant of $67.5^\circ$.

**Step-by-step solution:**
1. Let $S = \sin 67.5^\circ + \cos 67.5^\circ$. Square both sides:

   

$$
S^2 = \sin^2 67.5^\circ + \cos^2 67.5^\circ + 2\sin 67.5^\circ \cos 67.5^\circ = 1 + \sin 135^\circ
$$

2. Evaluate $\sin 135^\circ = \sin(180^\circ - 45^\circ) = \sin 45^\circ = \frac{1}{\sqrt{2}}$:

   

$$
S^2 = 1 + \frac{1}{\sqrt{2}} = \frac{\sqrt{2} + 1}{\sqrt{2}} = \frac{2 + \sqrt{2}}{2} = \frac{4 + 2\sqrt{2}}{4}
$$

3. Since $67.5^\circ$ lies in the **first quadrant**, both $\sin 67.5^\circ > 0$ and $\cos 67.5^\circ > 0$, so $S > 0$. Taking the positive square root:

   

$$
\sin 67.5^\circ + \cos 67.5^\circ = \frac{1}{2}\sqrt{4 + 2\sqrt{2}}
$$

---

## Standard Angle Values: $15^\circ, 75^\circ, 22.5^\circ, 67.5^\circ$

### Intuition and Derivations

- **$15^\circ$ ($\frac{\pi}{12}$) and $75^\circ$ ($\frac{5\pi}{12}$):** Obtained by writing $15^\circ = 45^\circ - 30^\circ$ (or $75^\circ = 45^\circ + 30^\circ$) and applying compound-angle formulas. Since $15^\circ$ and $75^\circ$ are complementary ($15^\circ + 75^\circ = 90^\circ$), $\sin 15^\circ = \cos 75^\circ$ and $\cos 15^\circ = \sin 75^\circ$.
- **$22.5^\circ$ ($\frac{\pi}{8}$) and $67.5^\circ$ ($\frac{3\pi}{8}$):** Obtained from submultiple formulas with $\theta = 45^\circ$:

  

$$
\tan 22.5^\circ = \frac{1 - \cos 45^\circ}{\sin 45^\circ} = \frac{1 - \frac{1}{\sqrt{2}}}{\frac{1}{\sqrt{2}}} = \sqrt{2} - 1
$$

  And by complementation ($22.5^\circ + 67.5^\circ = 90^\circ$):

  

$$
\tan 67.5^\circ = \cot 22.5^\circ = \frac{1}{\sqrt{2} - 1} = \sqrt{2} + 1
$$

| Angle | $\sin$ | $\cos$ | $\tan$ | $\cot$ |
| :--- | :--- | :--- | :--- | :--- |
| $15^\circ$ ($\frac{\pi}{12}$) | $\frac{\sqrt{3} - 1}{2\sqrt{2}}$ | $\frac{\sqrt{3} + 1}{2\sqrt{2}}$ | $2 - \sqrt{3} = \frac{\sqrt{3} - 1}{\sqrt{3} + 1}$ | $2 + \sqrt{3} = \frac{\sqrt{3} + 1}{\sqrt{3} - 1}$ |
| $75^\circ$ ($\frac{5\pi}{12}$) | $\frac{\sqrt{3} + 1}{2\sqrt{2}}$ | $\frac{\sqrt{3} - 1}{2\sqrt{2}}$ | $2 + \sqrt{3} = \frac{\sqrt{3} + 1}{\sqrt{3} - 1}$ | $2 - \sqrt{3} = \frac{\sqrt{3} - 1}{\sqrt{3} + 1}$ |
| $22.5^\circ$ ($\frac{\pi}{8}$) | $\frac{\sqrt{2 - \sqrt{2}}}{2}$ | $\frac{\sqrt{2 + \sqrt{2}}}{2}$ | $\sqrt{2} - 1$ | $\sqrt{2} + 1$ |
| $67.5^\circ$ ($\frac{3\pi}{8}$) | $\frac{\sqrt{2 + \sqrt{2}}}{2}$ | $\frac{\sqrt{2 - \sqrt{2}}}{2}$ | $\sqrt{2} + 1$ | $\sqrt{2} - 1$ |

### Example 8 (Easy): Four Calculations with $15^\circ$ and $75^\circ$

Find the exact values of:
1. $\sin 15^\circ$
2. $\cos 15^\circ$
3. $\sin 15^\circ \cos 15^\circ$
4. $\sin 15^\circ \cos 75^\circ$

**Idea / Strategy:** Use $15^\circ = 45^\circ - 30^\circ$ for parts (1) and (2), the double-angle identity $\sin 2A = 2\sin A\cos A$ for part (3), and complementary angles ($\cos 75^\circ = \sin 15^\circ$) for part (4).

**Step-by-step solution:**
1. $\sin 15^\circ = \sin(45^\circ - 30^\circ) = \sin 45^\circ\cos 30^\circ - \cos 45^\circ\sin 30^\circ = \frac{1}{\sqrt{2}}\cdot\frac{\sqrt{3}}{2} - \frac{1}{\sqrt{2}}\cdot\frac{1}{2} = \frac{\sqrt{3} - 1}{2\sqrt{2}}$.
2. $\cos 15^\circ = \cos(45^\circ - 30^\circ) = \cos 45^\circ\cos 30^\circ + \sin 45^\circ\sin 30^\circ = \frac{1}{\sqrt{2}}\cdot\frac{\sqrt{3}}{2} + \frac{1}{\sqrt{2}}\cdot\frac{1}{2} = \frac{\sqrt{3} + 1}{2\sqrt{2}}$.
3. Using $\sin A\cos A = \frac{1}{2}\sin 2A$:

   

$$
\sin 15^\circ\cos 15^\circ = \frac{1}{2}(2\sin 15^\circ\cos 15^\circ) = \frac{1}{2}\sin 30^\circ = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}
$$

4. Using $\cos 75^\circ = \cos(90^\circ - 15^\circ) = \sin 15^\circ$:

   

$$
\sin 15^\circ\cos 75^\circ = \sin^2 15^\circ = \left(\frac{\sqrt{3} - 1}{2\sqrt{2}}\right)^2 = \frac{3 + 1 - 2\sqrt{3}}{8} = \frac{4 - 2\sqrt{3}}{8} = \frac{2 - \sqrt{3}}{4}
$$

---

## Standard Angle Values: $18^\circ, 36^\circ, 54^\circ, 72^\circ$

### Intuition and Derivations

Angles that are multiples of $18^\circ$ ($\frac{\pi}{10}$) appear constantly in JEE problems. Their values come from a neat symmetry: if $\theta = 18^\circ$, then $5\theta = 90^\circ$, so $2\theta = 90^\circ - 3\theta$.

1. **Deriving $\sin 18^\circ$:**
   From $2\theta = 90^\circ - 3\theta$, take $\sin$ of both sides:

   

$$
\sin 2\theta = \sin(90^\circ - 3\theta) = \cos 3\theta
$$

   

$$
2\sin\theta\cos\theta = 4\cos^3\theta - 3\cos\theta
$$

   Since $\theta = 18^\circ$, $\cos 18^\circ \neq 0$, so divide both sides by $\cos\theta$:

   

$$
2\sin\theta = 4\cos^2\theta - 3 = 4(1 - \sin^2\theta) - 3 = 1 - 4\sin^2\theta
$$

   

$$
4\sin^2\theta + 2\sin\theta - 1 = 0
$$

   Solving this quadratic gives $\sin 18^\circ = \frac{-2 \pm \sqrt{4 + 16}}{8} = \frac{-1 \pm \sqrt{5}}{4}$. Since $18^\circ$ is in the first quadrant, $\sin 18^\circ > 0$:

   

$$
\sin 18^\circ = \sin\frac{\pi}{10} = \frac{\sqrt{5} - 1}{4} = \cos 72^\circ = \cos\frac{2\pi}{5}
$$

2. **Deriving $\cos 36^\circ$:**
   Using $\cos 2\theta = 1 - 2\sin^2\theta$ with $\theta = 18^\circ$:

   

$$
\cos 36^\circ = 1 - 2\left(\frac{\sqrt{5} - 1}{4}\right)^2 = 1 - 2\left(\frac{6 - 2\sqrt{5}}{16}\right) = 1 - \frac{3 - \sqrt{5}}{4} = \frac{\sqrt{5} + 1}{4}
$$

   

$$
\cos 36^\circ = \cos\frac{\pi}{5} = \frac{\sqrt{5} + 1}{4} = \sin 54^\circ = \sin\frac{3\pi}{10}
$$

3. **Deriving $\cos 18^\circ$ and $\sin 36^\circ$:**
   Using $\cos\theta = \sqrt{1 - \sin^2\theta}$ and $\sin\theta = \sqrt{1 - \cos^2\theta}$ (both positive in Quadrant I):

   

$$
\cos 18^\circ = \sqrt{1 - \left(\frac{\sqrt{5} - 1}{4}\right)^2} = \frac{\sqrt{10 + 2\sqrt{5}}}{4} = \cos\frac{\pi}{10} = \sin 72^\circ = \sin\frac{2\pi}{5}
$$

   

$$
\sin 36^\circ = \sqrt{1 - \left(\frac{\sqrt{5} + 1}{4}\right)^2} = \frac{\sqrt{10 - 2\sqrt{5}}}{4} = \sin\frac{\pi}{5} = \cos 54^\circ = \cos\frac{3\pi}{10}
$$

### Example 9 (Easy): Difference of Squares with $48^\circ$ and $12^\circ$

Find the value of $\cos^2 48^\circ - \sin^2 12^\circ$.

**Idea / Strategy:** Use the identity $\cos^2 A - \sin^2 B = \cos(A + B)\cos(A - B)$ to convert the difference of squares into standard angles ($60^\circ$ and $36^\circ$).

**Step-by-step solution:**
1. Apply $\cos^2 A - \sin^2 B = \cos(A + B)\cos(A - B)$ with $A = 48^\circ$ and $B = 12^\circ$:

   

$$
\cos^2 48^\circ - \sin^2 12^\circ = \cos(48^\circ + 12^\circ)\cos(48^\circ - 12^\circ) = \cos 60^\circ \cos 36^\circ
$$

2. Substitute $\cos 60^\circ = \frac{1}{2}$ and $\cos 36^\circ = \frac{\sqrt{5} + 1}{4}$:

   

$$
= \frac{1}{2} \times \frac{\sqrt{5} + 1}{4} = \frac{\sqrt{5} + 1}{8}
$$

### Example 10 (Easy): Product-to-Difference with $132^\circ$ and $12^\circ$

Find the value of $\sin 132^\circ \sin 12^\circ$.

**Idea / Strategy:** Use $2\sin A\sin B = \cos(A - B) - \cos(A + B)$ to turn the product into cosines of $120^\circ$ and $144^\circ$ (supplementary to $36^\circ$).

**Step-by-step solution:**
1. Apply $\sin A\sin B = \frac{1}{2}[\cos(A - B) - \cos(A + B)]$:

   $$\sin 132^\circ \sin 12^\circ = \frac{1}{2}[\cos(132^\circ - 12^\circ) - \cos(132^\circ + 12^\circ)] = \frac{1}{2}[\cos 120^\circ - \cos 144^\circ]$$

2. Use $\cos 120^\circ = -\frac{1}{2}$ and $\cos 144^\circ = \cos(180^\circ - 36^\circ) = -\cos 36^\circ$:

   $$= \frac{1}{2}\left[-\frac{1}{2} + \cos 36^\circ\right] = \frac{1}{2}\left[\frac{\sqrt{5} + 1}{4} - \frac{1}{2}\right] = \frac{1}{2}\left[\frac{\sqrt{5} - 1}{4}\right] = \frac{\sqrt{5} - 1}{8}$$

### Example 11 (Medium): Difference of Squares with $72^\circ$ and $60^\circ$

Prove that:

$$\sin^2 72^\circ - \sin^2 60^\circ = \frac{\sqrt{5} - 1}{8}$$

**Idea / Strategy:** Convert $\sin^2 72^\circ = 1 - \cos^2 72^\circ$ and use $\cos 72^\circ = \sin 18^\circ = \frac{\sqrt{5}-1}{4}$ (or use $\sin^2 A - \sin^2 B = \sin(A+B)\sin(A-B)$).

**Step-by-step solution:**
1. Rewrite $\sin^2 72^\circ = 1 - \cos^2 72^\circ$ and substitute $\sin^2 60^\circ = \left(\frac{\sqrt{3}}{2}\right)^2 = \frac{3}{4}$:

   $$\text{LHS} = 1 - \cos^2 72^\circ - \frac{3}{4} = \frac{1}{4} - \cos^2 72^\circ$$

2. Substitute $\cos 72^\circ = \sin 18^\circ = \frac{\sqrt{5} - 1}{4}$:

   $$\text{LHS} = \frac{1}{4} - \left(\frac{\sqrt{5} - 1}{4}\right)^2 = \frac{1}{4} - \frac{6 - 2\sqrt{5}}{16} = \frac{4 - 6 + 2\sqrt{5}}{16} = \frac{2\sqrt{5} - 2}{16} = \frac{\sqrt{5} - 1}{8} = \text{RHS}$$

### Example 12 (Medium): Grouping Four-Term Sine Sums

Evaluate $\sin 78^\circ - \sin 66^\circ - \sin 42^\circ + \sin 6^\circ$.

**Idea / Strategy:** Pair angles whose average or half-difference gives a standard angle ($60^\circ$, $36^\circ$, $30^\circ$, or $18^\circ$). Pairing $(78^\circ, 42^\circ)$ gives $\frac{78^\circ+42^\circ}{2} = 60^\circ$ and $\frac{78^\circ-42^\circ}{2} = 18^\circ$; pairing $(66^\circ, 6^\circ)$ gives $\frac{66^\circ+6^\circ}{2} = 36^\circ$ and $\frac{66^\circ-6^\circ}{2} = 30^\circ$.

**Step-by-step solution:**
1. Group the terms:

   $$E = (\sin 78^\circ - \sin 42^\circ) - (\sin 66^\circ - \sin 6^\circ)$$

2. Apply $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ to each pair:

   $$E = 2\cos 60^\circ\sin 18^\circ - 2\cos 36^\circ\sin 30^\circ$$

3. Substitute $\cos 60^\circ = \frac{1}{2}$ and $\sin 30^\circ = \frac{1}{2}$:

   $$E = 2\left(\frac{1}{2}\right)\sin 18^\circ - 2\cos 36^\circ\left(\frac{1}{2}\right) = \sin 18^\circ - \cos 36^\circ$$

4. Substitute $\sin 18^\circ = \frac{\sqrt{5} - 1}{4}$ and $\cos 36^\circ = \frac{\sqrt{5} + 1}{4}$:

   $$E = \frac{\sqrt{5} - 1}{4} - \frac{\sqrt{5} + 1}{4} = -\frac{2}{4} = -\frac{1}{2}$$

### Example 13 (JEE Level): Four-Term Tangent Product

Prove that:

$$\tan 6^\circ \tan 42^\circ \tan 66^\circ \tan 78^\circ = 1$$

**Idea / Strategy:** Convert tangents into sines and cosines, pair $(6^\circ, 66^\circ)$ and $(42^\circ, 78^\circ)$ because their sums/differences produce $60^\circ, 72^\circ, 36^\circ, 120^\circ$, and apply product-to-sum formulas.

**Step-by-step solution:**
1. Write each tangent as $\frac{\sin}{\cos}$ and pair $(6^\circ, 66^\circ)$ and $(42^\circ, 78^\circ)$:

   $$\text{LHS} = \frac{\sin 6^\circ \sin 42^\circ \sin 66^\circ \sin 78^\circ}{\cos 6^\circ \cos 42^\circ \cos 66^\circ \cos 78^\circ} = \frac{2\sin 66^\circ \sin 6^\circ}{2\cos 66^\circ \cos 6^\circ} \times \frac{2\sin 78^\circ \sin 42^\circ}{2\cos 78^\circ \cos 42^\circ}$$

2. Apply $2\sin A\sin B = \cos(A - B) - \cos(A + B)$ and $2\cos A\cos B = \cos(A - B) + \cos(A + B)$:

   $$\text{LHS} = \frac{\cos 60^\circ - \cos 72^\circ}{\cos 60^\circ + \cos 72^\circ} \times \frac{\cos 36^\circ - \cos 120^\circ}{\cos 36^\circ + \cos 120^\circ}$$

3. Substitute $\cos 60^\circ = \frac{1}{2}$, $\cos 120^\circ = -\frac{1}{2}$, $\cos 72^\circ = \sin 18^\circ = \frac{\sqrt{5}-1}{4}$, and $\cos 36^\circ = \frac{\sqrt{5}+1}{4}$:

   $$\text{LHS} = \frac{\frac{1}{2} - \frac{\sqrt{5} - 1}{4}}{\frac{1}{2} + \frac{\sqrt{5} - 1}{4}} \times \frac{\frac{\sqrt{5} + 1}{4} + \frac{1}{2}}{\frac{\sqrt{5} + 1}{4} - \frac{1}{2}}$$

4. Simplify each fraction:

   $$\text{LHS} = \frac{\frac{3 - \sqrt{5}}{4}}{\frac{1 + \sqrt{5}}{4}} \times \frac{\frac{\sqrt{5} + 3}{4}}{\frac{\sqrt{5} - 1}{4}} = \frac{(3 - \sqrt{5})(3 + \sqrt{5})}{(\sqrt{5} + 1)(\sqrt{5} - 1)} = \frac{9 - 5}{5 - 1} = \frac{4}{4} = 1 = \text{RHS}$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Double Angle (Sine) | $\sin 2A = 2\sin A\cos A = \frac{2\tan A}{1 + \tan^2 A}$ | Tangent form: $A \neq (2n+1)\frac{\pi}{2}$ |
| Double Angle (Cosine) | $\cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A = \frac{1 - \tan^2 A}{1 + \tan^2 A}$ | Tangent form: $A \neq (2n+1)\frac{\pi}{2}$ |
| Double Angle (Tangent) | $\tan 2A = \frac{2\tan A}{1 - \tan^2 A}$ | $A \neq (2n+1)\frac{\pi}{2}, (2n+1)\frac{\pi}{4}$ |
| Power Reduction | $1 + \cos 2A = 2\cos^2 A$, $1 - \cos 2A = 2\sin^2 A$ | All $A \in \mathbb{R}$ |
| Triple Angle (Sine & Cosine) | $\sin 3A = 3\sin A - 4\sin^3 A$, $\cos 3A = 4\cos^3 A - 3\cos A$ | All $A \in \mathbb{R}$ |
| Triple Angle (Tangent) | $\tan 3A = \frac{3\tan A - \tan^3 A}{1 - 3\tan^2 A}$ | $A, 3A \neq (2n+1)\frac{\pi}{2}$ |
| Submultiple ($\theta/2$) | $\sin\frac{\theta}{2} = \pm\sqrt{\frac{1-\cos\theta}{2}}$, $\cos\frac{\theta}{2} = \pm\sqrt{\frac{1+\cos\theta}{2}}$ | Sign chosen by quadrant of $\theta/2$ |
| Submultiple Tangent | $\tan\frac{\theta}{2} = \frac{1-\cos\theta}{\sin\theta} = \frac{\sin\theta}{1+\cos\theta}$ | $\sin\theta \neq 0$ |
| $15^\circ$ / $75^\circ$ | $\sin 15^\circ = \cos 75^\circ = \frac{\sqrt{3}-1}{2\sqrt{2}}$, $\cos 15^\circ = \sin 75^\circ = \frac{\sqrt{3}+1}{2\sqrt{2}}$ | $\tan 15^\circ = 2-\sqrt{3}$, $\tan 75^\circ = 2+\sqrt{3}$ |
| $22.5^\circ$ / $67.5^\circ$ | $\tan 22.5^\circ = \cot 67.5^\circ = \sqrt{2}-1$, $\tan 67.5^\circ = \cot 22.5^\circ = \sqrt{2}+1$ | Complementary pair |
| $18^\circ$ / $36^\circ$ / $54^\circ$ / $72^\circ$ | $\sin 18^\circ = \cos 72^\circ = \frac{\sqrt{5}-1}{4}$, $\cos 36^\circ = \sin 54^\circ = \frac{\sqrt{5}+1}{4}$ | $\cos 18^\circ = \frac{\sqrt{10+2\sqrt{5}}}{4}$, $\sin 36^\circ = \frac{\sqrt{10-2\sqrt{5}}}{4}$ |

---

## Common Mistakes and JEE Traps

1. **Ignoring Quadrant Signs in Half-Angle Radicals:**
   - **Wrong:** Writing $\sqrt{\frac{1 + \cos\theta}{2}} = \cos\frac{\theta}{2}$ for all $\theta$.
   - **Right:** $\sqrt{\frac{1 + \cos\theta}{2}} = \left|\cos\frac{\theta}{2}\right|$. If $\theta = 240^\circ$, then $\frac{\theta}{2} = 120^\circ$ (Quadrant II), where $\cos 120^\circ < 0$, so $\cos 120^\circ = -\sqrt{\frac{1 + \cos 240^\circ}{2}} = -\frac{1}{2}$.

2. **Swapping Coefficients in $\sin 3A$ and $\cos 3A$:**
   - **Wrong:** Writing $\cos 3A = 3\cos A - 4\cos^3 A$.
   - **Right:** $\sin 3A = 3\sin A - 4\sin^3 A$ (starts with $3$), while $\cos 3A = 4\cos^3 A - 3\cos A$ (starts with $4\cos^3 A$). A quick sanity check at $A = 0$: $\cos 0 = 4(1) - 3(1) = 1$, whereas $3(1) - 4(1) = -1$.

3. **Confusing $\sin 18^\circ$ and $\cos 36^\circ$ Signs:**
   - **Wrong:** Mixing up $\frac{\sqrt{5}-1}{4}$ and $\frac{\sqrt{5}+1}{4}$.
   - **Right:** Since $\sin 18^\circ < \sin 30^\circ = 0.5$ and $\cos 36^\circ > \cos 60^\circ = 0.5$, $\sin 18^\circ = \frac{\sqrt{5}-1}{4} \approx 0.309$ and $\cos 36^\circ = \frac{\sqrt{5}+1}{4} \approx 0.809$.

---

## Quick Check (Try It Yourself)

### Question 1
Evaluate $\sin 22.5^\circ$ using the submultiple angle formula.

<details>
<summary>Show Answer & Explanation</summary>

Using $\sin\frac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{2}}$ with $\theta = 45^\circ$: since $22.5^\circ$ is in Quadrant I, take the positive root:

$$\sin 22.5^\circ = \sqrt{\frac{1 - \cos 45^\circ}{2}} = \sqrt{\frac{1 - \frac{1}{\sqrt{2}}}{2}} = \sqrt{\frac{\sqrt{2} - 1}{2\sqrt{2}}} = \frac{\sqrt{2 - \sqrt{2}}}{2}$$

</details>

### Question 2
Find the value of $\frac{1 - \tan^2 15^\circ}{1 + \tan^2 15^\circ}$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\cos 2A = \frac{1 - \tan^2 A}{1 + \tan^2 A}$ with $A = 15^\circ$:

$$\frac{1 - \tan^2 15^\circ}{1 + \tan^2 15^\circ} = \cos(2 \times 15^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}$$

</details>

### Question 3
Evaluate $\cos^2 18^\circ - \sin^2 36^\circ$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\cos^2 A - \sin^2 B = \cos(A + B)\cos(A - B)$ with $A = 18^\circ$ and $B = 36^\circ$:

$$\cos^2 18^\circ - \sin^2 36^\circ = \cos(54^\circ)\cos(-18^\circ) = \cos 54^\circ \cos 18^\circ = \sin 36^\circ \cos 18^\circ$$

Alternatively, using exact values:

$$\sin 36^\circ \cos 18^\circ = \frac{\sqrt{10 - 2\sqrt{5}}}{4} \times \frac{\sqrt{10 + 2\sqrt{5}}}{4} = \frac{\sqrt{100 - 20}}{16} = \frac{\sqrt{80}}{16} = \frac{4\sqrt{5}}{16} = \frac{\sqrt{5}}{4}$$

</details>

