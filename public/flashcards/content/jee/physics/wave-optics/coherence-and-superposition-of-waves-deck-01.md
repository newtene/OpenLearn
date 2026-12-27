---
deckId: "jee-physics-wave-optics-coherence-and-superposition-of-waves-deck-01"
lessonId: "jee-physics-wave-optics-coherence-and-superposition-of-waves"
title: "Coherence and Superposition of Waves Deck 1"
subject: "Physics"
chapter: "Wave Optics"
description: "Core concepts of coherence, coherent sources, division of wavefront vs amplitude, principle of superposition, and resultant wave amplitude."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [coherence, wave-optics, fundamentals]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
What is physical **coherence** between two light waves, and why is it necessary for observing a stationary interference pattern?

**Hint:**
Think about phase relationships over time and space, and what happens when phase differences fluctuate randomly every nanosecond.

**Solution:**
**Answer:**
1. Coherence is the property of two waves maintaining a definite, fixed phase relationship with each other over time and across space.
2. Without a fixed phase relationship, the interference pattern shifts randomly and rapidly (every $1\text{ ns}$).
3. The human eye or detectors average out these rapid fluctuations and record only a uniform intensity sum ($I = I_1 + I_2$).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [coherence, atomic-emission, light-sources]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Why do two independent conventional light bulbs (e.g., two sodium lamps) fail to produce a visible stationary interference pattern?

**Hint:**
Consider the duration of atomic light emission bursts and the random initial phases of independent atoms.

**Solution:**
**Answer:**
1. Light emission from conventional sources occurs in short, independent bursts lasting only about $1\text{ ns}$ ($10^{-9}\text{ s}$) per atom.
2. Independent atoms emit light with completely unrelated initial phases.
3. The phase relationship between two separate lamps scrambles every billionth of a second, washing out the interference fringes into a uniform glow.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [coherent-sources, division-of-wavefront, division-of-amplitude]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
What is the fundamental experimental strategy used to create coherent sources in the laboratory, and what are its two primary methods?

**Hint:**
You cannot use two separate lamps, so how do you derive two beams from a single origin?

**Solution:**
**Answer:**
1. Strategy: Use a single primary light source and split its light into two or more beams. Any random phase jump in one beam occurs simultaneously in the other.
2. Method 1: Division of Wavefront (using a narrow source to split an advancing wavefront into imaginary/virtual sources).
3. Method 2: Division of Amplitude (using an extended source where partial reflection and transmission split the wave amplitude into real sources).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [superposition, resultant-amplitude, interference]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
State the general formula for the **resultant amplitude** $A$ when two sinusoidal waves of amplitudes $a_1$ and $a_2$ with phase difference $\phi$ superpose.

**Hint:**
It closely resembles the law of cosines in vector addition.

**Solution:**
**Answer:**
1. The resultant amplitude squared is given by:
$$A^2 = a_1^2 + a_2^2 + 2 a_1 a_2 \cos\phi$$
2. Taking the square root yields:
$$A = \sqrt{a_1^2 + a_2^2 + 2 a_1 a_2 \cos\phi}$$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [resultant-intensity, interference, formula]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Write the expression for the **resultant intensity** $I$ at a point where two coherent waves of individual intensities $I_1$ and $I_2$ and phase difference $\phi$ meet.

**Hint:**
Since intensity is proportional to amplitude squared ($I \propto A^2$), expand the amplitude formula in terms of intensities ($I_1 = k a_1^2$, $I_2 = k a_2^2$).

**Solution:**
**Answer:**
1. Using $I \propto A^2$, substitute $a_1 = \sqrt{I_1/k}$ and $a_2 = \sqrt{I_2/k}$:
$$I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$$
2. The term $2\sqrt{I_1 I_2}\cos\phi$ is the interference term responsible for redistribution of light energy.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [superposition, phase-angle, derivation]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Derive the expression for the initial phase angle $\tan\phi_0$ of the resultant wave formed by superimposing $x_1(t) = a_1\sin(\omega t)$ and $x_2(t) = a_2\sin(\omega t + \phi)$.

**Hint:**
Expand $\sin(\omega t + \phi)$, group $\sin(\omega t)$ and $\cos(\omega t)$ terms, and set $A\cos\phi_0$ and $A\sin\phi_0$ coefficients.

**Solution:**
**Answer:**
1. Expand $x_2(t) = a_2\sin(\omega t)\cos\phi + a_2\cos(\omega t)\sin\phi$.
2. Combine with $x_1(t)$ to get $x(t) = (a_1 + a_2\cos\phi)\sin(\omega t) + (a_2\sin\phi)\cos(\omega t)$.
3. Equate to $A\sin(\omega t + \phi_0) = A\sin(\omega t)\cos\phi_0 + A\cos(\omega t)\sin\phi_0$, giving $A\cos\phi_0 = a_1 + a_2\cos\phi$ and $A\sin\phi_0 = a_2\sin\phi$.
4. Dividing the sine equation by the cosine equation gives $\tan\phi_0 = \frac{a_2\sin\phi}{a_1 + a_2\cos\phi}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, orthogonal-phase, amplitude]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Two sources produce disturbances $E_1 = 3\sin(\omega t)$ and $E_2 = 4\cos(\omega t)$ acting along the same line at point $P$. Find the resultant amplitude $A$.

**Hint:**
Convert $4\cos(\omega t)$ into a sine function with a phase shift before applying the amplitude formula.

**Solution:**
**Answer:**
1. Express $E_2$ as a sine function: $E_2 = 4\sin\left(\omega t + \frac{\pi}{2}\right)$, so $a_1 = 3$, $a_2 = 4$, and $\phi = \frac{\pi}{2}$.
2. Apply the resultant amplitude formula:
$$A = \sqrt{3^2 + 4^2 + 2(3)(4)\cos\left(\frac{\pi}{2}\right)}$$
3. Since $\cos(\pi/2) = 0$, $A = \sqrt{9 + 16} = \sqrt{25} = 5$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [division-of-wavefront, division-of-amplitude, optical-setups]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Compare **division of wavefront** and **division of amplitude** in terms of primary source type and the nature (real vs. imaginary) of the resulting coherent sources.

**Hint:**
Think of Young's double slit versus Newton's rings.

**Solution:**
**Answer:**
1. **Division of Wavefront:** Uses a *narrow source*; produces *imaginary* (virtual) coherent sources (e.g., Young's double slit, Fresnel's biprism).
2. **Division of Amplitude:** Uses an *extended source*; produces *real* coherent sources via partial reflection/transmission (e.g., Newton's rings, Michelson's interferometer, thin films).

---

## Card 9
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, coherence, intensity-sum]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Why is it incorrect to simply write $I = I_1 + I_2$ for two coherent light waves meeting at a point where $\phi \neq \frac{\pi}{2}$?

**Hint:**
What term gets omitted if you only add individual intensities?

**Solution:**
**Answer:**
1. Simple addition $I = I_1 + I_2$ neglects the interference term $2\sqrt{I_1 I_2}\cos\phi$.
2. For coherent waves with fixed phase $\phi$, interference causes energy redistribution, so intensity can be significantly higher ($I_{\max}$) or lower ($I_{\min}$) than $I_1 + I_2$.
3. $I = I_1 + I_2$ is only valid for incoherent sources or when $\cos\phi = 0$ ($\phi = \frac{\pi}{2}$).

---

## Card 10
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [division-of-wavefront, youngs-double-slit, diagram]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Describe how a single incident wavefront is split in the **division of wavefront** method using Young's double slit setup.

**Hint:**
Consider a narrow primary slit $S_0$ illuminating two pinholes or slits $S_1$ and $S_2$.

**Solution:**
**Answer:**
1. A narrow primary slit $S_0$ illuminated by a light source emits cylindrical or spherical wavefronts.
2. When these wavefronts reach a barrier with two narrow slits $S_1$ and $S_2$, each slit acts as a secondary wavelet source.
3. Because both $S_1$ and $S_2$ originate from the same primary wavefront, they act as coherent imaginary sources.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [principle-of-superposition, waves, physical-disturbance]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
What does the **principle of superposition** state when two or more waves overlap in space, and what does "disturbance" represent for light waves?

**Hint:**
Think about whether waves bounce off each other and what physical quantity oscillates in an electromagnetic wave.

**Solution:**
**Answer:**
1. Principle: When two or more waves pass through the same point, the net disturbance is the vector sum of the individual disturbances each wave would produce independently.
2. For light waves (electromagnetic waves), the disturbance represents the **electric field vector** (or magnetic field vector).

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [phase-difference, path-difference, wave-number]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Write the exact mathematical relation connecting total phase difference $\Delta\phi$, path difference $\Delta x$, wave number $k$, and initial phase difference $\Delta\theta$.

**Hint:**
Consider two progressive waves with path lengths $x_1, x_2$ and initial phases $\theta_1, \theta_2$.

**Solution:**
**Answer:**
1. Starting from wave equations $y_1 = a_1\sin(\omega t - k x_1 + \theta_1)$ and $y_2 = a_2\sin(\omega t - k x_2 + \theta_2)$:
$$\Delta\phi = k(x_2 - x_1) + (\theta_1 - \theta_2)$$
2. Defining path difference $\Delta p = \Delta x = x_2 - x_1$ and initial phase difference $\Delta\theta = \theta_2 - \theta_1$:
$$\Delta\phi = k\Delta p - \Delta\theta = \frac{2\pi}{\lambda}\Delta x - \Delta\theta$$

---

## Card 13
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [constructive-interference, intensity, amplitude]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
What are the maximum amplitude $A_{\max}$ and maximum intensity $I_{\max}$ for two coherent waves of amplitudes $A_1, A_2$ and intensities $I_1, I_2$ undergoing constructive interference?

**Hint:**
Occurs when $\cos\phi = 1$. Add amplitudes directly before squaring.

**Solution:**
**Answer:**
1. Maximum amplitude:
$$A_{\max} = A_1 + A_2$$
2. Maximum intensity:
$$I_{\max} = \left(\sqrt{I_1} + \sqrt{I_2}\right)^2 = I_1 + I_2 + 2\sqrt{I_1 I_2}$$

---

## Card 14
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [destructive-interference, intensity, amplitude]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
What are the minimum amplitude $A_{\min}$ and minimum intensity $I_{\min}$ for two coherent waves undergoing destructive interference?

**Hint:**
Occurs when $\cos\phi = -1$. Subtract amplitudes in absolute value.

**Solution:**
**Answer:**
1. Minimum amplitude:
$$A_{\min} = |A_1 - A_2|$$
2. Minimum intensity:
$$I_{\min} = \left(\sqrt{I_1} - \sqrt{I_2}\right)^2 = I_1 + I_2 - 2\sqrt{I_1 I_2}$$

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [n-identical-waves, coherent, incoherent]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Compare the maximum peak intensity $(I_{\max})_{\text{co}}$ of $n$ identical **coherent** waves (each of intensity $I_0$) with the resultant intensity $(I_R)_{\text{inco}}$ of $n$ identical **incoherent** waves.

**Hint:**
For coherent waves, add amplitudes ($\sqrt{I_0}$) before squaring. For incoherent waves, time-average interference term is zero.

**Solution:**
**Answer:**
1. Coherent peak intensity:
$$(I_{\max})_{\text{co}} = \left(n\sqrt{I_0}\right)^2 = n^2 I_0$$
2. Incoherent resultant intensity:
$$(I_R)_{\text{inco}} = I_0 + I_0 + \dots + I_0 \text{ ($n$ times)} = n I_0$$

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, trigonometry, phase-addition]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
A student calculates the amplitude of superposition of $E_1 = 3\sin(\omega t)$ and $E_2 = 4\cos(\omega t)$ as $3 + 4 = 7$. Why is this wrong, and what is the correct amplitude?

**Hint:**
Check whether both waves use the same trigonometric function ( sine vs. cosine ) at time $t$.

**Solution:**
**Answer:**
1. The student assumed both waves are in phase ($\phi = 0$), ignoring that $E_2$ is a cosine wave ($\cos(\omega t) = \sin(\omega t + \pi/2)$).
2. The phase difference between them is $\phi = \pi/2$.
3. Correct amplitude: $A = \sqrt{3^2 + 4^2} = 5$ (not 7).

---

## Card 17
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [path-difference, phase-difference, derivation]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Derive the condition for **constructive interference** in terms of path difference $\Delta x$, given that two sources start in phase.

**Hint:**
Start from the phase difference condition $\Delta\phi = 2n\pi$ and substitute $\Delta\phi = \frac{2\pi}{\lambda}\Delta x$.

**Solution:**
**Answer:**
1. For constructive interference, the phase difference must be an even multiple of $\pi$:
$$\Delta\phi = 2n\pi \quad (n = 0, 1, 2, \dots)$$
2. Substituting $\Delta\phi = \frac{2\pi}{\lambda}\Delta x$:
$$\frac{2\pi}{\lambda}\Delta x = 2n\pi$$
3. Simplifying gives the path difference condition:
$$\Delta x = n\lambda$$

---

## Card 18
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [path-difference, destructive-interference, derivation]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Derive the condition for **destructive interference** in terms of path difference $\Delta x$, assuming sources start in phase.

**Hint:**
Start from $\Delta\phi = (2n + 1)\pi$ and use $\Delta\phi = \frac{2\pi}{\lambda}\Delta x$.

**Solution:**
**Answer:**
1. For destructive interference, phase difference must be an odd multiple of $\pi$:
$$\Delta\phi = (2n + 1)\pi \quad (n = 0, 1, 2, \dots)$$
2. Substituting $\Delta\phi = \frac{2\pi}{\lambda}\Delta x$:
$$\frac{2\pi}{\lambda}\Delta x = (2n + 1)\pi$$
3. Simplifying yields the path difference condition:
$$\Delta x = (2n + 1)\frac{\lambda}{2}$$

---

## Card 19
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [intensity-ratio, max-min, thin-film-reflection]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Two interfering coherent beams have intensity ratio $I_2 / I_1 = 9 / 16$. Calculate the ratio of maximum to minimum intensity, $I_{\max} / I_{\min}$.

**Hint:**
Use the formula $\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_2/I_1} + 1}{\sqrt{I_2/I_1} - 1}\right)^2$.

**Solution:**
**Answer:**
1. Given $\frac{I_2}{I_1} = \frac{9}{16}$, take square root: $\sqrt{\frac{I_2}{I_1}} = \frac{3}{4}$.
2. Substitute into intensity ratio formula:
$$\frac{I_{\max}}{I_{\min}} = \left(\frac{\frac{3}{4} + 1}{\frac{3}{4} - 1}\right)^2$$
3. Evaluate: $\left(\frac{7/4}{-1/4}\right)^2 = (-7)^2 = 49 : 1$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, interference, intensity]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
If two identical coherent sources produce a maximum intensity $I_0$ at a screen point, what is the intensity at a point where the phase difference between the two waves is $\frac{2\pi}{3}$?

**Hint:**
First find individual beam intensity $I_1 = I_2$, then use $I = 2I_1(1 + \cos\phi)$ noting $I_0 = 4I_1$.

**Solution:**
**Answer:**
1. Let individual intensity be $I_1$. Maximum intensity $I_0 = (\sqrt{I_1} + \sqrt{I_1})^2 = 4I_1$, so $I_1 = I_0 / 4$.
2. Apply general intensity formula with $\phi = 2\pi/3$:
$$I = I_1 + I_1 + 2I_1\cos\left(\frac{2\pi}{3}\right) = 2I_1\left(1 - \frac{1}{2}\right) = I_1$$
3. Substituting $I_1 = I_0 / 4$, the resultant intensity is $\frac{I_0}{4}$.
