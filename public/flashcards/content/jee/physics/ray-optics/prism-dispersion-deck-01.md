---
deckId: "jee-physics-ray-optics-prism-dispersion-deck-01"
lessonId: "jee-physics-ray-optics-prism-dispersion"
title: "Refraction Through a Prism and Dispersion of Light - Deck 1"
subject: "Physics"
chapter: "Ray Optics"
description: "Master prism geometry, deviation formulas, limiting angles, minimum deviation, thin prisms, dispersion, dispersive power, and achromatic/additive combinations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [prism, geometry, optics]
- **Source:** lesson notes (Characteristics of a Prism)

**Front:** What is a prism in optics, and how does its behavior differ fundamentally from a parallel-sided glass slab?

**Hint:** Think about the orientation of the refracting faces and how light is deflected overall.

**Solution:**
**Answer:** A prism is a transparent medium bounded by two inclined plane surfaces. Unlike a parallel-sided slab where emergent rays are parallel to incident rays, a prism forces rays to deflect permanently toward its thicker base.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [prism, angle-relation, derivation]
- **Source:** lesson notes (Deriving the Prism Angle Relation)

**Front:** State the fundamental geometric relation between the apex angle $A$ of a prism and the angles of refraction $r_1$ and $r_2$ at the two internal surfaces.

**Hint:** Consider the quadrilateral formed by the normals and refracting surfaces.

**Solution:**
**Answer:** The fundamental prism angle relation is:
$$A = r_1 + r_2$$

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [deviation, prism, Snell-law]
- **Source:** lesson notes (Deriving the Prism Angle Relation)

**Front:** Write the general formula for the angle of deviation $\delta$ produced by a prism in terms of incidence angle $i$, emergence angle $e$, and apex angle $A$.

**Hint:** Sum the deviations at the first and second refracting surfaces.

**Solution:**
**Answer:** The angle of deviation is:
$$\delta = i + e - A$$

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [minimum-deviation, prism-formula, symmetry]
- **Source:** lesson notes (Proof of Minimum Deviation)

**Front:** Prove that the angle of deviation $\delta$ is minimized when the ray passes symmetrically through the prism ($i = e$ and $r_1 = r_2$).

**Hint:** Differentiate $\delta = i + e - A$ with respect to $i$ and use Snell's law at both faces.

**Solution:**
**Answer:** 
1. Setting $\frac{d\delta}{di} = 1 + \frac{de}{di} = 0 \implies de = -di$.
2. Differentiating Snell's law $\sin i = \mu \sin r_1$ and $\sin e = \mu \sin r_2$ yields $\frac{\cos i}{\cos e} = \frac{\cos r_1}{\cos r_2}$.
3. Substituting $\cos^2 \theta = 1 - \sin^2 \theta$ leads to $\sin^2 i = \sin^2 e$, proving $i = e$ and $r_1 = r_2 = \frac{A}{2}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [prism-formula, refractive-index, minimum-deviation]
- **Source:** lesson notes (Deriving the Prism Formula)

**Front:** State the prism formula relating refractive index $\mu$, apex angle $A$, and minimum deviation $\delta_{\min}$.

**Hint:** Substitute symmetric conditions $i = \frac{\delta_{\min} + A}{2}$ and $r_1 = \frac{A}{2}$ into Snell's law.

**Solution:**
**Answer:** The prism formula is:
$$\mu = \frac{\sin\left(\frac{\delta_{\min} + A}{2}\right)}{\sin\left(\frac{A}{2}\right)}$$

---

## Card 6
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [deviation-curve, graph, reversibility]
- **Source:** lesson notes (Graph of Angle of Deviation vs. Angle of Incidence)
- **Asset:** assets/minimum-deviation-graph.webp

**Front:** Describe the key geometric features of the $\delta$ versus $i$ U-shaped curve for a prism.

**Hint:** Consider symmetry, the minimum point, and multiple incidence angles for a given deviation.

**Solution:**
**Answer:** 
1. The curve is an asymmetric U-shape with a unique minimum deviation $\delta_{\min}$ at $i = e$.
2. For any deviation $\delta > \delta_{\min}$, there are two distinct angles of incidence ($i$ and $e$) due to light reversibility.
3. The curve starts at grazing emergence and ends at grazing incidence.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [total-internal-reflection, no-emergence, critical-angle]
- **Source:** lesson notes (Condition of No Emergence and Critical Angle)

**Front:** What is the condition on the apex angle $A$ of a prism with refractive index $\mu$ such that no ray of light can emerge from the second face under any angle of incidence?

**Hint:** Consider the worst-case internal angle $r_2$ exceeding the critical angle $\theta_C$.

**Solution:**
**Answer:** 
1. For zero emergence even at grazing incidence ($r_1 = \theta_C$), we require $r_2 > \theta_C$.
2. Since $A = r_1 + r_2$, the condition is $A > 2\theta_C$, or equivalently $\mu > \operatorname{cosec}\left(\frac{A}{2}\right)$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [grazing-emergence, Snell-law, boundary-condition]
- **Source:** lesson notes (Condition of Grazing Emergence)

**Front:** Derive the minimum angle of incidence $i_{\min}$ for light to emerge from a prism of refractive index $\mu$ and apex angle $A$.

**Hint:** Set emergence angle $e = 90^\circ$ and work backward using $r_2 = \theta_C$.

**Solution:**
**Answer:** 
1. For grazing emergence, $e = 90^\circ \implies r_2 = \theta_C$, so $r_1 = A - \theta_C$.
2. Applying Snell's law at the first face: $\sin i = \mu \sin(A - \theta_C)$.
3. Expanding gives $i = \sin^{-1}\left[\sqrt{\mu^2 - 1}\sin A - \cos A\right]$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [maximum-deviation, grazing-incidence]
- **Source:** lesson notes (Condition of Maximum Deviation)

**Front:** Write the expression for the maximum deviation $\delta_{\max}$ produced by a prism when light strikes the first face at grazing incidence ($i = 90^\circ$).

**Hint:** Use $r_1 = \theta_C$, $r_2 = A - \theta_C$, and $\delta = i + e - A$.

**Solution:**
**Answer:** 
1. At $i = 90^\circ$, $r_1 = \theta_C$ and $r_2 = A - \theta_C$.
2. Emergence angle $e = \sin^{-1}\left[\mu \sin(A - \theta_C)\right]$.
3. Maximum deviation is $\delta_{\max} = 90^\circ + \sin^{-1}\left[\mu \sin(A - \theta_C)\right] - A$.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [thin-prism, small-angle, deviation]
- **Source:** lesson notes (Thin Prisms and Image Formation)

**Front:** State the deviation formula for a thin prism (apex angle $A \le 10^\circ$) and explain its most notable property regarding incidence angle.

**Hint:** Use $\sin \theta \approx \theta$ for small angles.

**Solution:**
**Answer:** 
1. The deviation is $\delta = A(\mu - 1)$.
2. Its notable property is that **deviation is independent of the angle of incidence $i$** for small angles.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [prism, slab, dispersion, comparison]
- **Source:** lesson notes (Characteristics of a Prism & Cauchy's Formula)

**Front:** Compare the optical behavior of a parallel-sided glass slab versus a triangular glass prism when white light passes through them.

**Hint:** Consider the relative orientation of refracting surfaces and emergent rays.

**Solution:**
**Answer:** 
1. **Glass Slab:** Refracting faces are parallel; emergent rays are parallel to incident rays, producing zero net angular dispersion and no net deviation.
2. **Prism:** Refracting faces are inclined; emergent rays are permanently deflected and dispersed into a continuous color spectrum.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dispersion, cauchy-formula, wavelength]
- **Source:** lesson notes (Dispersion of White Light and Cauchy's Formula)

**Front:** What physical phenomenon causes white light to disperse into a spectrum inside a transparent prism, and what equation relates refractive index to wavelength?

**Hint:** Relate wave speed inside the medium to wavelength.

**Solution:**
**Answer:** 
1. Dispersion occurs because refractive index $\mu$ depends on wavelength ($\mu_v > \mu_r$).
2. Governing equation is Cauchy's formula: $\mu(\lambda) = a + \frac{b}{\lambda^2}$.

---

## Card 13
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [angular-dispersion, thin-prism]
- **Source:** lesson notes (Angular Dispersion and Mean Deviation)

**Front:** Write the formula for angular dispersion $\theta$ produced by a thin prism in terms of violet refractive index $\mu_v$, red refractive index $\mu_r$, and apex angle $A$.

**Hint:** Subtract deviation of red light from deviation of violet light.

**Solution:**
**Answer:** The angular dispersion is:
$$\theta = \delta_v - \delta_r = (\mu_v - \mu_r)A$$

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [mean-deviation, yellow-light, refractive-index]
- **Source:** lesson notes (Angular Dispersion and Mean Deviation)

**Front:** How is the mean deviation $\delta_y$ defined for a prism, and how is the yellow refractive index $\mu_y$ typically approximated if not given?

**Hint:** Yellow sits in the optical middle of the visible spectrum.

**Solution:**
**Answer:** 
1. Mean deviation is $\delta_y = (\mu_y - 1)A$.
2. When $\mu_y$ is unstated, it is approximated as $\mu_y \approx \frac{\mu_v + \mu_r}{2}$.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dispersive-power, dimensionless]
- **Source:** lesson notes (Dispersive Power)

**Front:** Define dispersive power $\omega$ of a prism material and state whether it depends on the apex angle $A$.

**Hint:** Compare angular dispersion to mean deviation.

**Solution:**
**Answer:** 
1. Dispersive power is $\omega = \frac{\mu_v - \mu_r}{\mu_y - 1} = \frac{\theta}{\delta_y}$.
2. It is a material-only property and **does not depend** on apex angle $A$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [achromatic, combination, dispersion-without-deviation]
- **Source:** lesson notes (Achromatic Combination)

**Front:** What is an achromatic prism combination, and what is the primary condition required for two thin prisms to achieve it?

**Hint:** Net angular dispersion must vanish while net deviation remains non-zero.

**Solution:**
**Answer:** 
1. An achromatic combination bends white light without splitting it into colors ($\theta_{\text{net}} = 0$).
2. Condition: $\theta + \theta' = 0 \implies \omega\delta + \omega'\delta' = 0$, with apexes pointing in opposite directions.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [additive-combination, prism]
- **Source:** lesson notes (Additive Prism Combination)

**Front:** What happens when two thin prisms are placed with their bases on the same side (additive combination)?

**Hint:** Both bend light and disperse colors in the same direction.

**Solution:**
**Answer:** 
1. Their angular dispersions and mean deviations simply add up:
$$\theta_{\text{total}} = \theta + \theta' \quad \text{and} \quad \delta_{\text{total}} = \delta + \delta'$$

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, prism, minimum-deviation]
- **Source:** lesson notes (Worked Examples & Properties)

**Front:** **Common Trap:** A student assumes that minimum deviation occurs when the angle of incidence equals the angle of emergence only for equilateral prisms. Is this correct? Explain.

**Hint:** Does minimum deviation depend on prism symmetry or material properties?

**Solution:**
**Answer:** 
**Answer:** Incorrect. Minimum deviation always occurs when $i = e$ and $r_1 = r_2 = \frac{A}{2}$, regardless of whether the prism is equilateral or isosceles. Symmetry is a universal condition for $\delta_{\min}$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, total-internal-reflection, emergence]
- **Source:** lesson notes (Condition of No Emergence)

**Front:** **Common Trap:** A ray enters a prism with $i = 90^\circ$ and the student calculates $r_1 = \theta_C$. They conclude that light always emerges if $A < \theta_C$. Why is this reasoning flawed?

**Hint:** Check the condition at the *second* refracting surface ($r_2$).

**Solution:**
**Answer:** 
**Answer:** Flawed because emergence depends on $r_2$, not just $r_1$. Since $r_1 + r_2 = A$, an incident ray can still undergo total internal reflection at the second face if $r_2 > \theta_C$, even if $r_1 < \theta_C$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, prism-formula, calculation]
- **Source:** lesson notes & quiz adapted (prd-3)

**Front:** An equilateral prism ($A = 60^\circ$) produces a minimum deviation of $\delta_{\min} = 60^\circ$ for monochromatic light. Calculate its refractive index $\mu$.

**Hint:** Use the prism formula with $A = 60^\circ$ and $\delta_{\min} = 60^\circ$.

**Solution:**
**Answer:** 
1. Substitute into prism formula: $\mu = \frac{\sin\left(\frac{60^\circ + 60^\circ}{2}\right)}{\sin\left(\frac{60^\circ}{2}\right)}$.
2. $\mu = \frac{\sin 60^\circ}{\sin 30^\circ} = \frac{\sqrt{3}/2}{1/2} = \sqrt{3}$.
