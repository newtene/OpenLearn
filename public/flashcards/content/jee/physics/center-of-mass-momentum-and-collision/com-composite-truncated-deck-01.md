---
deckId: "jee-physics-center-of-mass-momentum-and-collision-com-composite-truncated-deck-01"
lessonId: "jee-physics-center-of-mass-momentum-and-collision-com-composite-truncated"
title: "Center of Mass of Composite and Truncated Bodies Deck 1"
subject: "Physics"
chapter: "Center of Mass Momentum and Collision"
description: "Master foundational principles, composite body formulas, truncation methods, and advanced cavity problems for center of mass."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [center-of-mass, composite-bodies, definitions]
- **Source:** lesson-intro

**Front:**
What physical assumption allows us to treat a complex composite body (such as a hammer or joined plates) as a collection of discrete point masses when finding its center of mass?

**Hint:**
Think about how each individual uniform component piece behaves when evaluating its mass moment.

**Solution:**
**Answer:** Each uniform component body behaves as if its entire mass is concentrated at a single geometric point: its own center of mass. Once replaced by point masses at their respective COMs, the composite problem reduces to the discrete particle COM formula.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [center-of-mass, composite-bodies, coordinates]
- **Source:** composite-bodies-section

**Front:**
Write the mathematical formula for the $x$-coordinate of the center of mass ($x_c$) for a composite system made of two component bodies with masses $m_1, m_2$ and respective COM coordinates $x_1, x_2$.

**Hint:**
It is a weighted average of position coordinates using masses as weights.

**Solution:**
**Answer:** 
$$
x_c = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}
$$
Similarly, $y_c = \frac{m_1 y_1 + m_2 y_2}{m_1 + m_2}$.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [center-of-mass, composite-bodies, derivation]
- **Source:** composite-bodies-section

**Front:**
Derive the composite center of mass formula $x_c = \frac{\sum m_i x_i}{\sum m_i}$ starting from the continuous integration definition of center of mass $x_c = \frac{\int x \, dm}{\int dm}$ applied to discrete parts.

**Hint:**
Split the total integral over the volume into distinct component volume integrals.

**Solution:**
**Answer:** 
1. Express the total integral as the sum of integrals over each component $i$: $\int x \, dm = \sum_i \int_{\text{part } i} x \, dm$.
2. By definition of the COM of component $i$, $\int_{\text{part } i} x \, dm = m_i x_i$ and $\int_{\text{part } i} dm = m_i$.
3. Summing over all parts yields $x_c = \frac{\sum m_i x_i}{\sum m_i}$.

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [center-of-mass, composite-bodies, discs-squares]
- **Source:** example-1

**Front:**
A uniform circular disc of radius $r$ and surface mass density $\sigma$ is joined edge-to-edge to a uniform square plate of side $2r$ with the same density $\sigma$. If the origin is at the leftmost point of the disc and the $x$-axis passes through both centers, what is the mass of the square plate in terms of $\sigma$ and $r$?

**Hint:**
Calculate the area of the square plate of side $2r$ and multiply by $\sigma$.

**Solution:**
**Answer:** 
1. The area of the square plate of side $2r$ is $(2r)^2 = 4r^2$.
2. Multiplying by the surface mass density $\sigma$ gives $m_p = 4\sigma r^2$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [center-of-mass, composite-bodies, discs-squares]
- **Source:** example-1

**Front:**
For the uniform disc of radius $r$ ($m_d = \sigma \pi r^2$) and square plate of side $2r$ ($m_p = 4\sigma r^2$) joined edge-to-edge along the $x$-axis, where $x_d = r$ and $x_p = 3r$, find the exact $x$-coordinate of the composite center of mass $x_c$.

**Hint:**
Substitute $m_d, x_d, m_p, x_p$ into the weighted average formula and cancel $\sigma r^2$.

**Solution:**
**Answer:** 
1. Substitute into the formula: $x_c = \frac{(\sigma \pi r^2)(r) + (4\sigma r^2)(3r)}{\sigma \pi r^2 + 4\sigma r^2}$.
2. Factor and cancel $\sigma r^2$: $x_c = \frac{r(\pi + 12)}{\pi + 4}$.

## Card 6
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [center-of-mass, composite-bodies, comparison]
- **Source:** composite-bodies-section

**Front:**
Compare how surface mass density $\sigma$ affects the center of mass location when joining two bodies of **uniform** density versus two bodies of **different** uniform densities ($\sigma_1 \neq \sigma_2$).

**Hint:**
Look at whether $\sigma$ cancels out in the numerator and denominator.

**Solution:**
**Answer:** 
1. When both bodies share the **same** uniform density $\sigma$, $\sigma$ factors out from masses and cancels entirely; the COM depends solely on geometry/areas.
2. When densities differ ($\sigma_1 \neq \sigma_2$), $\sigma_1$ and $\sigma_2$ must be retained in the mass terms ($m_i = \sigma_i A_i$), pulling the COM closer to the denser component.

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [center-of-mass, common-mistakes, traps]
- **Source:** common-mistakes-section

**Front:**
Identify the error in this reasoning: "To find the center of mass of a composite object made of a light disc and a heavy block, I can just average the $x$-coordinates of their geometric centers as $\frac{x_1 + x_2}{2}$."

**Hint:**
Does geometry alone determine the balance point when masses are unequal?

**Solution:**
**Answer:** 
1. This is wrong because it assumes equal weighting (arithmetic mean).
2. The correct approach must weight each component coordinate by its actual mass (or area for uniform thickness): $x_c = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$.

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [center-of-mass, workflow, composite-bodies]
- **Source:** workflow-diagram

**Front:**
According to the workflow decision tree for finding centers of mass, what are the first two sequential steps when dealing with a **Composite Body** (parts joined together)?

**Hint:**
Before computing weighted averages, you need a reference frame and component properties.

**Solution:**
**Answer:** 
1. Step 1: Choose a convenient coordinate origin.
2. Step 2: Find the mass $m_i$ and COM $(x_i, y_i)$ of each component part.

## Card 9
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [center-of-mass, practice, mcq-rephrase]
- **Source:** quiz-q3-variant

**Front:**
A uniform circular disc of radius $r$ is joined edge-to-edge to a uniform square plate of side $2r$ (both having surface mass density $\sigma$). With the origin at the disc's leftmost point, what factor multiplies $r$ in the numerator of $x_c$?

**Hint:**
Review the numerator expansion $(\sigma \pi r^2)(r) + (4\sigma r^2)(3r)$.

**Solution:**
**Answer:** 
1. The mass-moment sum is $\pi r (r^2) + 12 r (r^2) = r^3(\pi + 12)$.
2. Thus, the factor multiplying $r$ in the numerator is $(\pi + 12)$.

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [center-of-mass, truncated-bodies, definitions]
- **Source:** truncated-bodies-section

**Front:**
What is a **truncated body** in the context of center of mass calculations, and what physical removal does it represent?

**Hint:**
Think of punching a hole or cutting out a section from a solid plate.

**Solution:**
**Answer:** 
1. A truncated body is formed by removing a portion (creating a cavity, cutout, or hole) from a larger intact body.
2. It represents bodies with non-uniform material distributions due to missing internal or edge sections.

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [center-of-mass, truncated-bodies, superposition]
- **Source:** truncated-bodies-section

**Front:**
Write the superposition mass-moment balance equation that relates the original intact body ($ob$), removed portion ($rp$), and truncated body ($tb$).

**Hint:**
Truncated body plus removed portion equals the original body.

**Solution:**
**Answer:** 
$$
m_{tb} x_{tb} + m_{rp} x_{rp} = m_{ob} x_{ob}
$$

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [center-of-mass, truncated-bodies, derivation]
- **Source:** truncated-bodies-section

**Front:**
Derive the working formula for the $x$-coordinate of a truncated body's center of mass ($x_{tb}$) using the superposition principle.

**Hint:**
Isolate $x_{tb}$ from $m_{tb} x_{tb} + m_{rp} x_{rp} = m_{ob} x_{ob}$ and substitute $m_{tb} = m_{ob} - m_{rp}$.

**Solution:**
**Answer:** 
1. Rearrange the balance equation: $m_{tb} x_{tb} = m_{ob} x_{ob} - m_{rp} x_{rp}$.
2. Divide by $m_{tb}$: $x_{tb} = \frac{m_{ob} x_{ob} - m_{rp} x_{rp}}{m_{tb}}$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [center-of-mass, truncated-bodies, cavity-discs]
- **Source:** example-2

**Front:**
A uniform circular disc of radius $r$ has a smaller circular disc of radius $\frac{r}{2}$ removed tangentially from its right side. If the origin is placed at the center of the original disc, what are $m_{ob}$ and $x_{ob}$?

**Hint:**
The original disc is centered at the origin.

**Solution:**
**Answer:** 
1. Mass of original disc: $m_{ob} = \sigma \pi r^2$.
2. Center of mass of original disc: $x_{ob} = 0$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [center-of-mass, truncated-bodies, cavity-discs]
- **Source:** example-2

**Front:**
For the tangential cavity disc in Example 2 (original radius $r$, cavity radius $\frac{r}{2}$), calculate the remaining mass $m_{tb}$ in terms of $\sigma$ and $r$.

**Hint:**
Subtract the area of the removed circular portion from the area of the original disc.

**Solution:**
**Answer:** 
1. Removed mass: $m_{rp} = \sigma \pi (\frac{r}{2})^2 = \frac{\sigma \pi r^2}{4}$.
2. Remaining mass: $m_{tb} = m_{ob} - m_{rp} = \sigma \pi r^2 - \frac{\sigma \pi r^2}{4} = \frac{3\sigma \pi r^2}{4}$.

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [center-of-mass, truncated-bodies, cavity-discs]
- **Source:** example-2

**Front:**
Using $m_{ob} = \sigma \pi r^2$ ($x_{ob} = 0$), $m_{rp} = \frac{\sigma \pi r^2}{4}$ ($x_{rp} = \frac{r}{2}$), and $m_{tb} = \frac{3\sigma \pi r^2}{4}$, compute the exact $x$-coordinate of the truncated disc's center of mass $x_{tb}$.

**Hint:**
Substitute into $x_{tb} = \frac{m_{ob} x_{ob} - m_{rp} x_{rp}}{m_{tb}}$ and simplify.

**Solution:**
**Answer:** 
1. Substitute values: $x_{tb} = \frac{0 - (\frac{\sigma \pi r^2}{4})(\frac{r}{2})}{\frac{3\sigma \pi r^2}{4}}$.
2. Simplify fraction: $x_{tb} = -\frac{r}{8} \times \frac{4}{3} = -\frac{r}{6}$.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [center-of-mass, shift-direction, cavities]
- **Source:** truncated-bodies-section

**Front:**
When a cavity or portion is removed from one side of a symmetrical body, in which direction does the center of mass shift relative to the original center of mass?

**Hint:**
Think of removing weight from the right side of a seesaw — where does the balance point move?

**Solution:**
**Answer:** 
The center of mass always shifts **away from the cavity** (in the opposite direction of the removed mass's location).

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [center-of-mass, common-mistakes, traps]
- **Source:** common-mistakes-section

**Front:**
Why is it a critical error to divide by the original mass $m_{ob}$ instead of the remaining mass $m_{tb}$ when applying the cavity formula $x_{tb} = \frac{m_{ob} x_{ob} - m_{rp} x_{rp}}{m_{tb}}$?

**Hint:**
Consider what mass actually constitutes the object whose balance point you are finding.

**Solution:**
**Answer:** 
1. The truncated body only contains mass $m_{tb} = m_{ob} - m_{rp}$.
2. Dividing by $m_{ob}$ treats the object as if it still had its original mass, violating the definition of weighted average coordinates for the remaining material.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [center-of-mass, common-mistakes, area-scaling]
- **Source:** common-mistakes-section

**Front:**
A student assumes that cutting a circular hole of radius $\frac{R}{2}$ out of a disc of radius $R$ removes exactly half ($\frac{1}{2}$) of the disc's mass. Explain why this is incorrect.

**Hint:**
How does area scale with linear dimensions in two dimensions?

**Solution:**
**Answer:** 
1. Mass of a 2D uniform lamina is proportional to **area** ($\pi R^2$), not radius.
2. Halving the radius gives an area of $\pi (\frac{R}{2})^2 = \frac{\pi R^2}{4}$, which is $\frac{1}{4}$ of the original mass, not $\frac{1}{2}$.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [center-of-mass, workflow, truncated-bodies]
- **Source:** workflow-diagram

**Front:**
According to the decision flowchart, what are the four steps for solving a **Truncated Body** (cavity problem)?

**Hint:**
Starts with origin placement, evaluates masses, computes remaining mass, and applies superposition.

**Solution:**
**Answer:** 
1. Step 1: Choose origin at original body's COM if symmetric.
2. Step 2: Find $m_{ob}, x_{ob}$ for original and $m_{rp}, x_{rp}$ for removed part.
3. Step 3: Find remaining mass $m_{tb} = m_{ob} - m_{rp}$.
4. Step 4: Apply superposition: $m_{tb} x_{tb} + m_{rp} x_{rp} = m_{ob} x_{ob}$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [center-of-mass, practice, mcq-rephrase]
- **Source:** quiz-q5-variant

**Front:**
A uniform circular disc of radius $R$ centered at the origin has a smaller circular disc of radius $\frac{R}{3}$ removed such that the cavity's center is at $x = \frac{2R}{3}$. What is the $x$-coordinate of the remaining portion's center of mass?

**Hint:**
Use $m_{ob} = \sigma \pi R^2$ ($x_{ob}=0$), $m_{rp} = \frac{\sigma \pi R^2}{9}$ ($x_{rp}=\frac{2R}{3}$), and $m_{tb} = \frac{8}{9}\sigma \pi R^2$.

**Solution:**
**Answer:** 
1. Apply superposition: $x_{tb} = \frac{0 - (\frac{1}{9})(\frac{2R}{3})}{\frac{8}{9}}$.
2. Simplify: $x_{tb} = -\frac{2R}{27} \times \frac{9}{8} = -\frac{R}{12}$.
