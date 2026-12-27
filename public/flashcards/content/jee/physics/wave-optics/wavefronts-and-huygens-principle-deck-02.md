---
deckId: "jee-physics-wave-optics-wavefronts-and-huygens-principle-deck-02"
lessonId: "jee-physics-wave-optics-wavefronts-and-huygens-principle"
title: "Refraction Derivations, Snell's Law, and Wavefront Applications Deck 2"
subject: "Physics"
chapter: "Wave Optics"
description: "Detailed derivations of Snell's law of refraction using wavefront envelopes and equal travel time, absolute refractive index, and optical instrument wavefronts."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wave-optics, refraction, refractive-index]
- **Source:** lesson-notes

**Front:** Define the relative refractive index $n_{21}$ of medium 2 with respect to medium 1 in terms of wave speeds $v_1$ and $v_2$.

**Hint:** Ratio of speeds in the two media.

**Solution:**
**Answer:**
$$
n_{21} = \frac{v_1}{v_2}
$$
where $v_1$ is the wave speed in medium 1 and $v_2$ is the wave speed in medium 2.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wave-optics, absolute-refractive-index]
- **Source:** lesson-notes

**Front:** What is the formula for the absolute refractive index $n$ of a medium in terms of the speed of light in vacuum $c$ and speed in the medium $v$?

**Hint:** Vacuum speed divided by medium speed.

**Solution:**
**Answer:**
$$
n = \frac{c}{v}
$$
where $c$ is the speed of light in vacuum and $v$ is the wave speed in the medium.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wave-optics, snells-law, refraction]
- **Source:** lesson-notes

**Front:** State Snell's law of refraction in terms of angles $i$ and $r'$ and wave speeds $v_1$ and $v_2$.

**Hint:** Ratio of sines equals ratio of wave speeds.

**Solution:**
**Answer:**
$$
\frac{\sin i}{\sin r'} = \frac{v_1}{v_2} = n_{21} = \frac{n_2}{n_1}
$$
where $i$ is the angle of incidence and $r'$ is the angle of refraction.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wave-optics, equal-travel-time, rays]
- **Source:** lesson-notes

**Front:** What is the fundamental equal travel-time principle for any ray passing between an incident wavefront and a refracted/reflected wavefront?

**Hint:** Time taken from wavefront to wavefront along any ray is identical.

**Solution:**
**Answer:**
$$
t_{PR} = \frac{PO}{v_1} + \frac{OR}{v_2} = \text{constant}
$$
The total optical travel time is independent of which ray path (point $O$ on the boundary) is chosen.

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [wave-optics, refraction, huygens-construction]
- **Source:** lesson-notes

**Front:** Outline the Huygens' construction derivation for Snell's law of refraction.

**Hint:** Equate the time $t$ for incident wavefront to travel $BC$ in medium 1 with the secondary wavelet radius $AE$ divided by $v_2$ in medium 2.

**Solution:**
**Answer:**
1. In medium 1, $BC = AC \sin i$, so $t = \frac{AC \sin i}{v_1}$.
2. In medium 2, wavelet from $A$ reaches radius $AE = v_2 t = AC \sin r'$, so $t = \frac{AC \sin r'}{v_2}$.
3. Equating times: $\frac{AC \sin i}{v_1} = \frac{AC \sin r'}{v_2} \implies \frac{\sin i}{\sin r'} = \frac{v_1}{v_2}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [wave-optics, equal-travel-time, refraction-derivation]
- **Source:** lesson-notes

**Front:** Show how Snell's law is derived using the equal travel-time principle along rays on boundary $AC$.

**Hint:** Write total travel time $t_{PR} = \frac{OA \sin i}{v_1} + \frac{(AC - OA)\sin r'}{v_2}$ and set the coefficient of $OA$ to zero.

**Solution:**
**Answer:**
1. Total time: $t_{PR} = \frac{AC \sin r'}{v_2} + OA\left(\frac{\sin i}{v_1} - \frac{\sin r'}{v_2}\right)$.
2. For time to be independent of $OA$, the coefficient must vanish.
3. Thus $\frac{\sin i}{v_1} - \frac{\sin r'}{v_2} = 0 \implies \frac{\sin i}{\sin r'} = \frac{v_1}{v_2}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [wave-optics, equal-travel-time, reflection-derivation]
- **Source:** lesson-notes

**Front:** Derive the law of reflection ($i = r$) using the equal travel-time principle along rays.

**Hint:** Write travel time $t_{PQ} = \frac{AB \sin r + OA(\sin i - \sin r)}{v_1}$ and set coefficient of $OA$ to zero.

**Solution:**
**Answer:**
1. Total time $t_{PQ} = \frac{AB \sin r + OA(\sin i - \sin r)}{v_1}$.
2. For time to be independent of striking point $OA$, coefficient of $OA$ must be zero.
3. Therefore $\sin i - \sin r = 0 \implies i = r$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wave-optics, numerical, refraction]
- **Source:** lesson-notes

**Front:** A plane wavefront in air is incident on water ($n = 1.33$) at angle $i = 30^\circ$. If boundary segment $AC = 0.10\text{ m}$, what is the time $t$ for the wavelet to travel distance $BC$ in air? ($c = 3 \times 10^8\text{ m/s}$)

**Hint:** $BC = AC \sin i$, then $t = BC / c$.

**Solution:**
**Answer:**
1. $BC = 0.10 \times \sin 30^\circ = 0.05\text{ m}$.
2. Time $t = \frac{0.05}{3 \times 10^8} \approx 1.67 \times 10^{-10}\text{ s}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wave-optics, numerical, wavelet-radius]
- **Source:** lesson-notes

**Front:** Using the time $t \approx 1.67 \times 10^{-10}\text{ s}$ and water speed $v_2 \approx 2.26 \times 10^8\text{ m/s}$, calculate the secondary wavelet radius $AE$ in water.

**Hint:** Radius $AE = v_2 t$.

**Solution:**
**Answer:**
1. $AE = v_2 t = 2.26 \times 10^8 \times 1.67 \times 10^{-10}\text{ m}$.
2. $AE \approx 0.0376\text{ m} = 3.76\text{ cm}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wave-optics, numerical, refraction-angle]
- **Source:** lesson-notes

**Front:** If boundary segment $AC = 10\text{ cm}$ and refracted wavelet radius $AE = 3.76\text{ cm}$, find the angle of refraction $r'$.

**Hint:** $\sin r' = AE / AC$.

**Solution:**
**Answer:**
1. $\sin r' = \frac{3.76}{10} = 0.376$.
2. $r' = \arcsin(0.376) \approx 22.1^\circ$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wave-optics, concave-mirror, wavefronts]
- **Source:** lesson-notes

**Front:** What type of wavefront is produced when a plane wavefront reflects off a concave mirror, and why?

**Hint:** Central part of the wavefront travels farther to reach the mirror and return than the outer edges.

**Solution:**
**Answer:**
1. The edges of the plane wavefront strike the concave mirror earlier and reflect first, racing ahead.
2. The central part is delayed because it travels a greater distance to and from the mirror apex.
3. This transforms the reflected wavefront into a converging spherical wavefront focusing to a point.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wave-optics, historical-verification, speed-of-light]
- **Source:** lesson-notes

**Front:** Whose experimental measurement of the speed of light in water in 1850 confirmed the wave theory prediction over corpuscular theory?

**Hint:** Famous French physicist who also measured light speed in air using rotating mirrors.

**Solution:**
**Answer:**
1. Jean Bernard Léon Foucault measured the speed of light in water in 1850.
2. Wave theory predicted $v_{\text{water}} < v_{\text{air}}$, whereas corpuscular theory predicted $v_{\text{water}} > v_{\text{air}}$. Foucault's experiment confirmed wave theory.

---

## Card 13
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [wave-optics, corpuscular-vs-wave, refraction-speed]
- **Source:** lesson-notes

**Front:** Contrast how Newton's Corpuscular Theory and Huygens' Wave Theory explain refraction in terms of light speed in denser media.

**Hint:** One theory says light speeds up in water, the other says it slows down.

**Solution:**
**Answer:**
1. **Corpuscular Theory:** Assumed a strong attractive force pulls corpuscles into denser media, predicting light travels *faster* in water than in air ($v_{\text{water}} > v_{\text{air}}$).
2. **Wave Theory:** Requires wave speed to be inversely proportional to refractive index, predicting light travels *slower* in water ($v_{\text{water}} < v_{\text{air}}$).

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [wave-optics, reflection-refraction, wavefronts]
- **Source:** lesson-notes

**Front:** Compare the medium condition for wavefront construction in reflection versus refraction.

**Hint:** Does the wave speed change across the boundary?

**Solution:**
**Answer:**
1. **Reflection:** The wave remains entirely in the same medium, so the wave speed $v_1$ is unchanged ($v_1 = v_2$), yielding $i = r$.
2. **Refraction:** The wave crosses into a different medium with a different wave speed ($v_1 \neq v_2$), yielding Snell's law ($\sin i / \sin r' = v_1 / v_2$).

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [wave-optics, angles, wavefront-vs-ray]
- **Source:** lesson-notes

**Front:** Trap Question: In Snell's formula derived via wavefront construction ($\frac{\sin i}{\sin r'} = \frac{v_1}{v_2}$), what do angles $i$ and $r'$ represent?

**Hint:** Are they measured with respect to the surface normal or the boundary surface?

**Solution:**
**Answer:**
1. In standard wavefront derivations, $i$ and $r'$ are the angles that the incident and refracted **wavefronts** make with the **boundary surface** ($AC$).
2. Alternatively, if measured between the rays and the surface normal, the same ratio $\sin i_{\text{ray}} / \sin r_{\text{ray}} = n_{21}$ holds because ray angle equals wavefront angle. Be careful not to mix up definitions.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [wave-optics, dual-theory, misconceptions]
- **Source:** lesson-notes

**Front:** Trap Question: Does the dual theory of light treat light as a simultaneous particle-wave hybrid in every single experiment? Explain.

**Hint:** Which nature dominates in interference versus the photoelectric effect?

**Solution:**
**Answer:**
1. **No.** Light does not act as a hybrid in every experiment.
2. Wave nature dominates in large-scale propagation phenomena like interference and diffraction, while particle nature dominates in micro-interactions with matter like the photoelectric effect.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [wave-optics, refraction-diagram, wavefronts]
- **Source:** lesson-notes

**Front:** In the Huygens' refraction diagram, why is the secondary wavelet radius in medium 2 equal to $v_2 t$ while the distance $BC$ in medium 1 is $v_1 t$?

**Hint:** Different wave speeds in the two media over the same time interval $t$.

**Solution:**
**Answer:**
1. Point $B$ travels distance $BC = v_1 t$ in medium 1 during time $t$.
2. Simultaneously, the secondary wavelet originating from point $A$ expands into medium 2 at speed $v_2$, reaching radius $AE = v_2 t$.

---

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [wave-optics, ether, huygens-theory]
- **Source:** lesson-notes

**Front:** What hypothetical medium did Christiaan Huygens postulate for light wave propagation, and what properties was it assumed to possess?

**Hint:** An all-pervading invisible substance with high elasticity and very low density.

**Solution:**
**Answer:**
1. Huygens postulated an all-pervading hypothetical medium called **ether**.
2. It was assumed to possess high elasticity (to allow high wave speed) and extremely low density.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wave-optics, numerical, relative-refractive-index]
- **Source:** lesson-notes

**Front:** The refractive index of glass is $1.5$ and water is $1.33$. What is the relative refractive index $n_{\text{glass/water}}$ of glass with respect to water?

**Hint:** $n_{\text{glass/water}} = n_{\text{glass}} / n_{\text{water}}$.

**Solution:**
**Answer:**
1. $n_{\text{glass/water}} = \frac{n_{\text{glass}}}{n_{\text{water}}} = \frac{1.5}{1.33} \approx 1.13$.
2. This represents the ratio of wave speeds $v_{\text{water}} / v_{\text{glass}}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [wave-optics, assessment, travel-time-principle]
- **Source:** lesson-notes

**Front:** In the equal travel-time derivation of refraction, why must the coefficient of $OA$ vanish for the travel time $t_{PR}$ to be independent of the ray striking point $O$?

**Hint:** Different rays strike the boundary at different locations $OA$; light cannot take different times for different parallel rays forming a single coherent wavefront.

**Solution:**
**Answer:**
1. Different rays across the incident wavefront strike the boundary at different positions $OA$.
2. For a well-defined refracted wavefront to form simultaneously, all rays between corresponding wavefronts must take the exact same travel time.
3. Since $OA$ varies arbitrarily from ray to ray, the term multiplying $OA$ must be identically zero, yielding Snell's law.
