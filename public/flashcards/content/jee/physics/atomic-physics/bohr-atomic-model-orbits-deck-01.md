---
deckId: "jee-physics-atomic-physics-bohr-atomic-model-orbits-deck-01"
lessonId: "jee-physics-atomic-physics-bohr-atomic-model-orbits"
title: "Bohr Atomic Model and Hydrogen-Like Orbits - Deck 1"
subject: "Physics"
chapter: "Atomic Physics"
description: "Core concepts, foundational postulates, orbital radius, orbital speed, and energy levels in Bohr's atomic model."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [bohr-model, stationary-orbits, fundamentals]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** What are stationary orbits in the context of Bohr's atomic model?
**Hint:** Think about why classical electrodynamics predicts atomic collapse and how Bohr resolved it regarding radiation emission.
**Solution:**
**Answer:** Permitted circular orbits around the nucleus in which an electron moves without continuously emitting electromagnetic radiation, thereby ensuring atomic stability.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [bohr-model, frequency-condition, transitions]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** State Bohr's second postulate (frequency condition) for atomic transitions.
**Hint:** Relate the energy difference between two stationary orbits to the frequency of the emitted or absorbed photon.
**Solution:**
**Answer:** An atom emits or absorbs radiation only when an electron jumps between two stationary orbits, with the photon frequency $\nu$ given by $h\nu = E_2 - E_1$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [bohr-model, quantization, angular-momentum]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** What condition does Bohr's third postulate impose on the orbital angular momentum of an electron?
**Hint:** It states that angular momentum is restricted to discrete integral multiples of a fundamental constant combination.
**Solution:**
**Answer:** The orbital angular momentum $L = mvr$ must be an integral multiple of $\frac{h}{2\pi}$, expressed as $m v_n r_n = \frac{n h}{2\pi}$ where $n = 1, 2, 3, \dots$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [bohr-model, orbital-radius, scaling]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** How does the radius $r_n$ of the $n$-th stationary orbit in a hydrogen atom scale with the principal quantum number $n$?
**Hint:** Combine centripetal force balance $\frac{mv^2}{r} = \frac{e^2}{4\pi\varepsilon_0 r^2}$ with $mvr = \frac{nh}{2\pi}$.
**Solution:**
**Answer:** $r_n = n^2 a_0$, where $a_0 = \frac{\varepsilon_0 h^2}{\pi m e^2} \approx 0.529\text{ \AA}$ is the Bohr radius, so $r_n \propto n^2$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [bohr-model, orbital-speed, scaling]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** What is the formula for the orbital speed $v_n$ of an electron in the $n$-th Bohr orbit of hydrogen, and how does it scale with $n$?
**Hint:** Substitute the radius expression $r_n$ back into $v_n = \frac{nh}{2\pi m r_n}$.
**Solution:**
**Answer:** $v_n = \frac{e^2}{2\varepsilon_0 n h} = \frac{v_1}{n}$, where $v_1 \approx 2.19 \times 10^6\text{ m/s}$, showing that $v_n \propto \frac{1}{n}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [bohr-model, energy-levels, total-energy]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** Write the general formula for the total mechanical energy $E_n$ of an electron in the $n$-th Bohr orbit of a hydrogen atom.
**Hint:** Sum kinetic energy $K_n = \frac{m e^4}{8\varepsilon_0^2 n^2 h^2}$ and potential energy $U_n = -\frac{m e^4}{4\varepsilon_0^2 n^2 h^2}$.
**Solution:**
**Answer:** $E_n = -\frac{m e^4}{8\varepsilon_0^2 n^2 h^2} = \frac{E_1}{n^2} = -\frac{13.6}{n^2}\text{ eV}$, where $E_1 = -13.6\text{ eV}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [bohr-model, radius-derivation, centripetal-force]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** Outline the key algebraic steps used to derive the expression for the orbital radius $r_n$ in a hydrogen atom.
**Hint:** Express $v$ from $mvr = \frac{nh}{2\pi}$ and substitute it into $\frac{mv^2}{r} = \frac{1}{4\pi\varepsilon_0}\frac{e^2}{r^2}$.
**Solution:**
**Answer:** 
1. Substitute $v = \frac{nh}{2\pi mr}$ into the centripetal force equation $\frac{mv^2}{r} = \frac{e^2}{4\pi\varepsilon_0 r^2}$.
2. Simplify to get $\frac{n^2 h^2}{4\pi^2 m r^3} = \frac{e^2}{4\pi\varepsilon_0 r^2}$.
3. Solve for $r$ to obtain $r_n = \frac{\varepsilon_0 n^2 h^2}{\pi m e^2}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [bohr-model, energy-relations, kinetic-potential]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** Derive the precise quantitative relationships between kinetic energy $K_n$, potential energy $U_n$, and total energy $E_n$ in the $n$-th Bohr orbit (assuming $U_\infty = 0$).
**Hint:** Use $K_n = \frac{1}{2}\frac{ke^2}{r_n}$ and $U_n = -\frac{ke^2}{r_n}$ derived from centripetal force balance.
**Solution:**
**Answer:**
1. Centripetal balance gives $mv_n^2/r_n = k e^2 / r_n^2$, so $K_n = \frac{1}{2}mv_n^2 = \frac{ke^2}{2r_n}$.
2. Potential energy is $U_n = -\frac{ke^2}{r_n} = -2K_n$.
3. Total energy $E_n = K_n + U_n = K_n - 2K_n = -K_n$, yielding $K_n = -E_n$ and $U_n = 2E_n$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hydrogen-like, atomic-number, scaling]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** How do the radius $r_n$, speed $v_n$, and total energy $E_n$ scale for a hydrogen-like ion with atomic number $Z$?
**Hint:** Replace $e^2$ with $Ze^2$ in the electrostatic force term $\frac{1}{4\pi\varepsilon_0}\frac{(Ze)(e)}{r^2}$.
**Solution:**
**Answer:** 
1. Radius: $r_n = \frac{n^2}{Z} a_0 \propto \frac{n^2}{Z}$.
2. Speed: $v_n = \frac{Z}{n} v_1 \propto \frac{Z}{n}$.
3. Energy: $E_n = -13.6 \frac{Z^2}{n^2}\text{ eV} \propto \frac{Z^2}{n^2}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hydrogen-like, helium-ion, calculations]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** What is the ground-state ($n = 1$) total energy of a singly ionized helium atom ($\text{He}^+$, $Z = 2$)?
**Hint:** Use the hydrogen-like energy scaling formula $E_1 = -13.6 \frac{Z^2}{n^2}\text{ eV}$.
**Solution:**
**Answer:** 
1. Substitute $Z = 2$ and $n = 1$ into $E_1 = -13.6 \frac{Z^2}{n^2}$.
2. $E_1 = -13.6 \times \frac{2^2}{1^2} = -13.6 \times 4 = -54.4\text{ eV}$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [bohr-model, rutherford-model, stability]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** Compare how Rutherford's classical model and Bohr's model explain atomic stability and spectral emission.
**Hint:** Consider classical electromagnetic radiation by accelerating charges versus stationary orbits and discrete transitions.
**Solution:**
**Answer:**
1. Rutherford: Accelerating electrons must continuously radiate energy, spiraling into the nucleus and producing continuous spectra.
2. Bohr: Stationary orbits do not radiate energy (stability), and radiation occurs only during discrete quantum jumps ($h\nu = E_2 - E_1$), producing line spectra.

---

## Card 12
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [energy-states, ground-state, excited-states]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** What is the physical distinction between the ground state and excited states of a hydrogen atom in terms of quantum number $n$ and total energy?
**Hint:** Look at $n = 1$ versus $n > 1$ and the magnitude/sign of $E_n$.
**Solution:**
**Answer:**
1. Ground state ($n = 1$): Lowest energy state ($E_1 = -13.6\text{ eV}$), most tightly bound.
2. Excited states ($n \ge 2$): Higher principal quantum numbers, less negative energy (e.g., $E_2 = -3.40\text{ eV}$), less tightly bound.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, exotic-atoms, mass-dependence]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** Why is it incorrect to directly apply $r_n = n^2 a_0$ and $E_n = -\frac{13.6}{n^2}\text{ eV}$ to an exotic atom like positronium or a $\mu$-meson atom?
**Hint:** Inspect whether the mass of the orbiting particle appears in the denominator of radius and numerator of energy.
**Solution:**
**Answer:**
1. The formulas $a_0$ and $E_1$ contain the electron mass $m_e$.
2. For exotic systems with different reduced mass or particle mass $m \neq m_e$, radius scales as $r_n \propto \frac{1}{m}$ and energy scales as $E_n \propto m$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, potential-energy, zero-reference]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** If a problem redefines the potential energy zero such that $U_1 = 0$ in the ground state, does the standard relation $K_n = -E_n$ still hold? Explain.
**Hint:** Remember that kinetic energy $K_n$ depends only on speed, whereas total energy $E_n = K_n + U_n$.
**Solution:**
**Answer:**
1. No, $K_n = -E_n$ holds strictly when $U_\infty = 0$.
2. Shifting $U_1$ to $0$ adds a constant positive offset to $U_n$ and $E_n$, while kinetic energy $K_n$ remains unchanged, breaking $K_n = -E_n$ while preserving transition energies ($E_2 - E_1$).

---

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [bohr-model, orbits, visualization]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md
- **Asset:** assets/bohr-atom-model.webp

**Front:** What physical process is illustrated when an electron transitions between concentric circular orbits in the Bohr model diagram?
**Hint:** Look at Postulate 2 regarding energy difference and photon emission/absorption.
**Solution:**
**Answer:** The emission or absorption of a photon of energy $h\nu = E_2 - E_1$ when an electron jumps between discrete stationary orbits.

---

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, orbital-speed, helium-ion]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.quiz.json

**Front:** Calculate the orbital speed of an electron in the $n = 2$ orbit of a singly ionized helium atom ($\text{He}^+$, $Z = 2$), given hydrogen ground speed $v_1 = 2.19 \times 10^6\text{ m/s}$.
**Hint:** Apply the scaling formula $v_n = \frac{Z}{n} v_1$.
**Solution:**
**Answer:**
1. Substitute $Z = 2$ and $n = 2$ into $v_n = \frac{Z}{n} v_1$.
2. $v_2 = \frac{2}{2} v_1 = v_1 = 2.19 \times 10^6\text{ m/s}$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [bohr-radius, fundamental-constant, scale]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** What is the physical significance of the Bohr radius $a_0$, and what is its approximate numerical value?
**Hint:** It represents the radius of the innermost permitted orbit ($n = 1$) in a standard hydrogen atom.
**Solution:**
**Answer:** 
1. Significance: The radius of the ground-state ($n = 1$) orbit of a hydrogen atom.
2. Value: $a_0 = \frac{\varepsilon_0 h^2}{\pi m e^2} \approx 0.529 \times 10^{-10}\text{ m} = 0.529\text{ \AA}$.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [centripetal-force, electrostatic, force-balance]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** Write the centripetal force balance equation equating electrostatic attraction to centripetal force for a hydrogen-like atom with nuclear charge $+Ze$.
**Hint:** Centripetal force $\frac{mv^2}{r}$ equals Coulomb force $\frac{1}{4\pi\varepsilon_0}\frac{(Ze)(e)}{r^2}$.
**Solution:**
**Answer:** 
$$\frac{m v_n^2}{r_n} = \frac{1}{4\pi\varepsilon_0} \frac{Z e^2}{r_n^2}$$

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [mu-meson, exotic-atom, radius-scaling]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.md

**Front:** If a $\mu$-meson of mass $m = 208\,m_e$ orbits a nucleus of charge $+3e$, how does its radius scale compared to a standard hydrogen Bohr radius $a_0$?
**Hint:** Substitute $Z = 3$ and $m = 208\,m_e$ into $r_n = \frac{n^2 h^2 \varepsilon_0}{\pi m Z e^2}$.
**Solution:**
**Answer:**
1. Using $r = \frac{n^2 h^2 \varepsilon_0}{\pi m Z e^2}$ with $Z = 3$ and $m = 208\,m_e$:
2. $r_n = \frac{n^2}{3 \times 208} a_0 = \frac{n^2}{624} a_0$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, exotic-atom, quantum-number]
- **Source:** public/openlearn/content/jee/physics/atomic-physics/bohr-atomic-model-orbits.quiz.json

**Front:** A $\mu$-meson (mass $208\,m_e$, charge $-e$) orbits a $+3e$ nucleus. For what principal quantum number $n$ is its orbit radius equal to the first Bohr radius of hydrogen ($a_0$)?
**Hint:** Set the exotic radius expression equal to $a_0$ and solve for $n^2$.
**Solution:**
**Answer:**
1. Set $\frac{n^2}{624} a_0 = a_0$.
2. $n^2 = 624 \implies n = \sqrt{624} \approx 25$.
