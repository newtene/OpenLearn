---
deckId: "jee-physics-atomic-physics-excitation-ionisation-energy-levels-deck-01"
lessonId: "jee-physics-atomic-physics-excitation-ionisation-energy-levels"
title: "Excitation, Ionisation, and Energy Levels"
subject: "Physics"
chapter: "Atomic Physics"
description: "Core flashcards covering definitions, formulas, derivations, applications, comparisons, traps, diagram analysis, and quiz practice for atomic excitation and ionisation."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ground-state, atomic-physics, energy-levels]
- **Source:** lesson notes / Core Definitions

**Front:**
What is the physical meaning of the **ground state** of an atom, and what is its principal quantum number?

**Hint:**
Think of the most stable, lowest-energy configuration of bound electrons in an atom.

**Solution:**
**Answer:**
1. The **ground state** is the lowest energy, most stable state of an atom or ion.
2. It corresponds to the principal quantum number $n = 1$.
3. For single-electron systems, its energy is given by $E_1 = -13.6\,Z^2\text{ eV}$, where the negative sign signifies a bound system.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [excited-state, quantum-number, atomic-physics]
- **Source:** lesson notes / Core Definitions

**Asset:** content/jee/chemistry/structure-of-atom/assets/hydrogen-energy-levels.webp

**Front:**
How are excited states numbered relative to the principal quantum number $n$, and what principal quantum number represents the **second excited state**?

**Hint:**
Remember that the ground state is $n = 1$, so excited states begin above $n = 1$.

**Solution:**
**Answer:**
1. Any allowed energy state of an atom other than the ground state ($n > 1$) is an **excited state**.
2. The $n_0$-th excited state corresponds to the principal quantum number $n = n_0 + 1$.
3. Therefore, the second excited state corresponds to $n = 2 + 1 = 3$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ionisation-energy, ionisation-potential, atomic-physics]
- **Source:** lesson notes / Core Definitions

**Front:**
Distinguish clearly between **ionisation energy** and **ionisation potential** for a single-electron atom.

**Hint:**
One is measured in electron-volts ($\text{eV}$) and the other in volts ($\text{V}$) via accelerated electrons.

**Solution:**
**Answer:**
1. **Ionisation energy (I.E.):** The minimum energy required to completely remove an electron from the ground state ($n = 1$) to infinity ($n = \infty$), equal to $13.6\,Z^2\text{ eV}$.
2. **Ionisation potential (I.P.):** The potential difference through which a free electron must be accelerated from rest so its kinetic energy equals the ionisation energy ($\text{I.P.} = \frac{\text{I.E.}}{e}$).
3. Numerically, I.P. in volts has the exact same value as I.E. in electron-volts.

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [excitation-energy, excitation-potential, atomic-physics]
- **Source:** lesson notes / Core Definitions

**Front:**
Define **excitation energy** and **excitation potential** for an atomic state $n$.

**Hint:**
Unlike ionisation, the electron is not removed from the atom but promoted to a higher bound orbit.

**Solution:**
**Answer:**
1. **Excitation energy:** The energy required to promote an electron from the ground state ($n = 1$) to a specific higher excited state ($n$), given by $\Delta E_{n,1} = E_n - E_1$.
2. **Excitation potential:** The accelerating potential $V$ needed for a free electron to gain kinetic energy $K = eV$ exactly equal to that excitation energy ($\text{Excitation Potential} = \frac{\Delta E_{n,1}}{e}$).

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [energy-levels, bohr-model, hydrogen-atom]
- **Source:** lesson notes / Prerequisites & Core Definitions

**Front:**
State the formula for the allowed energy $E_n$ of the $n$-th orbit in a single-electron (hydrogen-like) atom of atomic number $Z$.

**Hint:**
It scales inversely with $n^2$ and directly with $Z^2$, carrying an overall negative sign.

**Solution:**
**Answer:**
1. Formula: 
$$
E_n = -\frac{13.6\,Z^2}{n^2}\text{ eV}
$$
2. Here, $Z$ is the atomic number and $n = 1, 2, 3, \dots$ is the principal quantum number.
3. The negative sign indicates the electron is bound to the nucleus.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ionisation-energy, formula, atomic-number]
- **Source:** lesson notes / Core Definitions

**Front:**
Write the exact expression for the ionisation energy of any single-electron ion in terms of its atomic number $Z$, and compute it for $\text{He}^+$ ($\text{Z} = 2$).

**Hint:**
Substitute $n = 1$ and $n = \infty$ into the Bohr energy expression.

**Solution:**
**Answer:**
1. Expression: 
$$
\text{I.E.} = E_\infty - E_1 = 0 - \left(-\frac{13.6\,Z^2}{1^2}\right) = 13.6\,Z^2\text{ eV}
$$
2. For $\text{He}^+$ ($Z = 2$): 
$$
\text{I.E.} = 13.6 \times (2)^2 = 13.6 \times 4 = 54.4\text{ eV}
$$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [photon-wavelength, hc, energy-gap]
- **Source:** lesson notes / Prerequisites & Example 2

**Front:**
What is the convenient formula relating the wavelength $\lambda$ (in Angstroms) of an emitted or absorbed photon to the transition energy $\Delta E$ (in eV), using $hc \approx 12400\text{ eV}\cdot\text{\AA}$?

**Hint:**
Derived from $E = \frac{hc}{\lambda}$.

**Solution:**
**Answer:**
1. Formula: 
$$
\lambda = \frac{hc}{\Delta E} \approx \frac{12400}{\Delta E\text{ (in eV)}}\text{ \AA}
$$
2. This allows rapid conversion between excitation/transition energy gaps in electron-volts and corresponding photon wavelengths in Angstroms.

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [collision-mechanics, momentum-conservation, kinetic-energy]
- **Source:** lesson notes / Example 3

**Front:**
When a particle of mass $m_1$ having kinetic energy $K$ collides head-on with a stationary particle of mass $m_2$ that is free to move, what is the maximum possible kinetic energy loss (available energy $\Delta E_{\text{avail}}$) in a perfectly inelastic collision?

**Hint:**
Use conservation of linear momentum to find the common final velocity $v_f$.

**Solution:**
**Answer:**
1. By momentum conservation: $m_1 v_0 = (m_1 + m_2)v_f \implies v_f = \frac{m_1 v_0}{m_1 + m_2}$.
2. Final kinetic energy: $K_f = \frac{1}{2}(m_1 + m_2)v_f^2 = \frac{m_1}{m_1 + m_2}\left(\frac{1}{2}m_1 v_0^2\right) = \frac{m_1}{m_1 + m_2}K$.
3. Available energy for excitation: 
$$
\Delta E_{\text{avail}} = K - K_f = \left(1 - \frac{m_1}{m_1 + m_2}\right)K = \frac{m_2}{m_1 + m_2}K
$$

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [first-excitation-energy, hydrogen-atom, derivation]
- **Source:** lesson notes / Core Definitions

**Front:**
Derive the numerical value of the **first excitation energy** of a hydrogen atom ($Z = 1$) starting from the Bohr energy formula.

**Hint:**
Calculate $E_2 - E_1$ using $n = 1$ and $n = 2$.

**Solution:**
**Answer:**
1. Ground state ($n = 1$) energy: $E_1 = -\frac{13.6(1)^2}{1^2} = -13.6\text{ eV}$.
2. First excited state ($n = 2$) energy: $E_2 = -\frac{13.6(1)^2}{2^2} = -\frac{13.6}{4} = -3.4\text{ eV}$.
3. First excitation energy: 
$$
\Delta E_{2,1} = E_2 - E_1 = -3.4\text{ eV} - (-13.6\text{ eV}) = 10.2\text{ eV}
$$

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [excitation-potential, hypothetical-atom, derivation]
- **Source:** lesson notes / Example 1

**Front:**
If the first excitation potential of a hypothetical hydrogen-like atom is $15\text{ V}$, derive its ground state energy $E_0$.

**Hint:**
Set up the equation $E_2 - E_1 = 15\text{ eV}$ where $E_n = \frac{E_0}{n^2}$.

**Solution:**
**Answer:**
1. For a hydrogen-like atom, $E_n = \frac{E_0}{n^2}$. The first excited state is $n = 2$, so $E_2 = \frac{E_0}{4}$.
2. First excitation energy is $15\text{ eV}$: 
$$
E_2 - E_1 = \frac{E_0}{4} - E_0 = -\frac{3E_0}{4} = 15\text{ eV}
$$
3. Solve for $E_0$: 
$$
E_0 = -\frac{4 \times 15}{3} = -20\text{ eV}
$$

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electron-atom-collision, elastic-collision, threshold-energy]
- **Source:** lesson notes / Example 2 & Common Mistakes

**Front:**
An electron with kinetic energy $6\text{ eV}$ collides with a hydrogen atom in its ground state ($E_1 = -13.6\text{ eV}$, first excitation energy $= 10.2\text{ eV}$). Describe the nature of the collision and the final kinetic energy of the electron.

**Hint:**
Compare the incident kinetic energy with the first excitation energy gap.

**Solution:**
**Answer:**
1. The energy required for the lowest atomic transition (ground to first excited state) is $10.2\text{ eV}$.
2. Since the incident kinetic energy ($6\text{ eV}$) is less than $10.2\text{ eV}$, the electron cannot excite the atom.
3. Because atomic energy levels are quantised and no partial excitation is allowed, the collision is **purely elastic**, and the final kinetic energy of the electron remains $6\text{ eV}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [collision-inelatic, remaining-kinetic-energy, atomic-excitation]
- **Source:** lesson notes / Example 2

**Front:**
An electron with initial kinetic energy $12.5\text{ eV}$ collides with a hydrogen atom in its ground state ($E_1 = -13.6\text{ eV}, E_2 = -3.4\text{ eV}, E_3 = -1.51\text{ eV}$). What is the minimum kinetic energy the electron can have after collision?

**Hint:**
Check which excitation energy gaps are smaller than $12.5\text{ eV}$ ($n=2$ gap is $10.2\text{ eV}$, $n=3$ gap is $12.09\text{ eV}$).

**Solution:**
**Answer:**
1. Excitation energy to $n = 2$: $10.2\text{ eV}$. Excitation energy to $n = 3$: $-1.51 - (-13.6) = 12.09\text{ eV}$.
2. Since $12.5\text{ eV} > 12.09\text{ eV}$, the electron can excite the hydrogen atom to $n = 3$, transferring $12.09\text{ eV}$.
3. Minimum remaining kinetic energy: 
$$
K_{\min} = 12.5\text{ eV} - 12.09\text{ eV} = 0.41\text{ eV}
$$

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [simultaneous-excitation, simultaneous-collision, jee-level]
- **Source:** lesson notes / Example 3

**Front:**
A hydrogen atom ($m$) with kinetic energy $K$ collides head-on with a stationary $\text{He}^+$ ion ($4m$). What is the condition for both particles to reach their first excited states simultaneously?

**Hint:**
Equate the maximum available energy $\frac{4K}{5}$ to the sum of the first excitation energies of $\text{H}$ and $\text{He}^+$.

**Solution:**
**Answer:**
1. First excitation energy of $\text{H}$ ($Z = 1$): $10.2\text{ eV}$.
2. First excitation energy of $\text{He}^+$ ($Z = 2$): $10.2 \times 2^2 = 40.8\text{ eV}$. Total required $= 51.0\text{ eV}$.
3. Maximum available energy in head-on collision with mass ratio $1:4$ is $\frac{4K}{5}$.
4. Setting $\frac{4K}{5} = 51.0\text{ eV}$ yields $K = 63.75\text{ eV}$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [spectral-series, short-wavelength-limit, atomic-spectra]
- **Source:** lesson notes / Example 2

**Front:**
For a series of spectral lines terminating at principal quantum number $n = 2$, what transition yields the **short wavelength limit** (maximum energy photon)?

**Hint:**
The maximum energy drop in any spectral series occurs when the electron falls from the highest possible initial state.

**Solution:**
**Answer:**
1. The short wavelength limit ($\lambda_{\min}$) corresponds to the maximum energy difference ($\Delta E_{\max}$) for transitions ending at $n = 2$.
2. This occurs for an electron transitioning from $n = \infty$ down to $n = 2$.
3. Thus, $\Delta E = E_\infty - E_2 = 0 - E_2$, and $\lambda_{\min} = \frac{hc}{E_2}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hydrogen-he-plus-lithium-double-plus, comparison-table, energy-scaling]
- **Source:** lesson notes / Comparison of Single-Electron Systems

**Front:**
Compare the ionisation energies of $\text{H}$ ($Z = 1$), $\text{He}^+$ ($Z = 2$), and $\text{Li}^{++}$ ($Z = 3$). By what factor does ionisation energy scale when $Z$ doubles?

**Hint:**
Examine the $Z^2$ dependence in $\text{I.E.} = 13.6\,Z^2\text{ eV}$.

**Solution:**
**Answer:**
1. Ionisation energies: $\text{H} = 13.6\text{ eV}$, $\text{He}^+ = 54.4\text{ eV}$, $\text{Li}^{++} = 122.4\text{ eV}$.
2. Because $\text{I.E.} \propto Z^2$, doubling $Z$ increases the ionisation energy by a factor of $2^2 = 4$.
3. For instance, moving from $\text{H}$ ($Z=1$) to $\text{He}^+$ ($Z=2$) multiplies the ionisation energy by $4$ ($13.6 \times 4 = 54.4\text{ eV}$).

---

## Card 16
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [excitation-vs-ionisation, energy-transfer, atomic-physics]
- **Source:** lesson notes / Core Definitions

**Front:**
What is the fundamental physical difference between an **excitation** process and an **ionisation** process in an atom?

**Hint:**
Consider whether the electron remains bound to the nucleus after absorbing the energy.

**Solution:**
**Answer:**
1. **Excitation:** The electron absorbs energy and jumps to a higher bound orbit ($n > 1$), remaining bound to the nucleus.
2. **Ionisation:** The electron absorbs sufficient energy to escape the nuclear Coulomb potential entirely ($n = \infty$, total energy $\ge 0$), becoming a free electron and leaving behind a positive ion.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [quantum-number-trap, excited-state-index, common-mistakes]
- **Source:** lesson notes / Common Mistakes

**Front:**
**JEE Trap:** A student claims that the third excited state of a hydrogen atom corresponds to principal quantum number $n = 3$. Explain why this is incorrect and state the correct $n$.

**Hint:**
Remember that $n = 1$ is the ground state, not an excited state.

**Solution:**
**Answer:**
1. **Incorrect Reasoning:** Assuming the $k$-th excited state is simply $n = k$.
2. **Correct Approach:** The ground state is $n = 1$. The first excited state is $n = 2$, the second is $n = 3$, and the **third excited state** is $n = 3 + 1 = \mathbf{4}$.
3. Confusing $n=3$ with the third excited state leads to incorrect energy level calculations.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [collision-trap, momentum-conservation, common-mistakes]
- **Source:** lesson notes / Common Mistakes & Example 3

**Front:**
**JEE Trap:** When a moving atom collides with a stationary target atom to cause excitation, why is it incorrect to equate the projectile's entire initial kinetic energy $K$ directly to the sum of excitation energies?

**Hint:**
Think about what happens to macroscopic momentum when masses collide and are free to move.

**Solution:**
**Answer:**
1. **Incorrect Reasoning:** Assuming 100% of kinetic energy $K$ converts to internal excitation.
2. **Correct Approach:** Because the target particle is free to move, linear must be conserved. A fraction of kinetic energy ($K_f = \frac{m_1}{m_1+m_2}K$) must remain as kinetic energy of the center of mass post-collision.
3. Only the maximum available energy $\Delta E_{\text{avail}} = \frac{m_2}{m_1+m_2}K$ can be utilised for excitation.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [energy-level-diagram, hydrogen-spectrum, visual-analysis]
- **Source:** lesson notes / Core Definitions & Figures

**Asset:** content/jee/chemistry/structure-of-atom/assets/hydrogen-energy-levels.webp

**Front:**
Based on standard hydrogen energy level diagrams (like the provided asset), what happens to the spacing between adjacent energy levels ($\Delta E_{n, n+1}$) as the principal quantum number $n$ increases toward infinity?

**Hint:**
Examine how $E_n = -\frac{13.6}{n^2}$ changes as $n$ grows larger.

**Solution:**
**Answer:**
1. Energy levels are given by $E_n = -\frac{13.6}{n^2}\text{ eV}$.
2. The spacing between consecutive levels is $\Delta E = E_{n+1} - E_n = 13.6 \left(\frac{1}{n^2} - \frac{1}{(n+1)^2}\right)$.
3. As $n$ increases, $\frac{1}{n^2}$ decreases rapidly, so the energy levels **converge closer together**, eventually merging near $E_\infty = 0\text{ eV}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, atomic-physics, excitation-potential]
- **Source:** lesson notes / Quick Check & Quiz Bank

**Front:**
If the first excitation potential of a single-electron hydrogen-like system is $40.8\text{ V}$, calculate its exact ground state energy and identify which ion it corresponds to.

**Hint:**
First excitation energy is $-\frac{3}{4}E_1 = 40.8\text{ eV}$, giving $E_1$. Then use $E_1 = -13.6\,Z^2$.

**Solution:**
**Answer:**
1. First excitation energy $\Delta E_{2,1} = E_2 - E_1 = -\frac{3}{4}E_1 = 40.8\text{ eV}$.
2. Solving for ground state energy: $E_1 = -\frac{4}{3} \times 40.8 = -54.4\text{ eV}$.
3. Since $E_1 = -13.6\,Z^2 = -54.4\text{ eV} \implies Z^2 = 4 \implies Z = 2$, the system corresponds to a singly ionised helium ion ($\text{He}^+$).
