---
deckId: "jee-physics-waves-and-sound-vibrations-of-stretched-strings-and-sonometer-deck-01"
lessonId: "jee-physics-waves-and-sound-vibrations-of-stretched-strings-and-sonometer"
title: "Vibrations of Stretched Strings and Sonometer Flashcards Deck 1"
subject: "Physics"
chapter: "Waves and Sound"
description: "Master foundational concepts, formulas, derivations, applications, comparisons, traps, and diagrams for vibrations of stretched strings and sonometer experiments."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [standing-waves, boundary-conditions, strings]
- **Source:** lesson notes ("Boundary Conditions for Standing Waves on a String")

**Front:** Why must both ends of a stretched string rigidly clamped at both supports always act as permanent nodes in any standing wave pattern?

**Hint:** Think about the transverse displacement capability of a rigid clamp or fixed support.

**Solution:**
**Answer:** A rigid clamp or support cannot move transversely. Because the displacement at the fixed boundaries must remain zero at all times by physical constraint, both ends form permanent nodes.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [fundamental-frequency, wave-speed, strings]
- **Source:** lesson notes ("Fundamental Mode (First Harmonic)")

**Front:** What is the general expression for the fundamental frequency ($f_1$) of a stretched string of length $L$, tension $T$, and linear mass density $\mu$?

**Hint:** Relate wave speed $v = \sqrt{T/\mu}$ to the fundamental wavelength $\lambda_1 = 2L$.

**Solution:**
**Answer:** 
$$f_1 = \frac{v}{2L} = \frac{1}{2L}\sqrt{\frac{T}{\mu}}$$
where $L$ is string length, $T$ is tension, and $\mu$ is mass per unit length.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [normal-modes, wavelength, harmonic-series]
- **Source:** lesson notes ("Generalizing to the $n$th Harmonic")

**Front:** Derive the frequency formula $f_n = \frac{nv}{2L}$ for the $n$th harmonic of a string of length $L$ fixed at both ends.

**Hint:** Equate the length $L$ to an integer number $n$ of half-wavelengths ($\lambda_n/2$).

**Solution:**
**Answer:** 
1. Since both ends are nodes and consecutive nodes are separated by $\lambda_n/2$, $n$ loops fit into length $L$: \( L = n\frac{\lambda_n}{2} \implies \lambda_n = \frac{2L}{n} \).
2. Using wave frequency relation \( f_n = \frac{v}{\lambda_n} \), substitute $\lambda_n$: \( f_n = \frac{n v}{2L} \).

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mersennes-laws, tension, frequency]
- **Source:** lesson notes ("Mersenne's Laws of Vibrating Strings and Sonometer Forms")

**Front:** If the tension in a sonometer wire is increased by $21\%$ while keeping its length and linear mass density constant, by what percentage does its fundamental frequency increase?

**Hint:** Use Mersenne's law relating frequency to tension ($f \propto \sqrt{T}$).

**Solution:**
**Answer:** 
1. Frequency law: \( f \propto \sqrt{T} \), so \( \frac{f_2}{f_1} = \sqrt{\frac{1.21T}{T}} = 1.1 \).
2. Percentage increase is \( \frac{f_2 - f_1}{f_1} \times 100\% = (1.1 - 1) \times 100\% = 10\% \).

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [harmonic-series, fixed-fixed, open-open]
- **Source:** lesson notes ("Summary of Normal Modes for a Fixed-End String")

**Front:** Compare the harmonic spectrum of a stretched string fixed at both ends with that of an open-open organ pipe. Do both support a full harmonic series ($f, 2f, 3f, \dots$)?

**Hint:** Examine the boundary conditions and standing wave wavelength expressions for both systems.

**Solution:**
**Answer:** 
1. **Fixed-fixed string:** Supports complete harmonic series \( f_n = nf \) ($n = 1, 2, 3, \dots$).
2. **Open-open organ pipe:** Also supports complete harmonic series \( f_n = nf \) because open ends act as displacement antinodes, yielding identical wavelength spacing $\lambda_n = 2L/n$.

---

## Card 6
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [nodes, antinodes, overtones, conceptual-trap]
- **Source:** lesson notes & quiz question 1 (`vss-1`)

**Front:** A student claims that for a string vibrating in its second overtone, there are $2$ nodes and $3$ antinodes. Identify and correct the error in this statement.

**Hint:** Remember that overtone number is one less than harmonic number for fixed-fixed strings, and nodes equal loops plus one.

**Solution:**
**Answer:** 
1. **Error:** The student confused loops (antinodes) with the overtone index.
2. **Correction:** Second overtone = third harmonic ($n = 3$). Thus, there are $3$ loops (antinodes) and $n + 1 = 4$ total nodes (including fixed ends).

---

## Card 7
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [standing-waves, boundary-conditions, visualization]
- **Source:** lesson notes ("Fixed-Fixed vs. Fixed-Free Ends" and figures)

**Front:** How do the boundary conditions and wavelength formulas differ between a string fixed at both ends versus a string fixed at one end and free at the other?

**Hint:** Consider whether the free end is a node or an antinode.

**Solution:**
**Answer:** 
1. **Both ends fixed:** Both are nodes; \( L = n\frac{\lambda}{2} \) ($\lambda_n = 2L/n$, $n = 1, 2, 3, \dots$).
2. **One end fixed, one free:** Fixed end is node, free end is antinode; \( L = (2n-1)\frac{\lambda}{4} \) ($n = 1, 2, 3, \dots$, odd harmonics only).
- **Asset:** assets/fixed-free-resonance.webp

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [sonometer, experimental-setup, resonance]
- **Source:** lesson notes ("Introduction")

**Front:** What is the primary physical principle utilized in a laboratory sonometer to determine the frequency of an unknown tuning fork or the tension in a wire?

**Hint:** Think about matching driving frequency with natural frequencies.

**Solution:**
**Answer:** 
Resonance. When the vibrating tuning fork is placed on the sonometer box, the length of the wire is adjusted until its natural frequency matches the fork's frequency, causing maximum vibration amplitude and paper rider ejection.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [radius, density, frequency-formula]
- **Source:** lesson notes ("Useful Alternate Forms for Sonometer Problems")

**Front:** Write the fundamental frequency formula of a cylindrical sonometer wire in terms of its length $L$, radius $r$, tension $T$, and material density $\rho$.

**Hint:** Substitute linear mass density $\mu = \pi r^2 \rho$ into the standard frequency formula.

**Solution:**
**Answer:** 
Since mass per unit length \( \mu = \text{Area} \times \text{density} = \pi r^2 \rho \):
$$f = \frac{1}{2Lr}\sqrt{\frac{T}{\pi \rho}}$$

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [composite-strings, joint-node, frequency-matching]
- **Source:** lesson notes ("Composite Strings (Two Wires Joined in Series)")

**Front:** Two wires of linear mass densities $\mu_1$ and $\mu_2$ are joined under tension $T$. State the condition and relation for the lowest common fundamental frequency $f_C$ when the joint acts as a node.

**Hint:** Each section vibrates with its own integer loop count $n_1$ and $n_2$ at the same frequency.

**Solution:**
**Answer:** 
1. Equating frequencies at the joint: \( f_C = n_1 f_1 = n_2 f_2 \).
2. Thus \( \frac{n_1}{n_2} = \frac{f_2}{f_1} = \frac{L_1}{L_2}\sqrt{\frac{\mu_2}{\mu_1}} \). For the lowest frequency, $n_1$ and $n_2$ are reduced coprime integers.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [amplitude-distribution, wave-equation, node-spacing]
- **Source:** lesson notes & quiz question 6 (`vss-6`)

**Front:** A string of length $120\text{ cm}$ has standing waves where consecutive points of amplitude $2\text{ mm}$ are separated by $15\text{ cm}$. Find the wavelength $\lambda$.

**Hint:** Four adjacent points of equal amplitude in a standing wave span one full wavelength $\lambda$.

**Solution:**
**Answer:** 
1. Adjacent equal-amplitude separation is \( \frac{\lambda}{4} = 15\text{ cm} \).
2. Therefore, wavelength \( \lambda = 4 \times 15\text{ cm} = 60\text{ cm} \).

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [mersennes-laws, length-vs-tension, frequency]
- **Source:** lesson notes ("Mersenne's Laws of Vibrating Strings and Sonometer Forms")

**Front:** Compare how doubling the length $L$ versus doubling the tension $T$ affects the fundamental frequency $f$ of a stretched string.

**Hint:** Examine the exponents of $L$ and $T$ in \( f = \frac{1}{2L}\sqrt{\frac{T}{\mu}} \).

**Solution:**
**Answer:** 
1. **Doubling length:** Frequency halves (\( f \propto 1/L \)).
2. **Doubling tension:** Frequency increases by a factor of $\sqrt{2} \approx 1.414$ (\( f \propto \sqrt{T} \)).

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [mass-density, radius, cross-section, trap]
- **Source:** lesson notes & quiz question 2 (`vss-2`)

**Front:** If a wire is replaced by another of the *same material and length* but twice the radius, does the linear mass density $\mu$ double or quadruple? How does frequency change?

**Hint:** Linear mass density is proportional to cross-sectional area ($\pi r^2$).

**Solution:**
**Answer:** 
1. Cross-sectional area scales as \( r^2 \), so doubling radius quadruples mass per unit length ($\mu' = 4\mu$).
2. Frequency \( f \propto 1/r \), so doubling radius **halves** the fundamental frequency (not one-fourth of area directly).

---

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [harmonics, overtones, terminology]
- **Source:** lesson notes ("Second Harmonic (First Overtone)" and summary table)

**Front:** What is the relationship between the harmonic number $n$ and the overtone label for a stretched string fixed at both ends?

**Hint:** Count how many overtones exist before the second harmonic.

**Solution:**
**Answer:** 
For a fixed-fixed string, the $n$th harmonic corresponds to the $(n - 1)$th overtone. (e.g., 1st overtone = 2nd harmonic; 2nd overtone = 3rd harmonic).

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [total-mass, sonometer, formulas]
- **Source:** lesson notes ("Useful Alternate Forms for Sonometer Problems")

**Front:** Write the fundamental frequency formula of a sonometer wire of length $L$ and total mass $M$ under tension $T$.

**Hint:** Substitute linear mass density $\mu = M/L$ into \( f = \frac{1}{2L}\sqrt{\frac{T}{\mu}} \).

**Solution:**
**Answer:** 
$$f = \frac{1}{2}\sqrt{\frac{T}{ML}}$$
derived by replacing \( \mu \) with \( M/L \) in the standard formula.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [sonometer-experiment, tuning-fork, frequency-calculation]
- **Source:** worked example 1 in lesson notes

**Front:** A sonometer wire's fundamental frequency is $30\text{ Hz}$ at tension $T$. If tension is increased by $44\%$, what is the new frequency?

**Hint:** Use \( f' = f\sqrt{1 + \frac{\Delta T}{T}} \).

**Solution:**
**Answer:** 
1. New tension \( T' = 1.44T \).
2. New frequency \( f' = 30 \times \sqrt{1.44} = 30 \times 1.2 = 36\text{ Hz} \).

---

## Card 17
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [nodes, antinodes, standing-waves, string-modes]
- **Source:** lesson notes ("Summary of Normal Modes for a Fixed-End String")

**Front:** For a string vibrating in the $n$th harmonic, state the exact algebraic formulas for the number of loops, total nodes, and wavelength in terms of length $L$ and $n$.

**Hint:** Review the normal modes summary table in the lesson notes.

**Solution:**
**Answer:** 
1. **Loops (antinodes):** $n$
2. **Total nodes (including ends):** $n + 1$
3. **Wavelength:** \( \lambda_n = \frac{2L}{n} \)

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [composite-strings, common-frequency, trap]
- **Source:** lesson notes ("Composite Strings (Two Wires Joined in Series)")

**Front:** When two strings of different linear mass densities are joined and made to vibrate with the joint as a node, do they vibrate at different frequencies or a single common frequency?

**Hint:** Think about continuity and mechanical coupling at the joint.

**Solution:**
**Answer:** 
They vibrate at a **single common frequency** $f_C$, but each section maintains its own independent wave speed ($v_1, v_2$) and loop count ($n_1, n_2$).

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [standing-waves, harmonics, visualization]
- **Source:** lesson notes ("Normal Modes of a String Fixed at Both Ends")

**Front:** Describe the appearance and node-antinode count of the third harmonic (second overtone) of a stretched string fixed at both ends.

**Hint:** How many segments or loops span length $L$?

**Solution:**
**Answer:** 
1. It consists of **3 equal loops** (3 antinodes) and **4 nodes** (2 at ends, 2 internal).
2. Wavelength is \( \lambda_3 = \frac{2L}{3} \), and frequency is \( f_3 = 3f_1 \).
- **Asset:** assets/harmonic-partials-strings-svg.webp

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, harmonics, tension, frequency]
- **Source:** based on lesson quiz question `vss-3`

**Front:** If a sonometer wire's fundamental frequency is $30\text{ Hz}$ and its length is increased by $20\%$ at constant tension, what is its new fundamental frequency?

**Hint:** Use inverse proportionality between frequency and length at constant tension ($f \propto 1/L$).

**Solution:**
**Answer:** 
1. \( f'' = \frac{f}{1 + \frac{\Delta L}{L}} = \frac{30}{1.20} \).
2. New frequency \( f'' = 25\text{ Hz} \).
