---
deckId: "jee-physics-ray-optics-spherical-refraction-lenses-deck-02"
lessonId: "jee-physics-ray-optics-spherical-refraction-lenses"
title: "Refraction at Spherical Surfaces and Thin Lenses - Deck 2"
subject: "Physics"
chapter: "Ray Optics"
description: "Covers advanced lens optics, graph analysis, lens displacement method, chromatic aberration, and complex optical combinations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [graphical-analysis, lens-graphs]
- **Source:** spherical-refraction-lenses.md

**Front:** In a $\frac{1}{v}$ versus $\frac{1}{u}$ graph for real images formed by a convex lens, what does the intercept on either axis represent?
**Hint:** When $u = \infty$, what is $1/v$?
**Solution:**
**Answer:**
1. From $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$, rewriting gives $\frac{1}{v} = \frac{1}{u} + \frac{1}{f}$.
2. The intercept on both the $\frac{1}{v}$ and $\frac{1}{u}$ axes is equal to $\frac{1}{f}$ (the reciprocal of the focal length).

## Card 2
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [graph-intersection, coordinates]
- **Source:** spherical-refraction-lenses.md

**Front:** What are the coordinates $(1/u, 1/v)$ of the intersection point $C$ where a $45^\circ$ line from the origin meets the $\frac{1}{v}$ vs. $\frac{1}{u}$ curve for a convex lens?
**Hint:** Along $45^\circ$ line, $1/v = 1/u$.
**Solution:**
**Answer:**
1. Along the $45^\circ$ line, $\frac{1}{v} = \frac{1}{u}$.
2. Substituting into the lens equation: $\frac{2}{u} = \frac{1}{f} \implies \frac{1}{u} = \frac{1}{v} = \frac{1}{2f}$.
3. Coordinates are $\left(\frac{1}{2f}, \frac{1}{2f}\right)$.

## Card 3
- **Type:** application
- **Difficulty:** hard
- **Tags:** [displacement-method, lens-displacement, focal-length]
- **Source:** spherical-refraction-lenses.md

**Front:** Explain the displacement method (Uchida's method) for measuring the focal length $f$ of a convex lens keeping the distance $D$ between fixed object and screen constant.
**Hint:** There are two positions of the lens where sharp images form.
**Solution:**
**Answer:**
1. For a fixed object-to-screen distance $D$ ($D > 4f$), a convex lens forms sharp images at two positions separated by distance $x$.
2. The focal length is given by $f = \frac{D^2 - x^2}{4D}$.

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [displacement-method, magnification-product]
- **Source:** spherical-refraction-lenses.md

**Front:** In the lens displacement method with object-screen distance $D$, what is the relationship between the magnifications $m_1$ and $m_2$ at the two lens positions?
**Hint:** Product of magnifications equals unity or minus one?
**Solution:**
**Answer:**
1. Let $m_1 = v_1/u_1$ and $m_2 = v_2/u_2$.
2. Since the object and screen positions interchange between the two lens locations, $v_1 = u_2$ and $u_1 = v_2$.
3. Therefore, $m_1 m_2 = \left(\frac{v_1}{u_1}\right)\left(\frac{v_2}{u_2}\right) = 1$ (or product of magnitudes is 1, with one real inverted and another real inverted giving $m_1 m_2 = 1$).

## Card 5
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [chromatic-aberration, dispersion]
- **Source:** spherical-refraction-lenses.md

**Front:** Define **chromatic aberration** in lenses and state why it occurs.
**Hint:** Refractive index depends on wavelength ($\mu_{violet} > \mu_{red}$).
**Solution:**
**Answer:**
1. Chromatic aberration is the failure of a lens to focus all colors to the same point.
2. It occurs because the refractive index $\mu$ of lens material varies with wavelength ($\lambda$), causing violet light to bend more than red light ($\delta f = f_r - f_v$).

## Card 6
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [achromatic-combination, lenses]
- **Source:** spherical-refraction-lenses.md

**Front:** What is the condition for two thin lenses in contact to form an **achromatic combination** (free of chromatic aberration)?
**Hint:** Involves powers and dispersive powers $\omega_1, \omega_2$.
**Solution:**
**Answer:**
1. The condition for achromatic combination of two lenses in contact is:
   $$\frac{\omega_1}{f_1} + \frac{\omega_2}{f_2} = 0 \quad \text{or} \quad \omega_1 P_1 + \omega_2 P_2 = 0$$
2. Here $\omega_1, \omega_2$ are the dispersive powers of the two lens materials.

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [cut-lens, optical-centre, trap]
- **Source:** spherical-refraction-lenses.md

**Front:** **JEE Trap:** If a convex lens is cut vertically into two identical halves along its principal axis, what happens to the focal length of each half and the intensity of the image formed by one half?
**Hint:** Focal length depends on radii of curvature, not aperture size.
**Solution:**
**Answer:**
1. The focal length of each half **remains unchanged** because the surface curvatures ($R_1, R_2$) and refractive index $\mu$ are unaltered.
2. However, the light-gathering area (aperture) is halved, so the image intensity decreases (image becomes dimmer).

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [horizontal-cut-lens, optics]
- **Source:** spherical-refraction-lenses.md

**Front:** What happens if a convex lens is cut horizontally along its principal axis into two halves, and the two halves are separated vertically?
**Hint:** Forms two images of a single object (Billet's split lens setup).
**Solution:**
**Answer:**
1. Each half lens forms its own complete image of the object.
2. Two distinct images are formed on the screen separated by a small vertical distance, functioning as two coherent sources in interference experiments.

## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [spherical-aberration, optical-defects]
- **Source:** spherical-refraction-lenses.md

**Front:** What is **spherical aberration** in spherical lenses, and how can it be minimized?
**Hint:** Marginal rays focus closer to the lens than paraxial rays.
**Solution:**
**Answer:**
1. Spherical aberration is the optical defect where marginal rays (far from the principal axis) focus closer to the lens than paraxial rays, blurring the image.
2. It can be minimized by using annular stops, aspheric lenses, or combining converging and diverging lenses.

## Card 10
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [fluid-lens, coated-lens, combination]
- **Source:** spherical-refraction-lenses.md

**Front:** A plano-convex glass lens ($\mu_g = 1.5$) is filled with a transparent liquid of refractive index $\mu_l = 4/3$ on its flat side, forming a concavo-convex liquid lens. What is the focal length of the combination if the glass radius is $R$?
**Hint:** $1/f_{eq} = 1/f_{glass} + 1/f_{liquid}$.
**Solution:**
**Answer:**
1. Glass plano-convex lens: $\frac{1}{f_g} = (1.5 - 1)\left(\frac{1}{R} - \frac{1}{\infty}\right) = \frac{0.5}{R}$.
2. Liquid concavo-convex lens: $\frac{1}{f_l} = \left(\frac{4}{3} - 1\right)\left(\frac{1}{\infty} - \frac{1}{R}\right) = -\frac{1}{3R}$.
3. Combined focal length: $\frac{1}{f} = \frac{0.5}{R} - \frac{1}{3R} = \frac{1}{6R} \implies f = 6R$.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [real-depth-apparent-depth, spherical-vs-plane]
- **Source:** spherical-refraction-lenses.md

**Front:** Compare single spherical surface refraction with plane surface refraction in terms of magnification and formula complexity.
**Hint:** Spherical includes $R$; plane has $R \to \infty$.
**Solution:**
**Answer:**
1. Plane surface refraction is a special case of spherical surface refraction where radius of curvature $R \to \infty$.
2. Plane refraction formula is $\frac{\mu_2}{v} - \frac{\mu_1}{u} = 0 \implies \frac{v}{u} = \frac{\mu_2}{\mu_1}$, whereas spherical surface includes curvature term $\frac{\mu_2 - \mu_1}{R}$.

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [Newton-lens-formula, optics]
- **Source:** spherical-refraction-lenses.md

**Front:** State Newton's Lens Formula relating the distance of the object $x_1$ and image $x_2$ measured from the **first and second principal foci** respectively, and focal length $f$.
**Hint:** $x_1 x_2 = f^2$.
**Solution:**
**Answer:**
1. Newton's formula states:
   $$x_1 x_2 = f^2$$
2. Here $x_1$ is the distance of the object from the first focus $F_1$, and $x_2$ is the distance of the image from the second focus $F_2$.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [optical-instrument, lens-system]
- **Source:** spherical-refraction-lenses.md

**Front:** A convex lens of focal length $15\text{ cm}$ is placed in contact with a concave lens of focal length $25\text{ cm}$. Calculate the net power of the combination in dioptres.
**Hint:** $P = 1/f_1 + 1/f_2$ with $f$ in metres.
**Solution:**
**Answer:**
1. Focal lengths: $f_1 = +0.15\text{ m}$, $f_2 = -0.25\text{ m}$.
2. Powers: $P_1 = \frac{1}{0.15} = +\frac{20}{3}\text{ D}$, $P_2 = \frac{1}{-0.25} = -4\text{ D}$.
3. Net power: $P = \frac{20}{3} - 4 = \frac{8}{3} \approx +2.67\text{ D}$.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [sign-convention, virtual-object, trap]
- **Source:** spherical-refraction-lenses.md

**Front:** **JEE Trap:** Can an object distance $u$ ever be positive for a thin lens? Explain under what condition this occurs.
**Hint:** Virtual object formed by a preceding optical element.
**Solution:**
**Answer:**
1. **Yes**, $u$ is positive when a converging beam of light falls on the lens, creating a **virtual object** located behind the lens (to its right).
2. In this case, the incident rays are converging toward a point, so the object distance measured from $O$ in the direction of incident light is positive.

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [focal-length-definition, optical-physics]
- **Source:** spherical-refraction-lenses.md

**Front:** Why does a thin lens have two distinct focal lengths (first focal length $f_1$ and second focal length $f_2$)?
**Hint:** Consider media on both sides of the lens.
**Solution:**
**Answer:**
1. When the refractive index of the medium on the object side is identical to that on the image side ($\mu_1 = \mu_3$), the magnitudes of the first and second focal lengths are equal ($f_1 = f_2 = f$).
2. They differ only if the surrounding media on either side of the lens have different refractive indices.

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [lens-immersion, refractive-index]
- **Source:** spherical-refraction-lenses.md

**Front:** A glass lens ($\mu = 1.5$) has focal length $f_a$ in air. When immersed in a liquid of refractive index $\mu_l$, what is the general formula for its new focal length $f_l$ in terms of $f_a$?
**Hint:** Use ratio of lens-maker formulas in liquid vs air.
**Solution:**
**Answer:**
1. Ratio formula:
   $$\frac{f_l}{f_a} = \frac{(\mu_g - 1)}{\left(\frac{\mu_g}{\mu_l} - 1\right)}$$
2. If $\mu_l > \mu_g$, the sign of $f_l$ flips (converging lens acts as diverging).

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [silvered-lens-focal-length, application]
- **Source:** spherical-refraction-lenses.md

**Front:** A convex lens of focal length $20\text{ cm}$ ($\mu = 1.5$, equi-convex with radius $R = 20\text{ cm}$) has its back surface silvered. What is the focal length of the equivalent mirror?
**Hint:** $1/F = 2/f_L + 1/f_M$.
**Solution:**
**Answer:**
1. Lens focal length $f_L = 20\text{ cm} \implies P_L = +5\text{ D}$.
2. Silvered back surface acts as concave mirror of radius $R = 20\text{ cm}$, so $f_M = R/2 = 10\text{ cm} \implies P_M = 1/0.1 = +10\text{ D}$.
3. Equivalent power: $P_{eq} = 2(5) + 10 = +20\text{ D} \implies F_{eq} = -1/20\text{ m} = -5\text{ cm}$ (acting as concave mirror).

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [optical-axis, terminology]
- **Source:** spherical-refraction-lenses.md

**Front:** What is the geometrical definition of the principal axis of a thin lens?
**Hint:** Passes through centres of curvature and optical centre.
**Solution:**
**Answer:**
1. The principal axis is the straight line passing through the optical centre $O$ of the lens.
2. It is perpendicular to the lens surfaces and connects the centres of curvature $C_1$ and $C_2$ of the two spherical surfaces.

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [longitudinal-magnification, transverse-magnification]
- **Source:** spherical-refraction-lenses.md

**Front:** Compare transverse (lateral) magnification $m$ with longitudinal magnification $m_L$ for a small object placed along the principal axis of a thin lens.
**Hint:** $m_L = dv/du = m^2$.
**Solution:**
**Answer:**
1. Transverse magnification is $m = v/u$, measuring height ratio $h_i/h_o$.
2. Longitudinal magnification for a small length $du$ is $m_L = \frac{dv}{du} = m^2$, indicating that axial objects are magnified quadratically compared to lateral objects.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, lens-immersion]
- **Source:** spherical-refraction-lenses.quiz.json

**Front:** A thin lens has a focal length of $10\text{ cm}$ in air. The medium on one side of the lens is replaced by a medium of refractive index $\mu = 2$, and the lens surface in contact has radius $20\text{ cm}$. What is the new focal length?
**Hint:** Combine single surface refraction equations for parallel rays from air into medium $\mu = 2$.
**Solution:**
**Answer:**
1. For parallel rays ($u = -\infty$) from air ($\mu_1 = 1$) into medium $\mu_3 = 2$, adding single-surface equations gives:
   $$\frac{2}{v} = (\mu_L - 1)\left(\frac{1}{R_1} - \frac{1}{-20}\right) - \frac{1}{20} = \frac{1}{10} - \frac{1}{20} = \frac{1}{20}$$
2. Hence $v = 40\text{ cm}$.
3. **Answer:** D ($40\text{ cm}$).
