---
deckId: "jee-mathematics-properties-of-triangles-m-n-theorem-deck-01"
lessonId: "jee-mathematics-properties-of-triangles-m-n-theorem"
title: "The m-n Theorem: Concepts, Derivations and Applications"
subject: "Mathematics"
chapter: "Properties of Triangles"
description: "Master the m-n theorem for cevians in triangles, covering vertex angle form, base angle form, medians, angle bisectors, altitudes, and JEE problem-solving techniques."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [cevian, m-n-theorem, basics]
- **Source:** lesson-intro

**Front:** What is a **cevian** in triangle geometry, and what role does it play in the m-n theorem?

**Hint:** Think about lines drawn from a vertex to the opposite side.

**Solution:**
**Answer:** A cevian is any line segment drawn from a vertex of a triangle to a point on the opposite side (such as a median, angle bisector, or altitude). In the m-n theorem, the cevian divides the opposite side into two segments of lengths $m$ and $n$, allowing us to relate these lengths to the interior angles using trigonometry.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [m-n-theorem, vertex-form, cotangent]
- **Source:** lesson-setup

**Front:** What is Form 1 (Vertex Angles Form) of the m-n theorem for a cevian dividing the base into segments $m$ and $n$?

**Hint:** It links the sum of the segments times $\cot\theta$ to the vertex sub-angles $\alpha$ and $\beta$.

**Solution:**
**Answer:** Form 1 states that $(m + n)\cot\theta = m\cot\alpha - n\cot\beta$, where $\alpha$ and $\beta$ are the two sub-angles formed at the vertex by the cevian, and $\theta = \angle ADC$ is the angle made by the cevian with the base segment $n$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [m-n-theorem, base-form, cotangent]
- **Source:** lesson-setup

**Front:** What is Form 2 (Base Angles Form) of the m-n theorem for a cevian dividing the base into segments $m$ and $n$?

**Hint:** It uses the base angles $B$ and $C$ instead of the vertex sub-angles.

**Solution:**
**Answer:** Form 2 states that $(m + n)\cot\theta = n\cot B - m\cot C$, where $B$ and $C$ are the base angles of the triangle adjacent to segments $m$ (next to $B$) and $n$ (next to $C$), and $\theta = \angle ADC$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [m-n-theorem, median, special-case]
- **Source:** form-1-special-cases

**Front:** How does Form 1 of the m-n theorem simplify when the cevian $AD$ is a **median** of $\triangle ABC$?

**Hint:** A median divides the base into two equal parts ($BD = DC$).

**Solution:**
**Answer:** When $AD$ is a median, $m = n$. Substituting $m = n$ into Form 1 and dividing by $m$ yields $2\cot\theta = \cot\alpha - \cot\beta$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [angle-bisector, ratio, sides]
- **Source:** example-3

**Front:** What is the fundamental property of an **internal angle bisector** in terms of the segments it creates on the opposite side?

**Hint:** It divides the base in the ratio of the two adjacent sides.

**Solution:**
**Answer:** If $AD$ is the internal angle bisector of $\angle A$, it divides the opposite side $BC$ into segments $BD = m$ and $DC = n$ such that $\frac{BD}{DC} = \frac{AB}{AC} = \frac{c}{b}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [m-n-theorem, altitude, right-angle]
- **Source:** example-4-solution

**Front:** How does Form 2 of the m-n theorem simplify when the cevian $AD$ is an **altitude** perpendicular to $BC$?

**Hint:** What is $\cot\theta$ when $\theta = 90^\circ$?

**Solution:**
**Answer:** When $AD \perp BC$, $\theta = 90^\circ$, so $\cot 90^\circ = 0$. Form 2 becomes $0 = n\cot B - m\cot C$, which rearranges to the ratio $\frac{m}{n} = \frac{\cot B}{\cot C}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [m-n-theorem, sign-convention, obtuse-angle]
- **Source:** common-mistakes

**Front:** What does a **negative value of $\cot\theta$** imply about the angle $\theta = \angle ADC$ in the m-n theorem?

**Hint:** Think about the range of angles where cotangent is negative.

**Solution:**
**Answer:** A negative value of $\cot\theta$ implies that $\theta$ is an **obtuse angle** ($90^\circ < \theta < 180^\circ$). This occurs naturally when the cevian leans away from the perpendicular, and the formula handles it automatically via the sign of $m\cot\alpha - n\cot\beta$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [m-n-theorem, complementary-angles, right-triangle]
- **Source:** example-6-solution

**Front:** In $\triangle ABC$, if $\angle B + \angle C = 90^\circ$, what is the measure of vertex angle $\angle A$?

**Hint:** The sum of angles in any triangle is $180^\circ$.

**Solution:**
**Answer:** $\angle A = 180^\circ - (\angle B + \angle C) = 180^\circ - 90^\circ = 90^\circ$. Thus, the triangle is a right-angled triangle at vertex $A$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [sine-rule, proof, vertex-form]
- **Source:** form-1-proof

**Front:** Outline the key steps in proving Form 1 of the m-n theorem using the Sine Rule in $\triangle ABD$ and $\triangle ADC$.

**Hint:** Apply Sine Rule to both sub-triangles sharing side $AD$, express $AD$ in both, and equate them.

**Solution:**
**Answer:** 
1. In $\triangle ABD$, $\angle B = \theta - \alpha$. By Sine Rule, $AD = \frac{m\sin(\theta - \alpha)}{\sin\alpha}$.
2. In $\triangle ADC$, $\angle C = 180^\circ - (\theta + \beta)$. By Sine Rule, $AD = \frac{n\sin(\theta + \beta)}{\sin\beta}$.
3. Equate the two expressions for $AD$, expand compound angles, and divide by $\sin\theta$ to get $(m + n)\cot\theta = m\cot\alpha - n\cot\beta$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [altitude, right-triangle, base-form-proof]
- **Source:** form-2-proof

**Front:** How do you derive Form 2 of the m-n theorem using an altitude $AE = h$ dropped from vertex $A$ to base $BC$?

**Hint:** Express $m$ and $n$ in terms of $h$ and cotangents of $B$, $C$, and $\theta$.

**Solution:**
**Answer:** 
1. Let altitude $AE = h$. In right triangles $\triangle AEB$, $\triangle AED$, and $\triangle AEC$, the horizontal segments are $BE = h\cot B$, $DE = h\cot\theta$, and $EC = h\cot C$.
2. Write $m = BD = BE - DE = h(\cot B - \cot\theta)$ and $n = DC = DE + EC = h(\cot\theta + \cot C)$.
3. Eliminate $h$ by taking the ratio or cross-multiplying to yield $(m + n)\cot\theta = n\cot B - m\cot C$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [m-n-theorem, direct-substitution, vertex-angles]
- **Source:** example-1

**Front:** In $\triangle ABC$, $BD : DC = 1 : 2$, $\angle BAD = 30^\circ$, and $\angle CAD = 45^\circ$. What is the value of $\cot(\angle ADC)$?

**Hint:** Apply Form 1 with $m = 1$, $n = 2$, $\alpha = 30^\circ$, $\beta = 45^\circ$.

**Solution:**
**Answer:** 
Using Form 1: $(1 + 2)\cot\theta = 1\cot 30^\circ - 2\cot 45^\circ$.
Since $\cot 30^\circ = \sqrt{3}$ and $\cot 45^\circ = 1$, $3\cot\theta = \sqrt{3} - 2$, so $\cot\theta = \frac{\sqrt{3} - 2}{3}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [median, special-triangle, angle-calculation]
- **Source:** example-2

**Front:** If $AD$ is a median of $\triangle ABC$ such that $\angle BAD = 30^\circ$ and $\angle CAD = 60^\circ$, find $\angle ADC = \theta$.

**Hint:** Use the median form: $2\cot\theta = \cot 30^\circ - \cot 60^\circ$.

**Solution:**
**Answer:** 
1. Substitute into $2\cot\theta = \cot 30^\circ - \cot 60^\circ = \sqrt{3} - \frac{1}{\sqrt{3}} = \frac{2}{\sqrt{3}}$.
2. Thus, $\cot\theta = \frac{1}{\sqrt{3}}$, which gives $\theta = 60^\circ$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [angle-bisector, ratio, cotangent]
- **Source:** example-3-steps

**Front:** In $\triangle ABC$, $AB = 6$, $AC = 3$, and $\angle A = 60^\circ$. If $AD$ is the internal angle bisector, find $\cot(\angle ADC)$.

**Hint:** Find $m:n$ from side lengths, and note $\alpha = \beta = 30^\circ$.

**Solution:**
**Answer:** 
1. $BD:DC = AB:AC = 6:3 = 2:1$, so $m = 2k, n = k$.
2. $\alpha = \beta = 30^\circ$. Form 1 gives $(2k + k)\cot\theta = 2k\cot 30^\circ - k\cot 30^\circ = k\cot 30^\circ$.
3. $3\cot\theta = \sqrt{3} \implies \cot\theta = \frac{1}{\sqrt{3}}$, so $\theta = 60^\circ$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [m-n-theorem, base-angles, rationalization]
- **Source:** example-4

**Front:** In $\triangle ABC$, $BD:DC = 2:3$, $\angle B = 45^\circ$, and $\angle C = 60^\circ$. Find $\cot(\angle ADC)$.

**Hint:** Use Form 2 with $m = 2$, $n = 3$, $B = 45^\circ$, $C = 60^\circ$.

**Solution:**
**Answer:** 
1. Form 2: $(2 + 3)\cot\theta = 3\cot 45^\circ - 2\cot 60^\circ$.
2. $5\cot\theta = 3(1) - 2\left(\frac{1}{\sqrt{3}}\right) = \frac{3\sqrt{3} - 2}{\sqrt{3}}$.
3. Rationalizing gives $\cot\theta = \frac{3\sqrt{3} - 2}{5\sqrt{3}} = \frac{9 - 2\sqrt{3}}{15}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [form-1, form-2, selection-criteria]
- **Source:** lesson-setup

**Front:** When should you choose **Form 1** versus **Form 2** of the m-n theorem when solving a triangle problem?

**Hint:** Look at what angles are given in the problem statement ($\alpha, \beta$ vs $B, C$).

**Solution:**
**Answer:** Choose **Form 1** ($(m+n)\cot\theta = m\cot\alpha - n\cot\beta$) when the problem provides the vertex sub-angles $\alpha$ and $\beta$ formed by the cevian. Choose **Form 2** ($(m+n)\cot\theta = n\cot B - m\cot C$) when the problem provides the base angles $B$ and $C$ of the triangle.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [median, angle-bisector, properties]
- **Source:** lesson-summary

**Front:** How do the segment ratios $m:n$ differ when $AD$ is a **median** versus when $AD$ is an **internal angle bisector**?

**Hint:** Medians divide sides equally; angle bisectors divide in proportion to adjacent sides.

**Solution:**
**Answer:** For a median, $m = n$ always ($BD = DC$, ratio $1:1$). For an internal angle bisector of $\angle A$, the ratio is proportional to the adjacent sides: $\frac{m}{n} = \frac{c}{b} = \frac{AB}{AC}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, coefficient-swap, sign-error]
- **Source:** common-mistakes

**Front:** What is the most common mistake when setting up **Form 2** of the m-n theorem with base angles $B$ and $C$?

**Hint:** Check which coefficient ($m$ or $n$) multiplies $\cot B$ vs $\cot C$.

**Solution:**
**Answer:** A common error is writing $(m+n)\cot\theta = m\cot B - n\cot C$. The correct formula is $(m+n)\cot\theta = \mathbf{n}\cot B - \mathbf{m}\cot C$, where segment $n$ (adjacent to $C$) multiplies $\cot B$, and segment $m$ (adjacent to $B$) multiplies $\cot C$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, obtuse-angle, domain-check]
- **Source:** common-mistakes

**Front:** Why must you be careful when assuming $\theta = \angle ADC$ is always acute ($\theta < 90^\circ$)?

**Hint:** Can cotangent be negative in valid triangles?

**Solution:**
**Answer:** If $m\cot\alpha < n\cot\beta$ in Form 1, $\cot\theta$ evaluates to a negative number, meaning $\theta$ is actually obtuse ($90^\circ < \theta < 180^\circ$). Assuming $\theta$ is acute and discarding negative signs will lead to incorrect angle calculations.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [cevian, setup, visual-geometry]
- **Source:** lesson-setup
- **Asset:** assets/cevian-m-n-setup.webp

**Front:** What geometric setup does the diagram in the lesson illustrate for the m-n theorem?

**Hint:** Look at the triangle, point $D$ on the base, and the angles formed.

**Solution:**
**Answer:** The diagram shows $\triangle ABC$ with a cevian $AD$ dividing base $BC$ into segments $BD = m$ and $DC = n$, splitting vertex $A$ into sub-angles $\alpha$ and $\beta$, and forming angle $\theta = \angle ADC$ with the base.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, mcq, test]
- **Source:** mnt-3-quiz-rephrase

**Front:** In $\triangle ABC$, point $D$ divides $BC$ in the ratio $3 : 2$. If $\angle B = 60^\circ$ and $\angle C = 45^\circ$, what is $\cot(\angle ADC)$?

**Hint:** Apply Form 2 with $m = 3, n = 2, B = 60^\circ, C = 45^\circ$.

**Solution:**
**Answer:** 
1. Using Form 2: $(3 + 2)\cot\theta = 2\cot 60^\circ - 3\cot 45^\circ$.
2. $5\cot\theta = 2\left(\frac{1}{\sqrt{3}}\right) - 3(1) = \frac{2 - 3\sqrt{3}}{\sqrt{3}}$.
3. Rationalizing gives $\cot\theta = \frac{2 - 3\sqrt{3}}{5\sqrt{3}} = \frac{2\sqrt{3} - 9}{15}$.
