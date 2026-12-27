---
deckId: "jee-physics-wave-optics-youngs-double-slit-experiment-deck-01"
lessonId: "jee-physics-wave-optics-youngs-double-slit-experiment"
title: "Youngs Double Slit Experiment Fundamentals and Approximations"
subject: "Physics"
chapter: "Wave Optics"
description: "Coherence, wavefront division, exact vs approximate path difference, and fringe width formulas in YDSE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, coherence]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md
- **Asset:** assets/youngs-double-slit-setup.webp

**Front:** What optical condition must be satisfied by the two light sources in Young's Double Slit Experiment (YDSE) to produce a steady, observable interference pattern on the screen?

**Hint:** Think about phase relationships between independent light bulbs versus split wavefronts from a single source.

**Solution:**
**Answer:** The two light sources must be **coherent**, meaning they maintain a constant phase difference and the same frequency over time. In YDSE, this is achieved by splitting a single incoming wavefront into two secondary sources.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, wavefront-division]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Which fundamental optical method did Thomas Young use in his 1802 experiment to create two coherent sources from a single primary light source?

**Hint:** Consider whether amplitude or wavefront was divided when light passed through pinhole $S_0$.

**Solution:**
**Answer:** Thomas Young used **division of wavefront**. Light passing through a single narrow pinhole $S_0$ produces a spherical wavefront that simultaneously reaches pinholes $S_1$ and $S_2$, ensuring they act as coherent secondary sources.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, path-difference]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** What physical quantity determines whether two coherent light waves arriving at a point on the viewing screen will undergo constructive interference (bright fringe) or destructive interference (dark fringe)?

**Hint:** It relates to the difference in distance traveled by the two waves from the slits to the screen point.

**Solution:**
**Answer:** The **path difference** $\Delta x = S_1 P - S_2 P$ between the two waves. If $\Delta x$ is an integral multiple of $\lambda$, constructive interference occurs; if $\Delta x$ is an odd multiple of $\frac{\lambda}{2}$, destructive interference occurs.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, path-difference]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Write the exact formula for the path difference $\Delta x = S_1 P - S_2 P$ at any point $P$ on the screen, located at vertical coordinate $y$ from the central axis, given slit separation $d$ and screen distance $D$.

**Hint:** Use the right-angled triangles formed by $S_1$, $S_2$, and $P$ with Pythagorean distances.

**Solution:**
**Answer:** The exact path difference is given by:
$$\Delta x = \sqrt{\left(y + \frac{d}{2}\right)^2 + D^2} - \sqrt{\left(y - \frac{d}{2}\right)^2 + D^2}$$

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, approximation]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md
- **Asset:** assets/two-slit-approximation-svg.webp

**Front:** Under the far-field approximation ($D \gg d$), what simple trigonometric expression represents the path difference $\Delta x$ in terms of slit separation $d$ and angle $\theta$?

**Hint:** Drop a perpendicular from $S_2$ onto ray $S_1 P$ to form a right-angled triangle.

**Solution:**
**Answer:** Under Approximation I ($D \gg d$), the path difference is:
$$\Delta x = d\sin\theta$$

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, approximation]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md
- **Asset:** assets/double-slit-geometry-svg.webp

**Front:** Under both far-field ($D \gg d$) and small-angle ($y \ll D$) approximations, write the linear path difference formula $\Delta x$ in terms of $d$, $y$, and $D$.

**Hint:** Use the small-angle substitution $\sin\theta \approx \tan\theta = \frac{y}{D}$.

**Solution:**
**Answer:** Under both approximations, the linear path difference is:
$$\Delta x = \frac{dy}{D}$$

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, maxima]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Derive the position formula $y_n$ for the $n$th bright fringe (maximum) from the central axis on the viewing screen, using the small-angle path difference formula $\Delta x = \frac{dy}{D}$.

**Hint:** Set $\Delta x$ equal to the condition for constructive interference ($n\lambda$) and solve for $y$.

**Solution:**
**Answer:** 
1. Constructive interference condition: $\Delta x = n\lambda$ for $n = 0, \pm 1, \pm 2, \dots$.
2. Substitute the small-angle path difference: $\frac{dy}{D} = n\lambda$.
3. Solve for $y$:
$$y_n = \frac{n\lambda D}{d}$$

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, minima]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Derive the position formula $y_n$ for the $n$th dark fringe (minimum) from the central axis on the viewing screen, where $n = 1, 2, 3, \dots$.

**Hint:** Set $\Delta x$ equal to the destructive interference condition $(2n - 1)\frac{\lambda}{2}$ and equate it to $\frac{dy}{D}$.

**Solution:**
**Answer:**
1. Destructive interference condition: $\Delta x = (2n - 1)\frac{\lambda}{2}$ for $n = 1, 2, 3, \dots$.
2. Substitute the path difference: $\frac{dy}{D} = \frac{(2n - 1)\lambda}{2}$.
3. Solve for $y$:
$$y_n = \frac{(2n - 1)\lambda D}{2d}$$

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, fringe-width]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** What is the formula for the fringe width $\beta$ (the distance between two successive bright or dark fringes) in YDSE?

**Hint:** Subtract the position of the $(n-1)$th maximum from the $n$th maximum ($y_{n+1} - y_n$).

**Solution:**
**Answer:** The fringe width is:
$$\beta = \frac{\lambda D}{d}$$

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, angular-width]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Write the formula for the angular fringe width $\alpha$ subtended by a single fringe at the slits in YDSE.

**Hint:** Divide the linear fringe width $\beta$ by the screen distance $D$.

**Solution:**
**Answer:** The angular fringe width is:
$$\alpha = \frac{\beta}{D} = \frac{\lambda}{d}$$

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, numerical]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** In a YDSE setup, $d = 2\text{ mm}$, $D = 2\text{ m}$, and $\lambda = 600\text{ nm}$. Calculate the fringe width $\beta$ and angular fringe width $\alpha$.

**Hint:** Substitute $\lambda = 600 \times 10^{-9}\text{ m}$, $D = 2\text{ m}$, and $d = 2 \times 10^{-3}\text{ m}$ into $\beta = \frac{\lambda D}{d}$.

**Solution:**
**Answer:**
1. $\beta = \frac{(600 \times 10^{-9}\text{ m}) \times 2\text{ m}}{2 \times 10^{-3}\text{ m}} = 6 \times 10^{-4}\text{ m} = 0.6\text{ mm}$.
2. $\alpha = \frac{\beta}{D} = \frac{6 \times 10^{-4}\text{ m}}{2\text{ m}} = 3 \times 10^{-4}\text{ rad}$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, numerical]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Find the distance of the 3rd dark fringe (minimum) from the central maximum in a YDSE where $d = 1\text{ mm}$, $D = 1\text{ m}$, and $\lambda = 500\text{ nm}$.

**Hint:** Use $y_n = \frac{(2n - 1)\lambda D}{2d}$ with $n = 3$.

**Solution:**
**Answer:**
1. Formula: $y_3 = \frac{(2(3) - 1)\lambda D}{2d} = \frac{5\lambda D}{2d}$.
2. Calculation: $y_3 = \frac{5 \times (500 \times 10^{-9}\text{ m}) \times 1\text{ m}}{2 \times 10^{-3}\text{ m}} = 1.25 \times 10^{-3}\text{ m} = 1.25\text{ mm}$.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, approximations]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** What is the precise geometric difference in applicability between Approximation I ($\Delta x = d\sin\theta$) and Approximation II ($\Delta x = \frac{dy}{D}$) in YDSE?

**Hint:** Consider whether screen distance $D \gg d$ alone is enough for both formulas, or if position $y$ relative to $D$ matters.

**Solution:**
**Answer:** 
- Approximation I ($\Delta x = d\sin\theta$) requires only $D \gg d$ (parallel rays).
- Approximation II ($\Delta x = \frac{dy}{D}$) requires **both** $D \gg d$ and $y \ll D$ (small angle $\theta$).

## Card 14
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, fringe-properties]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** How do all interference fringes (both bright and dark) compare in terms of individual width $\beta$ across a standard YDSE viewing screen?

**Hint:** Look at the fringe width formula $\beta = \frac{\lambda D}{d}$ and check if $n$ appears in it.

**Solution:**
**Answer:** All interference fringes in YDSE have **equal width** ($\beta = \frac{\lambda D}{d}$), unlike diffraction fringes where the central maximum is twice as wide as secondary maxima.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, common-mistakes]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Why is it incorrect to use the small-angle formula $y = \frac{n\lambda D}{d}$ when $n$ is very large (e.g., $n = 1000$ when $\frac{d}{\lambda} = 2000$)?

**Hint:** Check what happens to the small-angle assumption $y \ll D$ or $\sin\theta \approx \tan\theta$ at large angles $\theta$.

**Solution:**
**Answer:** At large orders $n$, the angle $\theta$ is large, so $y$ is comparable to $D$ ($y \ll D$ fails). The small-angle approximation $\sin\theta \approx \tan\theta$ breaks down, and one must use the exact parallel-ray formula $d\sin\theta = n\lambda$ with $y = D\tan\theta$.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, common-mistakes]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** An incoming light ray passes through two slits separated by distance $d$. A student writes $\Delta x = (2n + 1)\frac{\lambda}{2}$ for the $n$th dark fringe ($n = 1, 2, 3, \dots$). Explain why this formula index is a trap.

**Hint:** Test $n = 1$ in the student's formula and see what path difference it gives for the 1st dark fringe.

**Solution:**
**Answer:** For $n = 1$, $(2n+1)\frac{\lambda}{2}$ gives $\frac{3\lambda}{2}$ (the 2nd minimum), not $\frac{\lambda}{2}$ (the 1st minimum). The correct formula for $n = 1, 2, 3, \dots$ is $\Delta x = (2n - 1)\frac{\lambda}{2}$.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, schematic]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md
- **Asset:** assets/youngs-double-slit-setup.webp

**Front:** In the standard experimental schematic of YDSE (shown in the asset), what is the exact optical role of screen $A$ containing pinhole $S_0$ placed before the double slits $S_1$ and $S_2$?

**Hint:** Think about phase correlation between light coming from a broad source vs a single point source.

**Solution:**
**Answer:** Pinhole $S_0$ in screen $A$ acts as a single point source that illuminates both $S_1$ and $S_2$ with identical wavefronts, ensuring that $S_1$ and $S_2$ emit light waves with a fixed, stable phase relationship (coherence).

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, geometry]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md
- **Asset:** assets/two-slit-approximation-svg.webp

**Front:** In the parallel-ray geometric construction (Approximation I), how is the path difference segment $S_1 A$ graphically constructed between the two rays emerging from $S_1$ and $S_2$ towards point $P$?

**Hint:** Look at how perpendicular line $S_2 A$ interacts with ray $S_1 P$.

**Solution:**
**Answer:** A perpendicular $S_2 A$ is dropped from slit $S_2$ onto the ray traveling from slit $S_1$ to point $P$. The segment $S_1 A$ represents the extra distance traveled by ray $S_1 P$, yielding $\Delta x = d\sin\theta$.

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, high-order]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** In a YDSE with $d = 1\text{ mm}$, $D = 1\text{ m}$, and $\lambda = 0.5\text{ mm}$, calculate the distance of the 1st maximum from the central maximum and find the total number of maxima on the screen.

**Hint:** First evaluate $\frac{d}{\lambda} = 2$. For $n = 1$, find $\theta$ using $d\sin\theta = \lambda$, then find $y$.

**Solution:**
**Answer:**
1. Here $\frac{d}{\lambda} = \frac{1\text{ mm}}{0.5\text{ mm}} = 2$. For $n = 1$, $d\sin\theta = 1\lambda \implies \sin\theta = 0.5 \implies \theta = 30^\circ$.
2. Distance $y_1 = D\tan 30^\circ = 1\text{ m} \times \frac{1}{\sqrt{3}} = \frac{1}{\sqrt{3}}\text{ m}$.
3. Maximum order $n_{\max} = \lfloor \frac{d}{\lambda} \rfloor = 2$. Total maxima = $2(2) + 1 = 5$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, review]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** If the entire YDSE apparatus (slits and viewing screen) is completely immersed in a transparent liquid of refractive index $\mu = \frac{4}{3}$, what happens to the fringe width $\beta$ on the screen?

**Hint:** Consider how wavelength $\lambda$ changes inside a medium of refractive index $\mu$.

**Solution:**
**Answer:**
1. Inside a medium of refractive index $\mu$, the wavelength becomes $\lambda' = \frac{\lambda}{\mu}$.
2. The new fringe width is $\beta' = \frac{\lambda' D}{d} = \frac{\lambda D}{\mu d} = \frac{\beta}{\mu}$.
3. Thus, fringe width decreases by a factor of $\frac{4}{3}$ (it becomes $\frac{3}{4}\beta$).
