---
deckId: "jee-physics-capacitance-rc-circuits-transient-analysis-deck-01"
lessonId: "jee-physics-capacitance-rc-circuits-transient-analysis"
title: "RC Charging, Discharging and the Time Constant"
subject: "Physics"
chapter: "Capacitance"
description: "Single-loop RC charging and discharging equations, the time constant, energy loss during charging, extreme-state behavior, and core single-loop worked problems."
cardCount: 20
---

# RC Charging, Discharging and the Time Constant

Single-loop RC charging and discharging equations, the time constant, energy loss during charging, extreme-state behavior, and core single-loop worked problems.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** rc-circuits, time-constant, definitions
- **Source:** Time Constant ($\tau = RC$) and Exponential Curves

**Front:**
What is the time constant of an RC circuit, and what are its SI units?

**Hint:**
Think about the product of the circuit's resistance and capacitance and check its dimensions.

**Solution:**
**Answer:** $\tau = RC$, with units of seconds ($\text{s}$).

- Multiplying resistance ($\Omega$) by capacitance ($\text{F}$) gives a time.
- $\tau$ sets the timescale for how quickly the RC circuit responds.
- It appears in the denominator of every exponential in the transient equations.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** rc-circuits, charging, initial-condition
- **Source:** Charging of an Initially Uncharged Capacitor

**Front:**
An initially uncharged capacitor is connected in series with a battery of emf $\varepsilon$ and a resistor $R$ at $t=0$. How does the capacitor behave just after the switch is closed, and what is the initial current?

**Hint:**
Use the relation between charge and potential difference for a capacitor that has no charge yet.

**Solution:**
**Answer:** It behaves like a simple conducting wire (short circuit), and the initial current is $I_0 = \frac{\varepsilon}{R}$.

- At $t=0$, $q=0$, so $V_C=\frac{q}{C}=0$.
- With zero potential difference across the capacitor, the full emf appears across $R$.
- Hence $I_0=\frac{\varepsilon}{R}$ is the maximum current.

## Card 3

- **Type:** definition
- **Difficulty:** easy
- **Tags:** rc-circuits, steady-state, open-circuit
- **Source:** Charging of an Initially Uncharged Capacitor

**Front:**
What is the steady-state behavior of a capacitor after a very long time ($t \to \infty$) in a DC series RC charging circuit?

**Hint:**
Think about the capacitor's potential difference approaching the battery emf and what that does to the current.

**Solution:**
**Answer:** It acts like an open circuit, with zero current, $V_C=\varepsilon$, and maximum charge $q_0=\varepsilon C$.

- Once $V_C$ reaches $\varepsilon$, the capacitor voltage opposes the battery completely.
- No more charge flows, so $I=0$ in steady state.
- The stored charge is $q_0=C\varepsilon$.

## Card 4

- **Type:** formula
- **Difficulty:** medium
- **Tags:** rc-circuits, charging, formulas
- **Source:** KVL Derivation of Charge, Voltage, and Current

**Front:**
Write the charging equations for the charge $q(t)$ and capacitor voltage $V_C(t)$ of an initially uncharged capacitor $C$ charged by emf $\varepsilon$ through resistance $R$.

**Hint:**
Relate the capacitor voltage to the fraction of the final charge that has arrived after time $t$.

**Solution:**
**Answer:** $q(t)=\varepsilon C\left(1-e^{-t/RC}\right)$ and $V_C(t)=\varepsilon\left(1-e^{-t/RC}\right)$.

- Final steady-state charge is $q_0=\varepsilon C$.
- Both quantities start at $0$ at $t=0$ and rise exponentially.
- Valid for an initially uncharged capacitor in a series RC circuit.

## Card 5

- **Type:** formula
- **Difficulty:** medium
- **Tags:** rc-circuits, charging, current, formulas
- **Source:** KVL Derivation of Charge, Voltage, and Current

**Front:**
Write the transient charging current $I(t)$ and the resistor voltage $V_R(t)$ in a series RC circuit with emf $\varepsilon$ and resistance $R$.

**Hint:**
Differentiate the charging charge expression, and use Ohm's law across the resistor.

**Solution:**
**Answer:** $I(t)=\frac{\varepsilon}{R}e^{-t/RC}=I_0e^{-t/RC}$ and $V_R(t)=\varepsilon e^{-t/RC}$.

- $I(t)=\frac{dq}{dt}$ gives the exponentially decaying charging current.
- $V_R(t)=I(t)R=\varepsilon e^{-t/RC}$.
- At every instant, $V_C(t)+V_R(t)=\varepsilon$.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** rc-circuits, discharging, formulas
- **Source:** KVL Derivation of Discharging Equations

**Front:**
A capacitor $C$ initially charged to $Q$ (voltage $V_0=Q/C$) is discharged through resistance $R$. Write $q(t)$ and $V(t)$.

**Hint:**
Start from the single-loop KVL equation for a capacitor discharging through $R$.

**Solution:**
**Answer:** $q(t)=Qe^{-t/RC}$ and $V(t)=V_0e^{-t/RC}$.

- The remaining charge decays exponentially from $Q$.
- Dividing by $C$ gives $V(t)=\frac{Q}{C}e^{-t/RC}=V_0e^{-t/RC}$.
- After one time constant, both fall to $37\%$ of their initial values.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** rc-circuits, heat, energy, formulas
- **Source:** Heat Dissipated During Charging

**Front:**
What is the total heat dissipated in the resistor when an initially uncharged capacitor $C$ is fully charged by a battery of emf $\varepsilon$?

**Hint:**
Compare the work done by the battery with the electrostatic energy finally stored in the capacitor.

**Solution:**
**Answer:** $H=\frac{1}{2}C\varepsilon^2$, independent of $R$.

- Battery work: $W_{\text{battery}}=Q\varepsilon=C\varepsilon^2$.
- Energy stored: $\Delta U=\frac{1}{2}C\varepsilon^2$.
- By energy conservation, $H=W_{\text{battery}}-\Delta U=\frac{1}{2}C\varepsilon^2$.
- Trap: the result does not depend on the resistance $R$.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** rc-circuits, initial-charge, charging, formulas
- **Source:** Charging with an Initial Charge $q_0$

**Front:**
A capacitor $C$ already carrying charge $q_0$ is connected to a battery of emf $V$ and internal resistance $r$ (positive plate to positive terminal). Write the total charge on the capacitor at time $t$.

**Hint:**
Superpose the standard charging term for the new charge with the decaying initial charge.

**Solution:**
**Answer:** $q_{\text{total}}(t)=CV\left(1-e^{-t/rC}\right)+q_0e^{-t/rC}$.

- The additional charge driven by the battery follows the usual charging term.
- The initial charge decays as $q_0e^{-t/rC}$.
- When $q_0=0$, the result reduces to standard charging.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** rc-circuits, charging, derivation, kvl
- **Source:** KVL Derivation of Charge, Voltage, and Current

**Front:**
Derive the charging equation $q(t)=\varepsilon C\left(1-e^{-t/RC}\right)$ for an initially uncharged capacitor from Kirchhoff's Voltage Law.

**Hint:**
Apply KVL around the loop and separate the $q$ and $t$ variables before integrating.

**Solution:**
**Answer:** KVL gives $\varepsilon-iR-\frac{q}{C}=0$, which integrates to $q(t)=\varepsilon C\left(1-e^{-t/RC}\right)$.

- Substitute $i=\frac{dq}{dt}$: $\frac{dq}{dt}=\frac{\varepsilon C-q}{RC}$.
- Separate variables: $\frac{dq}{\varepsilon C-q}=\frac{dt}{RC}$.
- Integrate from $q=0$ at $t=0$: $\ln\left(\frac{\varepsilon C}{\varepsilon C-q}\right)=\frac{t}{RC}$.
- Rearranging gives $q(t)=\varepsilon C\left(1-e^{-t/RC}\right)$.

## Card 10

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** rc-circuits, discharging, derivation, kvl
- **Source:** KVL Derivation of Discharging Equations

**Front:**
Derive $q(t)=Qe^{-t/RC}$ for a capacitor of initial charge $Q$ discharging through resistance $R$.

**Hint:**
Use KVL with the sign convention for a decreasing capacitor charge.

**Solution:**
**Answer:** With $i=-\frac{dq}{dt}$, KVL gives $q(t)=Qe^{-t/RC}$.

- Around the loop: $+\frac{q}{C}-iR=0$, so $i=\frac{q}{RC}$.
- Since $q$ is decreasing, $i=-\frac{dq}{dt}$, giving $-\frac{dq}{q}=\frac{dt}{RC}$.
- Integrate from $q=Q$ at $t=0$: $\ln\left(\frac{q}{Q}\right)=-\frac{t}{RC}$.
- Hence $q(t)=Qe^{-t/RC}$.

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** rc-circuits, worked-example, capacitance
- **Source:** Example 1: Finding Capacitance from Charging Voltage Data

**Front:**
A capacitor connected to a $36\ \text{V}$ battery through a $20\ \Omega$ resistor reaches $12.0\ \text{V}$ in $2\ \mu\text{s}$. Taking $\ln(3/2)=0.405$, find its capacitance.

**Hint:**
Use the charging voltage equation and solve for the exponential factor first.

**Solution:**
**Answer:** $C\approx 0.25\ \mu\text{F}$.

- $12=36\left(1-e^{-t/RC}\right)\implies e^{-t/RC}=\frac{2}{3}$.
- $\frac{t}{RC}=\ln\left(\frac{3}{2}\right)=0.405\implies RC=\frac{2\ \mu\text{s}}{0.405}=4.936\ \mu\text{s}$.
- $C=\frac{RC}{R}=\frac{4.936\ \mu\text{s}}{20\ \Omega}\approx 0.25\ \mu\text{F}$.
- Trap: divide the time constant by $R$; do not multiply by $R$.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** rc-circuits, worked-example, half-charge
- **Source:** Example 2: Charging and Shorting (Discharging) an RC Circuit

**Front:**
A $1\ \mu\text{F}$ capacitor is charged by a $2\ \text{V}$ cell through $10^7\ \Omega$. How long does it take to acquire half of its steady-state charge? (Take $\ln 2=0.693$.)

**Hint:**
Half of the steady-state charge determines the value of the exponential factor.

**Solution:**
**Answer:** $t\approx 6.93\ \text{s}$.

- $\tau=RC=(10^7\ \Omega)(1\times10^{-6}\ \text{F})=10\ \text{s}$.
- $\frac{Q_0}{2}=Q_0\left(1-e^{-t/RC}\right)\implies e^{-t/RC}=\frac{1}{2}$.
- $\frac{t}{RC}=\ln 2\implies t=10\times0.693=6.93\ \text{s}$.
- Trap: half charge is reached at $\tau\ln 2$, not at $t=\tau$ (which gives $63\%$).

## Card 13

- **Type:** application
- **Difficulty:** hard
- **Tags:** rc-circuits, worked-example, heat, integration
- **Source:** Example 3: Heat Dissipated During a Finite Time Interval of Discharging

**Front:**
A $5.0\ \mu\text{F}$ capacitor carrying $20\ \mu\text{C}$ discharges through a $5.0\ \Omega$ wire. Find the heat dissipated between $25\ \mu\text{s}$ and $50\ \mu\text{s}$. (Given $e^{-2}=0.135$.)

**Hint:**
Compute the initial current and time constant, then integrate Joule power over the stated interval.

**Solution:**
**Answer:** $H\approx 4.7\ \mu\text{J}$.

- $\tau=RC=(5.0\ \Omega)(5.0\ \mu\text{F})=25\ \mu\text{s}$ and $i_0=\frac{Q}{RC}=0.8\ \text{A}$.
- $H=\int_{25\ \mu\text{s}}^{50\ \mu\text{s}} i_0^2R\,e^{-2t/\tau}dt$.
- $H=40\times10^{-6}\left(e^{-2}-e^{-4}\right)=40\times10^{-6}(0.135-0.018225)\approx4.7\ \mu\text{J}$.
- Trap: integrate only over the given time interval, not from $0$ to $\infty$.

## Card 14

- **Type:** application
- **Difficulty:** easy
- **Tags:** rc-circuits, quick-check, charging
- **Source:** Quick Check (Try It Yourself)

**Front:**
A $4\ \mu\text{F}$ uncharged capacitor is charged through a $2.5\ \text{M}\Omega$ resistor using a $10\ \text{V}$ battery. What is its charge after $10\ \text{s}$?

**Hint:**
First find the time constant and the maximum charge, then compare $t$ with $\tau$.

**Solution:**
**Answer:** $q(10\ \text{s})\approx 25.2\ \mu\text{C}$.

- $\tau=RC=(2.5\times10^6\ \Omega)(4\times10^{-6}\ \text{F})=10\ \text{s}$.
- $q_0=C\varepsilon=(4\ \mu\text{F})(10\ \text{V})=40\ \mu\text{C}$.
- Since $t=10\ \text{s}=\tau$, $q=0.63q_0=0.63\times40\ \mu\text{C}=25.2\ \mu\text{C}$.
- Trap: use $63\%$ of the maximum charge at one time constant, not $63\%$ of the battery voltage directly as charge.

## Card 15

- **Type:** comparison
- **Difficulty:** easy
- **Tags:** rc-circuits, charging-curves, time-constant
- **Source:** Comparing Charging Curves with Different Time Constants

**Front:**
Two RC charging curves use the same battery emf $\varepsilon$. Curve (1) rises more steeply and reaches $0.63\varepsilon$ earlier than curve (2). How do their time constants compare?

**Hint:**
Compare when each curve reaches the same fixed fraction of its final voltage.

**Solution:**
**Answer:** $\tau_1<\tau_2$; the curve reaching $0.63\varepsilon$ later has the larger time constant.

- The time constant is the time to reach $63\%$ of the final voltage.
- Earlier/steeper rise means a shorter time to $0.63\varepsilon$, so a smaller $\tau$.
- Since $\tau=RC$, a larger $\tau$ corresponds to a larger effective resistance or capacitance.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** rc-circuits, graphs, discharging, charging
- **Source:** KVL Derivation of Discharging Equations

**Front:**
On the same $I$–$t$ axes, how do the charging and discharging current curves differ in starting value, sign, and approach to zero?

**Hint:**
Consider the direction of charge flow during charging versus discharging.

**Solution:**
**Answer:** Charging starts at $+I_0$ and decays to $0$; discharging starts at $-I_0$ and decays toward $0$.

- Charging current follows $I(t)=I_0e^{-t/RC}$ with $I_0=\frac{\varepsilon}{R}$.
- Discharging current has the same exponential decay but opposite direction, shown on the negative side of the axis.
- Trap: do not give discharging current the same sign as charging current on a signed graph.

## Card 17

- **Type:** trap
- **Difficulty:** medium
- **Tags:** rc-circuits, heat, misconceptions
- **Source:** Common Mistakes and JEE Traps

**Front:**
True or false: in an initially uncharged series RC circuit, increasing $R$ increases the total heat dissipated while charging the capacitor fully. Explain.

**Hint:**
Think about energy conservation, not the instantaneous power or current.

**Solution:**
**Answer:** False. The total heat is always $H=\frac{1}{2}C\varepsilon^2$, independent of $R$.

- A larger $R$ reduces the charging current and slows the process.
- The battery still supplies $C\varepsilon^2$, and the capacitor stores $\frac{1}{2}C\varepsilon^2$.
- Therefore the remaining $\frac{1}{2}C\varepsilon^2$ is dissipated as heat regardless of $R$.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** rc-circuits, discharging, misconceptions, signs
- **Source:** Common Mistakes and JEE Traps

**Front:**
A student writes $i=\frac{dq}{dt}$ for the remaining charge $q(t)$ on a discharging capacitor. Why is a minus sign needed?

**Hint:**
Check whether the remaining charge $q(t)$ is increasing or decreasing in time.

**Solution:**
**Answer:** Because $q$ is decreasing, the current magnitude is $i=-\frac{dq}{dt}$.

- During discharging, $q(t)=Qe^{-t/RC}$ decreases with time, so $\frac{dq}{dt}<0$.
- Current magnitude must be positive: $i=-\frac{dq}{dt}=\frac{Q}{RC}e^{-t/RC}$.
- This current flows opposite to the charging current.

## Card 19

- **Type:** diagram
- **Difficulty:** easy
- **Tags:** rc-circuits, curves, diagram
- **Source:** Progressive Worked Examples
- **Asset:** assets/capacitor-charge-discharge-curves.webp

**Front:**
The figure shows capacitor charge–discharge curves. Identify which exponential represents charging and which represents discharging, and state the limits each curve approaches.

**Hint:**
Look at whether the curves start from zero or from a finite maximum charge.

**Solution:**
**Answer:** The curve starting at zero and rising is charging (approaches maximum charge/voltage); the curve starting at a finite maximum and falling is discharging (approaches zero).

- Charging: exponential rise from $q=0$ toward $q_0=\varepsilon C$ (or $V_C$ toward $\varepsilon$).
- Discharging: exponential fall from $Q$ (or $V_0$) toward $0$.
- Both evolve on the timescale set by $\tau=RC$.

## Card 20

- **Type:** quiz
- **Difficulty:** easy
- **Tags:** rc-circuits, quick-check, time-constant
- **Source:** Time Constant ($\tau = RC$) and Exponential Curves

**Front:**
Quick check: during charging of an initially uncharged series RC capacitor, at $t=\tau=RC$ what fraction of the final capacitor voltage has appeared, and what fraction of the initial current remains?

**Hint:**
Recall the exponential factors at one time constant for charging voltage and current.

**Solution:**
**Answer:** $V_C(\tau)=0.63\,\varepsilon$ and $I(\tau)=0.37\,I_0$.

- $V_C(t)=\varepsilon\left(1-e^{-t/RC}\right)$, and at $t=RC$, $e^{-1}\approx0.37$, so $V_C=0.63\varepsilon$.
- $I(t)=I_0e^{-t/RC}$, so at $t=RC$, $I=0.37I_0$.
- Trap: the voltage rises to $63\%$ while the current falls to $37\%$; do not swap these fractions.
