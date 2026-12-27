# Transformation Formulae Between Products and Sums

## Introduction

In JEE Mathematics, you frequently encounter expressions where trigonometric functions are multiplied together such as $\sin 132^\circ \sin 12^\circ$ or $\tan 6^\circ \tan 42^\circ \tan 66^\circ \tan 78^\circ$ or where several sines and cosines are added together such as $\sin 50^\circ - \sin 70^\circ + \sin 10^\circ$. Neither standard angle values nor basic identities alone can simplify these directly. **Transformation formulae** act as a two-way bridge between **products** and **sums (or differences)** of sines and cosines.

Think of these formulae like factoring and expanding in algebra:
- **Product-to-Sum/Difference** is like *expanding* a product into separate terms so that angles combine into standard values (like $60^\circ$, $90^\circ$, or $120^\circ$) or cancel in telescoping sums.
- **Sum/Difference-to-Product** is like *factoring* a sum into a product so that common factors appear in numerators and denominators, or so an equation becomes zero when one of its factors is zero.

**Prerequisites:** You should be comfortable with the four compound angle identities:
- $\sin(A + B) = \sin A \cos B + \cos A \sin B$
- $\sin(A - B) = \sin A \cos B - \cos A \sin B$
- $\cos(A + B) = \cos A \cos B - \sin A \sin B$
- $\cos(A - B) = \cos A \cos B + \sin A \sin B$

```mermaid
flowchart LR
    A["Product of sines/cosines<br/>(e.g., 2 sin A cos B)"] -->|"Product-to-Sum/Difference<br/>(Expand)"| B["Sum or difference of sines/cosines<br/>(e.g., sin(A+B) + sin(A-B))"]
    B -->|"Sum/Difference-to-Product<br/>(Factor)"| A
```

---

## Product-to-Sum and Product-to-Difference Formulae

When two trigonometric ratios are multiplied, we cannot directly evaluate non-standard angles like $12^\circ$ or $132^\circ$. By adding or subtracting the compound angle expansions, we isolate the product term and rewrite it as a sum or difference of two sines or cosines with angles $A + B$ and $A - B$.

### Formulae and Step-by-Step Derivation

Start from the four compound angle identities:

$$
\sin(A + B) = \sin A \cos B + \cos A \sin B \quad \text{--- (1)}
$$

$$
\sin(A - B) = \sin A \cos B - \cos A \sin B \quad \text{--- (2)}
$$

$$
\cos(A + B) = \cos A \cos B - \sin A \sin B \quad \text{--- (3)}
$$

$$
\cos(A - B) = \cos A \cos B + \sin A \sin B \quad \text{--- (4)}
$$

1. **Adding (1) and (2):** The $\cos A \sin B$ terms cancel out, giving:

$$
2\sin A \cos B = \sin(A + B) + \sin(A - B)
$$

2. **Subtracting (2) from (1):** The $\sin A \cos B$ terms cancel out, giving:

$$
2\cos A \sin B = \sin(A + B) - \sin(A - B)
$$

3. **Adding (3) and (4):** The $\sin A \sin B$ terms cancel out, giving:

$$
2\cos A \cos B = \cos(A + B) + \cos(A - B)
$$

4. **Subtracting (3) from (4):** The $\cos A \cos B$ terms cancel out, giving:

$$
2\sin A \sin B = \cos(A - B) - \cos(A + B)
$$

Notice the order in the fourth formula: it is $\cos(A - B) - \cos(A + B)$, **not** $\cos(A + B) - \cos(A - B)$. Because $\cos(A+B)$ has a minus sign before $\sin A \sin B$, subtracting $\cos(A+B)$ from $\cos(A-B)$ makes the $\sin A \sin B$ term positive.

All four identities hold for all real angles $A, B \in \mathbb{R}$.

---

### Example 1: Evaluating a Product of Two Sines (Easy)

Find the value of $\sin(132^\circ)\sin(12^\circ)$.

**Idea / Strategy:** Multiply and divide by $2$ to match the $2\sin A \sin B$ form, then apply $2\sin A \sin B = \cos(A - B) - \cos(A + B)$ to turn the non-standard angles $132^\circ$ and $12^\circ$ into $120^\circ$ and $144^\circ$.

**Step 1:** Rewrite the expression with a factor of $2$:

$$
\sin 132^\circ \sin 12^\circ = \frac{1}{2}\left(2\sin 132^\circ \sin 12^\circ\right)
$$

**Step 2:** Apply $2\sin A \sin B = \cos(A - B) - \cos(A + B)$ with $A = 132^\circ$ and $B = 12^\circ$:

$$
= \frac{1}{2}\left[\cos(132^\circ - 12^\circ) - \cos(132^\circ + 12^\circ)\right]
$$

$$
= \frac{1}{2}\left[\cos 120^\circ - \cos 144^\circ\right]
$$

**Step 3:** Reduce both angles using allied angle identities ($\cos 120^\circ = -\frac{1}{2}$ and $\cos 144^\circ = \cos(180^\circ - 36^\circ) = -\cos 36^\circ$):

$$
= \frac{1}{2}\left[-\frac{1}{2} - (-\cos 36^\circ)\right] = \frac{1}{2}\left[\cos 36^\circ - \frac{1}{2}\right]
$$

**Step 4:** Substitute the standard value $\cos 36^\circ = \frac{\sqrt{5} + 1}{4}$:

$$
= \frac{1}{2}\left[\frac{\sqrt{5} + 1}{4} - \frac{1}{2}\right] = \frac{1}{2}\left[\frac{\sqrt{5} + 1 - 2}{4}\right] = \frac{\sqrt{5} - 1}{8}
$$

---

### Example 2: Simplifying a Sum of Cosine Products (Medium)

Find the value of $\cos 20^\circ \cos 100^\circ + \cos 100^\circ \cos 140^\circ - \cos 140^\circ \cos 200^\circ$.

**Idea / Strategy:** Multiply and divide the entire expression by $2$ so every term becomes $2\cos A \cos B$, then expand each product into sums of cosines and look for cancellations.

**Step 1:** Introduce a factor of $\frac{1}{2}$ outside and $2$ inside:

$$
E = \frac{1}{2}\left[2\cos 100^\circ \cos 20^\circ + 2\cos 140^\circ \cos 100^\circ - 2\cos 200^\circ \cos 140^\circ\right]
$$

**Step 2:** Apply $2\cos A \cos B = \cos(A + B) + \cos(A - B)$ to each of the three terms:

$$
E = \frac{1}{2}\left[(\cos 120^\circ + \cos 80^\circ) + (\cos 240^\circ + \cos 40^\circ) - (\cos 340^\circ + \cos 60^\circ)\right]
$$

**Step 3:** Substitute the known values $\cos 120^\circ = -\frac{1}{2}$, $\cos 240^\circ = -\frac{1}{2}$, $\cos 60^\circ = \frac{1}{2}$, and reduce $\cos 340^\circ = \cos(360^\circ - 20^\circ) = \cos 20^\circ$:

$$
E = \frac{1}{2}\left[-\frac{1}{2} + \cos 80^\circ - \frac{1}{2} + \cos 40^\circ - \cos 20^\circ - \frac{1}{2}\right]
$$

$$
E = \frac{1}{2}\left[-\frac{3}{2} + (\cos 80^\circ + \cos 40^\circ) - \cos 20^\circ\right]
$$

**Step 4:** Apply $\cos C + \cos D = 2\cos\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$ to $\cos 80^\circ + \cos 40^\circ$:

$$
\cos 80^\circ + \cos 40^\circ = 2\cos 60^\circ \cos 20^\circ = 2\left(\frac{1}{2}\right)\cos 20^\circ = \cos 20^\circ
$$

**Step 5:** Substitute back to cancel $\cos 20^\circ$:

$$
E = \frac{1}{2}\left[-\frac{3}{2} + \cos 20^\circ - \cos 20^\circ\right] = -\frac{3}{4}
$$

---

### Example 3: Four-Term Tangent Product Identity (JEE Level)

Prove that $\tan 6^\circ \tan 42^\circ \tan 66^\circ \tan 78^\circ = 1$.

**Idea / Strategy:** Convert all tangents into sines and cosines, pair the angles whose sums or differences yield standard angles ($66^\circ \pm 6^\circ$ gives $72^\circ$ and $60^\circ$; $78^\circ \pm 42^\circ$ gives $120^\circ$ and $36^\circ$), and apply product-to-sum/difference formulae.

**Step 1:** Write the left-hand side in terms of sine and cosine, grouping $(66^\circ, 6^\circ)$ and $(78^\circ, 42^\circ)$:

$$
\text{L.H.S.} = \frac{\sin 6^\circ \sin 66^\circ}{\cos 6^\circ \cos 66^\circ} \times \frac{\sin 42^\circ \sin 78^\circ}{\cos 42^\circ \cos 78^\circ}
$$

(Since none of $6^\circ, 42^\circ, 66^\circ, 78^\circ$ is an odd multiple of $90^\circ$, all denominators are non-zero.)

**Step 2:** Multiply numerator and denominator of each fraction by $2$:

$$
\text{L.H.S.} = \frac{2\sin 66^\circ \sin 6^\circ}{2\cos 66^\circ \cos 6^\circ} \times \frac{2\sin 78^\circ \sin 42^\circ}{2\cos 78^\circ \cos 42^\circ}
$$

**Step 3:** Apply $2\sin A \sin B = \cos(A - B) - \cos(A + B)$ and $2\cos A \cos B = \cos(A + B) + \cos(A - B)$:

$$
\text{L.H.S.} = \frac{\cos 60^\circ - \cos 72^\circ}{\cos 72^\circ + \cos 60^\circ} \times \frac{\cos 36^\circ - \cos 120^\circ}{\cos 120^\circ + \cos 36^\circ}
$$

**Step 4:** Substitute standard values: $\cos 60^\circ = \frac{1}{2}$, $\cos 72^\circ = \sin 18^\circ = \frac{\sqrt{5}-1}{4}$, $\cos 36^\circ = \frac{\sqrt{5}+1}{4}$, and $\cos 120^\circ = -\frac{1}{2}$:

$$
\text{L.H.S.} = \frac{\frac{1}{2} - \frac{\sqrt{5}-1}{4}}{\frac{1}{2} + \frac{\sqrt{5}-1}{4}} \times \frac{\frac{\sqrt{5}+1}{4} - \left(-\frac{1}{2}\right)}{\frac{\sqrt{5}+1}{4} + \left(-\frac{1}{2}\right)}
$$

**Step 5:** Simplify each fraction:

$$
\text{L.H.S.} = \frac{\frac{2 - \sqrt{5} + 1}{4}}{\frac{2 + \sqrt{5} - 1}{4}} \times \frac{\frac{\sqrt{5} + 1 + 2}{4}}{\frac{\sqrt{5} + 1 - 2}{4}} = \frac{3 - \sqrt{5}}{\sqrt{5} + 1} \times \frac{3 + \sqrt{5}}{\sqrt{5} - 1}
$$

$$
\text{L.H.S.} = \frac{3^2 - (\sqrt{5})^2}{(\sqrt{5})^2 - 1^2} = \frac{9 - 5}{5 - 1} = \frac{4}{4} = 1 = \text{R.H.S.}
$$

---

## Sum and Difference to Product Formulae

When two sines or two cosines are added or subtracted, we often want to factor the expression into a product. This is especially useful when simplifying fractions (so a common factor cancels) or when solving equations (so we can set each factor to zero).

![Geometric diagram illustrating sum-to-product identities for sine and cosine on a circle](content/jee/mathematics/trigonometric-equations/assets/sum-to-product-identities.webp)
*Figure: Geometric visualization of how the sum and difference of sines and cosines relate to half-sum and half-difference angles.*

### Derivation of Sum and Difference to Product Formulae

We obtain these directly by reversing the four product-to-sum/difference formulae. Let:

![Proof without words of the sum-and-difference-to-product cosine identity using an isosceles triangle](assets/visual-proof-cosine-sum-to-product.webp)
*Figure: Visual proof of the cosine sum-to-product identity using an isosceles triangle construction.*

$$
A + B = C \quad \text{and} \quad A - B = D
$$

Adding and subtracting these two equations gives:

$$
A = \frac{C + D}{2} \quad \text{and} \quad B = \frac{C - D}{2}
$$

Substituting $A$, $B$, $A + B = C$, and $A - B = D$ into our four product-to-sum/difference identities yields:

1. **Sum of sines:**

$$
\sin C + \sin D = 2\sin\left(\frac{C + D}{2}\right)\cos\left(\frac{C - D}{2}\right)
$$

2. **Difference of sines:**

$$
\sin C - \sin D = 2\cos\left(\frac{C + D}{2}\right)\sin\left(\frac{C - D}{2}\right)
$$

3. **Sum of cosines:**

$$
\cos C + \cos D = 2\cos\left(\frac{C + D}{2}\right)\cos\left(\frac{C - D}{2}\right)
$$

4. **Difference of cosines:**

$$
\cos C - \cos D = 2\sin\left(\frac{C + D}{2}\right)\sin\left(\frac{D - C}{2}\right) = -2\sin\left(\frac{C + D}{2}\right)\sin\left(\frac{C - D}{2}\right)
$$

Pay close attention to the fourth formula: the second sine has $\frac{D - C}{2}$ (reversed order) when written with a $+2$ coefficient, or $\frac{C - D}{2}$ with a $-2$ coefficient.

All four identities hold for all real angles $C, D \in \mathbb{R}$.

---

### Example 4: Proving a Three-Term Sine Identity (Easy)

Prove that $\sin 50^\circ - \sin 70^\circ + \sin 10^\circ = 0$.

**Idea / Strategy:** Apply the $\sin C - \sin D$ formula to the first two terms because $\frac{50^\circ + 70^\circ}{2} = 60^\circ$ is a standard angle, and $\frac{50^\circ - 70^\circ}{2} = -10^\circ$ matches the third term.

**Step 1:** Apply $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ to $\sin 50^\circ - \sin 70^\circ$:

$$
\text{L.H.S.} = 2\cos\left(\frac{50^\circ + 70^\circ}{2}\right)\sin\left(\frac{50^\circ - 70^\circ}{2}\right) + \sin 10^\circ
$$

$$
= 2\cos 60^\circ \sin(-10^\circ) + \sin 10^\circ
$$

**Step 2:** Use $\cos 60^\circ = \frac{1}{2}$ and $\sin(-10^\circ) = -\sin 10^\circ$:

$$
= 2 \times \frac{1}{2} \times (-\sin 10^\circ) + \sin 10^\circ = -\sin 10^\circ + \sin 10^\circ = 0 = \text{R.H.S.}
$$

---

### Example 5: Evaluating a Cosine Sum with a Radical Coefficient (Easy)

Prove that $\cos 20^\circ + \cos 80^\circ - \sqrt{3}\cos 50^\circ = 0$.

**Idea / Strategy:** Combine $\cos 20^\circ + \cos 80^\circ$ using $\cos C + \cos D$, since their average angle is $50^\circ$ and half-difference is $30^\circ$, which produces $\frac{\sqrt{3}}{2}$.

**Step 1:** Apply $\cos C + \cos D = 2\cos\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$ to $\cos 20^\circ + \cos 80^\circ$:

$$
\text{L.H.S.} = 2\cos\left(\frac{20^\circ + 80^\circ}{2}\right)\cos\left(\frac{20^\circ - 80^\circ}{2}\right) - \sqrt{3}\cos 50^\circ
$$

$$
= 2\cos 50^\circ \cos(-30^\circ) - \sqrt{3}\cos 50^\circ
$$

**Step 2:** Use $\cos(-30^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}$:

$$
= 2\cos 50^\circ \left(\frac{\sqrt{3}}{2}\right) - \sqrt{3}\cos 50^\circ = \sqrt{3}\cos 50^\circ - \sqrt{3}\cos 50^\circ = 0 = \text{R.H.S.}
$$

---

### Example 6: Mixing Sine and Cosine Before Factoring (Medium)

Prove that $\frac{\cos 20^\circ + \sin 10^\circ}{\cos 20^\circ - \sin 10^\circ} = \sqrt{3}\tan 40^\circ$.

**Idea / Strategy:** Sum-to-product formulae require *both* terms to be sines or *both* to be cosines. Convert $\cos 20^\circ$ to $\sin 70^\circ$ using complementary angles, then factor numerator and denominator.

**Step 1:** Replace $\cos 20^\circ$ with $\sin(90^\circ - 20^\circ) = \sin 70^\circ$:

$$
\text{L.H.S.} = \frac{\sin 70^\circ + \sin 10^\circ}{\sin 70^\circ - \sin 10^\circ}
$$

(Note that $\cos 20^\circ \neq \sin 10^\circ$, so the denominator is non-zero.)

**Step 2:** Apply $\sin C + \sin D$ in the numerator and $\sin C - \sin D$ in the denominator:

$$
\text{L.H.S.} = \frac{2\sin\left(\frac{70^\circ + 10^\circ}{2}\right)\cos\left(\frac{70^\circ - 10^\circ}{2}\right)}{2\cos\left(\frac{70^\circ + 10^\circ}{2}\right)\sin\left(\frac{70^\circ - 10^\circ}{2}\right)} = \frac{2\sin 40^\circ \cos 30^\circ}{2\cos 40^\circ \sin 30^\circ}
$$

**Step 3:** Simplify using $\frac{\sin 40^\circ}{\cos 40^\circ} = \tan 40^\circ$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$, and $\sin 30^\circ = \frac{1}{2}$:

$$
\text{L.H.S.} = \tan 40^\circ \times \frac{\sqrt{3}/2}{1/2} = \sqrt{3}\tan 40^\circ = \text{R.H.S.}
$$

---

### Example 7: Angles in Arithmetic Progression (Medium)

If three angles $A, B, C$ are in Arithmetic Progression (A.P.), find the value of $\frac{\sin A - \sin C}{\cos C - \cos A}$ (assuming the denominator is non-zero).

**Idea / Strategy:** Factor the numerator using $\sin C - \sin D$ and the denominator using $\cos C - \cos D$, cancel the common $\sin\left(\frac{A-C}{2}\right)$ factor, and use the A.P. condition $2B = A + C$.

**Step 1:** Since $A, B, C$ are in A.P.:

$$
2B = A + C \implies \frac{A + C}{2} = B
$$

**Step 2:** Apply $\sin A - \sin C = 2\cos\left(\frac{A+C}{2}\right)\sin\left(\frac{A-C}{2}\right)$ and $\cos C - \cos A = 2\sin\left(\frac{C+A}{2}\right)\sin\left(\frac{A-C}{2}\right)$:

$$
\frac{\sin A - \sin C}{\cos C - \cos A} = \frac{2\cos\left(\frac{A+C}{2}\right)\sin\left(\frac{A-C}{2}\right)}{2\sin\left(\frac{A+C}{2}\right)\sin\left(\frac{A-C}{2}\right)}
$$

**Step 3:** For $\cos C \neq \cos A$ (so $\sin\left(\frac{A-C}{2}\right) \neq 0$ and $\sin\left(\frac{A+C}{2}\right) \neq 0$), cancel $2\sin\left(\frac{A-C}{2}\right)$:

$$
= \cot\left(\frac{A + C}{2}\right) = \cot B
$$

---

### Example 8: Four-Term Sine Sum with Standard Values (JEE Level)

Evaluate $\sin 78^\circ - \sin 66^\circ - \sin 42^\circ + \sin 6^\circ$.

**Idea / Strategy:** Pair terms so that the half-sums and half-differences produce standard angles ($60^\circ, 30^\circ$) and multiples of $18^\circ$ or $36^\circ$. Pairing $(78^\circ, 42^\circ)$ gives $60^\circ$ and $18^\circ$; pairing $(66^\circ, 6^\circ)$ gives $36^\circ$ and $30^\circ$.

**Step 1:** Regroup the terms:

$$
E = (\sin 78^\circ - \sin 42^\circ) - (\sin 66^\circ - \sin 6^\circ)
$$

**Step 2:** Apply $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ to each pair:

$$
E = 2\cos\left(\frac{78^\circ + 42^\circ}{2}\right)\sin\left(\frac{78^\circ - 42^\circ}{2}\right) - 2\cos\left(\frac{66^\circ + 6^\circ}{2}\right)\sin\left(\frac{66^\circ - 6^\circ}{2}\right)
$$

$$
E = 2\cos 60^\circ \sin 18^\circ - 2\cos 36^\circ \sin 30^\circ
$$

**Step 3:** Substitute $\cos 60^\circ = \frac{1}{2}$ and $\sin 30^\circ = \frac{1}{2}$:

$$
E = 2\left(\frac{1}{2}\right)\sin 18^\circ - 2\cos 36^\circ\left(\frac{1}{2}\right) = \sin 18^\circ - \cos 36^\circ
$$

**Step 4:** Substitute $\sin 18^\circ = \frac{\sqrt{5}-1}{4}$ and $\cos 36^\circ = \frac{\sqrt{5}+1}{4}$:

$$
E = \frac{\sqrt{5} - 1}{4} - \frac{\sqrt{5} + 1}{4} = \frac{-2}{4} = -\frac{1}{2}
$$

---

## Multi-Term Identities and Strategic Grouping

When an expression has four or more terms, applying sum-to-product blindly can lead to messy angles. The key JEE skill is **strategic grouping**:
- **Match the average angle:** Group $(7A, A)$ and $(5A, 3A)$ because both have an average of $4A$.
- **Look for hidden symmetry:** In $\cos\alpha + \cos\beta + \cos\gamma + \cos(\alpha+\beta+\gamma)$, pairing $(\alpha, \beta)$ and $(\gamma, \alpha+\beta+\gamma)$ produces the *same* half-difference $\frac{\alpha+\beta}{2}$ in both pairs!
- **Mix product-to-sum and sum-to-product:** Sometimes you factor first, then expand (or vice versa) to reveal a common factor or telescoping cancellation.

---

### Example 9: Ratio of Four-Term Sine and Cosine Sums (Medium)

Prove that $\frac{\sin A + \sin 3A + \sin 5A + \sin 7A}{\cos A + \cos 3A + \cos 5A + \cos 7A} = \tan 4A$ (where the denominator is non-zero).

**Idea / Strategy:** Pair $(7A, A)$ and $(5A, 3A)$ in both numerator and denominator so that every pair yields a $4A$ angle, allowing $(\cos 3A + \cos A)$ to factor out and cancel.

**Step 1:** Regroup numerator and denominator:

$$
\text{L.H.S.} = \frac{(\sin 7A + \sin A) + (\sin 5A + \sin 3A)}{(\cos 7A + \cos A) + (\cos 5A + \cos 3A)}
$$

**Step 2:** Apply $\sin C + \sin D$ in the numerator and $\cos C + \cos D$ in the denominator:

$$
\text{L.H.S.} = \frac{2\sin 4A \cos 3A + 2\sin 4A \cos A}{2\cos 4A \cos 3A + 2\cos 4A \cos A}
$$

**Step 3:** Factor out $2\sin 4A$ from the numerator and $2\cos 4A$ from the denominator:

$$
\text{L.H.S.} = \frac{2\sin 4A (\cos 3A + \cos A)}{2\cos 4A (\cos 3A + \cos A)}
$$

**Step 4:** Provided $\cos 4A \neq 0$ and $\cos 3A + \cos A \neq 0$, cancel $2(\cos 3A + \cos A)$:

$$
\text{L.H.S.} = \frac{\sin 4A}{\cos 4A} = \tan 4A = \text{R.H.S.}
$$

---

### Example 10: Solving Simultaneous Sum Equations (Medium)

If $\cos\alpha + \cos\beta = \frac{1}{2}$ and $\sin\alpha + \sin\beta = \frac{1}{3}$, find the values of $\tan\left(\frac{\alpha+\beta}{2}\right)$, $\cos\left(\frac{\alpha+\beta}{2}\right)$, $\cos\left(\frac{\alpha-\beta}{2}\right)$, and $\tan\left(\frac{\alpha-\beta}{2}\right)$.

**Idea / Strategy:** Factor both equations using sum-to-product formulae. Both equations share the factor $\cos\left(\frac{\alpha-\beta}{2}\right)$, so dividing them immediately gives $\tan\left(\frac{\alpha+\beta}{2}\right)$. Squaring and adding the original equations gives $\cos(\alpha - \beta)$, which yields the half-difference ratios.

**Step 1:** Apply $\cos C + \cos D$ and $\sin C + \sin D$:

$$
2\cos\left(\frac{\alpha+\beta}{2}\right)\cos\left(\frac{\alpha-\beta}{2}\right) = \frac{1}{2} \quad \text{--- (1)}
$$

$$
2\sin\left(\frac{\alpha+\beta}{2}\right)\cos\left(\frac{\alpha-\beta}{2}\right) = \frac{1}{3} \quad \text{--- (2)}
$$

**Step 2:** Divide equation (2) by equation (1) (note $\cos\left(\frac{\alpha-\beta}{2}\right) \neq 0$ since the right-hand sides are non-zero):

$$
\tan\left(\frac{\alpha+\beta}{2}\right) = \frac{1/3}{1/2} = \frac{2}{3}
$$

**Step 3:** Find $\cos\left(\frac{\alpha+\beta}{2}\right)$ using $\sec^2\theta = 1 + \tan^2\theta$:

$$
\sec^2\left(\frac{\alpha+\beta}{2}\right) = 1 + \left(\frac{2}{3}\right)^2 = \frac{13}{9} \implies \cos\left(\frac{\alpha+\beta}{2}\right) = \pm\frac{3}{\sqrt{13}}
$$

**Step 4:** Square and add the original equations $\cos\alpha + \cos\beta = \frac{1}{2}$ and $\sin\alpha + \sin\beta = \frac{1}{3}$:

$$
(\cos\alpha + \cos\beta)^2 + (\sin\alpha + \sin\beta)^2 = \frac{1}{4} + \frac{1}{9} = \frac{13}{36}
$$

$$
(\cos^2\alpha + \sin^2\alpha) + (\cos^2\beta + \sin^2\beta) + 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta) = \frac{13}{36}
$$

$$
2 + 2\cos(\alpha - \beta) = \frac{13}{36} \implies \cos(\alpha - \beta) = \frac{13}{72} - 1 = -\frac{59}{72}
$$

**Step 5:** Use $1 + \cos(\alpha - \beta) = 2\cos^2\left(\frac{\alpha-\beta}{2}\right)$:

$$
2\cos^2\left(\frac{\alpha-\beta}{2}\right) = 1 - \frac{59}{72} = \frac{13}{72} \implies \cos^2\left(\frac{\alpha-\beta}{2}\right) = \frac{13}{144}
$$

$$
\cos\left(\frac{\alpha-\beta}{2}\right) = \pm\frac{\sqrt{13}}{12}
$$

**Step 6:** Find $\tan\left(\frac{\alpha-\beta}{2}\right)$ using $\tan^2\theta = \sec^2\theta - 1$:

$$
\tan^2\left(\frac{\alpha-\beta}{2}\right) = \frac{144}{13} - 1 = \frac{131}{13} \implies \tan\left(\frac{\alpha-\beta}{2}\right) = \pm\sqrt{\frac{131}{13}}
$$

---

### Example 11: Classic Four-Cosine Identity (JEE Level)

Prove that $\cos\alpha + \cos\beta + \cos\gamma + \cos(\alpha + \beta + \gamma) = 4\cos\left(\frac{\alpha + \beta}{2}\right)\cos\left(\frac{\beta + \gamma}{2}\right)\cos\left(\frac{\gamma + \alpha}{2}\right)$.

**Idea / Strategy:** Pair $(\cos\alpha + \cos\beta)$ and $(\cos\gamma + \cos(\alpha+\beta+\gamma))$ so that both pairs produce a common factor of $\cos\left(\frac{\alpha+\beta}{2}\right)$. Factor it out, then apply $\cos C + \cos D$ a second time.

**Step 1:** Group the first two terms and the last two terms, and apply $\cos C + \cos D = 2\cos\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$ to each pair:

$$
\text{L.H.S.} = \left(\cos\alpha + \cos\beta\right) + \left(\cos\gamma + \cos(\alpha + \beta + \gamma)\right)
$$

$$
= 2\cos\left(\frac{\alpha + \beta}{2}\right)\cos\left(\frac{\alpha - \beta}{2}\right) + 2\cos\left(\frac{\alpha + \beta + 2\gamma}{2}\right)\cos\left(\frac{\alpha + \beta}{2}\right)
$$

(Here we used $\cos\left(\frac{\gamma - (\alpha + \beta + \gamma)}{2}\right) = \cos\left(-\frac{\alpha+\beta}{2}\right) = \cos\left(\frac{\alpha+\beta}{2}\right)$.)

**Step 2:** Factor out $2\cos\left(\frac{\alpha + \beta}{2}\right)$:

$$
\text{L.H.S.} = 2\cos\left(\frac{\alpha + \beta}{2}\right)\left[\cos\left(\frac{\alpha - \beta}{2}\right) + \cos\left(\frac{\alpha + \beta + 2\gamma}{2}\right)\right]
$$

**Step 3:** Apply $\cos C + \cos D$ to the bracketed sum:
- Half-sum: $\frac{1}{2}\left(\frac{\alpha - \beta}{2} + \frac{\alpha + \beta + 2\gamma}{2}\right) = \frac{2\alpha + 2\gamma}{4} = \frac{\gamma + \alpha}{2}$
- Half-difference: $\frac{1}{2}\left(\frac{\alpha + \beta + 2\gamma}{2} - \frac{\alpha - \beta}{2}\right) = \frac{2\beta + 2\gamma}{4} = \frac{\beta + \gamma}{2}$

$$
\text{L.H.S.} = 2\cos\left(\frac{\alpha + \beta}{2}\right) \times 2\cos\left(\frac{\gamma + \alpha}{2}\right)\cos\left(\frac{\beta + \gamma}{2}\right)
$$

$$
= 4\cos\left(\frac{\alpha + \beta}{2}\right)\cos\left(\frac{\beta + \gamma}{2}\right)\cos\left(\frac{\gamma + \alpha}{2}\right) = \text{R.H.S.}
$$

---

### Example 12: Combining Sum-to-Product and Product-to-Sum (JEE Level)

Find the value of $\cos 20^\circ + \cos 40^\circ + \cos 60^\circ - 4\cos 10^\circ \cos 20^\circ \cos 30^\circ$.

**Idea / Strategy:** Factor $\cos 20^\circ + \cos 40^\circ$ into $2\cos 30^\circ \cos 10^\circ$, rewrite $\cos 60^\circ = 2\cos^2 30^\circ - 1$, factor out $2\cos 30^\circ$, and watch the remaining sum convert back into a product that cancels the last term.

**Step 1:** Apply $\cos C + \cos D$ to $\cos 20^\circ + \cos 40^\circ$ and write $\cos 60^\circ = 2\cos^2 30^\circ - 1$:

$$
E = 2\cos 30^\circ \cos 10^\circ + 2\cos^2 30^\circ - 1 - 4\cos 10^\circ \cos 20^\circ \cos 30^\circ
$$

**Step 2:** Factor $2\cos 30^\circ$ from the first two terms:

$$
E = 2\cos 30^\circ\left(\cos 10^\circ + \cos 30^\circ\right) - 1 - 4\cos 10^\circ \cos 20^\circ \cos 30^\circ
$$

**Step 3:** Apply $\cos C + \cos D$ to $\cos 10^\circ + \cos 30^\circ = 2\cos 20^\circ \cos 10^\circ$:

$$
E = 2\cos 30^\circ\left(2\cos 20^\circ \cos 10^\circ\right) - 1 - 4\cos 10^\circ \cos 20^\circ \cos 30^\circ
$$

$$
E = 4\cos 10^\circ \cos 20^\circ \cos 30^\circ - 1 - 4\cos 10^\circ \cos 20^\circ \cos 30^\circ = -1
$$

---

### Example 13: Cosecant Sum Using Transformation Formulae (JEE Level)

Find the value of $\csc 10^\circ + \csc 50^\circ - \csc 70^\circ$.

**Idea / Strategy:** Convert cosecants into cosines of complementary angles ($10^\circ \to 80^\circ$, $50^\circ \to 40^\circ$, $70^\circ \to 20^\circ$), take a common denominator $\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{1}{8}$, and simplify the numerator using transformation formulae.

**Step 1:** Rewrite in terms of sine, then complementary cosines:

$$
E = \frac{1}{\sin 10^\circ} + \frac{1}{\sin 50^\circ} - \frac{1}{\sin 70^\circ} = \frac{1}{\cos 80^\circ} + \frac{1}{\cos 40^\circ} - \frac{1}{\cos 20^\circ}
$$

**Step 2:** Combine over the common denominator $\cos 20^\circ \cos 40^\circ \cos 80^\circ$:

$$
E = \frac{\cos 20^\circ \cos 40^\circ + \cos 20^\circ \cos 80^\circ - \cos 40^\circ \cos 80^\circ}{\cos 20^\circ \cos 40^\circ \cos 80^\circ}
$$

**Step 3:** Recall the continued cosine product $\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{\sin(2^3 \times 20^\circ)}{2^3 \sin 20^\circ} = \frac{\sin 160^\circ}{8\sin 20^\circ} = \frac{1}{8}$. Thus:

$$
E = 8\left[\cos 20^\circ(\cos 40^\circ + \cos 80^\circ) - \cos 40^\circ \cos 80^\circ\right]
$$

**Step 4:** Apply $\cos 40^\circ + \cos 80^\circ = 2\cos 60^\circ \cos 20^\circ = \cos 20^\circ$:

$$
E = 8\left[\cos^2 20^\circ - \cos 40^\circ \cos 80^\circ\right] = 4\left[2\cos^2 20^\circ - 2\cos 40^\circ \cos 80^\circ\right]
$$

**Step 5:** Use $2\cos^2 20^\circ = 1 + \cos 40^\circ$ and $2\cos 40^\circ \cos 80^\circ = \cos 120^\circ + \cos 40^\circ$:

$$
E = 4\left[(1 + \cos 40^\circ) - (\cos 120^\circ + \cos 40^\circ)\right] = 4\left[1 - \left(-\frac{1}{2}\right)\right] = 4 \times \frac{3}{2} = 6
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Product-to-Sum (sin, cos) | $2\sin A \cos B = \sin(A + B) + \sin(A - B)$ | All $A, B \in \mathbb{R}$ |
| Product-to-Difference (cos, sin) | $2\cos A \sin B = \sin(A + B) - \sin(A - B)$ | All $A, B \in \mathbb{R}$ |
| Product-to-Sum (cos, cos) | $2\cos A \cos B = \cos(A + B) + \cos(A - B)$ | All $A, B \in \mathbb{R}$ |
| Product-to-Difference (sin, sin) | $2\sin A \sin B = \cos(A - B) - \cos(A + B)$ | All $A, B \in \mathbb{R}$ |
| Sum-to-Product (sin + sin) | $\sin C + \sin D = 2\sin\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$ | All $C, D \in \mathbb{R}$ |
| Difference-to-Product (sin - sin) | $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ | All $C, D \in \mathbb{R}$ |
| Sum-to-Product (cos + cos) | $\cos C + \cos D = 2\cos\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$ | All $C, D \in \mathbb{R}$ |
| Difference-to-Product (cos - cos) | $\cos C - \cos D = 2\sin\left(\frac{C+D}{2}\right)\sin\left(\frac{D-C}{2}\right)$ | All $C, D \in \mathbb{R}$ |

---

## Common Mistakes and JEE Traps

1. **Reversing the order in $2\sin A \sin B$ and $\cos C - \cos D$:**
   - **Wrong:** Writing $2\sin A \sin B = \cos(A + B) - \cos(A - B)$ or $\cos C - \cos D = 2\sin\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$.
   - **Right:** Always check with $A = B$ or $C = 0, D = \frac{\pi}{2}$: $2\sin A \sin B = \cos(A - B) - \cos(A + B)$ and $\cos C - \cos D = 2\sin\left(\frac{C+D}{2}\right)\sin\left(\frac{D-C}{2}\right)$.

2. **Forgetting the factor of $2$:**
   - **Wrong:** Expanding $\sin A \cos B$ as $\sin(A+B) + \sin(A-B)$ without dividing by $2$, or factoring $\sin C + \sin D$ without the leading $2$.
   - **Right:** Always multiply and divide by $2$ before applying product-to-sum, and always keep the leading $2$ in sum-to-product.

3. **Applying Sum-to-Product to mixed functions:**
   - **Wrong:** Trying to factor $\cos 20^\circ + \sin 10^\circ$ directly as $2\cos 15^\circ \sin 5^\circ$.
   - **Right:** First convert one function using complementary angles ($\cos 20^\circ = \sin 70^\circ$), then apply $\sin C + \sin D$.

4. **Cancelling a factor without checking if it can be zero:**
   - **Wrong:** Cancelling $\sin\left(\frac{A-C}{2}\right)$ in $\frac{\sin A - \sin C}{\cos C - \cos A}$ for all $A, C$.
   - **Right:** Cancellation is valid only when $\sin\left(\frac{A-C}{2}\right) \neq 0$ (and $\sin\left(\frac{A+C}{2}\right) \neq 0$).

---

## Quick Check (Try It Yourself)

1. Evaluate $\cos 75^\circ \cos 15^\circ$.

<details>
<summary>Show Answer & Explanation</summary>

Multiply and divide by $2$, then apply $2\cos A \cos B = \cos(A+B) + \cos(A-B)$:

$$
\cos 75^\circ \cos 15^\circ = \frac{1}{2}\left(2\cos 75^\circ \cos 15^\circ\right) = \frac{1}{2}\left[\cos(75^\circ + 15^\circ) + \cos(75^\circ - 15^\circ)\right]
$$

$$
= \frac{1}{2}\left[\cos 90^\circ + \cos 60^\circ\right] = \frac{1}{2}\left[0 + \frac{1}{2}\right] = \frac{1}{4}
$$

</details>

2. Simplify $\frac{\sin 7A - \sin A}{\cos 7A + \cos A}$ (where $\cos 4A \neq 0$ and $\cos 3A \neq 0$).

<details>
<summary>Show Answer & Explanation</summary>

Apply $\sin C - \sin D$ in the numerator and $\cos C + \cos D$ in the denominator:

$$
\frac{\sin 7A - \sin A}{\cos 7A + \cos A} = \frac{2\cos\left(\frac{7A + A}{2}\right)\sin\left(\frac{7A - A}{2}\right)}{2\cos\left(\frac{7A + A}{2}\right)\cos\left(\frac{7A - A}{2}\right)} = \frac{2\cos 4A \sin 3A}{2\cos 4A \cos 3A} = \tan 3A
$$

</details>

3. Find the value of $\cos 10^\circ + \cos 110^\circ + \cos 130^\circ$.

<details>
<summary>Show Answer & Explanation</summary>

Group $\cos 110^\circ + \cos 130^\circ$ first because $\frac{110^\circ + 130^\circ}{2} = 120^\circ$ (a standard angle):

$$
\cos 10^\circ + (\cos 110^\circ + \cos 130^\circ) = \cos 10^\circ + 2\cos\left(\frac{110^\circ + 130^\circ}{2}\right)\cos\left(\frac{110^\circ - 130^\circ}{2}\right)
$$

$$
= \cos 10^\circ + 2\cos 120^\circ \cos(-10^\circ) = \cos 10^\circ + 2\left(-\frac{1}{2}\right)\cos 10^\circ = \cos 10^\circ - \cos 10^\circ = 0
$$

</details>

