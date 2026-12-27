---
deckId: "jee-physics-capacitance-charge-sharing-and-energy-loss-deck-02"
lessonId: "jee-physics-capacitance-charge-sharing-and-energy-loss"
subject: "Physics"
chapter: "Capacitance"
title: "Sharing of Charge and Energy Loss: Capacitor Connections & Heat"
description: "Parallel capacitor connections, same and opposite polarity wiring, energy redistribution, and Joule heat derivations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [capacitors, parallel-connection, energy-loss]
- **Source:** "Sharing of Charge Between Two Charged Capacitors"

**Front:**
What happens to the total electrostatic energy stored in two charged capacitors when they are connected together in parallel, and where does the "lost" energy go?

**Hint:**
Think about charge flow through wires with electrical resistance.

**Solution:**
**Answer:** The total electrostatic energy decreases after connection. The missing energy is dissipated into the surroundings as Joule heat in the connecting wires due to moving free electrons.

---

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [capacitors, terminal-polarity]
- **Source:** "Sharing of Charge Between Two Charged Capacitors"

**Front:**
What is the structural difference between connecting two capacitors with "same polarity" versus "opposite polarity"?

**Hint:**
Examine how positive and negative plates are wired together.

**Solution:**
**Answer:** 
1. Same-polarity: Positive plate is connected to positive plate ($+$ to $+$) and negative to negative ($-$ to $-$).
2. Opposite-polarity: Positive plate of one capacitor is connected to the negative plate of the other ($+$ to $-$).

---

## Card 3
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [capacitors, energy-conservation, thermodynamics]
- **Source:** "Derivation of Heat Loss During Redistribution"

**Front:**
Why is electrostatic energy not conserved during the charge redistribution between two capacitors, even though electric charge is strictly conserved?

**Hint:**
Consider the work done by electric forces on charge carriers passing through resistive wires.

**Solution:**
**Answer:** While charge is conserved because the system is electrically isolated, electrostatic energy is converted into kinetic energy of charge carriers and subsequently dissipated as non-conservative Joule heat via wire resistance.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [capacitors, same-polarity, common-potential]
- **Source:** "Sharing of Charge Between Two Charged Capacitors"

**Front:**
What is the formula for the common potential $V$ when two capacitors $C_1$ and $C_2$ charged to potentials $V_1$ and $V_2$ are connected with **same polarity**?

**Hint:**
It is the total initial charge divided by total capacitance, with positive signs for both potentials.

**Solution:**
**Answer:** $V = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2} = \frac{Q_1 + Q_2}{C_1 + C_2}$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [capacitors, opposite-polarity, common-potential]
- **Source:** "Sharing of Charge Between Two Charged Capacitors"

**Front:**
What is the formula for the common potential $V$ when two capacitors $C_1$ and $C_2$ charged to $V_1$ and $V_2$ are connected with **opposite polarity** ($+$ to $-$)?

**Hint:**
Subtract the opposing charge/potential contribution in the numerator.

**Solution:**
**Answer:** $V = \frac{C_1 V_1 - C_2 V_2}{C_1 + C_2}$ (assuming $C_1 V_1 > C_2 V_2$), reflecting partial cancellation of net charge on the connected plates.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [capacitors, heat-loss, formula]
- **Source:** "Derivation of Heat Loss During Redistribution"

**Front:**
What is the standard formula for the heat energy $\Delta H$ dissipated as Joule heat when two capacitors at potentials $V_1$ and $V_2$ are connected with **same polarity**?

**Hint:**
It involves the equivalent capacitance of two capacitors in series multiplied by $(V_1 - V_2)^2$.

**Solution:**
**Answer:** $\Delta H = \frac{1}{2} \left(\frac{C_1 C_2}{C_1 + C_2}\right) (V_1 - V_2)^2$

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [capacitors, opposite-polarity, heat-loss]
- **Source:** "Derivation of Heat Loss During Redistribution"

**Front:**
How does the heat loss formula modify when two capacitors $C_1$ and $C_2$ are connected with **opposite polarity** ($+$ to $-$)?

**Hint:**
Replace $(V_1 - V_2)^2$ with the sum of potentials squared.

**Solution:**
**Answer:** $\Delta H = \frac{1}{2} \left(\frac{C_1 C_2}{C_1 + C_2}\right) (V_1 + V_2)^2$, which yields a significantly larger energy loss than same-polarity connection.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [capacitors, energy-loss, derivation]
- **Source:** "Derivation of Heat Loss During Redistribution"

**Front:**
Write out the initial stored energy $U_i$ and final stored energy $U_f$ used in deriving the heat loss $\Delta H$ during charge redistribution.

**Hint:**
Initial energy is the sum of individual capacitor energies; final energy uses the combined capacitance at common potential $V$.

**Solution:**
**Answer:** 
1. Initial energy: $U_i = \frac{1}{2} C_1 V_1^2 + \frac{1}{2} C_2 V_2^2$.
2. Final energy: $U_f = \frac{1}{2} (C_1 + C_2) V^2$, where $V = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [capacitors, algebraic-expansion, derivation]
- **Source:** "Derivation of Heat Loss During Redistribution"

**Front:**
In the algebraic expansion of $\Delta H = U_i - U_f$, which squared terms cancel out in the numerator when substituting $V = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$?

**Hint:**
Expand $(C_1 V_1^2 + C_2 V_2^2)(C_1 + C_2)$ and subtract $(C_1 V_1 + C_2 V_2)^2$.

**Solution:**
**Answer:** 
1. The numerator expansion yields $(C_1^2 V_1^2 + C_1 C_2 V_1^2 + C_1 C_2 V_2^2 + C_2^2 V_2^2) - (C_1^2 V_1^2 + C_2^2 V_2^2 + 2 C_1 C_2 V_1 V_2)$.
2. The cross-terms $C_1^2 V_1^2$ and $C_2^2 V_2^2$ cancel out completely, leaving $C_1 C_2(V_1^2 + V_2^2 - 2 V_1 V_2)$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [capacitors, completing-square, heat-loss]
- **Source:** "Derivation of Heat Loss During Redistribution"

**Front:**
Complete the final step of the heat-loss derivation by converting the numerator term $C_1 C_2 (V_1^2 + V_2^2 - 2 V_1 V_2)$ into its factored form.

**Hint:**
Recognize the algebraic identity for $(V_1 - V_2)^2$.

**Solution:**
**Answer:** 
1. Recognize that $V_1^2 + V_2^2 - 2 V_1 V_2 = (V_1 - V_2)^2$.
2. Place this over the common denominator $2(C_1 + C_2)$.
3. Obtain $\Delta H = \frac{1}{2} \left(\frac{C_1 C_2}{C_1 + C_2}\right) (V_1 - V_2)^2$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [capacitors, numerical-calculation]
- **Source:** "Progressive Worked Examples"

**Front:**
A $4\,\mu\text{F}$ capacitor charged to $50\,\text{V}$ is connected in parallel with a $6\,\mu\text{F}$ capacitor charged to $20\,\text{V}$ with **opposite polarity** ($+$ to $-$). Calculate the heat energy lost $\Delta H$.

**Hint:**
Use the opposite-polarity heat loss formula $\Delta H = \frac{1}{2} \left(\frac{C_1 C_2}{C_1 + C_2}\right) (V_1 + V_2)^2$.

**Solution:**
**Answer:** 
1. Equivalent capacitance of combination: $\frac{C_1 C_2}{C_1 + C_2} = \frac{4 \times 6}{4 + 6} = 2.4\,\mu\text{F}$.
2. Sum of voltages: $V_1 + V_2 = 50 + 20 = 70\,\text{V}$.
3. $\Delta H = \frac{1}{2} (2.4\,\mu\text{F}) (70\,\text{V})^2 = 1.2 \times 4900 = 5880\,\mu\text{J} = 5.88\,\text{mJ}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [capacitors, numerical-calculation]
- **Source:** "Progressive Worked Examples"

**Front:**
Two capacitors of capacitances $3\,\mu\text{F}$ and $6\,\mu\text{F}$ are charged to $20\,\text{V}$ and $10\,\text{V}$ respectively, and connected with **similar polarity**. How much heat is dissipated?

**Hint:**
Use $\Delta H = \frac{1}{2} \left(\frac{C_1 C_2}{C_1 + C_2}\right) (V_1 - V_2)^2$.

**Solution:**
**Answer:** 
1. Series capacitance: $\frac{3 \times 6}{3 + 6} = 2\,\mu\text{F}$.
2. Voltage difference: $V_1 - V_2 = 20 - 10 = 10\,\text{V}$.
3. $\Delta H = \frac{1}{2} (2\,\mu\text{F}) (10\,\text{V})^2 = 100\,\mu\text{J}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [capacitors, polarity-comparison, energy-loss]
- **Source:** "Derivation of Heat Loss During Redistribution"

**Front:**
Compare energy loss between same-polarity and opposite-polarity connections: for identical initial capacitors and voltages, which connection dissipates more heat and why?

**Hint:**
Examine whether $(V_1 + V_2)^2$ is larger than $(V_1 - V_2)^2$.

**Solution:**
**Answer:** Opposite-polarity connections dissipate significantly more heat because the energy loss factor depends on $(V_1 + V_2)^2$ rather than $(V_1 - V_2)^2$, resulting from massive charge cancellation and current surge across the wires.

---

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [capacitors, charge-vs-energy]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
Compare the conservation status of electric charge versus electrostatic energy when two charged capacitors are connected together by a wire.

**Hint:**
One is strictly conserved in isolated systems; the other is always non-conserved in resistive circuits.

**Solution:**
**Answer:** 
1. Electric charge is strictly conserved ($Q_{\text{total}} = \text{constant}$).
2. Electrostatic energy is **not** conserved ($U_f < U_i$), with the deficit converted into Joule heating.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [capacitors, energy-conservation, traps]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
**JEE Trap:** A student equates $\frac{1}{2}C_1 V_1^2 + \frac{1}{2}C_2 V_2^2 = \frac{1}{2}(C_1 + C_2)V^2$ to solve for the common potential $V$. Why is this equation invalid?

**Hint:**
Does electrostatic energy remain constant during charge redistribution?

**Solution:**
**Answer:** This equation assumes electrostatic energy is conserved, which is false. Energy is lost as Joule heat during redistribution. The correct conservation law to use is conservation of **charge** ($C_1 V_1 + C_2 V_2 = (C_1 + C_2)V$).

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [capacitors, sign-convention, traps]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
**JEE Trap:** When connecting two capacitors with opposite polarity ($+$ to $-$), a student computes $\Delta H$ using $(V_1 - V_2)^2$. What error does this introduce?

**Hint:**
Opposite polarity means charges neutralize partially, requiring the sum of voltages squared.

**Solution:**
**Answer:** Using $(V_1 - V_2)^2$ drastically underestimates the heat loss for opposite-polarity connections. When $+$ is connected to $-$, the correct voltage term is $(V_1 + V_2)^2$ because net charge redistribution involves larger potential swings.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [capacitors, battery-connected, traps]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
**JEE Trap:** A student applies the formula $\Delta H = \frac{1}{2}\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$ to two capacitors being connected while a battery remains connected across them. Why does this fail?

**Hint:**
The derivation assumes an isolated system with no external source supplying energy.

**Solution:**
**Answer:** The heat loss formula assumes an isolated system where total charge is constant and no external battery supplies or absorbs charge/energy. If a battery remains connected, the battery does work, invalidating the isolated charge-sharing formula.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [capacitors, circuit-diagram, visualization]
- **Source:** "Sharing of Charge Between Two Charged Capacitors"

**Front:**
Refer to the parallel capacitor connection diagram: what ensures that both capacitors ultimately settle at the exact same potential $V$?

**Hint:**
Look at how the conductive top plates and bottom plates are joined.

**Solution:**
**Answer:** The shared conductive wires or terminal busses create equipotential nodes connecting all positive plates together and all negative plates together, forcing $V_1 = V_2 = V$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [capacitors, switch-circuit, visualization]
- **Source:** "Derivation of Heat Loss During Redistribution"

**Front:**
In the two-capacitor circuit diagram with an open switch, what physical event triggers the immediate transition from initial stored energy $U_i$ to lower final energy $U_f$?

**Hint:**
Think about closing the switch between the charged and uncharged capacitors.

**Solution:**
**Answer:** Closing the switch completes the conducting path, allowing charge to rush through the connecting wires, which generates a transient current and Joule heating until equilibrium is reached.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [capacitors, heat-loss, mcq-practice]
- **Source:** "Quick Check / Quiz Adaptation"

**Front:**
Two capacitors of capacitances $4\,\mu\text{F}$ and $6\,\mu\text{F}$ are charged to $10\,\text{V}$ and $20\,\text{V}$ respectively, and connected in parallel with similar polarity. How much heat energy is dissipated in the wires?

**Hint:**
Use $\Delta H = \frac{1}{2}\left(\frac{C_1 C_2}{C_1 + C_2}\right)(V_1 - V_2)^2$.

**Solution:**
**Answer:** 
1. Series equivalent capacitance: $\frac{4 \times 6}{4 + 6} = 2.4\,\mu\text{F}$.
2. Voltage difference: $|10 - 20| = 10\,\text{V}$.
3. $\Delta H = \frac{1}{2}(2.4\,\mu\text{F})(10\,\text{V})^2 = 1.2 \times 100 = 120\,\mu\text{J}$.
