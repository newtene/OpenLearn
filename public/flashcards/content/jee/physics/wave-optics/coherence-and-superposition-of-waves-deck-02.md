---
deckId: "jee-physics-wave-optics-coherence-and-superposition-of-waves-deck-02"
lessonId: "jee-physics-wave-optics-coherence-and-superposition-of-waves"
title: "Coherence and Superposition of Waves Deck 2"
subject: "Physics"
chapter: "Wave Optics"
description: "Advanced applications, path difference geometry, division of amplitude setups, intensity ratios, and complex interference problem-solving."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [division-of-amplitude, michelson-interferometer, real-sources]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
What is the optical mechanism of **division of amplitude**, and what kind of coherent sources does it produce?

**Hint:**
Think of partial reflection and transmission at boundary surfaces.

**Solution:**
**Answer:**
1. Mechanism: The amplitude of a wave from an extended source is split into two parts by partial reflection ($50\%$) and partial transmission ($50\%$) at a boundary interface.
2. The two resulting coherent sources are **real**.
3. Examples include Newton's rings, Michelson's interferometer, and soap film interference.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [fresnels-biprism, lloyds-mirror, division-of-wavefront]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Name three classic optical devices that produce coherent sources via the **division of wavefront** method.

**Hint:**
They all rely on a narrow source and virtual/imaginary secondary sources.

**Solution:**
**Answer:**
1. Fresnel's biprism (refraction through two prisms joined at bases).
2. Lloyd's mirror (grazing reflection from a single plane mirror).
3. Young's double slit (diffraction/splitting of wavefront through two narrow slits).

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [phase-difference, path-difference, wave-number]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
How does a non-zero initial phase difference $\Delta\theta$ between two sources modify the phase difference $\Delta\phi$ of waves arriving at point $P$ with path difference $\Delta x$?

**Hint:**
Consider $\Delta\phi = k\Delta p - \Delta\theta$.

**Solution:**
**Answer:**
1. The phase difference due to path travel is $k\Delta x = \frac{2\pi}{\lambda}\Delta x$.
2. Accounting for initial source phases $\theta_1$ and $\theta_2$, where $\Delta\theta = \theta_2 - \theta_1$:
$$\Delta\phi = \frac{2\pi}{\lambda}\Delta x - \Delta\theta$$
3. If sources start in phase ($\Delta\theta = 0$), $\Delta\phi = \frac{2\pi}{\lambda}\Delta x$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [intensity-ratio, max-min, amplitude-ratio]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Write the ratio of maximum to minimum intensity $\frac{I_{\max}}{I_{\min}}$ in terms of the amplitude ratio $r = \frac{A_2}{A_1}$ (or intensity ratio $R = \sqrt{I_2 / I_1}$).

**Hint:**
Substitute $A_{\max} = A_1 + A_2$ and $A_{\min} = |A_1 - A_2|$.

**Solution:**
**Answer:**
1. Using intensity proportional to amplitude squared:
$$\frac{I_{\max}}{I_{\min}} = \left(\frac{A_1 + A_2}{A_1 - A_2}\right)^2$$
2. Dividing numerator and denominator by $A_1$, with $r = A_2 / A_1$:
$$\frac{I_{\max}}{I_{\min}} = \left(\frac{1 + r}{1 - r}\right)^2 = \left(\frac{\sqrt{I_2/I_1} + 1}{\sqrt{I_2/I_1} - 1}\right)^2$$

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [resultant-intensity, derivation, interference]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Starting from $A^2 = a_1^2 + a_2^2 + 2a_1 a_2 \cos\phi$, derive the general intensity formula $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$.

**Hint:**
Multiply both sides of the amplitude squared equation by a proportionality constant $k$ where $I = k A^2$.

**Solution:**
**Answer:**
1. Intensity is proportional to amplitude squared: $I = k A^2$, $I_1 = k a_1^2$, $I_2 = k a_2^2$.
2. Multiply $A^2 = a_1^2 + a_2^2 + 2a_1 a_2 \cos\phi$ by $k$:
$$k A^2 = k a_1^2 + k a_2^2 + 2(k a_1 a_2)\cos\phi$$
3. Substituting $k a_1 a_2 = \sqrt{(k a_1^2)(k a_2^2)} = \sqrt{I_1 I_2}$ gives:
$$I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$$

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, path-difference, sound-waves]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Two sources $S_1$ and $S_2$ are separated by $4\text{ m}$. Point $P$ is $3\text{ m}$ from $S_1$ along a perpendicular line. What is the path difference $\Delta x$ to $P$?

**Hint:**
Use Pythagoras' theorem on triangle $S_1 S_2 P$.

**Solution:**
**Answer:**
1. Distance $S_1 P = 3\text{ m}$, $S_1 S_2 = 4\text{ m}$ forming a right angle at $S_1$.
2. Distance $S_2 P = \sqrt{3^2 + 4^2} = 5\text{ m}$.
3. Path difference $\Delta x = S_2 P - S_1 P = 5 - 3 = 2\text{ m}$.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, frequency, constructive-interference]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Using the previous setup ($\Delta x = 2\text{ m}$, sound speed $v = 330\text{ m/s}$), what are the first three resonant frequencies $f$ for constructive interference at $P$?

**Hint:**
Use $\Delta x = n\lambda$ and $f = \frac{nv}{2}$.

**Solution:**
**Answer:**
1. Constructive interference condition: $\Delta x = n\lambda \implies 2 = n\lambda \implies \lambda = \frac{2}{n}$.
2. Frequency formula: $f = \frac{v}{\lambda} = \frac{330}{2/n} = 165n\text{ Hz}$.
3. For $n = 1, 2, 3$: $165\text{ Hz}$, $330\text{ Hz}$, and $495\text{ Hz}$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [thin-film, reflection, intensity-ratio]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
A light beam reflects from a glass slab where $25\%$ of energy reflects at each surface. Calculate the ratio of intensities of the two interfering reflected rays, $I_2 / I_1$.

**Hint:**
$I_1$ is $25\%$ of incident $I$. $I_2$ undergoes transmission ($75\%$), bottom reflection ($25\%$), and top transmission ($75\%$).

**Solution:**
**Answer:**
1. First reflection ray intensity: $I_1 = 0.25 I = \frac{I}{4}$.
2. Second ray intensity: $I_2 = (0.75) \times (0.25) \times (0.75) I = \frac{3}{4} \times \frac{1}{4} \times \frac{3}{4} I = \frac{9I}{64}$.
3. Ratio $\frac{I_2}{I_1} = \frac{9I/64}{I/4} = \frac{9}{16}$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, intensity-ratio, glass-slab]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Using $I_2 / I_1 = 9 / 16$ from the glass slab reflection problem, compute the maximum to minimum intensity ratio $I_{\max} / I_{\min}$.

**Hint:**
Use $\left(\frac{\sqrt{I_2/I_1} + 1}{\sqrt{I_2/I_1} - 1}\right)^2$ with $\sqrt{I_2/I_1} = 3/4$.

**Solution:**
**Answer:**
1. Substitute $\sqrt{I_2/I_1} = 3/4$ into the formula:
$$\frac{I_{\max}}{I_{\min}} = \left(\frac{3/4 + 1}{3/4 - 1}\right)^2$$
2. Simplify: $\left(\frac{7/4}{-1/4}\right)^2 = (-7)^2 = 49$.
3. Resultant ratio is $49 : 1$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [coherent-vs-incoherent, summing-waves, summary]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Why does the combination of $n$ identical light sources yield vastly different maximum brightness depending on whether the sources are coherent or incoherent?

**Hint:**
Compare vector addition of amplitudes ($\left(\sum A\right)^2$) versus scalar addition of intensities ($\sum I$).

**Solution:**
**Answer:**
1. **Coherent sources:** Amplitudes add up directly before squaring, giving $I_{\max} = (n\sqrt{I_0})^2 = n^2 I_0$ due to constructive interference.
2. **Incoherent sources:** Phase differences average to zero, so interference terms vanish and intensities simply add up: $I = n I_0$.
3. Thus, coherent superposition concentrates energy into bright fringes, whereas incoherent superposition yields uniform background light.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, path-difference, phase-units]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
What is the common error when converting path difference $\Delta x$ to phase difference $\Delta\phi$, and what is the correct conversion factor?

**Hint:**
Check whether you are multiplying by $2\pi / \lambda$ or just $\lambda / 2\pi$.

**Solution:**
**Answer:**
1. Common error: Inverting the ratio or omitting $2\pi$.
2. Correct conversion: A full wavelength $\lambda$ corresponds to a phase change of $2\pi\text{ radians}$.
3. Therefore, $\Delta\phi = \frac{2\pi}{\lambda}\Delta x$.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [interference, light-energy, redistribution]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Does the phenomenon of light interference violate the law of conservation of energy? Explain briefly.

**Hint:**
Where does light go when destructive interference creates dark bands?

**Solution:**
**Answer:**
1. No, interference does not violate conservation of energy.
2. Interference simply **redistributes** light energy in space.
3. Energy missing from dark fringes (where $I = 0$ or $I_{\min}$) is transferred to bright fringes (where $I = I_{\max}$), keeping total energy conserved.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [conditions, destructive-interference, phase]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
What are the exact phase difference $\Delta\phi$ and path difference $\Delta x$ conditions for **destructive interference** when sources start in phase?

**Hint:**
Odd multiples of $\pi$ or half-wavelengths.

**Solution:**
**Answer:**
1. Phase difference condition:
$$\Delta\phi = (2n + 1)\pi \quad (n = 0, 1, 2, \dots)$$
2. Path difference condition:
$$\Delta x = (2n + 1)\frac{\lambda}{2} \quad (n = 0, 1, 2, \dots)$$

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [conditions, constructive-interference, phase]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
What are the exact phase difference $\Delta\phi$ and path difference $\Delta x$ conditions for **constructive interference** when sources start in phase?

**Hint:**
Even multiples of $\pi$ or integer multiples of $\lambda$.

**Solution:**
**Answer:**
1. Phase difference condition:
$$\Delta\phi = 2n\pi \quad (n = 0, 1, 2, \dots)$$
2. Path difference condition:
$$\Delta x = n\lambda \quad (n = 0, 1, 2, \dots)$$

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [phase-shift, reflection, thin-film]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
When light reflects from the surface of a denser medium (higher refractive index), what additional phase change is introduced into the reflected wave?

**Hint:**
Think of reflection from a denser medium boundary (like light hitting glass from air).

**Solution:**
**Answer:**
1. When light reflects normally or at near-normal incidence from a denser medium boundary, it undergoes a phase change of $\pi$ radians ($180^\circ$), equivalent to a path shift of $\lambda/2$.
2. Reflection from a rarer medium introduces no phase change ($0^\circ$).

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, intensity-addition, fringe-visibility]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Why would two independent flashlights shining on a white screen fail to exhibit interference fringes even if they emit monochromatic light of the exact same wavelength $\lambda$?

**Hint:**
Revisit the concept of atomic emission duration and phase stability.

**Solution:**
**Answer:**
1. Monochromatic wavelength alone does not guarantee coherence.
2. Independent flashlights have independent atoms emitting random phase jumps every $1\text{ ns}$.
3. Without a fixed phase relationship between the two lamps, interference fringes wash out into uniform illumination ($I = I_1 + I_2$).

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wavefront, huygens, definition]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
What is a **wavefront** in wave optics, and what is the phase relationship between points on the same wavefront?

**Hint:**
Think of a surface connecting all adjacent points vibrating in the exact same phase.

**Solution:**
**Answer:**
1. Wavefront: A locus of all adjacent points in a medium vibrating in the same phase.
2. All points on a given wavefront have a phase difference of zero ($\Delta\phi = 0$).

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [michelson-interferometer, division-of-amplitude, diagram-description]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Describe the role of the beam splitter in a **Michelson interferometer** in achieving division of amplitude.

**Hint:**
What percentage of light reflects and transmits at the coated glass plate?

**Solution:**
**Answer:**
1. The beam splitter is a partially silvered glass plate placed at $45^\circ$ to the incoming beam.
2. It partially reflects ($50\%$) light toward mirror $M_1$ and partially transmits ($50\%$) light toward mirror $M_2$.
3. Upon return, the two beams recombine at the beam splitter, producing an interference pattern observed by the detector.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [phase-difference, interference, resultant-intensity]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
Two coherent waves of equal intensity $I_0$ meet at a point with a phase difference of $\frac{\pi}{3}$ radians. What is the resultant intensity at this point?

**Hint:**
Use $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$ with $I_1 = I_2 = I_0$ and $\phi = \pi/3$.

**Solution:**
**Answer:**
1. Substitute $I_1 = I_0$, $I_2 = I_0$, and $\phi = \pi/3$ into the intensity formula:
$$I = I_0 + I_0 + 2\sqrt{I_0 I_0}\cos\left(\frac{\pi}{3}\right)$$
2. Since $\cos(\pi/3) = 1/2$:
$$I = 2I_0 + 2I_0\left(\frac{1}{2}\right) = 2I_0 + I_0 = 3I_0$$

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, intensity-ratio, interference]
- **Source:** public/openlearn/content/jee/physics/wave-optics/coherence-and-superposition-of-waves.md

**Front:**
If the ratio of maximum intensity to minimum intensity in an interference pattern is $25 : 9$, what is the ratio of the amplitudes ($A_1 / A_2$) of the two interfering waves?

**Hint:**
Take the square root of $\frac{I_{\max}}{I_{\min}}$ to find $\frac{A_1 + A_2}{A_1 - A_2}$.

**Solution:**
**Answer:**
1. Given $\frac{I_{\max}}{I_{\min}} = \frac{25}{9}$, taking square roots gives $\frac{A_1 + A_2}{A_1 - A_2} = \frac{5}{3}$.
2. Cross-multiply: $3(A_1 + A_2) = 5(A_1 - A_2) \implies 3A_1 + 3A_2 = 5A_1 - 5A_2$.
3. Rearrange: $8A_2 = 2A_1 \implies \frac{A_1}{A_2} = \frac{8}{2} = 4 : 1$.
