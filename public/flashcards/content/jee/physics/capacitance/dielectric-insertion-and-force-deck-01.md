---
deckId: "jee-physics-capacitance-dielectric-insertion-and-force-deck-01"
lessonId: "jee-physics-capacitance-dielectric-insertion-and-force"
title: "Dielectric Insertion Cases and Force on Dielectric Deck 1"
subject: "Physics"
chapter: "Capacitance"
description: "Core definitions, fundamental formulas, derivations, and comparative properties for inserting dielectric slabs into parallel-plate capacitors under constant voltage and constant charge."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dielectric, polarization, capacitance]
- **Source:** "Dielectric Insertion Cases: Constant Voltage vs. Constant Charge"

**Front:** What physical phenomenon occurs microscopically when a dielectric slab is inserted into the electric field of a charged capacitor?

**Hint:** Think about what insulating molecules do when placed in an external electric field.

**Solution:**
**Answer:** The microscopic charges within the dielectric shift slightly in response to the electric field, creating aligned electric dipoles that polarize the material and produce an induced internal field opposing the original field.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dielectric-constant, capacitance]
- **Source:** "Dielectric Insertion Cases: Constant Voltage vs. Constant Charge"

**Front:** How does inserting a dielectric slab that completely fills the space between the plates of a parallel-plate capacitor affect its capacitance?

**Hint:** Recall the scaling factor $K$ or $k$ relative to the vacuum capacitance $C = \frac{\varepsilon_0 A}{d}$.

**Solution:**
**Answer:** The capacitance increases by a factor equal to the dielectric constant $K$, yielding $C' = KC = \frac{K \varepsilon_0 A}{d}$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [boundary-conditions, battery-connected]
- **Source:** "Case 1: Constant Potential Difference (Battery Connected)"

**Front:** In Case 1 where the battery remains connected during dielectric insertion, which electrical quantity remains strictly constant across the capacitor plates?

**Hint:** Consider the definition of a constant-voltage source connected across the plates.

**Solution:**
**Answer:** The potential difference between the plates remains constant ($V' = V$) because the battery maintains its fixed emf across the terminals.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [charge, battery-connected]
- **Source:** "Case 1: Constant Potential Difference (Battery Connected)"

**Front:** When a dielectric of constant $K$ is inserted into a capacitor while the battery remains connected, what is the new charge $Q'$ on the plates in terms of the initial charge $Q$?

**Hint:** Use $Q' = C'V'$ combined with $C' = KC$ and $V' = V$.

**Solution:**
**Answer:** $Q' = KCV = KQ$, meaning the free charge on the plates increases by a factor of $K$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [electric-field, battery-connected]
- **Source:** "Case 1: Constant Potential Difference (Battery Connected)"

**Front:** What is the electric field $E'$ between the plates after a dielectric slab is inserted while the battery remains connected (constant $V$, plate separation $d$)?

**Hint:** Relate electric field to potential difference and plate separation ($E = \frac{V}{d}$).

**Solution:**
**Answer:** $E' = \frac{V}{d} = E$, meaning the electric field between the plates remains completely unchanged when the battery stays connected.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [charge-flown, battery]
- **Source:** "Case 1: Constant Potential Difference (Battery Connected)"

**Front:** When a dielectric of constant $K$ is inserted into a capacitor connected to a constant voltage source $V$, how much extra charge $\Delta Q$ flows from the battery onto the plates?

**Hint:** Subtract the initial charge $Q = CV$ from the final charge $Q' = KCV$.

**Solution:**
**Answer:** $\Delta Q = Q' - Q = KCV - CV = CV(K - 1)$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [battery-work, energy]
- **Source:** "Case 1: Constant Potential Difference (Battery Connected)"

**Front:** How much work $W_{\text{batt}}$ does the battery perform when a dielectric of constant $K$ is inserted into a capacitor kept at constant voltage $V$?

**Hint:** Multiply the charge supplied by the battery ($\Delta Q$) by its voltage ($V$).

**Solution:**
**Answer:** $W_{\text{batt}} = (\Delta Q)V = [CV(K - 1)]V = CV^2(K - 1)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [energy-conservation, external-work]
- **Source:** "Case 1: Constant Potential Difference (Battery Connected)"

**Front:** Derive the work done by an external agent $W_{\text{ext}}$ when slowly inserting a dielectric slab into a capacitor kept at constant voltage $V$, assuming negligible heat.

**Hint:** Use the circuit energy balance $W_{\text{batt}} + W_{\text{ext}} = \Delta U + \text{Heat}$ where $\Delta U = \frac{1}{2}CV^2(K-1)$.

**Solution:**
**Answer:** 
1. Substitute $\text{Heat} \approx 0$ into $W_{\text{batt}} + W_{\text{ext}} = \Delta U$.
2. Note $\Delta U = \frac{1}{2}CV^2(K - 1)$ and $W_{\text{batt}} = CV^2(K - 1)$.
3. Solve for $W_{\text{ext}} = \Delta U - W_{\text{batt}} = -\frac{1}{2}CV^2(K - 1)$.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isolated-plates, battery-disconnected]
- **Source:** "Case 2: Constant Charge (Battery Disconnected)"

**Front:** In Case 2 where the capacitor is charged and then disconnected from the battery before dielectric insertion, which physical quantity remains strictly constant?

**Hint:** Think about whether free charge can enter or leave isolated plates.

**Solution:**
**Answer:** The free charge on the plates remains constant ($Q' = Q$) because the plates are isolated from any external circuit.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [potential-difference, battery-disconnected]
- **Source:** "Case 2: Constant Charge (Battery Disconnected)"

**Front:** When a dielectric of constant $k$ is inserted into an isolated capacitor (constant charge $Q$), how does the new potential difference $V'$ compare to the original potential $V$?

**Hint:** Use $V' = \frac{Q}{C'}$ with $C' = kC$.

**Solution:**
**Answer:** $V' = \frac{Q}{kC} = \frac{V}{k}$, meaning the potential difference decreases by a factor of $k$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electric-field, battery-disconnected]
- **Source:** "Case 2: Constant Charge (Battery Disconnected)"

**Front:** What is the new electric field $E'$ inside an isolated capacitor after a dielectric slab of constant $k$ is inserted?

**Hint:** Use $E' = \frac{V'}{d}$ and substitute $V' = \frac{V}{k}$.

**Solution:**
**Answer:** $E' = \frac{V'}{d} = \frac{V}{kd} = \frac{E}{k}$, meaning the electric field drops by a factor of $k$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatic-energy, battery-disconnected]
- **Source:** "Case 2: Constant Charge (Battery Disconnected)"

**Front:** How does the stored electrostatic energy $U'$ of an isolated capacitor change when a dielectric of constant $k$ completely fills the space between the plates?

**Hint:** Use $U' = \frac{Q^2}{2C'}$ with $C' = kC$.

**Solution:**
**Answer:** $U' = \frac{Q^2}{2kC} = \frac{U}{k}$, meaning the stored electrostatic energy decreases by a factor of $k$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [constant-voltage, constant-charge, summary]
- **Source:** "Side-by-Side Comparison of Parameters"

**Front:** Contrast the behavior of electric field $E'$ after dielectric insertion between Case 1 (battery connected) and Case 2 (battery disconnected).

**Hint:** Recall whether the voltage $V$ or charge $Q$ is held fixed in each setup.

**Solution:**
**Answer:** 
1. **Case 1 (Battery Connected):** $E' = E$ remains unchanged because $V$ and $d$ are constant.
2. **Case 2 (Battery Disconnected):** $E' = \frac{E}{k}$ decreases by a factor of $k$ because $V'$ drops while $d$ is constant.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [stored-energy, comparison]
- **Source:** "Side-by-Side Comparison of Parameters"

**Front:** Contrast the direction of change in stored electrostatic energy $U'$ after dielectric insertion in Case 1 versus Case 2.

**Hint:** In Case 1, $U' = KU$ ($K > 1$). In Case 2, $U' = \frac{U}{k}$ ($k > 1$).

**Solution:**
**Answer:** 
1. **Case 1 (Constant $V$):** Stored energy increases by a factor of $K$ ($U' = KU$).
2. **Case 2 (Constant $Q$):** Stored energy decreases by a factor of $k$ ($U' = \frac{U}{k}$).

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, electric-field]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** Why is it a common misconception to assume that the electric field inside a capacitor always decreases by a factor of $K$ when a dielectric is inserted?

**Hint:** Consider what happens to the plate charge when a battery maintains a constant potential difference.

**Solution:**
**Answer:** That rule only applies when the battery is disconnected (constant $Q$). When the battery remains connected, potential $V$ and plate separation $d$ stay fixed, so $E' = \frac{V}{d} = E$ remains completely unchanged because the battery supplies extra charge.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, energy-balance]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** In a constant-voltage dielectric insertion process, why is setting $W_{\text{ext}} = \Delta U$ incorrect?

**Hint:** Remember that the battery also performs work $W_{\text{batt}} = CV^2(K - 1)$ during the process.

**Solution:**
**Answer:** By energy conservation ($W_{\text{batt}} + W_{\text{ext}} = \Delta U$), the external work equals $\Delta U - W_{\text{batt}}$, which evaluates to $-\frac{1}{2}CV^2(K - 1)$. Ignoring battery work misses half of the energy flow.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [fringing-field, dielectric-pull]
- **Source:** "Force on a Dielectric Slab in a Charged Capacitor"

**Front:** What physical feature of a charged capacitor's electric field is responsible for pulling a partially inserted dielectric slab inward?

**Hint:** Look at the electric field lines near the boundaries of the parallel plates.

**Asset:** assets/capacitor-fringing-field.webp
**Solution:**
**Answer:** The curved, non-uniform fringing fields at the edges of the plates exert an electrostatic pull on the induced dipoles of the dielectric slab, drawing it inward.

---

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [fully-inserted, electrostatic-force]
- **Source:** "Force on a Dielectric Slab in a Charged Capacitor"

**Front:** What is the net electrostatic force on a dielectric slab when it is **completely** (100%) inside a parallel-plate capacitor?

**Hint:** Think about spatial symmetry and whether capacitance changes with small displacements $dx$.

**Solution:**
**Answer:** The net electrostatic force is zero because by symmetry, once the slab is fully inside, small displacements do not change the capacitance ($\frac{dC}{dx} = 0$).

---

## Card 19
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [force, constant-voltage]
- **Source:** "Force Under Case I: Constant Voltage ($V$ constant)"

**Front:** State the formula for the pulling force $F$ on a dielectric slab partially inserted into a capacitor of plate width $b$ and separation $d$ under constant voltage $V$.

**Hint:** Derived from $F = \frac{dU}{dx} = \frac{V^2}{2}\frac{dC}{dx}$ where $\frac{dC}{dx} = \frac{\varepsilon_0 b}{d}(K-1)$.

**Solution:**
**Answer:** $F = \frac{\varepsilon_0 b (K - 1) V^2}{2d}$, which is constant and independent of the insertion depth $x$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, conceptual]
- **Source:** "Quick Check (Try It Yourself)"

**Front:** A parallel-plate air capacitor is charged to potential $V$ and disconnected. A dielectric of constant $k=4$ fills the space. By what factor do $E$ and $U$ change?

**Hint:** Use Case 2 formulas where $Q$ is constant and $C' = 4C$.

**Solution:**
**Answer:** Both the electric field $E$ and stored energy $U$ decrease by a factor of 4 ($E' = \frac{E}{4}$ and $U' = \frac{U}{4}$), because $V' = \frac{V}{4}$ and $C' = 4C$.
