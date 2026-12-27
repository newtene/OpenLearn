---
deckId: "jee-physics-ray-optics-lens-combinations-silvering-deck-01"
lessonId: "jee-physics-ray-optics-lens-combinations-silvering"
title: "Lens Combinations, Cutting, and Silvered Lenses"
subject: "Physics"
chapter: "Ray Optics"
description: "Master lens combinations in contact and separated by distance, lens cutting and recombination, multi-layer lenses, the Bessel displacement method, and silvered lens mirror combinations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** lens-combinations, contact, optics
- **Source:** Section 2 (Combination of Thin Lenses in Contact)
- **Front:** What is the rule for finding the net lateral magnification $m$ when multiple thin lenses are placed coaxially in contact?
- **Hint:** Think about how the image formed by the first lens becomes the object for the second, and how individual magnification scales image size.
- **Solution:** **Answer:** The net lateral magnification $m$ of a combined system of thin lenses in contact is the algebraic product of the individual magnifications of each lens ($m = m_1 \times m_2 \times m_3 \times \dots$).

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** equivalent-focal-length, lens-combination, power
- **Source:** Section 2 (Deriving the Equivalent Focal Length)
- **Front:** What is the formula relating the equivalent focal length $f$ of two or more thin lenses placed coaxially in contact to their individual focal lengths $f_1, f_2, f_3, \dots$?
- **Hint:** Consider the sum of inverse focal lengths analogous to resistors in parallel.
- **Solution:** **Answer:** The equivalent focal length $f$ is given by $\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} + \frac{1}{f_3} + \dots$, where each focal length must be substituted with its proper sign ($+$ for converging, $-$ for diverging).

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** lens-power, diopters, equivalent-power
- **Source:** Section 2 (Deriving the Equivalent Focal Length)
- **Front:** How does the equivalent power $P$ of thin lenses in contact relate to the individual powers $P_1, P_2, P_3, \dots$ of the lenses?
- **Hint:** Recall that power is defined as $P = \frac{\mu}{f}$ (or $1/f$ in air) and powers add algebraically.
- **Solution:** **Answer:** The equivalent optical power $P$ is the algebraic sum of the individual powers: $P = P_1 + P_2 + P_3 + \dots$.

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** lens-combination, thin-lens-formula, focal-length
- **Source:** Section 2 (Deriving the Equivalent Focal Length)
- **Front:** Outline the step-by-step derivation for the equivalent focal length $f$ of two thin lenses in contact ($f_1$ and $f_2$) using the thin-lens formula.
- **Hint:** Write the thin-lens equation for the first lens forming intermediate image $v_1$, then for the second lens taking $v_1$ as object distance, and add the equations.
- **Solution:** **Answer:** (1) For lens 1, $\frac{1}{v_1} - \frac{1}{u} = \frac{1}{f_1}$. (2) For lens 2 acting on intermediate image $v_1$, $\frac{1}{v} - \frac{1}{v_1} = \frac{1}{f_2}$. (3) Adding both equations eliminates $\frac{1}{v_1}$ to yield $\frac{1}{v} - \frac{1}{u} = \frac{1}{f_1} + \frac{1}{f_2} = \frac{1}{f}$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** separated-lenses, parallel-rays, optical-instruments
- **Source:** Section 3 (Example 1: Two Converging Lenses Separated by Distance $d$)
- **Front:** Two converging lenses with focal lengths $f_1$ and $f_2$ are separated by a distance $d$. What condition on $d$ ensures that parallel incident rays emerge from the second lens as a parallel beam?
- **Hint:** The second focus of the first lens must coincide with the first focus of the second lens.
- **Solution:** **Answer:** (1) Parallel incident rays converge at the second focus of lens 1, at distance $f_1$ to its right. (2) For lens 2 to output parallel rays, the incoming rays must diverge from its first focus, at distance $f_2$ to its left. (3) Therefore, the required separation is $d = f_1 + f_2$.

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** lens-cutting, transverse-cut, longitudinal-cut, focal-length
- **Source:** Section 4 (Cutting of Lenses and Recombining the Parts)
- **Front:** Compare how the focal length $f$ and light-transmitting aperture change when an equi-convex lens is cut (a) perpendicularly (transversely) across the principal axis versus (b) horizontally (longitudinally) along the principal axis.
- **Hint:** Consider whether surface curvatures change or whether cross-sectional area halves.
- **Solution:** **Answer:** (1) **Transverse cut:** Each half becomes plano-convex with focal length $f' = 2f$, while the aperture and light intensity remain unchanged. (2) **Longitudinal cut:** Each half retains the original focal length $f' = f$, but the cross-sectional aperture area is halved, reducing image intensity by half.

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** multi-layer-lens, refractive-index, multiple-images
- **Source:** Section 5 (Lenses Made of Multiple Refractive-Index Layers)
- **Front:** How many distinct focal lengths and images are produced by a single lens constructed from horizontal strips or layers of two different refractive indices ($\mu_1$ and $\mu_2$)?
- **Hint:** Recall that $\frac{1}{f} \propto (\mu - 1)$ for fixed radii of curvature.
- **Solution:** **Answer:** (1) Since $\frac{1}{f} = (\mu - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$, each refractive index layer $\mu$ produces its own unique focal length. (2) Thus, a lens with two distinct refractive index layers produces **two distinct focal lengths and forms two distinct images**.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** displacement-method, bessel-method, quadratic-equation
- **Source:** Section 6 (The Displacement Method for a Converging Lens)
- **Front:** When a converging lens is placed between an object and a screen fixed at distance $D$, what quadratic equation in the lens position $a$ governs the formation of sharp images?
- **Hint:** Set object distance $u = -a$ and image distance $v = +(D - a)$ in the thin-lens formula.
- **Solution:** **Answer:** (1) Substituting $u = -a$ and $v = D - a$ into $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$ gives $\frac{1}{D - a} + \frac{1}{a} = \frac{1}{f}$. (2) Cross-multiplying yields the quadratic equation $a^2 - Da + fD = 0$.

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** displacement-method, focal-length, screen-distance
- **Source:** Section 6 (Deriving the Quadratic Equation and Focal Length Formula)
- **Front:** What is the formula for the focal length $f$ of a converging lens in terms of the screen-to-object distance $D$ and the separation $d$ between the two valid lens positions in the displacement method?
- **Hint:** Use the roots of the quadratic equation $a^2 - Da + fD = 0$ where $d = \lvert a_1 - a_2 \rvert = \sqrt{D^2 - 4fD}$.
- **Solution:** **Answer:** The focal length $f$ is given by $f = \frac{D^2 - d^2}{4D}$, where $D$ is the fixed distance between the object and the screen, and $d$ is the distance between the two lens positions that form sharp images.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** displacement-method, minimum-distance, discriminant
- **Source:** Section 6 (Minimum Screen-to-Object Distance $D \ge 4f$)
- **Asset:** assets/bessel-method.webp
- **Front:** Derive the condition $D \ge 4f$ for a real image to be formed on the screen in the displacement method.
- **Hint:** Examine the discriminant of the quadratic equation $a^2 - Da + fD = 0$ for real roots.
- **Solution:** **Answer:** (1) The lens position equation $a^2 - Da + fD = 0$ must have real roots for the lens to occupy valid physical positions. (2) Setting the discriminant $\Delta = b^2 - 4ac \ge 0$ gives $D^2 - 4fD \ge 0$. (3) Dividing by $D$ yields $D \ge 4f$, establishing $D_{\min} = 4f$.

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** displacement-method, magnification, object-height
- **Source:** Section 6 (Lateral Magnification in the Displacement Method)
- **Front:** What is the geometric relationship between the object height $H$ and the two image heights $h_1$ and $h_2$ formed at the two lens positions in the displacement method?
- **Hint:** Note that the product of lateral magnifications $m_1 m_2 = 1$.
- **Solution:** **Answer:** The object height $H$ is the geometric mean of the two image heights: $H = \sqrt{h_1 h_2}$, derived from the reciprocal property of the two lens positions ($m_1 m_2 = 1$).

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** silvered-lens, mirror-combination, effective-focal-length
- **Source:** Section 7 (Silvered Lenses / Lens-Mirror Combinations)
- **Front:** When one surface of a thin lens is silvered, explain the sequence of optical events a light ray undergoes and write the general formula for the reciprocal of its effective focal length $\frac{1}{F}$.
- **Hint:** Trace refraction in, reflection from the silvered surface, and refraction out.
- **Solution:** **Answer:** (1) Light refracts through the unsilvered lens surface, reflects off the silvered mirror surface, and refracts again exiting the lens. (2) The equivalent focal length formula sums all optical element reciprocals: $\frac{1}{F} = \frac{1}{f} + \frac{1}{f_m} + \frac{1}{f} = \frac{2}{f} + \frac{1}{f_m}$.

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** plano-convex, silvered-lens, effective-focal-length
- **Source:** Section 7 (Case 1: Plano-Convex Lens Silvered at Its Plane Surface)
- **Asset:** assets/lens-shapes.webp
- **Front:** What is the effective focal length $F$ of a plano-convex lens (focal length $f$, refractive index $\mu$, radius $R$) when its **flat surface** is silvered?
- **Hint:** The plane mirror has $f_m = \infty$, so $\frac{1}{f_m} = 0$.
- **Solution:** **Answer:** (1) Using $\frac{1}{F} = \frac{2}{f} + \frac{1}{f_m}$ with $f_m = \infty$, we get $\frac{1}{F} = \frac{2}{f}$. (2) Since $\frac{1}{f} = \frac{(\mu - 1)}{R}$, the effective focal length is $F = \frac{f}{2} = \frac{R}{2(\mu - 1)}$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** plano-convex, convex-silvered, effective-focal-length
- **Source:** Section 7 (Case 2: Plano-Convex Lens Silvered at Its Convex Surface)
- **Front:** What is the effective focal length $F$ of a plano-convex lens of refractive index $\mu$ and radius of curvature $R$ when its **curved (convex) surface** is silvered?
- **Hint:** The curved surface acts as both a refracting lens surface and a concave mirror of focal length $f_m = \frac{R}{2}$.
- **Solution:** **Answer:** (1) Here $f = \frac{R}{\mu - 1}$ (lens refraction twice) and mirror focal length $f_m = \frac{R}{2}$. (2) Substituting into $\frac{1}{F} = \frac{2}{f} + \frac{1}{f_m} = \frac{2(\mu - 1)}{R} + \frac{2}{R} = \frac{2\mu}{R}$, giving $F = \frac{R}{2\mu}$.

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** general-convex-lens, silvered-lens, mirror-formula
- **Source:** Section 7 (General Convex Lens Silvered at Its Second Surface)
- **Front:** For any general thin convex lens with radii $R_1$ and $R_2$ whose second surface ($R_2$) is silvered, what is the formula for the effective focal length $F$, and how is final image formation calculated?
- **Hint:** Combine lens refraction twice with concave mirror reflection at radius $R_2$, then use the mirror formula.
- **Solution:** **Answer:** (1) The effective focal length is given by $\frac{1}{F} = \frac{2}{f} + \frac{2}{R_2} = 2(\mu - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right) + \frac{2}{R_2}$. (2) Once $F$ is found, treat the silvered combination as a spherical mirror and apply the standard mirror formula $\frac{1}{v} + \frac{1}{u} = \frac{1}{F}$ to locate the image.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** silvered-lens, plano-convex, focal-length-comparison
- **Source:** Section 7 (Case 1 vs Case 2 comparison)
- **Front:** Compare the effective focal lengths of a plano-convex lens ($\mu = 1.5, R = 30\text{ cm}$) when silvered at (a) its flat surface versus (b) its curved convex surface.
- **Hint:** Calculate $F_{\text{flat}} = \frac{R}{2(\mu - 1)}$ and $F_{\text{convex}} = \frac{R}{2\mu}$.
- **Solution:** **Answer:** (1) **Flat surface silvered:** $F = \frac{30}{2(1.5 - 1)} = \frac{30}{1} = 30\text{ cm}$. (2) **Convex surface silvered:** $F = \frac{30}{2 \times 1.5} = \frac{30}{3} = 10\text{ cm}$. (3) Silvering the curved surface provides stronger convergence ($10\text{ cm}$ vs $30\text{ cm}$).

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, silvered-lens, mirror-formula-vs-lens-formula
- **Source:** Section 9 (Common Mistakes and JEE Traps, Trap 3)
- **Front:** Why is it a critical error to use the thin-lens formula ($\frac{1}{v} - \frac{1}{u} = \frac{1}{F}$) when calculating image positions for a silvered lens?
- **Hint:** Consider whether light passes completely through the optical device or is reflected back out.
- **Solution:** **Answer:** (1) A silvered lens reflects light back into the incident medium rather than transmitting it through. (2) Therefore, it functions optically as a **mirror**, and you must always use the **mirror formula** $\frac{1}{v} + \frac{1}{u} = \frac{1}{F}$.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, lens-combination, sign-convention
- **Source:** Section 9 (Common Mistakes and JEE Traps, Trap 1)
- **Front:** What is the most common sign convention error when combining a converging lens ($f_1 = +20\text{ cm}$) and a diverging lens ($f_2 = -30\text{ cm}$) in contact?
- **Hint:** Do not blindly add positive magnitudes; remember converging is positive and diverging is negative.
- **Solution:** **Answer:** (1) Mistakenly adding magnitudes ($20 + 30 = 50$). (2) Correctly substituting signed focal lengths: $\frac{1}{f} = \frac{1}{+20} + \frac{1}{-30} = \frac{3 - 2}{60} = \frac{1}{60}$, yielding $f = +60\text{ cm}$ (converging).

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** displacement-method, bessel-method, experiment, asset
- **Source:** Section 6 (The Displacement Method for a Converging Lens)
- **Asset:** assets/bessel-method.webp
- **Front:** In the Bessel displacement method diagram, what physical significance do the two lens positions $a_1$ and $a_2$ hold regarding object and image distances?
- **Hint:** By the principle of reversibility of light, if lens at $a_1$ has object distance $u$ and image distance $v$, then at position $a_2$ their roles are swapped.
- **Solution:** **Answer:** (1) At position $a_1$, object distance is $-a_1$ and image distance is $+(D - a_1)$. (2) At position $a_2$, object distance is $-(D - a_1)$ and image distance is $+a_1$. (3) The two positions are symmetric inverses of each other, confirming $a_1 + a_2 = D$ and $a_1 a_2 = fD$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** practice-problem, displacement-method, silvered-lens
- **Source:** Adapted from Section 8 (Example 3 / Quiz lcs-4)
- **Front:** In a displacement method experiment with $D = 90\text{ cm}$ and $d = 30\text{ cm}$, what is the focal length $f$ of the lens, and is the screen-to-object distance valid for real image formation?
- **Hint:** Use $f = \frac{D^2 - d^2}{4D}$ and check whether $D \ge 4f$.
- **Solution:** **Answer:** (1) $f = \frac{90^2 - 30^2}{4 \times 90} = \frac{8100 - 900}{360} = 20\text{ cm}$. (2) Since $4f = 80\text{ cm}$ and $D = 90\text{ cm}$, the condition $D \ge 4f$ is satisfied, so real sharp images are successfully formed on the screen.
