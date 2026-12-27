---
deckId: "jee-physics-wave-optics-single-slit-diffraction-deck-01"
lessonId: "jee-physics-wave-optics-single-slit-diffraction"
title: "Single Slit Diffraction Fundamentals and Intensity Distribution"
subject: "Physics"
chapter: "Wave Optics"
description: "Covers the definition of diffraction, Fresnel vs Fraunhofer regimes, phasor-addition derivation, intensity distribution, and minima conditions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["wave-optics", "diffraction", "fundamentals"]
- **Source:** single-slit-diffraction.md

**Front:** What is physical diffraction of waves, and how does it differ from rectilinear propagation in geometric optics?
**Hint:** Think about what happens when waves encounter corners or edges of obstacles/apertures.
**Solution:**
**Answer:**
1. Diffraction is the bending and spreading of waves around the corners of an obstacle or aperture whose size is comparable to the wavelength $\lambda$.
2. Geometric optics predicts sharp, straight-edged shadows (rectilinear propagation).
3. Diffraction demonstrates that waves spread into regions that geometric optics predicts should be completely dark.

## Card 2
- **Type:** application
- **Difficulty:** easy
- **Tags:** ["wave-optics", "diffraction", "everyday-phenomena"]
- **Source:** single-slit-diffraction.md

**Front:** Why can you hear someone talking around an open doorway from another room, but you cannot see them?
**Hint:** Compare the wavelength of speech sound waves and visible light waves to the width of a standard doorway.
**Solution:**
**Answer:**
1. Speech sound waves have wavelengths $\lambda \sim 1\text{ m}$, which is comparable to or larger than a doorway width ($a < 1\text{ m}$), causing strong diffraction (spreading over $180^\circ$).
2. Visible light has extremely short wavelengths ($\lambda \approx 5 \times 10^{-7}\text{ m} \ll a$), so diffraction is virtually unobservable.
3. Consequently, sound bends around the doorway into geometric shadow zones, while light travels in straight lines, casting sharp shadows.

## Card 3
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ["wave-optics", "fresnel", "fraunhofer"]
- **Source:** single-slit-diffraction.md

**Front:** What are the key distinctions between Fresnel (near-field) and Fraunhofer (far-field) diffraction?
**Hint:** Consider the position of the viewing screen and whether the rays reaching a point on the screen are parallel or divergent.
**Solution:**
**Answer:**
1. **Screen position:** Fresnel diffraction occurs close to the obstacle or slit; Fraunhofer diffraction occurs when the screen is very far away (at infinity).
2. **Ray geometry:** In Fresnel diffraction, rays reaching point $P$ are non-parallel (spherical wavefronts); in Fraunhofer diffraction, they are parallel (plane wavefronts).
3. **Experimental setup:** Fraunhofer diffraction is achieved in the lab by placing a converging lens right after the slit and observing the pattern at its focal plane.

## Card 4
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** ["wave-optics", "setup", "assets"]
- **Asset:** assets/single-slit-diffraction-setup.webp
- **Source:** single-slit-diffraction.md

**Front:** Describe the overall appearance of the single-slit diffraction pattern formed on a viewing screen when monochromatic light passes through a narrow slit of width $a$.
**Hint:** Look at the asset diagram showing the central bright band flanked by secondary fringes.
**Solution:**
**Answer:**
1. The pattern consists of a broad, intense **central bright band** flanked on both sides by alternating **dark and bright bands** of rapidly decreasing intensity.
2. About $85\%$ of the total transmitted beam power is concentrated within the central bright band.
3. The width of the entire pattern (and central band) is inversely proportional to the slit width $a$.

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** ["wave-optics", "phasors", "amplitude"]
- **Source:** single-slit-diffraction.md

**Front:** Using the phasor-addition model, how is the total phase difference $\beta$ between the top and bottom edges of a slit of width $a$ related to $\lambda$ and angle $\theta$?
**Hint:** Consider the path difference between light rays originating from the extreme top and bottom edges of the slit.
**Solution:**
**Answer:**
1. The ray from the top edge travels a longer distance than the ray from the bottom edge to reach angle $\theta$, creating a path difference $\Delta x = a \sin\theta$.
2. Phase difference $\beta$ is obtained by multiplying path difference by $\frac{2\pi}{\lambda}$.
3. Thus, total phase difference $\beta = \frac{2\pi}{\lambda} a \sin\theta$.

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** ["wave-optics", "phasors", "intensity"]
- **Source:** single-slit-diffraction.md

**Front:** Starting from the circular arc phasor model, derive the electric field amplitude $E_P$ at angle $\theta$ in single-slit diffraction.
**Hint:** Use arc length $E_0$, subtended angle $\beta$, and chord length of the circular arc.
**Solution:**
**Answer:**
1. Infinitesimally narrow strips form a circular arc of total length $E_0$ subtending angle $\beta$, with radius $R = \frac{E_0}{\beta}$.
2. The resultant amplitude $E_P$ is the chord of this arc, given by $2 R \sin(\beta/2)$.
3. Substituting $R$ gives $E_P = 2 \left(\frac{E_0}{\beta}\right) \sin\left(\frac{\beta}{2}\right) = E_0 \frac{\sin(\beta/2)}{\beta/2}$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["wave-optics", "intensity-formula", "formula"]
- **Source:** single-slit-diffraction.md

**Front:** State the exact intensity formula $I(\theta)$ for single-slit Fraunhofer diffraction in terms of central intensity $I_0$ and phase parameter $\beta$.
**Hint:** Intensity is proportional to the square of the electric field amplitude.
**Solution:**
**Answer:**
1. Since $I \propto E_P^2$ and $I_0 \propto E_0^2$, squaring the amplitude ratio gives the intensity formula.
2. $I = I_0 \left[\frac{\sin(\beta/2)}{\beta/2}\right]^2$.
3. Expressed in terms of slit width $a$ and angle $\theta$: $I = I_0 \left[\frac{\sin(\pi a \sin\theta / \lambda)}{\pi a \sin\theta / \lambda}\right]^2$.

## Card 8
- **Type:** definition
- **Difficulty:** medium
- **Tags:** ["wave-optics", "minima", "dark-fringes"]
- **Source:** single-slit-diffraction.md

**Front:** What is the fundamental condition for obtaining dark fringes (minima) in a single-slit diffraction pattern?
**Hint:** Set the numerator $\sin(\beta/2) = 0$ while ensuring the denominator is non-zero, and check the role of integer $m$.
**Solution:**
**Answer:**
1. Minima occur when the intensity $I = 0$, which happens when $\sin(\beta/2) = 0$ for non-zero $\beta/2$.
2. This leads to the condition: $\frac{\pi a \sin\theta}{\lambda} = m\pi$, where $m = \pm 1, \pm 2, \pm 3, \dots$.
3. Hence, $a \sin\theta = m\lambda$ ($m \neq 0$). Note that $m = 0$ corresponds to the central maximum, not a minimum.

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** ["wave-optics", "minima", "angular-position"]
- **Source:** single-slit-diffraction.md

**Front:** Write down the formula for the angular position $\theta_m$ of the $m$-th diffraction minimum for a slit of width $a$.
**Hint:** Isolate $\sin\theta$ from the diffraction minimum condition.
**Solution:**
**Answer:**
1. Start with the minimum condition: $a \sin\theta_m = m\lambda$.
2. Rearranging gives $\sin\theta_m = \frac{m\lambda}{a}$.
3. Here, $m = \pm 1, \pm 2, \pm 3, \dots$ represents the order of the diffraction minimum.

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["wave-optics", "angular-width", "central-maximum"]
- **Source:** single-slit-diffraction.md

**Front:** What is the full angular width $w_\theta$ of the central bright maximum in single-slit diffraction under small-angle approximations?
**Hint:** Find the angle of the first minimum ($\theta_1$) on either side of the center.
**Solution:**
**Answer:**
1. The first minimum on either side occurs at $\sin\theta_1 \approx \theta_1 = \frac{\lambda}{a}$.
2. The central maximum extends from $-\theta_1$ to $+\theta_1$.
3. Therefore, the full angular width is $w_\theta = 2\theta_1 = \frac{2\lambda}{a}$.

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["wave-optics", "linear-width", "screen"]
- **Source:** single-slit-diffraction.md

**Front:** State the formula for the linear width $w_x$ of the central bright maximum on a screen placed at distance $D$ from a slit of width $a$.
**Hint:** Multiply the full angular width by the screen distance $D$.
**Solution:**
**Answer:**
1. Linear width $w_x = D \cdot w_\theta$.
2. Since angular width $w_\theta = \frac{2\lambda}{a}$, substituting gives $w_x = \frac{2D\lambda}{a}$.
3. For a converging lens of focal length $f$ focusing the pattern at its focal plane, replace $D$ with $f$.

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ["wave-optics", "fringe-width", "comparison"]
- **Source:** single-slit-diffraction.md

**Front:** How does the width of the central bright maximum compare to the width of the secondary bright maxima in single-slit diffraction?
**Hint:** Check the angular span between consecutive minima for the central peak versus side peaks.
**Solution:**
**Answer:**
1. The central maximum spans from $m = -1$ to $m = +1$, covering an angular width of $\frac{2\lambda}{a}$.
2. Each secondary maximum is bounded between $m$ and $m+1$, giving an angular width of approximately $\frac{\lambda}{a}$.
3. Thus, the central maximum is **twice as wide** as any secondary side maximum.

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** ["wave-optics", "secondary-maxima", "intensity"]
- **Source:** single-slit-diffraction.md

**Front:** What are the approximate phase positions $\beta$ and intensities $I_m$ of the secondary (side) maxima in single-slit diffraction?
**Hint:** Look near half-integer multiples of $\pi$ and use the approximate peak formula.
**Solution:**
**Answer:**
1. Approximate positions occur near $\beta \approx \pm(2m + 1)\pi$ for $m = 1, 2, 3, \dots$.
2. Substituting into the intensity equation yields approximate intensities $I_m \approx \frac{I_0}{(m + 1/2)^2 \pi^2}$.
3. Specifically, the 1st side maximum is at $\beta \approx \pm 3\pi$ with $I_1 \approx 0.0450 I_0$ ($4.50\%$).

## Card 14
- **Type:** definition
- **Difficulty:** hard
- **Tags:** ["wave-optics", "secondary-maxima", "exact-values"]
- **Source:** single-slit-diffraction.md

**Front:** Why do exact calculations for secondary maxima differ from the approximate $\beta = \pm(2m+1)\pi$ condition? What are the exact values for the first side maximum?
**Hint:** The denominator $(\beta/2)^2$ also varies with $\beta$, shifting true peaks inward.
**Solution:**
**Answer:**
1. The denominator $(\beta/2)^2$ in $I = I_0 [\sin(\beta/2)/(\beta/2)]^2$ increases with $\beta$, pulling true maxima slightly inward toward the center.
2. Setting $\frac{dI}{d\beta} = 0$ yields the transcendental equation $\tan(\beta/2) = \beta/2$.
3. For the 1st side maximum, exact $\beta = \pm 2.860\pi$ and exact intensity $I_1 = 0.0472 I_0$ ($4.72\%$).

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["wave-optics", "slit-width", "wavelength-ratio"]
- **Source:** single-slit-diffraction.md

**Front:** How does the appearance of a single-slit diffraction pattern change as the ratio of slit width to wavelength ($a/\lambda$) decreases from very large to $a \le \lambda$?
**Hint:** Consider what happens to the angle of the first minimum $\sin\theta = \lambda/a$ as $a$ decreases.
**Solution:**
**Answer:**
1. When $a \gg \lambda$, $\theta_1$ is extremely small; light concentrates in the geometric shadow region with no noticeable spreading.
2. When $a = 5\lambda$ or $8\lambda$, distinct side fringes and a narrow central peak appear.
3. When $a \le \lambda$, only a single very broad central maximum remains; when $a < \lambda$, the central peak spreads over $180^\circ$ with zero side fringes.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** ["wave-optics", "common-mistakes", "trap"]
- **Source:** single-slit-diffraction.md

**Front:** **JEE Trap:** A student claims that in single-slit diffraction, $a \sin\theta = m\lambda$ gives the positions of bright fringes just like Young's Double Slit Experiment (YDSE). Why is this wrong?
**Hint:** Recall what $I$ evaluates to when $a \sin\theta = m\lambda$ ($m = \pm 1, \pm 2, \dots$).
**Solution:**
**Answer:**
1. **Wrong reasoning:** Assuming $a \sin\theta = m\lambda$ yields bright maxima in single-slit diffraction.
2. **Correct reality:** In single-slit diffraction, $a \sin\theta = m\lambda$ ($m = \pm 1, \pm 2, \dots$) specifies the **minima (dark fringes)**, because the numerator $\sin(\beta/2) = 0$ zeroes out the intensity.
3. In YDSE, $d \sin\theta = n\lambda$ gives bright fringes; confusing the two is a classic exam error.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** ["wave-optics", "common-mistakes", "radians"]
- **Source:** single-slit-diffraction.md

**Front:** **JEE Trap:** When evaluating the intensity ratio $\frac{\sin(\beta/2)}{\beta/2}$ for $\beta = 66\text{ rad}$, a student plugs $66^\circ$ into a calculator. Why is this catastrophic?
**Hint:** Check the units of $\beta$ arising from arc length geometry in the phasor derivation.
**Solution:**
**Answer:**
1. **Wrong reasoning:** Treating phase parameter $\beta$ as degrees instead of radians.
2. **Correct reality:** In the phasor derivation, $\beta$ represents total arc length subtended by an angle in **radians**, so $\beta$ must always be in radians.
3. Plugging degrees instead of radians completely distorts $\sin(\beta/2)$, yielding massive numerical errors.

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["wave-optics", "worked-example", "numerical"]
- **Source:** single-slit-diffraction.md

**Front:** Light of wavelength $6000\text{ \AA}$ is incident normally on a slit of width $2.4 \times 10^{-6}\text{ m}$. Calculate the angular position of the second minimum ($m = 2$).
**Hint:** Use the exact minimum condition $a \sin\theta = m\lambda$ without small-angle approximations.
**Solution:**
**Answer:**
1. Given $\lambda = 6 \times 10^{-7}\text{ m}$, $a = 2.4 \times 10^{-6}\text{ m}$, and $m = 2$.
2. Condition for 2nd minimum: $a \sin\theta = 2\lambda \implies \sin\theta = \frac{2(6 \times 10^{-7})}{2.4 \times 10^{-6}} = \frac{1}{2}$.
3. Therefore, $\theta = \arcsin(0.5) = 30^\circ$.

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["wave-optics", "worked-example", "linear-width"]
- **Source:** single-slit-diffraction.md

**Front:** Light of wavelength $5000\text{ \AA}$ passes through a slit of width $0.1\text{ mm}$ onto a screen $2\text{ m}$ away. What is the linear width of the central bright band?
**Hint:** Use the linear width formula $w_x = \frac{2D\lambda}{a}$.
**Solution:**
**Answer:**
1. Identify parameters: $D = 2\text{ m}$, $\lambda = 5 \times 10^{-7}\text{ m}$, $a = 1 \times 10^{-4}\text{ m}$.
2. Apply formula: $w_x = \frac{2(2)(5 \times 10^{-7})}{10^{-4}}$.
3. Calculate: $w_x = \frac{2 \times 10^{-6}}{10^{-4}} = 2 \times 10^{-2}\text{ m} = 20\text{ mm}$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** ["wave-optics", "quiz-derived", "power-fraction"]
- **Source:** single-slit-diffraction.md

**Front:** What percentage of total transmitted power is contained within the central bright band of a single-slit diffraction pattern, and between which minima is it bounded?
**Hint:** Recall energy distribution across central versus side peaks.
**Solution:**
**Answer:**
1. Approximately **$85\%$** of the total beam power lies within the central bright band.
2. This central band is bounded between the first diffraction minima at $m = -1$ and $m = +1$.
3. The remaining $15\%$ of power is distributed among the rapidly fading secondary side maxima.
