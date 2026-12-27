---
deckId: "jee-physics-wave-optics-youngs-double-slit-experiment-deck-02"
lessonId: "jee-physics-wave-optics-youngs-double-slit-experiment"
title: "Youngs Double Slit Experiment Maximum Orders and Intensity Distribution"
subject: "Physics"
chapter: "Wave Optics"
description: "Maximum order limits of interference fringes, equal and unequal slit intensity distributions, and phase combinations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, maximum-order]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** What physical limitation prevents the interference fringe order $n$ from extending infinitely far along the viewing screen in a YDSE setup?

**Hint:** Think about the maximum possible path difference between two slits separated by distance $d$.

**Solution:**
**Answer:** The maximum possible path difference between two waves from slits separated by $d$ is $\Delta x_{\max} = d$ (when $\sin\theta = 1$). Since path difference cannot exceed $d$, the order $n$ is strictly bounded.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, maximum-order]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Write the formula for the highest possible order of constructive interference maxima ($n_{\max}$) visible on a YDSE viewing screen.

**Hint:** Use $d\sin\theta = n\lambda$ with the upper bound $\sin\theta \le 1$ and the greatest integer function.

**Solution:**
**Answer:** The highest order of maxima is:
$$n_{\max} = \left\lfloor \frac{d}{\lambda} \right\rfloor$$
where $\lfloor \cdot \rfloor$ denotes the greatest integer function.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, maximum-order]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Write the formula for the highest possible order of destructive interference minima ($n_{\min}$) visible on a YDSE viewing screen.

**Hint:** Equate $d\sin\theta = (2n - 1)\frac{\lambda}{2}$ with $\sin\theta \le 1$.

**Solution:**
**Answer:** The highest order of minima is:
$$n_{\min} = \left\lfloor \frac{d}{\lambda} + \frac{1}{2} \right\rfloor$$

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, total-fringes]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Given the maximum order of bright fringes $n_{\max}$, what is the formula for the total number of bright maxima formed on the viewing screen?

**Hint:** Remember that maxima appear symmetrically on both sides of the central maximum ($n = 0$).

**Solution:**
**Answer:** The total number of maxima is:
$$\text{Total maxima} = 2n_{\max} + 1$$
(accounting for $n_{\max}$ on each side plus the central maximum at $n = 0$).

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, total-fringes]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Given the maximum order of dark fringes $n_{\min}$, what is the formula for the total number of dark minima formed on the viewing screen?

**Hint:** Minima appear symmetrically in pairs on both positive and negative sides of the screen.

**Solution:**
**Answer:** The total number of minima is:
$$\text{Total minima} = 2n_{\min}$$

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, intensity]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Starting with two electric field waves $E_1 = E_0\sin(\omega t)$ and $E_2 = E_0\sin(\omega t + \phi)$, derive the resultant intensity formula $I = 4I_0\cos^2\left(\frac{\phi}{2}\right)$ for equal slit intensities $I_0$.

**Hint:** Use phasor addition for amplitudes $E_0'^2 = E_0^2 + E_0^2 + 2E_0^2\cos\phi$ and note that $I \propto E_0'^2$.

**Solution:**
**Answer:**
1. Resultant amplitude squared: $E_0'^2 = 2E_0^2(1 + \cos\phi) = 4E_0^2\cos^2\left(\frac{\phi}{2}\right)$.
2. Since intensity $I \propto E_0'^2$ and single-slit intensity $I_0 \propto E_0^2$:
$$I = 4I_0 \cos^2\left(\frac{\phi}{2}\right)$$

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, unequal-intensity]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Write the general resultant intensity formula $I$ at any point on the screen when the two slits have unequal intensities $I_1$ and $I_2$ and a phase difference $\phi$.

**Hint:** Use vector/phasor addition of amplitudes $\sqrt{I_1}$ and $\sqrt{I_2}$.

**Solution:**
**Answer:** The general resultant intensity is:
$$I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$$

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, intensity-limits]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** For identical slits each of intensity $I_0$, what are the maximum intensity ($I_{\max}$) and minimum intensity ($I_{\min}$) in the interference pattern, and under what conditions do they occur?

**Hint:** Evaluate $4I_0\cos^2(\phi/2)$ when $\phi$ is an even multiple of $\pi$ versus an odd multiple of $\pi$.

**Solution:**
**Answer:**
- **$I_{\max} = 4I_0$**: Occurs at bright fringes where $\frac{\phi}{2} = n\pi$ ($\cos^2(\phi/2) = 1$).
- **$I_{\min} = 0$**: Occurs at dark fringes where $\frac{\phi}{2} = (2n-1)\frac{\pi}{2}$ ($\cos^2(\phi/2) = 0$).

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, numerical]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** In a YDSE setup, $d = 1\text{ mm}$, $D = 1\text{ m}$, and $\lambda = 0.5\text{ mm}$. Calculate $n_{\max}$ and determine the total number of maxima on the screen.

**Hint:** Compute $\frac{d}{\lambda} = \frac{1\text{ mm}}{0.5\text{ mm}}$ and take the floor value.

**Solution:**
**Answer:**
1. Ratio $\frac{d}{\lambda} = \frac{1\text{ mm}}{0.5\text{ mm}} = 2$.
2. Maximum order $n_{\max} = \lfloor 2 \rfloor = 2$.
3. Total maxima = $2(2) + 1 = 5$ maxima.

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, numerical]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Monochromatic light of wavelength $5000\text{ \AA}$ ($5 \times 10^{-7}\text{ m}$) is used in a YDSE with $d = 1\text{ mm}$ and $D = 1\text{ m}$. Find the distance of the 1000th maximum from the central axis.

**Hint:** Check if $n = 1000$ is comparable to $\frac{d}{\lambda} = 2000$. Use $d\sin\theta = n\lambda$.

**Solution:**
**Answer:**
1. Ratio $\frac{d}{\lambda} = \frac{10^{-3}}{5 \times 10^{-7}} = 2000$. Since $n = 1000$ is large, use $d\sin\theta = 1000\lambda$.
2. $\sin\theta = \frac{1000 \times 5 \times 10^{-7}}{10^{-3}} = 0.5 \implies \theta = 30^\circ$.
3. Distance $y = D\tan 30^\circ = 1 \times \frac{1}{\sqrt{3}}\text{ m} = \frac{1}{\sqrt{3}}\text{ m}$.

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, numerical]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** In the same setup as Card 10 ($\lambda = 5000\text{ \AA}$, $d = 1\text{ mm}$, $D = 1\text{ m}$), can a 5000th maximum ($n = 5000$) be observed on the screen? Why or why not?

**Hint:** Compare $n = 5000$ with $n_{\max} = \lfloor \frac{d}{\lambda} \rfloor$.

**Solution:**
**Answer:** No, it cannot be observed. The maximum possible order is $n_{\max} = \left\lfloor \frac{1\text{ mm}}{5 \times 10^{-4}\text{ mm}} \right\rfloor = 2000$. Since $5000 > 2000$, the 5000th maximum exceeds the physical limit $\Delta x_{\max} = d$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, unequal-intensity]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Two coherent slits have intensities $I_1 = 4I_0$ and $I_2 = I_0$. Calculate the resultant intensity $I$ at a point where the phase difference is $\phi = \frac{4\pi}{3}$.

**Hint:** Use $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$ and note that $\cos\left(\frac{4\pi}{3}\right) = -\frac{1}{2}$.

**Solution:**
**Answer:**
1. Formula: $I = 4I_0 + I_0 + 2\sqrt{4I_0 \cdot I_0}\cos\left(\frac{4\pi}{3}\right)$.
2. Substitute values: $I = 5I_0 + 4I_0 \left(-\frac{1}{2}\right) = 5I_0 - 2I_0 = 3I_0$.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, initial-phase]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Two radiators separated by $d = \frac{\lambda}{4}$ have an initial phase difference $\phi_0 = \frac{\pi}{4}$. Calculate the resultant intensity at $\theta = 30^\circ$ given single-radiator intensity $I_0$.

**Hint:** Total phase $\phi = \phi_0 + \frac{2\pi}{\lambda}(d\sin\theta)$. Find $\phi$ and use $I = 4I_0\cos^2(\phi/2)$.

**Solution:**
**Answer:**
1. Phase from path difference: $\phi' = \frac{2\pi}{\lambda}\left(\frac{\lambda}{4}\sin 30^\circ\right) = \frac{\pi}{4}$.
2. Total phase $\phi = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}$.
3. Intensity $I = 4I_0\cos^2\left(\frac{\pi}{4}\right) = 4I_0 \left(\frac{1}{\sqrt{2}}\right)^2 = 2I_0$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, intensity-comparison]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Contrast the darkness of dark fringes (minima) when two slits have equal intensities ($I_1 = I_2 = I_0$) versus unequal intensities ($I_1 \ne I_2$).

**Hint:** Check the minimum intensity formula $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$.

**Solution:**
**Answer:**
- For **equal intensities**, $I_{\min} = (\sqrt{I_0} - \sqrt{I_0})^2 = 0$ (perfect darkness).
- For **unequal intensities**, $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2 > 0$ (dark fringes are not completely dark).

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [wave-optics, ydse, common-mistakes]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** A student assumes that the minimum intensity in a YDSE pattern is always zero regardless of slit source properties. Under what condition is this assumption false?

**Hint:** Think about what happens if one slit is partially blocked or has different amplitude transmission.

**Solution:**
**Answer:** This assumption is false when the two interfering sources have **unequal intensities** ($I_1 \ne I_2$). When amplitudes differ ($E_{01} \neq E_{02}$), destructive interference cannot cancel the electric fields completely, so $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2 \neq 0$.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, common-mistakes]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Why is it a mistake to compute the phase difference $\phi$ solely from $\frac{2\pi}{\lambda}\Delta x$ when analyzing antennas or radiators that are out of phase at the source?

**Hint:** Consider built-in source phase differences $\phi_0$.

**Solution:**
**Answer:** If the sources have an initial built-in phase difference $\phi_0$, ignoring it yields incorrect results. The true total phase difference is $\phi = \phi_0 + \frac{2\pi}{\lambda}\Delta x$.

## Card 17
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, phasor]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** In terms of wave superposition, what does the factor $2\sqrt{I_1 I_2}\cos\phi$ represent in the general YDSE intensity equation?

**Hint:** It is the term responsible for redistribution of light energy into alternating bright and dark fringes.

**Solution:**
**Answer:** It represents the **interference term** (or cross-term), which accounts for the reinforcement or cancellation of electric field vectors when two coherent waves overlap.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, numerical]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Two coherent sources have intensities in the ratio $9:1$. What is the ratio of maximum intensity to minimum intensity in the resulting YDSE pattern?

**Hint:** Let $I_1 = 9I_0$, $I_2 = I_0$. Compute $I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2$ and $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$.

**Solution:**
**Answer:**
1. $I_{\max} = (\sqrt{9I_0} + \sqrt{I_0})^2 = (3\sqrt{I_0} + \sqrt{I_0})^2 = (4\sqrt{I_0})^2 = 16I_0$.
2. $I_{\min} = (3\sqrt{I_0} - \sqrt{I_0})^2 = (2\sqrt{I_0})^2 = 4I_0$.
3. Ratio $\frac{I_{\max}}{I_{\min}} = \frac{16I_0}{4I_0} = \frac{4}{1}$ ($4:1$).

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wave-optics, ydse, energy-conservation]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** Does Young's Double Slit Experiment violate the law of conservation of energy by creating regions of zero intensity (dark fringes) and regions of quadruple intensity ($4I_0$)? Explain briefly.

**Hint:** Think about where light energy goes when destructive interference occurs.

**Solution:**
**Answer:** No. Energy is conserved; it is merely **redistributed**. The dark fringes have zero energy, but the bright fringes concentrate extra energy ($4I_0$), so the average intensity across the screen equals the sum of the intensities of the two individual beams ($2I_0$).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [wave-optics, ydse, review]
- **Source:** public/openlearn/content/jee/physics/wave-optics/youngs-double-slit-experiment.md

**Front:** In a YDSE, if the slit separation $d$ is halved while the screen distance $D$ and wavelength $\lambda$ remain unchanged, how does the maximum possible order of bright fringes $n_{\max}$ change?

**Hint:** Examine $n_{\max} = \left\lfloor \frac{d}{\lambda} \right\rfloor$.

**Solution:**
**Answer:**
1. Formula for maximum order: $n_{\max} = \left\lfloor \frac{d}{\lambda} \right\rfloor$.
2. If $d$ is halved ($d' = \frac{d}{2}$), the ratio $\frac{d}{\lambda}$ is halved.
3. Therefore, $n_{\max}$ is halved (or reduced by a factor of 2).
