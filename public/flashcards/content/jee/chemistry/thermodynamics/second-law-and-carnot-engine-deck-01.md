---
deckId: "jee-chemistry-thermodynamics-second-law-and-carnot-engine-deck-01"
lessonId: "jee-chemistry-thermodynamics-second-law-and-carnot-engine"
title: "Second Law, Heat Engines, and the Carnot Cycle"
subject: "Chemistry"
chapter: "Thermodynamics"
description: "Heat-engine statements of the Second Law, thermal efficiency, and the reversible Carnot cycle with worked applications."
cardCount: 20
---

# Second Law, Heat Engines, and the Carnot Cycle

Heat-engine statements of the Second Law, thermal efficiency, and the reversible Carnot cycle with worked applications.

## Card 1

- **Type:** definition
- **Difficulty:** medium
- **Tags:** second-law, engine-statements, heat-work
- **Source:** Second Law of Thermodynamics: Engine Statements

**Front:**
State the three equivalent engine statements of the Second Law of Thermodynamics.

**Hint:**
Think about complete conversion of heat into work, the direction of spontaneous heat flow, and the asymmetry between heat and work in a cycle.

**Solution:**
**Answer:** (1) No cyclic engine can have complete conversion of heat into work as its only effect without changing the surroundings; (2) heat cannot flow from a cold body to a hot body on its own; (3) complete conversion of heat from a single source into work is impossible in a cyclic process, whereas complete conversion of work into heat is possible.

- The First Law is silent on direction; the Second Law distinguishes disordered energy (heat) from ordered energy (work).
- Converting work completely into heat (for example, through friction) happens naturally, but the reverse in a cycle would create order from disorder without external intervention.
- Trap: the restriction applies to a cyclic engine with a single heat source; work-to-heat conversion is not restricted in the same way.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** heat-engine, reservoirs, cyclic-device
- **Source:** Heat Engine Fundamentals

**Front:**
What is a heat engine, and what are the roles of its hot and cold reservoirs?

**Hint:**
Focus on the direction of heat flow between the two temperature reservoirs and the useful output.

**Solution:**
**Answer:** A heat engine is a device that operates cyclically to absorb heat $Q_H$ from a high-temperature source (hot reservoir at $T_H$), convert part of it into net work $W_{\text{by}}$, and reject the remaining heat $Q_C$ to a low-temperature sink (cold reservoir at $T_C$).

- The source supplies $Q_H$; the engine produces useful mechanical work; the sink receives waste heat $Q_C$.
- By the Second Law, only a fraction of $Q_H$ can become work, so $Q_C > 0$ and efficiency is always less than $100\%$.
- Trap: a heat engine does not convert all absorbed heat into work, and a cold sink is essential.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** carnot-engine, reversible-process, efficiency-limit
- **Source:** The Carnot Engine and Its Four-Step Cycle

**Front:**
What is a Carnot engine, and why does it set the upper limit on thermal efficiency?

**Hint:**
Recall Sadi Carnot's hypothetical engine and the role of reversibility in expansion and compression.

**Solution:**
**Answer:** A Carnot engine is a hypothetical, reversible engine operating between a hot reservoir at $T_H$ and a cold reservoir at $T_C$; it defines the maximum possible efficiency between those two temperatures.

- A reversible expansion extracts the maximum possible work, while a reversible compression requires the minimum possible work.
- Combining maximum work output with minimum work input means no engine between the same two reservoirs can be more efficient than a Carnot engine.
- Trap: the Carnot engine is an idealization with reversible steps, not a real engine with friction or rapid irreversible changes.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** thermal-efficiency, energy-balance, cyclic-process
- **Source:** Energy Balance and Efficiency

**Front:**
Give the formula for the thermal efficiency $\eta$ of a cyclic heat engine in terms of $Q_H$, $Q_C$, and $W_{\text{by}}$, and state its allowed range.

**Hint:**
Relate the useful work output per cycle to the heat absorbed and rejected per cycle.

**Solution:**
**Answer:** $\eta = \dfrac{W_{\text{by}}}{Q_H} = \dfrac{Q_H - Q_C}{Q_H} = 1 - \dfrac{Q_C}{Q_H}$, with $\eta < 1$ (less than $100\%$).

- Over a complete cycle, $\Delta U_{\text{cycle}} = 0$, so $W_{\text{by}} = Q_H - Q_C$.
- $Q_H$ and $Q_C$ are the magnitudes of heat absorbed from the hot reservoir and rejected to the cold reservoir per cycle (in joules); $\eta$ is dimensionless or a percentage.
- Trap: use $Q_H$, the heat absorbed from the source, in the denominator—not $Q_C$ or the net work.

## Card 5

- **Type:** formula
- **Difficulty:** medium
- **Tags:** isothermal-work, carnot-step-1, iupac-convention
- **Source:** Work in Reversible Isothermal Expansion (1 → 2)

**Front:**
For step 1 of an ideal-gas Carnot cycle, write $w_{12}$ and $q_H$ for the reversible isothermal expansion from $V_1$ to $V_2$ at $T_H$ using the IUPAC sign convention.

**Hint:**
Use the reversible isothermal work expression and note that $\Delta U = 0$ for an ideal gas at constant temperature.

**Solution:**
**Answer:** $w_{12} = -nRT_H \ln\!\left(\dfrac{V_2}{V_1}\right)$ and $q_H = -w_{12} = nRT_H \ln\!\left(\dfrac{V_2}{V_1}\right)$.

- Reversible isothermal work on an ideal gas is $w = -nRT\ln(V_f/V_i)$; here $V_2 > V_1$, so $w_{12} < 0$ (work done by the gas).
- Since $\Delta U_{12} = 0$, the First Law gives $q_H = -w_{12} > 0$ (heat absorbed at $T_H$).
- Trap: $Q_H$ in the efficiency formula is the magnitude of absorbed heat; do not carry the negative sign of $w_{12}$ into $Q_H$.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** adiabatic-work, carnot-steps, ideal-gas
- **Source:** Work in Reversible Adiabatic Expansion (2 → 3)

**Front:**
Write the reversible adiabatic work terms $w_{23}$ and $w_{41}$ for an ideal-gas Carnot cycle and state what happens when they are added.

**Hint:**
For a reversible adiabatic process on an ideal gas, $q = 0$ and work is related to the change in internal energy.

**Solution:**
**Answer:** $w_{23} = nC_V(T_C - T_H)$ and $w_{41} = nC_V(T_H - T_C) = -nC_V(T_C - T_H)$, so $w_{23} + w_{41} = 0$.

- Step $2\to3$ cools the gas from $T_H$ to $T_C$ adiabatically; step $4\to1$ heats it back from $T_C$ to $T_H$ adiabatically.
- The two terms have equal magnitudes and opposite signs because $C_V$ is constant for an ideal gas and the temperature changes are equal and opposite.
- Trap: neither adiabatic step exchanges heat, but each still exchanges work; their net contribution over the full cycle cancels.

## Card 7

- **Type:** formula
- **Difficulty:** hard
- **Tags:** carnot-net-work, cyclic-work, sign-convention
- **Source:** Step 4: Net Work and Final Efficiency

**Front:**
Write the net IUPAC work $w_{\text{NET}}$ per cycle for an ideal-gas Carnot engine and explain the sign of the result.

**Hint:**
Combine the two isothermal terms after using the volume-ratio identity obtained from the adiabatic steps.

**Solution:**
**Answer:** $w_{\text{NET}} = -nR(T_H - T_C)\ln\!\left(\dfrac{V_2}{V_1}\right)$, which is negative because $T_H > T_C$ and $V_2 > V_1$; hence $W_{\text{by}} = -w_{\text{NET}} > 0$.

- The adiabatic contributions cancel, leaving $w_{\text{NET}} = -nRT_H\ln(V_2/V_1) + nRT_C\ln(V_2/V_1)$.
- Factoring gives $w_{\text{NET}} = -nR(T_H - T_C)\ln(V_2/V_1)$ (joules per cycle).
- Trap: the negative sign follows the IUPAC convention ($w < 0$ for work done by the system); it denotes work output, not an impossible negative energy.

## Card 8

- **Type:** formula
- **Difficulty:** easy
- **Tags:** carnot-efficiency, absolute-temperature, upper-limit
- **Source:** Step 4: Net Work and Final Efficiency

**Front:**
State the Carnot efficiency formula in terms of reservoir temperatures and give the required temperature scale.

**Hint:**
Recall how the maximum efficiency of a reversible engine depends on the two reservoir temperatures.

**Solution:**
**Answer:** $\eta_{\text{Carnot}} = \dfrac{T_H - T_C}{T_H} = 1 - \dfrac{T_C}{T_H}$, where $T_H$ and $T_C$ must be absolute temperatures in kelvin ($\text{K}$).

- $\eta$ is dimensionless (or expressed as a percentage); it is the maximum possible efficiency between reservoirs at $T_H$ and $T_C$.
- Convert from Celsius using $T(\text{K}) = t(^\circ\text{C}) + 273$.
- Trap: the result is independent of the working substance, number of moles, $C_V$, and $\gamma$; using Celsius gives incorrect answers.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** volume-ratio, adiabatic-relation, carnot-derivation
- **Source:** Step 3: Relating the Volume Ratios via Adiabatic Equations

**Front:**
Derive the relation $\dfrac{V_2}{V_1} = \dfrac{V_3}{V_4}$ for an ideal-gas Carnot cycle from its two reversible adiabatic steps.

**Hint:**
Apply the ideal-gas relation for reversible adiabatic processes to steps $2\to3$ and $4\to1$, then divide the resulting equations.

**Solution:**
**Answer:** Step $2\to3$ gives $T_H V_2^{\gamma - 1} = T_C V_3^{\gamma - 1}$ and step $4\to1$ gives $T_H V_1^{\gamma - 1} = T_C V_4^{\gamma - 1}$; dividing eliminates the temperatures, so $\left(\dfrac{V_2}{V_1}\right)^{\gamma - 1} = \left(\dfrac{V_3}{V_4}\right)^{\gamma - 1}$ and hence $\dfrac{V_2}{V_1} = \dfrac{V_3}{V_4}$.

- Both steps are reversible and adiabatic, so both obey $TV^{\gamma - 1} = \text{constant}$ for an ideal gas.
- Taking the $(\gamma - 1)$-th root yields the expansion/compression ratio equality, equivalently $V_4/V_3 = V_1/V_2$.
- This identity is what allows the compression work term to combine with the expansion work term in the efficiency derivation.

## Card 10

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** carnot-efficiency-derivation, cancellation, net-work
- **Source:** Step 4: Net Work and Final Efficiency

**Front:**
Outline how combining the four work terms of the Carnot cycle leads to $\eta = 1 - T_C/T_H$.

**Hint:**
Cancel the adiabatic work terms, relate the volume ratios, and divide net work by the heat absorbed.

**Solution:**
**Answer:** Adding all four steps and using $\frac{V_4}{V_3} = \frac{V_1}{V_2}$ gives $w_{\text{NET}} = -nR(T_H - T_C)\ln(V_2/V_1)$; dividing $-w_{\text{NET}}$ by $Q_H = nRT_H\ln(V_2/V_1)$ gives $\eta = \dfrac{T_H - T_C}{T_H} = 1 - \dfrac{T_C}{T_H}$.

- The adiabatic terms cancel: $w_{23} + w_{41} = 0$.
- Using $\ln(V_1/V_2) = -\ln(V_2/V_1)$ rewrites $w_{34}$ so it combines with $w_{12}$.
- Trap: $n$, $R$, $C_V$, $\gamma$, and the volumes all cancel, leaving only $T_H$ and $T_C$ in the final efficiency.

## Card 11

- **Type:** application
- **Difficulty:** easy
- **Tags:** efficiency-calculation, energy-balance, worked-example
- **Source:** Example 1: Basic Heat Engine Efficiency and Heat Rejection

**Front:**
A cyclic heat engine absorbs $1800\text{ J}$ of heat from a hot reservoir and performs $450\text{ J}$ of useful work per cycle. Find the heat rejected to the cold reservoir and the thermal efficiency.

**Hint:**
Use the cyclic energy balance to find the rejected heat first, then compare useful work with heat absorbed.

**Solution:**
**Answer:** $Q_C = 1350\text{ J}$ and $\eta = 0.25 = 25\%$.

- Given: $Q_H = 1800\text{ J}$ and $W_{\text{by}} = 450\text{ J}$.
- $Q_C = Q_H - W_{\text{by}} = 1800 - 450 = 1350\text{ J}$.
- $\eta = W_{\text{by}}/Q_H = 450/1800 = 0.25 = 25\%$.
- Trap: efficiency is not $Q_C/Q_H$ and not $W_{\text{by}}/Q_C$; divide useful work by the heat absorbed from the source.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** carnot-efficiency, kelvin-conversion, heat-rejection
- **Source:** Example 2: Carnot Engine Operating Between Celsius Temperatures

**Front:**
A Carnot engine operates between $127^\circ\text{C}$ and $27^\circ\text{C}$ and absorbs $1000\text{ J}$ from the hot reservoir per cycle. Find its efficiency, the work done per cycle, and the heat rejected.

**Hint:**
Convert both temperatures to kelvin before using the Carnot efficiency formula, then apply energy conservation over the cycle.

**Solution:**
**Answer:** $\eta = 25\%$, $W_{\text{by}} = 250\text{ J}$, and $Q_C = 750\text{ J}$.

- $T_H = 127 + 273 = 400\text{ K}$ and $T_C = 27 + 273 = 300\text{ K}$.
- $\eta = (400 - 300)/400 = 0.25 = 25\%$.
- $W_{\text{by}} = \eta Q_H = 0.25 \times 1000 = 250\text{ J}$; $Q_C = Q_H - W_{\text{by}} = 1000 - 250 = 750\text{ J}$.
- Trap: convert temperatures to kelvin first; plugging $127$ and $27$ directly into the efficiency formula is invalid.

## Card 13

- **Type:** application
- **Difficulty:** hard
- **Tags:** carnot-net-work, logarithmic-ratio, worked-example
- **Source:** Example 3: Connecting Step Volumes and Net Work in a Carnot Cycle

**Front:**
An ideal-gas Carnot engine uses $n = 1\text{ mol}$ between $T_H = 600\text{ K}$ and $T_C = 300\text{ K}$. The isothermal expansion at $T_H$ doubles the volume ($V_2/V_1 = 2$). Taking $R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$ and $\ln 2 \approx 0.693$, find $w_{\text{NET}}$ and $\eta$.

**Hint:**
Use the derived Carnot net-work formula with the logarithmic volume ratio, and check efficiency from the reservoir temperatures.

**Solution:**
**Answer:** $w_{\text{NET}} \approx -1728.5\text{ J}$ (so $W_{\text{by}} \approx 1728.5\text{ J}$) and $\eta = 0.50 = 50\%$.

- $w_{\text{NET}} = -nR(T_H - T_C)\ln(V_2/V_1) = -(1)(8.314)(600 - 300)(0.693) \approx -1728.5\text{ J}$.
- The negative sign confirms work is done by the engine per cycle.
- $\eta = (600 - 300)/600 = 0.50 = 50\%$.
- Trap: $\ln(V_2/V_1)$ uses the final-to-initial volume ratio of the isothermal expansion; do not use $V_1/V_2$.

## Card 14

- **Type:** application
- **Difficulty:** medium
- **Tags:** carnot-efficiency, hot-reservoir-temperature, algebra
- **Source:** Quick Check (Try It Yourself)

**Front:**
A Carnot engine has an efficiency of $25\%$ when its cold reservoir is at $300\text{ K}$. What is the hot-reservoir temperature $T_H$?

**Hint:**
Rearrange the Carnot efficiency relation to isolate the temperature ratio.

**Solution:**
**Answer:** $T_H = 400\text{ K}$.

- $\eta = 1 - T_C/T_H \implies 0.25 = 1 - 300/T_H$.
- $300/T_H = 0.75 \implies T_H = 300/0.75 = 400\text{ K}$.
- Check: $(400 - 300)/400 = 0.25$, consistent with $25\%$.
- Trap: solving with $T_C$ in degrees Celsius is invalid; the Carnot relation requires kelvin.

## Card 15

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** reversible-vs-irreversible, carnot-ceiling, work-output
- **Source:** The Carnot Engine and Its Four-Step Cycle

**Front:**
Compare the work exchanged during expansion and compression for a reversible engine versus an irreversible one, and state the Carnot-ceiling conclusion.

**Hint:**
Think about how friction and irreversibility affect the work obtained during expansion and the work needed during compression.

**Solution:**
**Answer:** A reversible engine extracts the maximum possible work during expansion and requires the minimum possible work during compression; therefore no engine operating between the same $T_H$ and $T_C$ can be more efficient than a reversible Carnot engine.

- Irreversible engines with friction and rapid changes produce less work in expansion and/or need more work in compression, so their efficiency is lower than Carnot's.
- The Carnot efficiency $(T_H - T_C)/T_H$ is the theoretical upper limit between those two reservoirs.
- Trap: no real or irreversible engine can beat Carnot efficiency; complete heat-to-work conversion ($\eta = 1$) would require $Q_C = 0$, which the Second Law forbids.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** carnot-cycle, process-sequence, work-signs
- **Source:** The Carnot Engine and Its Four-Step Cycle

**Front:**
Compare the four reversible steps of an ideal-gas Carnot cycle by process type and sign of IUPAC work $w$.

**Hint:**
Start with isothermal expansion at $T_H$ and follow the cycle; check whether each step expands or compresses the gas.

**Solution:**
**Answer:** $1\to2$: isothermal expansion at $T_H$, $w_{12} < 0$ (absorbs $Q_H$); $2\to3$: adiabatic expansion, $w_{23} < 0$ (cools $T_H\to T_C$, $q=0$); $3\to4$: isothermal compression at $T_C$, $w_{34} > 0$ (rejects $Q_C$); $4\to1$: adiabatic compression, $w_{41} > 0$ (warms $T_C\to T_H$, $q=0$).

- Under the IUPAC convention, negative $w$ means work done by the gas and positive $w$ means work done on the gas.
- Steps 1 and 2 are expansions; steps 3 and 4 are compressions.
- Trap: steps 2 and 4 are adiabatic ($q = 0$), not isothermal; no heat enters or leaves during them.

## Card 17

- **Type:** trap
- **Difficulty:** easy
- **Tags:** celsius-vs-kelvin, common-mistake, carnot-efficiency
- **Source:** Common Mistakes and JEE Traps

**Front:**
A student computes the Carnot efficiency between $100^\circ\text{C}$ and $25^\circ\text{C}$ as $1 - 25/100 = 0.75$. What is the error and the correct efficiency?

**Hint:**
Check whether the temperatures in the Carnot formula may be used directly in degrees Celsius.

**Solution:**
**Answer:** The error is using Celsius temperatures; convert to kelvin first: $\eta = 1 - \dfrac{298}{373} \approx 0.201$ (about $20.1\%$).

- $T_H = 100 + 273 = 373\text{ K}$ and $T_C = 25 + 273 = 298\text{ K}$.
- $\eta = (373 - 298)/373 = 75/373 \approx 0.201$.
- Trap: the Carnot ratio requires absolute temperature; plugging in °C values dramatically overestimates efficiency.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** working-substance, independence, real-gas
- **Source:** Common Mistakes and JEE Traps

**Front:**
Does replacing the ideal gas in a Carnot engine with a real gas—or changing $\gamma$—change its efficiency between the same $T_H$ and $T_C$? Explain.

**Hint:**
Recall which quantities cancel out in the final Carnot efficiency expression.

**Solution:**
**Answer:** No; the Carnot efficiency depends only on $T_H$ and $T_C$, so replacing the ideal gas with a real gas or changing $\gamma$ leaves $\eta$ unchanged.

- In the derivation, $n$, $R$, $C_V$, $\gamma$, and the volume ratio all cancel out, leaving $\eta = 1 - T_C/T_H$.
- The same result applies to any working substance: only the reservoir temperatures set the reversible efficiency.
- Trap: real-gas behavior, molar mass, or heat-capacity ratio does not change the Carnot ceiling between fixed reservoir temperatures.

## Card 19

- **Type:** diagram
- **Difficulty:** easy
- **Tags:** heat-engine-schematic, energy-flow, reservoirs
- **Source:** Heat Engine Fundamentals
- **Asset:** assets/heat-engine-schematic.webp

**Front:**
In the heat-engine schematic, identify the energy quantities entering from the hot reservoir, leaving as useful work, and leaving to the cold reservoir, and write their relationship.

**Hint:**
Follow the arrows connecting the engine to the hot reservoir, the work output, and the cold reservoir.

**Solution:**
**Answer:** Heat $Q_H$ enters from the hot reservoir at $T_H$, net work $W_{\text{by}} = Q_H - Q_C$ leaves as useful work, and waste heat $Q_C$ is rejected to the cold reservoir at $T_C$.

- The engine operates cyclically between the source at $T_H$ and the sink at $T_C$.
- Energy conservation over the cycle gives $W_{\text{by}} = Q_H - Q_C$, matching the work arrow in the schematic.
- Trap: the arrow to the cold reservoir carries rejected heat $Q_C$, not extra work; $Q_C$ is positive but smaller than $Q_H$.

## Card 20

- **Type:** quiz
- **Difficulty:** easy
- **Tags:** cyclic-operation, state-functions, quick-check
- **Source:** Why Cyclic Operation Is Required

**Front:**
Why can a one-time expansion of a gas not serve as a heat engine, and what must the engine do in every cycle?

**Hint:**
Think about what happens when the piston reaches the end of the cylinder and what must happen for operation to continue.

**Solution:**
**Answer:** A single expansion stops once the gas reaches the end of the cylinder; to produce work continuously, the engine must return the working substance to its initial state and repeat the cycle, so $\Delta U_{\text{cycle}} = 0$.

- A cyclic device absorbs heat, does work, rejects some heat, and restores all state functions each cycle.
- Because the engine returns to its initial state, the net change in every state function over a complete cycle is zero.
- Trap: cyclic operation does not mean $\Delta U$ stays nonzero; it means $\Delta U_{\text{cycle}} = 0$, while $W_{\text{by}} = Q_H - Q_C$ is positive.
