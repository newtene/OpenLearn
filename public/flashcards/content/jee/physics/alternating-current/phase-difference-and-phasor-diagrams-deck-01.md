---
deckId: "jee-physics-alternating-current-phase-difference-and-phasor-diagrams-deck-01"
lessonId: "jee-physics-alternating-current-phase-difference-and-phasor-diagrams"
title: "Phase, Phase Difference, and Phasor Diagrams - Deck 1"
subject: "Physics"
chapter: "Alternating Current"
description: "Master foundational concepts of AC phase, initial phase, instantaneous phase, phasor diagrams, phase difference calculations, leading and lagging relationships, and heating equivalence."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** phase, ac-fundamentals, initial-phase
- **Source:** lesson notes

**Front:** What is the physical definition and time dependence of the **initial phase** ($\phi$) in a sinusoidal alternating current equation $I = I_0 \sin(\omega t \pm \phi)$?

**Hint:** Think about what happens at $t = 0$ and whether this parameter changes as time progresses.

**Solution:**
**Answer:** The initial phase $\phi$ is the phase angle at $t = 0$. It is constant and does not change with time, representing the starting state or offset of the wave when our stopwatch begins.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** phase, ac-fundamentals, instantaneous-phase
- **Source:** lesson notes

**Front:** What is the physical definition and time dependence of the **instantaneous phase** in an alternating voltage or current expression?

**Hint:** It is the entire argument inside the sine function, containing time $t$.

**Solution:**
**Answer:** The instantaneous phase is the complete angle $(\omega t \pm \phi)$ at any time $t$. It changes continuously and linearly with time, determining both the magnitude and sign (direction) of the alternating quantity at any instant.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** phase, units, dimensions
- **Source:** lesson notes

**Front:** What is the standard SI unit of both the initial phase ($\phi$) and the instantaneous phase ($\omega t \pm \phi$)?

**Hint:** Think about the standard unit for angles in trigonometric functions.

**Solution:**
**Answer:** The standard SI unit of phase is the radian ($\text{rad}$).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** phase-difference, formula, phase-angle
- **Source:** lesson notes

**Front:** Given two alternating quantities $V = V_0 \sin(\omega t + \phi_1)$ and $I = I_0 \sin(\omega t + \phi_2)$, write the formula for the **phase difference of current $I$ with respect to voltage $V$**.

**Hint:** Subtract the instantaneous phase of $V$ from the instantaneous phase of $I$.

**Solution:**
**Answer:** The phase difference is $\phi = \phi_2 - \phi_1$. The identical $\omega t$ terms cancel out, leaving the difference between their initial phases.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** frequency, angular-frequency, time-period
- **Source:** lesson notes

**Front:** Write the formula relating angular frequency $\omega$, frequency $f$, and time period $T$ of an alternating current wave.

**Hint:** One full cycle corresponds to $2\pi$ radians and time $T$.

**Solution:**
**Answer:** The relations are:
$$
\omega = \frac{2\pi}{T} = 2\pi f
$$
where $T = \frac{1}{f}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** rms-value, peak-value, heating
- **Source:** lesson notes

**Front:** Write the relation between the root-mean-square (RMS) value ($I_{rms}$) and the peak value ($I_0$) of a sinusoidal alternating current.

**Hint:** It involves dividing the peak amplitude by the square root of 2.

**Solution:**
**Answer:** The RMS value is given by:
$$
I_{rms} = \frac{I_0}{\sqrt{2}}
$$

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** time-period, zero-to-peak, frequency
- **Source:** lesson notes

**Front:** Derive the time taken for a sinusoidal alternating voltage $E = E_0 \sin(\omega t)$ to go from zero to its first maximum value in terms of its angular frequency $\omega$.

**Hint:** Find the time period $T$ first, then determine what fraction of a full cycle corresponds to the first peak.

**Solution:**
**Answer:** 
1. The time period is $T = \frac{2\pi}{\omega}$.
2. A sine wave starts at zero at $t = 0$ and reaches its first positive maximum at one-quarter of a full cycle ($t = \frac{T}{4}$).
3. Substituting $T$:
$$
t = \frac{1}{4} \left(\frac{2\pi}{\omega}\right) = \frac{\pi}{2\omega}
$$

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** heating-effect, average-power, rms, derivation
- **Source:** lesson notes

**Front:** Derive the expression for the average heat produced per second ($H_{av}$) by an alternating current $I = I_0 \sin(\omega t)$ through a resistance $R$, and show how it relates to $I_{rms}$.

**Hint:** Integrate instantaneous heat $H = I^2 R$ over one full cycle $T$ and divide by $T$.

**Solution:**
**Answer:**
1. Instantaneous heating rate is $H = I^2 R = I_0^2 \sin^2(\omega t) R$.
2. Average over cycle $T$: 
$$
H_{av} = \frac{\int_0^T I_0^2 \sin^2(\omega t) R\,dt}{T} = \frac{I_0^2 R}{T} \left(\frac{T}{2}\right) = \frac{1}{2}I_0^2 R
$$
3. Expressing in terms of $I_{rms} = \frac{I_0}{\sqrt{2}}$:
$$
H_{av} = \left(\frac{I_0}{\sqrt{2}}\right)^2 R = I_{rms}^2 R
$$

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** frequency, initial-phase, instantaneous-phase, calculation
- **Source:** lesson notes

**Front:** For the current equation $I = 4\sin\left(100\pi t + \frac{\pi}{3}\right)\text{ A}$, calculate (i) frequency $f$, (ii) initial phase $\phi$, and (iii) instantaneous current at $t = 0$.

**Hint:** Read $\omega$ and $\phi$ directly from the equation, use $f = \frac{\omega}{2\pi}$, and evaluate $\sin(\frac{\pi}{3})$ at $t = 0$.

**Solution:**
**Answer:**
1. Frequency: $f = \frac{100\pi}{2\pi} = 50\text{ Hz}$.
2. Initial phase: $\phi = \frac{\pi}{3}\text{ rad}$.
3. Current at $t = 0$: $I = 4\sin\left(\frac{\pi}{3}\right) = 4 \times \frac{\sqrt{3}}{2} = 2\sqrt{3}\text{ A}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** phase-difference, trigonometry, sine-cosine-conversion
- **Source:** lesson notes

**Front:** If $I = I_0 \sin(\omega t)$ and $E = E_0 \cos\left(\omega t + \frac{\pi}{3}\right)$, find the phase difference between $E$ and $I$.

**Hint:** Convert the cosine term to sine using $\cos\theta = \sin\left(\frac{\pi}{2} + \theta\right)$ before comparing initial phases.

**Solution:**
**Answer:**
1. Convert $E$ to sine: $E = E_0 \sin\left(\frac{\pi}{2} + \omega t + \frac{\pi}{3}\right) = E_0 \sin\left(\omega t + \frac{5\pi}{6}\right)$.
2. Initial phases are $\phi_E = \frac{5\pi}{6}$ and $\phi_I = 0$.
3. Phase difference $\phi = \phi_E - \phi_I = \frac{5\pi}{6}\text{ rad}$ ($E$ leads $I$).

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** leading-lagging, time-order, waveform
- **Source:** lesson notes

**Front:** If $V = V_0 \sin(\omega t)$ and $I = I_0 \sin(\omega t - \phi)$ with $\phi > 0$, does voltage lead current or lag current? Explain briefly.

**Hint:** Check which quantity reaches its maximum value first in time along the $\omega t$ axis.

**Solution:**
**Answer:** 
Voltage $V$ leads current $I$ (or $I$ lags $V$) by $\phi$. At $\omega t = 0$, $V = 0$ while $I$ is negative ($-\sin\phi$), meaning $V$ reaches its peak earlier at $\omega t = \frac{\pi}{2}$ than $I$ does at $\omega t = \frac{\pi}{2} + \phi$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** zero-to-peak, time-calculation, alternating-voltage
- **Source:** lesson notes

**Front:** An alternating voltage is given by $V = 220\sqrt{2}\sin(50\pi t)\text{ V}$. How much time does it take for the voltage to go from zero to its first maximum value?

**Hint:** Find $T$ from $\omega = 50\pi$, then use $t = \frac{T}{4}$.

**Solution:**
**Answer:**
1. Angular frequency $\omega = 50\pi\text{ rad/s}$.
2. Time period $T = \frac{2\pi}{50\pi} = \frac{1}{25}\text{ s}$.
3. Time from zero to peak: $t = \frac{T}{4} = \frac{1}{4 \times 25} = \frac{1}{100}\text{ s} = 0.01\text{ s}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** phase, initial-phase, instantaneous-phase, comparison
- **Source:** lesson notes

**Front:** Contrast **initial phase** ($\phi$) and **instantaneous phase** ($\omega t \pm \phi$) in terms of time dependence and physical role.

**Hint:** One is constant at $t = 0$; the other varies linearly with time $t$.

**Solution:**
**Answer:**
- **Initial phase ($\phi$):** Constant in time; determines the starting offset of the wave at $t = 0$.
- **Instantaneous phase ($\omega t \pm \phi$):** Varies continuously with time $t$; determines both the instantaneous magnitude and sign of the wave.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** leading, lagging, phasor, waveforms
- **Source:** lesson notes

**Front:** Compare $V$ leading $I$ versus $V$ lagging $I$ in terms of peak arrival order.

**Hint:** Which quantity crosses zero and peaks earlier in time?

**Solution:**
**Answer:**
- **$V$ leads $I$ ($I$ lags $V$):** Voltage reaches its peak and zero-crossings *before* current.
- **$V$ lags $I$ ($I$ leads $V$):** Voltage reaches its peak and zero-crossings *after* current.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** trap, trigonometry, sine-cosine, phase-difference
- **Source:** lesson notes

**Front:** **Common Trap:** Why is it incorrect to calculate the phase difference between $I = I_0 \sin(\omega t)$ and $E = E_0 \cos(\omega t + \frac{\pi}{3})$ simply by subtracting $\frac{\pi}{3} - 0$?

**Hint:** Phase subtraction requires both functions to be expressed in the exact same trigonometric form with positive coefficients.

**Solution:**
**Answer:** 
Subtracting phases directly requires both expressions to use the same trigonometric function ($\sin$ or $\cos$). Because one is $\sin$ and the other is $\cos$, you must first convert $\cos$ to $\sin$ using $\cos\theta = \sin(\frac{\pi}{2} + \theta)$ before finding the correct phase difference ($\frac{5\pi}{6}$, not $\frac{\pi}{3}$).

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** trap, heating, peak-value, rms
- **Source:** lesson notes

**Front:** **Common Trap:** A student states that the average heating power of an alternating current $I = I_0 \sin(\omega t)$ through resistance $R$ is $I_0^2 R$. Identify the error and state the correct formula.

**Hint:** Remember that heating depends on $I^2$, and the average of $\sin^2(\omega t)$ over a full cycle is not $1$.

**Solution:**
**Answer:**
The error is using peak current $I_0$ instead of RMS current. The average of $\sin^2(\omega t)$ over a full cycle is $\frac{1}{2}$, so the correct average heat produced per second is $H_{av} = \frac{1}{2}I_0^2 R = I_{rms}^2 R$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** phasor, phasor-diagram, rotating-vector, y-projection
- **Source:** lesson notes
- **Asset:** assets/phasor-rotating-vector-sine.webp

**Front:** In a phasor diagram (illustrated by `assets/phasor-rotating-vector-sine.webp`), what do the **length of the rotating vector** and its **projection on the $y$-axis** represent physically?

**Hint:** Think about peak amplitude versus instantaneous value at any time $t$.

**Solution:**
**Answer:**
1. **Length of phasor:** Represents the maximum (peak) amplitude ($V_0$ or $I_0$) of the alternating quantity.
2. **$y$-axis projection:** Represents the instantaneous value of the alternating quantity at time $t$ (e.g., $V_0 \sin(\omega t)$).

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** phase-shift, waveform, sine-waves, assets
- **Source:** lesson notes
- **Asset:** assets/phase-shift-sine-waves.webp

**Front:** Referring to `assets/phase-shift-sine-waves.webp`, how does the horizontal shift between two sinusoidal waveforms of the same frequency represent the phase angle $\theta$?

**Hint:** Relate horizontal displacement along the time/angle axis to phase difference.

**Solution:**
**Answer:**
The horizontal distance (shift) between corresponding points (like peaks or zero-crossings) of the two sine waves along the angle ($\omega t$) axis directly measures the phase difference $\theta$ between the two quantities.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz-anchor, phasor, instantaneous-value, calculation
- **Source:** lesson notes

**Front:** For an alternating current $I = 4\sin\left(100\pi t + \frac{\pi}{3}\right)\text{ A}$, what is the peak value of the current and its instantaneous value at $t = 0$?

**Hint:** Read amplitude directly, then evaluate the sine at $\frac{\pi}{3}$.

**Solution:**
**Answer:**
1. Peak value $I_0 = 4\text{ A}$.
2. At $t = 0$, $I = 4\sin\left(\frac{\pi}{3}\right) = 4 \times \frac{\sqrt{3}}{2} = 2\sqrt{3}\text{ A}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz-anchor, phase-relationship, leading-lagging
- **Source:** lesson notes

**Front:** If $V = V_0 \sin\left(\omega t + \frac{\pi}{6}\right)$ and $I = I_0 \sin\left(\omega t - \frac{\pi}{3}\right)$, calculate the phase difference of $I$ with respect to $V$ and state the lead/lag relationship.

**Hint:** Compute $\phi = \phi_2 - \phi_1$ where $\phi_1 = \frac{\pi}{6}$ and $\phi_2 = -\frac{\pi}{3}$.

**Solution:**
**Answer:**
1. Phase difference $\phi = \left(-\frac{\pi}{3}\right) - \left(\frac{\pi}{6}\right) = -\frac{\pi}{2}\text{ rad}$.
2. Since $\phi < 0$, current $I$ lags voltage $V$ by $\frac{\pi}{2}\text{ rad}$ (equivalently, $V$ leads $I$ by $\frac{\pi}{2}\text{ rad}$).
