# Compound Angles and Sum of Multiple Angles

## Introduction

In basic trigonometry, you learn the ratios of single angles like $30^\circ$, $45^\circ$, and $60^\circ$. However, JEE problems rarely hand you standard angles directly. Instead, you will encounter angles such as $15^\circ$, $75^\circ$, or algebraic combinations like $(n+1)A$ and $(n+2)A$, or expressions linking $A$, $2A$, and $3A$.

**Compound angles** are angles formed by the algebraic sum or difference of two or more angles, such as $A + B$, $A - B$, $A + B + C$, or $\frac{A}{2} \pm \frac{B}{2}$. Think of compound-angle identities as the bridge between known standard angles and unknown complex angles: if you know the sine and cosine of $45^\circ$ and $30^\circ$, you can compute the exact trigonometric ratios of $15^\circ = 45^\circ - 30^\circ$ and $75^\circ = 45^\circ + 30^\circ$ without a calculator.

### Prerequisites

Before diving in, make sure you are comfortable with:
- Right-triangle definitions of $\sin\theta$, $\cos\theta$, $\tan\theta$, and $\cot\theta$.
- Basic Pythagorean identities ($\sin^2\theta + \cos^2\theta = 1$).
- Allied angle reductions such as $\sin(-\theta) = -\sin\theta$, $\cos(-\theta) = \cos\theta$, $\sin\left(\frac{\pi}{2} + \theta\right) = \cos\theta$, and $\cos\left(\frac{\pi}{2} + \theta\right) = -\sin\theta$.

---

## Non-Additivity of Trigonometric Functions

A very common first-time mistake is assuming that $\sin$ or $\cos$ distributes over addition like multiplication does. **Trigonometric functions are not linear operators**, which means:

$$
\sin(A + B) \neq \sin A + \sin B
$$

You can verify this immediately with a counterexample: take $A = 60^\circ$ and $B = 30^\circ$. Then:

$$
\sin(60^\circ + 30^\circ) = \sin 90^\circ = 1
$$

Whereas:

$$
\sin 60^\circ + \sin 30^\circ = \frac{\sqrt{3}}{2} + \frac{1}{2} = \frac{\sqrt{3} + 1}{2} \approx 1.366 \neq 1
$$

Similarly, $\cos(A + B) \neq \cos A + \cos B$ and $\tan(A + B) \neq \tan A + \tan B$. To expand $\sin(A+B)$, $\cos(A+B)$, and $\tan(A+B)$ correctly, we need the compound-angle formulas.

---

## Fundamental Compound Angle Formulas for Sine and Cosine

### Geometric Proof of the Sine Addition Formula

We want to prove that for any two angles $A$ and $B$:

![Geometric diagram illustrating the angle addition formula for sine and cosine](assets/angle-addition-sine.webp)
*Figure: Geometric construction showing how right triangles inside a compound angle A + B yield sin(A + B) = sin A cos B + cos A sin B.*

$$
\sin(A + B) = \sin A \cos B + \cos A \sin B
$$

**Proof (for acute angles $A, B$ with $A + B < 90^\circ$):**

1. Start with a ray $OA$. Rotate a ray from $OA$ by angle $A$ to form ray $OB$, and rotate further by angle $B$ to form ray $OC$. Thus, $\angle AOB = A$, $\angle BOC = B$, and $\angle AOC = A + B$.
2. Choose any point $P$ on ray $OC$. Drop a perpendicular $PM$ from $P$ to $OA$, and a perpendicular $PN$ from $P$ to $OB$.
3. From $N$, drop a perpendicular $NQ$ to $OA$, and draw $NR$ perpendicular to $PM$ (so $RNMQ$ is a rectangle, meaning $RM = NQ$).
4. Since $RN \parallel OA$, the alternate interior angle $\angle RNO = A$. In right triangle $\triangle PNR$, $\angle PRN = 90^\circ$ and $\angle PNR = 90^\circ - A$, which gives $\angle RPN = A$.
5. Now compute $\sin(A + B)$ in right triangle $\triangle OMP$:

$$
\sin(A + B) = \frac{PM}{OP} = \frac{PR + RM}{OP} = \frac{PR}{OP} + \frac{NQ}{OP}
$$

6. Multiply and divide the first term by $PN$, and the second term by $ON$:

$$
\sin(A + B) = \left(\frac{PR}{PN}\right)\left(\frac{PN}{OP}\right) + \left(\frac{NQ}{ON}\right)\left(\frac{ON}{OP}\right)
$$

7. Identify each ratio from the right triangles $\triangle PNR$, $\triangle ONP$, and $\triangle OQN$:
   - $\frac{PR}{PN} = \cos A$ and $\frac{PN}{OP} = \sin B$
   - $\frac{NQ}{ON} = \sin A$ and $\frac{ON}{OP} = \cos B$

Substituting these in gives:

$$
\sin(A + B) = \sin A \cos B + \cos A \sin B
$$

### Deriving the Difference and Cosine Compound Angle Formulas

Once $\sin(A + B)$ is established, the other three core formulas follow algebraically using allied-angle identities:

1. **Formula for $\sin(A - B)$:** Replace $B$ with $-B$ in $\sin(A + B)$:

$$
\sin(A - B) = \sin(A + (-B)) = \sin A \cos(-B) + \cos A \sin(-B)
$$

Since $\cos(-B) = \cos B$ and $\sin(-B) = -\sin B$:

$$
\sin(A - B) = \sin A \cos B - \cos A \sin B
$$

2. **Formula for $\cos(A + B)$:** Replace $A$ with $\frac{\pi}{2} + A$ in $\sin(A + B)$:

$$
\sin\left(\frac{\pi}{2} + A + B\right) = \sin\left(\frac{\pi}{2} + A\right)\cos B + \cos\left(\frac{\pi}{2} + A\right)\sin B
$$

Using $\sin\left(\frac{\pi}{2} + \theta\right) = \cos\theta$ and $\cos\left(\frac{\pi}{2} + A\right) = -\sin A$:

$$
\cos(A + B) = \cos A \cos B - \sin A \sin B
$$

3. **Formula for $\cos(A - B)$:** Replace $B$ with $-B$ in $\cos(A + B)$:

$$
\cos(A - B) = \cos A \cos(-B) - \sin A \sin(-B) = \cos A \cos B + \sin A \sin B
$$

Notice the sign pattern:
- For $\sin(A \pm B)$, the sign between the two terms **matches** the sign inside the angle ($+$ gives $+$, $-$ gives $-$), and each term mixes $\sin$ and $\cos$.
- For $\cos(A \pm B)$, the sign between the two terms is **opposite** to the sign inside the angle ($+$ gives $-$, $-$ gives $+$), and the terms group $\cos\cos$ and $\sin\sin$.

### Example 1: Recognizing the Sine Addition Pattern (Easy)

Evaluate $\sin 99^\circ \cos 21^\circ + \cos 99^\circ \sin 21^\circ$.

**Idea / Strategy:** Look at the structure: $\sin X \cos Y + \cos X \sin Y$, which collapses directly to $\sin(X + Y)$.

**Solution:**
Let $A = 99^\circ$ and $B = 21^\circ$. Using $\sin A \cos B + \cos A \sin B = \sin(A + B)$:

$$
\sin 99^\circ \cos 21^\circ + \cos 99^\circ \sin 21^\circ = \sin(99^\circ + 21^\circ) = \sin 120^\circ
$$

Using allied angles, $\sin 120^\circ = \sin(180^\circ - 60^\circ) = \sin 60^\circ$:

$$
\sin 120^\circ = \frac{\sqrt{3}}{2}
$$

### Example 2: Computing Exact Values of Non-Standard Angles (Easy)

Find the exact values of $\sin 15^\circ$ and $\cos 15^\circ$.

**Idea / Strategy:** Express $15^\circ$ as the difference of two standard angles, $45^\circ - 30^\circ$, and apply $\sin(A - B)$ and $\cos(A - B)$.

**Solution:**
For $\sin 15^\circ$:

$$
\sin 15^\circ = \sin(45^\circ - 30^\circ) = \sin 45^\circ \cos 30^\circ - \cos 45^\circ \sin 30^\circ
$$

$$
= \left(\frac{1}{\sqrt{2}}\right)\left(\frac{\sqrt{3}}{2}\right) - \left(\frac{1}{\sqrt{2}}\right)\left(\frac{1}{2}\right) = \frac{\sqrt{3} - 1}{2\sqrt{2}}
$$

For $\cos 15^\circ$:

$$
\cos 15^\circ = \cos(45^\circ - 30^\circ) = \cos 45^\circ \cos 30^\circ + \sin 45^\circ \sin 30^\circ
$$

$$
= \left(\frac{1}{\sqrt{2}}\right)\left(\frac{\sqrt{3}}{2}\right) + \left(\frac{1}{\sqrt{2}}\right)\left(\frac{1}{2}\right) = \frac{\sqrt{3} + 1}{2\sqrt{2}}
$$

### Example 3: Algebraic Compound Angles (Medium)

Find the value of $\sin((n+1)A)\sin((n+2)A) + \cos((n+1)A)\cos((n+2)A)$.

**Idea / Strategy:** Rearrange the expression as $\cos X \cos Y + \sin X \sin Y$, which equals $\cos(X - Y)$.

**Solution:**
Let $X = (n+2)A$ and $Y = (n+1)A$. The given expression is:

$$
\cos((n+2)A)\cos((n+1)A) + \sin((n+2)A)\sin((n+1)A)
$$

Applying $\cos(X - Y) = \cos X \cos Y + \sin X \sin Y$:

$$
= \cos\big((n+2)A - (n+1)A\big) = \cos A
$$

---

## Tangent and Cotangent of Compound Angles

### Deriving $\tan(A \pm B)$ and $\cot(A \pm B)$

To express $\tan(A + B)$ in terms of $\tan A$ and $\tan B$, write tangent as sine over cosine:

$$
\tan(A + B) = \frac{\sin(A + B)}{\cos(A + B)} = \frac{\sin A \cos B + \cos A \sin B}{\cos A \cos B - \sin A \sin B}
$$

Provided $\cos A \neq 0$ and $\cos B \neq 0$, divide both the numerator and the denominator by $\cos A \cos B$:

$$
\tan(A + B) = \frac{\frac{\sin A \cos B}{\cos A \cos B} + \frac{\cos A \sin B}{\cos A \cos B}}{\frac{\cos A \cos B}{\cos A \cos B} - \frac{\sin A \sin B}{\cos A \cos B}} = \frac{\tan A + \tan B}{1 - \tan A \tan B}
$$

Replacing $B$ with $-B$ (and using $\tan(-B) = -\tan B$) gives:

$$
\tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A \tan B}
$$

**Domain condition:** These formulas hold whenever $A, B, A \pm B \neq (2k+1)\frac{\pi}{2}$ ($k \in \mathbb{Z}$), so that all tangents are defined and the denominators are non-zero.

Similarly, for cotangent, divide $\cos(A \pm B)$ by $\sin(A \pm B)$ and then divide numerator and denominator by $\sin A \sin B$:

$$
\cot(A + B) = \frac{\cot A \cot B - 1}{\cot B + \cot A}
$$

$$
\cot(A - B) = \frac{\cot A \cot B + 1}{\cot B - \cot A}
$$

**Domain condition:** $A, B, A \pm B \neq k\pi$ ($k \in \mathbb{Z}$), so that all cotangents are defined.

### Special Identity 1: Triple-Angle Tangent Decomposition

For any angle $A$ where $\tan A$, $\tan 2A$, and $\tan 3A$ are defined:

$$
\tan 3A \tan 2A \tan A = \tan 3A - \tan 2A - \tan A
$$

### Special Identity 2: Complementary-to-$45^\circ$ Tangent Product

If $A + B = 45^\circ$ (or $\frac{\pi}{4}$ radians), then:

$$
(1 + \tan A)(1 + \tan B) = 2
$$

### Example 4: Proving the Tangent Product-Difference Identity (Medium)

Prove that $\tan 3A \tan 2A \tan A = \tan 3A - \tan 2A - \tan A$.

**Idea / Strategy:** Write $3A = A + 2A$, apply the $\tan(X + Y)$ formula, and cross-multiply.

**Solution:**
Start with $\tan 3A = \tan(A + 2A)$:

$$
\tan 3A = \frac{\tan A + \tan 2A}{1 - \tan A \tan 2A}
$$

Assuming $\tan A \tan 2A \neq 1$, multiply both sides by $(1 - \tan A \tan 2A)$:

$$
\tan 3A(1 - \tan A \tan 2A) = \tan A + \tan 2A
$$

$$
\tan 3A - \tan A \tan 2A \tan 3A = \tan A + \tan 2A
$$

Rearranging terms gives:

$$
\tan 3A - \tan 2A - \tan A = \tan 3A \tan 2A \tan A
$$

### Example 5: Cotangent Version of the $x, 2x, 3x$ Identity (Medium-Hard)

Prove that $\cot x \cot 2x - \cot 2x \cot 3x - \cot 3x \cot x = 1$.

**Idea / Strategy:** Factor out $\cot x \cot 2x \cot 3x$ to convert the expression into tangents, then apply Example 4.

**Solution:**
Assuming $x, 2x, 3x$ are not integer multiples of $\frac{\pi}{2}$ or $\pi$, factor out $\cot x \cot 2x \cot 3x$:

$$
\cot x \cot 2x - \cot 2x \cot 3x - \cot 3x \cot x = \cot x \cot 2x \cot 3x \left(\frac{1}{\cot 3x} - \frac{1}{\cot x} - \frac{1}{\cot 2x}\right)
$$

Since $\frac{1}{\cot\theta} = \tan\theta$:

$$
= \cot x \cot 2x \cot 3x (\tan 3x - \tan x - \tan 2x)
$$

From Example 4, $\tan 3x - \tan 2x - \tan x = \tan x \tan 2x \tan 3x$. Substituting this in:

$$
= (\cot x \cot 2x \cot 3x)(\tan x \tan 2x \tan 3x) = 1
$$

### Example 6: Using $A + B = 45^\circ$ (Medium)

If $A + B = 45^\circ$, find the value of $(1 + \tan A)(1 + \tan B)$.

**Idea / Strategy:** Expand the product first, then use $\tan(A + B) = \tan 45^\circ = 1$ to eliminate $\tan A + \tan B$.

**Solution:**
Expand the product:

$$
(1 + \tan A)(1 + \tan B) = 1 + \tan A + \tan B + \tan A \tan B
$$

Now use $\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A \tan B} = \tan 45^\circ = 1$:

$$
\tan A + \tan B = 1 - \tan A \tan B
$$

Substitute this back into the expanded expression:

$$
(1 + \tan A)(1 + \tan B) = 1 + (1 - \tan A \tan B) + \tan A \tan B = 2
$$

### Example 7: Expressing $\tan\beta$ from a Sine Relation (JEE Level)

If $\sin\alpha = A \sin(\alpha + \beta)$ with $A \neq 0$, express $\tan\beta$ in terms of $A$, $\alpha$, and $\beta$.

**Idea / Strategy:** Expand $\sin(\alpha + \beta)$ using the compound-angle formula, collect the $\sin\alpha$ terms on one side, and isolate $\frac{\sin\beta}{\cos\beta}$.

**Solution:**
Expand the right-hand side of $\sin\alpha = A \sin(\alpha + \beta)$:

$$
\sin\alpha = A(\sin\alpha \cos\beta + \cos\alpha \sin\beta)
$$

$$
\sin\alpha = A\sin\alpha \cos\beta + A\cos\alpha \sin\beta
$$

Move $A\sin\alpha \cos\beta$ to the left-hand side and factor out $\sin\alpha$:

$$
\sin\alpha (1 - A\cos\beta) = A\cos\alpha \sin\beta
$$

Assuming $A\cos\alpha \cos\beta \neq 0$, divide both sides by $A\cos\alpha \cos\beta$:

$$
\frac{\sin\beta}{\cos\beta} = \frac{\sin\alpha (1 - A\cos\beta)}{A\cos\alpha \cos\beta}
$$

$$
\tan\beta = \frac{\sin\alpha (1 - A\cos\beta)}{A\cos\alpha \cos\beta}
$$

---

## Product Identities: $\sin(A+B)\sin(A-B)$ and $\cos(A+B)\cos(A-B)$

When you multiply the sum and difference formulas together, the cross-terms cancel out cleanly, giving two high-yield JEE identities that convert products of sines/cosines into differences of squares.

### Derivation 1: $\sin(A + B)\sin(A - B)$

$$
\sin(A + B)\sin(A - B) = (\sin A \cos B + \cos A \sin B)(\sin A \cos B - \cos A \sin B)
$$

Using $(x + y)(x - y) = x^2 - y^2$:

$$
= \sin^2 A \cos^2 B - \cos^2 A \sin^2 B
$$

Substitute $\cos^2 B = 1 - \sin^2 B$ and $\cos^2 A = 1 - \sin^2 A$:

$$
= \sin^2 A(1 - \sin^2 B) - (1 - \sin^2 A)\sin^2 B = \sin^2 A - \sin^2 A \sin^2 B - \sin^2 B + \sin^2 A \sin^2 B
$$

$$
\sin(A + B)\sin(A - B) = \sin^2 A - \sin^2 B = \cos^2 B - \cos^2 A
$$

### Derivation 2: $\cos(A + B)\cos(A - B)$

$$
\cos(A + B)\cos(A - B) = (\cos A \cos B - \sin A \sin B)(\cos A \cos B + \sin A \sin B)
$$

$$
= \cos^2 A \cos^2 B - \sin^2 A \sin^2 B
$$

Substitute $\cos^2 B = 1 - \sin^2 B$ and $\sin^2 A = 1 - \cos^2 A$:

$$
= \cos^2 A(1 - \sin^2 B) - (1 - \cos^2 A)\sin^2 B = \cos^2 A - \cos^2 A \sin^2 B - \sin^2 B + \cos^2 A \sin^2 B
$$

$$
\cos(A + B)\cos(A - B) = \cos^2 A - \sin^2 B = \cos^2 B - \sin^2 A
$$

### Example 8: Evaluating Differences of Squares (Medium)

Evaluate $\cos^2 48^\circ - \sin^2 12^\circ$ given that $\cos 36^\circ = \frac{\sqrt{5} + 1}{4}$.

**Idea / Strategy:** Match the form $\cos^2 A - \sin^2 B = \cos(A + B)\cos(A - B)$ with $A = 48^\circ$ and $B = 12^\circ$.

**Solution:**
Using $\cos^2 A - \sin^2 B = \cos(A + B)\cos(A - B)$:

$$
\cos^2 48^\circ - \sin^2 12^\circ = \cos(48^\circ + 12^\circ)\cos(48^\circ - 12^\circ) = \cos 60^\circ \cos 36^\circ
$$

Substitute $\cos 60^\circ = \frac{1}{2}$ and $\cos 36^\circ = \frac{\sqrt{5} + 1}{4}$:

$$
= \left(\frac{1}{2}\right)\left(\frac{\sqrt{5} + 1}{4}\right) = \frac{\sqrt{5} + 1}{8}
$$

### Example 9: Simplifying a Trigonometric Ratio (JEE Level)

Evaluate $\frac{\cos^2 1^\circ - \cos^2 2^\circ}{2\sin 3^\circ \sin 1^\circ}$.

**Idea / Strategy:** Rewrite $\cos^2 1^\circ - \cos^2 2^\circ$ as $\sin^2 2^\circ - \sin^2 1^\circ$, then apply $\sin^2 A - \sin^2 B = \sin(A + B)\sin(A - B)$.

**Solution:**
In the numerator, convert cosines to sines using $\cos^2\theta = 1 - \sin^2\theta$:

$$
\cos^2 1^\circ - \cos^2 2^\circ = (1 - \sin^2 1^\circ) - (1 - \sin^2 2^\circ) = \sin^2 2^\circ - \sin^2 1^\circ
$$

Now apply $\sin^2 A - \sin^2 B = \sin(A + B)\sin(A - B)$ with $A = 2^\circ$ and $B = 1^\circ$:

$$
\sin^2 2^\circ - \sin^2 1^\circ = \sin(2^\circ + 1^\circ)\sin(2^\circ - 1^\circ) = \sin 3^\circ \sin 1^\circ
$$

Substitute back into the fraction (since $\sin 3^\circ \neq 0$ and $\sin 1^\circ \neq 0$):

$$
\frac{\cos^2 1^\circ - \cos^2 2^\circ}{2\sin 3^\circ \sin 1^\circ} = \frac{\sin 3^\circ \sin 1^\circ}{2\sin 3^\circ \sin 1^\circ} = \frac{1}{2}
$$

---

## Sum of Three or More Angles

To handle three or more angles, we apply the two-angle formulas recursively by grouping $(A + B)$ as a single angle and $C$ as the second angle.

### Sine and Cosine of $(A + B + C)$

1. **For $\sin(A + B + C)$:**

$$
\sin(A + B + C) = \sin((A + B) + C) = \sin(A + B)\cos C + \cos(A + B)\sin C
$$

$$
= (\sin A \cos B + \cos A \sin B)\cos C + (\cos A \cos B - \sin A \sin B)\sin C
$$

$$
\sin(A + B + C) = \sin A \cos B \cos C + \cos A \sin B \cos C + \cos A \cos B \sin C - \sin A \sin B \sin C
$$

2. **For $\cos(A + B + C)$:**

$$
\cos(A + B + C) = \cos((A + B) + C) = \cos(A + B)\cos C - \sin(A + B)\sin C
$$

$$
= (\cos A \cos B - \sin A \sin B)\cos C - (\sin A \cos B + \cos A \sin B)\sin C
$$

$$
\cos(A + B + C) = \cos A \cos B \cos C - \cos A \sin B \sin C - \sin A \cos B \sin C - \sin A \sin B \cos C
$$

### Tangent of $(A + B + C)$ and Generalization to $n$ Angles

Using $\tan((A + B) + C)$:

$$
\tan(A + B + C) = \frac{\tan(A + B) + \tan C}{1 - \tan(A + B)\tan C} = \frac{\frac{\tan A + \tan B}{1 - \tan A \tan B} + \tan C}{1 - \left(\frac{\tan A + \tan B}{1 - \tan A \tan B}\right)\tan C}
$$

Multiply numerator and denominator by $(1 - \tan A \tan B)$:

$$
\tan(A + B + C) = \frac{\tan A + \tan B + \tan C - \tan A \tan B \tan C}{1 - \tan B \tan C - \tan C \tan A - \tan A \tan B} = \frac{s_1 - s_3}{1 - s_2}
$$

Here, $s_1 = \tan A + \tan B + \tan C$, $s_2 = \tan A \tan B + \tan B \tan C + \tan C \tan A$, and $s_3 = \tan A \tan B \tan C$.

**Generalization to $n$ angles:** For $A_1, A_2, \dots, A_n$:

$$
\tan(A_1 + A_2 + \dots + A_n) = \frac{s_1 - s_3 + s_5 - s_7 + \dots}{1 - s_2 + s_4 - s_6 + \dots}
$$

where:
- $s_1 = \tan A_1 + \tan A_2 + \dots + \tan A_n$ (sum of tangents of the separate angles),
- $s_2 = \tan A_1 \tan A_2 + \tan A_1 \tan A_3 + \dots$ (sum of products of tangents taken two at a time),
- $s_k$ = sum of products of tangents taken $k$ at a time.

### Example 10: Triangle Tangent and Cotangent Identities from $\tan(A + B + C)$ (Medium)

If $A + B + C = \pi$ (the angles of a triangle) and none of $A, B, C$ is $\frac{\pi}{2}$, show that $\tan A + \tan B + \tan C = \tan A \tan B \tan C$ and deduce that $\cot A \cot B + \cot B \cot C + \cot C \cot A = 1$.

**Idea / Strategy:** Set $\tan(A + B + C) = \tan\pi = 0$ in the $\frac{s_1 - s_3}{1 - s_2}$ formula.

**Solution:**
Since $A + B + C = \pi$, we have $\tan(A + B + C) = \tan\pi = 0$. From $\tan(A + B + C) = \frac{s_1 - s_3}{1 - s_2}$:

$$
\frac{\tan A + \tan B + \tan C - \tan A \tan B \tan C}{1 - (\tan A \tan B + \tan B \tan C + \tan C \tan A)} = 0
$$

Setting the numerator to zero gives:

$$
\tan A + \tan B + \tan C = \tan A \tan B \tan C
$$

Now divide both sides by $\tan A \tan B \tan C$ (which is non-zero since $A, B, C \in (0, \pi)$):

$$
\frac{1}{\tan B \tan C} + \frac{1}{\tan C \tan A} + \frac{1}{\tan A \tan B} = 1
$$

$$
\cot B \cot C + \cot C \cot A + \cot A \cot B = 1
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Sine of sum / difference | $\sin(A \pm B) = \sin A \cos B \pm \cos A \sin B$ | All real $A, B$ |
| Cosine of sum / difference | $\cos(A \pm B) = \cos A \cos B \mp \sin A \sin B$ | All real $A, B$ |
| Tangent of sum / difference | $\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A \tan B}$ | $A, B, A \pm B \neq (2k+1)\frac{\pi}{2}$ |
| Cotangent of sum / difference | $\cot(A \pm B) = \frac{\cot A \cot B \mp 1}{\cot B \pm \cot A}$ | $A, B, A \pm B \neq k\pi$ |
| Product of sines | $\sin(A+B)\sin(A-B) = \sin^2 A - \sin^2 B = \cos^2 B - \cos^2 A$ | All real $A, B$ |
| Product of cosines | $\cos(A+B)\cos(A-B) = \cos^2 A - \sin^2 B = \cos^2 B - \sin^2 A$ | All real $A, B$ |
| Tangent of $n$ angles | $\tan(A_1 + \dots + A_n) = \frac{s_1 - s_3 + s_5 - \dots}{1 - s_2 + s_4 - \dots}$ | Denominator $\neq 0$, all $\tan A_i$ defined |
| $45^\circ$ complement identity | $(1 + \tan A)(1 + \tan B) = 2$ | $A + B = 45^\circ$, $A, B \neq (2k+1)90^\circ$ |
| $A, 2A, 3A$ tangent identity | $\tan 3A \tan 2A \tan A = \tan 3A - \tan 2A - \tan A$ | $A, 2A, 3A \neq (2k+1)\frac{\pi}{2}$ |

---

## Common Mistakes and JEE Traps

1. **Distributing $\sin$ or $\cos$ over addition:**
   - **Wrong:** $\sin(A + B) = \sin A + \sin B$
   - **Right:** $\sin(A + B) = \sin A \cos B + \cos A \sin B$

2. **Mixing up the sign in $\cos(A \pm B)$:**
   - **Wrong:** $\cos(A + B) = \cos A \cos B + \sin A \sin B$
   - **Right:** $\cos(A + B) = \cos A \cos B - \sin A \sin B$ (the sign flips for cosine).

3. **Confusing the two difference-of-squares product identities:**
   - **Wrong:** $\cos(A + B)\cos(A - B) = \cos^2 A - \cos^2 B$
   - **Right:** $\cos(A + B)\cos(A - B) = \cos^2 A - \sin^2 B = \cos^2 B - \sin^2 A$ (one is $\cos^2$, the other is $\sin^2$!).

4. **Ignoring domain restrictions when using $\tan(A + B)$:**
   - **Wrong:** Applying $\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A \tan B}$ blindly when $A + B = 90^\circ$.
   - **Right:** When $A + B = 90^\circ$, $\tan(A + B)$ is undefined and $1 - \tan A \tan B = 0$ (meaning $\tan A \tan B = 1$).

---

## Quick Check (Try It Yourself)

1. Evaluate $\cos 75^\circ \cos 15^\circ + \sin 75^\circ \sin 15^\circ$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\cos(A - B) = \cos A \cos B + \sin A \sin B$ with $A = 75^\circ$ and $B = 15^\circ$:

$$\cos 75^\circ \cos 15^\circ + \sin 75^\circ \sin 15^\circ = \cos(75^\circ - 15^\circ) = \cos 60^\circ = \frac{1}{2}$$

</details>

2. If $A + B = 45^\circ$, find the value of $(1 + \tan A)(1 + \tan B) + 3$.

<details>
<summary>Show Answer & Explanation</summary>

Since $A + B = 45^\circ$, we know $(1 + \tan A)(1 + \tan B) = 2$. Therefore:

$$(1 + \tan A)(1 + \tan B) + 3 = 2 + 3 = 5$$

</details>

3. Simplify $\sin^2(A + B) - \sin^2(A - B)$ using the product identity.

<details>
<summary>Show Answer & Explanation</summary>

Apply $\sin^2 X - \sin^2 Y = \sin(X + Y)\sin(X - Y)$ with $X = A + B$ and $Y = A - B$:

$$X + Y = (A + B) + (A - B) = 2A$$

$$X - Y = (A + B) - (A - B) = 2B$$

Therefore:

$$\sin^2(A + B) - \sin^2(A - B) = \sin 2A \sin 2B$$

</details>

