---
deckId: "jee-physics-wave-optics-ydse-variations-and-fringe-shapes-deck-01"
lessonId: "jee-physics-wave-optics-ydse-variations-and-fringe-shapes"
title: "YDSE Variations and Fringe Shapes Deck 1"
subject: "Physics"
chapter: "Wave Optics"
description: "Core concepts, formulas, derivations, and problem-solving techniques for YDSE white light interference, liquid immersion, pinhole fringe shapes, and oblique incidence."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, white-light]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** In a Young's Double-Slit Experiment (YDSE) performed with white light, what special feature appears at the geometric centre of the screen where the path difference is zero?

**Hint:** Consider what happens when all visible wavelengths ($\lambda_{\text{violet}}$ to $\lambda_{\text{red}}$) satisfy the constructive interference condition simultaneously.

**Solution:**
**Answer:** A bright white central maximum
1. At the geometric centre, the path difference $\Delta x = S_2 P - S_1 P = 0$ for every wavelength.
2. Every colour satisfies its constructive interference condition ($\Delta x = n\lambda = 0$) at this point.
3. All visible colours overlap constructively to form a distinct bright white central fringe.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, white-light]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** Why does white light interference produce only a few coloured fringes adjacent to the central maximum before fading into uniform white illumination?

**Hint:** Think about what happens at larger path differences where multiple wavelengths across the visible spectrum reinforce simultaneously.

**Solution:**
**Answer:** Overlapping of higher-order maxima for different wavelengths
1. Close to the centre, individual wavelengths fall out of phase at different path differences, creating coloured bands.
2. At larger path differences, multiple different visible wavelengths satisfy $\Delta x = n\lambda$ simultaneously.
3. The human eye perceives the overlap of all these high-order wavelengths as uniform white illumination.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, optical-path]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** What is the physical definition of optical path length ($\Delta x_{\text{opt}}$), and why is it useful in interference problems involving refractive media?

**Hint:** Compare the phase accumulated in a medium of refractive index $\mu$ over geometrical distance $\Delta x$ with travel in vacuum.

**Solution:**
**Answer:** $\Delta x_{\text{opt}} = \mu \Delta x$, representing the equivalent distance light would travel in a vacuum in the same time.
1. Light travels slower in a medium of refractive index $\mu$ ($v = c/\mu$).
2. The phase change over geometrical distance $\Delta x$ is $\Delta\phi = \frac{2\pi}{\lambda_0}(\mu\Delta x)$.
3. This allows us to treat optical media simply by converting geometrical paths into equivalent vacuum optical paths.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, liquid-immersion]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** If a YDSE apparatus with fringe width $\beta$ in air is completely immersed in a transparent liquid of refractive index $\mu$, what is the new fringe width $\beta_{\text{medium}}$?

**Hint:** Recall how wavelength changes when light enters a medium of refractive index $\mu$ while frequency and geometry remain fixed.

**Solution:**
**Answer:** $\beta_{\text{medium}} = \frac{\beta}{\mu}$
1. The frequency $f$ remains constant, so the wavelength in the medium is $\lambda_{\text{med}} = \frac{\lambda_0}{\mu}$.
2. The fringe width formula is $\beta = \frac{\lambda D}{d}$.
3. Substituting $\lambda_{\text{med}}$ gives $\beta_{\text{medium}} = \frac{\lambda_0 D}{\mu d} = \frac{\beta}{\mu}$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, coinciding-fringes]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** When two different wavelengths $\lambda_1$ and $\lambda_2$ are used simultaneously in YDSE, what mathematical operation determines the least non-zero distance from the central maximum where their bright fringes coincide?

**Hint:** Find the position $y$ such that $y = n_1 \beta_1 = n_2 \beta_2$ for integers $n_1, n_2$.

**Solution:**
**Answer:** $y_{\text{min}} = \text{LCM}(\beta_1, \beta_2)$
1. The $n_1$-th bright fringe of $\lambda_1$ is at $y_1 = n_1 \beta_1$.
2. The $n_2$-th bright fringe of $\lambda_2$ is at $y_2 = n_2 \beta_2$.
3. Equating $y_1 = y_2$ requires finding the Least Common Multiple (LCM) of the two individual fringe widths $\beta_1$ and $\beta_2$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, missing-wavelengths]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** Given a fixed viewing screen position $y$ where the path difference is $\Delta x$, write the general formula for the **missing wavelengths** that suffer destructive interference at this point in a white-light spectrum.

**Hint:** Set $\Delta x$ equal to the condition for minima in terms of integer order $n$.

**Solution:**
**Answer:** $\lambda = \frac{2\Delta x}{2n - 1}$ for $n = 1, 2, 3, \dots$
1. The condition for destructive interference (minima) is $\Delta x = (2n - 1)\frac{\lambda}{2}$.
2. Rearranging for wavelength gives $\lambda = \frac{2\Delta x}{2n - 1}$.
3. Substituting integer values $n = 1, 2, 3, \dots$ yields the missing wavelengths present at position $y$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, glass-slab]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** When a thin glass slab of thickness $t$ and refractive index $\mu$ is placed in front of one slit in YDSE, what is the extra optical path introduced by the slab?

**Hint:** Subtract the optical path of light travelling distance $t$ in air from the optical path of light travelling distance $t$ through the glass slab.

**Solution:**
**Answer:** $(\mu - 1)t$
1. Geometrical distance through the slab is $t$, so its optical path in glass is $\mu t$.
2. The optical path of distance $t$ in air that it replaced is $1 \cdot t = t$.
3. The net increase in optical path is $\mu t - t = (\mu - 1)t$.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, glass-slab]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** Write the formula for the fringe pattern displacement ($\Delta y$) when a single glass slab of thickness $t$ and refractive index $\mu$ is placed in front of one slit.

**Hint:** Set the net optical path difference $\Delta x = \frac{yd}{D} - (\mu - 1)t = 0$ to find the shift of the central maximum.

**Solution:**
**Answer:** $\Delta y = \frac{(\mu - 1)tD}{d} = \frac{\beta}{\lambda}(\mu - 1)t$
1. The optical path difference at position $y$ is $\Delta x = \frac{yd}{D} - (\mu - 1)t$.
2. Setting $\Delta x = 0$ gives $\frac{yd}{D} = (\mu - 1)t$.
3. Solving for $y$ and substituting $\beta = \frac{\lambda D}{d}$ yields $\Delta y = \frac{\beta}{\lambda}(\mu - 1)t$.

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, glass-slab]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** Derive the formula for the net fringe shift when two glass slabs of equal thickness $t$ but different refractive indices $\mu_1$ and $\mu_2$ are placed in front of the upper and lower slits respectively.

**Hint:** Write the optical path increase for each slab, equate the net path difference to zero, and solve for the displacement $y$.

**Solution:**
**Answer:** $\Delta y_{\text{net}} = \frac{\beta}{\lambda} \left|\mu_2 - \mu_1\right| t$
1. Upper slab adds optical path $(\mu_1 - 1)t$; lower slab adds $(\mu_2 - 1)t$.
2. Net path difference at screen coordinate $y$ is $\Delta x = \frac{yd}{D} - [(\mu_2 - 1)t - (\mu_1 - 1)t] = 0$.
3. Solving for $y$ gives $y = \frac{(\mu_2 - \mu_1)t D}{d} = \frac{\beta}{\lambda}(\mu_2 - \mu_1)t$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, oblique-incidence]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** Derive the total path difference $\Delta x$ for a point $P$ above the geometric centre $O$ when light is obliquely incident on the YDSE slits at an angle $\theta_0$.

**Hint:** Account for the pre-slit path lag $d\sin\theta_0$ before the rays reach the slits, plus the post-slit path difference $d\sin\theta$.

**Solution:**
**Answer:** $\Delta x = d(\sin\theta_0 + \sin\theta)$
1. Because the wavefront arrives at angle $\theta_0$, the lower slit ray travels an extra distance $d\sin\theta_0$ before entering the slits.
2. After passing through the slits, the wave travelling to point $P$ at angular position $\theta$ has an additional path difference of $d\sin\theta$.
3. For points above the centre $O$, these two path lags add constructively: $\Delta x = d\sin\theta_0 + d\sin\theta$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, coinciding-fringes]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** A YDSE uses two wavelengths $\lambda_1 = 6000\text{ \AA}$ and $\lambda_2 = 4500\text{ \AA}$ with $D = 1\text{ m}$ and $d = 1\text{ mm}$. Find the order numbers $n_1$ and $n_2$ of the respective bright fringes that coincide at the least non-zero distance $1.8\text{ mm}$.

**Hint:** Use $n_1 = y_{\text{min}} / \beta_1$ and $n_2 = y_{\text{min}} / \beta_2$.

**Solution:**
**Answer:** $n_1 = 3$ and $n_2 = 4$
1. Fringe widths are $\beta_1 = 0.6\text{ mm}$ and $\beta_2 = 0.45\text{ mm}$.
2. For $\lambda_1$, $n_1 = \frac{1.8\text{ mm}}{0.6\text{ mm}} = 3$.
3. For $\lambda_2$, $n_2 = \frac{1.8\text{ mm}}{0.45\text{ mm}} = 4$. Thus, the 3rd maximum of $\lambda_1$ coincides with the 4th maximum of $\lambda_2$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, oblique-incidence]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** Light of wavelength $500\text{ nm}$ is incident at $\theta_0 = 0.57^\circ$ on a YDSE setup ($D = 1\text{ m}, d = 1\text{ mm}$). What is the fringe order corresponding to the intensity at the geometric centre $O$ ($\theta = 0$)?

**Hint:** Evaluate the path difference $\Delta x = d\sin\theta_0 \approx d\theta_0$ at $O$ and divide by $\lambda$.

**Solution:**
**Answer:** 20th maximum ($\Delta x = 20\lambda$)
1. At point $O$ ($\theta = 0$), the path difference is $\Delta x = d\sin\theta_0 \approx (1\text{ mm})\left(\frac{0.57}{57}\text{ rad}\right) = 10^{-5}\text{ m}$.
2. Converting to nanometres: $\Delta x = 10{,}000\text{ nm}$.
3. Dividing by $\lambda = 500\text{ nm}$ gives $\frac{10000}{500} = 20$, so $O$ is the 20th maximum.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, liquid-immersion]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** A YDSE setup has a fringe width of $0.9\text{ mm}$ in air. If the entire apparatus is immersed in water ($\mu = 4/3$), calculate the new fringe width $\beta_{\text{water}}$.

**Hint:** Apply $\beta_{\text{med}} = \beta / \mu$.

**Solution:**
**Answer:** $0.675\text{ mm}$ (or $\frac{27}{40}\text{ mm}$)
1. Formula: $\beta_{\text{water}} = \frac{\beta}{\mu} = \frac{0.9\text{ mm}}{4/3}$.
2. Compute: $\beta_{\text{water}} = 0.9 \times \frac{3}{4} = \frac{2.7}{4} = 0.675\text{ mm}$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, glass-slab]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** In a YDSE, a glass plate ($\mu_1 = 1.5$) is placed in one path and another plate of thickness $t$ ($\mu_2 = 1.8$) in the other. If the central fringe shifts by $5\beta$ when using $\lambda = 4800\text{ \AA}$, what is the thickness $t$?

**Hint:** Use $5\beta = \frac{\beta}{\lambda}(\mu_2 - \mu_1)t$ and solve for $t$.

**Solution:**
**Answer:** $8\text{ }\mu\text{m}$
1. Net shift formula: $5\beta = \frac{\beta}{\lambda}(\mu_2 - \mu_1)t$.
2. Cancel $\beta$: $5 = \frac{(1.8 - 1.5)t}{4800 \times 10^{-10}} = \frac{0.3 t}{4800 \times 10^{-10}}$.
3. Solve for $t$: $t = \frac{5 \times 4800 \times 10^{-10}}{0.3} = 8 \times 10^{-6}\text{ m} = 8\text{ }\mu\text{m}$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, fringe-shapes]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** Compare the fringe shapes observed in YDSE when using **long parallel slits** versus **two tiny pinholes**, assuming the standard viewing screen perpendicular to the optical axis.

**Hint:** Consider the 2D interference pattern for line sources versus the 3D hyperboloids of revolution for point sources.

**Solution:**
**Answer:** Parallel slits produce **straight parallel fringes**, while pinholes produce **hyperbolic fringes** (with a straight central fringe).
1. Line sources: path difference $\Delta x = yd/D$ depends only on $y$, creating straight lines across the screen ($YZ$ plane).
2. Point sources (pinholes): locus of constant path difference $S_2 P - S_1 P = \text{constant}$ forms hyperbolas on the screen.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, optical-path, geometrical-path]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** What is the fundamental physical difference between **geometrical path** ($\Delta x$) and **optical path** ($\Delta x_{\text{opt}}$) when light travels through a refractive medium?

**Hint:** Think about physical distance in metres versus the equivalent distance light travels in a vacuum in the exact same time interval.

**Solution:**
**Answer:** Geometrical path is the actual physical distance travelled in metres ($\Delta x$), whereas optical path is the equivalent distance light would travel in a vacuum in the same time ($\Delta x_{\text{opt}} = \mu \Delta x$).
1. Geometrical path ignores the slowing down of light in matter.
2. Optical path scales distance by refractive index $\mu$ to correctly account for accumulated optical phase ($\Delta\phi = \frac{2\pi}{\lambda_0} \Delta x_{\text{opt}}$).

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, common-mistakes]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** **JEE Trap:** A student calculates the extra optical path introduced by a glass slab of thickness $t$ and refractive index $\mu$ as $\mu t$. Why is this incorrect, and what is the correct expression?

**Hint:** Remember that the slab replaced a thickness $t$ of air, which already had an optical path of $1 \cdot t$.

**Solution:**
**Answer:** Incorrect because it ignores the air replaced by the slab; the correct extra optical path is $(\mu - 1)t$.
1. Light initially travelled distance $t$ through air (optical path $1 \cdot t = t$).
2. Inserting the glass slab changes the optical path inside that region from $t$ to $\mu t$.
3. The net increase is $\mu t - t = (\mu - 1)t$, not $\mu t$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, common-mistakes]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** **JEE Trap:** When a glass slab is placed in front of the upper slit $S_1$ in YDSE, in which direction does the entire fringe pattern shift on the screen, and why do students frequently get this wrong?

**Hint:** Fringes shift to keep the optical path difference zero ($\Delta x_{\text{opt}} = 0$). Does the upper ray need to travel a shorter or longer geometrical distance?

**Solution:**
**Answer:** The pattern shifts **upward** (toward the upper slit holding the slab); students wrongly think it shifts away because light slows down.
1. The slab adds optical path $(\mu - 1)t$ to the upper ray.
2. To maintain zero optical path difference at the central maximum, the lower ray must travel a longer geometrical distance, meaning the central maximum moves *upward* toward the slab.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, pinholes, fringe-shapes]
- **Source:** ydse-variations-and-fringe-shapes.md

**Front:** In a YDSE with two pinholes $S_1$ and $S_2$ aligned along the $Y$-axis, what specific fringe pattern is observed when the viewing screen is placed **perpendicular to the axis $S_1 S_2$** (in the $XZ$ plane)?

**Hint:** Think about slicing the 3D hyperboloids of revolution perpendicular to their axis of symmetry.

**Solution:**
**Answer:** **Concentric circular fringes** centred on the $S_1 S_2$ axis.
1. The 3D surfaces of constant path difference from two point sources are hyperboloids of revolution around the line joining the pinholes.
2. Slicing these coaxial hyperboloids with a plane perpendicular to the axis ($XZ$ plane) produces concentric circles.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, comprehensive-quiz]
- **Source:** ydse-variations-and-fringe-shapes.quiz.json

**Front:** In a YDSE with $D = 1\text{ m}$ and $d = 1\text{ mm}$, oblique incidence at $\theta_0 = 0.57^\circ$ with $500\text{ nm}$ light shifts the central maximum to $O'$. How many interference maxima lie *strictly between* the screen centre $O$ and $O'$?

**Hint:** The centre $O$ corresponds to the 20th maximum, and $O'$ is the 0th maximum. Exclude both endpoints.

**Solution:**
**Answer:** 19 maxima
1. At the geometric centre $O$ ($\theta = 0$), the path difference is $\Delta x = d\sin\theta_0 = 20\lambda$ (the 20th maximum).
2. The shifted central maximum $O'$ is the 0th maximum.
3. The maxima strictly between $O'$ and $O$ are orders $n = 1, 2, \dots, 19$, giving a total of 19 maxima.
