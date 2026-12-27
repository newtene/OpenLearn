## Introduction

Every time you pump air into a bicycle tyre, watch a weather balloon rise into the sky, or heat a sealed pressure cooker on a stove, you are witnessing the interplay of four gas variables: pressure ($P$), volume ($V$), amount of gas ($n$), and temperature ($T$). Unlike solids and liquids, gases have no fixed shape or volume they expand to fill whatever container holds them, and their pressure and density respond dramatically to changes in temperature and confinement.

Think of gas molecules like energetic ping-pong balls bouncing inside a box. If you shrink the box, the balls hit the walls more often (higher pressure). If you heat the box, they move faster and hit harder (higher pressure or larger volume). If you open a valve, some balls escape until the inside matches the outside. The **ideal gas equation** ($PV = nRT$) unifies all of these behaviors into a single master law, and **container problems** test your ability to identify which variables stay constant and which ones change in a given physical setup.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic measurable properties of gases: moles ($n = \frac{m}{M}$), volume conversions ($1\text{ L} = 1\text{ dm}^3 = 1000\text{ mL} = 10^{-3}\text{ m}^3$), and absolute temperature in Kelvin ($T(\text{K}) = t(^\circ\text{C}) + 273$).
- Individual gas laws for a fixed amount of gas: Boyle's law ($V \propto \frac{1}{P}$ at constant $T, n$), Charles's law ($V \propto T$ at constant $P, n$), Gay-Lussac's law ($P \propto T$ at constant $V, n$), and Avogadro's law ($V \propto n$ at constant $T, P$).

## Deriving the Ideal Gas Equation

Earlier gas laws each hold two variables constant while varying the other two. In real situations, however, pressure, volume, temperature, and moles can all change at once. Combining the three volume proportionalities gives us a single equation of state.

![Diagram showing how Boyle's, Charles's, Gay-Lussac's, and Avogadro's laws combine into the ideal gas law](content/jee/chemistry/some-basic-concepts-of-chemistry/assets/ideal-gas-laws.webp)
*Figure: Relationships between Boyle's, Charles's, Gay-Lussac's, Avogadro's, combined, and ideal gas laws.*

### Step-by-Step Derivation of $PV = nRT$

According to the three fundamental gas laws:

1. **Boyle's law** (at constant $T$ and $n$):

$$
V \propto \frac{1}{P}
$$

2. **Charles's law** (at constant $P$ and $n$):

$$
V \propto T
$$

3. **Avogadro's law** (at constant $T$ and $P$):

$$
V \propto n
$$

Combining all three proportionalities into a single relation:

$$
V \propto \frac{nT}{P}
$$

Rearranging gives:

$$
PV \propto nT
$$

Introducing a proportionality constant $R$, called the **Universal Gas Constant**, we obtain the **ideal gas equation** (also known as the **equation of state** or **combined gas law**):

$$
PV = nRT
$$

Crucially, $R$ does not depend on the variables ($P$, $V$, $n$, $T$) or on the chemical nature of the gas.

### Molar Volume Form ($PV_m = RT$)

The **molar volume** ($V_m$) is defined as the volume occupied by $1\text{ mole}$ of a gas:

$$
V_m = \frac{V}{n}
$$

Dividing both sides of $PV = nRT$ by $n$ gives the molar volume form of the ideal gas equation:

$$
PV_m = RT
$$

Under standard temperature and pressure (STP) conditions defined as $273.15\text{ K}$ and $1\text{ bar}$ pressure, the volume of $1\text{ mole}$ of an ideal gas is $22.7\text{ L mol}^{-1}$ (more precisely, $22.71\text{ L mol}^{-1}$).

## The Universal Gas Constant ($R$)

Because $R$ connects pressure, volume, moles, and temperature, its numerical value depends entirely on the units you choose for $P$ and $V$. Using the wrong value of $R$ for your chosen units is one of the most common errors in gas-law calculations.

### Dimensions and Physical Significance of $R$

Rearranging $PV = nRT$ to isolate $R$:

$$
R = \frac{PV}{nT} = \frac{\text{Pressure} \times \text{Volume}}{\text{Mole} \times \text{Temperature}}
$$

Since $\text{Pressure} = \frac{\text{Force}}{\text{Area}}$ and $\text{Volume} = \text{Area} \times \text{Length}$:

$$
R = \frac{\left(\frac{\text{Force}}{\text{Area}}\right) \times (\text{Area} \times \text{Length})}{\text{Mole} \times \text{Temperature (K)}} = \frac{\text{Force} \times \text{Length}}{\text{Mole} \times \text{Temperature (K)}} = \frac{\text{Work or energy}}{\text{Mole} \times \text{Temperature (K)}}
$$

**Physical significance:** Because the dimensions of $R$ are energy per mole per kelvin, $R$ represents the amount of work (or energy) that can be obtained from one mole of a gas when its temperature is raised by $1\text{ K}$ isobarically (at constant pressure).

### Values and Units of $R$

Depending on the unit system used in a problem, $R$ takes the following values:

| Unit System | Calculation Basis | Value of $R$ |
| :--- | :--- | :--- |
| **Litre-atmosphere (L-atm)** | $R = \frac{1\text{ atm} \times 22.4\text{ L}}{1\text{ mol} \times 273\text{ K}}$ | $0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$ |
| **$\text{dm}^3$-bar** | $1\text{ bar}$ and $\text{dm}^3$ ($\text{L}$) | $0.083\text{ dm}^3\text{ bar K}^{-1}\text{ mol}^{-1}$ |
| **C.G.S. system** | $R = \frac{1 \times 76 \times 13.6 \times 980\text{ dyne cm}^{-2} \times 22400\text{ cm}^3}{1\text{ mol} \times 273\text{ K}}$ | $8.314 \times 10^7\text{ erg mol}^{-1}\text{ K}^{-1}$ |
| **M.K.S. / SI units** | $10^7\text{ erg} = 1\text{ J}$ | $8.314\text{ J mol}^{-1}\text{ K}^{-1}$ |
| **Calories** | $R = \frac{8.314 \times 10^7\text{ erg mol}^{-1}\text{ K}^{-1}}{4.184 \times 10^7\text{ erg}}$ | $1.987 \approx 2\text{ cal mol}^{-1}\text{ K}^{-1}$ |

## Density and Molar Mass Relation ($M = \frac{dRT}{P}$)

We often know a gas's density ($d$) at a given pressure and temperature rather than its number of moles. Substituting the mole formula $n = \frac{m}{M}$ (where $m$ is mass in grams and $M$ is molar mass in $\text{g mol}^{-1}$) into the ideal gas equation gives a direct bridge between density and molar mass:

$$
PV = \frac{m}{M}RT
$$

Rearranging $V$ to the right-hand side:

$$
P = \left(\frac{m}{V}\right)\frac{RT}{M}
$$

Since density $d = \frac{m}{V}$, we get:

$$
P = \frac{dRT}{M} \implies M = \frac{dRT}{P} \quad \text{or} \quad d = \frac{MP}{RT}
$$

This relation shows that at a given temperature and pressure, the density of an ideal gas is directly proportional to its molar mass.

### Example 1: Calculating Molar Mass from Gas Density

The density of a gas is found to be $1.56\text{ g dm}^{-3}$ at $0.98\text{ bar}$ pressure and $65^\circ\text{C}$. Calculate the molar mass of the gas. (Use $R = 0.083\text{ dm}^3\text{ bar K}^{-1}\text{ mol}^{-1}$)

**Idea / Strategy:** Convert temperature to Kelvin, verify that the units of $d$, $P$, and $R$ match ($\text{dm}^3$ and $\text{bar}$), and substitute directly into $M = \frac{dRT}{P}$.

**Step 1: List given values and convert temperature to Kelvin.**
- Density, $d = 1.56\text{ g dm}^{-3}$
- Pressure, $P = 0.98\text{ bar}$
- Temperature, $T = 65 + 273 = 338\text{ K}$
- $R = 0.083\text{ dm}^3\text{ bar K}^{-1}\text{ mol}^{-1}$

**Step 2: Apply $M = \frac{dRT}{P}$.**

$$
M = \frac{(1.56\text{ g dm}^{-3}) \times (0.083\text{ dm}^3\text{ bar K}^{-1}\text{ mol}^{-1}) \times 338\text{ K}}{0.98\text{ bar}} = 44.66\text{ g mol}^{-1}
$$

### Example 2: Gas Leakage from a Glass Bulb

A glass bulb of $2\text{ L}$ capacity is filled with helium gas at $10\text{ atm}$ pressure. Due to a leakage, the gas leaks out. What is the volume of gas leaked if the final pressure in the container is $1\text{ atm}$?

**Idea / Strategy:** Temperature is constant during the leakage. Imagine the entire initial gas expanding isothermally to the final pressure of $1\text{ atm}$ ($P_1 V_1 = P_2 V_{\text{total}}$). Since $2\text{ L}$ of that expanded gas stays inside the bulb, the rest is the volume leaked out at $1\text{ atm}$.

**Step 1: Find the total volume the gas would occupy at $1\text{ atm}$.**

$$
P_1 \times 2\text{ L} = P_2 \times V
$$

$$
10 \times 2 = 1 \times V \implies V = 20\text{ L}
$$

**Step 2: Subtract the container volume to find the leaked volume ($V'$).**

$$
V = V' + 2\text{ L}
$$

$$
20 = V' + 2\text{ L} \implies V' = 18\text{ L}
$$

Thus, the total volume of gas leaked (measured at $1\text{ atm}$) is $18\text{ L}$.

## Container Problem Types

Most JEE problems on the ideal gas equation involve gases trapped inside or escaping from different kinds of containers. The secret to solving every container problem is to ask one question first: **Which of the four variables ($P, V, n, T$) are constant?**

```mermaid
flowchart TD
    A["Container Problem: Check P, V, n, T"] --> B{"Is the container closed (no gas enters/leaves)?"}
    B -- "Yes (n = constant)" --> C{"Is the volume fixed?"}
    C -- "Yes (Rigid: V = constant)" --> D["Closed Rigid Container: P1/T1 = P2/T2"]
    C -- "No (Movable piston / Balloon)" --> E["Closed Non-Rigid Container: V1/T1 = V2/T2 (P = constant)"]
    C -- "Tyre Tube (Two-Stage at T = const)" --> F["Stage 1: V1/n1 = V2/n2; Stage 2: P1/n1 = P2/n2"]
    B -- "No (Gas can escape or flow)" --> G{"Single open vessel or connected vessels?"}
    G -- "Single Open Rigid Vessel (P, V = const)" --> H["Open Rigid Container: n1*T1 = n2*T2 and n_initial = n_final + n_removed"]
    G -- "Connected Vessels" --> I["Connected Containers: Partial pressure of each gas equalizes across all vessels"]
```

### 1. Closed Rigid Container

In a **closed rigid container** (such as a sealed steel gas cylinder), gas can neither enter nor leave, and the walls cannot expand or contract. Therefore:
- $n = \text{constant}$
- $V = \text{constant}$

![Diagram illustrating the pressure-temperature relationship at constant volume in a rigid container](assets/temperature-pressure-law.webp)
*Figure: Gay-Lussac's pressure-temperature relationship for a fixed amount of gas in a rigid, constant-volume container.*

From $PV = nRT$, we have $\frac{P}{T} = \frac{nR}{V} = \text{constant}$, which gives Gay-Lussac's relation between initial and final states:

$$
\frac{P_1}{T_1} = \frac{P_2}{T_2}
$$

### Example 3: Gas Cylinder Explosion Problem

A gas cylinder containing cooking gas can withstand a pressure of $18\text{ atm}$. The pressure gauge of the cylinder indicates $12\text{ atm}$ at $27^\circ\text{C}$. Due to a sudden fire in the building, the temperature starts rising. At what temperature will the cylinder explode?

**Idea / Strategy:** A cooking gas cylinder is a closed rigid container ($n$ and $V$ are constant). Use $\frac{P_1}{T_1} = \frac{P_2}{T_2}$ with $P_2 = 18\text{ atm}$ to find the bursting temperature.

**Step 1: Convert initial temperature to Kelvin.**
- $P_1 = 12\text{ atm}$, $T_1 = 27 + 273 = 300\text{ K}$
- $P_2 = 18\text{ atm}$, $T_2 = T$

**Step 2: Apply $\frac{P_1}{T_1} = \frac{P_2}{T_2}$.**

$$
\frac{12}{300} = \frac{18}{T}
$$

$$
T = \frac{18 \times 300}{12} = 450\text{ K}
$$

The cylinder will explode when the temperature reaches $450\text{ K}$ ($177^\circ\text{C}$).

### 2. Closed Non-Rigid Container (Movable Piston, Balloon, and Tyre Tube)

In a **closed non-rigid container** fitted with a freely movable piston (or a flexible boundary like a balloon or water bubble), the inside pressure always adjusts to equal the outside atmospheric pressure. Therefore:
- $n = \text{constant}$
- $P = \text{constant}$

![Comparison of heating a gas at constant pressure with a movable piston versus at constant volume in a rigid container](content/jee/physics/thermodynamics/assets/heating-cp-cv.webp)
*Figure: Heating a gas at constant pressure (movable piston, top) versus constant volume (rigid container, bottom).*

From $PV = nRT$, we get Charles's relation between initial and final states:

$$
\frac{V_1}{T_1} = \frac{V_2}{T_2}
$$

A special variation is the **tyre tube type container**, where temperature $T$ is always constant and gas is pumped in:
- **Stage 1 (Inflation up to maximum volume):** Initially, on adding gas, the volume of the tube increases while the pressure remains constant until it reaches its maximum volume. Since $P$ and $T$ are constant, $V \propto n$:

$$
\frac{V_1}{n_1} = \frac{V_2}{n_2}
$$

- **Stage 2 (Pressurizing up to bursting):** Once the tube attains its maximum volume, adding more gas increases the pressure until it reaches the maximum possible pressure it can withstand. At this stage, $V$ and $T$ are constant, so $P \propto n$:

$$
\frac{P_1}{n_1} = \frac{P_2}{n_2}
$$

### Example 4: Balloon Bursting Problem

A balloon is inflated to $\frac{7}{8}$ of its maximum volume at $27^\circ\text{C}$. Calculate the minimum temperature above which it will burst.

**Idea / Strategy:** A balloon is a closed non-rigid container ($n$ and $P$ constant). Set the final volume equal to the maximum volume $V$ and solve $\frac{V_1}{T_1} = \frac{V_2}{T_2}$.

**Step 1: Identify initial and final states.**
- $V_1 = \frac{7}{8}V$, $T_1 = 27 + 273 = 300\text{ K}$
- $V_2 = V$, $T_2 = T$

**Step 2: Apply $\frac{V_1}{T_1} = \frac{V_2}{T_2}$.**

$$
\frac{7V}{8 \times 300} = \frac{V}{T}
$$

$$
T = \frac{8 \times 300}{7} = 342.8\text{ K}
$$

Above $342.8\text{ K}$, the balloon will burst.

### Example 5: Tyre Tube Inflation and Bursting Problem

A tyre tube of maximum volume $8.21\text{ L}$ can withstand a pressure of $10\text{ atm}$. Initially the tube is empty.
1. Calculate the number of moles required to inflate completely the tube up to a pressure of $1\text{ atm}$ and $300\text{ K}$ temperature.
2. Calculate the minimum number of moles required to burst the tyre tube at $300\text{ K}$.

**Idea / Strategy:** Apply $PV = nRT$ directly at the target state using $R = 0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$ (chosen because $V = 8.21\text{ L}$ cancels cleanly with $0.0821$).

**Step 1: Moles required to inflate completely at $1\text{ atm}$ and $300\text{ K}$.**

$$
PV = n_1 RT
$$

$$
1 \times 8.21 = n_1 \times 0.0821 \times 300
$$

$$
n_1 = \frac{8.21}{24.63} = \frac{1}{3}\text{ mol}
$$

**Step 2: Minimum moles required to burst the tube at $10\text{ atm}$ and $300\text{ K}$.**

$$
PV = n_2 RT
$$

$$
10 \times 8.21 = n_2 \times 0.0821 \times 300
$$

$$
n_2 = \frac{82.1}{24.63} = \frac{10}{3}\text{ mol}
$$

### 3. Open Rigid Container

When air is heated in an **open rigid vessel**, the mouth of the vessel is open to the atmosphere, so the pressure inside always remains equal to atmospheric pressure (constant), and the rigid vessel's volume is also constant:
- $P = \text{constant}$
- $V = \text{constant}$

Since $PV = nRT$ and $P, V, R$ are all constant, the product $nT$ remains constant between the initial and final states:

$$
n_1 T_1 = n_2 T_2
$$

where $n_1$ is the initial number of moles and $n_2$ is the final number of moles remaining in the vessel. By mole conservation, the moles expelled (removed) are given by:

$$
n_{\text{initial}} = n_{\text{final}} + n_{\text{removed}}
$$

### Example 6: Fraction of Air Escaping from an Open Flask

An open flask contains air at $27^\circ\text{C}$. Calculate the temperature to which it should be heated so that:
1. $\frac{1}{3}\text{rd}$ of air measured in the container at $27^\circ\text{C}$ escapes out.
2. $\frac{1}{3}\text{rd}$ of air measured in the container at the final temperature escapes out.

**Idea / Strategy:** Use $n_{\text{initial}} - n_{\text{final}} = n_{\text{expelled}}$, expressing every mole term as $\frac{PV}{RT}$. Pay close attention to *which* amount of air the $\frac{1}{3}$ fraction refers to.

**Part 1: $\frac{1}{3}$ of initial air (at $27^\circ\text{C} = 300\text{ K}$) escapes.**

$$
n_{\text{initial}} - n_{\text{final}} = n_{\text{expelled}}
$$

$$
\frac{PV}{R \times 300} - \frac{PV}{R \times T} = \frac{1}{3} \times \frac{PV}{R \times 300}
$$

Cancelling $PV/R$ from both sides:

$$
\frac{1}{300} - \frac{1}{T} = \frac{1}{900}
$$

$$
\frac{1}{T} = \frac{1}{300} - \frac{1}{900} = \frac{3 - 1}{900} = \frac{2}{900} \implies T = 450\text{ K} = 177^\circ\text{C}
$$

**Part 2: $\frac{1}{3}$ of final air (at final temperature $T$) escapes.**

$$
n_{\text{initial}} - n_{\text{final}} = n_{\text{expelled}}
$$

$$
\frac{PV}{R \times 300} - \frac{PV}{R \times T} = \frac{1}{3} \times \frac{PV}{R \times T}
$$

Cancelling $PV/R$:

$$
\frac{1}{300} - \frac{1}{T} = \frac{1}{3T} \implies \frac{1}{300} = \frac{4}{3T} \implies T = 400\text{ K} = 127^\circ\text{C}
$$

### Example 7: Expelled Air Measured at Different Temperatures

A bulb of unknown volume containing air is heated from $27^\circ\text{C}$ to $227^\circ\text{C}$ at constant pressure. The expelled air is measured at different temperatures to determine the volume of the container. What will be the volume of the container if:
1. $200\text{ mL}$ of air measured at $227^\circ\text{C}$ was expelled?
2. $200\text{ mL}$ of air measured at $27^\circ\text{C}$ was expelled?
3. $200\text{ mL}$ of air measured at $127^\circ\text{C}$ was expelled?

**Idea / Strategy:** The moles expelled from the bulb ($n_{\text{initial}} - n_{\text{final}}$) depend only on the bulb's volume $V$ and temperatures $T_1 = 300\text{ K}$ and $T_2 = 500\text{ K}$. However, to convert the *measured volume* ($200\text{ mL}$) of expelled air into moles ($n_{\text{expelled}} = \frac{P \times 200}{R \times T_{\text{measured}}}$), you must use the temperature at which that expelled air was measured.

**Part 1: Expelled air measured at $227^\circ\text{C}$ ($500\text{ K}$).**

$$
n_{\text{initial}} - n_{\text{final}} = n_{\text{expelled}}
$$

$$
\frac{PV}{R \times 300} - \frac{PV}{R \times 500} = \frac{P \times 200}{R \times 500}
$$

Cancelling $P/R$ and multiplying through by $100$:

$$
\frac{V}{3} - \frac{V}{5} = \frac{200}{5}
$$

$$
\frac{5V - 3V}{15} = \frac{200}{5} \implies 2V = \frac{200 \times 15}{5} \implies V = 300\text{ mL}
$$

**Part 2: Expelled air measured at $27^\circ\text{C}$ ($300\text{ K}$).**

$$
\frac{PV}{R \times 300} - \frac{PV}{R \times 500} = \frac{P \times 200}{R \times 300}
$$

$$
\frac{2V}{15} = \frac{200}{3} \implies V = \frac{100 \times 15}{2 \times 3} = 500\text{ mL}
$$

*(Note: $\frac{200}{3} \times \frac{15}{2} = 500\text{ mL}$.)*

**Part 3: Expelled air measured at $127^\circ\text{C}$ ($400\text{ K}$).**

$$
\frac{PV}{R \times 300} - \frac{PV}{R \times 500} = \frac{P \times 200}{R \times 400}
$$

$$
\frac{2V}{15} = \frac{200}{4} \implies V = \frac{200 \times 15}{2 \times 4} = 375\text{ mL}
$$

### 4. Connected Containers

When two or more containers are connected by a tube or stopcock for a substantial time, gas molecules move from one container to another until the **partial pressure of each component** of the mixture becomes equal in all connected containers irrespective of whether the containers have the same or different temperatures and volumes.

- **Same temperature across all containers:** Total moles are conserved ($n_f = n_1 + n_2$), and total volume is $V_f = V_1 + V_2$, so $P_f V_f = n_f RT$, and partial pressure of each gas is $p_i = x_i P_f$.
- **Different temperatures across containers:** You cannot add volumes directly. Instead, conserve total moles ($n_1 + n_2 = n_{\text{total}}$) and set the equilibrium pressures equal: $P_{\text{I}} = P_{\text{II}}$, i.e., $\frac{n_{\text{I}} R T_{\text{I}}}{V_{\text{I}}} = \frac{n_{\text{II}} R T_{\text{II}}}{V_{\text{II}}}$.

### Example 8: Two-Container Heating Problem

A $10\text{ L}$ container consists of $1\text{ mole}$ of gas at $300\text{ K}$. It is connected to another container having volume $40\text{ L}$ and is initially at $300\text{ K}$ (assume the larger container is initially completely evacuated). The nozzle connecting the two containers is opened for a long time, and once the movement of gas stops, the larger container is heated to a temperature of $600\text{ K}$. Calculate:
1. Moles and pressure of gas in both containers before heating.
2. Moles and pressure in the two containers after heating.

**Idea / Strategy:** Let $x$ moles of gas move into the $40\text{ L}$ container (Container II), leaving $(1 - x)$ moles in the $10\text{ L}$ container (Container I). Because the nozzle is open, pressure equalizes ($P_{\text{I}} = P_{\text{II}}$) both before and after heating.

**Part 1: Before heating ($T_{\text{I}} = 300\text{ K}$, $T_{\text{II}} = 300\text{ K}$).**

Equating pressures in both containers:

$$
P_{\text{I}} = P_{\text{II}} \implies \frac{(1 - x) \times R \times 300}{10} = \frac{x \times R \times 300}{40}
$$

Cancelling $R \times 300$:

$$
4(1 - x) = x \implies 4 = 5x \implies x = 0.8\text{ mol}
$$

- Moles in Container I ($10\text{ L}$): $n_{\text{I}} = 1 - x = 0.2\text{ mol}$
- Moles in Container II ($40\text{ L}$): $n_{\text{II}} = x = 0.8\text{ mol}$
- Equilibrium pressure:

$$
P = \frac{xRT}{V} = \frac{0.8 \times 0.0821 \times 300}{40} = 0.492\text{ atm}
$$

**Part 2: After heating Container II to $600\text{ K}$ ($T_{\text{I}} = 300\text{ K}$, $T_{\text{II}} = 600\text{ K}$).**

Let $x_1$ be the new number of moles in Container II. Equating pressures again:

$$
\frac{(1 - x_1) \times R \times 300}{10} = \frac{x_1 \times R \times 600}{40}
$$

Simplifying:

$$
30(1 - x_1) = 15 x_1 \implies 2(1 - x_1) = x_1 \implies x_1 = \frac{2}{3} \approx 0.67\text{ mol}
$$

- Moles in Container II ($40\text{ L}$): $n_{\text{II}} \approx 0.67\text{ mol}$
- Moles in Container I ($10\text{ L}$): $n_{\text{I}} = 1 - 0.67 = 0.33\text{ mol}$
- New equilibrium pressure:

$$
P = \frac{x_1 R T_1}{V} = \frac{0.67 \times 0.0821 \times 600}{40} = 0.821\text{ atm}
$$

## Quick Formula Summary

| Quantity / Case | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Ideal gas equation** | $PV = nRT$ | $P$: pressure, $V$: volume, $n$: moles, $T$: temperature (K) |
| **Molar volume form** | $PV_m = RT$ | $V_m = V/n$ ($22.7\text{ L mol}^{-1}$ at $273.15\text{ K}, 1\text{ bar}$) |
| **Universal gas constant ($R$)** | $R = 0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$ | Also $0.083\text{ dm}^3\text{ bar K}^{-1}\text{ mol}^{-1}$, $8.314\text{ J mol}^{-1}\text{ K}^{-1}$, $\approx 2\text{ cal mol}^{-1}\text{ K}^{-1}$ |
| **Molar mass & density** | $M = \frac{dRT}{P}$ | $d$: gas density ($\text{g L}^{-1}$ or $\text{g dm}^{-3}$), $M$: molar mass ($\text{g mol}^{-1}$) |
| **Closed rigid container** | $\frac{P_1}{T_1} = \frac{P_2}{T_2}$ | $n, V$ constant |
| **Closed non-rigid container** | $\frac{V_1}{T_1} = \frac{V_2}{T_2}$ | $n, P$ constant (movable piston, balloon) |
| **Tyre tube container** | $\frac{V_1}{n_1} = \frac{V_2}{n_2}$ then $\frac{P_1}{n_1} = \frac{P_2}{n_2}$ | $T$ constant; first $P$ constant, then $V$ constant |
| **Open rigid container** | $n_1 T_1 = n_2 T_2$ | $P, V$ constant; $n_{\text{initial}} = n_{\text{final}} + n_{\text{removed}}$ |
| **Connected containers** | $P_{\text{I}} = P_{\text{II}}$ (for each gas) | $\frac{n_{\text{I}} R T_{\text{I}}}{V_{\text{I}}} = \frac{n_{\text{II}} R T_{\text{II}}}{V_{\text{II}}}$ with $n_{\text{I}} + n_{\text{II}} = n_{\text{total}}$ |

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
| :--- | :--- |
| Plugging Celsius temperature directly into $PV = nRT$ or $\frac{P_1}{T_1} = \frac{P_2}{T_2}$ (e.g., doubling $27^\circ\text{C}$ to $54^\circ\text{C}$). | Always convert to absolute temperature in Kelvin ($T = t^\circ\text{C} + 273$). Doubling $T$ from $300\text{ K}$ means $600\text{ K}$ ($327^\circ\text{C}$). |
| Using $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ when $P$ is in $\text{atm}$ and $V$ is in $\text{L}$. | Match $R$ to your pressure-volume units: use $0.0821$ for $\text{L}\text{-atm}$, $0.083$ for $\text{dm}^3\text{-bar}$, and $8.314$ only for SI ($\text{Pa}\text{-m}^3$ or $\text{J}$). |
| In open-container problems, assuming "$\frac{1}{3}$ of air escapes" always means $\frac{1}{3}$ of the *initial* air. | Read carefully whether the expelled fraction is measured at the initial temperature ($n_{\text{expelled}} = \frac{1}{3}n_1$) or at the final temperature ($n_{\text{expelled}} = \frac{1}{3}n_2$). |
| In connected-container heating problems, applying $P_f(V_1 + V_2) = n_{\text{total}} R T$ when $T_1 \neq T_2$. | When connected vessels are at different temperatures, equate partial pressures ($P_{\text{I}} = P_{\text{II}}$) and conserve total moles ($n_{\text{I}} + n_{\text{II}} = n_{\text{total}}$). |

## Quick Check (Try It Yourself)

1. A gas cylinder can withstand a maximum pressure of $24\text{ atm}$. At $27^\circ\text{C}$, its pressure gauge reads $16\text{ atm}$. At what temperature (in $^\circ\text{C}$) will the cylinder burst?

<details>
<summary>Show Answer & Explanation</summary>

Since the cylinder is a closed rigid container, $n$ and $V$ are constant, so:

$$
\frac{P_1}{T_1} = \frac{P_2}{T_2}
$$

Given $P_1 = 16\text{ atm}$, $T_1 = 27 + 273 = 300\text{ K}$, and $P_2 = 24\text{ atm}$:

$$
\frac{16}{300} = \frac{24}{T_2} \implies T_2 = \frac{24 \times 300}{16} = 450\text{ K}
$$

Converting back to Celsius: $450 - 273 = 177^\circ\text{C}$.

</details>

2. An open flask contains air at $27^\circ\text{C}$. To what temperature (in $\text{K}$) must it be heated so that $\frac{1}{4}\text{th}$ of the air initially present in the flask escapes out?

<details>
<summary>Show Answer & Explanation</summary>

In an open rigid container, $P$ and $V$ are constant, so $n_{\text{initial}} - n_{\text{final}} = n_{\text{expelled}}$ gives:

$$
\frac{PV}{R \times 300} - \frac{PV}{R \times T} = \frac{1}{4} \times \frac{PV}{R \times 300}
$$

Cancelling $PV/R$:

$$
\frac{1}{300} - \frac{1}{T} = \frac{1}{1200} \implies \frac{1}{T} = \frac{4 - 1}{1200} = \frac{3}{1200} \implies T = 400\text{ K}
$$

</details>

3. A gas has a density of $2.0\text{ g dm}^{-3}$ at $1.0\text{ bar}$ and $27^\circ\text{C}$. Calculate its molar mass using $R = 0.083\text{ dm}^3\text{ bar K}^{-1}\text{ mol}^{-1}$.

<details>
<summary>Show Answer & Explanation</summary>

Using $M = \frac{dRT}{P}$ with $d = 2.0\text{ g dm}^{-3}$, $T = 27 + 273 = 300\text{ K}$, and $P = 1.0\text{ bar}$:

$$
M = \frac{2.0 \times 0.083 \times 300}{1.0} = 49.8\text{ g mol}^{-1}
$$

</details>

