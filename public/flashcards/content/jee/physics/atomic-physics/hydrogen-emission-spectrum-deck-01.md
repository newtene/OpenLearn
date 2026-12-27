---
deckId: "jee-physics-atomic-physics-hydrogen-emission-spectrum-deck-01"
lessonId: "jee-physics-atomic-physics-hydrogen-emission-spectrum"
title: "Hydrogen Emission Spectrum and Spectral Series Deck 1"
subject: "Physics"
chapter: "Atomic Physics"
description: "Comprehensive flashcards covering atomic excitation, Bohr photon emission, Rydberg formula, spectral series (Lyman, Balmer, Paschen, Brackett, Pfund), series limits, and distinct line calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [atomic-physics, hydrogen-spectrum, ground-state]
- **Source:** lesson-intro

**Front:**
What is the typical lifetime of an electron in an excited state of a hydrogen atom before it spontaneously de-excites and emits a photon?

**Hint:**
Think about the timescale on the order of nanoseconds or smaller during which excited atomic states remain unstable.

**Solution:**
**Answer:** Approximately $10^{-8}\text{ s}$
1. Excited states in atoms are inherently unstable.
2. An electron typically resides in an excited level for about $10^{-8}\text{ seconds}$.
3. It then makes a spontaneous downward transition to a lower energy state.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [atomic-physics, emission-spectrum, spectral-lines]
- **Source:** lesson-intro

**Front:**
Why does an atomic hydrogen emission spectrum consist of sharp, discrete lines rather than a continuous rainbow of colors?

**Hint:**
Consider the quantization of electron orbits and the exact energy difference required for photon emission.

**Solution:**
**Answer:** Electron energy levels are quantized
1. Electrons in a hydrogen atom can only occupy specific discrete orbits with fixed energies.
2. When transitioning between orbits, the emitted photon energy must exactly match the fixed energy gap ($\Delta E = E_i - E_f$).
3. This results in discrete, sharp wavelengths rather than a continuous band.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [atomic-physics, spectral-series, classification]
- **Source:** spectral-series

**Front:**
What defines a spectral series in the hydrogen emission spectrum?

**Hint:**
Look at what destination orbit the electrons land on when they make downward transitions.

**Solution:**
**Answer:** A group of spectral lines produced when electrons transition from various higher levels to the same final lower level ($n_f$)
1. All transitions ending at $n_f = 1$ form the Lyman series.
2. All transitions ending at $n_f = 2$ form the Balmer series, and so forth.
3. Each series occupies a specific region of the electromagnetic spectrum.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [atomic-physics, rydberg-formula, wavelengths]
- **Source:** photon-energy-balmer-rydberg

**Front:**
State the general Rydberg formula for the wavelength $\lambda$ of spectral lines emitted by atomic hydrogen.

**Hint:**
It relates $\lambda$ to the Rydberg constant $R$ and the quantum numbers of the lower and upper orbits ($n_f$ and $n_i$).

**Solution:**
**Answer:** $\frac{1}{\lambda} = R \left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)$
1. $R$ is the Rydberg constant ($\approx 1.097 \times 10^7\text{ m}^{-1}$).
2. $n_f$ is the principal quantum number of the lower (final) state.
3. $n_i$ is the principal quantum number of the upper (initial) state, where $n_i > n_f$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [atomic-physics, hydrogen-ions, z-dependence]
- **Source:** photon-energy-balmer-rydberg
- **Asset:** content/jee/chemistry/structure-of-atom/assets/bohr-atom-model.webp

**Front:**
How does the Rydberg formula modify for single-electron (hydrogen-like) ions such as $\text{He}^+$ or $\text{Li}^{++}$ with atomic number $Z$?

**Hint:**
Recall how electrostatic attraction scales with nuclear charge $Z$, introducing a $Z^2$ multiplier to the energy and wave-number terms.

**Solution:**
**Answer:** $\frac{1}{\lambda} = R Z^2 \left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)$
1. For hydrogen-like ions with nuclear charge $Z$, the potential and orbital energies scale by $Z^2$.
2. The wave number ($\frac{1}{\lambda}$) is proportional to $Z^2$.
3. For normal hydrogen, $Z = 1$, returning to the standard Rydberg equation.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [atomic-physics, energy-conservation, photon-emission]
- **Source:** photon-energy-balmer-rydberg

**Front:**
Starting from energy conservation ($h\nu = E_i - E_f$) and the Bohr orbit energy formula $E_n = -\frac{Rhc}{n^2}$, derive the Rydberg formula for wavelength $\lambda$.

**Hint:**
Substitute $E_i$ and $E_f$ into the energy difference and use $h\nu = \frac{hc}{\lambda}$.

**Solution:**
**Answer:** $\frac{1}{\lambda} = \frac{E_i - E_f}{hc} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)$
1. Energy of emitted photon: $E = h\nu = \frac{hc}{\lambda} = E_i - E_f$.
2. Substitute $E_n = -\frac{Rhc}{n^2}$: $E_i - E_f = -\frac{Rhc}{n_i^2} - \left(-\frac{Rhc}{n_f^2}\right) = Rhc\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)$.
3. Divide by $hc$ to obtain $\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [atomic-physics, spectral-lines, combinatorial-sum]
- **Source:** total-number-of-distinct-spectral-lines

**Front:**
Derive the expression for the total number of distinct spectral lines $N$ emitted when a sample of hydrogen atoms in state $n$ cascades down to the ground state.

**Hint:**
Sum the possible downward transitions from level $n$ down through intermediate states to $n=1$.

**Solution:**
**Answer:** $N = \frac{n(n - 1)}{2}$
1. From level $n$, transitions can land on any lower level $n-1, n-2, \dots, 1$, giving $(n-1)$ choices for the first step.
2. Summing all valid downward pathways gives $N = (n-1) + (n-2) + \dots + 2 + 1$.
3. Using the arithmetic series sum formula yields $N = \frac{n(n-1)}{2}$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [atomic-physics, spectral-series, regions]
- **Source:** five-spectral-series-hydrogen
- **Asset:** content/jee/chemistry/structure-of-atom/assets/hydrogen-transitions.webp

**Front:**
Which spectral series of hydrogen lies entirely in the ultraviolet (UV) region, and what is its final quantum number $n_f$?

**Hint:**
This series involves transitions to the deepest energy well of the hydrogen atom.

**Solution:**
**Answer:** Lyman series, $n_f = 1$
1. The Lyman series involves electron drops ending at the ground state ($n_f = 1$).
2. Because the energy gaps from $n \ge 2$ to $n=1$ are very large ($\ge 10.2\text{ eV}$), the emitted photons have high frequency and short wavelength.
3. This places the entire Lyman series in the ultraviolet region.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [atomic-physics, balmer-series, visible-light]
- **Source:** five-spectral-series-hydrogen
- **Asset:** assets/hydrogen-visible-emission-spectrum.webp

**Front:**
What is the lower quantum number $n_f$ and the spectral region of the **Balmer series** in atomic hydrogen?

**Hint:**
It is the only series with lines falling in the human-visible spectrum.

**Solution:**
**Answer:** $n_f = 2$, Visible region
1. The Balmer series corresponds to electron transitions terminating at the first excited state ($n_f = 2$).
2. Its wavelengths span from approximately $364.6\text{ nm}$ to $656.3\text{ nm}$.
3. Several of its lines fall directly in the visible light spectrum.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [atomic-physics, infrared-series, paschen-brackett-pfund]
- **Source:** five-spectral-series-hydrogen

**Front:**
Name the three hydrogen spectral series whose lines lie entirely in the infrared (IR) region, along with their respective final quantum numbers $n_f$.

**Hint:**
They correspond to final states $n_f = 3, 4,$ and $5$.

**Solution:**
**Answer:** Paschen ($n_f = 3$), Brackett ($n_f = 4$), and Pfund ($n_f = 5$)
1. Paschen series terminates at $n_f = 3$ (near infrared).
2. Brackett series terminates at $n_f = 4$ (infrared).
3. Pfund series terminates at $n_f = 5$ (far infrared).

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [atomic-physics, series-limit, wavelengths]
- **Source:** series-limit-selected-hydrogen-spectrum-lines
- **Asset:** content/jee/chemistry/structure-of-atom/assets/hydrogen-spectrum.webp

**Front:**
Compare the **first line** of a spectral series with its **series limit** in terms of initial state, photon energy, and wavelength.

**Hint:**
Consider transitions from $n_i = n_f + 1$ versus $n_i = \infty$.

**Solution:**
**Answer:** First line ($n_i = n_f + 1$) has minimum energy and maximum wavelength; Series limit ($n_i = \infty$) has maximum energy and minimum wavelength ($\lambda_{\min}$).
1. First line: smallest jump ($\Delta E$ is minimum), so $\lambda$ is maximum ($\lambda_{\max}$).
2. Series limit: ionization edge jump ($n_i = \infty$, $\Delta E$ is maximum), so $\lambda$ is minimum ($\lambda_{\min}$).

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [atomic-physics, hydrogen-atom, single-atom-vs-sample]
- **Source:** common-mistakes-jee-traps

**Front:**
What is the difference between the maximum number of spectral lines emitted by a *single* excited hydrogen atom in state $n$ versus a *sample* of many hydrogen atoms in state $n$?

**Hint:**
A single atom can only make one downward path at a time, whereas a macroscopic sample contains atoms taking every possible cascade route.

**Solution:**
**Answer:** Single atom emits at most $n - 1$ photons sequentially; a sample emits up to $\frac{n(n - 1)}{2}$ distinct wavelengths simultaneously.
1. A single atom cascading from state $n$ to $1$ emits a maximum of $n - 1$ successive photons.
2. A large gas sample contains countless atoms undergoing different transition paths in parallel.
3. The total distinct wavelengths observed for the sample is given by $\frac{n(n - 1)}{2}$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [atomic-physics, common-mistakes, wavelength-energy]
- **Source:** common-mistakes-jee-traps

**Front:**
Why is it a common mistake to think that the first line of a spectral series has the *shortest* wavelength?

**Hint:**
Check the inverse proportionality between photon wavelength and energy ($\lambda = \frac{hc}{\Delta E}$).

**Solution:**
**Answer:** Confusing physical step size with wavelength; smaller energy jump means *longer* wavelength.
1. The first line ($n_f + 1 \to n_f$) has the smallest energy difference ($\Delta E$).
2. Since $\lambda = \frac{hc}{\Delta E}$, the smallest energy jump yields the *largest* wavelength ($\lambda_{\max}$), not the shortest.
3. Shortest wavelength belongs to the series limit ($n_i = \infty$).

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [atomic-physics, quantum-numbers, excited-states]
- **Source:** common-mistakes-jee-traps

**Front:**
A student calculates the energy of the "second excited state" of hydrogen using $n = 2$. Explain why this is incorrect.

**Hint:**
Recall the distinction between ground state, first excited state, and second excited state.

**Solution:**
**Answer:** The second excited state corresponds to $n = 3$, not $n = 2$.
1. $n = 1$ is the ground state.
2. $n = 2$ is the *first* excited state.
3. $n = 3$ is the *second* excited state ($n = k+1$ for the $k$-th excited state).

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [atomic-physics, energy-levels, transitions]
- **Source:** five-spectral-series-hydrogen
- **Asset:** content/jee/chemistry/structure-of-atom/assets/hydrogen-energy-levels.webp

**Front:**
Describe how the spacing between adjacent energy levels $E_n = -\frac{13.6}{n^2}\text{ eV}$ changes as the principal quantum number $n$ increases from $1$ to $\infty$.

**Hint:**
Examine the difference $E_{n+1} - E_n$ as $n$ grows larger.

**Solution:**
**Answer:** Energy level spacing decreases rapidly as $n$ increases.
1. For $n = 1$ to $2$, the gap is $10.2\text{ eV}$.
2. For $n = 2$ to $3$, the gap drops to $1.89\text{ eV}$.
3. As $n \to \infty$, levels crowd closer and closer together until they form a continuum at $0\text{ eV}$.

---

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [atomic-physics, balmer-series, visible-region]
- **Source:** quiz-adapted-spe-1

**Front:**
Which spectral series of atomic hydrogen is responsible for producing discrete lines in the human-visible region?

**Hint:**
Think of Johann Balmer's 1885 formula for visible hydrogen lines.

**Solution:**
**Answer:** Balmer series ($n_f = 2$)
1. The Lyman series is in the ultraviolet region.
2. The Paschen and Brackett series are in the infrared region.
3. The Balmer series ($n_f = 2$) uniquely contains the visible spectral lines of hydrogen.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [atomic-physics, series-limit, balmer-series]
- **Source:** quiz-adapted-spe-3

**Front:**
Calculate the shortest wavelength (series limit) in the Balmer series of hydrogen given $R = 1.097 \times 10^7\text{ m}^{-1}$.

**Hint:**
Use $\frac{1}{\lambda_{\min}} = R\left(\frac{1}{2^2} - \frac{1}{\infty}\right) = \frac{R}{4}$.

**Solution:**
**Answer:** $\lambda_{\min} = \frac{4}{R} \approx 3646\text{ \AA}$
1. Set $n_f = 2$ and $n_i = \infty$ in the Rydberg formula.
2. $\frac{1}{\lambda_{\min}} = \frac{1.097 \times 10^7}{4} = 2.7425 \times 10^6\text{ m}^{-1}$.
3. Inverting gives $\lambda_{\min} \approx 3.646 \times 10^{-7}\text{ m} = 3646\text{ \AA}$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [atomic-physics, spectral-lines, combinatorial]
- **Source:** quiz-adapted-spe-4

**Front:**
If a sample of atomic hydrogen gas is excited to the $n = 5$ energy level, how many distinct spectral lines can appear in its emission spectrum?

**Hint:**
Apply the formula $N = \frac{n(n - 1)}{2}$ with $n = 5$.

**Solution:**
**Answer:** $10$ distinct spectral lines
1. Use $N = \frac{n(n - 1)}{2}$.
2. Substitute $n = 5$: $N = \frac{5(5 - 1)}{2} = \frac{5 \times 4}{2} = 10$.
3. The sample emits up to $10$ different photon wavelengths during de-excitation.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [atomic-physics, hydrogen-like-ions, excitation-wavelength]
- **Source:** quiz-adapted-spe-5

**Front:**
What is the approximate excitation wavelength required to jump an electron from $n=1$ to $n=3$ in a $\text{Li}^{++}$ ion ($Z = 3$), using $hc = 1240\text{ eV}\cdot\text{nm}$?

**Hint:**
Calculate $E_1 = -13.6 \times 3^2\text{ eV}$, $E_3 = \frac{E_1}{9}$, and then $\lambda = \frac{hc}{E_3 - E_1}$.

**Solution:**
**Answer:** $11.4\text{ nm}$
1. Ground state energy $E_1 = -13.6 \times 9 = -122.4\text{ eV}$.
2. Third orbit energy $E_3 = \frac{-122.4}{9} = -13.6\text{ eV}$.
3. Energy difference $\Delta E = 108.8\text{ eV}$, yielding $\lambda = \frac{1240}{108.8} \approx 11.4\text{ nm}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [atomic-physics, jee-advanced, absorption-emission]
- **Source:** quiz-adapted-spe-6

**Front:**
A hydrogen-like gas absorbs $68\text{ eV}$ and emits $3$ distinct wavelengths (all $\le$ absorbed wavelength). What is the atomic number $Z$ of the gas?

**Hint:**
Use $N = 3 \implies n = 3$, and equate $E_3 - E_2 = 13.6 Z^2 \left(\frac{1}{4} - \frac{1}{9}\right) = 68\text{ eV}$.

**Solution:**
**Answer:** $Z = 6$ ($\text{C}^{5+}$)
1. $3$ emitted lines implies upper state $n = 3$.
2. Condition $\lambda_e \le \lambda_{\text{abs}}$ requires initial state $n_i = 2$ (transition $2 \to 3$).
3. $13.6 Z^2 \left(\frac{5}{36}\right) = 68 \implies Z^2 = 36 \implies Z = 6$.
