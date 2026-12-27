---
deckId: "jee-chemistry-structure-of-atom-hydrogen-spectrum-and-rydberg-formula-deck-01"
lessonId: "jee-chemistry-structure-of-atom-hydrogen-spectrum-and-rydberg-formula"
title: "Hydrogen Spectrum and Rydberg Formula"
subject: "Chemistry"
chapter: "Structure of Atom"
description: "Comprehensive mastery of atomic emission spectra, spectral series, Rydberg formula derivations, and multi-step emission line counting for JEE Chemistry."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [atomic-spectra, emission, fundamentals]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
What is an emission line spectrum in the context of excited atomic hydrogen, and how does it differ from a continuous spectrum?

**Hint:**
Think about what happens when light emitted by an incandescent solid versus an excited low-pressure gas passes through a prism.

**Solution:**
**Answer:** An emission line spectrum consists of discrete, sharp, isolated colored lines corresponding to specific wavelengths emitted when electrons fall from higher to lower energy levels. Unlike a continuous rainbow spectrum produced by thermal radiation from solids, atomic emission spectra serve as a unique elemental fingerprint.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [spectral-series, lyman, balmer, ultraviolet, visible]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
Name the six major spectral series of the hydrogen atom and specify the lower energy level ($n_1$) and electromagnetic region for each.

**Hint:**
Recall the sequence from shortest to longest wavelengths: Lyman, Balmer, Paschen, Brackett, Pfund, Humphrey.

**Solution:**
**Answer:** 
1. Lyman: $n_1 = 1$, Ultraviolet (U.V.)
2. Balmer: $n_1 = 2$, Visible region
3. Paschen: $n_1 = 3$, Infra-Red (I.R.)
4. Brackett: $n_1 = 4$, Infra-Red (I.R.)
5. Pfund: $n_1 = 5$, Infra-Red (I.R.)
6. Humphrey: $n_1 = 6$, Far Infra-Red (Far I.R.)

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [spectral-lines, alpha-line, series-limit]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
Within any given spectral series of hydrogen, what transitions correspond to the **first ($\alpha$) line** and the **limiting line (series limit)**?

**Hint:**
The first line involves the adjacent upper level, while the series limit comes from the edge of ionization.

**Solution:**
**Answer:** 
1. First ($\alpha$) line: Transition from $n_2 = n_1 + 1$ to $n_1$, possessing the minimum energy gap, maximum wavelength ($\lambda_{\max}$), and minimum frequency.
2. Limiting line (series limit): Transition from $n_2 = \infty$ to $n_1$, possessing the maximum energy gap, minimum wavelength ($\lambda_{\min}$), and maximum frequency.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rydberg-formula, wave-number, wavelength]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
State the general Rydberg formula for the wave number ($\bar{\nu}$) and wavelength ($\lambda$) of emitted radiation in hydrogen-like species, and define all variables.

**Hint:**
It relates wave number to the Rydberg constant $R$, atomic number $Z$, and initial/final principal quantum numbers $n_1, n_2$.

**Solution:**
**Answer:** 
$$\bar{\nu} = \frac{1}{\lambda} = R Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$$
Where $\bar{\nu}$ is wave number ($\text{cm}^{-1}$ or $\text{m}^{-1}$), $R$ is the Rydberg constant ($\approx 109,677\text{ cm}^{-1}$), $Z$ is the atomic number, $n_1$ is the lower orbit, and $n_2$ is the upper orbit ($n_2 > n_1$).

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rydberg-constant, shortcuts, angstroms]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
What is the standard numerical value of the Rydberg constant ($R$) in $\text{cm}^{-1}$ and $\text{m}^{-1}$, and what convenient numerical shortcut relates $\frac{1}{R}$ to Angstroms ($\text{\AA}$)?

**Hint:**
Remember the handy fraction $912\text{ \AA}$.

**Solution:**
**Answer:** 
1. $R = 109,677\text{ cm}^{-1} = 10,967,700\text{ m}^{-1}$ (often approximated as $109,700\text{ cm}^{-1}$).
2. The reciprocal shortcut is $\frac{1}{R} \approx 912\text{ \AA}$ ($91.2\text{ nm}$), which simplifies calculations for hydrogen limits.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [spectral-lines, combinatorics, multi-step]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
Write the mathematical formula for calculating the total number of emission lines observed when electrons cascade from an upper orbit $n_2$ down to $n_1$ across a multi-atom sample, and simplify it for transitions returning to the ground state ($n_1 = 1$).

**Hint:**
It represents the number of unique pairs formed by intermediate levels: $\frac{\Delta n (\Delta n + 1)}{2}$.

**Solution:**
**Answer:** 
1. General formula ($n_2 > n_1$): 
$$\text{Total lines} = \frac{(n_2 - n_1)\left[(n_2 - n_1) + 1\right]}{2}$$
2. For transitions ending at the ground state ($n_1 = 1$, where $n_2 = n$): 
$$\text{Total lines} = \frac{n(n - 1)}{2}$$

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, bohr-energy, rydberg-constant]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
Outline the key steps in deriving the Rydberg formula starting from Bohr's energy expression $E_n = -\frac{2\pi^2 m K^2 Z^2 e^4}{n^2 h^2}$ and Planck's relation $\Delta E = h\nu = \frac{hc}{\lambda}$.

**Hint:**
Substitute $E_{n_2} - E_{n_1}$ into $\Delta E$, factor out constants, divide by $hc$, and group the fundamental constants into $R$.

**Solution:**
**Answer:** 
1. Write $\Delta E = E_{n_2} - E_{n_1} = \frac{2\pi^2 m K^2 Z^2 e^4}{h^2}\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$.
2. Equate $\Delta E = \frac{hc}{\lambda}$.
3. Divide by $hc$ to obtain $\frac{1}{\lambda} = \frac{2\pi^2 m K^2 e^4}{c h^3} Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$.
4. Define $R = \frac{2\pi^2 m K^2 e^4}{c h^3}$ to yield $\frac{1}{\lambda} = R Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, energy-gaps, k-l-shells]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
Derive the exact energy difference ($\Delta E$) in $\text{eV}$ for the transition between the K shell ($n = 1$) and L shell ($n = 2$) in a hydrogen atom.

**Hint:**
Use $E_n = -\frac{13.6 Z^2}{n^2}\text{ eV}$ with $Z = 1$, $n_1 = 1$, and $n_2 = 2$.

**Solution:**
**Answer:** 
1. Ground state energy ($n = 1$): $E_1 = -\frac{13.6(1)^2}{1^2} = -13.6\text{ eV}$.
2. First excited state ($n = 2$): $E_2 = -\frac{13.6(1)^2}{2^2} = -\frac{13.6}{4} = -3.4\text{ eV}$.
3. Energy difference: $\Delta E = E_2 - E_1 = -3.4\text{ eV} - (-13.6\text{ eV}) = 10.2\text{ eV}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, rydberg-calculation, wavelength]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
Calculate the wave number ($\bar{\nu}$) and wavelength ($\lambda$) in nanometers for an electron transition from $n = 4$ to $n = 1$ in a hydrogen atom ($R = 109,677\text{ cm}^{-1}$).

**Hint:**
Compute $\bar{\nu} = 109,677 \times (1 - \frac{1}{16})\text{ cm}^{-1}$, then take the reciprocal and convert centimeters to nanometers ($1\text{ cm} = 10^7\text{ nm}$).

**Solution:**
**Answer:** 
1. Wave number: $\bar{\nu} = 109,677 \times \left(1 - \frac{1}{16}\right) = 109,677 \times \frac{15}{16} = 102,822\text{ cm}^{-1}$.
2. Wavelength: $\lambda = \frac{1}{102,822}\text{ cm} = 9.7 \times 10^{-6}\text{ cm}$.
3. In nanometers: $\lambda = 9.7 \times 10^{-6} \times 10^7\text{ nm} = 97\text{ nm}$ (Ultraviolet region).

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, hydrogen-like-ions, helium-ion]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
How does the emitted wavelength for the $n = 4 \to 1$ transition in a $\text{He}^+$ ion compare to that of a neutral hydrogen atom for the same transition? Calculate its approximate value.

**Hint:**
$\text{He}^+$ is hydrogen-like with $Z = 2$, meaning wavelength scales inversely with $Z^2$.

**Solution:**
**Answer:** 
1. Because $Z = 2$ for $\text{He}^+$, the wave number is $Z^2 = 4$ times larger than in hydrogen, making the wavelength 4 times shorter.
2. $\lambda_{\text{He}^+} = \frac{\lambda_{\text{H}}}{4} = \frac{97\text{ nm}}{4} = 24.25\text{ nm} \approx 24.3\text{ nm}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, spectral-lines, combinatorial]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
If electrons in an excited sample of hydrogen atoms drop from $n_2 = 6$ to $n_1 = 2$ through all possible intermediate steps, determine the total number of emission lines produced.

**Hint:**
Use the formula $\frac{(n_2 - n_1)[(n_2 - n_1) + 1]}{2}$ with $n_2 = 6$ and $n_1 = 2$.

**Solution:**
**Answer:** 
1. Difference in principal quantum numbers: $n_2 - n_1 = 6 - 2 = 4$.
2. Total lines: $\frac{4(4 + 1)}{2} = \frac{4 \times 5}{2} = 10$ emission lines.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [advanced-problem, ratio-of-wavelengths, paschen-balmer]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
In $\text{He}^+$ ion, if the wavelength of the $\alpha$ line of the Balmer series is $x\text{ \AA}$, set up the equation to find the wavelength of the $\alpha$ line of the Paschen series.

**Hint:**
Balmer $\alpha$ is $3 \to 2$, Paschen $\alpha$ is $4 \to 3$. Evaluate $\frac{1}{\lambda}$ for both and take their ratio.

**Solution:**
**Answer:** 
1. Balmer $\alpha$ ($3 \to 2$): $\frac{1}{\lambda_1} = R Z^2 \left(\frac{1}{2^2} - \frac{1}{3^2}\right) = R Z^2 \left(\frac{5}{36}\right) = \frac{1}{x}$.
2. Paschen $\alpha$ ($4 \to 3$): $\frac{1}{\lambda_2} = R Z^2 \left(\frac{1}{3^2} - \frac{1}{4^2}\right) = R Z^2 \left(\frac{7}{144}\right)$.
3. Ratio: $\frac{\lambda_2}{\lambda_1} = \frac{5/36}{7/144} = \frac{20}{7} \implies \lambda_2 = \frac{20x}{7}\text{ \AA}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [continuous-vs-line, spectrum, comparison]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
Compare and contrast an atomic emission line spectrum with a continuous spectrum in terms of origin and appearance.

**Hint:**
Think about blackbody thermal radiation versus discrete electronic transitions between quantized orbits.

**Solution:**
**Answer:** 
1. Continuous Spectrum: Produced by incandescent solids or dense glowing fluids emitting all wavelengths seamlessly (like a rainbow); originates from thermal kinetic energy distributions.
2. Emission Line Spectrum: Produced by low-pressure excited gases where electrons jump between discrete quantized energy levels, yielding isolated sharp colored lines unique to each element.

---

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [single-atom-vs-sample, spectral-lines, physics-trap]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
Explain the crucial physical distinction between counting spectral lines in a **macroscopic sample** containing many atoms versus observing an **isolated single atom** excited to level $n$.

**Hint:**
A single atom can only make one transition path at a time, whereas a macroscopic mole contains trillions of atoms taking all possible downward paths simultaneously.

**Solution:**
**Answer:** 
1. Macroscopic Sample: Contains an enormous ensemble of atoms; when excited to level $n$, different atoms cascade down via every possible intermediate pathway, producing the full statistical set of $\frac{n(n-1)}{2}$ lines.
2. Single Isolated Atom: Can only emit photons sequentially as its single electron cascades down one specific path at a time, resulting in at most $(n - 1)$ lines per excitation event.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, z-squared-factor, hydrogen-like]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
**JEE Trap Alert:** A student calculates the wavelength of a transition in $\text{He}^+$ using $\frac{1}{\lambda} = R\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$ without including $Z^2$. Explain why this is incorrect and provide the correct formula.

**Hint:**
$\text{He}^+$ has two nuclear protons ($Z = 2$), creating a much stronger electrostatic attraction that elevates energy levels by $Z^2$.

**Solution:**
**Answer:** 
1. Error: Neglecting the nuclear charge factor $Z^2$ applies the formula strictly to neutral hydrogen ($Z = 1$).
2. Correction: For any single-electron hydrogen-like ion ($\text{He}^+, \text{Li}^{2+}$), the nuclear charge $Z$ contracts orbits and increases energy levels by $Z^2$. The correct formula is $\frac{1}{\lambda} = R Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, first-line-vs-series-limit]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
**JEE Trap Alert:** Why is it a mistake to assume that the "first line" ($\alpha$ line) of a spectral series corresponds to the shortest wavelength ($\lambda_{\min}$)? Clarify which line actually has $\lambda_{\min}$.

**Hint:**
Shortest wavelength corresponds to maximum energy difference ($\Delta E$).

**Solution:**
**Answer:** 
1. Error: Confusing the first line with the series limit. The first line ($n_2 = n_1 + 1$) has the *smallest* energy jump, yielding the **maximum wavelength ($\lambda_{\max}$)**.
2. Correction: The shortest wavelength ($\lambda_{\min}$) and maximum frequency belong to the limiting line where $n_2 = \infty$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [energy-levels, visualization, transition-shells]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
Based on the hydrogen energy level diagram, how do the energy gaps between adjacent orbits change as the principal quantum number $n$ increases from $1$ to $\infty$?

**Hint:**
Examine the values: $10.2\text{ eV}$ ($n=1 \to 2$), $1.89\text{ eV}$ ($n=2 \to 3$), $0.66\text{ eV}$ ($n=3 \to 4$).

**Solution:**
**Answer:** 
As $n$ increases, the energy levels converge closer and closer together. Consequently, the energy gaps between adjacent shells decrease rapidly (e.g., $10.2\text{ eV}$ between $n=1$ and $2$, versus $0.31\text{ eV}$ between $n=4$ and $5$), leading to compressed higher spectral lines.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [electromagnetic-regions, spectral-series, uv-visible-ir]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.md

**Front:**
Referring to the spectral series classification diagram, which spectral series fall entirely within the infrared (I.R.) region, and which one falls in the ultraviolet region?

**Hint:**
Check the lower energy levels $n_1 = 1$ through $6$.

**Solution:**
**Answer:** 
1. Ultraviolet (U.V.) region: Lyman series ($n_1 = 1$).
2. Visible region: Balmer series ($n_1 = 2$).
3. Infrared (I.R.) & Far I.R. regions: Paschen ($n_1 = 3$), Brackett ($n_1 = 4$), Pfund ($n_1 = 5$), and Humphrey ($n_1 = 6$).

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [conceptual-quiz, energy-transition, threshold]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.quiz.json

**Front:**
A sample of $\text{He}^+$ ions in the ground state absorbs radiation and subsequently emits exactly $6$ different spectral lines when returning to the ground state. Determine the initial excitation level $n$ reached and explain the reasoning.

**Hint:**
Use the ground-state emission lines formula $\frac{n(n - 1)}{2} = 6$.

**Solution:**
**Answer:** 
1. Set the formula for ground-state lines equal to $6$: 
$$\frac{n(n - 1)}{2} = 6 \implies n(n - 1) = 12$$
2. Solving the quadratic yields $n = 4$ (since $4 \times 3 = 12$). Thus, the ions were excited to the $n = 4$ level before cascading down.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [numerical-quiz, rydberg-shortcut, limiting-line]
- **Source:** public/openlearn/content/jee/chemistry/structure-of-atom/hydrogen-spectrum-and-rydberg-formula.quiz.json

**Front:**
Using the shortcut $\frac{1}{R} = 912\text{ \AA}$, calculate the exact wavelength of the limiting line of the Lyman series for a neutral hydrogen atom, and state its spectral region.

**Hint:**
For Lyman series limit, $n_1 = 1$ and $n_2 = \infty$.

**Solution:**
**Answer:** 
1. Apply Rydberg formula for $n_1 = 1$ and $n_2 = \infty$: 
$$\frac{1}{\lambda} = R(1)^2 \left(\frac{1}{1^2} - \frac{1}{\infty^2}\right) = R$$
2. Therefore, $\lambda = \frac{1}{R} = 912\text{ \AA}$.
3. Spectral region: Ultraviolet (U.V.) region.
