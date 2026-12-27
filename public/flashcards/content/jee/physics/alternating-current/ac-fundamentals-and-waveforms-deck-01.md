---
deckId: "jee-physics-alternating-current-ac-fundamentals-and-waveforms-deck-01"
lessonId: "jee-physics-alternating-current-ac-fundamentals-and-waveforms"
title: "AC Fundamentals and Waveforms"
subject: "Physics"
chapter: "Alternating Current"
description: "Master definitions, sinusoidal equations, peak and RMS-related parameters, waveforms, and standard mains supplies for alternating current."
cardCount: 20
---

# AC Fundamentals and Waveforms

Master definitions, sinusoidal equations, peak and peak-to-peak parameters, waveform classification, and international mains supplies.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** ac-definition, basic-concepts
- **Source:** What Makes a Current or Voltage "Alternating"?

**Front:**
What are the two strict conditions that must be satisfied for a current or voltage to be classified as pure alternating current (AC)?

**Hint:**
Think about the amplitude magnitude over time and how the polarity/direction behaves across cycles.

**Solution:**
**Answer:** 1. Constant amplitude (maximum peak value remains the same over time) and 2. Alternating positive and negative half cycles (periodic reversal of direction).

- Both conditions are mandatory for pure AC.
- If a signal never reverses direction or its amplitude changes erratically, it is not pure AC.
- Common trap: Assuming any time-varying waveform is AC.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** terminology, instantaneous-value
- **Source:** Key Definitions and Relationships

**Front:**
What physical significance does the sign ($+$ or $-$) of the instantaneous current $I$ carry in an alternating current circuit?

**Hint:**
Consider what positive and negative values represent relative to the chosen reference direction in the circuit.

**Solution:**
**Answer:** The sign indicates the direction of current flow at that specific instant of time.

- A positive sign denotes flow in one chosen reference direction.
- A negative sign denotes flow in the exact opposite direction.
- Magnitude tells you how strong the current is at that moment.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** waveforms, classification
- **Source:** Classification of Waveforms

**Front:**
Why is a square wave that oscillates symmetrically between $+I_0$ and $-I_0$ considered a valid alternating current (AC) waveform?

**Hint:**
Check whether it satisfies the two fundamental criteria for AC regardless of whether its shape is sinusoidal.

**Solution:**
**Answer:** Because it possesses constant amplitude and alternates periodically between symmetric positive and negative half cycles.

- Sinusoidal shape is not a requirement for AC.
- Triangular, square, and sawtooth waves are all valid AC as long as they alternate symmetrically.
- Common trap: Assuming only sine waves are AC.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** sine-equation, instantaneous-current
- **Source:** Sinusoidal AC Equations: Sine and Cosine Forms

**Front:**
What is the standard instantaneous current equation for a sinusoidal AC waveform starting at zero when $t = 0$?

**Hint:**
Involves peak current $I_0$, angular frequency $\omega$, and time $t$, using the sine function.

**Solution:**
**Answer:** $I = I_0 \sin(\omega t)$

- $I_0$ is the peak amplitude.
- $\omega$ is the angular frequency in $\text{rad/s}$.
- At $t = 0$, $\sin(0) = 0$, so the current starts at zero.

## Card 5

- **Type:** formula
- **Difficulty:** easy
- **Tags:** cosine-equation, instantaneous-voltage
- **Source:** Sinusoidal AC Equations: Sine and Cosine Forms

**Front:**
What is the instantaneous EMF equation for a sinusoidal alternating voltage starting at its maximum positive peak at $t = 0$?

**Hint:**
Uses the cosine function instead of sine.

**Solution:**
**Answer:** $V = V_0 \cos(\omega t)$

- At $t = 0$, $\cos(0) = 1$, so voltage starts at its positive peak $+V_0$.
- $V_0$ represents the peak voltage amplitude.

## Card 6

- **Type:** formula
- **Difficulty:** easy
- **Tags:** frequency, time-period
- **Source:** Key Definitions and Relationships

**Front:**
What is the mathematical relationship between frequency $f$ and periodic time $T$ of an alternating current?

**Hint:**
Frequency is the number of cycles per second; periodic time is the time for one cycle.

**Solution:**
**Answer:** $f = \frac{1}{T}$ (or $T = \frac{1}{f}$)

- $f$ is measured in hertz ($\text{Hz}$ or $\text{s}^{-1}$).
- $T$ is measured in seconds ($\text{s}$).

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** angular-frequency, frequency
- **Source:** Key Definitions and Relationships

**Front:**
How is the angular frequency $\omega$ related to the frequency $f$ and periodic time $T$? Give both expressions.

**Hint:**
One full cycle corresponds to an angle advancement of $2\pi$ radians.

**Solution:**
**Answer:** $\omega = \frac{2\pi}{T} = 2\pi f$

- $\omega$ is expressed in radians per second ($\text{rad/s}$).
- $f$ is in $\text{Hz}$ and $T$ is in seconds.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** peak-to-peak, amplitude
- **Source:** Key Definitions and Relationships

**Front:**
An alternating voltage has a peak amplitude of $V_0$. What is its total peak-to-peak value?

**Hint:**
Total swing from the negative peak $-V_0$ to the positive peak $+V_0$.

**Solution:**
**Answer:** $2V_0$ (or $V_0 - (-V_0) = 2V_0$)

- Peak-to-peak value accounts for the entire excursion from trough to crest.
- Common trap: Confusing peak value $V_0$ with peak-to-peak value $2V_0$.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** phase-angle, time-calculation
- **Source:** Worked Examples

**Front:**
Derive the expression for the time $t$ taken by a $50\text{ Hz}$ sine wave $I = I_0 \sin(\omega t)$ to reach $\frac{I_0}{\sqrt{2}}$ for the first time starting from $t = 0$.

**Hint:**
Substitute $I = \frac{I_0}{\sqrt{2}}$, find the phase angle $\omega t$, and use $\omega = 2\pi f$.

**Solution:**
**Answer:** $t = \frac{1}{400}\text{ s} = 2.5\text{ ms}$

- Set $\frac{I_0}{\sqrt{2}} = I_0 \sin(\omega t) \implies \sin(\omega t) = \frac{1}{\sqrt{2}}$.
- Smallest positive angle is $\omega t = \frac{\pi}{4}$.
- Substitute $\omega = 2\pi(50) = 100\pi$: $100\pi t = \frac{\pi}{4} \implies t = \frac{1}{400}\text{ s}$.

## Card 10

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** cosine-wave, zero-crossing
- **Source:** Worked Examples

**Front:**
For a cosine alternating current $I = I_0 \cos(\omega t)$ with frequency $f$, derive the earliest positive time $t$ at which the current drops to zero.

**Hint:**
Set $I = 0$ in the cosine equation and find the smallest positive argument where cosine vanishes.

**Solution:**
**Answer:** $t = \frac{1}{4f}$ (or $\frac{T}{4}$)

- Set $I_0 \cos(\omega t) = 0 \implies \cos(\omega t) = 0$.
- Smallest positive angle where cosine is zero is $\omega t = \frac{\pi}{2}$.
- Substitute $\omega = 2\pi f$: $2\pi f t = \frac{\pi}{2} \implies t = \frac{1}{4f} = \frac{T}{4}$.

## Card 11

- **Type:** application
- **Difficulty:** easy
- **Tags:** numerical, peak-and-frequency
- **Source:** Worked Examples

**Front:**
An alternating current is given by $I = 4 \sin(100\pi t)\text{ A}$. What are the peak value and frequency of this current?

**Hint:**
Compare with $I = I_0 \sin(\omega t)$, then use $f = \frac{\omega}{2\pi}$.

**Solution:**
**Answer:** Peak value $I_0 = 4\text{ A}$, frequency $f = 50\text{ Hz}$

- By comparison, $I_0 = 4\text{ A}$ and $\omega = 100\pi\text{ rad/s}$.
- Frequency $f = \frac{100\pi}{2\pi} = 50\text{ Hz}$.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** instantaneous-value, calculation
- **Source:** Worked Examples

**Front:**
Calculate the instantaneous value of an alternating EMF $E = 20 \sin(100\pi t)\text{ V}$ at time $t = \frac{1}{600}\text{ s}$.

**Hint:**
Substitute $t$ into the equation and simplify the angle inside the sine function.

**Solution:**
**Answer:** $10\text{ V}$

- Substitute $t = \frac{1}{600}$: $E = 20 \sin\left(100\pi \times \frac{1}{600}\right) = 20 \sin\left(\frac{\pi}{6}\right)$.
- Since $\sin\left(\frac{\pi}{6}\right) = \frac{1}{2}$, $E = 20 \times \frac{1}{2} = 10\text{ V}$.

## Card 13

- **Type:** application
- **Difficulty:** medium
- **Tags:** india-mains, frequency-reversal
- **Source:** Standard Mains AC Supply: India vs. USA

**Front:**
In India, the household AC supply has a frequency of $50\text{ Hz}$. How many times per second does the AC current reverse its direction?

**Hint:**
Each full cycle contains two reversals (positive and negative half cycles).

**Solution:**
**Answer:** $100$ times per second

- Frequency $f = 50\text{ Hz}$ means $50$ cycles per second.
- Each cycle has 2 half cycles (direction reversals).
- Number of reversals per second = $2 \times 50 = 100$.

## Card 14

- **Type:** application
- **Difficulty:** medium
- **Tags:** us-mains, time-period
- **Source:** Standard Mains AC Supply: India vs. USA

**Front:**
What is the periodic time $T$ of the standard $60\text{ Hz}$ AC mains supply in the USA? Express your answer in milliseconds.

**Hint:**
Use $T = \frac{1}{f}$ with $f = 60\text{ Hz}$.

**Solution:**
**Answer:** $16.7\text{ ms}$ (or $\frac{1}{60}\text{ s} \approx 0.0167\text{ s}$)

- $T = \frac{1}{60}\text{ s} \approx 0.01667\text{ s}$.
- Converting to milliseconds: $0.01667 \times 1000 = 16.7\text{ ms}$.

## Card 15

- **Type:** comparison
- **Difficulty:** easy
- **Tags:** ac-vs-dc, comparison
- **Source:** Introduction

**Front:**
Compare the flow direction and energy transfer characteristics of Direct Current (DC) and Alternating Current (AC) using the river/saw-blade analogy from the lesson.

**Hint:**
Think of steady river flow vs. back-and-forth saw blade motion.

**Solution:**
**Answer:** DC flows steadily in one fixed direction (like a river), whereas AC continuously reverses direction while transferring energy on every stroke (like a saw blade).

- DC: Unidirectional flow with constant polarity.
- AC: Bidirectional periodic reversal of flow direction.
- Both successfully transmit electrical energy and perform work.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** sine-vs-cosine, phase
- **Source:** Sinusoidal AC Equations: Sine and Cosine Forms

**Front:**
What is the primary difference in initial state at $t = 0$ between a sine AC equation $I = I_0 \sin(\omega t)$ and a cosine AC equation $I = I_0 \cos(\omega t)$?

**Hint:**
Evaluate each equation at $t = 0$.

**Solution:**
**Answer:** The sine form starts at $I = 0$ at $t = 0$, whereas the cosine form starts at its maximum positive peak $+I_0$ at $t = 0$.

- Sine form crosses zero at the origin.
- Cosine form is phase-shifted by $\frac{\pi}{2}$ radians ($90^\circ$) relative to the sine form.

## Card 17

- **Type:** trap
- **Difficulty:** medium
- **Tags:** frequency-trap, angular-frequency
- **Source:** Common Mistakes and JEE Traps

**Front:**
Why is it incorrect to state that the frequency of $I = 10 \sin(100\pi t)$ is $100\pi\text{ Hz}$ or $100\text{ Hz}$?

**Hint:**
Check what the coefficient of $t$ inside $\sin(\omega t)$ represents.

**Solution:**
**Answer:** Because the coefficient of $t$ is angular frequency $\omega = 100\pi\text{ rad/s}$, not frequency $f$. Frequency is $f = \frac{\omega}{2\pi} = 50\text{ Hz}$.

- $\omega$ has units of $\text{rad/s}$, while $f$ has units of $\text{Hz}$ (cycles/s).
- Always divide the coefficient of $t$ by $2\pi$ to obtain $f$.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** mixed-signal, ac-dc-trap
- **Source:** Common Mistakes and JEE Traps

**Front:**
A current is given by $I = 5 + 3 \sin(100\pi t)\text{ A}$. Why is this waveform classified as a mixture of AC and DC rather than pure AC?

**Hint:**
Examine whether the current ever reverses its direction (crosses zero).

**Solution:**
**Answer:** Because it has a constant DC offset ($5\text{ A}$) and its magnitude never crosses zero (oscillates between $2\text{ A}$ and $8\text{ A}$), meaning its direction never reverses.

- Pure AC must alternate between positive and negative half cycles.
- A DC shift destroys the symmetry about zero.

## Card 19

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** waveform-asset, graph-analysis
- **Source:** Classification of Waveforms
- **Asset:** assets/ac-waveforms.webp

**Front:**
Based on the waveform classification criteria in the lesson and [assets/ac-waveforms.webp](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/physics/alternating-current/assets/ac-waveforms.webp), why are square, triangular, and sawtooth waves classified as AC?

**Hint:**
Check their amplitude constancy and whether they alternate symmetrically about zero.

**Solution:**
**Answer:** Because they have constant amplitude and alternate periodically between symmetric positive and negative half cycles.

- They satisfy both fundamental AC classification criteria.
- Sinusoidal form is not a prerequisite for AC classification.
- Asset ref: `assets/ac-waveforms.webp`.

## Card 20

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz-anchor, cosine-instantaneous-time
- **Source:** Worked Examples

**Front:**
An alternating current is described by $I = I_0 \cos(\omega t)$ with a frequency of $50\text{ Hz}$. What is the earliest positive time $t$ at which the instantaneous current equals $\frac{I_0}{2}$?

**Hint:**
Set $\cos(\omega t) = \frac{1}{2}$, find the angle $\omega t$, and use $f = 50\text{ Hz}$.

**Solution:**
**Answer:** $\frac{1}{300}\text{ s}$

- Set $\frac{I_0}{2} = I_0 \cos(\omega t) \implies \cos(\omega t) = \frac{1}{2}$.
- Smallest positive angle is $\omega t = \frac{\pi}{3}$.
- $\omega = 2\pi f = 100\pi\text{ rad/s} \implies 100\pi t = \frac{\pi}{3} \implies t = \frac{1}{300}\text{ s}$.
