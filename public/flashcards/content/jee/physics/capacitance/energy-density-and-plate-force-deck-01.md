---
deckId: "jee-physics-capacitance-energy-density-and-plate-force-deck-01"
lessonId: "jee-physics-capacitance-energy-density-and-plate-force"
title: "Energy Stored, Energy Density, and Force Between Plates - Deck 1"
subject: "Physics"
chapter: "Capacitance"
description: "Core concepts, formulas, derivations, applications, and traps on electrostatic energy stored in capacitors and energy density."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrostatic-energy, capacitance, basics]
- **Source:** lesson-notes-introduction

**Front:**
What physical phenomenon or analogy best explains why charging a capacitor requires external work, much like stretching a spring?

**Hint:**
Think about the opposing force encountered as charge accumulates on the plates and how potential rises linearly with charge.

**Solution:**
**Answer:**
1. As charge accumulates on the capacitor plates, the potential difference $V(q) = \frac{q}{C}$ increases linearly.
2. Each subsequent increment of charge $dq$ must be pushed against this growing potential.
3. This is analogous to stretching a spring where the restoring force increases with displacement ($F = kx$).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrostatic-energy, formula-forms]
- **Source:** lesson-notes-energy-stored

**Front:**
What are the three equivalent expressions for the total electrostatic potential energy $U$ stored in a capacitor of capacitance $C$, charge $Q$, and potential $V$?

**Hint:**
They can be derived from one another using the fundamental relation $Q = CV$.

**Solution:**
**Answer:**
1. $U = \frac{1}{2}CV^2$ (expressed in terms of capacitance and voltage)
2. $U = \frac{1}{2}QV$ (expressed in terms of charge and voltage)
3. $U = \frac{Q^2}{2C}$ (expressed in terms of charge and capacitance)

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [energy-density, electric-field, definition]
- **Source:** lesson-notes-energy-density

**Front:**
What is electrostatic energy density $u$, and where does the stored energy physically reside in a charged capacitor?

**Hint:**
Consider whether energy is localized in the metal plates or in the space between them.

**Solution:**
**Answer:**
1. Energy density $u$ is the electrostatic energy stored per unit volume ($\text{J/m}^3$).
2. Physically, the energy does not reside in the metal plates themselves, but rather is stored in the electric field filling the volume between the plates.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [electrostatic-energy, charging-work]
- **Source:** lesson-notes-energy-stored

**Front:**
Write the exact expression for the external work done $W$ in changing the potential difference across a capacitor from $V_1$ to $V_2$.

**Hint:**
Integrate $V dq$ using $V = \frac{q}{C}$ from $q_1 = CV_1$ to $q_2 = CV_2$.

**Solution:**
**Answer:**
1. The work done is equal to the change in electrostatic potential energy: $\Delta U = U_2 - U_1$.
2. Formula: $W = \frac{C}{2}(V_2^2 - V_1^2)$.
3. Note that this scales with the difference of squared voltages, never $(V_2 - V_1)^2$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [energy-density, parallel-plate, formula]
- **Source:** lesson-notes-energy-density

**Front:**
What is the formula for electrostatic energy density $u$ in terms of the uniform electric field $E$ and permittivity of free space $\varepsilon_0$?

**Hint:**
Derive it by dividing total stored energy $U = \frac{1}{2}CV^2$ by the volume $Ad$, substituting $C = \frac{\varepsilon_0 A}{d}$ and $V = Ed$.

**Solution:**
**Answer:**
1. Total energy $U = \frac{1}{2}\left(\frac{\varepsilon_0 A}{d}\right)(Ed)^2 = \frac{1}{2}\varepsilon_0 E^2 (Ad)$.
2. Dividing by volume $Ad$ gives energy density: $u = \frac{1}{2}\varepsilon_0 E^2$.
3. Units: $\text{J/m}^3$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [energy-density, surface-charge-density, formula]
- **Source:** lesson-notes-energy-density

**Front:**
Express the electrostatic energy density $u$ of a parallel-plate capacitor in terms of its surface charge density $\sigma$ and $\varepsilon_0$.

**Hint:**
Use the relation between electric field and surface charge density: $E = \frac{\sigma}{\varepsilon_0}$.

**Solution:**
**Answer:**
1. Substitute $E = \frac{\sigma}{\varepsilon_0}$ into the energy density formula $u = \frac{1}{2}\varepsilon_0 E^2$.
2. $u = \frac{1}{2}\varepsilon_0 \left(\frac{\sigma}{\varepsilon_0}\right)^2$.
3. Simplified formula: $u = \frac{\sigma^2}{2\varepsilon_0}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, charging-work, calculus]
- **Source:** lesson-notes-derivation

**Front:**
Outline the 3-step calculus derivation for the work done $W$ in charging a capacitor from an initial charge $q_1$ to a final charge $q_2$.

**Hint:**
Start with infinitesimal work $dw = V dq$, substitute $V = \frac{q}{C}$, and integrate between limits.

**Solution:**
**Answer:**
1. **Step 1:** Infinitesimal work to add charge $dq$ at potential $V$ is $dw = V dq = \frac{q}{C} dq$.
2. **Step 2:** Integrate from $q_1$ to $q_2$: $W = \int_{q_1}^{q_2} \frac{q}{C} dq = \frac{1}{C} \left[\frac{q^2}{2}\right]_{q_1}^{q_2}$.
3. **Step 3:** Evaluate limits to get $W = \frac{q_2^2 - q_1^2}{2C} = \frac{C}{2}(V_2^2 - V_1^2)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, plate-force, electrostatic-pressure]
- **Source:** lesson-notes-plate-force

**Front:**
How do we derive the attractive force $F$ between the plates of a parallel-plate capacitor using the principle of virtual work (small displacement $dx$)?

**Hint:**
Equate the mechanical work done in pulling the plates apart ($F dx$) to the change in stored electrostatic energy at constant charge $Q$.

**Solution:**
**Answer:**
1. **Step 1:** For isolated capacitor ($Q$ constant), when plate separation increases by $dx$, work done by external agent is $dW = F dx$.
2. **Step 2:** This equals the change in stored energy: $dW = dU = d\left(\frac{Q^2}{2C}\right) = -\frac{Q^2}{2C^2} dC$.
3. **Step 3:** Substitute $C = \frac{\varepsilon_0 A}{x}$ and $dC = -\frac{\varepsilon_0 A}{x^2} dx$ to obtain $F = \frac{Q^2}{2\varepsilon_0 A}$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, numerical, energy-stored]
- **Source:** quick-check-1

**Front:**
A $4\ \mu\text{F}$ capacitor is charged to a potential difference of $100\ \text{V}$. Calculate the electrostatic energy stored in it in millijoules ($\text{mJ}$).

**Hint:**
Use $U = \frac{1}{2}CV^2$ with $C = 4 \times 10^{-6}\ \text{F}$ and $V = 100\ \text{V}$.

**Solution:**
**Answer:**
1. Substitute values into $U = \frac{1}{2}CV^2$.
2. $U = \frac{1}{2}(4 \times 10^{-6}\ \text{F})(100\ \text{V})^2 = 2 \times 10^{-6} \times 10^4 = 2 \times 10^{-2}\ \text{J}$.
3. Convert to millijoules: $20\ \text{mJ}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, energy-density, numerical]
- **Source:** quick-check-2

**Front:**
The uniform electric field between the plates of an air-filled capacitor is $2 \times 10^4\ \text{V/m}$. Find the energy density in $\text{J/m}^3$ (given $\varepsilon_0 = 8.85 \times 10^{-12}\ \text{F/m}$).

**Hint:**
Apply the energy density formula $u = \frac{1}{2}\varepsilon_0 E^2$.

**Solution:**
**Answer:**
1. Formula: $u = \frac{1}{2}\varepsilon_0 E^2$.
2. Substitute numbers: $u = \frac{1}{2}(8.85 \times 10^{-12})(2 \times 10^4)^2$.
3. $u = \frac{1}{2}(8.85 \times 10^{-12})(4 \times 10^8) = 1.77 \times 10^{-3}\ \text{J/m}^3$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, battery-connected, isolated-capacitor]
- **Source:** common-mistakes-2

**Front:**
Compare how the stored energy $U$ and plate force $F$ behave when plate separation $d$ is increased for: (a) an isolated charged capacitor ($Q$ constant), and (b) a capacitor remaining connected to a battery ($V$ constant).

**Hint:**
Examine $U = \frac{Q^2}{2C}$ vs $U = \frac{1}{2}CV^2$ where $C = \frac{\varepsilon_0 A}{d}$.

**Solution:**
**Answer:**
1. **Isolated ($Q$ constant):** Capacitance $C$ decreases $\implies$ energy $U = \frac{Q^2}{2C}$ **increases**; force $F = \frac{Q^2}{2\varepsilon_0 A}$ remains **constant**.
2. **Connected ($V$ constant):** Capacitance $C$ decreases $\implies$ energy $U = \frac{1}{2}CV^2$ **decreases**; electric field $E = \frac{V}{d}$ decreases $\implies$ force $F = \frac{1}{2}\varepsilon_0 A E^2$ **decreases**.

---

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [comparison, work-done, voltage-change]
- **Source:** quiz-efp-3

**Front:**
The work done in increasing a capacitor's potential difference from $10\ \text{V}$ to $30\ \text{V}$ is $W$. What is the work done in increasing its potential difference from $30\ \text{V}$ to $50\ \text{V}$?

**Hint:**
Use $W = \frac{1}{2}C(V_2^2 - V_1^2)$ for both intervals and compare the results.

**Solution:**
**Answer:**
1. First interval work: $W = \frac{1}{2}C(30^2 - 10^2) = \frac{1}{2}C(900 - 100) = 400C$.
2. Second interval work: $W_1 = \frac{1}{2}C(50^2 - 30^2) = \frac{1}{2}C(2500 - 900) = 800C$.
3. Comparing both: $W_1 = 2W$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, plate-force, misconception]
- **Source:** common-mistakes-1

## Asset:** assets/parallel-plate-capacitor.webp

**Front:**
Why is the attractive force between capacitor plates given by $F = \frac{Q^2}{2\varepsilon_0 A}$ (using $\frac{E}{2}$), rather than the net field $E = \frac{\sigma}{\varepsilon_0}$ giving $QE$?

**Hint:**
Consider whether a charged object can exert a net electrostatic force on itself.

**Solution:**
**Answer:**
1. A plate cannot exert a force on itself. The net field $E = \frac{\sigma}{\varepsilon_0}$ is the superposition of fields due to *both* plates.
2. The force on plate $1$ is due exclusively to the electric field created by plate $2$, which is $E_{\text{one plate}} = \frac{\sigma}{2\varepsilon_0}$.
3. Using net field $E$ overestimates the force by a factor of 2 ($F = QE = \frac{Q^2}{\varepsilon_0 A}$ is wrong).

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, battery-connected, charge-flow]
- **Source:** common-mistakes-3

**Front:**
In problems where plates move while connected to a battery, why must you calculate the final charge $Q'$ using the *final* separation rather than the initial charge $Q$?

**Hint:**
Think about what happens to the charge on the plates as separation changes while maintaining constant voltage $V$.

**Solution:**
**Answer:**
1. When connected to a battery, potential $V$ is constant, but capacitance $C = \frac{\varepsilon_0 A}{d}$ changes as plates move.
2. Since $Q = CV$, charge flows onto or off the plates from the battery.
3. Therefore, $Q$ is not constant; you must evaluate $Q' = C'V$ at the new separation $d'$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, parallel-plate, schematic]
- **Source:** lesson-notes-energy-density

## Asset:** assets/parallel-plate-capacitor.webp

**Front:**
In the standard parallel-plate capacitor schematic with plate area $A$, separation $d$, and charges $+Q$ and $-Q$, what does the uniform region between the plates represent physically?

**Hint:**
Look at what fills the volume between the metal plates in an ideal parallel-plate capacitor.

**Solution:**
**Answer:**
1. The uniform region represents the constant electric field $E$ directed perpendicularly from the positive plate to the negative plate.
2. The total electrostatic energy of the capacitor is uniformly distributed throughout this volume $V = Ad$ with energy density $u = \frac{1}{2}\varepsilon_0 E^2$.

---

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-derived, energy-stored, calculation]
- **Source:** quiz-efp-1

**Front:**
A capacitor of capacitance $6\ \mu\text{F}$ is connected to a $200\ \text{V}$ battery and fully charged. What is the electrostatic energy stored in the capacitor?

**Hint:**
Use $U = \frac{1}{2}CV^2$ with $C = 6 \times 10^{-6}\ \text{F}$ and $V = 200\ \text{V}$.

**Solution:**
**Answer:**
1. Formula: $U = \frac{1}{2}CV^2$.
2. Substitute: $U = \frac{1}{2}(6 \times 10^{-6}\ \text{F})(200\ \text{V})^2$.
3. $U = 3 \times 10^{-6} \times 40000 = 0.12\ \text{J}$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, isolated-capacitor, work-done]
- **Source:** quiz-efp-4

**Front:**
An air-filled parallel-plate capacitor of area $A$ and separation $d$ is charged to potential $V$ and disconnected from the battery. What is the work done by an external agent in increasing separation from $d$ to $2d$?

**Hint:**
Use $W = U_f - U_i = \frac{Q^2}{2}\left(\frac{1}{C_f} - \frac{1}{C_i}\right)$ keeping $Q = \frac{\varepsilon_0 A V}{d}$ constant.

**Solution:**
**Answer:**
1. Initial capacitance $C_i = \frac{\varepsilon_0 A}{d}$, final capacitance $C_f = \frac{\varepsilon_0 A}{2d}$.
2. Constant charge $Q = \frac{\varepsilon_0 A V}{d}$.
3. $W = \frac{Q^2}{2}\left(\frac{2d}{\varepsilon_0 A} - \frac{d}{\varepsilon_0 A}\right) = \frac{1}{2}\left(\frac{\varepsilon_0 A V}{d}\right)^2 \left(\frac{d}{\varepsilon_0 A}\right) = \frac{\varepsilon_0 A V^2}{2d}$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, spring-mechanics, plate-force]
- **Source:** quiz-efp-5

**Front:**
Plate $A$ of an air capacitor (area $A$) is attached to a spring of force constant $k$, while plate $B$ is fixed. If plates are given charges $+q$ and $-q$, what is the extension $x$ of the spring at equilibrium?

**Hint:**
Equate the spring restoring force $kx$ to the electrostatic attractive force between the plates.

**Solution:**
**Answer:**
1. Electrostatic attractive force: $F = \frac{q^2}{2\varepsilon_0 A}$.
2. Spring restoring force at extension $x$: $F_{\text{spring}} = kx$.
3. Equating forces: $kx = \frac{q^2}{2\varepsilon_0 A} \implies x = \frac{q^2}{2k\varepsilon_0 A}$.

---

## Card 19
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrostatic-pressure, formula, definition]
- **Source:** lesson-notes-summary

**Front:**
What is electrostatic pressure $p$ on a charged conductor surface, and how does it relate to energy density $u$?

**Hint:**
Electrostatic pressure is force per unit area on the charged plate.

**Solution:**
**Answer:**
1. Electrostatic pressure $p$ is defined as the inward normal force per unit area on the surface of a charged conductor: $p = \frac{F}{A}$.
2. Since $F = \frac{1}{2}\varepsilon_0 A E^2$, we have $p = \frac{1}{2}\varepsilon_0 E^2$.
3. Thus, electrostatic pressure is identically equal to the electrostatic energy density $u$.

---

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, spring-battery, equilibrium]
- **Source:** quick-check-3

**Front:**
A parallel-plate capacitor of plate area $A$ and separation $d$ is connected to a battery of emf $E$, with one plate attached to a spring of constant $K$. If the equilibrium separation becomes $0.8d$, how does the spring force balance the electrostatic force?

**Hint:**
Note that charge depends on the *final* separation $0.8d$, so $Q = \frac{\varepsilon_0 A E}{0.8d}$, and spring compression is $0.2d$.

**Solution:**
**Answer:**
1. Final capacitance $C' = \frac{\varepsilon_0 A}{0.8d}$, so charge $Q = C'E = \frac{\varepsilon_0 A E}{0.8d}$.
2. Electrostatic force: $F_{\text{elec}} = \frac{Q^2}{2\varepsilon_0 A} = \frac{\varepsilon_0 A E^2}{2(0.8)^2 d^2}$.
3. Spring compression $x = d - 0.8d = 0.2d$, so $F_{\text{spring}} = K(0.2d)$. Equating them yields $K = \frac{3.9\varepsilon_0 A E^2}{d^3}$.

