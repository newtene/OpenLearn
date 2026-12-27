---
deckId: "jee-physics-wave-optics-doppler-effect-of-light-deck-01"
lessonId: "jee-physics-wave-optics-doppler-effect-of-light"
title: "Doppler Effect of Light"
subject: "Physics"
chapter: "Wave Optics"
description: "Comprehensive flashcard deck covering fundamentals, relativistic formulas, low-speed approximations, red/violet shift, radar applications, and Doppler broadening."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [doppler-effect, light, optics]
- **Source:** lesson

**Front:** What is the fundamental physical definition of the Doppler effect of light?
**Hint:** Think about what happens to observed frequency and wavelength when relative motion occurs between source and observer.
**Solution:**
**Answer:** The apparent change in frequency (or wavelength) of light due to relative motion between a light source and an observer.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [doppler-effect, medium, vacuum]
- **Source:** lesson

**Front:** Why does the Doppler effect of light differ conceptually from the acoustic Doppler effect in sound waves regarding a medium?
**Hint:** Consider how sound waves propagate versus electromagnetic light waves.
**Solution:**
**Answer:** Sound waves require a material medium (like air) and depend on source/observer speeds relative to that medium, whereas light is electromagnetic and travels through vacuum at universal speed $c$, depending only on relative velocity.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [redshift, blueshift, spectrum]
- **Source:** lesson

**Front:** What is "violet shift" (or blueshift) in the context of light waves?
**Hint:** Relate wavelength change to the visible spectrum colors.
**Solution:**
**Answer:** An apparent decrease in wavelength ($\lambda' < \lambda$) and increase in frequency ($f' > f$) when a light source and observer move closer together, shifting spectral lines toward the violet/blue end.

---

## Card 4
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [relativistic, formulas, frequency]
- **Source:** lesson

**Front:** What is the exact relativistic formula for the apparent frequency $f'$ when a light source moves toward a stationary observer at speed $v$?
**Hint:** It involves a square root ratio containing terms of $v/c$.
**Solution:**
**Answer:** 
$$
f' = f \sqrt{\frac{1 + \frac{v}{c}}{1 - \frac{v}{c}}}
$$
where $f$ is the true frequency and $c$ is the speed of light.

---

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [relativistic, formulas, wavelength]
- **Source:** lesson

**Front:** What is the exact relativistic formula for the apparent wavelength $\lambda'$ when a light source moves away from a stationary observer at speed $v$?
**Hint:** Receding motion stretches wavelength; look at the numerator and denominator signs.
**Solution:**
**Answer:** 
$$
\lambda' = \lambda \sqrt{\frac{1 + \frac{v}{c}}{1 - \frac{v}{c}}}
$$
where $\lambda$ is the true wavelength.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [binomial-approximation, low-speed, derivation]
- **Source:** lesson

**Front:** How do we derive the low-speed approximation $f' \approx f \left(1 + \frac{v}{c}\right)$ for an approaching light source from the exact relativistic formula?
**Hint:** Use $(1+x)^n \approx 1+nx$ for $v \ll c$.
**Solution:**
**Answer:** 
1. Write exact formula: $f' = f \left(1 + \frac{v}{c}\right)^{1/2} \left(1 - \frac{v}{c}\right)^{-1/2}$.
2. Apply binomial expansion: $(1 \pm x)^{1/2} \approx 1 \pm \frac{x}{2}$.
3. Multiply terms to first order: $f \left(1 + \frac{v}{2c}\right)\left(1 + \frac{v}{2c}\right) \approx f \left(1 + \frac{v}{c}\right)$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [wavelength-shift, fractional-change, derivation]
- **Source:** lesson

**Front:** Derive the fractional wavelength change $\frac{\Delta \lambda}{\lambda} = \frac{v}{c}$ for a low-speed moving light source ($v \ll c$).
**Hint:** Start with $\lambda' = \lambda \left(1 - \frac{v}{c}\right)$ for an approaching source and compute $\Delta \lambda = \lambda - \lambda'$.
**Solution:**
**Answer:** 
1. Apparent wavelength for approaching source: $\lambda' = \lambda \left(1 - \frac{v}{c}\right) = \lambda - \lambda \frac{v}{c}$.
2. Magnitude of shift: $\Delta \lambda = \lambda - \lambda' = \lambda \frac{v}{c}$.
3. Divide by $\lambda$: $\frac{\Delta \lambda}{\lambda} = \frac{v}{c}$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [astronomy, redshift, galaxies]
- **Source:** lesson

**Front:** How do astronomers use the Doppler effect of light to determine if distant stars and galaxies are moving toward or away from Earth?
**Hint:** Examine the shift in spectral lines compared to laboratory values.
**Solution:**
**Answer:** They examine the shift in spectral lines: a shift toward longer wavelengths (red shift) indicates receding motion, while a shift toward shorter wavelengths (violet shift) indicates approaching motion.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [radar, frequency-shift, reflection]
- **Source:** lesson

**Front:** Why does the radar Doppler frequency shift formula for a moving target contain a factor of $2$ ($\Delta f = \pm \frac{2v}{c} f$)?
**Hint:** Consider the journey of the electromagnetic wave in radar tracking.
**Solution:**
**Answer:** The wave undergoes a double Doppler shift: first when the moving target receives the transmitted wave, and second when the target reflects the wave back as a moving source to the station.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [spectroscopy, thermal-motion, broadening]
- **Source:** lesson

**Front:** What causes "Doppler broadening" of spectral lines in hot gas discharge tubes?
**Hint:** Think about the random thermal velocities of glowing atoms in a gas.
**Solution:**
**Answer:** Atoms are zipping around randomly due to thermal motion; some move toward the detector (violet shift) and others away (red shift), smearing the spectral line over a frequency range $\pm \Delta f = \pm \frac{v}{c} f$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [redshift, blueshift, comparison]
- **Source:** lesson

**Front:** Compare the sign of velocity $v$ and the change in wavelength $\Delta \lambda$ between an approaching light source and a receding light source.
**Hint:** Contrast violet shift ($\lambda' < \lambda$) with red shift ($\lambda' > \lambda$).
**Solution:**
**Answer:** 
- Approaching: $\lambda' < \lambda$, $\Delta \lambda = \lambda - \lambda' = \lambda \frac{v}{c}$ (violet shift).
- Receding: $\lambda' > \lambda$, $\Delta \lambda = \lambda' - \lambda = \lambda \frac{v}{c}$ (red shift).

---

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [sound, light, comparison]
- **Source:** lesson

**Front:** Why are separate formulas required for source-moving versus observer-moving in acoustic (sound) Doppler effect, whereas light Doppler effect depends only on relative velocity?
**Hint:** Medium presence versus vacuum propagation.
**Solution:**
**Answer:** Sound waves rely on a stationary medium, so the observer's and source's individual speeds relative to the medium matter. Light travels in vacuum with universal speed $c$, so only the relative velocity between source and observer dictates the shift.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [radar, common-mistakes, traps]
- **Source:** lesson

**Front:** **Common Trap:** A student calculates radar frequency shift using $\Delta f = \frac{v}{c} f$ for an aircraft target. Why is this incorrect?
**Hint:** Remember what happens when a wave hits a reflecting surface.
**Solution:**
**Answer:** It misses the factor of $2$. Reflected waves undergo two successive Doppler shifts (incident and reflected), giving $\Delta f = \frac{2v}{c} f$.

---

## Card 14
- **Type:** trap
- **Difficulty:** easy
- **Tags:** [wavelength, frequency, traps]
- **Source:** lesson

**Front:** **Common Trap:** A student assumes an increase in observed wavelength ($\lambda' > \lambda$) means the light source is approaching Earth. Explain the error.
**Hint:** Check the inverse relation between wavelength and frequency/motion.
**Solution:**
**Answer:** An increase in wavelength ($\lambda' > \lambda$) means red shift, which occurs when a source is moving **away** from the observer, not approaching.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [wavefronts, compression, diagram]
- **Asset:** assets/doppler-wavefronts-svg.webp
- **Source:** lesson

**Front:** According to the wavefront diagram for a moving light source, what happens to the spacing of spherical wavefronts directly ahead of the source?
**Hint:** Look at the direction of motion and wavefront crowding.
**Solution:**
**Answer:** The wavefronts are compressed closer together ahead of the source motion, resulting in a shorter apparent wavelength and higher frequency.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [spectrum, shift, diagram]
- **Asset:** assets/redshift-blueshift-svg.webp
- **Source:** lesson

**Front:** Referring to the spectral shift diagram, toward which end of the visible spectrum do spectral lines shift when a star recedes from an observer?
**Hint:** Longest wavelengths in the visible spectrum.
**Solution:**
**Answer:** Spectral lines shift toward the **red end** (longer wavelength, lower frequency), known as red shift.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [numerical, star-speed, practice]
- **Source:** lesson

**Front:** Light from a star of true wavelength $3700 \text{ \AA}$ is observed at $3737 \text{ \AA}$. What is the relative speed of the star? (Take $c = 3 \times 10^8 \text{ m/s}$.)
**Hint:** Find $\Delta \lambda = \lambda' - \lambda$ and use $v = c \frac{\Delta \lambda}{\lambda}$.
**Solution:**
**Answer:** 
1. $\Delta \lambda = 3737 - 3700 = 37 \text{ \AA}$.
2. $v = c \frac{\Delta \lambda}{\lambda} = 3 \times 10^8 \times \frac{37}{3700} = 3 \times 10^8 \times 0.01 = 3 \times 10^6 \text{ m/s}$ (receding).

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [temperature, broadening, practice]
- **Source:** lesson

**Front:** If the absolute temperature of a gas tube increases from $300 \text{ K}$ to $1200 \text{ K}$, by what factor does its spectral line Doppler broadening change?
**Hint:** Doppler broadening is proportional to thermal speed $v \propto \sqrt{T}$.
**Solution:**
**Answer:** 
1. Doppler broadening $\propto \sqrt{T}$.
2. Ratio $\frac{(2\Delta \lambda)_2}{(2\Delta \lambda)_1} = \sqrt{\frac{1200}{300}} = \sqrt{4} = 2$.
3. The line broadening doubles.

---

## Card 19
- **Type:** application
- **Difficulty:** easy
- **Tags:** [medicine, ultrasound, echocardiogram]
- **Source:** lesson

**Front:** How is the Doppler effect applied in medical diagnostics such as echocardiograms?
**Hint:** Think about blood flow or heart valve motion.
**Solution:**
**Answer:** Ultrasonic waves reflect off moving red blood cells or heart tissue, and measuring the frequency shift determines blood flow velocity and cardiac function.

---

## Card 20
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [doppler-broadening, temperature, formula]
- **Source:** lesson

**Front:** What is the mathematical proportionality between Doppler broadening width $2\Delta \lambda$ and absolute temperature $T$ of a radiating gas?
**Hint:** Relate thermal speed $v$ to temperature $T$ in kinetic theory.
**Solution:**
**Answer:** 
$$
2\Delta \lambda \propto v \propto \sqrt{T}
$$
where $T$ is the absolute temperature in Kelvin.
