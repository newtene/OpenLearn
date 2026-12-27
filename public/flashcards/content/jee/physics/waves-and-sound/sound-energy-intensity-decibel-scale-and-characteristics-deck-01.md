---
deckId: "jee-physics-waves-and-sound-sound-energy-intensity-decibel-scale-and-characteristics-deck-01"
lessonId: "jee-physics-waves-and-sound-sound-energy-intensity-decibel-scale-and-characteristics"
title: "Sound Energy Intensity Decibel Scale and Characteristics Deck 1"
subject: "Physics"
chapter: "Waves and Sound"
description: "Covers sound wave energy density, power transmission in media and strings, displacement and pressure amplitude relations, spherical wave attenuation, decibel scale, and audio characteristics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [energy-density, sound-waves, mechanics]
- **Source:** lesson-notes-sec-2
- **Asset:** none

**Front:**
What is the physical definition and formula for the **energy density** $U$ of a plane progressive sound wave in a medium of density $\rho$, displacement amplitude $A$, and angular frequency $\omega$?

**Hint:**
Think about the maximum kinetic energy per unit volume in a simple harmonic oscillator.

**Solution:**
**Answer:** Energy density $U$ is the total mechanical energy stored per unit volume in the medium through which a wave propagates. Its formula is given by:
$$
U = \frac{1}{2}\rho A^2 \omega^2
$$
where $\rho$ is the medium density, $A$ is the displacement amplitude, and $\omega$ is the angular frequency.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [power, sound-transmission, cross-sectional-area]
- **Source:** lesson-notes-sec-2
- **Asset:** none

**Front:**
Write the formula for the **power $P$** (rate of energy transmission) transmitted by a plane progressive wave across a cross-sectional area $S$ in a medium of wave speed $v$ and density $\rho$.

**Hint:**
Multiply the energy density by the volume swept out per second by the wave.

**Solution:**
**Answer:** The power transmitted across area $S$ is:
$$
P = \frac{1}{2}\rho v \omega^2 A^2 S
$$
where $v$ is the wave speed and $\rho S$ is the mass per unit length of the cylindrical column of the medium.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [string-waves, power, mass-per-unit-length]
- **Source:** lesson-notes-sec-2
- **Asset:** none

**Front:**
How does the power formula simplify for a **vibrating string** of mass per unit length $m$, wave speed $v$, amplitude $A$, and angular frequency $\omega$?

**Hint:**
Substitute the linear mass density for the product of volume density and cross-sectional area.

**Solution:**
**Answer:** For a vibrating string, the mass per unit length is $m = \rho S$. Substituting this into the general power formula gives:
$$
P = \frac{1}{2} m v \omega^2 A^2
$$

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [intensity, energy-flux, power-per-unit-area]
- **Source:** lesson-notes-sec-3
- **Asset:** none

**Front:**
What is **sound intensity** $I$, and what is its standard SI unit?

**Hint:**
It measures how concentrated the transmitted wave power is over a normal surface area.

**Solution:**
**Answer:** Sound intensity $I$ is defined as the average energy transmitted per unit normal area per second (power per unit area). Its SI unit is watts per square meter ($\text{W/m}^2$). The formula is $I = \frac{P}{S}$.

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [intensity, energy-density, wave-velocity]
- **Source:** lesson-notes-sec-3
- **Asset:** none

**Front:**
Derive the relation between sound intensity $I$, energy density $U$, and wave velocity $v$.

**Hint:**
Express intensity as $I = \frac{\Delta E}{S\Delta t}$ and energy density as $U = \frac{\Delta E}{S\Delta L}$ where $\Delta L = v\Delta t$.

**Solution:**
**Answer:** 
1. Intensity is $I = \frac{\Delta E}{S \Delta t}$.
2. Energy density is $U = \frac{\Delta E}{S \Delta L} = \frac{\Delta E}{S v \Delta t}$.
3. Taking the ratio gives $\frac{I}{U} = v$, leading to:
$$
I = U v
$$

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [pressure-amplitude, sound-intensity, acoustic-impedance]
- **Source:** lesson-notes-sec-3
- **Asset:** none

**Front:**
Express sound intensity $I$ in terms of the **pressure amplitude** $p_0$, medium density $\rho$, and wave speed $v$.

**Hint:**
Use the relation between pressure amplitude and displacement amplitude: $p_0 = \rho v A \omega$.

**Solution:**
**Answer:** Starting from displacement intensity $I = \frac{1}{2}\rho v \omega^2 A^2$ and substituting $A = \frac{p_0}{\rho v \omega}$, we get:
$$
I = \frac{p_0^2}{2\rho v}
$$
where $2\rho v$ acts as the acoustic impedance factor.

## Card 7
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [intensity, amplitude, proportionality]
- **Source:** lesson-notes-sec-3
- **Asset:** none

**Front:**
If the displacement amplitude $A$ (or pressure amplitude $p_0$) of a sound wave is **tripled** in a given medium, by what factor does its intensity $I$ change?

**Hint:**
Check the power of amplitude in the intensity formulas: $I \propto A^2$ and $I \propto p_0^2$.

**Solution:**
**Answer:** 
1. Intensity is proportional to the square of the amplitude: $I \propto A^2$.
2. When amplitude becomes $3A$, the new intensity is proportional to $(3A)^2 = 9A^2$.
3. Thus, the intensity increases by a factor of **$9$**.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [spherical-waves, inverse-square-law, point-source]
- **Source:** lesson-notes-sec-3
- **Asset:** assets/inverse-square-law.webp

**Front:**
Explain why the intensity $I$ of a sound wave from an isotropic point source drops as $\frac{1}{r^2}$ with distance $r$. How does the displacement amplitude $A$ drop with $r$?

**Hint:**
Consider how the total power $P$ of the source spreads over expanding spherical surfaces $S = 4\pi r^2$.

**Solution:**
**Answer:** 
1. Total power $P$ is conserved and spreads uniformly over spherical wavefronts of area $S = 4\pi r^2$, giving $I = \frac{P}{4\pi r^2} \propto \frac{1}{r^2}$.
2. Since intensity is proportional to the square of the amplitude ($I \propto A^2$), taking the square root gives $A \propto \frac{1}{r}$.
3. Amplitude drops inversely with distance ($1/r$), while intensity drops inversely with distance squared ($1/r^2$).

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [decibel-scale, sound-level, human-hearing]
- **Source:** lesson-notes-sec-4
- **Asset:** none

**Front:**
What is the logarithmic definition of **sound level** $L$ in decibels ($\text{dB}$), and what is the standard reference threshold intensity $I_0$?

**Hint:**
The reference $I_0$ represents the faintest audible sound at $1000\text{ Hz}$, equal to $10^{-12}\text{ W/m}^2$.

**Solution:**
**Answer:** 
1. Sound level is defined as $L = 10 \log_{10}\left(\frac{I}{I_0}\right)\text{ dB}$.
2. The reference threshold intensity is $I_0 = 10^{-12}\text{ W/m}^2$, which corresponds to $0\text{ dB}$ (the threshold of human hearing).

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [relative-sound-level, decibels, intensity-ratio]
- **Source:** lesson-notes-sec-4
- **Asset:** none

**Front:**
Write the formula for the difference in sound levels ($\Delta SL = SL_1 - SL_2$) between two sounds of intensities $I_1$ and $I_2$.

**Hint:**
Subtract the two logarithmic decibel expressions and use logarithm quotient rules.

**Solution:**
**Answer:** 
$$
SL_1 - SL_2 = 10 \log_{10}\left(\frac{I_1}{I_0}\right) - 10 \log_{10}\left(\frac{I_2}{I_0}\right) = 10 \log_{10}\left(\frac{I_1}{I_2}\right)
$$
A ratio of two intensities corresponds to a **difference** in their sound levels in decibels.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [decibels, intensity-factor, double-intensity]
- **Source:** lesson-notes-sec-4
- **Asset:** none

**Front:**
By how many decibels does the sound level increase when the sound intensity is **doubled** ($I_2 = 2I_1$)? (Use $\log_{10} 2 \approx 0.301$)

**Hint:**
Evaluate $10 \log_{10}(2)$ using the relative sound level formula.

**Solution:**
**Answer:** 
1. Substitute $\frac{I_2}{I_1} = 2$ into $\Delta SL = 10 \log_{10}\left(\frac{I_2}{I_1}\right)$.
2. $\Delta SL = 10 \log_{10}(2) \approx 10 \times 0.301 = 3.01\text{ dB}$.
3. Doubling sound intensity always adds approximately **$3\text{ dB}$** to the sound level.

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [decibel-traps, logarithmic-scale, common-mistakes]
- **Source:** lesson-notes-common-mistakes
- **Asset:** none

**Front:**
**JEE Trap:** A student claims that an $80\text{ dB}$ sound is four times as loud/intense as a $20\text{ dB}$ sound because $\frac{80}{20} = 4$. Explain why this is incorrect and find the true intensity ratio.

**Hint:**
Decibels are logarithmic. A difference in decibels translates to an exponent of base $10$.

**Solution:**
**Answer:** 
1. Decibel levels are logarithmic; differences correspond to ratios, not linear multiples.
2. $SL_1 - SL_2 = 10 \log_{10}\left(\frac{I_1}{I_2}\right) \implies 80 - 20 = 60 = 10 \log_{10}\left(\frac{I_1}{I_2}\right)$.
3. $\log_{10}\left(\frac{I_1}{I_2}\right) = 6 \implies \frac{I_1}{I_2} = 10^6$. The $80\text{ dB}$ sound is **one million times** ($10^6$) more intense than the $20\text{ dB}$ sound.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [loudness, subjective-characteristic, intensity]
- **Source:** lesson-notes-sec-5
- **Asset:** none

**Front:**
What physical property does the subjective audio characteristic **loudness** depend on, and what is its mathematical relation?

**Hint:**
Human perception of loudness scales logarithmically with wave intensity.

**Solution:**
**Answer:** 
1. Loudness is the sensation received by the ear due to the intensity of sound.
2. It depends on the sound intensity $I$ (and displacement amplitude $A$ since $I \propto A^2$).
3. Mathematically, perceived loudness scales as $L \propto \log_{10} I$.

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [pitch, frequency, shrillness]
- **Source:** lesson-notes-sec-5
- **Asset:** none

**Front:**
What physical property determines the **pitch** of a sound, and how does it distinguish shrill sounds from grave sounds?

**Hint:**
Think about how high-frequency versus low-frequency waves strike the eardrum.

**Solution:**
**Answer:** 
1. Pitch is the sensation received by the ear due to the **frequency** of the sound wave.
2. Higher frequency produces a higher pitch and a **shrill** (sharp) sound, whereas lower frequency produces a lower pitch and a **grave** (flat) sound.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [pitch-vs-loudness, mosquito-vs-lion, acoustics]
- **Source:** lesson-notes-sec-5
- **Asset:** none

**Front:**
Compare the **buzzing of a mosquito** and the **roar of a lion** in terms of pitch and loudness. What fundamental physics quantities explain the difference?

**Hint:**
Mosquitoes flap wings extremely fast; lions produce massive acoustic power at lower base frequencies.

**Solution:**
**Answer:** 
1. **Mosquito buzzing:** High pitch (high frequency $f$) but low loudness (small intensity $I$).
2. **Lion roar:** Large loudness (high intensity $I$) but low pitch (low frequency $f$).
3. Pitch is determined by frequency, while loudness is determined by intensity/amplitude.

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [quality, timbre, waveforms, harmonics]
- **Source:** lesson-notes-sec-5
- **Asset:** content/jee/physics/alternating-current/assets/ac-waveforms.webp

**Front:**
What is **quality (or timbre)** of sound? What physical attribute of the sound wave determines it?

**Hint:**
Even if two instruments play the exact same note at the exact same volume, why do they sound different?

**Solution:**
**Answer:** 
1. Quality (timbre) is the characteristic that allows us to distinguish between different musical instruments or voices even when they have the exact same pitch and loudness.
2. It is determined by the **waveform** of the sound, which depends on the number and relative intensities of the **overtones (harmonics)** present.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [timbre-applications, musical-instruments, voice-recognition]
- **Source:** lesson-notes-sec-5
- **Asset:** none

**Front:**
Why can you recognize a friend's voice over the phone, or distinguish a note played on a sitar from the same note on a veena?

**Hint:**
Different physical structures produce unique combinations of harmonic overtones.

**Solution:**
**Answer:** 
1. Every voice and instrument produces a unique **waveform** rich in specific overtones (harmonics).
2. This distinct harmonic structure gives the sound its unique **quality (timbre)**, allowing the human ear and brain to identify the source.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [waveform-diagrams, harmonics, quality]
- **Source:** lesson-notes-sec-5
- **Asset:** content/jee/physics/alternating-current/assets/ac-waveforms.webp

**Front:**
Referring to the waveform comparison diagram (sine, square, triangle, sawtooth), what happens to the perceived quality if two waveforms have identical fundamental frequencies but different harmonic overtones?

**Hint:**
Examine how non-sinusoidal periodic waves are built from sums of sine waves of varying frequencies.

**Solution:**
**Answer:** 
1. Different periodic waveforms (like square or triangle waves) contain different sets of overtone frequencies and amplitudes combined with the fundamental.
2. Even if the fundamental frequency (pitch) and overall energy (loudness) are identical, the differing overtone mix creates a distinct **timbre (quality)** in the ear.

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [sound-intensity-ratio, decibels, problem-solving]
- **Source:** lesson-notes-sec-6
- **Asset:** none

**Front:**
If the sound level of an industrial machine increases by $40\text{ dB}$ (from $30\text{ dB}$ to $70\text{ dB}$), by what factor has the sound intensity $I$ increased?

**Hint:**
Set up $\Delta SL = 10 \log_{10}\left(\frac{I_2}{I_1}\right) = 40\text{ dB}$ and solve for the intensity ratio.

**Solution:**
**Answer:** 
1. $\Delta SL = 40\text{ dB} \implies 40 = 10 \log_{10}\left(\frac{I_2}{I_1}\right)$.
2. $\log_{10}\left(\frac{I_2}{I_1}\right) = 4$.
3. $\frac{I_2}{I_1} = 10^4 = \mathbf{10000}$ (an increase by a factor of $10,000$).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [pressure-amplitude, intensity-scaling, review]
- **Source:** lesson-notes-sec-3
- **Asset:** none

**Front:**
A plane progressive sound wave has pressure amplitude $p_0$. If the pressure amplitude is tripled while the medium density $\rho$ and wave speed $v$ remain constant, what is the new sound intensity in terms of the original intensity $I$?

**Hint:**
Recall that intensity depends quadratically on pressure amplitude: $I = \frac{p_0^2}{2\rho v}$.

**Solution:**
**Answer:** 
1. Intensity formula: $I = \frac{p_0^2}{2\rho v} \implies I \propto p_0^2$.
2. When pressure amplitude is tripled ($3p_0$), the new intensity is $I_{\text{new}} \propto (3p_0)^2 = 9p_0^2$.
3. Thus, the new intensity is **$9I$** ($9$ times the original intensity).
