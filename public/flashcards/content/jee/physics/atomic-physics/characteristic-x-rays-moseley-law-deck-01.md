---
deckId: "jee-physics-atomic-physics-characteristic-x-rays-moseley-law-deck-01"
lessonId: "jee-physics-atomic-physics-characteristic-x-rays-moseley-law"
title: "Characteristic X-Rays and Moseley Law - Deck 1"
subject: "Physics"
chapter: "Atomic Physics"
description: "Comprehensive flashcards covering characteristic X-ray spectra, inner-shell ionization, K, L, M transition series, Moseley's law, screening constants, and quantitative wavelength/frequency calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [characteristic-x-rays, continuous-spectrum, atomic-spectra]
- **Source:** lesson-intro

**Front:**
What is the fundamental physical origin of characteristic X-rays compared to continuous X-rays (bremsstrahlung) in an X-ray tube?

**Hint:**
Think about whether the radiation comes from electrons decelerating in the electric field of the nucleus or from events within the electron shells of target atoms.

**Solution:**
**Answer:** Continuous X-rays arise from the bremsstrahlung deceleration of incident electrons near target nuclei, whereas characteristic X-rays originate from quantized electron transitions between inner shells of the target atoms themselves.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [characteristic-x-rays, target-dependence, atomic-number]
- **Source:** lesson-spectrum

**Front:**
Why are sharp intensity spikes in an X-ray emission spectrum called "characteristic" X-rays?

**Hint:**
Consider how their wavelengths change or remain constant when you switch target metals or alter the accelerating voltage.

**Solution:**
**Answer:** They are called characteristic because their emitted wavelengths are uniquely determined by and characteristic of the target material's atomic number $Z$, acting as a distinct atomic barcode independent of tube operating voltage.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [moseley-law, atomic-number, periodic-table]
- **Source:** lesson-moseley

**Front:**
What physical quantity did Henry Moseley plot against the square root of characteristic X-ray frequency $\sqrt{\nu}$ in 1913, and what key discovery did it yield?

**Hint:**
Think about how elements are ordered in the periodic table by atomic weight versus nuclear charge.

**Solution:**
**Answer:** Moseley plotted $\sqrt{\nu}$ against atomic number $Z$, discovering a linear relationship that proved atomic number $Z$ (nuclear charge), rather than atomic weight, is the fundamental property governing an element's chemical and physical identity.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [moseley-law, frequency, atomic-number]
- **Source:** lesson-moseley

**Front:**
State Moseley's mathematical law relating the frequency $\nu$ of a characteristic X-ray line to the target atomic number $Z$, defining all constants.

**Hint:**
It involves a linear equation with a slope $a$ and a $Z$-intercept $b$.

**Solution:**
**Answer:** Moseley's law is given by $\sqrt{\nu} = a(Z - b)$, where $\nu$ is the X-ray frequency, $Z$ is the atomic number, $a$ is a slope constant for a specific spectral series, and $b$ is the screening (shielding) constant.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [moseley-law, bohr-theory, Rydberg-constant]
- **Source:** lesson-moseley-derivation

**Front:**
Write the theoretical expression for the Moseley slope constant $a$ derived by combining Bohr's atomic model with effective nuclear charge for a transition between principal quantum numbers $n_1$ and $n_2$.

**Hint:**
Start with the hydrogen-like transition formula $\frac{1}{\lambda} = R Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$ and replace $Z$ with $(Z - b)$.

**Solution:**
**Answer:** The theoretical slope is $a = \sqrt{c R \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)}$, where $c$ is the speed of light and $R$ is the Rydberg constant.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [k-alpha-line, moseley-constant, screening-constant]
- **Source:** lesson-moseley-derivation

**Front:**
Derive the explicit formula for the frequency $\nu$ of the $K_\alpha$ characteristic X-ray line in terms of Rydberg constant $R$, speed of light $c$, and effective atomic number $(Z - b)$.

**Hint:**
Substitute $n_1 = 1$ and $n_2 = 2$ into the general Bohr-Moseley frequency formula.

**Solution:**
**Answer:** For $K_\alpha$ ($n_1=1, n_2=2$), $\frac{1}{n_1^2} - \frac{1}{n_2^2} = 1 - \frac{1}{4} = \frac{3}{4}$, yielding $\nu = \frac{3Rc}{4}(Z - b)^2$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, characteristic-transitions, wavelength-ordering]
- **Source:** lesson-worked-examples

**Front:**
Show step-by-step why the $K_\beta$ characteristic wavelength $\lambda_{K_\beta}$ is shorter than the $K_\alpha$ characteristic wavelength $\lambda_{K_\alpha}$ for any given target atom.

**Hint:**
Compare the transition initial shells ($n=3$ for $K_\beta$ vs $n=2$ for $K_\alpha$) ending at the $K$-shell ($n=1$), and use $\lambda = \frac{hc}{\Delta E}$.

**Solution:**
**Answer:** 
1. Energy gap $\Delta E_{K_\alpha}$ corresponds to $n=2 \to 1$, while $\Delta E_{K_\beta}$ corresponds to $n=3 \to 1$.
2. Since $n=3$ is at a higher energy than $n=2$, $\Delta E_{K_\beta} > \Delta E_{K_\alpha}$.
3. Since $\lambda = \frac{hc}{\Delta E}$, larger energy drop means shorter wavelength, so $\lambda_{K_\beta} < \lambda_{K_\alpha}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, moseley-law, impurity-ratio]
- **Source:** lesson-worked-examples

**Front:**
Derive the ratio formula $\sqrt{\frac{\lambda_1}{\lambda_2}} = \frac{Z_2 - b}{Z_1 - b}$ used to find an unknown target atomic number $Z_2$ when compared against a known target $Z_1$ emitting the same X-ray series.

**Hint:**
Write Moseley's law in terms of wavelength $\lambda = \frac{c}{\nu}$ for both elements and take their ratio.

**Solution:**
**Answer:**
1. Moseley's law gives $\sqrt{\frac{c}{\lambda}} = a(Z - b)$, or $\sqrt{\frac{1}{\lambda}} = \frac{a}{\sqrt{c}}(Z - b)$.
2. For element 1: $\frac{1}{\sqrt{\lambda_1}} \propto (Z_1 - b)$ and element 2: $\frac{1}{\sqrt{\lambda_2}} \propto (Z_2 - b)$.
3. Taking the ratio $\frac{\sqrt{\lambda_2}}{\sqrt{\lambda_1}} = \frac{Z_1 - b}{Z_2 - b}$, which rearranges to $\sqrt{\frac{\lambda_1}{\lambda_2}} = \frac{Z_2 - b}{Z_1 - b}$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [accelerating-voltage, cut-off-wavelength, target-replacement]
- **Source:** lesson-spectrum

**Front:**
If an X-ray tube's target metal is replaced by a lighter element ($Z' < Z$) while keeping the accelerating voltage $V$ strictly constant, how do $\lambda_{\min}$ and the characteristic peaks change?

**Hint:**
Recall what determines the continuous spectrum cut-off versus the characteristic line positions.

**Solution:**
**Answer:** The cut-off wavelength $\lambda_{\min} = \frac{hc}{eV}$ remains completely unchanged (since $V$ is fixed), but every characteristic peak shifts to a longer wavelength because smaller $Z'$ reduces binding energy spacing.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [impurity-detection, moseley-calculation, zinc-cobalt]
- **Source:** lesson-worked-examples

**Front:**
A cobalt target ($Z = 27$) has a zinc impurity. If the $K_\alpha$ wavelength of cobalt is $178.9\text{ pm}$ and that of zinc is $143.5\text{ pm}$, verify using $b=1$ that the impurity atomic number calculates to $30$.

**Hint:**
Use $\sqrt{\frac{\lambda_{\text{Co}}}{\lambda_{\text{Zn}}}} = \frac{Z_{\text{Zn}} - 1}{Z_{\text{Co}} - 1}$ with $\sqrt{1.2467} \approx 1.1166$.

**Solution:**
**Answer:**
1. Set up ratio: $\frac{Z_{\text{Zn}} - 1}{27 - 1} = \sqrt{\frac{178.9}{143.5}} = \sqrt{1.2467} \approx 1.1166$.
2. Multiply by 26: $Z_{\text{Zn}} - 1 = 1.1166 \times 26 \approx 29.03$.
3. Solve for $Z_{\text{Zn}}$: $Z_{\text{Zn}} = 29.03 + 1 \approx 30$, confirming zinc ($Z=30$).

---

## Card 11
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [k-series, l-series, energy-comparison]
- **Source:** lesson-mechanism

**Front:**
Compare the $K$-series and $L$-series characteristic X-ray transitions in terms of their principal quantum number destination and relative photon energies.

**Hint:**
Where do vacancies form for $K$ versus $L$ series, and how do inner shell gaps compare to outer shell gaps?

**Solution:**
**Answer:**
1. $K$-series transitions fill vacancies in the innermost $n=1$ shell, whereas $L$-series transitions fill vacancies in the $n=2$ shell.
2. Because inner shell energy gaps are much larger than outer shell gaps, $K$-series photons have significantly higher energy and shorter wavelength than $L$-series photons.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [alpha-beta-lines, wavelength-frequency, comparison]
- **Source:** lesson-mechanism

**Front:**
Compare the $K_\alpha$ and $K_\beta$ characteristic X-ray lines of an element with respect to their initial transition levels, frequencies, and wavelengths.

**Hint:**
$K_\alpha$ is $n=2 \to 1$ while $K_\beta$ is $n=3 \to 1$.

**Solution:**
**Answer:**
1. **Transition:** $K_\alpha$ is $n=2 \to 1$ ($\Delta n = 1$), while $K_\beta$ is $n=3 \to 1$ ($\Delta n = 2$).
2. **Frequency & Wavelength:** Since $n=3$ is higher than $n=2$, $\nu_{K_\beta} > \nu_{K_\alpha}$ and consequently $\lambda_{K_\beta} < \lambda_{K_\alpha}$.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, moseley-intercept, screening-constant]
- **Source:** lesson-moseley

**Front:**
**Trap / Common Mistake:** A student assumes Moseley's plot of $\sqrt{\nu}$ versus $Z$ passes through the origin $(0,0)$ because frequency should be zero when atomic number is zero. Why is this incorrect?

**Hint:**
Think about the screening constant $b$ in $\sqrt{\nu} = a(Z - b)$.

**Solution:**
**Answer:** This is incorrect because inner-shell electrons screen the nuclear charge. The effective nuclear charge felt by the transitioning electron is $(Z - b)$, not $Z$, giving a positive $Z$-intercept equal to $b$ ($b \approx 1$ for $K_\alpha$).

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, voltage-dependence, characteristic-threshold]
- **Source:** lesson-spectrum

**Front:**
**Trap / Common Mistake:** An X-ray tube voltage $V$ is raised from $20\text{ kV}$ to $50\text{ kV}$. A student states that the wavelengths of the target's characteristic $K_\alpha$ peaks will decrease because higher voltage gives electrons more energy. Evaluate this statement.

**Hint:**
Does the energy required to eject a $K$-shell electron depend on tube voltage or target binding energy?

**Solution:**
**Answer:** The statement is false regarding the characteristic wavelengths. While increasing voltage decreases $\lambda_{\min}$ of the continuous spectrum, the characteristic peak wavelengths depend *only* on the target atomic energy levels ($Z$) and remain strictly fixed once the tube voltage exceeds the excitation threshold.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [spectrum-diagram, bremsstrahlung, characteristic-peaks]
- **Source:** lesson-spectrum
- **Asset:** assets/continuous-xray-spectrum.webp

**Front:**
Referring to the X-ray intensity spectrum diagram (`assets/continuous-xray-spectrum.webp`), explain the dual nature of the spectral curve (continuous background vs sharp spikes).

**Hint:**
Identify what causes the smooth rolling curve versus the abrupt vertical peaks.

**Solution:**
**Answer:**
1. The smooth continuous curve (bremsstrahlung) is produced by random deceleration of electrons in nuclear Coulomb fields, bounded by cut-off $\lambda_{\min}$.
2. The sharp vertical spikes superimposing the curve are characteristic X-ray line emissions resulting from discrete electron quantum jumps into inner-shell vacancies.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [transition-diagram, energy-levels, k-l-m-series]
- **Source:** lesson-mechanism
- **Asset:** assets/characteristic-xray-transitions.webp

**Front:**
Based on the X-ray atomic energy level and transition diagram (`assets/characteristic-xray-transitions.webp`), identify which transition produces the $K_\beta$ line and explain the origin of the $K, L, M$ shell labeling.

**Hint:**
Look at principal quantum numbers $n=1, 2, 3$ and their corresponding shell letter designations.

**Solution:**
**Answer:**
1. Shells are labeled $K ($n=1$), $L ($n=2$), $M ($n=3$), etc.
2. The $K_\beta$ line corresponds to an electron dropping from the $M$-shell ($n=3$) down to the $K$-shell vacancy ($n=1$).

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, moseley-slope-ratio, bohr-theory]
- **Source:** lesson-quiz

**Front:**
Find the ratio $\frac{a_{K_\beta}}{a_{K_\alpha}}$ of Moseley's slope constant $a$ for the $K_\beta$ transition compared to the $K_\alpha$ transition.

**Hint:**
Use $a = \sqrt{cR\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)}$ for $K_\alpha$ ($1,2$) and $K_\beta$ ($1,3$).

**Solution:**
**Answer:**
1. For $K_\alpha$ ($n_1=1, n_2=2$): $\frac{1}{1^2} - \frac{1}{2^2} = \frac{3}{4}$.
2. For $K_\beta$ ($n_1=1, n_2=3$): $\frac{1}{1^2} - \frac{1}{3^2} = \frac{8}{9}$.
3. Ratio $\frac{a_{K_\beta}}{a_{K_\alpha}} = \sqrt{\frac{8/9}{3/4}} = \sqrt{\frac{32}{27}}$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-practice, screening-constant, wavelength-ratio]
- **Source:** lesson-quiz

**Front:**
For a certain characteristic X-ray series, element 1 ($Z_1 = 32$) emits a line at $\lambda_1$ and element 2 ($Z_2 = 22$) emits the same line at $\lambda_2$. If $\frac{\lambda_2}{\lambda_1} = \frac{9}{4}$, determine the screening constant $b$.

**Hint:**
Use $\sqrt{\frac{\lambda_2}{\lambda_1}} = \frac{Z_1 - b}{Z_2 - b}$ and substitute $\sqrt{\frac{9}{4}} = \frac{3}{2}$.

**Solution:**
**Answer:**
1. Set up equation: $\sqrt{\frac{9}{4}} = \frac{3}{2} = \frac{32 - b}{22 - b}$.
2. Cross-multiply: $3(22 - b) = 2(32 - b) \implies 66 - 3b = 64 - 2b$.
3. Solve for $b$: $66 - 64 = 3b - 2b \implies b = 2$.

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [screening-constant, effective-nuclear-charge, multi-electron-atoms]
- **Source:** lesson-moseley

**Front:**
What physical phenomenon does the screening constant $b$ account for in Moseley's law $\sqrt{\nu} = a(Z - b)$?

**Hint:**
Consider how other electrons in inner shells affect the electrostatic pull experienced by an outer electron jumping inward.

**Solution:**
**Answer:** The screening constant $b$ accounts for the electrostatic repulsion and shielding effect of surrounding core electrons, which partially neutralize the nuclear charge $+Ze$ so that inner-shell electrons experience an effective nuclear charge of $(Z - b)e$.

---

## Card 20
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [minimum-wavelength, accelerating-voltage, continuous-spectrum]
- **Source:** lesson-intro

**Front:**
State the formula for the cut-off (minimum) wavelength $\lambda_{\min}$ of the continuous X-ray spectrum in terms of accelerating voltage $V$, Planck constant $h$, speed of light $c$, and electronic charge $e$.

**Hint:**
Equate the maximum kinetic energy of the striking electron ($eV$) to the maximum photon energy ($hc/\lambda_{\min}$).

**Solution:**
**Answer:** $\lambda_{\min} = \frac{hc}{eV}$, representing the shortest wavelength produced when an incident electron converts its entire kinetic energy $eV$ into a single bremsstrahlung photon.
