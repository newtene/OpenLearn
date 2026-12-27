---
deckId: "jee-physics-ray-optics-spherical-refraction-lenses-deck-01"
lessonId: "jee-physics-ray-optics-spherical-refraction-lenses"
title: "Refraction at Spherical Surfaces and Thin Lenses - Deck 1"
subject: "Physics"
chapter: "Ray Optics"
description: "Covers Cartesian sign convention, single spherical surface refraction, lens-makers formula, and fundamental thin lens optics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [sign-convention, optics-fundamentals]
- **Source:** lesson-intro

**Front:** In the Cartesian sign convention used for spherical refracting surfaces and thin lenses, which direction along the principal axis is assigned a positive sign?
**Hint:** Think about the path traveled by incoming light rays from the object.
**Solution:**
**Answer:**
1. The origin is established at the pole $P$ (for single surfaces) or optical centre $O$ (for thin lenses).
2. All distances measured strictly in the direction of incident light rays are taken as positive ($+$).
3. Distances measured against the direction of incident light are negative ($-$).

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [spherical-surface, refraction, formula]
- **Source:** single-spherical-surface

**Front:** State the fundamental formula relating object distance $u$, image distance $v$, radius of curvature $R$, and refractive indices $\mu_1$ and $\mu_2$ for refraction at a single spherical surface.
**Hint:** It connects $\mu_1/u$ and $\mu_2/v$ with $(\mu_2 - \mu_1)/R$.
**Solution:**
**Answer:**
1. The refraction formula is:
   $$\frac{\mu_2}{v} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R}$$
2. Here $\mu_1$ is the refractive index of the incident medium and $\mu_2$ is that of the refracting medium.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [spherical-surface, paraxial-approximation, optics-derivation]
- **Source:** single-spherical-surface

**Front:** What key geometric approximation is made regarding light rays when deriving the single spherical surface refraction formula?
**Hint:** Rays must be close and nearly parallel to the axis.
**Solution:**
**Answer:**
1. The derivation assumes **paraxial rays** (rays very close and nearly parallel to the principal axis).
2. Under this condition, angles of incidence ($i$) and refraction ($r$) are small, allowing the approximations $\sin\theta \approx \tan\theta \approx \theta$.

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [spherical-surface, apparent-depth, numerical]
- **Source:** single-spherical-surface

**Front:** A small fish lies inside a water-filled spherical bowl ($\mu = 4/3$) of radius $R = 10\text{ cm}$ at a distance of $6\text{ cm}$ from the centre, viewed from the closer pole. Set up the parameters to find its apparent position.
**Hint:** Use $u = -(10 - 6)$ and $R = -10\text{ cm}$ in the spherical surface formula.
**Solution:**
**Answer:**
1. Identify medium indices: $\mu_1 = 4/3$ (water), $\mu_2 = 1$ (air).
2. Object distance from pole: $u = -(10 - 4) = -6\text{ cm}$ (or $-4$ from centre, depending on side).
3. Surface radius from pole: $R = -10\text{ cm}$ (concave viewed from inside).

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [lenses, converging-diverging, classification]
- **Source:** thin-lenses-intro

**Front:** Compare the structural edge thickness of a convex (converging) lens versus a concave (diverging) lens in air.
**Hint:** Look at where the lens is thickest.
**Solution:**
**Answer:**
1. A **convex lens** is thicker at its middle / optical centre and thinner at its edges.
2. A **concave lens** is thinner at its middle and thicker at its outer edges (when surrounded by a rarer medium like air).

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [optical-centre, thin-lens]
- **Source:** thin-lenses-intro

**Front:** What is the defining optical property of the optical centre ($O$) of a thin lens?
**Hint:** Think about ray deviation through the centre.
**Solution:**
**Answer:**
1. The optical centre $O$ is a special point on the principal axis of a lens.
2. Any light ray passing through the optical centre emerges **completely undeviated** (though it may undergo a minor lateral shift for thick lenses, it is zero for thin lenses).

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [lens-formula, thin-lens]
- **Source:** thin-lenses-intro

**Front:** Write the thin lens formula connecting focal length $f$, object distance $u$, and image distance $v$.
**Hint:** It equates $1/f$ with a difference of inverse distances.
**Solution:**
**Answer:**
1. The thin lens formula is:
   $$\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$$
2. All distances are measured from the optical centre $O$ using the Cartesian sign convention.

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [ray-tracing, convex-lens, virtual-image]
- **Source:** thin-lenses-intro

**Asset:** assets/convex-lens-focus.webp
**Front:** According to standard ray-tracing rules for a converging lens, what happens to a ray initially parallel to the principal axis after refraction?
**Hint:** It passes through a specific focal point.
**Solution:**
**Answer:**
1. After refraction through a convex (converging) lens, a ray parallel to the principal axis converges and passes through the **second principal focus ($F_2$)**.
2. For a concave lens, it appears to diverge from the second focus.

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [focal-length, medium-change, trap]
- **Source:** lens-makers-formula

**Front:** **JEE Trap:** Does the focal length of a glass lens remain constant when it is immersed in water instead of air? Explain briefly.
**Hint:** Look at the $(\mu_L / \mu_M - 1)$ term in the lens-maker's formula.
**Solution:**
**Answer:**
1. **No**, the focal length changes because the relative refractive index $\mu_{rel} = \mu_L / \mu_M$ decreases when immersed in water ($\mu_M = 1.33$) compared to air ($\mu_M = 1.0$).
2. Consequently, the focal length increases (the lens becomes less converging).

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [lens-makers-formula, radii]
- **Source:** lens-makers-formula

**Front:** State the Lens-Maker's Formula for a thin lens of refractive index $\mu$ surrounded by air, in terms of its radii of curvature $R_1$ and $R_2$.
**Hint:** Involves $(\mu - 1)$ multiplied by $(1/R_1 - 1/R_2)$.
**Solution:**
**Answer:**
1. The formula is:
   $$\frac{1}{f} = (\mu - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$$
2. $R_1$ and $R_2$ are the radii of curvature of the first and second refracting surfaces respectively, signed according to Cartesian rules.

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [lens-makers-formula, two-surface-refraction]
- **Source:** lens-makers-formula

**Front:** Outline the two-step derivation logic for the lens-maker's formula using single spherical surface refraction.
**Hint:** Intermediate image acts as object for surface 2.
**Solution:**
**Answer:**
1. **Step 1:** Apply single surface refraction for surface 1 with radius $R_1$ to find the intermediate image position $v_1$.
2. **Step 2:** Treat $v_1$ as the virtual object distance for surface 2 (radius $R_2$), and add the two equations to eliminate $v_1$ and obtain the lens-maker's equation.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lens-formula, magnification, numerical]
- **Source:** thin-lenses-intro

**Front:** A convex lens has a focal length of $20\text{ cm}$. A real object is placed at $u = -30\text{ cm}$. Calculate the image distance $v$ and lateral magnification $m$.
**Hint:** Use $1/v - 1/u = 1/f$ and $m = v/u$.
**Solution:**
**Answer:**
1. Substitute $f = +20$ and $u = -30$:
   $$\frac{1}{v} - \frac{1}{-30} = \frac{1}{20} \implies \frac{1}{v} = \frac{1}{20} - \frac{1}{30} = \frac{1}{60} \implies v = +60\text{ cm}$$
2. Magnification: $m = \frac{v}{u} = \frac{60}{-30} = -2$. Image is real and inverted.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnification, transverse-magnification]
- **Source:** thin-lenses-intro

**Front:** Define the transverse (lateral) magnification $m$ for a thin lens in terms of image height $h_i$, object height $h_o$, image distance $v$, and object distance $u$.
**Hint:** Ratio of heights or ratio of distances.
**Solution:**
**Answer:**
1. Transverse magnification is defined as:
   $$m = \frac{h_i}{h_o} = \frac{v}{u}$$
2. Positive $m$ denotes an erect virtual image; negative $m$ denotes an inverted real image.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [power-of-lens, dioptre, comparison]
- **Source:** lens-combinations

**Front:** Compare the power $P$ of a converging lens and a diverging lens in terms of the sign of their focal lengths and dioptric values.
**Hint:** Power $P = 1/f$ (with $f$ in metres).
**Solution:**
**Answer:**
1. A **converging lens** has a positive focal length ($f > 0$), resulting in a **positive optical power** ($P > 0$ dioptres).
2. A **diverging lens** has a negative focal length ($f < 0$), resulting in a **negative optical power** ($P < 0$ dioptres).

## Card 15
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [lens-combination, power]
- **Source:** lens-combinations

**Front:** What is the equivalent focal length $F$ and equivalent power $P$ when two thin lenses of focal lengths $f_1$ and $f_2$ (or powers $P_1$ and $P_2$) are placed in contact coaxially?
**Hint:** Powers add algebraically.
**Solution:**
**Answer:**
1. Equivalent focal length:
   $$\frac{1}{F} = \frac{1}{f_1} + \frac{1}{f_2}$$
2. Equivalent power:
   $$P = P_1 + P_2$$

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [lens-separation, equivalent-focal-length, trap]
- **Source:** lens-combinations

**Front:** **JEE Trap:** For two thin lenses separated by a distance $d$, is the equivalent focal length given simply by $1/f_1 + 1/f_2$? State the correct formula.
**Hint:** Separation $d$ modifies the optical combination.
**Solution:**
**Answer:**
1. **No**, the simple sum formula only holds when lenses are in contact ($d = 0$).
2. When separated by distance $d$, the equivalent focal length $F$ is given by:
   $$\frac{1}{F} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}$$

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [silvered-lens, equivalent-mirror, application]
- **Source:** lens-combinations

**Front:** Describe the optical behavior of a thin convex lens whose flat (or curved) back surface is silvered, turning it into a silvered lens system acting as a mirror.
**Hint:** Equivalent system = two refractions through lens + one reflection from mirror.
**Solution:**
**Answer:**
1. A silvered lens acts as a single concave or convex equivalent mirror.
2. The equivalent optical power is:
   $$P_{eq} = 2P_L + P_M$$
   where $P_L$ is the power of the lens and $P_M$ is the power of the equivalent silvered reflecting surface.

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [aperture, intensity, optics]
- **Source:** thin-lenses-intro

**Front:** How does the intensity (brightness) $I$ of an image formed by a lens depend on its aperture diameter $D$?
**Hint:** Intensity is proportional to light-gathering area.
**Solution:**
**Answer:**
1. Light-gathering area of a lens aperture is proportional to $D^2$ ($\pi D^2 / 4$).
2. Therefore, image intensity is proportional to the square of the aperture diameter:
   $$I \propto D^2$$

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [real-virtual-images, lenses, comparison]
- **Source:** thin-lenses-intro

**Front:** Compare the image types formed by a convex lens versus a concave lens for a real object placed anywhere along the principal axis.
**Hint:** Convex can form both; concave forms only one type.
**Solution:**
**Answer:**
1. A **convex lens** can form both real (inverted) and virtual (erect) images depending on object distance relative to $F_1$.
2. A **concave lens** always forms a virtual, erect, and diminished image for any real object position.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, lens-optics]
- **Source:** spherical-refraction-lenses.quiz.json

**Front:** A real object is placed $30\text{ cm}$ in front of a converging lens of focal length $20\text{ cm}$. If the object is moved $1\text{ mm}$ closer to the lens, what is the approximate change in lateral magnification $dm$?
**Hint:** Use differential $dm = -\frac{f}{(f+u)^2} du$.
**Solution:**
**Answer:**
1. Given $f = +20\text{ cm}$, $u = -30\text{ cm}$, and $du = +0.1\text{ cm}$.
2. Substitute into $dm = -\frac{20}{(20 - 30)^2} (0.1) = -\frac{20}{100}(0.1) = -0.02$.
3. **Answer:** B ($dm = -0.02$).
