---
deckId: "jee-mathematics-application-of-derivatives-aod-lengths-of-tangent-normal-subtangent-subnormal-deck-01"
lessonId: "jee-mathematics-application-of-derivatives-aod-lengths-of-tangent-normal-subtangent-subnormal"
title: "Lengths of Tangent, Normal, Subtangent, and Subnormal"
subject: "Mathematics"
chapter: "Application of Derivatives (AOD)"
description: "Geometry, formulas, derivations, worked examples, and JEE traps for lengths of tangent, normal, subtangent, subnormal, and related terms."
cardCount: 20
---

# Lengths of Tangent, Normal, Subtangent, and Subnormal

Geometry, formulas, derivations, worked examples, and JEE traps for lengths of tangent, normal, subtangent, subnormal, and related terms.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** tangent, normal, definitions, geometry
- **Source:** Geometry of Tangent, Normal, Subtangent, and Subnormal

**Front:**
For a smooth curve $y = f(x)$ with point $P(h,k)$, let $T$ and $N$ be the points where the tangent and normal at $P$ meet the $x$-axis. What are the lengths of the tangent and the normal?

**Hint:**
Focus on the segments joining the point of tangency $P$ to each $x$-intercept, not the horizontal projections.

**Solution:**
**Answer:** Length of tangent $= PT$; length of normal $= PN$.

- $T$ is the $x$-intercept of the tangent at $P$, so the tangent length is the segment $PT$.
- $N$ is the $x$-intercept of the normal at $P$, so the normal length is the segment $PN$.
- Both are distances from $P(h,k)$ to a point on the $x$-axis, so they are non-negative.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** subtangent, subnormal, definitions, geometry
- **Source:** Geometry of Tangent, Normal, Subtangent, and Subnormal

**Front:**
In the standard tangent-normal setup at $P(h,k)$, $M(h,0)$ is the foot of the perpendicular from $P$ to the $x$-axis, while $T$ and $N$ are the $x$-intercepts of the tangent and normal. Define the lengths of the subtangent and subnormal.

**Hint:**
They are the projections of the tangent and normal segments onto the $x$-axis.

**Solution:**
**Answer:** Subtangent $= TM$ and subnormal $= MN$.

- The subtangent is the projection of $PT$ onto the $x$-axis: segment $TM$.
- The subnormal is the projection of $PN$ onto the $x$-axis: segment $MN$.
- Both are horizontal distances along the $x$-axis, so they are non-negative.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** radius-vector, vectorial-angle, polar, definitions
- **Source:** Initial Ordinate, Radius Vector, and Vectorial Angle

**Front:**
For a point $P(x,y)$ on a curve, define the radius vector and the vectorial angle.

**Hint:**
Recall the terms used for the segment joining the origin to a point on the curve and for its orientation angle.

**Solution:**
**Answer:** Radius vector is $OP$ with length $\sqrt{x^2+y^2}$; vectorial angle is the anticlockwise angle $\alpha$ made by $OP$ with the positive $x$-axis.

- $O$ is the origin and $P(x,y)$ lies on the curve, so the radius vector is the segment $OP$.
- Its length follows from the distance formula: $OP = \sqrt{x^2 + y^2}$.
- The vectorial angle $\alpha$ is measured from the positive $x$-axis to $OP$ in the anticlockwise direction.
- Trap: $\alpha$ belongs to the radius vector $OP$, not to the tangent at $P$.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** x-intercept, tangent, normal, formulas
- **Source:** Geometry of Tangent, Normal, Subtangent, and Subnormal

**Front:**
At $P(h,k)$ on a curve with tangent slope $m = \frac{dy}{dx} \neq 0$, what are the $x$-intercepts $T$ of the tangent and $N$ of the normal?

**Hint:**
Write the point-slope equations of the tangent and normal, then set $y=0$ in each.

**Solution:**
**Answer:** $T = \left(h - \frac{k}{m}, 0\right)$ and $N = (h + mk, 0)$.

- Tangent: $y-k=m(x-h)$; putting $y=0$ gives $x=h-\frac{k}{m}$.
- Normal slope $= -\frac{1}{m}$, so $y-k=-\frac{1}{m}(x-h)$; putting $y=0$ gives $x=h+mk$.
- Conditions: $m \neq 0$ (non-horizontal tangent and finite normal slope).
- Trap: do not mix up $m$ and $\frac{1}{m}$; the tangent intercept uses $\frac{k}{m}$, while the normal intercept uses $mk$.

## Card 5

- **Type:** formula
- **Difficulty:** medium
- **Tags:** length-of-tangent, formulas, modulus
- **Source:** Formulas for Lengths of Tangent, Normal, Subtangent, and Subnormal

**Front:**
Give the formula for the length of the tangent $PT$ at $P(h,k)$ where the tangent slope is $m$.

**Hint:**
Use the distance between $P(h,k)$ and the tangent's $x$-intercept $T$.

**Solution:**
**Answer:** $PT = |k|\sqrt{1 + \frac{1}{m^2}}$, valid for $m \neq 0$.

- $T = \left(h - \frac{k}{m}, 0\right)$, so the horizontal difference is $\frac{k}{m}$ and the vertical difference is $k$.
- $PT = \sqrt{\left(\frac{k}{m}\right)^2 + k^2} = |k|\sqrt{1+\frac{1}{m^2}}$.
- Trap: the tangent length involves $\frac{1}{m^2}$; $\sqrt{1+m^2}$ is the normal length.
- The modulus ensures $PT \ge 0$ even when $k < 0$.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** length-of-normal, formulas, modulus
- **Source:** Formulas for Lengths of Tangent, Normal, Subtangent, and Subnormal

**Front:**
Give the formula for the length of the normal $PN$ at $P(h,k)$ where the tangent slope is $m$.

**Hint:**
Use the distance between $P(h,k)$ and the normal's $x$-intercept $N$.

**Solution:**
**Answer:** $PN = |k|\sqrt{1 + m^2}$ (for finite $m$).

- $N = (h+mk, 0)$, so the horizontal difference is $mk$ and the vertical difference is $k$.
- $PN = \sqrt{(mk)^2 + k^2} = |k|\sqrt{1+m^2}$.
- Trap: using $\sqrt{1+\frac{1}{m^2}}$ gives the tangent length, not the normal length.
- There is no division by $m$ here; only $m$ must be finite.

## Card 7

- **Type:** formula
- **Difficulty:** easy
- **Tags:** subtangent, subnormal, formulas, modulus
- **Source:** Formulas for Lengths of Tangent, Normal, Subtangent, and Subnormal

**Front:**
State the formulas for the lengths of the subtangent $TM$ and the subnormal $MN$ at $P(h,k)$.

**Hint:**
Each is a horizontal distance between two $x$-coordinates on the $x$-axis.

**Solution:**
**Answer:** $TM = \left|\frac{k}{m}\right|$ and $MN = |km|$.

- $T=\left(h-\frac{k}{m},0\right)$, $M=(h,0)$, $N=(h+mk,0)$.
- $TM = \left|h - \left(h-\frac{k}{m}\right)\right| = \left|\frac{k}{m}\right|$ (with $m \neq 0$).
- $MN = |(h+mk)-h| = |km|$ (with $m$ finite).
- Trap: the modulus is essential because geometric lengths cannot be negative.

## Card 8

- **Type:** formula
- **Difficulty:** easy
- **Tags:** initial-ordinate, y-intercept, tangent, formulas
- **Source:** Initial Ordinate, Radius Vector, and Vectorial Angle

**Front:**
What is the initial ordinate of the tangent at $P(x,y)$, and what is its formula?

**Hint:**
Find where the tangent line at $P(x,y)$ crosses the vertical axis by setting $X=0$ in its equation.

**Solution:**
**Answer:** The initial ordinate is the $y$-intercept of the tangent at $P(x,y)$, given by $OA = y - x\frac{dy}{dx}$.

- Write the tangent as $Y - y = m(X - x)$ with $m = \frac{dy}{dx}$.
- At $X = 0$: $Y = y - mx = y - x\frac{dy}{dx}$.
- Condition: the tangent is non-vertical (finite $\frac{dy}{dx}$).
- Trap: this is the $y$-intercept (put $X=0$), not the $x$-intercept of the tangent (put $Y=0$).

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** length-of-tangent, derivation, distance-formula
- **Source:** Formulas for Lengths of Tangent, Normal, Subtangent, and Subnormal

**Front:**
Derive $PT = |k|\sqrt{1+\frac{1}{m^2}}$ from the setup $P(h,k)$ and $T\left(h-\frac{k}{m},0\right)$.

**Hint:**
Start from the distance formula between $P$ and $T$, then factor out $k^2$.

**Solution:**
**Answer:** $PT = |k|\sqrt{1+\frac{1}{m^2}}$.

- Horizontal difference: $h - \left(h - \frac{k}{m}\right) = \frac{k}{m}$; vertical difference: $k - 0 = k$.
- Distance formula: $PT = \sqrt{\left(\frac{k}{m}\right)^2 + k^2}$.
- Factor $k^2$: $PT = \sqrt{k^2\left(1+\frac{1}{m^2}\right)} = |k|\sqrt{1+\frac{1}{m^2}}$, requiring $m \neq 0$.
- Trap: dropping the absolute value on $k$ can give a negative length.

## Card 10

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** ratio, subnormal, subtangent, derivative, derivation
- **Source:** Example 1: Ratio of Length of Subnormal to Length of Subtangent

**Front:**
For a curve $y=f(x)$ with $y\neq 0$ and $\frac{dy}{dx}\neq 0$, derive $\frac{\text{Length of subnormal}}{\text{Length of subtangent}}$ at a point $(x,y)$.

**Hint:**
Substitute the subnormal and subtangent formulas at $(x,y)$ with $m=\frac{dy}{dx}$, then divide.

**Solution:**
**Answer:** $\frac{\text{Length of subnormal}}{\text{Length of subtangent}} = \left(\frac{dy}{dx}\right)^2$.

- Length of subnormal $= \left|y\frac{dy}{dx}\right|$; length of subtangent $= \left|\frac{y}{dy/dx}\right|$.
- Divide: $\frac{\left|y\frac{dy}{dx}\right|}{\left|\frac{y}{dy/dx}\right|} = \frac{|y|}{|y|}\left|\frac{dy}{dx}\right|^2$ (since $y\neq 0$).
- Hence the ratio is $\left(\frac{dy}{dx}\right)^2$, the square of the tangent slope.
- Trap: the ratio is not $\frac{dy}{dx}$ itself; the square appears because dividing by $\frac{1}{dy/dx}$ multiplies by $\frac{dy}{dx}$.

## Card 11

- **Type:** application
- **Difficulty:** easy
- **Tags:** subtangent, subnormal, numerical, negative-slope
- **Source:** Quick Check (Try It Yourself)

**Front:**
At the point $(1,2)$ on a curve, the slope of the tangent is $m=-2$. Find the lengths of the subtangent and the subnormal at $(1,2)$.

**Hint:**
Substitute the given point and slope into the subtangent and subnormal formulas, keeping in mind that lengths are non-negative.

**Solution:**
**Answer:** Length of subtangent $= 1$; length of subnormal $= 4$.

- Here $h=1$, $k=2$, $m=-2$.
- $TM = \left|\frac{k}{m}\right| = \left|\frac{2}{-2}\right| = 1$.
- $MN = |km| = |2(-2)| = |-4| = 4$.
- Trap: ignoring the modulus gives $-1$ and $-4$, which cannot be lengths.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** intercepts, tangent, normal, parabola
- **Source:** Quick Check (Try It Yourself)

**Front:**
Find the points $T$ and $N$ where the tangent and normal to $y=x^2$ at $P(2,4)$ meet the $x$-axis.

**Hint:**
First find the slope at $x=2$, then substitute into the intercept formulas for $T$ and $N$.

**Solution:**
**Answer:** $T=(1,0)$ and $N=(18,0)$.

- $y=x^2 \Rightarrow \frac{dy}{dx}=2x$, so at $P(2,4)$: $m=4$.
- $T=\left(h-\frac{k}{m},0\right)=\left(2-\frac{4}{4},0\right)=(1,0)$.
- $N=(h+mk,0)=(2+4\cdot 4,0)=(18,0)$.
- Trap: use $x=h+mk$ for the normal intercept, not $x=h+\frac{k}{m}$.

## Card 13

- **Type:** application
- **Difficulty:** hard
- **Tags:** parametric, length-of-tangent, half-angle, cycloid
- **Source:** Example 2: Length of Tangent to a Parametric Curve

**Front:**
Find the length of the tangent to the curve $x=a(\theta+\sin\theta)$, $y=a(1-\cos\theta)$ at parameter $\theta$, where $a>0$ and $0<\theta<2\pi$.

**Hint:**
For parametric curves compute $m=\frac{dy/d\theta}{dx/d\theta}$ using half-angle identities, then substitute into the tangent-length formula.

**Solution:**
**Answer:** $PT = 2a\sin\frac{\theta}{2}$.

- $\frac{dx}{d\theta}=a(1+\cos\theta)$, $\frac{dy}{d\theta}=a\sin\theta$, so $m=\frac{\sin\theta}{1+\cos\theta}=\tan\frac{\theta}{2}$.
- $y=a(1-\cos\theta)=2a\sin^2\frac{\theta}{2}$ and $\frac{1}{m}=\cot\frac{\theta}{2}$.
- $PT=|y|\sqrt{1+\frac{1}{m^2}}=2a\sin^2\frac{\theta}{2}\sqrt{1+\cot^2\frac{\theta}{2}}$.
- Using $1+\cot^2\frac{\theta}{2}=\csc^2\frac{\theta}{2}$ and $\sin\frac{\theta}{2}>0$ for $0<\theta<2\pi$: $PT=2a\sin^2\frac{\theta}{2}\cdot\frac{1}{\sin\frac{\theta}{2}}=2a\sin\frac{\theta}{2}$.

## Card 14

- **Type:** application
- **Difficulty:** hard
- **Tags:** logarithmic-curve, length-of-tangent, subtangent, worked-example
- **Source:** Example 3: Sum of Lengths of Tangent and Subtangent for a Logarithmic Curve

**Front:**
For $y=a\ln(x^2-a^2)$ with $a>0$ and $x_1>a$, show that at $(x_1,y_1)$ the sum of the lengths of the tangent and subtangent is $\left|\frac{x_1 y_1}{a}\right|$.

**Hint:**
Find $m$ at $x=x_1$, simplify $1+\frac{1}{m^2}$ into a perfect square, and combine the tangent and subtangent terms.

**Solution:**
**Answer:** $PT+TM = \left|\frac{x_1 y_1}{a}\right|$.

- $m=\left.\frac{dy}{dx}\right|_{x_1}=\frac{2ax_1}{x_1^2-a^2}$, so $\frac{1}{m}=\frac{x_1^2-a^2}{2ax_1}$.
- $1+\frac{1}{m^2}=1+\frac{(x_1^2-a^2)^2}{4a^2x_1^2}=\frac{(x_1^2+a^2)^2}{4a^2x_1^2}$, so $\sqrt{1+\frac{1}{m^2}}=\frac{x_1^2+a^2}{2|ax_1|}$.
- $PT+TM=|y_1|\frac{x_1^2+a^2}{2|ax_1|}+\left|\frac{y_1(x_1^2-a^2)}{2ax_1}\right|=\frac{|y_1|(2x_1^2)}{2|ax_1|}=\left|\frac{x_1y_1}{a}\right|$.
- Domain condition: $x_1^2-a^2>0$ makes the logarithm defined and ensures $|x_1^2-a^2|=x_1^2-a^2$.

## Card 15

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** length-of-tangent, length-of-normal, comparison, ratio
- **Source:** Quick Formula Summary

**Front:**
At a point $P(h,k)$ with $k\neq 0$ and tangent slope $m\neq 0$ finite, compare the lengths of tangent $PT$ and normal $PN$. How does their ratio depend on $|m|$?

**Hint:**
Compare $\sqrt{1+\frac{1}{m^2}}$ with $\sqrt{1+m^2}$.

**Solution:**
**Answer:** $\frac{PN}{PT}=|m|$, so $PN>PT$ when $|m|>1$, $PN=PT$ when $|m|=1$, and $PN<PT$ when $0<|m|<1$.

- $PT=|k|\sqrt{1+\frac{1}{m^2}} = |k|\frac{\sqrt{1+m^2}}{|m|}$ and $PN=|k|\sqrt{1+m^2}$.
- Dividing: $\frac{PN}{PT}=|m|$.
- Thus a steep tangent ($|m|>1$) makes the normal longer relative to the tangent, while a flat tangent ($0<|m|<1$) makes the tangent longer.
- Trap: the normal is not always longer; it depends on whether $|m|$ exceeds $1$.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** subtangent, subnormal, comparison, ratio
- **Source:** Quick Formula Summary

**Front:**
Compare the subtangent $TM$ and subnormal $MN$ at a point $P(h,k)$ with $k\neq 0$ and tangent slope $m\neq 0$. When is one longer than the other?

**Hint:**
Write both in terms of $|k|$, $|m|$, and $\frac{1}{|m|}$, then form their ratio.

**Solution:**
**Answer:** $\frac{MN}{TM}=m^2$, so $MN>TM$ when $|m|>1$, $MN=TM$ when $|m|=1$, and $MN<TM$ when $0<|m|<1$.

- $TM=\left|\frac{k}{m}\right|=\frac{|k|}{|m|}$ and $MN=|km|=|k||m|$.
- Ratio: $\frac{MN}{TM}=\frac{|k||m|}{|k|/|m|}=m^2$.
- For example, when $|m|=2$, the subnormal is $4$ times the subtangent.
- Trap: the ratio is $m^2$, not $|m|$.

## Card 17

- **Type:** trap
- **Difficulty:** medium
- **Tags:** modulus, subtangent, subnormal, common-mistake
- **Source:** Common Mistakes and JEE Traps

**Front:**
Why must the formulas for subtangent and subnormal include modulus signs? What goes wrong if they are omitted?

**Hint:**
Consider a point below the $x$-axis or a tangent with negative slope.

**Solution:**
**Answer:** Lengths are always non-negative, so one must use $TM=\left|\frac{k}{m}\right|$ and $MN=|km|$; omitting moduli can give negative "lengths."

- If $k$ or $m$ is negative, expressions like $\frac{k}{m}$ or $km$ can be negative (e.g., $k=2,m=-2$ gives $\frac{k}{m}=-1$ and $km=-4$).
- The absolute value fixes the sign: $TM=\left|\frac{2}{-2}\right|=1$ and $MN=|2(-2)|=4$.
- Trap: writing $TM=\frac{k}{m}$ or $MN=km$ is a common JEE error; both formulas require the modulus.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** inclination, vectorial-angle, theta, alpha, common-mistake
- **Source:** Common Mistakes and JEE Traps

**Front:**
In tangent-normal problems, what is the difference between the inclination $\theta$ of the tangent and the vectorial angle $\alpha$?

**Hint:**
One is measured for the tangent line at $P$, while the other is measured for the radius vector from the origin to $P$.

**Solution:**
**Answer:** $\theta$ is the angle of the tangent $TP$ with the positive $x$-axis (with $\tan\theta=\frac{dy}{dx}$), while $\alpha$ is the anticlockwise angle of the radius vector $OP$ with the positive $x$-axis.

- Tangent inclination $\theta$ is tied to the tangent line at $P$ and its slope $\frac{dy}{dx}$.
- Vectorial angle $\alpha$ is tied to the segment $OP$ joining the origin to $P(x,y)$.
- Trap: treating $\theta$ and $\alpha$ as the same angle is wrong; the tangent line and the radius vector are generally different lines.

## Card 19

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** diagram, geometry, segments, tangent, normal
- **Source:** Geometry of Tangent, Normal, Subtangent, and Subnormal
- **Asset:** assets/subtangent-subnormal-diagram.webp

**Front:**
In the tangent-normal diagram at $P(h,k)$ on a curve, the perpendicular from $P$ meets the $x$-axis at $M$, the tangent meets the $x$-axis at $T$, and the normal meets the $x$-axis at $N$. Identify the segments representing the tangent, normal, subtangent, and subnormal lengths.

**Hint:**
Distinguish the slanted segments from the horizontal projections along the $x$-axis.

**Solution:**
**Answer:** Tangent $= PT$, normal $= PN$, subtangent $= TM$, subnormal $= MN$.

- $PT$ joins the point of tangency $P$ to the tangent's $x$-intercept $T$.
- $PN$ joins $P$ to the normal's $x$-intercept $N$.
- $TM$ and $MN$ are the projections of $PT$ and $PN$ onto the $x$-axis, where $M(h,0)$ is the foot of the perpendicular from $P$.
- Trap: $TM$ and $MN$ lie along the $x$-axis; they are not the slanted tangent or normal segments.

## Card 20

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** initial-ordinate, tangent, slope, quiz-check
- **Source:** Initial Ordinate, Radius Vector, and Vectorial Angle

**Front:**
A curve $y=f(x)$ has its tangent at $P(x,y)$ cutting the $y$-axis at a height equal to twice the $y$-coordinate of $P$. If $x\neq 0$, find the slope $\frac{dy}{dx}$ at $P$.

**Hint:**
Set the tangent's $y$-intercept formula equal to the given height and solve for $\frac{dy}{dx}$.

**Solution:**
**Answer:** $\frac{dy}{dx}=-\frac{y}{x}$.

- Initial ordinate (tangent's $y$-intercept) $= y - x\frac{dy}{dx}$.
- Given $y - x\frac{dy}{dx} = 2y$.
- Rearranging: $-x\frac{dy}{dx}=y$, so $\frac{dy}{dx}=-\frac{y}{x}$ (since $x\neq 0$).
- Trap: using the $x$-intercept $h-\frac{k}{m}$ instead of the $y$-intercept gives the wrong relation.
