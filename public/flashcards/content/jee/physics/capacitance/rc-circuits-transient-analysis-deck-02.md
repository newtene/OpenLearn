---
deckId: "jee-physics-capacitance-rc-circuits-transient-analysis-deck-02"
lessonId: "jee-physics-capacitance-rc-circuits-transient-analysis"
title: "Multi-Branch RC Circuits, Thevenin Method and Worked Examples"
subject: "Physics"
chapter: "Capacitance"
description: "Multi-branch RC behavior at t=0 and steady state, Thevenin reduction for single-capacitor networks, and the lesson's worked examples."
cardCount: 20
---

# Multi-Branch RC Circuits, Thevenin Method and Worked Examples

Multi-branch RC behavior at t=0 and steady state, Thevenin reduction for single-capacitor networks, and the lesson's worked examples.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** rc-circuits, thevenin, definitions
- **Source:** Thevenin's Theorem for Single-Capacitor RC Circuits

**Front:**
State Thevenin's theorem as applied to a single-capacitor RC circuit connected to a linear network of batteries and resistors.

**Hint:**
Think of reducing the network as seen from the capacitor terminals.

**Solution:**
**Answer:** Any linear network containing emf sources and resistances can be replaced by a single voltage source $V_{\text{Th}}$ in series with a single resistance $R_{\text{Th}}$ (also called $R_{\text{eff}}$).

- The replacement is made across the two terminals where the capacitor is connected.
- This turns the complex network into a simple series RC charging circuit.
- It lets you find $\tau=R_{\text{eff}}C$ and $q(t)$ without writing multi-loop KVL.

## Card 2

- **Type:** definition
- **Difficulty:** medium
- **Tags:** rc-circuits, thevenin, effective-resistance
- **Source:** Thevenin's Theorem for Single-Capacitor RC Circuits

**Front:**
In Thevenin's method, how is $R_{\text{eff}}$ found, and how is it used to get the time constant?

**Hint:**
Consider what an ideal voltage source becomes when you find equivalent resistance.

**Solution:**
**Answer:** Remove the capacitor (open its terminals $A$ and $B$), replace all ideal batteries with short circuits (or their internal resistances), find the equivalent resistance between $A$ and $B$; then $\tau=R_{\text{eff}}C$.

- The capacitor is treated as open while finding the resistance it "sees".
- Ideal voltage sources become wires (zero internal resistance).
- The resulting resistance is $R_{\text{eff}}=R_{\text{Th}}$.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** rc-circuits, thevenin, steady-state
- **Source:** Thevenin's Theorem for Single-Capacitor RC Circuits

**Front:**
In the Thevenin method for an initially uncharged capacitor, what is $Q_{\text{st}}$ and how is it determined?

**Hint:**
It is the final charge after the transient has died out, evaluated with the capacitor open.

**Solution:**
**Answer:** $Q_{\text{st}}$ is the steady-state charge on the capacitor; it is found with the batteries restored and the capacitor terminals open, then $Q_{\text{st}}=C\,V_C$.

- In steady state, the capacitor branch carries no current.
- Find the potential difference $V_C$ across the open capacitor terminals from the restored network.
- Then $Q_{\text{st}}=CV_C$.

## Card 4

- **Type:** formula
- **Difficulty:** medium
- **Tags:** rc-circuits, thevenin, formulas
- **Source:** Thevenin's Theorem for Single-Capacitor RC Circuits

**Front:**
Using Thevenin's method, write $\tau$ and $q(t)$ for an initially uncharged capacitor $C$ in a single-capacitor RC network.

**Hint:**
Combine the equivalent resistance with $C$, then use the standard exponential charging form.

**Solution:**
**Answer:** $\tau=R_{\text{eff}}C$ and $q(t)=Q_{\text{st}}\left(1-e^{-t/R_{\text{eff}}C}\right)$.

- $R_{\text{eff}}$ is found with the capacitor removed and ideal batteries shorted.
- $Q_{\text{st}}$ is the steady-state charge with the capacitor open and batteries restored.
- This applies when the capacitor is initially uncharged.

## Card 5

- **Type:** formula
- **Difficulty:** hard
- **Tags:** rc-circuits, thevenin, multi-branch, formulas
- **Source:** Applying Thevenin's Method to the Multi-Branch Circuit

**Front:**
For the multi-branch circuit (battery $\varepsilon$ in series with $R$, followed by parallel branches: a resistor $R$ and a branch with $R$ in series with uncharged $C$), give $R_{\text{eff}}$, $\tau$, $Q_{\text{st}}$, and $q(t)$.

**Hint:**
Open the capacitor branch and short the ideal battery before finding the resistance seen from the capacitor terminals.

**Solution:**
**Answer:** $R_{\text{eff}}=\frac{3R}{2}$, $\tau=\frac{3RC}{2}$, $Q_{\text{st}}=\frac{\varepsilon C}{2}$, and $q(t)=\frac{\varepsilon C}{2}\left(1-e^{-2t/3RC}\right)$.

- $R_{\text{eff}}=R+(R\parallel R)=R+\frac{R}{2}=\frac{3R}{2}$.
- $\tau=R_{\text{eff}}C=\frac{3RC}{2}$.
- In steady state $I_2=0$, so $V_C=\frac{\varepsilon}{2}$ and $Q_{\text{st}}=\frac{\varepsilon C}{2}$.
- Substitute into $q(t)=Q_{\text{st}}\left(1-e^{-t/\tau}\right)$.
- Trap: the exponent is $2t/3RC$, not $t/RC$.

## Card 6

- **Type:** formula
- **Difficulty:** hard
- **Tags:** rc-circuits, worked-example, pre-charged, formulas
- **Source:** Example 4: Two-Capacitor RC Loop with One Pre-Charged Capacitor

**Front:**
In a single-loop circuit with battery $\varepsilon$, resistor $R$, $C_1$ initially uncharged, and $C_2$ initially charged to $2\varepsilon$ ($C_1=C_2=C$), what is the current $i(t)$?

**Hint:**
Apply KVL including the initial charge on $C_2$, then differentiate the resulting charge expression.

**Solution:**
**Answer:** $i(t)=\frac{3\varepsilon}{R}e^{-2t/RC}$.

- The KVL/integration result for the additional charge is $q(t)=\frac{3}{2}\varepsilon C\left(1-e^{-2t/RC}\right)$.
- Differentiate: $i(t)=\frac{dq}{dt}=\frac{3\varepsilon}{R}e^{-2t/RC}$.
- Trap: the initial current is $3\varepsilon/R$, not $\varepsilon/R$, because the pre-charged $C_2$ drives charge around the loop.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** rc-circuits, worked-example, parallel-capacitors, formulas
- **Source:** Example 5: Parallel Capacitor Branches in an RC Circuit

**Front:**
Two identical uncharged capacitors $C$ are in parallel, in series with resistor $R$ and battery $\varepsilon$. Write $C_{\text{eq}}$, $\tau$, $q_1(t)=q_2(t)$, and $i_1(t)=i_2(t)$.

**Hint:**
Replace the parallel pair by one equivalent capacitor and split the total equally.

**Solution:**
**Answer:** $C_{\text{eq}}=2C$, $\tau=2RC$, $q_1=q_2=\varepsilon C\left(1-e^{-t/2RC}\right)$, and $i_1=i_2=\frac{\varepsilon}{2R}e^{-t/2RC}$.

- Parallel capacitors add: $C_{\text{eq}}=C+C=2C$.
- Total charge: $q(t)=2\varepsilon C\left(1-e^{-t/2RC}\right)$.
- Equal branches share charge and current equally.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** rc-circuits, equivalent-capacitance, formulas
- **Source:** Example 5: Parallel Capacitor Branches in an RC Circuit

**Front:**
For a single-battery network with capacitors $C_1, C_2$ in series and resistors $R_1, R_2$ in parallel, write $C_{\text{eq}}$, $R_{\text{eq}}$, and $\tau$.

**Hint:**
Use the series rule for capacitors and the parallel rule for resistors before multiplying.

**Solution:**
**Answer:** $C_{\text{eq}}=\frac{C_1C_2}{C_1+C_2}$, $R_{\text{eq}}=\frac{R_1R_2}{R_1+R_2}$, and $\tau=R_{\text{eq}}C_{\text{eq}}$.

- Series capacitors combine reciprocally.
- Parallel resistors combine reciprocally.
- The time constant uses the product of the two equivalents.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** rc-circuits, multi-branch, derivation, initial-state
- **Source:** Behavior at $t = 0$ (Just After Switch Is Closed)

**Front:**
For the multi-branch circuit (battery $\varepsilon$ in series with $R$, then parallel branches: $R$ and $R+C$ with $C$ initially uncharged), derive $I_1$, $I_2$, and $I_3$ just after the switch is closed.

**Hint:**
Treat the uncharged capacitor as a zero-resistance path and combine the parallel branches.

**Solution:**
**Answer:** $I_1=\frac{2\varepsilon}{3R}$ and $I_2=I_3=\frac{\varepsilon}{3R}$.

- At $t=0$, $V_C=0$, so the capacitor acts as a short circuit.
- The two parallel branches each have resistance $R$, giving $R\parallel R=\frac{R}{2}$.
- Total resistance: $R_{\text{eq}}=R+\frac{R}{2}=\frac{3R}{2}\implies I_1=\frac{\varepsilon}{3R/2}=\frac{2\varepsilon}{3R}$.
- Equal branches split equally: $I_2=I_3=\frac{I_1}{2}=\frac{\varepsilon}{3R}$, with $\frac{dQ}{dt}=I_2$ and $Q=0$.

## Card 10

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** rc-circuits, worked-example, derivation, kvl
- **Source:** Example 4: Two-Capacitor RC Loop with One Pre-Charged Capacitor

**Front:**
In Example 4 ($C_1=C_2=C$, $C_1$ uncharged, $C_2$ initially $2\varepsilon$), derive the differential equation for the additional charge $q(t)$ flowing from the battery.

**Hint:**
Write the charge on each plate in terms of the additional charge $q$, then use $i=dq/dt$.

**Solution:**
**Answer:** $3\varepsilon C-2q=RC\frac{dq}{dt}$, integrating to $q(t)=\frac{3}{2}\varepsilon C\left(1-e^{-2t/RC}\right)$.

- Plate charges: $C_1$ has $+q/-q$; $C_2$ plate $A$ has $q-2\varepsilon C$ and plate $B$ has $2\varepsilon C-q$.
- KVL: $\varepsilon-\frac{q}{C}-iR-\frac{q-2\varepsilon C}{C}=0\implies3\varepsilon-iR=\frac{2q}{C}$.
- Multiply by $C$ and use $i=\frac{dq}{dt}$: $3\varepsilon C-2q=RC\frac{dq}{dt}$.
- Separate and integrate from $q=0$ at $t=0$ to get $q(t)=\frac{3}{2}\varepsilon C\left(1-e^{-2t/RC}\right)$.

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** rc-circuits, worked-example, discharging
- **Source:** Example 2: Charging and Shorting (Discharging) an RC Circuit

**Front:**
A $1\ \mu\text{F}$ capacitor is fully charged by a $2\ \text{V}$ cell through $10^7\ \Omega$, then the cell is shorted at $t=0$. Find the charge remaining at $t=50\ \text{s}$. (Given $e^{-5}=6.73\times10^{-3}$.)

**Hint:**
Find the time constant and initial charge first, then use the discharging law.

**Solution:**
**Answer:** $q(50\ \text{s})=1.346\times10^{-8}\ \text{C}$.

- $\tau=RC=(10^7\ \Omega)(1\times10^{-6}\ \text{F})=10\ \text{s}$.
- Initial charge: $q_0=CV=(1\ \mu\text{F})(2\ \text{V})=2\times10^{-6}\ \text{C}$.
- $q(t)=q_0e^{-t/RC}=2\times10^{-6}e^{-50/10}=2\times10^{-6}(6.73\times10^{-3})=1.346\times10^{-8}\ \text{C}$.
- Trap: after shorting, the capacitor discharges through the same $R$; do not keep the battery in the loop.

## Card 12

- **Type:** application
- **Difficulty:** hard
- **Tags:** rc-circuits, worked-example, pre-charged
- **Source:** Example 4: Two-Capacitor RC Loop with One Pre-Charged Capacitor

**Front:**
In Example 4, find the charge on plate $B$ of $C_2$ as a function of time and its final steady-state value.

**Hint:**
Plate $B$ starts with $+2\varepsilon C$; subtract the additional charge that has flowed.

**Solution:**
**Answer:** $q_2(t)=2\varepsilon C-q(t)=\frac{\varepsilon C}{2}+\frac{3}{2}\varepsilon C e^{-2t/RC}$, which tends to $\frac{\varepsilon C}{2}$ as $t\to\infty$.

- From integration, $q(t)=\frac{3}{2}\varepsilon C\left(1-e^{-2t/RC}\right)$.
- Plate $B$ charge: $2\varepsilon C-q(t)=\frac{\varepsilon C}{2}+\frac{3}{2}\varepsilon C e^{-2t/RC}$.
- At $t=0$ this gives $2\varepsilon C$; as $t\to\infty$ it reduces to $\frac{\varepsilon C}{2}$.
- Trap: the final charge is not the initial $2\varepsilon C$; the pre-charged capacitor redistributes charge with the battery and $C_1$.

## Card 13

- **Type:** application
- **Difficulty:** medium
- **Tags:** rc-circuits, worked-example, equivalent-circuits
- **Source:** Example 5: Parallel Capacitor Branches in an RC Circuit

**Front:**
Capacitors $C_1=3\ \mu\text{F}$ and $C_2=6\ \mu\text{F}$ are in series, while resistors $R_1=4\ \Omega$ and $R_2=12\ \Omega$ are in parallel in a single-battery network. Find $C_{\text{eq}}$, $R_{\text{eq}}$, and $\tau$.

**Hint:**
Reduce the capacitors in series and the resistors in parallel, then multiply the equivalents.

**Solution:**
**Answer:** $C_{\text{eq}}=2\ \mu\text{F}$, $R_{\text{eq}}=3\ \Omega$, and $\tau=6\ \mu\text{s}$.

- $C_{\text{eq}}=\frac{C_1C_2}{C_1+C_2}=\frac{3\times6}{3+6}=2\ \mu\text{F}$.
- $R_{\text{eq}}=\frac{R_1R_2}{R_1+R_2}=\frac{4\times12}{4+12}=3\ \Omega$.
- $\tau=R_{\text{eq}}C_{\text{eq}}=(3\ \Omega)(2\ \mu\text{F})=6\ \mu\text{s}$.
- Trap: do not add $3+6$ for series capacitors; series capacitance is the reciprocal sum.

## Card 14

- **Type:** application
- **Difficulty:** easy
- **Tags:** rc-circuits, quick-check, heat
- **Source:** Quick Check (Try It Yourself)

**Front:**
How much total heat is dissipated when a $2\ \mu\text{F}$ capacitor is charged from $0$ to $10\ \text{V}$ in a simple series RC circuit?

**Hint:**
Use the total heat relation for fully charging a capacitor; it is independent of $R$.

**Solution:**
**Answer:** $H=100\ \mu\text{J}$.

- $H=\frac{1}{2}C\varepsilon^2$.
- $H=\frac{1}{2}(2\times10^{-6}\ \text{F})(10\ \text{V})^2=1\times10^{-4}\ \text{J}$.
- So $H=100\ \mu\text{J}$.
- Trap: the battery supplies $200\ \mu\text{J}$; half is stored and half is dissipated as heat.

## Card 15

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** rc-circuits, multi-branch, comparison, steady-state
- **Source:** Summary Table for Multi-Branch RC Circuit

**Front:**
Compare the multi-branch circuit just after closing the switch ($t=0$) with steady state ($t\to\infty$) for $I_1$, the capacitor-branch current $I_2$, and charge $Q$.

**Hint:**
Recall how the capacitor changes from a short at $t=0$ to an open at $t=\infty$.

**Solution:**
**Answer:** At $t=0$: $I_1=\frac{2\varepsilon}{3R}$, $I_2=\frac{\varepsilon}{3R}$, $Q=0$. At $t\to\infty$: $I_1=\frac{\varepsilon}{2R}$, $I_2=0$, $Q=\frac{\varepsilon C}{2}$.

- At $t=0$ the capacitor is a short, so the parallel branches share current equally.
- At $t\to\infty$ the capacitor is open, so $I_2=0$ and the battery drives the two series resistors only.
- Thus $I_1$ decreases from $\frac{2\varepsilon}{3R}$ to $\frac{\varepsilon}{2R}$, while $Q$ rises from $0$ to $\frac{\varepsilon C}{2}$.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** rc-circuits, worked-example, comparison, time-constant
- **Source:** Example 5: Parallel Capacitor Branches in an RC Circuit

**Front:**
Compare the charging time constant of two identical parallel capacitors $C$ in series with $R$ (Example 5) with that of a single capacitor $C$ with the same $R$ and battery.

**Hint:**
Compare the equivalent capacitance of the parallel pair with that of a single capacitor.

**Solution:**
**Answer:** The parallel pair has $\tau=2RC$, twice the single-capacitor value $\tau=RC$, so it charges more slowly.

- Parallel capacitors add: $C_{\text{eq}}=C+C=2C$.
- Time constant: $\tau_{\text{pair}}=R(2C)=2RC$ versus $\tau_{\text{single}}=RC$.
- The pair also stores twice the maximum charge, $2\varepsilon C$ versus $\varepsilon C$.

## Card 17

- **Type:** trap
- **Difficulty:** medium
- **Tags:** rc-circuits, thevenin, misconceptions, time-constant
- **Source:** Common Mistakes and JEE Traps

**Front:**
A student uses $\tau=RC$ with only the resistor directly in series with the capacitor in the multi-branch circuit. Why is this wrong, and what is the correct time constant?

**Hint:**
Ask what resistance the capacitor actually sees once the battery is replaced by a wire.

**Solution:**
**Answer:** You must use the Thevenin resistance across the capacitor terminals: $R_{\text{eff}}=R+(R\parallel R)=\frac{3R}{2}$, so $\tau=\frac{3RC}{2}$, not $RC$.

- Open the capacitor terminals and short the ideal battery.
- The capacitor's own resistor is in series with the parallel combination of the other two resistors.
- Hence $R_{\text{eff}}=\frac{3R}{2}$ and $\tau=R_{\text{eff}}C=\frac{3RC}{2}$.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** rc-circuits, thevenin, misconceptions, sources
- **Source:** Thevenin's Theorem for Single-Capacitor RC Circuits

**Front:**
When finding $R_{\text{eff}}$ for a Thevenin equivalent RC network, should an ideal battery be replaced by an open circuit or a short circuit? Why?

**Hint:**
Consider the internal resistance of an ideal emf.

**Solution:**
**Answer:** Replace it by a short circuit (or by its internal resistance if nonideal), not an open circuit.

- An ideal voltage source has zero internal resistance.
- Replacing it with a short preserves the conducting connections of the network.
- Treating it as an open circuit removes a path and gives the wrong $R_{\text{eff}}$ and $\tau$.

## Card 19

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** rc-circuits, thevenin, diagram
- **Source:** Progressive Worked Examples
- **Asset:** assets/thevenin-equivalent-circuit.webp

**Front:**
The figure shows a Thevenin equivalent loop with source $V_{\text{Th}}$, series resistance $R_{\text{Th}}$, and a right-hand element labeled $R_2$. Explain what $V_{\text{Th}}$ and $R_{\text{Th}}$ represent and how this loop models the single-capacitor RC circuit.

**Hint:**
Relate the equivalent source-resistance pair to the network seen from the capacitor terminals.

**Solution:**
**Answer:** $V_{\text{Th}}$ is the equivalent emf of the network seen by the capacitor branch, and $R_{\text{Th}}=R_{\text{eff}}$ is the equivalent series resistance; replacing the right-hand element with capacitor $C$ gives a series RC loop with $\tau=R_{\text{eff}}C$.

- The complex battery-resistor network is reduced to one source and one resistance.
- The capacitor is connected across the equivalent output terminals (shown here with load $R_2$).
- Charging then follows $q(t)=Q_{\text{st}}\left(1-e^{-t/R_{\text{eff}}C}\right)$ for initially uncharged $C$.

## Card 20

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** rc-circuits, worked-example, quick-check, time-constant
- **Source:** Example 4: Two-Capacitor RC Loop with One Pre-Charged Capacitor

**Front:**
Quick check: in the two-capacitor loop of Example 4, the charge approaches its final value with the factor $e^{-2t/RC}$. What is the effective time constant $\tau$, and why?

**Hint:**
Read the exponent of the exponential and relate it to $R$ and the equivalent capacitance of two equal capacitors in series.

**Solution:**
**Answer:** $\tau=\frac{RC}{2}$.

- Two equal capacitors $C$ in series have $C_{\text{eq}}=\frac{C}{2}$.
- The loop's effective time constant is $\tau=RC_{\text{eq}}=\frac{RC}{2}$.
- Therefore the exponent is $-\frac{t}{\tau}=-\frac{2t}{RC}$.
- Trap: having two capacitors does not double $\tau$; in series they reduce the equivalent capacitance.
