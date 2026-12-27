---
deckId: "jee-mathematics-trigonometric-ratios-identities-compound-angles-deck-01"
lessonId: "jee-mathematics-trigonometric-ratios-identities-compound-angles"
title: "Compound Angles and Sum of Multiple Angles"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
description: "Master compound angle formulas for sine, cosine, and tangent, geometric proofs, product identities, and multiple-angle transformations for JEE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [compound-angles, definitions, fundamentals]
- **Source:** lesson notes (Introduction)

**Front:**
Define what a compound angle is in trigonometry and give two standard examples of compound angles derived from standard angles.

**Hint:**
Think of angles formed by combining two or more individual angles through algebraic addition or subtraction.

**Solution:**
**Answer:**
1. A compound angle is formed by the algebraic sum or difference of two or more individual angles (e.g., $A \pm B$ or $A + B + C$).
2. Examples include $15^\circ = 45^\circ - 30^\circ$ and $75^\circ = 45^\circ + 30^\circ$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [non-additivity, trigonometric-functions, definitions]
- **Source:** lesson notes (Non-Additivity of Trigonometric Functions)

**Front:**
Why are trigonometric functions classified as non-linear operators regarding addition, and what numerical counterexample demonstrates this?

**Hint:**
Test whether $\sin(A+B)$ equals $\sin A + \sin B$ using $60^\circ$ and $30^\circ$.

**Solution:**
**Answer:**
1. Trigonometric functions do not distribute over addition ($\sin(A+B) \neq \sin A + \sin B$).
2. Counterexample: $\sin(60^\circ + 30^\circ) = \sin 90^\circ = 1$, whereas $\sin 60^\circ + \sin 30^\circ = \frac{\sqrt{3}+1}{2} \approx 1.366 \neq 1$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [domain-restrictions, tangent, compound-angles]
- **Source:** lesson notes (Tangent and Cotangent of Compound Angles)

**Front:**
What are the fundamental domain restrictions when applying the compound angle formula for tangent, $\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A \tan B}$?

**Hint:**
Consider where tangent is undefined and where the denominator becomes zero.

**Solution:**
**Answer:**
1. The individual angles $A$, $B$, and their combination $A \pm B$ must not be odd multiples of $\frac{\pi}{2}$ (i.e., $\neq (2k+1)\frac{\pi}{2}$).
2. The denominator $1 \mp \tan A \tan B$ must not equal zero (i.e., $\tan A \tan B \neq 1$).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [sine, compound-angles, formulas]
- **Source:** lesson notes (Fundamental Compound Angle Formulas)

**Front:**
State the compound angle expansion formula for $\sin(A + B)$ and $\sin(A - B)$.

**Hint:**
Sine mixes sine and cosine, and the sign between the two terms matches the sign inside the angle.

**Solution:**
**Answer:**
1. $\sin(A + B) = \sin A \cos B + \cos A \sin B$.
2. $\sin(A - B) = \sin A \cos B - \cos A \sin B$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cosine, compound-angles, formulas]
- **Source:** lesson notes (Fundamental Compound Angle Formulas)

**Front:**
State the compound angle expansion formula for $\cos(A + B)$ and $\cos(A - B)$.

**Hint:**
Cosine groups like terms ($\cos\cos$ and $\sin\sin$), and the sign between terms is opposite to the sign inside.

**Solution:**
**Answer:**
1. $\cos(A + B) = \cos A \cos B - \sin A \sin B$.
2. $\cos(A - B) = \cos A \cos B + \sin A \sin B$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tangent, compound-angles, formulas]
- **Source:** lesson notes (Tangent and Cotangent of Compound Angles)

**Front:**
State the compound angle formula for $\tan(A + B)$ and $\tan(A - B)$ in terms of $\tan A$ and $\tan B$.

**Hint:**
Express tangent as sine over cosine of the compound angle and divide numerator and denominator by $\cos A \cos B$.

**Solution:**
**Answer:**
1. $\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A \tan B}$.
2. $\tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A \tan B}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [product-identities, sine, cosine, formulas]
- **Source:** lesson notes (Product Identities)

**Front:**
State the product-to-difference identities for $\sin(A + B)\sin(A - B)$ and $\cos(A + B)\cos(A - B)$.

**Hint:**
Expand both products using sum/difference formulas and simplify using $\sin^2\theta + \cos^2\theta = 1$.

**Solution:**
**Answer:**
1. $\sin(A + B)\sin(A - B) = \sin^2 A - \sin^2 B = \cos^2 B - \cos^2 A$.
2. $\cos(A + B)\cos(A - B) = \cos^2 A - \sin^2 B = \cos^2 B - \sin^2 A$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [triple-angle, tangent, special-identities]
- **Source:** lesson notes (Tangent and Cotangent of Compound Angles)

**Front:**
State the special tangent product identity linking three angles $A$, $2A$, and $3A$.

**Hint:**
Write $3A = A + 2A$ and expand $\tan(A + 2A)$.

**Solution:**
**Answer:**
1. $\tan 3A \tan 2A \tan A = \tan 3A - \tan 2A - \tan A$.
2. Valid whenever all individual tangents are defined and denominators are non-zero.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [sine, difference-formula, derivations]
- **Source:** lesson notes (Deriving the Difference and Cosine Compound Angle Formulas)

**Front:**
Outline the derivation steps for obtaining $\sin(A - B)$ from the known formula of $\sin(A + B)$.

**Hint:**
Use allied angle substitution by replacing $B$ with $-B$.

**Solution:**
**Answer:**
1. Start with $\sin(A + B) = \sin A \cos B + \cos A \sin B$.
2. Substitute $-B$ for $B$ to get $\sin(A - B) = \sin(A + (-B))$.
3. Apply $\cos(-B) = \cos B$ and $\sin(-B) = -\sin B$ to obtain $\sin A \cos B - \cos A \sin B$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [tangent, angle-sum, derivations]
- **Source:** lesson notes (Deriving $\tan(A \pm B)$ and $\cot(A \pm B)$)

**Front:**
Outline the algebraic derivation of $\tan(A + B)$ from the fundamental sine and cosine compound angle formulas.

**Hint:**
Write $\tan(A+B)$ as $\frac{\sin(A+B)}{\cos(A+B)}$ and divide numerator and denominator by $\cos A \cos B$.

**Solution:**
**Answer:**
1. Write $\tan(A+B) = \frac{\sin A \cos B + \cos A \sin B}{\cos A \cos B - \sin A \sin B}$.
2. Divide every term in the numerator and denominator by $\cos A \cos B$.
3. Simplify each fraction into tangent terms to yield $\frac{\tan A + \tan B}{1 - \tan A \tan B}$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [exact-values, sine, compound-angles]
- **Source:** lesson notes (Example 2)

**Front:**
Calculate the exact value of $\sin 15^\circ$ using compound angle formulas.

**Hint:**
Express $15^\circ$ as $45^\circ - 30^\circ$ and apply $\sin(A - B)$.

**Solution:**
**Answer:**
1. Write $\sin 15^\circ = \sin(45^\circ - 30^\circ)$.
2. Expand: $\sin 45^\circ \cos 30^\circ - \cos 45^\circ \sin 30^\circ$.
3. Substitute values: $\left(\frac{1}{\sqrt{2}}\right)\left(\frac{\sqrt{3}}{2}\right) - \left(\frac{1}{\sqrt{2}}\right)\left(\frac{1}{2}\right) = \frac{\sqrt{3} - 1}{2\sqrt{2}}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [complementary-angles, tangent, product]
- **Source:** lesson notes (Example 6)

**Front:**
Evaluate the expression $(1 + \tan 20^\circ)(1 + \tan 25^\circ)$ without using a calculator.

**Hint:**
Notice that $20^\circ + 25^\circ = 45^\circ$ and apply the complementary tangent identity.

**Solution:**
**Answer:**
1. Let $A = 20^\circ$ and $B = 25^\circ$, so $A + B = 45^\circ$.
2. Recall the identity $(1 + \tan A)(1 + \tan B) = 2$ when $A + B = 45^\circ$.
3. Therefore, $(1 + \tan 20^\circ)(1 + \tan 25^\circ) = 2$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [product-identities, cosine, sine, evaluation]
- **Source:** lesson notes (Example 8)

**Front:**
Simplify the expression $\cos^2 48^\circ - \sin^2 12^\circ$ given $\cos 36^\circ = \frac{\sqrt{5} + 1}{4}$.

**Hint:**
Recognize the form $\cos^2 A - \sin^2 B$ as $\cos(A+B)\cos(A-B)$.

**Solution:**
**Answer:**
1. Use $\cos^2 A - \sin^2 B = \cos(A+B)\cos(A-B)$ with $A=48^\circ$ and $B=12^\circ$.
2. Compute $\cos(60^\circ)\cos(36^\circ) = \left(\frac{1}{2}\right)\left(\frac{\sqrt{5}+1}{4}\right)$.
3. Result is $\frac{\sqrt{5}+1}{8}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-ratio, simplification, product-identities]
- **Source:** lesson notes (Example 9)

**Front:**
Simplify the trigonometric ratio $\frac{\cos^2 1^\circ - \cos^2 2^\circ}{2\sin 3^\circ \sin 1^\circ}$.

**Hint:**
Convert cosines in the numerator to sines, then apply the $\sin^2 A - \sin^2 B$ product identity.

**Solution:**
**Answer:**
1. Rewrite $\cos^2 1^\circ - \cos^2 2^\circ$ as $(1 - \sin^2 1^\circ) - (1 - \sin^2 2^\circ) = \sin^2 2^\circ - \sin^2 1^\circ$.
2. Factor using product identity: $\sin(2^\circ+1^\circ)\sin(2^\circ-1^\circ) = \sin 3^\circ \sin 1^\circ$.
3. Divide by $2\sin 3^\circ \sin 1^\circ$ to get $\frac{1}{2}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [sine, cosine, sign-patterns, comparison]
- **Source:** lesson notes (Deriving the Difference and Cosine Compound Angle Formulas)

**Front:**
Contrast the sign patterns between the compound angle formulas for $\sin(A \pm B)$ and $\cos(A \pm B)$.

**Hint:**
Look at whether the sign inside the argument preserves or reverses in the expansion.

**Solution:**
**Answer:**
1. For $\sin(A \pm B)$, the sign between terms matches the sign inside ($+$ gives $+$, $-$ gives $-$).
2. For $\cos(A \pm B)$, the sign between terms is opposite to the sign inside ($+$ gives $-$, $-$ gives $+$).

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [product-identities, sine, cosine, comparison]
- **Source:** lesson notes (Product Identities)

**Front:**
Compare how product identities handle $\sin(A+B)\sin(A-B)$ versus $\cos(A+B)\cos(A-B)$ in terms of trigonometric functions.

**Hint:**
Check whether the resulting squared terms are both sines, both cosines, or mixed.

**Solution:**
**Answer:**
1. $\sin(A+B)\sin(A-B) = \sin^2 A - \sin^2 B$ (both squared terms are sines).
2. $\cos(A+B)\cos(A-B) = \cos^2 A - \sin^2 B$ (mixed: one cosine squared, one sine squared).

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, cosine, traps]
- **Source:** lesson notes (Common Mistakes and JEE Traps)

**Front:**
Identify the common beginner error when expanding $\cos(A + B)$ and state the correct formula.

**Hint:**
Students often mistakenly keep the plus sign or mix up sine and cosine terms.

**Solution:**
**Answer:**
1. **Wrong:** $\cos(A + B) = \cos A \cos B + \sin A \sin B$.
2. **Right:** $\cos(A + B) = \cos A \cos B - \sin A \sin B$ (the sign flips for cosine).

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [domain-restrictions, tangent, traps]
- **Source:** lesson notes (Common Mistakes and JEE Traps)

**Front:**
What is the pitfall when applying $\tan(A+B)$ when $A+B = 90^\circ$, and how does it relate to $1 - \tan A \tan B$?

**Hint:**
Check the value of $\tan 90^\circ$ and the denominator of the tangent sum formula.

**Solution:**
**Answer:**
1. **Wrong:** Assuming $\tan(A+B)$ can be computed directly when $A+B=90^\circ$.
2. **Right:** At $A+B=90^\circ$, $\tan 90^\circ$ is undefined, which implies the denominator $1 - \tan A \tan B = 0$, meaning $\tan A \tan B = 1$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometric-proof, sine, diagram]
- **Source:** lesson notes (Geometric Proof of the Sine Addition Formula)
- **Asset:** assets/angle-addition-sine.webp

**Front:**
What geometric construction is used in right triangles to prove $\sin(A+B) = \sin A \cos B + \cos A \sin B$?

**Hint:**
Refer to the geometric proof figure involving nested right-angled triangles and perpendicular drops.

**Solution:**
**Answer:**
1. Construct angles $A$ and $B$ sharing ray $OB$, with point $P$ on the terminal ray and perpendiculars dropped to form right triangles.
2. Use complementary and alternate interior angles ($\angle RNO = A$) to decompose the perpendicular $PM$ into $PR + RM$.
3. Scale by hypotenuse ratios to yield $\sin A \cos B + \cos A \sin B$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-concept, sine, compound-angles]
- **Source:** lesson notes (Quick Check & Quiz Rephrasing)

**Front:**
Evaluate the expression $\sin 75^\circ \cos 15^\circ + \cos 75^\circ \sin 15^\circ$ without a calculator.

**Hint:**
Identify the expression as a sine addition formula $\sin(X + Y)$.

**Solution:**
**Answer:**
1. Recognize the structure $\sin X \cos Y + \cos X \sin Y = \sin(X + Y)$ with $X = 75^\circ$ and $Y = 15^\circ$.
2. Compute $\sin(75^\circ + 15^\circ) = \sin 90^\circ$.
3. Answer is $1$.
