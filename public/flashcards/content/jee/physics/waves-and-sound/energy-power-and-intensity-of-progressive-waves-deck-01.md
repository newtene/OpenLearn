---
deckId: "jee-physics-waves-and-sound-energy-power-and-intensity-of-progressive-waves-deck-01"
lessonId: "jee-physics-waves-and-sound-energy-power-and-intensity-of-progressive-waves"
title: "Energy, Power, and Intensity of Progressive Waves - Deck 1"
subject: "Physics"
chapter: "Waves and Sound"
description: "Core definitions, energy density derivations, power transmission, wave intensity, spherical spreading, and inverse-square laws for progressive waves."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [energy, progressive-wave, shm]
- **Source:** lesson-intro

**Front:** What physical mechanism is responsible for transporting energy from a wave source to a receiver in a progressive wave without net transport of matter?

**Hint:** Think about how individual medium elements behave as the wave passes through them.

**Solution:**
**Answer:** The continuous simple harmonic oscillation of the medium particles about their equilibrium positions, where each element transfers mechanical energy to its adjacent neighbor at the wave propagation speed $v$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [energy-density, definition, volume]
- **Source:** energy-density

**Front:** Define energy density ($U$) for a progressive wave and state its SI unit.

**Hint:** It represents how tightly energy is packed within the medium.

**Solution:**
**Answer:** Energy density $U$ is defined as the total mechanical energy stored per unit volume of the medium. Its SI unit is joules per cubic meter ($\text{J/m}^3$).

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [intensity, power, definition]
- **Source:** wave-intensity

**Front:** What is the physical definition of wave intensity ($I$), and what is its standard SI unit?

**Hint:** Consider power crossing a perpendicular surface area.

**Solution:**
**Answer:** Wave intensity $I$ is the average rate of energy flow (power) per unit area perpendicular to the direction of wave propagation. Its SI unit is watts per square meter ($\text{W/m}^2$).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [particle-velocity, shm, wave-equation]
- **Source:** step-by-step-derivation-of-total-mechanical-energy-de

**Front:** For a plane progressive wave given by $y(x, t) = A \sin(\omega t - kx)$, write the expression for the maximum particle velocity ($v_{\max}$) of the oscillating medium elements.

**Hint:** Differentiate the displacement equation with respect to time $t$.

**Solution:**
**Answer:** 
$$
v_{\max} = A\omega
$$
where $A$ is the displacement amplitude and $\omega$ is the angular frequency.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [energy-density, formula, frequency, amplitude]
- **Source:** energy-density

**Front:** Write the general formula for the energy density $U$ of a plane progressive wave in terms of medium density $\rho$, angular frequency $\omega$, and displacement amplitude $A$.

**Hint:** Combine maximum kinetic energy of a cylindrical element of volume $s\,dx$.

**Solution:**
**Answer:** 
$$
U = \frac{1}{2} \rho \omega^2 A^2 = 2\pi^2 f^2 A^2 \rho
$$
where $f$ is the frequency and $\rho$ is the volume density of the medium.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [power, transmission, progressive-wave]
- **Source:** power-transmitted-by-a-progressive-wave

**Front:** What is the formula for the average power $P$ transmitted across a cross-sectional area $s$ by a plane progressive wave in a medium of density $\rho$ and wave speed $v$?

**Hint:** Multiply energy density by volume flow rate per second ($s \cdot v$).

**Solution:**
**Answer:** 
$$
P = 2\pi^2 f^2 A^2 \rho s v = \frac{1}{2} \rho v \omega^2 A^2 s
$$

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [intensity, energy-density, wave-speed]
- **Source:** wave-intensity

**Front:** Express the wave intensity $I$ in terms of energy density $U$ and wave speed $v$.

**Hint:** Intensity is power per unit area ($P/s$).

**Solution:**
**Answer:** 
$$
I = U v
$$
That is, wave intensity equals energy density multiplied by the wave velocity.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, elemental-mass, kinetic-energy]
- **Source:** step-by-step-derivation-of-total-mechanical-energy-de

**Front:** Outline the steps to find the total mechanical energy $dE$ of a thin cylindrical element of volume $dV = s\,dx$ through which a plane progressive wave passes.

**Hint:** Use maximum kinetic energy of the slice when particles pass through equilibrium.

**Solution:**
**Answer:** 
1. Mass of the slice: $m = \rho s\,dx$.
2. Maximum particle velocity in SHM: $v_{\max} = A\omega$.
3. Total energy equals maximum kinetic energy: $dE = \frac{1}{2} m v_{\max}^2 = \frac{1}{2} (\rho s\,dx) (A\omega)^2 = 2\pi^2 f^2 A^2 \rho s\,dx$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, string-waves, linear-mass-density]
- **Source:** energy-per-unit-length-and-taut-strings

**Front:** How does the expression for energy per unit length $\frac{dE}{dx}$ simplify for a transverse wave on a taut string of linear mass density $\mu$?

**Hint:** Substitute $\mu = \rho s$ into the general volume-element energy expression.

**Solution:**
**Answer:** 
1. General energy per unit length: $\frac{dE}{dx} = 2\pi^2 f^2 A^2 \rho s$.
2. Since linear mass density $\mu = \rho s$, we substitute $\mu$ for $\rho s$.
3. Result: $\frac{dE}{dx} = 2\pi^2 f^2 A^2 \mu = \frac{1}{2} \mu \omega^2 A^2$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [amplitude-scaling, intensity, proportionality]
- **Source:** wave-intensity

**Front:** If the displacement amplitude of a harmonic wave travelling in a given medium is tripled while keeping its frequency constant, by what factor does the wave intensity change?

**Hint:** Look at the dependence of intensity $I$ on amplitude $A$.

**Solution:**
**Answer:** 
1. Wave intensity is proportional to the square of the amplitude ($I \propto A^2$).
2. Tripling the amplitude ($A' = 3A$) scales the intensity by $(3)^2 = 9$.
3. The intensity increases by a factor of 9.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [frequency-amplitude, combined-scaling]
- **Source:** wave-intensity

**Front:** A progressive wave's frequency is halved while its amplitude is quadrupled in a uniform medium. What is the net percentage change in its intensity?

**Hint:** Compute the scaling factor for $I \propto f^2 A^2$.

**Solution:**
**Answer:** 
1. Intensity relation: $I \propto f^2 A^2$.
2. Frequency factor: $(\frac{1}{2})^2 = \frac{1}{4}$. Amplitude factor: $(4)^2 = 16$.
3. Net intensity factor: $\frac{1}{4} \times 16 = 4$.
4. Intensity increases by 400% (becomes 4 times original).

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [spherical-waves, isotropic-source, inverse-square]
- **Source:** spherical-wave-propagation-and-the-inverse-square-law

**Front:** An isotropic point source radiates sound waves with total power $P$. Derive the formula for intensity $I$ at a radial distance $r$ from the source.

**Hint:** Power spreads uniformly over the surface area of a sphere of radius $r$.

**Solution:**
**Answer:** 
1. Surface area of a sphere of radius $r$: $S = 4\pi r^2$.
2. Intensity is power divided by spherical surface area: $I = \frac{P}{S} = \frac{P}{4\pi r^2}$.
3. Thus, $I \propto \frac{1}{r^2}$ (Inverse-Square Law).

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [spherical-waves, amplitude-distance]
- **Source:** spherical-wave-propagation-and-the-inverse-square-law

**Front:** For spherical waves spreading from an isotropic point source, how does the displacement amplitude $A$ vary with distance $r$ from the source?

**Hint:** Use $I \propto A^2$ combined with the inverse-square law for intensity.

**Solution:**
**Answer:** 
1. Intensity follows $I \propto \frac{1}{r^2}$.
2. Wave intensity is proportional to amplitude squared: $I \propto A^2$.
3. Therefore, $A^2 \propto \frac{1}{r^2}$, yielding $A \propto \frac{1}{r}$ (amplitude is inversely proportional to distance).

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [plane-waves, spherical-waves, intensity-comparison]
- **Source:** spherical-wave-propagation-and-the-inverse-square-law

**Front:** Compare how wave intensity $I$ and amplitude $A$ vary with distance $x$ or $r$ for (a) plane progressive waves and (b) spherical progressive waves.

**Hint:** Think about whether the wavefront area expands or remains constant.

**Solution:**
**Answer:** 
1. Plane waves: wavefront area remains constant; intensity $I$ and amplitude $A$ remain constant with distance ($I = \text{const}, A = \text{const}$).
2. Spherical waves: wavefront area expands as $4\pi r^2$; intensity drops as $I \propto \frac{1}{r^2}$ and amplitude drops as $A \propto \frac{1}{r}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [energy-density, pressure-amplitude, sound-waves]
- **Source:** wave-intensity

**Front:** Explain how the energy density of a sound wave can be expressed in terms of pressure amplitude $p_0$ instead of displacement amplitude $A$.

**Hint:** Use the relation between pressure amplitude and displacement amplitude: $p_0 = \rho v A \omega$.

**Solution:**
**Answer:** 
1. Pressure amplitude in sound waves is $p_0 = \rho v A \omega$.
2. Substituting $A\omega = \frac{p_0}{\rho v}$ into energy density $U = \frac{1}{2} \rho \omega^2 A^2$ yields $U = \frac{1}{2} \frac{p_0^2}{\rho v^2}$.
3. Corresponding intensity is $I = U v = \frac{1}{2} \frac{p_0^2}{\rho v}$.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, frequency-dependence, intensity]
- **Source:** wave-intensity

**Front:** **JEE Trap:** A student claims that if two waves have the same intensity, they must have identical amplitudes and frequencies. Is this correct? Explain why or why not.

**Hint:** Check the formula $I = 2\pi^2 f^2 A^2 \rho v$. Can different combinations yield the same product?

**Solution:**
**Answer:** 
1. False. Intensity depends on the product $f^2 A^2 \rho v$.
2. Two waves can have completely different frequencies ($f_1 \neq f_2$) and amplitudes ($A_1 \neq A_2$) as long as their product $f A$ remains equal (and medium properties $\rho, v$ match).
3. Equal intensity does not imply equal frequency or amplitude individually.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, inverse-square, amplitude-vs-intensity]
- **Source:** spherical-wave-propagation-and-the-inverse-square-law

**Front:** **JEE Trap:** When the distance from a point source is doubled, a student halves the sound intensity because intensity is inversely proportional to distance ($I \propto 1/r$). Identify and correct the error.

**Hint:** Review the spherical wavefront area formula ($4\pi r^2$).

**Solution:**
**Answer:** 
1. Error: The student confused inverse-square law with inverse-linear law.
2. Correction: Intensity spreads over spherical area $4\pi r^2$, making $I \propto \frac{1}{r^2}$.
3. When distance is doubled ($r \to 2r$), intensity drops by $(2)^2 = 4$, becoming one-fourth ($\frac{I}{4}$), not one-half.

---

## Card 18
- **Asset:** assets/wave-characteristics.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, wavelength, amplitude, wave-parameters]
- **Source:** lesson-intro

**Front:** Referring to the wave characteristics diagram, how do the displacement amplitude $A$ and wavelength $\lambda$ explicitly appear in the formula for wave intensity $I$?

**Hint:** Look at $I = 2\pi^2 f^2 A^2 \rho v$ where $f = v/\lambda$.

**Solution:**
**Answer:** 
1. Amplitude $A$ appears quadratically ($A^2$ in the numerator).
2. Wavelength $\lambda$ is embedded implicitly through frequency $f = \frac{v}{\lambda}$, giving $I = 2\pi^2 \left(\frac{v}{\lambda}\right)^2 A^2 \rho v = \frac{2\pi^2 v^3 \rho A^2}{\lambda^2}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, string-power, calculation]
- **Source:** worked-examples

**Front:** A transverse wave of frequency $f = 50\text{ Hz}$, amplitude $A = 0.02\text{ m}$, and wave speed $v = 20\text{ m/s}$ travels along a string with linear mass density $\mu = 0.05\text{ kg/m}$ ($\pi^2 \approx 10$). What is the average power transmitted?

**Hint:** Use $P = 2\pi^2 f^2 A^2 \mu v$.

**Solution:**
**Answer:** 
1. Formula: $P = 2\pi^2 f^2 A^2 \mu v$.
2. Substitute values: $P = 2 \times 10 \times (50)^2 \times (0.02)^2 \times 0.05 \times 20$.
3. Compute terms: $20 \times 2500 \times 0.0004 \times 1 = 20 \times 1 = 20\text{ W}$.
4. **Answer:** $20\text{ W}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derivative, inverse-square, point-source]
- **Source:** spherical-wave-propagation-and-the-inverse-square-law

**Front:** An isotropic point source produces sound intensity $I_0$ at distance $r$. At what distance $r'$ from the source will the displacement amplitude be exactly one-third ($A_0/3$) of its initial value?

**Hint:** Recall that amplitude is inversely proportional to distance ($A \propto 1/r$).

**Solution:**
**Answer:** 
1. For spherical waves, displacement amplitude scales as $A \propto \frac{1}{r}$, so $A r = \text{constant}$.
2. To reduce the amplitude to $\frac{A_0}{3}$, the distance must increase by a factor of $3$.
3. Therefore, $r' = 3r$.
