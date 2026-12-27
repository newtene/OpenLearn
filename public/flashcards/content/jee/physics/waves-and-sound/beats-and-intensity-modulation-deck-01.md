---
deckId: "jee-physics-waves-and-sound-beats-and-intensity-modulation-deck-01"
lessonId: "jee-physics-waves-and-sound-beats-and-intensity-modulation"
title: "Beats and Intensity Modulation - Part 1"
subject: "Physics"
chapter: "Waves and Sound"
description: "Core definitions, frequency relationships, trigonometric superposition, and envelope equations for acoustic beats."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [beats, acoustics, superposition]
- **Source:** lesson notes / beats definition

**Front:**
What physical phenomenon occurs when two sound waves of *nearly equal* frequencies travel in the same direction and superpose at a point?

**Hint:**
Think of the rhythmic "wah-wah" swelling and fading heard when two slightly untuned piano keys or guitar strings are played together.

**Solution:**
**Answer:**
1. The superposition of two waves of nearly equal frequencies causes a periodic waxing (swelling) and waning (fading) of sound intensity at a fixed position.
2. This periodic fluctuation in volume is known as **beats**.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [beat-frequency, frequency-difference]
- **Source:** lesson notes / beat frequency formula

**Front:**
Define the **beat frequency** (\(f_b\)) in terms of the individual frequencies \(f_1\) and \(f_2\) of two superposing sound waves.

**Hint:**
It represents the number of complete volume maxima (or intensity pulses) heard per second.

**Solution:**
**Answer:**
1. The beat frequency is defined as the absolute difference between the frequencies of the two interfering waves.
2. Formula: \(f_b = |f_1 - f_2|\).
3. Each cycle of intensity modulation corresponds to one sound surge.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [beat-period, time-interval]
- **Source:** lesson notes / beat period definition

**Front:**
How is the **beat period** (\(T\)) related to the beat frequency (\(f_b\)) and individual frequencies \(f_1, f_2\)?

**Hint:**
It is the time interval between two consecutive maximum sound intensity pulses.

**Solution:**
**Answer:**
1. The beat period \(T\) is the reciprocal of the beat frequency.
2. Formula: \(T = \frac{1}{f_b} = \frac{1}{|f_1 - f_2|}\).
3. It represents the time taken for one complete cycle of swelling and fading.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [superposition, trigonometric-identity]
- **Source:** lesson notes / trigonometric derivation

**Front:**
Starting with two waves \(y_1 = A \sin(2\pi f_1 t)\) and \(y_2 = A \sin(2\pi f_2 t)\), state the trigonometric sum-to-product identity used to find their resultant displacement.

**Hint:**
Recall the identity for \(\sin C + \sin D\) in terms of sine and cosine functions of half-sum and half-difference angles.

**Solution:**
**Answer:**
1. The standard sum-to-product identity is \(\sin C + \sin D = 2 \sin\left(\frac{C + D}{2}\right) \cos\left(\frac{C - D}{2}\right)\).
2. Applying this to the two wave equations combines them into a carrier wave multiplied by a cosine modulation envelope.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [carrier-frequency, modulation-frequency]
- **Source:** lesson notes / resultant wave equation

**Front:**
When two waves of equal amplitude \(A\) and frequencies \(f_1, f_2\) superpose, the resultant wave is written as \(y = 2A \cos(2\pi f_A t) \sin(2\pi f_{av} t)\). What are \(f_{av}\) and \(f_A\)?

**Hint:**
One represents the pitch of the rapid carrier oscillation, while the other governs the slow amplitude envelope.

**Solution:**
**Answer:**
1. **Average (carrier) frequency:** \(f_{av} = \frac{f_1 + f_2}{2}\).
2. **Amplitude modulation frequency:** \(f_A = \frac{|f_1 - f_2|}{2}\).
3. The resultant wave oscillates rapidly at \(f_{av}\) inside an envelope fluctuating at frequency \(f_A\).

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [intensity, amplitude-envelope]
- **Source:** lesson notes / intensity modulation formula

**Front:**
Given the resultant displacement \(y = A_b \sin(2\pi f_{av} t)\) where amplitude \(A_b = 2A \cos(2\pi f_A t)\), write the expression for the time-varying sound intensity \(I(t)\).

**Hint:**
Sound intensity is proportional to the square of the wave amplitude (\(I \propto A^2\)).

**Solution:**
**Answer:**
1. Since intensity is proportional to the squared amplitude envelope: \(I(t) \propto A_b^2\).
2. Substituting \(A_b\): \(I(t) \propto 4A^2 \cos^2(2\pi f_A t)\).
3. Intensity fluctuates between \(0\) and \(4I_0\) (where \(I_0 \propto A^2\)).

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [phase-difference, beat-period-derivation]
- **Source:** lesson notes / phase difference argument

**Front:**
Outline the phase-gain derivation for the beat period \(T\) between two waves of frequencies \(f_1\) and \(f_2\) (\(f_1 > f_2\)) meeting at \(x = 0\).

**Hint:**
Equate the phase of the faster wave gaining exactly one complete cycle (\(2\pi\) radians) over the slower wave in time \(T\).

**Solution:**
**Answer:**
1. Phase condition for next constructive interference after time \(T\): \(2\pi f_1(t + T) = 2\pi f_2(t + T) + 2\pi\).
2. Divide by \(2\pi\) and cancel initial phase terms \(f_1 t = f_2 t\): \((f_1 - f_2) T = 1\).
3. Solving gives \(T = \frac{1}{f_1 - f_2}\).

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [trigonometry, superposition-derivation]
- **Source:** lesson notes / trigonometric superposition derivation

**Front:**
Derive the expression for the time-varying amplitude envelope \(A_b\) of two superposed waves of equal amplitude \(A\) and frequencies \(f_1, f_2\).

**Hint:**
Sum \(y_1 + y_2\) and use the sum-to-product formula for sines.

**Solution:**
**Answer:**
1. \(y = A[\sin(2\pi f_1 t) + \sin(2\pi f_2 t)]\).
2. Using \(\sin C + \sin D = 2 \sin\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)\):
   \(y = 2A \cos\left(2\pi\frac{f_1 - f_2}{2}t\right)\sin\left(2\pi\frac{f_1 + f_2}{2}t\right)\).
3. The amplitude envelope is \(A_b = 2A \left|\cos\left(2\pi \frac{f_1 - f_2}{2}t\right)\right|\).

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tuning-fork, instrument-tuning]
- **Source:** lesson notes / musical tuning applications

**Front:**
How do musicians and piano tuners use beats to tune an instrument against a reference standard tuning fork?

**Hint:**
Listen to the rate of pulsing as the string tension is adjusted.

**Solution:**
**Answer:**
1. The musician strikes the reference tuning fork and the instrument string simultaneously.
2. The resulting beat frequency \(f_b = |f_{\text{string}} - f_{\text{ref}}|\) is counted.
3. As tension is adjusted, if the beat frequency decreases toward zero, the string frequency is approaching the exact reference pitch.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [unknown-frequency, experimental-determination]
- **Source:** lesson notes / determining unknown frequency

**Front:**
An unknown tuning fork produces \(5\) beats/s with a standard \(512\text{ Hz}\) fork. When a small piece of wax is attached to the unknown fork, the beat frequency becomes \(7\text{ beats/s}\). What is the original frequency of the unknown fork?

**Hint:**
Adding wax increases mass, which decreases the frequency of the fork (\(f \propto \frac{1}{\sqrt{m}}\)).

**Solution:**
**Answer:**
1. Original frequency \(f = 512 \pm 5\) (i.e., \(507\text{ Hz}\) or \(517\text{ Hz}\)).
2. Adding wax decreases its frequency. Since beat frequency increased from \(5\) to \(7\text{ Hz}\), the difference widened: \(|f_{\text{wax}} - 512| = 7\).
3. Thus \(f_{\text{wax}} = 505\text{ Hz}\) or \(519\text{ Hz}\). Since \(f_{\text{wax}} < f\), the original frequency must be \(507\text{ Hz}\) (if it were \(517\text{ Hz}\), decreasing it would reduce the difference to \(2\text{ Hz}\)).

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [standing-waves, beats, interference-types]
- **Source:** lesson notes / wave interference comparison

**Front:**
Compare standing waves and beats in terms of temporal vs. spatial variation (where/how variations occur).

**Hint:**
One involves stationary nodes/antinodes in space, while the other involves rhythmic pulsing in time at a fixed position.

**Solution:**
**Answer:**
1. **Standing waves:** Interference of two waves traveling in *opposite* directions creates fixed nodes and antinodes distributed across *space* (constant in time).
2. **Beats:** Interference of two waves traveling in the *same* direction with *different* frequencies creates intensity variations that pulse periodically across *time* at a fixed spatial point.

---

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [human-ear, limitation, high-frequency]
- **Source:** lesson notes / human auditory perception of beats

**Front:**
Why can the human ear easily distinguish beats when two frequencies differ by \(2\text{ Hz}\), but fails to perceive individual beats when two frequencies differ by \(50\text{ Hz}\)?

**Hint:**
Consider the persistence of hearing and the maximum repetition rate the ear's auditory nerve can resolve.

**Solution:**
**Answer:**
1. The human ear has a persistence of hearing of roughly \(0.1\text{ s}\).
2. A beat frequency above \(10\text{ to }16\text{ Hz}\) fluctuates too rapidly for the eardrum and auditory nerves to resolve individual pulses.
3. Instead of discrete "wah-wah" pulses, high frequency differences merge into a rough chord or a combination tone.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, intensity-maxima, cosine-squared]
- **Source:** lesson notes / intensity maxima frequency trap

**Front:**
**JEE Trap:** A student claims that two sound waves of frequency difference \(\Delta f\) produce intensity maxima at a frequency equal to \(\Delta f\). Explain why this is incorrect.

**Hint:**
Look at the squared cosine term in the intensity expression \(I \propto \cos^2(2\pi f_A t)\).

**Solution:**
**Answer:**
1. The amplitude envelope oscillates at \(f_A = \frac{\Delta f}{2}\).
2. However, intensity depends on \(\cos^2(2\pi f_A t)\), which reaches a maximum twice per cycle (when \(\cos = +1\) and \(\cos = -1\)).
3. Therefore, the actual beat frequency (number of intensity maxima per second) is \(2f_A = \Delta f\), not \(\Delta f / 2\).

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [loading-fork, mass-frequency, trap]
- **Source:** lesson notes / tuning fork loading rules

**Front:**
**JEE Trap:** Filing the prongs of a tuning fork increases its frequency. If filing a fork decreases the beat frequency with a reference fork from \(4\text{ Hz}\) to \(1\text{ Hz}\), what was the initial frequency of the fork relative to the reference?

**Hint:**
Filing removes mass, increasing the frequency (\(f \uparrow\)).

**Solution:**
**Answer:**
1. Initial beat frequency = \(4\text{ Hz}\); after filing (frequency increased), beat frequency dropped to \(1\text{ Hz}\).
2. This implies the fork's frequency moved *closer* to the reference.
3. Since filing increased \(f\), the original frequency must have been *lower* than the reference (\(f_{\text{ref}} - f = 4 \implies f = f_{\text{ref}} - 4\)).

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [assets, wave-interference, envelope]
- **Asset:** assets/superposition-beat.webp
- **Source:** lesson notes / beat envelope figure

**Front:**
Referring to the superposition beat envelope diagram (\(assets/superposition-beat.webp\)), what do the rapid inner oscillations represent versus the outer envelope curves?

**Hint:**
Look at the carrier frequency vs. the slow amplitude modulation curve.

**Solution:**
**Answer:**
1. **Inner rapid oscillations:** Represent the carrier wave oscillating at the average frequency \(f_{av} = \frac{f_1 + f_2}{2}\).
2. **Outer boundary curves:** Represent the slow amplitude envelope \(\pm 2A \cos(2\pi f_A t)\) governing the waxing and waning of volume.

---

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [mcq, basic-beats]
- **Source:** lesson quiz question btm-1 (adapted)

**Front:**
Two sound waves of frequencies \(300\text{ Hz}\) and \(306\text{ Hz}\) travel in the same direction and superpose. What are the beat frequency and beat period?

**Hint:**
Beat frequency is the absolute difference between the two frequencies.

**Solution:**
**Answer:**
1. Beat frequency \(f_b = |300 - 306| = 6\text{ Hz}\).
2. Beat period \(T = \frac{1}{f_b} = \frac{1}{6}\text{ s}\).
3. **Correct Answer:** \(6\text{ Hz}\) and \(\frac{1}{6}\text{ s}\).

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, amplitude-formula]
- **Source:** lesson quiz question btm-2 (adapted)

**Front:**
Two waves of amplitude \(A\) and frequencies \(20\text{ Hz}\) and \(24\text{ Hz}\) superpose. What are the modulation frequency \(f_A\) and average frequency \(f_{av}\)?

**Hint:**
\(f_A = \frac{|f_1 - f_2|}{2}\) and \(f_{av} = \frac{f_1 + f_2}{2}\).

**Solution:**
**Answer:**
1. Modulation frequency \(f_A = \frac{|20 - 24|}{2} = 2\text{ Hz}\).
2. Average frequency \(f_{av} = \frac{20 + 24}{2} = 22\text{ Hz}\).
3. **Correct Answer:** \(f_A = 2\text{ Hz}\), \(f_{av} = 22\text{ Hz}\).

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, intensity-ratio]
- **Source:** lesson quiz question btm-3 (adapted)

**Front:**
Two waves of amplitudes \(A_1 = 4\text{ mm}\) and \(A_2 = 2\text{ mm}\) interfere. What is the ratio of maximum intensity to minimum intensity (\(I_{\max} : I_{\min}\))?

**Hint:**
Intensity ratio is equal to \((\frac{A_1 + A_2}{A_1 - A_2})^2\).

**Solution:**
**Answer:**
1. Maximum amplitude \(A_{\max} = 4 + 2 = 6\text{ mm}\); Minimum amplitude \(A_{\min} = 4 - 2 = 2\text{ mm}\).
2. Intensity ratio \(\frac{I_{\max}}{I_{\min}} = \left(\frac{6}{2}\right)^2 = 3^2 = 9 : 1\).
3. **Correct Answer:** \(9 : 1\).

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [mcq, detector-threshold]
- **Source:** lesson quiz question btm-5 (adapted)

**Front:**
Two sources of amplitude \(A\) have a frequency difference \(\Delta f = 250\text{ Hz}\). A detector registers signals only when intensity \(I > 2A^2\). For how long is the detector idle in each beat cycle?

**Hint:**
Find the time interval where the intensity condition \(4A^2 \cos^2(\pi \Delta f t) \le 2A^2\) holds.

**Solution:**
**Answer:**
1. Threshold condition \(\cos^2(\pi \Delta f t) \le \frac{1}{2} \implies |\cos(\pi \Delta f t)| \le \frac{1}{\sqrt{2}}\).
2. In each half-cycle of the envelope, the idle window spans from \(\frac{\pi}{4}\) to \(\frac{3\pi}{4}\), width \(\frac{\pi}{2}\).
3. Total idle time per cycle \(\Delta t = \frac{1}{2 \Delta f} = \frac{1}{2 \times 250} = 2 \times 10^{-3}\text{ s}\).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [mcq, three-sources]
- **Source:** lesson quiz question btm-6 (adapted)

**Front:**
Three sound sources of equal amplitude \(A\) and frequencies \(300\text{ Hz}\), \(301\text{ Hz}\), and \(302\text{ Hz}\) are sounded together. What is the resulting beat frequency?

**Hint:**
Combine the outer two frequencies with the middle frequency to find the envelope periodicity.

**Solution:**
**Answer:**
1. Superposition yields a modulation envelope involving \(|300 - 302| / 2\) and \(301\text{ Hz}\).
2. The intensity pattern repeats once every \(1\text{ second}\) (driven by the \(1\text{ Hz}\) difference between adjacent pairs), giving \(2\) intensity peaks per second.
3. **Correct Answer:** \(2\text{ Hz}\).
