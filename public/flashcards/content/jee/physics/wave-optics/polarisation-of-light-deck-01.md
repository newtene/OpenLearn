---
deckId: "jee-physics-wave-optics-polarisation-of-light-deck-01"
lessonId: "jee-physics-wave-optics-polarisation-of-light"
title: "Polarisation of Light Deck 1"
subject: "Physics"
chapter: "Wave Optics"
description: "Comprehensive flashcard deck covering transverse wave nature of light, unpolarised vs plane-polarised light, polaroids, Malus's Law, Brewster's law, double refraction, Nicol prisms, scattering, and optical activity."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [polarisation, wave-nature, transverse-waves]
- **Source:** polarisation-of-light.md

**Front:**
What fundamental physical property of light is unequivocally established by the phenomenon of polarisation, and why can sound waves in air not exhibit this property?

**Hint:**
Think about the direction of particle or field oscillations relative to the direction of wave propagation.

**Solution:**
**Answer:**
1. Polarisation proves that light waves are **transverse** in nature (electric and magnetic field vectors oscillate perpendicular to the direction of propagation).
2. Sound waves in air are **longitudinal** (oscillations are parallel to propagation).
3. Longitudinal waves possess axial symmetry around the direction of travel and cannot be restricted to a single transverse plane, hence they cannot be polarised.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [polarisation, plane-polarised-light, electric-field]
- **Source:** polarisation-of-light.md

**Front:**
Define plane-polarised light (linearly polarised light) and explain why optical interactions with matter depend almost exclusively on the electric field vector of an electromagnetic wave rather than the magnetic field vector.

**Hint:**
Compare the relative magnitudes of electric and magnetic fields in an EM wave and their forces on electrons.

**Solution:**
**Answer:**
1. **Plane-polarised light:** Light in which the electric field vector vibrates exclusively in a single plane perpendicular to the direction of wave propagation.
2. In an electromagnetic wave, the electric field magnitude $E$ is much larger than the magnetic field magnitude $B$ ($E = cB$).
3. The electric force ($eE$) on atomic electrons in matter is vastly greater than the magnetic Lorentz force ($evB$), making optical phenomena dominated by electric field oscillations.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [polarisation, planes, oscillation-vs-polarisation]
- **Source:** polarisation-of-light.md

**Front:**
Distinguish clearly between the **plane of oscillation** and the **plane of polarisation** for a plane-polarised light wave.

**Hint:**
One plane contains the actual vibrations; the other is perpendicular to them. Both contain the propagation direction.

**Solution:**
**Answer:**
1. **Plane of oscillation:** The plane that contains both the direction of wave propagation and the transverse electric field vector oscillations.
2. **Plane of polarisation:** The plane perpendicular to the plane of oscillation, containing the direction of propagation but having **zero** electric field vibrations.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [malus-law, intensity, polaroid]
- **Source:** polarisation-of-light.md

**Front:**
State **Malus's Law** mathematically, define all variables and angles involved, and state what happens to the transmitted intensity when the analyser is rotated by $90^\circ$ relative to the polariser.

**Hint:**
Relates transmitted intensity $I$ to incident intensity $I_0$ and the angle $\theta$ between transmission axes.

**Solution:**
**Answer:**
1. **Malus's Law:** $I = I_0 \cos^2\theta$, where $I_0$ is the intensity of plane-polarised light incident on the analyser, $I$ is the transmitted intensity, and $\theta$ is the angle between the transmission axes of the polariser and analyser.
2. When $\theta = 90^\circ$ (crossed axes), $\cos 90^\circ = 0$, so transmitted intensity $I = 0$ (complete extinction / total darkness).

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [malus-law, amplitude, intensity]
- **Source:** polarisation-of-light.md

**Front:**
Derive Malus's law starting from the electric field amplitude $A_0$ of incident plane-polarised light and the principle of vector resolution along the transmission axis of an analyser.

**Hint:**
Resolve amplitude $A_0$ into components parallel and perpendicular to the analyser axis, then use $I \propto A^2$.

**Solution:**
**Answer:**
1. Let incident amplitude be $A_0$. When it strikes an analyser at angle $\theta$, resolve $A_0$ into two components: $A_0 \cos\theta$ (parallel to pass axis) and $A_0 \sin\theta$ (perpendicular to pass axis, absorbed).
2. Transmitted amplitude is $A = A_0 \cos\theta$.
3. Since wave intensity is proportional to the square of amplitude ($I \propto A^2$), we get $I = I_0 \cos^2\theta$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [unpolarised-light, polariser, intensity-halving]
- **Source:** polarisation-of-light.md

**Front:**
A beam of unpolarised light of intensity $I_i$ is incident on an ideal polaroid. Calculate the intensity $I_0$ of the emerging plane-polarised light and explain the physical reason for the factor introduced.

**Hint:**
Unpolarised light has electric field vectors pointing in all random directions; average value of $\cos^2\theta$.

**Solution:**
**Answer:**
1. Formula: $I_0 = \frac{I_i}{2}$.
2. **Reason:** Unpolarised light has electric field components equally distributed in all transverse directions. Averaging $\cos^2\theta$ over all angles from $0$ to $2\pi$ yields $\frac{1}{2}$. Thus, exactly half the incident intensity is transmitted and half is absorbed by an ideal polaroid.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [three-polaroids, malus-law, cascaded-polarizers]
- **Source:** polarisation-of-light.md

**Front:**
Unpolarised light of intensity $I_i$ passes sequentially through three ideal polaroids $P_1$, $P_2$, and $P_3$. The transmission axis of $P_3$ is perpendicular to $P_1$, and $P_2$ is oriented at an angle of $30^\circ$ to $P_1$. Find the final transmitted intensity.

**Hint:**
Calculate intensity after each polaroid step by step using Malus's Law. Note angle between $P_2$ and $P_3$ is $60^\circ$.

**Solution:**
**Answer:**
1. After $P_1$ (unpolarised to polarised): $I_1 = \frac{I_i}{2}$.
2. After $P_2$ (angle $30^\circ$): $I_2 = I_1 \cos^2(30^\circ) = \frac{I_i}{2} \left(\frac{\sqrt{3}}{2}\right)^2 = \frac{3I_i}{8}$.
3. After $P_3$ (angle between $P_2$ and $P_3$ is $90^\circ - 30^\circ = 60^\circ$): $I_3 = I_2 \cos^2(60^\circ) = \frac{3I_i}{8} \left(\frac{1}{2}\right)^2 = \frac{3I_i}{32}$.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [brewsters-law, polarising-angle, reflection]
- **Source:** polarisation-of-light.md

**Front:**
State **Brewster's Law** relating the refractive index $\mu$ of a transparent medium to its polarising angle $\theta_p$, and describe the geometric orientation of the reflected and refracted rays at this special angle.

**Hint:**
Tangent of the angle of polarisation equals the refractive index; angle between reflected and refracted rays.

**Solution:**
**Answer:**
1. **Brewster's Law:** $\mu = \tan\theta_p$, where $\theta_p$ is the polarising angle (Brewster's angle).
2. At $\theta_p$, the reflected ray and the refracted ray are exactly **perpendicular** to each other ($90^\circ$).
3. The reflected ray is completely plane-polarised, while the refracted ray is only partially polarised.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [brewsters-law, snells-law, derivation]
- **Source:** polarisation-of-light.md

**Front:**
Derive Brewster's Law ($\mu = \tan\theta_p$) starting from Snell's law of refraction and the geometric condition between the angle of incidence ($\theta_p$) and angle of refraction ($\theta_r$) at Brewster's angle.

**Hint:**
Use Snell's law $\mu = \frac{\sin\theta_p}{\sin\theta_r}$ and substitute $\theta_r = 90^\circ - \theta_p$.

**Solution:**
**Answer:**
1. At Brewster's angle, reflected ray and refracted ray are perpendicular, so $\theta_p + \theta_r = 90^\circ \implies \theta_r = 90^\circ - \theta_p$.
2. Snell's law: $\mu = \frac{\sin\theta_p}{\sin\theta_r}$.
3. Substitute $\theta_r$: $\mu = \frac{\sin\theta_p}{\sin(90^\circ - \theta_p)} = \frac{\sin\theta_p}{\cos\theta_p} = \tan\theta_p$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [brewsters-angle, numerical, refractive-index]
- **Source:** polarisation-of-light.md

**Front:**
Light is incident on a water surface of refractive index $\mu = \frac{4}{3}$ at the polarising angle. Calculate the angle of incidence (Brewster's angle) and the angle of refraction. (Given $\tan 53^\circ \approx \frac{4}{3}$).

**Hint:**
Use $\theta_p = \arctan(\mu)$ and $\theta_r = 90^\circ - \theta_p$.

**Solution:**
**Answer:**
1. $\tan\theta_p = \mu = \frac{4}{3} \implies \theta_p \approx 53^\circ$.
2. Angle of refraction: $\theta_r = 90^\circ - \theta_p = 90^\circ - 53^\circ = 37^\circ$.
3. Thus, Brewster's angle for water is approximately $53^\circ$ and the refracted ray angle is $37^\circ$.

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [double-refraction, o-ray, e-ray, uniaxial-crystals]
- **Source:** polarisation-of-light.md

**Front:**
What is **double refraction** (birefringence)? Define the ordinary ray (O-ray), extraordinary ray (E-ray), and the optic axis in uniaxial crystals like calcite.

**Hint:**
Unpolarised light splitting into two mutually perpendicular polarised rays; optic axis is a direction, not a line.

**Solution:**
**Answer:**
1. **Double refraction:** The phenomenon where unpolarised light entering an anisotropic crystal splits into two refracted beams with mutually perpendicular polarisations.
2. **O-ray:** Ordinary ray that obeys Snell's law and travels at constant speed $v_o$ in all directions.
3. **E-ray:** Extraordinary ray that does not obey Snell's law; its speed $v_e$ varies with direction.
4. **Optic axis:** A specific direction inside the crystal along which $v_o = v_e$ (double refraction does not occur along this direction).

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [uniaxial-crystals, positive-negative-crystals, calcite-quartz]
- **Source:** polarisation-of-light.md

**Front:**
Compare positive and negative uniaxial crystals in terms of wave speeds ($v_o, v_e$) and refractive indices ($\mu_o, \mu_e$) perpendicular to the optic axis, giving one example of each.

**Hint:**
Calcite is negative ($v_e > v_o$), quartz is positive ($v_e < v_o$).

**Solution:**
**Answer:**
1. **Negative crystal (e.g., Calcite):** $v_e > v_o \implies \mu_e < \mu_o$ (E-ray travels faster than O-ray perpendicular to optic axis).
2. **Positive crystal (e.g., Quartz):** $v_e < v_o \implies \mu_e > \mu_o$ (O-ray travels faster than E-ray perpendicular to optic axis).

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [nicol-prism, canada-balsam, total-internal-reflection]
- **Source:** polarisation-of-light.md

**Front:**
Explain how a **Nicol prism** uses Canada balsam and total internal reflection (TIR) to produce a pure beam of plane-polarised light from unpolarised light.

**Hint:**
Compare $\mu_o$, $\mu_e$, and $\mu_{\text{Canada balsam}}$ in calcite. O-ray undergoes TIR; E-ray is transmitted.

**Solution:**
**Answer:**
1. In calcite, $\mu_o > \mu_{\text{Canada balsam}} > \mu_e$.
2. Unpolarised light splits into O-ray and E-ray. For the O-ray, Canada balsam is a rarer medium ($\mu_o > \mu_{\text{balsam}}$), causing the O-ray to undergo **total internal reflection (TIR)** and get absorbed at a blackened surface.
3. For the E-ray, Canada balsam is a denser medium ($\mu_e < \mu_{\text{balsam}}$), so TIR does not occur. The E-ray passes straight through as pure plane-polarised light.

---

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [scattering, polarisation-by-scattering, Rayleigh-scattering]
- **Source:** polarisation-of-light.md

**Front:**
Describe how unpolarised light becomes plane-polarised when scattered by small air molecules (Rayleigh scattering), and state the condition for complete polarisation of scattered light.

**Hint:**
Check the angle between the incident beam and the observation/scattering direction.

**Solution:**
**Answer:**
1. When unpolarised light strikes air molecules, dipole oscillations are induced.
2. Light scattered at an angle of **$90^\circ$** to the direction of the incident beam is **completely plane-polarised** (because longitudinal oscillations along the view direction cannot radiate transverse waves).
3. Transmitted light remains unpolarised, and light scattered at other angles is partially polarised.

---

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [optical-activity, specific-rotation, optically-active]
- **Source:** polarisation-of-light.md

**Front:**
Define **optical activity** (optical rotation) and state the formula and SI/standard units for **specific rotation** of an optically active solution.

**Hint:**
Rotation angle $\theta$ depends on length $L$ and concentration $C$; formula is $[\alpha] = \frac{\theta}{L \cdot C}$.

**Solution:**
**Answer:**
1. **Optical activity:** The property of certain substances (like sugar solution, quartz) to rotate the plane of polarisation of plane-polarised light passing through them.
2. **Specific rotation ($[\alpha]_\lambda^t$):** Defined as the rotation $\theta$ (in degrees) produced by a solution of length $L$ (in decimetres) and concentration $C$ (in g/cc):
   $$
   [\alpha]_\lambda^t = \frac{\theta}{L \times C}
   $$
3. **Units:** $^\circ \cdot \text{dm}^{-1} \cdot (\text{g/cc})^{-1}$ or $^\circ \cdot \text{dm}^{-1} \cdot (\text{g/mL})^{-1}$.

---

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [specific-rotation, numerical, polarimeter]
- **Source:** polarisation-of-light.md

**Front:**
A sugar solution of concentration $0.2\text{ g/cc}$ contained in a polarimeter tube of length $15\text{ cm}$ rotates the plane of polarisation by $18^\circ$. Calculate the specific rotation of the sugar solution.

**Hint:**
Convert tube length from cm to decimetres ($1\text{ dm} = 10\text{ cm}$), then apply $[\alpha] = \frac{\theta}{L \cdot C}$.

**Solution:**
**Answer:**
1. Length $L = 15\text{ cm} = 1.5\text{ dm}$, Concentration $C = 0.2\text{ g/cc}$, Rotation $\theta = 18^\circ$.
2. Formula: $[\alpha] = \frac{\theta}{L \times C}$.
3. Calculation: $[\alpha] = \frac{18^\circ}{1.5 \times 0.2} = \frac{18^\circ}{0.3} = 60^\circ \cdot \text{dm}^{-1} \cdot (\text{g/cc})^{-1}$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [polaroids-vs-crystals, tourmaline, nicol-prism]
- **Source:** polarisation-of-light.md

**Front:**
Compare polaroids (quinine iodosulphate sheets) with natural tourmaline crystals or Nicol prisms regarding cost, aperture size, and efficiency in producing plane-polarised light.

**Hint:**
Polaroids are cheap and available in large sizes; natural crystals are expensive and limited in aperture.

**Solution:**
**Answer:**
1. **Aperture size:** Polaroids can be manufactured in very large sheets, whereas natural calcite or tourmaline crystals have small natural apertures.
2. **Cost & Convenience:** Polaroids are inexpensive, mechanically robust, and easy to handle; Nicol prisms and natural crystals are expensive and delicate.
3. **Efficiency:** Polaroids absorb a significant fraction of parallel light even in the pass state, whereas Nicol prisms yield high-purity polarised light with minimal absorption loss for the E-ray.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, unpolarised-light, malus-law-trap]
- **Source:** polarisation-of-light.md

**Front:**
**Common Mistake & JEE Trap:** A student claims that when unpolarised light passes through a polariser and then an analyser rotated at angle $\theta$, the intensity varies as $I_i \cos^2\theta$. Identify the error and state the correct expression.

**Hint:**
Remember what happens to unpolarised light when it first enters a polariser.

**Solution:**
**Answer:**
1. **Error:** The student forgot the initial intensity halving when unpolarised light strikes the first polariser ($P_1$).
2. Unpolarised light of intensity $I_i$ becomes $I_0 = \frac{I_i}{2}$ after the polariser.
3. **Correct expression:** Applying Malus's law across the analyser yields $I = I_0 \cos^2\theta = \frac{I_i}{2} \cos^2\theta$, not $I_i \cos^2\theta$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [brewsters-law, reflection-diagram, geometry]
- **Source:** polarisation-of-light.md
- **Asset:** assets/brewsters-angle.webp

**Front:**
Describe the spatial relationship and polarisation state between the incident ray, reflected ray, and refracted ray when unpolarised light strikes a glass-air interface at Brewster's angle $\theta_p$.

**Hint:**
Angle between reflected and refracted rays is $90^\circ$; reflection gives complete polarisation, refraction gives partial polarisation.

**Solution:**
**Answer:**
1. **Asset Ref:** `assets/brewsters-angle.webp`
2. **Polarisation State:** Reflected ray is completely plane-polarised (electric field vibrating perpendicular to the plane of incidence). Refracted ray is partially polarised.
3. **Geometric relationship:** The reflected ray and refracted ray form an angle of exactly $90^\circ$ with each other ($\theta_p + \theta_r = 90^\circ$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, three-polaroids, intensity-calculation]
- **Source:** polarisation-of-light.quiz.json

**Front:**
Unpolarised light of intensity $I_0$ passes through three polarisers where the first and third have crossed (perpendicular) axes, and the middle polariser is at $30^\circ$ to the first. What fraction of the original unpolarised intensity emerges from the third polariser?

**Hint:**
Step 1: $I_1 = \frac{I_0}{2}$. Step 2: $I_2 = I_1 \cos^2(30^\circ)$. Step 3: Angle between middle and third is $90^\circ - 30^\circ = 60^\circ$.

**Solution:**
**Answer:**
1. After first polariser: $I_1 = \frac{I_0}{2}$.
2. After middle polariser ($30^\circ$): $I_2 = \frac{I_0}{2} \cos^2(30^\circ) = \frac{I_0}{2} \times \frac{3}{4} = \frac{3I_0}{8}$.
3. After third polariser (angle $60^\circ$): $I_3 = \frac{3I_0}{8} \cos^2(60^\circ) = \frac{3I_0}{8} \times \frac{1}{4} = \frac{3I_0}{32}$.
4. **Answer:** $\frac{3}{32} I_0$.
