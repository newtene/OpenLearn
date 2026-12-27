---
deckId: "jee-physics-waves-and-sound-superposition-principle-and-wave-interference-deck-01"
lessonId: "jee-physics-waves-and-sound-superposition-principle-and-wave-interference"
title: "Superposition Principle and Wave Interference"
subject: "Physics"
chapter: "Waves and Sound"
description: "Covers the principle of superposition, resultant amplitude and intensity derivations, constructive and destructive interference conditions, and pulse overlap problems."
cardCount: 20
---

# Superposition Principle and Wave Interference

Covers the principle of superposition, resultant amplitude and intensity derivations, constructive and destructive interference conditions, and pulse overlap problems.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** superposition, linear-waves, displacement
- **Source:** The Principle of Superposition

**Front:**
What does the principle of superposition state when two or more waves of moderate amplitude overlap in a medium?

**Hint:**
Think about how the medium responds to multiple simultaneous disturbances and whether the waves alter each other.

**Solution:**
**Answer:** The resultant displacement of any particle at any instant equals the vector sum of the individual displacements produced by each wave separately.

- Holds for both transverse and longitudinal waves of moderate (non-large) amplitude.
- After passing through the overlap region, each wave continues with its original shape, speed, and direction.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** interference, coherent-waves, definition
- **Source:** Interference of Two Sinusoidal Waves

**Front:**
What conditions are required for two continuous sinusoidal waves to produce a steady interference pattern?

**Hint:**
Compare the frequency, direction of travel, speed, and phase relationship between the two waves.

**Solution:**
**Answer:** Both waves must have the same frequency, travel in the same direction with the same velocity, and maintain a constant phase difference $\phi$.

- Produces a steady spatial pattern of alternating reinforcement (maxima) and cancellation (minima).
- Common trap: forgetting that a constant phase difference is needed for a steady pattern.

## Card 3

- **Type:** definition
- **Difficulty:** easy
- **Tags:** interference-term, intensity, definition
- **Source:** Resultant Intensity

**Front:**
In $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$, what is the term $2\sqrt{I_1 I_2}\cos\phi$ called and what role does it play?

**Hint:**
Consider how this term lets the combined intensity differ from the simple arithmetic sum $I_1 + I_2$.

**Solution:**
**Answer:** It is called the **interference term**, and it determines whether the resultant intensity is greater than, equal to, or less than $I_1 + I_2$.

- When $\cos\phi > 0$, it boosts intensity above $I_1 + I_2$.
- When $\cos\phi < 0$, it reduces intensity below $I_1 + I_2$.
- When $\cos\phi = 0$, the intensities simply add ($I = I_1 + I_2$).

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** superposition, displacement, formula
- **Source:** The Principle of Superposition

**Front:**
Write the mathematical equation for the resultant displacement $y(x, t)$ of $n$ overlapping waves $y_1, y_2, \dots, y_n$.

**Hint:**
Express the vector sum of all individual wave functions using summation notation.

**Solution:**
**Answer:** $y(x, t) = \sum_{j=1}^{n} y_j(x, t) = y_1(x, t) + y_2(x, t) + \dots + y_n(x, t)$

- Units: meters ($\text{m}$).
- Valid for waves of moderate amplitude in a linear medium.

## Card 5

- **Type:** formula
- **Difficulty:** easy
- **Tags:** resultant-amplitude, phase-difference, formula
- **Source:** Step-by-Step Derivation of Resultant Amplitude

**Front:**
State the formula for the resultant amplitude $A$ of two sinusoidal waves of amplitudes $A_1$ and $A_2$ with phase difference $\phi$.

**Hint:**
It has the exact same form as the magnitude of the sum of two vectors inclined at angle $\phi$.

**Solution:**
**Answer:** $A = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos\phi}$

- Units: same as amplitude ($\text{m}$ or $\text{cm}$).
- $\phi$ is the constant phase difference between the two waves in radians.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** phase-angle, resultant-wave, formula
- **Source:** Step-by-Step Derivation of Resultant Amplitude

**Front:**
Write the formula for the phase angle $\theta$ of the resultant wave relative to the first wave when $y_1 = A_1\sin(kx - \omega t)$ and $y_2 = A_2\sin(kx - \omega t + \phi)$.

**Hint:**
Take the ratio of the sine component $A\sin\theta$ to the cosine component $A\cos\theta$.

**Solution:**
**Answer:** $\tan\theta = \frac{A_2\sin\phi}{A_1 + A_2\cos\phi}$

- Units: $\theta$ in radians ($\text{rad}$).
- Resultant wave takes the form $y = A\sin(kx - \omega t + \theta)$.

## Card 7

- **Type:** formula
- **Difficulty:** easy
- **Tags:** resultant-intensity, interference, formula
- **Source:** Resultant Intensity

**Front:**
Write the resultant intensity $I$ of two interfering waves of intensities $I_1$ and $I_2$ with phase difference $\phi$ in the same medium.

**Hint:**
Use the proportionality $I \propto A^2$ to convert the squared resultant amplitude equation into intensities.

**Solution:**
**Answer:** $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$

- Units: $\text{W/m}^2$.
- Requires the same medium density $\rho$, angular frequency $\omega$, and wave speed $v$ for both waves.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** intensity-ratio, maxima-minima, formula
- **Source:** Equal Spacing, Alternating Pattern, and Intensity Ratio

**Front:**
Express the dimensionless ratio $\frac{I_{\max}}{I_{\min}}$ in terms of both individual intensities ($I_1, I_2$) and individual amplitudes ($A_1, A_2$).

**Hint:**
Divide the constructive intensity/amplitude squared by the destructive intensity/amplitude squared.

**Solution:**
**Answer:** $\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_1} + \sqrt{I_2}}{\sqrt{I_1} - \sqrt{I_2}}\right)^2 = \left(\frac{A_1 + A_2}{|A_1 - A_2|}\right)^2$

- Uses $\frac{I_1}{I_2} = \frac{A_1^2}{A_2^2}$.
- If $I_1 = I_2 = I_0$, then $I_{\max} = 4I_0$ and $I_{\min} = 0$.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** resultant-amplitude, trigonometry, derivation
- **Source:** Step-by-Step Derivation of Resultant Amplitude

**Front:**
Outline how $y_1 = A_1\sin(kx - \omega t)$ and $y_2 = A_2\sin(kx - \omega t + \phi)$ combine to give $A = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos\phi}$.

**Hint:**
Expand $\sin(\alpha + \phi)$, group $\sin\alpha$ and $\cos\alpha$ terms, then set coefficients equal to $A\cos\theta$ and $A\sin\theta$.

**Solution:**
**Answer:** Define $A_1 + A_2\cos\phi = A\cos\theta$ and $A_2\sin\phi = A\sin\theta$, then square and add both equations.

- Using $\alpha = kx - \omega t$: $y = (A_1 + A_2\cos\phi)\sin\alpha + (A_2\sin\phi)\cos\alpha = A\sin(\alpha + \theta)$.
- Squaring and adding eliminates $\theta$: $A^2(\cos^2\theta + \sin^2\theta) = A_1^2 + A_2^2\cos^2\phi + 2A_1 A_2\cos\phi + A_2^2\sin^2\phi$.
- Applying $\cos^2\phi + \sin^2\phi = 1$ gives $A = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos\phi}$.

## Card 10

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** intensity, amplitude-squared, derivation
- **Source:** Resultant Intensity

**Front:**
Derive the resultant intensity equation $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$ starting from $A^2 = A_1^2 + A_2^2 + 2A_1 A_2\cos\phi$.

**Hint:**
Recall the proportionality constant connecting wave intensity $I$ and amplitude squared $A^2$ in a given medium.

**Solution:**
**Answer:** Multiply both sides by $k = \frac{1}{2}\rho\omega^2 v$ since $I = \frac{1}{2}\rho A^2\omega^2 v \propto A^2$.

- When $\rho$, $\omega$, and $v$ match for both waves, $I_1 = kA_1^2$, $I_2 = kA_2^2$, and $I = kA^2$.
- Substituting $A_1 = \sqrt{I_1/k}$ and $A_2 = \sqrt{I_2/k}$ gives $kA_1 A_2 = \sqrt{I_1 I_2}$.
- Hence $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$.

## Card 11

- **Type:** application
- **Difficulty:** easy
- **Tags:** amplitude, numerical, phase-difference
- **Source:** Example 2: Resultant Amplitude and Intensity from Phase Difference

**Front:**
Two coherent waves have amplitudes $A_1 = 3\text{ mm}$ and $A_2 = 4\text{ mm}$ with phase difference $\phi = \frac{\pi}{3}$. Calculate the resultant amplitude $A$.

**Hint:**
Plug $A_1$, $A_2$, and $\cos(\pi/3)$ into the resultant amplitude formula.

**Solution:**
**Answer:** $A = \sqrt{37}\text{ mm} \approx 6.08\text{ mm}$

- Given: $A_1 = 3\text{ mm}$, $A_2 = 4\text{ mm}$, $\phi = \frac{\pi}{3}$, $\cos\frac{\pi}{3} = \frac{1}{2}$.
- Formula: $A = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos\phi}$.
- Substitution: $A = \sqrt{3^2 + 4^2 + 2(3)(4)(1/2)} = \sqrt{9 + 16 + 12} = \sqrt{37}\text{ mm}$.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** intensity, numerical, ratio
- **Source:** Example 3: Calculating I_max / I_min from Wave Intensities

**Front:**
Two interfering waves have intensities in the ratio $I_1 : I_2 = 9 : 1$. Find the ratio $\frac{I_{\max}}{I_{\min}}$.

**Hint:**
Write $I_1 = 9I_0$ and $I_2 = I_0$, take their square roots, and form the sum-to-difference squared ratio.

**Solution:**
**Answer:** $4 : 1$

- Given: $I_1 = 9I_0$, $I_2 = I_0$, so $\sqrt{I_1} = 3\sqrt{I_0}$ and $\sqrt{I_2} = \sqrt{I_0}$.
- $I_{\max} = (3\sqrt{I_0} + \sqrt{I_0})^2 = 16I_0$ and $I_{\min} = (3\sqrt{I_0} - \sqrt{I_0})^2 = 4I_0$.
- Ratio: $\frac{I_{\max}}{I_{\min}} = \frac{16I_0}{4I_0} = \frac{4}{1}$.

## Card 13

- **Type:** application
- **Difficulty:** medium
- **Tags:** intensity, numerical, equal-waves
- **Source:** Quick Check (Try It Yourself)

**Front:**
Two waves of equal intensity $I_0$ interfere at a point where their phase difference is $\phi = \frac{2\pi}{3}$. Find the resultant intensity in terms of $I_0$.

**Hint:**
Substitute $I_1 = I_2 = I_0$ and evaluate $\cos(2\pi/3)$ carefully (second quadrant).

**Solution:**
**Answer:** $I = I_0$

- Given: $I_1 = I_2 = I_0$, $\phi = \frac{2\pi}{3}$, $\cos\left(\frac{2\pi}{3}\right) = -\frac{1}{2}$.
- Formula: $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$.
- Substitution: $I = I_0 + I_0 + 2I_0\left(-\frac{1}{2}\right) = 2I_0 - I_0 = I_0$.

## Card 14

- **Type:** application
- **Difficulty:** hard
- **Tags:** intensity-ratio, amplitude-ratio, quick-check
- **Source:** Quick Check (Try It Yourself)

**Front:**
In an interference pattern, $\frac{I_{\max}}{I_{\min}} = \frac{25}{9}$. Find the amplitude ratio $A_1 : A_2$ assuming $A_1 > A_2$.

**Hint:**
Take the square root of the intensity ratio first, then apply componendo-dividendo (or solve directly).

**Solution:**
**Answer:** $4 : 1$

- Given: $\left(\frac{A_1 + A_2}{A_1 - A_2}\right)^2 = \frac{25}{9} \implies \frac{A_1 + A_2}{A_1 - A_2} = \frac{5}{3}$ (since $A_1 > A_2$).
- Cross-multiplying: $3A_1 + 3A_2 = 5A_1 - 5A_2 \implies 2A_1 = 8A_2$.
- Ratio: $\frac{A_1}{A_2} = \frac{4}{1}$.

## Card 15

- **Type:** comparison
- **Difficulty:** easy
- **Tags:** constructive, destructive, comparison
- **Source:** Equal Spacing, Alternating Pattern, and Intensity Ratio

**Front:**
Compare constructive and destructive interference in terms of $\cos\phi$, phase difference $\phi$, and path difference $\Delta x$.

**Hint:**
Check the extreme values of $\cos\phi$ and remember that a phase difference of $2\pi$ equals a path difference of $\lambda$.

**Solution:**
**Answer:** Constructive uses $\cos\phi = +1$ ($\phi = 2n\pi$, $\Delta x = n\lambda$); destructive uses $\cos\phi = -1$ ($\phi = (2n+1)\pi$, $\Delta x = (n + \frac{1}{2})\lambda$).

- Constructive (maxima): $\phi = 0, 2\pi, 4\pi, \dots$; $\Delta x = 0, \lambda, 2\lambda, \dots$.
- Destructive (minima): $\phi = \pi, 3\pi, 5\pi, \dots$; $\Delta x = \frac{\lambda}{2}, \frac{3\lambda}{2}, \frac{5\lambda}{2}, \dots$.
- Maxima and minima alternate evenly, each consecutive pair separated by $\Delta x = \lambda$.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** vector-sum, intensity-addition, comparison
- **Source:** Graphical (Vector) Interpretation

**Front:**
Compare how resultant amplitude behaves for constructive versus destructive interference when two waves have equal intensities $I_1 = I_2 = I_0$.

**Hint:**
Evaluate both $I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2$ and $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$ for $I_1 = I_2 = I_0$.

**Solution:**
**Answer:** At a maximum, $A_{\max} = 2A_0$ and $I_{\max} = 4I_0$; at a minimum, $A_{\min} = 0$ and $I_{\min} = 0$.

- Constructive doubles the amplitude, which quadruples the intensity (not doubles it).
- Destructive gives complete cancellation because both amplitudes are equal.

## Card 17

- **Type:** trap
- **Difficulty:** easy
- **Tags:** trap, intensity, amplitude
- **Source:** Common Mistakes and JEE Traps

**Front:**
Why is writing $I_{\max} = I_1 + I_2$ for constructive interference wrong?

**Hint:**
Remember which physical quantity actually obeys superposition before squaring.

**Solution:**
**Answer:** Waves superpose in **amplitude**, not directly in intensity; you must add amplitudes first and then square.

- Correct formula: $I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2 = I_1 + I_2 + 2\sqrt{I_1 I_2}$.
- For equal waves ($I_0$), $I_{\max} = 4I_0$, not $2I_0$.

## Card 18

- **Type:** trap
- **Difficulty:** easy
- **Tags:** trap, amplitude, absolute-value
- **Source:** Common Mistakes and JEE Traps

**Front:**
What common mistake occurs when writing $A_{\min} = A_1 - A_2$ for destructive interference?

**Hint:**
Think about what happens to the sign if $A_2 > A_1$.

**Solution:**
**Answer:** Dropping the absolute value signs can produce a negative amplitude when $A_2 > A_1$.

- Amplitude is always non-negative.
- Always write $A_{\min} = |A_1 - A_2|$ and $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$.

## Card 19

- **Type:** diagram
- **Difficulty:** easy
- **Tags:** diagram, constructive, destructive
- **Source:** Interference of Two Sinusoidal Waves
- **Asset:** assets/interference-of-two-waves.webp

**Front:**
In the interference diagram comparing constructive (left) and destructive (right) superposition, how do crests and troughs align in each case?

**Hint:**
Compare the phase shift between the two waves on the left versus the right side of the figure.

**Solution:**
**Answer:** On the left (constructive), waves are in phase so crests align with crests and add up; on the right (destructive), waves are $180^\circ$ ($\pi$) out of phase so crests meet troughs and cancel.

- In-phase alignment reinforces displacement.
- Out-of-phase alignment produces cancellation.

## Card 20

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz, pulse-superposition, graphical
- **Source:** Example 1: Graphical Superposition of Approaching Pulses

**Front:**
A rectangular pulse (height $2\text{ cm}$, spanning $x = -2\text{ cm}$ to $0\text{ cm}$ at $t = 0$) moves right at $0.5\text{ cm/s}$, while a triangular pulse (peak $2\text{ cm}$ at $x = 2\text{ cm}$, spanning $x = 1\text{ cm}$ to $3\text{ cm}$) moves left at $0.5\text{ cm/s}$. What is the resultant displacement at $x = 1\text{ cm}$ just before the rectangular pulse ends at $t = 2\text{ s}$?

**Hint:**
Shift each pulse by $v t = 1\text{ cm}$ in its direction of travel, then add both heights inside the overlap at $x = 1\text{ cm}$.

**Solution:**
**Answer:** $4\text{ cm}$

- Distance moved in $t = 2\text{ s}$: $0.5\text{ cm/s} \times 2\text{ s} = 1\text{ cm}$.
- New intervals at $t = 2\text{ s}$: rectangular spans $x = -1\text{ cm}$ to $1\text{ cm}$ (height $2\text{ cm}$); triangular spans $x = 0\text{ cm}$ to $2\text{ cm}$ with its peak ($2\text{ cm}$) at $x = 1\text{ cm}$.
- Superposition inside overlap at $x = 1\text{ cm}$: $y = y_1 + y_2 = 2 + 2 = 4\text{ cm}$.
