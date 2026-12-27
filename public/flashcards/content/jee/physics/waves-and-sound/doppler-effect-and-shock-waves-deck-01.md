---
deckId: "jee-physics-waves-and-sound-doppler-effect-and-shock-waves-deck-01"
lessonId: "jee-physics-waves-and-sound-doppler-effect-and-shock-waves"
title: "Doppler Effect and Shock Waves Deck 1"
subject: "Physics"
chapter: "Waves and Sound"
description: "Comprehensive flashcard deck covering Doppler effect fundamentals, all eight relative motion cases, oblique components, wind effects, supersonic motion, and shock waves."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [doppler-effect, wave-motion, frequency-shift]
- **Source:** lesson-notes

**Front:**
What physical phenomenon causes the apparent pitch of a sound to change when a police siren or ambulance passes an observer at rest?

**Hint:**
Think about what happens to the spacing between wavefronts or the relative speed of arrival when source and observer move relative to each other.

**Solution:**
**Answer:** The Doppler effect.
1. The relative motion between source and observer causes the observed frequency to differ from the emitted frequency.
2. It arises from the wave nature of propagation and occurs in both sound and electromagnetic (light) waves.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [doppler-formula, apparent-frequency, general-relation]
- **Source:** lesson-notes

**Front:**
Write the general master Doppler formula for the apparent frequency $f'$ heard by an observer when both source and observer are in motion relative to the medium. Define all symbols.

**Hint:**
Remember that observer motion controls the numerator and source motion controls the denominator, with signs determined by approach vs. separation.

**Solution:**
**Answer:** \(f' = f \left(\frac{v \pm v_0}{v \mp v_s}\right)\)
1. \(f\): True emitted frequency.
2. \(v\): Speed of sound in the medium.
3. \(v_0\): Speed of the observer.
4. \(v_s\): Speed of the source. Upper signs are used when moving toward each other, lower signs when moving away.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [wavelength-compression, moving-source, apparent-wavelength]
- **Source:** lesson-notes

**Front:**
Derive the expression for the apparent wavelength \(\lambda'\) when a sound source moves toward a stationary observer with speed \(v_s\), given emitted frequency \(f\) and sound speed \(v\).

**Hint:**
In \(1\text{ s}\), the source emits \(f\) waves while advancing a distance \(v_s\) toward the observer. How are those waves distributed?

**Solution:**
**Answer:** \(\lambda' = \frac{v - v_s}{f}\)
1. In \(1\text{ s}\), the source emits \(f\) waves and moves a distance \(v_s\) forward.
2. The leading wavefront travels a distance \(v\).
3. Therefore, all \(f$ waves are compressed into a spatial distance of \((v - v_s)\), giving apparent wavelength \(\lambda' = \frac{v - v_s}{f}\).

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [moving-source, pitch-change, stationary-observer]
- **Source:** lesson-notes

**Front:**
When a source moves **toward** a stationary observer with speed \(v_s\), does the apparent frequency increase or decrease, and why?

**Hint:**
Look at the denominator of the moving-source Doppler formula \((v - v_s)\).

**Solution:**
**Answer:** Increases (\(f' > f\), higher pitch).
1. The apparent frequency is \(f' = f\left(\frac{v}{v - v_s}\right)\).
2. Because the source chases its wavefronts, the apparent wavelength decreases (\(\lambda' < \lambda\)).
3. A smaller wavelength at constant sound speed \(v\) yields a higher frequency.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [observer-motion, source-motion, wavelength-vs-speed]
- **Source:** lesson-notes

**Front:**
What is the fundamental physical difference between a **moving source** and a **moving observer** in generating a Doppler shift?

**Hint:**
Consider whether the medium's wavefront spacing changes in space or only the receiver's interception rate.

**Solution:**
**Answer:** Wavelength modification vs. relative interception speed.
1. A **moving source** actually alters the spatial wavelength \(\lambda'\) of the sound waves propagating through the medium.
2. A **moving observer** leaves the wavelength in the medium unchanged but alters the relative speed at which the observer intercepts those wavefronts.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [both-moving, approach-case, frequency-ratio]
- **Source:** lesson-notes

**Front:**
Write the Doppler frequency formula for a source and an observer moving **toward each other**, with source speed \(v_s\) and observer speed \(v_0\).

**Hint:**
Combine observer speed in the numerator (adding speed) and source speed in the denominator (subtracting speed).

**Solution:**
**Answer:** \(f' = f \left(\frac{v + v_0}{v - v_s}\right)\)
1. Observer moving toward the source increases the relative speed of interception: numerator \((v + v_0)\).
2. Source moving toward the observer compresses the wavelength: denominator \((v - v_s)\). Both factors increase apparent frequency.

---

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, distance-vs-frequency, intensity]
- **Source:** lesson-notes

**Front:**
A train approaches a stationary listener at constant speed \(v_s\). True or False: The apparent frequency heard by the listener increases continuously as the train gets closer and closer. Explain.

**Hint:**
Does the Doppler formula contain distance \(r\)? What quantity *does* depend on distance?

**Solution:**
**Answer:** False.
1. The Doppler shift \(f' = f\left(\frac{v}{v - v_s}\right)\) depends only on the relative velocities, not on distance \(r\).
2. The pitch remains constant while the train approaches at constant speed. Only the sound **intensity** (\(I \propto 1/r^2\)) increases as distance decreases.

---

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [mach-cone, supersonic, wavefront-overlap, asset]
- **Asset:** assets/mach-cone-comparison.webp
- **Source:** lesson-notes

**Front:**
According to the diagram illustrating supersonic motion (\(v_s > v\)), what geometric surface is formed by the overlapping spherical wavefronts emitted by the moving source?

**Hint:**
Think about three-dimensional geometry when a sphere's center advances faster than its radius expands.

**Solution:**
**Answer:** A conical wavefront (Mach cone).
1. When \(v_s > v\), spherical wavefronts emitted at successive instants cannot outrun the source.
2. They intersect along a common tangent surface forming a high-pressure cone (Mach cone) with the source at its apex.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [mach-number, shock-waves, supersonic-speed]
- **Source:** lesson-notes

**Front:**
Define the **Mach number** and write the formula relating the semi-cone angle \(\theta\) of a shock wave to the Mach number.

**Hint:**
Mach number is the ratio of source speed to sound speed. Use a right-angled triangle involving \(vt\) and \(v_s t\).

**Solution:**
**Answer:** \(\text{Mach No.} = \frac{v_s}{v}\) and \(\theta = \sin^{-1}\left(\frac{v}{v_s}\right) = \sin^{-1}\left(\frac{1}{\text{Mach No.}}\right)\).
1. \(v_s\) is the source speed and \(v\) is the sound speed.
2. The ratio gives \(\sin\theta = \frac{v}{v_s}\).

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [sonic-boom, supersonic, continuous-generation]
- **Source:** lesson-notes

**Front:**
True or False: A sonic boom is heard only at the exact instant an aircraft "breaks the sound barrier" (\(v_s = v\)). Justify your answer.

**Hint:**
Consider whether shock waves form momentarily or persist throughout supersonic flight.

**Solution:**
**Answer:** False.
1. Shock waves are generated **continuously** for as long as the aircraft travels at supersonic speeds (\(v_s > v\)).
2. The sonic boom is heard whenever the trailing Mach cone sweeps across an observer on the ground.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [oblique-motion, line-of-sight, angle-theta]
- **Source:** lesson-notes

**Front:**
How does the Doppler formula modify when a source velocity vector \(\vec{v}_s\) makes an angle \(\theta\) with the line of sight joining the source to a stationary observer?

**Hint:**
Only one component of the source velocity affects wavefront spacing along the line joining \(S\) and \(O\).

**Solution:**
**Answer:** Replace \(v_s\) with its line-of-sight component \(v_s\cos\theta\), giving \(f' = f\left(\frac{v}{v - v_s\cos\theta}\right)\).
1. Motion perpendicular to the line of sight (\(\theta = 90^\circ\)) produces zero Doppler shift (\(\cos 90^\circ = 0\)).
2. Only the radial component \(v_s\cos\theta\) compresses or stretches the wavefronts.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [circular-motion, zero-doppler, perpendicular-velocity]
- **Source:** lesson-notes

**Front:**
A source of sound moves in a circle of radius \(R\) with uniform angular speed \(\omega\), while a listener stands at the exact center of the circle. What is the apparent frequency heard by the listener?

**Hint:**
Examine the angle between the tangential velocity vector of the source and the radial line of sight.

**Solution:**
**Answer:** Exactly equal to the emitted frequency \(f\) (zero Doppler shift).
1. The source velocity is always tangential to the circular orbit, whereas the line of sight is radial.
2. The angle between them is always \(\theta = 90^\circ\), so \(v_s\cos 90^\circ = 0\), resulting in \(f' = f\).

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wind-effect, medium-motion, sound-speed]
- **Source:** lesson-notes

**Front:**
How does a wind blowing at speed \(w$ from a stationary source toward a stationary observer affect the observed frequency?

**Hint:**
What happens when wind shifts the wave propagation speed in both numerator and denominator equally?

**Solution:**
**Answer:** No Doppler shift occurs (\(f' = f\)).
1. Wind increases the propagation speed of sound relative to the ground to \(v + w\) for both the wavefront propagation and the transmission path.
2. Substituting \(v \pm w\) into both numerator and denominator yields \(f' = f\).

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wind-adjustment, propagation-speed, source-observer]
- **Source:** lesson-notes

**Front:**
If wind blows at speed \(w\) from a source moving toward a stationary observer, how should \(v\) be modified in the Doppler formula?

**Hint:**
Wind moving in the direction from source to detector aids sound propagation.

**Solution:**
**Answer:** Replace \(v\) with \(v + w\) throughout the formula.
1. If wind blows from source to observer, sound is carried faster, so effective sound speed becomes \(v + w\).
2. The formula becomes \(f' = f\left(\frac{v + w}{(v + w) - v_s}\right)\).

---

## Card 15
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [all-cases-summary, numerator-denominator-rules, rapid-recall]
- **Source:** lesson-notes

**Front:**
In the unified Doppler formula \(f' = f\left(\frac{v \pm v_0}{v \mp v_s}\right)\), state the physical rule governing whether the upper or lower sign is chosen in the numerator versus the denominator.

**Hint:**
Think about whether observer motion toward the source increases or decreases received frequency.

**Solution:**
**Answer:**
1. **Numerator (\(v \pm v_0\)):** Observer moving *toward* source uses \(+\) (increases \(f'\)); moving *away* uses \(-\).
2. **Denominator (\(v \mp v_s\)):** Source moving *toward* observer uses \(-\) (decreases denominator, increasing \(f'\)); moving *away* uses \(+\).

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [astronomy, light-waves, redshift-blueshift]
- **Source:** lesson-notes

**Front:**
Does the Doppler effect apply exclusively to mechanical waves like sound, or does it also apply to electromagnetic waves (light)? Give an astrophysical example.

**Hint:**
Consider how astronomers determine whether distant galaxies are moving closer or farther away.

**Solution:**
**Answer:** It applies to light waves as well.
1. Light from stars moving toward Earth undergoes a frequency increase (blueshift), while light from receding galaxies undergoes a frequency decrease (redshift).
2. This principle is fundamental to measuring cosmic expansion.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, frequency-ratio, observer-motion]
- **Source:** lesson-notes

**Front:**
A stationary source emits \(500\text{ Hz}$ sound in air (\(v = 340\text{ m/s}\)). An observer moves toward the source at \(34\text{ m/s}\). What apparent frequency is heard?

**Hint:**
Use Case (iii): \(f' = f\left(\frac{v + v_0}{v}\right)\).

**Solution:**
**Answer:** \(550\text{ Hz}\).
1. Substitute \(f = 500\), \(v = 340\), and \(v_0 = 34\).
2. \(f' = 500 \times \left(\frac{340 + 34}{340}\right) = 500 \times \frac{374}{340} = 500 \times 1.1 = 550\text{ Hz}\).

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, shock-wave, angle-calculation]
- **Source:** lesson-notes

**Front:**
A supersonic jet flies at Mach \(2.0$. What is the half-angle \(\theta$ of the conical shock-wave wavefront trailing behind it?

**Hint:**
Use \(\sin\theta = \frac{1}{\text{Mach No.}}\).

**Solution:**
**Answer:** \(30^\circ\).
1. The Mach number is \(2.0\).
2. \(\sin\theta = \frac{1}{2.0} = 0.5\).
3. \(\theta = \sin^{-1}(0.5) = 30^\circ\).

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, sign-convention, relative-motion]
- **Source:** lesson-notes

**Front:**
A student writes the Doppler formula for a source moving away from a stationary observer as \(f' = f\left(\frac{v}{v - v_s}\right)\). Identify and correct the error.

**Hint:**
When a source moves away, does it stretch or compress the wavelength? What sign belongs in the denominator?

**Solution:**
**Answer:** The minus sign in the denominator is incorrect; it should be \(+\).
1. When a source moves away, it stretches the wavelength to \(\lambda' = \frac{v + v_s}{f}\).
2. The correct formula is \(f' = f\left(\frac{v}{v + v_s}\right)\), which correctly yields a lower apparent frequency (\(f' < f\)).

---

## Card 20
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [supersonic, mach-number, shock-waves]
- **Source:** lesson-notes

**Front:**
What physical condition defines a **supersonic** speed for a moving source of sound?

**Hint:**
Compare the speed of the source \(v_s\) with the speed of sound \(v$ in the medium.

**Solution:**
**Answer:** \(v_s > v\) (Mach number greater than \(1\)).
1. A source is supersonic when its speed exceeds the speed of sound in the medium.
2. Under this condition, the source outruns its own spherical wavefronts, generating a conical shock wave.
