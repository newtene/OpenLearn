---
deckId: "jee-physics-current-electricity-joule-heating-electric-power-and-maximum-power-transfer-deck-01"
lessonId: "jee-physics-current-electricity-joule-heating-electric-power-and-maximum-power-transfer"
title: "Joule Heating, Electric Power, and Maximum Power Transfer (Deck 1)"
subject: "Physics"
chapter: "Current Electricity"
description: "Core concepts, formulas, derivations, applications, traps, and quiz items on Joule heating, power ratings, bulb combinations, and maximum power transfer."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [joule-heating, microscopic-origin]
- **Source:** notes

**Front:** What is the fundamental microscopic origin of Joule heating when an electric current flows through a metallic conductor?

**Hint:** Think about what free electrons encounter as they move through the crystal lattice under the influence of an electric field.

**Solution:**
**Answer:** Free electrons accelerated by the electric field collide with lattice atoms and ions, transferring their kinetic energy to the lattice as thermal vibrations.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [joule-law, heat-energy, power]
- **Source:** notes

**Front:** State the three equivalent mathematical expressions for the heat $H$ produced in a resistor $R$ carrying steady current $i$ for time $t$.

**Hint:** Combine Joule's law with Ohm's law ($V = iR$).

**Solution:**
**Answer:** 
1. $H = i^2 R t$
2. $H = \frac{V^2}{R} t$
3. $H = V i t$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [work-done, electric-potential, derivation]
- **Source:** notes

**Front:** Derive the work done $dW$ to transport an infinitesimal charge $dq$ across a potential difference $V$, and show how it leads to $dW = i^2 R dt$.

**Hint:** Use $dW = dq V$, express $dq$ in terms of current $i$ and time $dt$, then apply Ohm's law.

**Solution:**
**Answer:**
1. The work done is $dW = V\,dq$.
2. Since current is $i = \frac{dq}{dt}$, $dq = i\,dt$, giving $dW = V i\,dt$.
3. By Ohm's law ($V = iR$), $dW = i(iR) dt = i^2 R\,dt$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [commercial-units, kilowatt-hour]
- **Source:** notes

**Front:** What is the numerical value and definition of $1\text{ kWh}$ (one commercial unit of electrical energy) in SI joules?

**Hint:** Multiply one kilowatt in watts by the number of seconds in one hour.

**Solution:**
**Answer:**
1. $1\text{ kWh}$ is the energy consumed by a $1000\text{ W}$ device operating for $1\text{ hour}$.
2. $1\text{ kWh} = 1000\text{ W} \times 3600\text{ s} = 3.6 \times 10^6\text{ J}$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [fuse-wire, heater-filament, materials]
- **Source:** notes

**Front:** Compare the key material properties (resistivity and melting point) of a safety fuse wire versus an electric heater filament.

**Hint:** One needs to melt quickly upon overload; the other must withstand high temperatures without melting.

**Solution:**
**Answer:**
1. **Fuse Wire:** Made of $\text{Pb-Sn}$ alloy; has high resistance per unit length and a low melting point so it breaks quickly on overload.
2. **Heater Filament:** Made of high-resistivity heating alloy; has high resistance and a very high melting point to glow without melting.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [power-ratings, resistance, rated-voltage]
- **Source:** notes

**Front:** How is the resistance $R$ of an electrical appliance determined from its rated voltage $V_0$ and rated power $P_0$?

**Hint:** Express power rating using rated voltage and resistance.

**Solution:**
**Answer:**
1. The rated power formula is $P_0 = \frac{V_0^2}{R}$.
2. Rearranging gives the resistance: $R = \frac{V_0^2}{P_0}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [appliance-voltage-drop, actual-power]
- **Source:** notes

**Front:** An appliance rated for $V_0$ and $P_0$ is connected across a lower operating voltage $V$ ($V < V_0$). Write the formula for its actual consumed power $P$.

**Hint:** Assume the resistance remains constant and substitute $R = \frac{V_0^2}{P_0}$ into $P = \frac{V^2}{R}$.

**Solution:**
**Answer:**
1. Actual power is $P = \frac{V^2}{R}$.
2. Substituting $R = \frac{V_0^2}{P_0}$ yields $P = \left(\frac{V}{V_0}\right)^2 P_0$.

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [current-direction, joule-heating, misconception]
- **Source:** notes

**Front:** Does the heat produced in a resistor depend on whether the current flows from left-to-right or right-to-left? Explain.

**Hint:** Look at the dependence of Joule heat on current in $H = i^2 R t$.

**Solution:**
**Answer:**
1. **No.** The heat formula contains $i^2$.
2. Reversing current changes $i$ to $-i$, but $(-i)^2 = i^2$, so the heat produced is identical regardless of direction.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electric-power, source-vs-load]
- **Source:** notes

**Front:** What distinguishes a device acting as a electrical **load** versus a **source** based on terminal potential?

**Hint:** Look at where current enters the device relative to the potential terminals.

**Solution:**
**Answer:**
1. **Load:** Current enters through the higher-potential terminal (consuming electrical power).
2. **Source:** Current enters through the lower-potential terminal (supplying electrical power).

---

## Card 10
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [maximum-power-transfer, theorem, circuit]
- **Source:** notes

**Front:** For a real cell of emf $\varepsilon$ and internal resistance $r$ connected to a load $R$, what circuit configuration yields the maximum power transfer?

**Hint:** Write the power expression $P(R)$ and analyze its derivative $\frac{dP}{dR} = 0$.

**Solution:**
**Answer:**
1. Power delivered is $P = \frac{\varepsilon^2 R}{(r + R)^2}$.
2. Setting $\frac{dP}{dR} = 0$ gives $R = r$.
3. Maximum power transfer occurs when external load resistance equals internal resistance ($R = r$).

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [max-power, efficiency, power-transfer]
- **Source:** notes

**Front:** What is the maximum power $P_{\max}$ delivered by a cell of emf $\varepsilon$ and internal resistance $r$, and what is the circuit efficiency at this condition?

**Hint:** Substitute $R = r$ into the power formula, and compute $\frac{\text{Power to load}}{\text{Total power generated by cell}}$.

**Solution:**
**Answer:**
1. Maximum power: $P_{\max} = \frac{\varepsilon^2 r}{(r + r)^2} = \frac{\varepsilon^2}{4r}$.
2. At $R = r$, half the power is dissipated internally in $r$, so circuit efficiency is $\eta = \frac{I^2 R}{I^2(r + R)} = 50\%$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [bulbs-series-parallel, brightness, wattage]
- **Source:** notes

**Front:** Two bulbs with rated wattages $P_{01}$ and $P_{02}$ ($P_{01} > P_{02}$ at voltage $V_0$) are connected in **series**. Which bulb shines brighter?

**Hint:** Remember that higher-wattage bulbs have lower resistance ($R = \frac{V_0^2}{P_0}$), and in series $P = I^2 R$.

**Solution:**
**Answer:**
1. Since $P_{01} > P_{02}$, resistance $R_1 < R_2$.
2. In series, current $I$ is constant, so consumed power $P = I^2 R \propto R$.
3. Thus, the lower-wattage bulb ($P_{02}$, higher resistance) consumes more power and **shines brighter in series**.

---

## Card 13
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [bulbs-series-parallel, parallel-connection]
- **Source:** notes

**Front:** If the same two bulbs ($P_{01} > P_{02}$) are connected in **parallel** across voltage $V_0$, which bulb shines brighter?

**Hint:** In parallel, voltage $V$ is constant across both bulbs, and power is $P = \frac{V^2}{R}$.

**Solution:**
**Answer:**
1. In parallel, voltage $V$ is identical across both bulbs.
2. Power consumed is $P = \frac{V^2}{R} \propto \frac{1}{R} \propto P_{\text{rated}}$.
3. Thus, the higher-rated wattage bulb ($P_{01}$) has lower resistance and **shines brighter in parallel**.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [equivalent-power, series-bulbs]
- **Source:** notes

**Front:** Derive the formula for the equivalent power $P$ of two bulbs ($P_{01}, P_{02}$) connected in series across their rated voltage $V_0$.

**Hint:** Use the total resistance in series: $R_{\text{eq}} = R_1 + R_2$, where $R = \frac{V_0^2}{P_0}$.

**Solution:**
**Answer:**
1. Total resistance is $R_{\text{eq}} = \frac{V_0^2}{P_{01}} + \frac{V_0^2}{P_{02}} = V_0^2 \left(\frac{1}{P_{01}} + \frac{1}{P_{02}}\right)$.
2. Total power at voltage $V_0$ is $P = \frac{V_0^2}{R_{\text{eq}}}$.
3. Hence, $\frac{1}{P} = \frac{1}{P_{01}} + \frac{1}{P_{02}}$.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parallel-power, equivalent-power]
- **Source:** notes

**Front:** What is the equivalent total power $P_{\text{total}}$ when two bulbs rated $P_{01}$ and $P_{02}$ are connected in parallel across their rated voltage $V_0$?

**Hint:** Add the individual power consumptions in parallel.

**Solution:**
**Answer:**
1. In parallel, powers simply add up: $P_{\text{total}} = P_1 + P_2$.
2. When connected at rated voltage $V_0$, $P_{\text{total}} = P_{01} + P_{02}$.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [same-power-two-resistances, internal-resistance, maximum-power]
- **Source:** notes

**Front:** A battery of internal resistance $r$ delivers power $P$ to external load $R_1$ and also delivers the exact same power $P$ to $R_2$. How is $r$ related to $R_1$ and $R_2$?

**Hint:** Set up the power equation $P = \frac{\varepsilon^2 R}{(r + R)^2}$ for both resistances and equate them.

**Solution:**
**Answer:**
1. Equating power expressions: $\frac{\varepsilon^2 R_1}{(r + R_1)^2} = \frac{\varepsilon^2 R_2}{(r + R_2)^2}$.
2. Simplifying yields $r^2 = R_1 R_2$.
3. Therefore, internal resistance is the geometric mean of the two load resistances: $r = \sqrt{R_1 R_2}$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [heater-cutting, coil-resistance]
- **Source:** notes

**Front:** A heater coil of resistance $R$ is cut into $n$ identical equal parts, and all parts are connected in **parallel** across the same voltage source. By what factor does the heat production increase?

**Hint:** Each piece has resistance $\frac{R}{n}$. Find the parallel equivalent resistance.

**Solution:**
**Answer:**
1. Each cut piece has resistance $R' = \frac{R}{n}$.
2. Connecting $n$ identical pieces in parallel gives equivalent resistance $R_{\text{eq}} = \frac{R'}{n} = \frac{R}{n^2}$.
3. Power (heat per sec) $P = \frac{V^2}{R_{\text{eq}}} = n^2 \left(\frac{V^2}{R}\right)$, increasing by a factor of $n^2$.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rated-values, design-voltage]
- **Source:** notes

**Front:** What do the terms **rated voltage ($V_0$)** and **rated power ($P_0$)** stamped on an electrical device signify?

**Hint:** Think about safe operating limits specified by the manufacturer.

**Solution:**
**Answer:**
1. $V_0$ is the optimal design voltage for safe operation.
2. $P_0$ is the power consumed by the device when connected across this design voltage $V_0$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [power-transmission, high-voltage, grid]
- **Source:** notes

**Front:** Why is electrical power transmitted over long distances at extremely high voltages and low currents rather than low voltages and high currents?

**Hint:** Consider Joule heating losses $I^2 R$ in transmission cables of resistance $R$.

**Solution:**
**Answer:**
1. Transmission power is $P = V I$, so for a fixed power $P$, higher voltage $V$ requires much lower current $I$.
2. Heat loss in cables is $H = I^2 R$. Because loss scales quadratically with $I$, lowering current drastically reduces $I^2 R$ power losses.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [bulb-fuse-calculation, safety]
- **Source:** notes

**Front:** Two identical electric bulbs are connected in series across a DC source. If one bulb is short-circuited (bypassed with a zero-resistance wire), what happens to the brightness of the remaining bulb?

**Hint:** Analyze the total resistance of the circuit and the voltage drop across the single remaining bulb.

**Solution:**
**Answer:**
1. Initially, total resistance is $2R$ and voltage across each bulb is $\frac{V}{2}$.
2. When one bulb is shorted, total circuit resistance drops to $R$, and the entire supply voltage $V$ appears across the remaining bulb.
3. Power consumed by the remaining bulb increases from $\frac{V^2}{4R}$ to $\frac{V^2}{R}$ (a 4-fold increase), so it shines **much brighter** (and may fuse).
