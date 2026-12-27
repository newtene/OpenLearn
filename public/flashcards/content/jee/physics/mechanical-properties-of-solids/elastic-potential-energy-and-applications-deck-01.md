---
deckId: "jee-physics-mechanical-properties-of-solids-elastic-potential-energy-and-applications-deck-01"
lessonId: "jee-physics-mechanical-properties-of-solids-elastic-potential-energy-and-applications"
title: "Elastic Potential Energy and Applications - Deck 1"
subject: "Physics"
chapter: "Mechanical Properties of Solids"
description: "Comprehensive flashcard deck covering definitions, spring equivalence, stress-strain energy formulas, derivations, applications, traps, and problem-solving for elastic potential energy."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** elastic-potential-energy, fundamentals
- **Source:** lesson-notes

**Front:** What is elastic potential energy (or strain energy) stored in a solid wire or rod?

**Hint:** Think about what happens when you stretch a rubber band or pull a bowstring and release it.

**Solution:**
**Answer:** The mechanical work done in deforming a solid elastic wire or rod within its elastic limit is stored inside the material as elastic potential energy. When released, this stored energy converts back into kinetic or restorative work.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** spring-analogy, formulas
- **Source:** lesson-notes

**Front:** How is a uniformly stretched wire or rod of length $\ell$, area $A$, and Young's modulus $Y$ modeled as an equivalent spring constant $k$?

**Hint:** Start with Young's modulus definition $Y = \frac{F/A}{x/\ell}$ and compare the rearranged force equation $F = kx$ to Hooke's law.

**Solution:**
**Answer:** The wire behaves like an equivalent spring with stiffness:
$$
k = \frac{AY}{\ell}
$$
where $A$ is cross-sectional area, $Y$ is Young's modulus, and $\ell$ is original length.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** strain-energy-density, definitions
- **Source:** lesson-notes

**Front:** What is **strain energy density**, and why is it particularly useful in material engineering?

**Hint:** Consider total strain energy normalized by a fundamental geometric property of the wire.

**Solution:**
**Answer:** Strain energy density is the elastic potential energy stored per unit volume of the material ($u = \frac{U}{V}$). It is useful because it depends solely on material properties ($Y$) and stress/strain state, independent of the sample's length or cross-sectional area.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** energy-density, formulas
- **Source:** lesson-notes

**Front:** What are the three standard expressions for **strain energy density** $u$ in terms of (1) Stress and $Y$, (2) Stress and Strain, and (3) $Y$ and Strain?

**Hint:** Remember $u = \frac{U}{V}$ and substitute $\text{Stress} = Y \times \text{Strain}$.

**Solution:**
**Answer:**
1. In terms of Stress and $Y$: \(u = \frac{\text{Stress}^2}{2Y}\)
2. In terms of Stress and Strain: \(u = \frac{1}{2} \times \text{Stress} \times \text{Strain}\)
3. In terms of $Y$ and Strain: \(u = \frac{1}{2} Y (\text{Strain})^2\)

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** derivation, elastic-potential-energy
- **Source:** lesson-notes

**Front:** Derive the total elastic potential energy $U$ in terms of applied force $F$, original length $\ell$, cross-sectional area $A$, and Young's modulus $Y$.

**Hint:** Use the spring energy formula $U = \frac{1}{2}kx^2$ along with the equivalent spring constant $k = \frac{AY}{\ell}$ and extension $x = \frac{F\ell}{AY}$.

**Solution:**
**Answer:**
1. Substitute $k$ and $x$ into spring energy: $U = \frac{1}{2} \left(\frac{AY}{\ell}\right) x^2$
2. Substitute $x = \frac{F\ell}{AY}$: $U = \frac{1}{2} \left(\frac{AY}{\ell}\right) \left(\frac{F\ell}{AY}\right)^2$
3. Simplify: $U = \frac{F^2 \ell}{2AY}$

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** derivation, heavy-wire
- **Source:** lesson-notes

**Front:** Derive the elastic potential energy $U$ stored in a heavy vertical wire of mass $M$, length $L$, area $A$, and Young's modulus $Y$ hanging under its own weight.

**Hint:** Take a thin slice $dx$ at distance $x$ from the bottom, find the tension $T = \frac{M}{L}xg$, integrate $dU = \frac{T^2}{2AY}dx$ from $0$ to $L$.

**Solution:**
**Answer:**
1. Tension at height $x$: $T(x) = \left(\frac{M}{L}\right) x g$
2. Elemental energy: $dU = \frac{T^2}{2AY} dx = \frac{M^2 g^2}{2 L^2 A Y} x^2 dx$
3. Integrate from $0$ to $L$: $U = \frac{M^2 g^2}{2 L^2 A Y} \left[\frac{x^3}{3}\right]_0^L = \frac{M^2 g^2 L}{6AY}$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** hanging-mass, formulas
- **Source:** lesson-notes

**Front:** A block of mass $m$ is attached to the bottom of a vertical wire $(Y, A, L)$ and comes to rest at equilibrium. What is the stored elastic potential energy $U$ in terms of $m, g, L, A, Y$?

**Hint:** At equilibrium, the tension in the wire equals $mg$, so the stress is $\frac{mg}{A}$ and volume is $AL$.

**Solution:**
**Answer:**
$$
U = \frac{m^2 g^2 L}{2AY}
$$
derived from $U = \frac{1}{2} \times \text{Stress} \times \text{Strain} \times \text{Volume} = \frac{1}{2}\left(\frac{mg}{A}\right)\left(\frac{mg}{AY}\right)(AL) = \frac{m^2 g^2 L}{2AY}$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** energy-conservation, heat-loss, applications
- **Source:** lesson-notes

**Front:** When a mass $m$ is gently attached to a vertical wire and allowed to come to rest at equilibrium, why is the stored elastic potential energy equal to *half* of the work done by gravity ($U = \frac{1}{2}W_g$)? Where does the other half go?

**Hint:** Consider the oscillation or settling of the block past the equilibrium point when released from rest.

**Solution:**
**Answer:**
1. Work done by gravity as block descends extension $\Delta L$ is $W_g = mg\Delta L = \frac{m^2 g^2 L}{AY}$.
2. Elastic energy stored at static equilibrium is $U = \frac{1}{2}W_g = \frac{m^2 g^2 L}{2AY}$.
3. The remaining half of gravitational work is dissipated as **heat** due to internal damping/viscosity as the block oscillates and settles.

---

## Card 9
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** comparison, heavy-wire, point-mass
- **Source:** lesson-notes

**Front:** Compare the elastic potential energy stored in a heavy uniform wire of mass $M$ hanging under its own weight ($U_1 = \frac{M^2 g^2 L}{6AY}$) versus a massless wire of the same parameters carrying a concentrated block of mass $M$ at its tip ($U_2 = \frac{M^2 g^2 L}{2AY}$). Which stores more energy and by what factor?

**Hint:** Compare the fractions $\frac{1}{6}$ and $\frac{1}{2}$.

**Solution:**
**Answer:**
1. The point-mass wire stores more energy.
2. Ratio $\frac{U_2}{U_1} = \frac{1/2}{1/6} = 3$.
3. The point-mass wire stores **3 times** more energy because tension is maximum ($Mg$) along the entire length of the wire, whereas tension in the heavy wire tapers linearly from $Mg$ at the top to $0$ at the bottom.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** elastic-fatigue, applications
- **Source:** lesson-notes

**Front:** What is **elastic fatigue**, and why is it the primary reason structural bridges are declared unsafe and decommissioned after decades of heavy traffic?

**Hint:** Think about microscopic structural changes caused by millions of loading and unloading cycles.

**Solution:**
**Answer:**
1. **Elastic fatigue** is the property by which the elastic strength of a material deteriorates under repeated cycles of stress and strain.
2. Over decades of traffic, microscopic slips and internal crystalline defects accumulate, reducing the material's elastic limit and safety margin, rendering old bridges unsafe.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** mountain-height, geophysics, applications
- **Source:** lesson-notes

**Front:** How do we use the concept of elastic limit to estimate the **maximum possible height of a mountain** on Earth?

**Hint:** Set up the condition that the compressive stress at the base of a mountain of height $h$ and rock density $\rho$ must not exceed the rock's elastic limit.

**Solution:**
**Answer:**
1. Base compressive stress is $\text{Stress} = h\rho g$.
2. For rock not to flow plastically, stress must stay below the elastic limit ($\approx 3 \times 10^8\text{ N/m}^2$).
3. Thus, $h < \frac{\text{Elastic Limit}}{\rho g}$. With $\rho = 3 \times 10^3\text{ kg/m}^3$ and $g = 10\text{ m/s}^2$, $h < 10\text{ km}$, which closely matches Mt. Everest ($\approx 9\text{ km}$).

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, unit-conversion, traps
- **Source:** lesson-notes

**Front:** A student calculates the cross-sectional area of a wire given as $A = 2.0\text{ mm}^2$ in SI units and writes $A = 2.0 \times 10^{-3}\text{ m}^2$. Explain why this is a trap and what the correct conversion is.

**Hint:** Remember that squaring a linear conversion factor applies the square to the exponent as well.

**Solution:**
**Answer:**
1. **The Trap:** Converted $1\text{ mm} = 10^{-3}\text{ m}$ but forgot to square the unit conversion factor for area.
2. **Correct Conversion:** $1\text{ mm} = 10^{-3}\text{ m} \implies 1\text{ mm}^2 = (10^{-3}\text{ m})^2 = 10^{-6}\text{ m}^2$.
3. Thus, $A = 2.0\text{ mm}^2 = 2.0 \times 10^{-6}\text{ m}^2$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, potential-energy, traps
- **Source:** lesson-notes

**Front:** What is the classic JEE trap when asked for the elastic potential energy stored in a vertical wire when a mass $m$ is gently placed on it and comes to rest? Why is setting $U = mg\Delta L$ incorrect?

**Hint:** Think about work done by a constant gravity force versus the variable spring-like restoring force during stretching.

**Solution:**
**Answer:**
1. **The Trap:** Setting $U = mg\Delta L = \frac{m^2 g^2 L}{AY}$.
2. **Why it's wrong:** Gravity does work $W_g = mg\Delta L$ as the mass descends, but the wire's restoring force starts at zero and increases linearly to $mg$. The average force stretching the wire is $\frac{1}{2}mg$.
3. Therefore, stored elastic energy is $U = \frac{1}{2}mg\Delta L = \frac{m^2 g^2 L}{2AY}$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** scaling, dimensions, comparison
- **Source:** lesson-notes

**Front:** Two wires of the same material ($Y$) have lengths $\ell_1$ and $\ell_2 = 2\ell_1$, and radii $r_1$ and $r_2 = 2r_1$. If both are stretched by the exact same applied force $F$, what is the ratio of their stored elastic potential energies $U_2 / U_1$?

**Hint:** Use the formula $U = \frac{F^2 \ell}{2AY}$ where $A = \pi r^2$.

**Solution:**
**Answer:**
1. Formula: $U = \frac{F^2 \ell}{2\pi r^2 Y}$
2. Ratio: $\frac{U_2}{U_1} = \left(\frac{\ell_2}{\ell_1}\right) \times \left(\frac{r_1}{r_2}\right)^2$
3. Substitute values: $\left(\frac{2\ell_1}{\ell_1}\right) \times \left(\frac{r_1}{2r_1}\right)^2 = 2 \times \frac{1}{4} = \frac{1}{2}$.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** dimensional-analysis, energy-density, formulas
- **Source:** lesson-notes

**Front:** Verify the dimensional consistency of the strain energy density formula $u = \frac{\text{Stress}^2}{2Y}$ by checking its SI units.

**Hint:** Recall that stress has units of pressure ($\text{N/m}^2$) and Young's modulus $Y$ also has units of pressure ($\text{N/m}^2$).

**Solution:**
**Answer:**
1. $\text{Unit of Stress} = [\text{N/m}^2]$
2. $\text{Unit of } Y = [\text{N/m}^2]$
3. Substituting units into $\frac{\text{Stress}^2}{Y}$: $\frac{(\text{N/m}^2)^2}{\text{N/m}^2} = \text{N/m}^2 = \text{J/m}^3$ (Energy per unit volume), which matches energy density.

---

## Card 16
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** hookes-law, spring-analogy, diagrams
- **Source:** lesson-notes

**Front:** In the physical analogy between a stretched solid wire and a helical spring, what does workspace slope of the linear force versus elongation graph ($F$ vs $x$) represent?

**Hint:** Look at Hooke's law equation $F = kx$.

**Solution:**
**Answer:**
1. Equation: $F = kx \implies \frac{F}{x} = k$.
2. The slope of the linear force-elongation graph represents the **equivalent spring constant** $k = \frac{AY}{\ell}$ of the wire.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** definitions, elastic-limit
- **Source:** lesson-notes

**Front:** Why must all formulas for elastic potential energy ($U = \frac{1}{2}kx^2$, $\frac{F^2\ell}{2AY}$, etc.) be strictly restricted to deformations *within the elastic limit*?

**Hint:** What happens to a material once permanent plastic deformation or yielding occurs?

**Solution:**
**Answer:**
1. Within the elastic limit, stress is proportional to strain (Hooke's law holds), and all deformation work is fully recoverable.
2. Beyond the elastic limit, internal molecular bonds permanently slip (plastic flow), and mechanical work is dissipated as permanent structural damage or heat rather than stored potential energy.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** alternative-forms, formulas
- **Source:** lesson-notes

**Front:** Express the elastic potential energy $U$ of a wire in terms of its volume $V = A\ell$, Young's modulus $Y$, and longitudinal strain $\varepsilon$.

**Hint:** Start with $u = \frac{1}{2}Y(\text{Strain})^2$ and multiply by volume $V$.

**Solution:**
**Answer:**
$$
U = \frac{1}{2} Y \varepsilon^2 V
$$
where $\varepsilon = \frac{\Delta \ell}{\ell}$ is the longitudinal strain and $V = A\ell$ is the total volume of the wire.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** jee-mcq, practice
- **Source:** lesson-notes

**Front:** A steel wire ($L = 4.0\text{ m}, A = 2.0\text{ mm}^2, Y = 2.0 \times 10^{11}\text{ N/m}^2$) is stretched by $\Delta L = 2.00\text{ mm}$. What is the total elastic potential energy stored in the wire? (Options: A) $0.10\text{ J}$, B) $0.20\text{ J}$, C) $0.40\text{ J}$, D) $2.5 \times 10^4\text{ J}$)

**Hint:** Compute strain $\varepsilon = \frac{2.00 \times 10^{-3}}{4.0}$, find energy density $u = \frac{1}{2}Y\varepsilon^2$, then multiply by volume $V = A L$.

**Solution:**
**Answer:** **B) $0.20\text{ J}$**
1. $\text{Strain} = \frac{2 \times 10^{-3}}{4} = 5 \times 10^{-4}$
2. $u = \frac{1}{2}(2.0 \times 10^{11})(5 \times 10^{-4})^2 = 2.5 \times 10^4\text{ J/m}^3$
3. $V = (2.0 \times 10^{-6}\text{ m}^2)(4.0\text{ m}) = 8.0 \times 10^{-6}\text{ m}^3$
4. $U = u \times V = (2.5 \times 10^4)(8.0 \times 10^{-6}) = 0.20\text{ J}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** jee-mcq, practice
- **Source:** lesson-notes

**Front:** A heavy uniform steel wire of mass $M$, length $L$, area $A$, and Young's modulus $Y$ hangs vertically under its own weight. What is the elastic potential energy stored in the wire? (Options: A) $\frac{M^2 g^2 L}{2AY}$, B) $\frac{M^2 g^2 L}{3AY}$, C) $\frac{M^2 g^2 L}{6AY}$, D) $\frac{M^2 g^2 L}{12AY}$)

**Hint:** Integrate elemental strain energy $dU = \frac{T(x)^2}{2AY} dx$ where $T(x) = \frac{M}{L}xg$ from $0$ to $L$.

**Solution:**
**Answer:** **C) $\frac{M^2 g^2 L}{6AY}$**
1. Tension at height $x$ is $T(x) = \frac{Mgx}{L}$.
2. $dU = \frac{T^2}{2AY}dx = \frac{M^2 g^2 x^2}{2 L^2 A Y} dx$.
3. Integrating from $0$ to $L$ gives $U = \frac{M^2 g^2 L}{6AY}$.
