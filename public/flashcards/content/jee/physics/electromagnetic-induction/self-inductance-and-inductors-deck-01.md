---
deckId: "jee-physics-electromagnetic-induction-self-inductance-and-inductors-deck-01"
lessonId: "jee-physics-electromagnetic-induction-self-inductance-and-inductors"
title: "Self-Inductance and Inductors: Core Concepts & Formulas"
subject: "Physics"
chapter: "Electromagnetic Induction"
description: "Comprehensive flashcard deck covering self-inductance, self-induced EMF, inductors, solenoids, and toroids."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** self-inductance, basic-concepts, electrical-inertia
- **Source:** Self-Inductance and Self-Induced EMF - Introduction

**Front:** What physical phenomenon does **self-inductance** represent in an electric circuit, and what mechanical analogy is often used to describe it?

**Hint:** Think about how mechanical systems resist changes in motion.

**Solution:**
**Answer:** Self-inductance is the property of a circuit that opposes any sudden change in electric current. It acts as "electrical inertia," analogous to the mechanical inertia of a heavy flywheel or mass resisting changes in velocity.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** inductors, circuit-elements, magnetic-energy
- **Source:** Inductors, Circuit Symbols, and the Real Inductor Model

**Front:** What is an **inductor**, and how does it store electrical energy within a circuit?

**Hint:** Consider the construction of an inductor and the field it generates when current flows.

**Solution:**
**Answer:** An inductor is a circuit element specially constructed (typically as a coiled wire) to have a definite self-inductance. It stores energy in the magnetic field created within and around its coils when electric current passes through it.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** real-inductor, parasitic-resistance, equivalent-circuit
- **Source:** Inductors, Circuit Symbols, and the Real Inductor Model - Equivalent Circuit of a Real Inductor

**Front:** How does a **real inductor** differ from an ideal inductor in terms of circuit components and internal properties?

**Hint:** Think about the wire material used to wind practical coils.

**Solution:**
**Answer:** An ideal inductor possesses pure inductance and zero resistance. A real inductor includes unavoidable parasitic resistance due to the wire used in its windings, and is modeled as an ideal inductance $L$ connected in series with an internal resistance $R$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** self-inductance, flux-linkage, formula
- **Source:** Self-Inductance and Self-Induced EMF - Physical Meaning and Definition

**Front:** State the defining algebraic relationship between total magnetic flux linkage $\phi$, current $I$, and self-inductance $L$ for a rigid circuit.

**Hint:** Flux is directly proportional to current in linear media.

**Solution:**
**Answer:** The defining equation is $\phi = L I$, where $\phi$ is the total magnetic flux linking the circuit, $I$ is the current, and $L$ is the self-inductance measured in henrys ($\text{H}$).

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** self-induced-emf, faradays-law, lenzs-law
- **Source:** Self-Inductance and Self-Induced EMF - Self-Induced EMF Opposing Current Change

**Front:** Write the formula for the **self-induced electromotive force (EMF)** $\varepsilon$ in a circuit with constant self-inductance $L$ as current changes with time.

**Hint:** Combine Faraday's law of induction with $\phi = LI$.

**Solution:**
**Answer:** The self-induced EMF is given by $\varepsilon = -L \frac{dI}{dt}$, where $\frac{dI}{dt}$ is the rate of change of current and the negative sign represents Lenz's law opposing current changes.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** real-inductor, potential-drop, kirchhoffs-voltage-law
- **Source:** Inductors, Circuit Symbols, and the Real Inductor Model - Equivalent Circuit of a Real Inductor

**Front:** Write the equation for the total potential drop $V$ across a **real inductor** (inductance $L$ in series with internal resistance $R$) along the direction of current $I$.

**Hint:** Account for both the inductive voltage drop and the resistive ohmic drop.

**Solution:**
**Answer:** The total potential drop is $V = L \frac{dI}{dt} + R I$, combining the self-induced inductive voltage drop $L \frac{dI}{dt}$ and the ohmic resistive drop $R I$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** solenoid, magnetic-field, amperes-law
- **Source:** Self-Inductance of a Long Solenoid - Step 1: Magnetic Field Inside the Solenoid

**Front:** What is the formula for the uniform magnetic field $B$ inside the core of a long cylindrical solenoid of length $l$ carrying current $i$ with $n$ turns per unit length?

**Hint:** Express it in terms of permeability of free space $\mu_0$, turns per unit length $n$, and current $i$.

**Solution:**
**Answer:** The magnetic field inside a long solenoid is given by $B = \mu_0 n i$, where $n = \frac{N}{l}$ represents the number of turns per unit length.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** solenoid, self-inductance, geometry
- **Source:** Self-Inductance of a Long Solenoid - Step 3: Self-Inductance and Inductance per Unit Volume

**Front:** State the formula for the self-inductance $L$ of a long cylindrical solenoid in terms of $\mu_0$, turns per unit length $n$, cross-sectional area $A$, and length $l$.

**Hint:** Multiply total flux linkage by current, using interior volume $V = lA$.

**Solution:**
**Answer:** The self-inductance of a long solenoid is $L = \mu_0 n^2 l A = \mu_0 n^2 V$, depending purely on core geometry and permeability.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** solenoid, derivation, flux-linkage
- **Source:** Self-Inductance of a Long Solenoid - Steps 1 to 3

**Front:** Outline the 3-step derivation for the self-inductance $L$ of a long solenoid of length $l$, cross-sectional area $A$, and $n$ turns per unit length.

**Hint:** Find $B$, flux per turn, total flux linkage, and divide by current $i$.

**Solution:**
**Answer:** 
1. The magnetic field is $B = \mu_0 n i$.
2. Flux through one turn is $\phi = BA = \mu_0 n i A$, and total flux linkage for $N = nl$ turns is $\Phi_{\text{total}} = \mu_0 n^2 i A l$.
3. Dividing by current $i$ yields $L = \frac{\Phi_{\text{total}}}{i} = \mu_0 n^2 l A$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** toroid, derivation, rectangular-cross-section
- **Source:** Self-Inductance of a Toroid and the Thin-Toroid Limit - Step 1 and Step 2

**Front:** Outline the derivation for the exact self-inductance $L$ of a toroid with $N$ total turns and rectangular cross-section (inner radius $a$, outer radius $b$, height $h$).

**Hint:** Integrate the radial magnetic field $B(x) = \frac{\mu_0 NI}{2\pi x}$ across the cross-sectional area $h\,dx$.

**Solution:**
**Answer:**
1. The field at radius $x$ ($a \le x \le b$) is $B(x) = \frac{\mu_0 N I}{2\pi x}$.
2. Integrating over the cross-section $dA = h\,dx$ gives flux per turn $\phi = \frac{\mu_0 N I h}{2\pi}\ln\left(\frac{b}{a}\right)$.
3. Multiplying by $N$ turns and dividing by $I$ yields $L = \frac{\mu_0 N^2 h}{2\pi}\ln\left(\frac{b}{a}\right)$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** induced-emf, numerical-problem, rate-of-change
- **Source:** Progressive Worked Examples - Example 1 / Quick Check 1

**Front:** A coil has self-inductance $L = 0.4\text{ H}$. If the current through it decreases uniformly from $5\text{ A}$ to $1\text{ A}$ in $0.2\text{ s}$, calculate the magnitude of the self-induced EMF.

**Hint:** Compute $\frac{dI}{dt}$ as $\frac{\Delta I}{\Delta t}$ and apply $\varepsilon = -L \frac{dI}{dt}$.

**Solution:**
**Answer:** 
1. Rate of change of current: $\frac{dI}{dt} = \frac{1 - 5}{0.2} = -20\text{ A/s}$.
2. Magnitude of induced EMF: $|\varepsilon| = L \left|\frac{dI}{dt}\right| = (0.4)(20) = 8\text{ V}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** kirchhoffs-law, real-inductor, circuit-branch
- **Source:** Progressive Worked Examples - Example 1

**Front:** A circuit branch carries current $i = 2\text{ A}$ flowing from $A$ to $B$ through an ideal inductor $L = 1\text{ H}$, a $5\text{ V}$ cell (positive terminal toward $A$), and a $2\,\Omega$ resistor in series. If current is increasing at $1\text{ A/s}$, find $V_A - V_B$.

**Hint:** Apply Kirchhoff's Voltage Law from $A$ to $B$, accounting for inductive drop $L\frac{di}{dt}$, cell potential, and resistor drop $iR$.

**Solution:**
**Answer:**
1. KVL equation: $V_A - L\frac{di}{dt} - 5 - iR = V_B \implies V_A - V_B = L\frac{di}{dt} + 5 + ir$.
2. Substituting $L = 1$, $\frac{di}{dt} = 1$, $i = 2$, $R = 2$: $V_A - V_B = 1(1) + 5 + 2(2) = 10\text{ V}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** solenoid, inductance-scaling, geometry
- **Source:** Quick Check 2

**Front:** A long solenoid has self-inductance $L$. If its radius $r$ is doubled and its length $l$ is halved while keeping turns per unit length $n$ constant, what is the new self-inductance $L'$?

**Hint:** Use $L = \mu_0 n^2 \pi r^2 l$ and substitute new dimensions.

**Solution:**
**Answer:**
1. Formula: $L = \mu_0 n^2 \pi r^2 l$.
2. Substituting $r \to 2r$ and $l \to \frac{l}{2}$: $L' = \mu_0 n^2 \pi (2r)^2 \left(\frac{l}{2}\right) = 4 \cdot \frac{1}{2} (\mu_0 n^2 \pi r^2 l) = 2L$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** toroid, thin-toroid-limit, solenoid-comparison
- **Source:** Self-Inductance of a Toroid and the Thin-Toroid Limit - Step 3

**Front:** How does the exact self-inductance formula of a toroid simplify in the **thin-toroid limit** ($b - a \ll a$), and what does its inductance per unit length reduce to?

**Hint:** Use $\ln(1+u) \approx u$ for small $u = \frac{b-a}{a}$ and compare with a straight solenoid.

**Solution:**
**Answer:**
1. Using $\ln\left(1 + \frac{b-a}{a}\right) \approx \frac{b-a}{a}$, $L \approx \frac{\mu_0 N^2 h(b-a)}{2\pi a} = \frac{\mu_0 N^2 A}{2\pi a}$.
2. Dividing by circumference $2\pi a$ gives inductance per unit length $\frac{L}{2\pi a} = \mu_0 n^2 A$, matching an infinite solenoid.

---

## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** circuit-symbols, air-core, ferromagnetic-core
- **Source:** Inductors, Circuit Symbols, and the Real Inductor Model - Circuit Symbols for Inductors

**Front:** Compare the circuit symbols and physical functions of an **air-core inductor** versus a **ferromagnetic-core inductor**.

**Hint:** Look at what parallel straight lines added to a coil symbol represent.

**Solution:**
**Answer:**
1. **Air-core inductor:** Represented by simple coiled loops; provides fixed baseline inductance.
2. **Ferromagnetic-core inductor:** Represented by coiled loops with parallel straight lines adjacent to them; the core material greatly increases magnetic flux linkage and self-inductance for the same number of turns.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** lenzs-law, increasing-current, decreasing-current
- **Source:** Self-Inductance and Self-Induced EMF - Self-Induced EMF Opposing Current Change

**Front:** Compare the behavior and direction of the self-induced EMF $\varepsilon = -L \frac{dI}{dt}$ when current is **increasing** ($\frac{dI}{dt} > 0$) versus when current is **decreasing** ($\frac{dI}{dt} < 0$).

**Hint:** Apply Lenz's law to current growth and decay.

**Solution:**
**Answer:**
1. **Increasing current ($\frac{dI}{dt} > 0$):** Induced EMF is negative ($\varepsilon < 0$), acting opposite to the main current to oppose its growth.
2. **Decreasing current ($\frac{dI}{dt} < 0$):** Induced EMF is positive ($\varepsilon > 0$), acting in the same direction as the current to oppose its decay.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, self-inductance, current-independence
- **Source:** Common Mistakes and JEE Traps - Trap 1

**Front:** **JEE Trap:** A student claims that because $L = \frac{\phi}{I}$, doubling the current $I$ through a coil will halve its self-inductance $L$. Why is this reasoning incorrect?

**Hint:** Does self-inductance depend on operational circuit conditions or physical construction?

**Solution:**
**Answer:**
1. Although $L = \frac{\phi}{I}$, the magnetic flux $\phi$ is directly proportional to current ($\phi \propto I$).
2. Therefore, when current doubles, flux also doubles, causing $I$ to cancel out in the ratio. $L$ depends **only on geometry** (shape, size, turns) and core material, not on current $I$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, solenoid, turns-vs-turns-per-unit-length
- **Source:** Common Mistakes and JEE Traps - Trap 2

**Front:** **JEE Trap:** A student uses the formula $L = \mu_0 N^2 l A$ for a long solenoid of total turns $N$, length $l$, and cross-sectional area $A$. Identify the error and state the correct formula.

**Hint:** Distinguish between total turns $N$ and turns per unit length $n = \frac{N}{l}$.

**Solution:**
**Answer:**
1. The error is confusing total turns $N$ with turns per unit length $n$.
2. In terms of $n$, $L = \mu_0 n^2 l A$. In terms of total turns $N$, since $n = \frac{N}{l}$, the correct formula is $L = \mu_0 \left(\frac{N}{l}\right)^2 l A = \frac{\mu_0 N^2 A}{l}$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** circuit-symbols, schematics, diagram
- **Source:** Inductors, Circuit Symbols, and the Real Inductor Model - Circuit Symbols for Inductors
- **Asset:** assets/inductor-circuit-symbols.webp

**Front:** Referring to the schematic diagram of inductor circuit symbols below, what do the three distinct symbol types represent?

![Schematic circuit symbols for different types of inductors](assets/inductor-circuit-symbols.webp)

**Hint:** Look for standard coils, diagonal arrows, and parallel lines.

**Solution:**
**Answer:**
1. **Standard coiled loops:** Fixed air-core inductor.
2. **Coiled loops crossed by a diagonal arrow:** Variable inductor with adjustable inductance.
3. **Coiled loops with adjacent parallel straight lines:** Ferromagnetic-core inductor.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** numerical, quiz-practice, self-inductance
- **Source:** Quiz & Practice - Solenoid Inductance Calculation

**Front:** A cylindrical air-core solenoid of length $0.4\text{ m}$ and radius $0.05\text{ m}$ has $500$ total turns. Calculate its self-inductance $L$ ($\mu_0 = 4\pi \times 10^{-7}\text{ H/m}$).

**Hint:** Find turns per unit length $n = \frac{N}{l}$ and apply $L = \mu_0 n^2 \pi r^2 l$.

**Solution:**
**Answer:**
1. Given $N = 500$, $l = 0.4\text{ m} \implies n = \frac{500}{0.4} = 1250\text{ m}^{-1}$, $r = 0.05\text{ m}$, $A = \pi (0.05)^2 = 0.0025\pi\text{ m}^2$.
2. Substituting into $L = \mu_0 n^2 l A$:
$$
L = (4\pi \times 10^{-7})(1250)^2 (0.4) (0.0025\pi) = 4\pi^2 \times 10^{-7} \times 1.5625 \times 10^6 \times 0.001 \approx 2.47 \times 10^{-3}\text{ H} \approx 2.47\text{ mH}
$$

---
