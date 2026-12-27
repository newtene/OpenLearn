## Introduction

Every chemical reaction, engine cycle, and phase change in nature is a journey from one state of matter to another. Whether water is boiling in an open pot, air is compressing inside a bicycle pump, or fuel is burning inside a car engine, the system is undergoing a **thermodynamic process**. Understanding how energy moves as heat and work during these journeys and knowing when a system finally settles into **thermodynamic equilibrium** is the foundation of chemical thermodynamics.

Think of traveling between two cities, City A and City B. Your change in altitude depends only on where you start and where you finish (a **state function**, like temperature $T$, pressure $P$, volume $V$, internal energy $U$, enthalpy $H$, entropy $S$, or Gibbs energy $G$). However, the fuel you burn and the effort you spend depend entirely on the route you take (a **path function**, like heat $q$ and work $w$). Thermodynamic processes are the specific "routes" a system can follow.

Before diving in, you only need three basic ideas:
- **System and surroundings:** The system is the part of the universe we study, separated from the surroundings by a boundary (which may be rigid or movable, and thermally conducting or insulated).
- **Ideal gas law:** $PV = nRT$, connecting pressure $P$, volume $V$, moles $n$, the gas constant $R$, and absolute temperature $T$.
- **First Law of Thermodynamics:** $\Delta U = q + w$ (in the chemistry sign convention, where heat absorbed by the system $q > 0$ and work done on the system $w > 0$ are positive, while work done by the system during expansion is negative, $w = -\int P_{\text{ext}}\,dV$).

---

## What Is a Thermodynamic Process?

A **thermodynamic process** is any change of a system from one state to another state. In gases and many physical systems, these processes commonly take the form of **expansion** (volume increases, $V_2 > V_1$) or **compression** (volume decreases, $V_2 < V_1$).

Because a system can move between states under different physical constraints such as keeping temperature fixed, leaving a vessel open to the atmosphere, or wrapping a container in insulation we classify thermodynamic processes into distinct types.

```mermaid
flowchart TD
    A["Thermodynamic Process (Change of State)"] --> B["Isothermal (T = constant)"]
    A --> C["Isobaric (P = constant)"]
    A --> D["Adiabatic (q = 0)"]
    A --> E["Isochoric / Isometric (V = constant)"]
    A --> F["Cyclic (Final state = Initial state)"]
```

---

## Types of Thermodynamic Processes

![Pressure-volume diagrams comparing isothermal, isobaric, isentropic (adiabatic reversible), and isochoric processes](assets/elementary-pv-processes.webp)
*Figure: Comparison of elementary thermodynamic processes on P-V diagrams: isothermal, isobaric, adiabatic reversible (isentropic), and isochoric evolutions.*

### 1. Isothermal Process

Imagine a gas inside a metal cylinder submerged in a large water bath at room temperature. If you push or pull the piston slowly, any heat generated or absorbed quickly flows through the metal walls into or out of the water bath, keeping the gas temperature steady.

An **isothermal process** is one in which the temperature of the system remains constant throughout:

$$
T = \text{constant}, \quad dT = 0, \quad \Delta T = 0
$$

- **Boundary condition:** The system must have a **conducting (diathermic) boundary** and be placed in thermal contact with a constant-temperature reservoir so that heat can be exchanged with the surroundings ($q \neq 0$).
- **PV diagram (Isotherm):** For an ideal gas at constant $T$, Boyle's law gives $PV = \text{constant}$, which plots as a smooth rectangular hyperbola on a $P$-$V$ graph called an **isotherm** ($T_2 = T_1$).
- **Energy and work for an ideal gas:** Because internal energy $U$ and enthalpy $H$ of an ideal gas depend only on temperature, $\Delta T = 0$ implies:

$$
\Delta U = 0 \quad \text{and} \quad \Delta H = 0
$$

From the First Law ($\Delta U = q + w = 0$), all heat absorbed is converted into work (or vice versa): $q = -w$.

- **Reversible isothermal work:** Since $P_{\text{ext}} \approx P = \frac{nRT}{V}$ throughout, integrating $w = -\int_{V_1}^{V_2} P\,dV$ yields:

$$
w_{\text{rev}} = -nRT \ln\left(\frac{V_2}{V_1}\right) = -2.303\,nRT \log_{10}\left(\frac{V_2}{V_1}\right) = -nRT \ln\left(\frac{P_1}{P_2}\right)
$$

- **Irreversible isothermal work:** Against a constant external pressure $P_{\text{ext}}$:

$$
w_{\text{irr}} = -P_{\text{ext}}(V_2 - V_1)
$$

- **Free expansion (expansion into vacuum):** When $P_{\text{ext}} = 0$ with finite $\Delta V$, no opposing force resists the gas, so $w = 0$. For an ideal gas, $q = 0$ and $\Delta T = 0$ as well, making free expansion simultaneously an irreversible isothermal and irreversible adiabatic process.

### 2. Isobaric Process

Think about boiling water in an open pot on a stove, burning charcoal in open air, or melting wax on a table. None of these are sealed; the atmosphere presses down steadily at $1\text{ atm}$ the entire time, even as volumes and temperatures change.

An **isobaric process** is one in which the pressure of the system remains constant:

$$
P = \text{constant}, \quad dP = 0, \quad \Delta P = 0
$$

- **Where it occurs:** Any reaction or physical change taking place in an **open system (open vessel)** is isobaric in nature, typically at atmospheric pressure ($1\text{ atm}$). Temperature and volume both vary.
- **PV diagram (Isobar):** On a $P$-$V$ graph, an isobaric process is a horizontal line at constant pressure $p_2 = p_1$ connecting $V_1$ to $V_2$, crossing from one isotherm ($T_1$) to another ($T_2$, with $T_2 > T_1$ for expansion).
- **Work and heat:** The area under the horizontal line is a rectangle of height $p$ and width $(V_2 - V_1)$. In terms of magnitude (or physics convention), $W = p(V_2 - V_1)$. Using the chemistry sign convention:

$$
w = -P(V_2 - V_1) = -nR\Delta T
$$

The heat exchanged at constant pressure equals the enthalpy change:

$$
q_P = \Delta H = n C_{P,m} \Delta T \quad \text{and} \quad \Delta U = n C_{V,m} \Delta T
$$

### 3. Adiabatic Process

Now imagine wrapping a cylinder in thick, ideal thermal insulation like a sealed thermos flask and rapidly compressing or expanding the gas inside. Because no heat can cross the insulated walls, the gas must pay for any expansion work out of its own internal energy, causing its temperature to drop.

An **adiabatic process** is one in which no heat exchange takes place between the system and its surroundings:

$$
q = 0
$$

- **Boundary condition:** The system has **thermally insulated (adiabatic) walls**.
- **Temperature behavior:** Because no heat enters or leaves to compensate for work, the temperature of the system varies ($\Delta T \neq 0$). During adiabatic expansion, $T_2 < T_1$ (cooling); during adiabatic compression, $T_2 > T_1$ (heating).
- **PV diagram (Adiabat):** An **adiabat** is steeper than an isotherm on a $P$-$V$ diagram. As the gas expands from $V_1$ to $V_2$, the curve drops from a higher isotherm ($T_1$) to a lower isotherm ($T_2 < T_1$).
- **First Law relation:** Setting $q = 0$ in $\Delta U = q + w$ gives $\Delta U = w$ in the chemistry convention (or $W = -\Delta U$ when $W$ denotes work done by the gas). For an ideal gas:

$$
\Delta U = w = n C_{V,m}(T_2 - T_1) \quad \text{and} \quad \Delta H = n C_{P,m}(T_2 - T_1) = \gamma \Delta U
$$

For a **reversible adiabatic process** of an ideal gas (where $\gamma = \frac{C_P}{C_V}$):

$$
PV^{\gamma} = \text{constant}, \qquad TV^{\gamma - 1} = \text{constant}, \qquad TP^{\frac{1 - \gamma}{\gamma}} = \text{constant}
$$

### 4. Isochoric (Isometric) Process

Picture heating air inside a rigid, sealed steel pressure tank. Because the steel walls cannot stretch, the volume cannot change. All the heat you supply goes directly into raising the internal energy, temperature, and pressure of the gas.

An **isochoric** (or **isometric**) **process** is one in which the volume of the system remains constant:

$$
V = \text{constant}, \quad dV = 0, \quad \Delta V = 0
$$

- **Where it occurs:** Processes inside a **closed, rigid vessel** (such as heating a gas in a sealed rigid container). Pressure $P$ and temperature $T$ both vary.
- **PV diagram (Isomet):** On a $P$-$V$ graph, an isochoric process is a vertical line at $V_2 = V_1$, moving between isotherms $T_1$ and $T_2$ ($T_2 > T_1$ when heated).
- **Work and heat:** Since the volume does not change ($dV = 0$), the area under the vertical line is zero, so no $P$-$V$ work is done:

$$
W = 0 \implies Q = \Delta U = n C_{V,m} \Delta T
$$

The enthalpy change is still $\Delta H = n C_{P,m} \Delta T$.

### 5. Cyclic Process

A **cyclic process** is a combination of two or more processes after which the final state of the system becomes identical to its initial state. Think of a heat engine (like the Carnot engine) returning to its starting pressure, volume, and temperature at the end of every stroke cycle.

![Pressure-volume diagram of a closed thermodynamic cycle composed of isobaric and isochoric steps](content/jee/physics/thermodynamics/assets/pv-simple-cycle.webp)
*Figure: A closed cyclic process on a P-V diagram combining constant-pressure (isobaric) and constant-volume (isochoric) steps, where state functions return to their initial values.*

Because the system returns to its exact starting point, the net change in **every state function** is zero:

$$
\Delta T = \Delta P = \Delta V = \Delta U = \Delta H = \Delta S = \Delta G = 0
$$

However, heat and work are **path functions**, not state functions. Therefore, $Q_{\text{net}}$ and $W_{\text{net}}$ may be non-zero. By the First Law ($\Delta U_{\text{cycle}} = 0$):

$$
Q_{\text{net}} = -W_{\text{net}}
$$

On a $P$-$V$ diagram, a cyclic process forms a closed loop, and the magnitude of the net work equals the area enclosed by the loop.

---

## Reversible vs. Irreversible Processes

Not all paths between two states are equally smooth. Imagine lowering a piston slowly by removing one grain of sand at a time versus yanking a heavy pin out all at once.

![Pressure-volume diagram comparing reversible and irreversible expansion in a closed system](content/jee/physics/thermodynamics/assets/reversible-pv-curve.webp)
*Figure: Comparison of reversible (quasi-static) and irreversible expansion paths on a P-V diagram for a closed system.*

| Property | Reversible Process | Irreversible Process |
| :--- | :--- | :--- |
| **Directionality** | **Bidirectional:** initial state can be recovered by reversing the process at any stage | **Unidirectional:** initial state can never be achieved simply by reversing direction |
| **Driving vs. opposing force** | Driving force is only infinitesimally greater than opposing force ($P \approx P_{\text{ext}}$) | Driving force and opposing force differ largely |
| **Time & ideality** | Theoretical/ideal; takes **infinite time** (actual processes are **quasi-static** approximations) | Real/natural; takes **finite time** (all natural processes are irreversible) |
| **Efficiency** | Yields **maximum efficiency** in any machine (e.g., Carnot engine) | Lower efficiency due to dissipative losses |
| **Equation of state ($PV = nRT$)** | Valid **throughout** the entire process | Valid **only at initial and final states** |
| **Completion** | Never goes to $100\%$ completion | Goes up to $100\%$ completion |
| **Equilibrium** | System remains in **thermodynamic equilibrium** with surroundings throughout | System is out of equilibrium during intermediate stages |
| **Entropy of universe** | $\Delta S_{\text{universe}} = 0$ | $\Delta S_{\text{universe}} > 0$ |

**Work comparison between reversible and irreversible paths:**
- During **expansion**, the gas pushes against the maximum possible opposing pressure in a reversible path, so it performs the most work: $|w_{\text{rev}}| > |w_{n\text{-step}}| > \dots > |w_{\text{2-step}}| > |w_{\text{single-step irr}}|$.
- During **compression**, you must push against a much larger opposing pressure in a sudden irreversible step, so reversible compression requires the least work: $w_{\text{rev}} < w_{n\text{-step}} < \dots < w_{\text{2-step}} < w_{\text{single-step irr}}$.

---

## Conditions for Thermodynamic Equilibrium

A system is in a **state of equilibrium** when it is stable and its state variables no longer change with time. For a system to be in complete **thermodynamic equilibrium**, it must simultaneously satisfy three conditions:

1. **Thermal equilibrium:** The temperature is uniform throughout the system, so there is **no net heat transfer** within the system.
2. **Mechanical equilibrium:** The pressure (or force) is uniform throughout the system, so **no work is performed** by one part of the system on another.
3. **Material equilibrium:** The chemical composition does not change with time, so there is **no net mass transfer** (or net chemical reaction) within the system.

When all three conditions hold, there is **no net energy or mass transfer** within the system. From the Second Law perspective, as a non-equilibrium system moves spontaneously toward equilibrium, the entropy of the universe increases until, at equilibrium, $\Delta S_{\text{universe}}$ reaches its **maximum** and cannot increase further.

---

## Worked Examples

### Example 1: Isobaric Heating of an Ideal Diatomic Gas

One mole of an ideal diatomic gas (excluding vibrational modes, so $C_{V,m} = \frac{5}{2}R$ and $C_{P,m} = \frac{7}{2}R$) undergoes an isobaric expansion from $27^\circ\text{C}$ to $87^\circ\text{C}$. Calculate $q$, $\Delta H$, $\Delta U$, and $w$. (Use $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$.)

**Idea / Strategy:** Because the process is isobaric ($P = \text{constant}$), heat equals $\Delta H = nC_{P,m}\Delta T$, internal energy change is $\Delta U = nC_{V,m}\Delta T$, and work is $w = -P\Delta V = -nR\Delta T$.

1. Convert temperatures to Kelvin and find $\Delta T$:

$$
T_1 = 27 + 273 = 300\text{ K}, \qquad T_2 = 87 + 273 = 360\text{ K}, \qquad \Delta T = 360 - 300 = 60\text{ K}
$$

2. Calculate $q$ and $\Delta H$:

$$
q = \Delta H = n C_{P,m} \Delta T = 1 \times \frac{7}{2}(8.314)(60) = 210 \times 8.314 = 1745.94\text{ J}
$$

3. Calculate $\Delta U$:

$$
\Delta U = n C_{V,m} \Delta T = 1 \times \frac{5}{2}(8.314)(60) = 150 \times 8.314 = 1247.10\text{ J}
$$

4. Calculate $w$ and verify with the First Law:

$$
w = -nR\Delta T = -1 \times 8.314 \times 60 = -498.84\text{ J}
$$

Check: $\Delta U = q + w = 1745.94 - 498.84 = 1247.10\text{ J}$.

---

### Example 2: Reversible vs. Irreversible Isothermal Expansion

Two moles of an ideal gas undergo isothermal expansion from $4\text{ L}$ to $20\text{ L}$ at $27^\circ\text{C}$ ($300\text{ K}$). Calculate $w$, $q$, $\Delta U$, and $\Delta H$ if the expansion is performed:
(a) Reversibly.
(b) Irreversibly against a constant external pressure equal to the final pressure $P_2$ of the gas.
(Use $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ and $\ln 5 \approx 1.609$.)

**Idea / Strategy:** For any isothermal process of an ideal gas, $\Delta T = 0$, so $\Delta U = 0$ and $\Delta H = 0$ regardless of whether the path is reversible or irreversible. Only $w$ and $q = -w$ depend on the path.

1. State functions (same for both paths):

$$
\Delta U = 0, \qquad \Delta H = 0
$$

2. **(a) Reversible path:**

$$
w_{\text{rev}} = -nRT \ln\left(\frac{V_2}{V_1}\right) = -2(8.314)(300)\ln\left(\frac{20}{4}\right) = -4988.4 \times 1.609 \approx -8026.3\text{ J}
$$

Since $\Delta U = q_{\text{rev}} + w_{\text{rev}} = 0$:

$$
q_{\text{rev}} = -w_{\text{rev}} \approx +8026.3\text{ J}
$$

3. **(b) Irreversible path against $P_{\text{ext}} = P_2$:**
Since $P_2 = \frac{nRT}{V_2}$:

$$
w_{\text{irr}} = -P_2(V_2 - V_1) = -\frac{nRT}{V_2}(V_2 - V_1) = -nRT\left(1 - \frac{V_1}{V_2}\right)
$$

$$
w_{\text{irr}} = -4988.4\left(1 - \frac{4}{20}\right) = -4988.4 \times 0.8 = -3990.72\text{ J}
$$

$$
q_{\text{irr}} = -w_{\text{irr}} = +3990.72\text{ J}
$$

Notice that $|w_{\text{rev}}| = 8026.3\text{ J} > |w_{\text{irr}}| = 3990.72\text{ J}$, confirming that reversible expansion yields greater work output.

---

### Example 3: Analyzing a Multi-Step Cyclic Process

One mole of an ideal monoatomic gas ($C_{V,m} = \frac{3}{2}R$, $C_{P,m} = \frac{5}{2}R$) is carried through a three-step reversible cycle:
- **Step A:** Isochoric heating at $22.4\text{ L}$ from State 1 ($1\text{ atm}, 22.4\text{ L}, 273\text{ K}$) to State 2 ($2\text{ atm}, 22.4\text{ L}, 546\text{ K}$).
- **Step B:** Isothermal expansion at $546\text{ K}$ from State 2 to State 3 ($1\text{ atm}, 44.8\text{ L}, 546\text{ K}$).
- **Step C:** Isobaric compression at $1\text{ atm}$ from State 3 back to State 1.

Find $q$, $w$, $\Delta U$, and $\Delta H$ for each step (in terms of $R$) and for the overall cycle.

**Idea / Strategy:** Apply the specific process equations to each step individually, then sum each column to verify that state functions ($\Delta U, \Delta H$) sum to zero over the closed cycle while path functions ($q, w$) do not.

1. **Step A (Isochoric, $V = 22.4\text{ L}$, $\Delta T = 546 - 273 = 273\text{ K}$):**

$$
w_A = 0, \qquad q_A = \Delta U_A = \frac{3}{2}R(273) = 409.5\,R, \qquad \Delta H_A = \frac{5}{2}R(273) = 682.5\,R
$$

2. **Step B (Isothermal, $T = 546\text{ K}$, $V_2 = 22.4\text{ L} \to V_3 = 44.8\text{ L}$):**

$$
\Delta U_B = 0, \qquad \Delta H_B = 0
$$

$$
w_B = -1 \times R(546)\ln\left(\frac{44.8}{22.4}\right) = -546\,R\ln 2, \qquad q_B = -w_B = +546\,R\ln 2
$$

3. **Step C (Isobaric, $P = 1\text{ atm}$, $\Delta T = 273 - 546 = -273\text{ K}$):**

$$
q_C = \Delta H_C = \frac{5}{2}R(-273) = -682.5\,R, \qquad \Delta U_C = \frac{3}{2}R(-273) = -409.5\,R
$$

$$
w_C = -nR\Delta T = -R(-273) = +273\,R
$$

4. **Overall Cycle:**

| Step | Process | $q$ | $w$ | $\Delta U$ | $\Delta H$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A | Isochoric | $+409.5\,R$ | $0$ | $+409.5\,R$ | $+682.5\,R$ |
| B | Isothermal | $+546\,R\ln 2$ | $-546\,R\ln 2$ | $0$ | $0$ |
| C | Isobaric | $-682.5\,R$ | $+273\,R$ | $-409.5\,R$ | $-682.5\,R$ |
| **Overall** | **Cyclic** | $546\,R\ln 2 - 273\,R$ | $273\,R - 546\,R\ln 2$ | **$0$** | **$0$** |

Notice that $\Delta U_{\text{net}} = 0$ and $\Delta H_{\text{net}} = 0$, whereas $q_{\text{net}} = -w_{\text{net}} \neq 0$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| First Law of Thermodynamics | $\Delta U = q + w$ | Internal energy change ($\text{J}$ or $\text{cal}$); $q, w > 0$ into system |
| Reversible Isothermal Work | $w_{\text{rev}} = -nRT \ln\left(\frac{V_2}{V_1}\right) = -nRT \ln\left(\frac{P_1}{P_2}\right)$ | Work for ideal gas at constant $T$ ($\text{J}$) |
| Irreversible $P$-$V$ Work | $w_{\text{irr}} = -P_{\text{ext}}(V_2 - V_1)$ | Work against constant $P_{\text{ext}}$ ($1\text{ L-atm} = 101.3\text{ J}$) |
| Isobaric Heat & Work | $q_P = \Delta H = nC_{P,m}\Delta T$, $w = -nR\Delta T$ | Constant $P$ ($\text{J}$) |
| Isochoric Heat & Work | $w = 0$, $q_V = \Delta U = nC_{V,m}\Delta T$ | Constant $V$ ($\text{J}$) |
| Adiabatic Relations | $q = 0$, $\Delta U = w = nC_{V,m}\Delta T$, $PV^{\gamma} = \text{const}$ | Insulated walls; $\gamma = C_P / C_V$ |
| Cyclic Process Identity | $\Delta U = \Delta H = \Delta S = \Delta G = 0$, $Q_{\text{net}} = -W_{\text{net}}$ | Net state function change is zero |

---

## Common Mistakes and JEE Traps

- **Trap 1: Confusing "adiabatic" with "isothermal."**
  - **Wrong:** Thinking that because $q = 0$ in an adiabatic process, temperature stays constant ($\Delta T = 0$).
  - **Right:** In an adiabatic process, **no heat** crosses the boundary ($q = 0$), so work directly changes internal energy ($\Delta U = w$), forcing the temperature to change ($\Delta T \neq 0$). In an isothermal process, $\Delta T = 0$, which requires heat exchange ($q \neq 0$) through a conducting boundary.

- **Trap 2: Applying $PV = nRT$ at intermediate points of an irreversible process.**
  - **Wrong:** Using $P_{\text{ext}} = \frac{nRT}{V}$ to integrate work during a sudden, irreversible expansion.
  - **Right:** During an irreversible process, the system is not in mechanical equilibrium, so $PV = nRT$ holds **only at the initial and final states**. Use $w_{\text{irr}} = -P_{\text{ext}}(V_2 - V_1)$ instead.

- **Trap 3: Assuming $q_{\text{net}} = 0$ and $w_{\text{net}} = 0$ in a cyclic process.**
  - **Wrong:** Claiming all thermodynamic quantities are zero over a complete cycle.
  - **Right:** Only **state functions** ($\Delta T, \Delta P, \Delta V, \Delta U, \Delta H, \Delta S, \Delta G$) have zero net change. **Path functions** ($q_{\text{net}}$ and $w_{\text{net}}$) can be non-zero, with $q_{\text{net}} = -w_{\text{net}}$.

- **Trap 4: Mixing up physics and chemistry sign conventions for work.**
  - **Wrong:** Substituting $W = +P(V_2 - V_1)$ directly into $\Delta U = q + w$ for an expansion.
  - **Right:** In chemistry, work done *by* the gas during expansion is negative ($w = -P_{\text{ext}}\Delta V < 0$). Always check whether a problem defines $W$ as work done *by* the system ($\Delta U = Q - W$) or *on* the system ($\Delta U = q + w$).

---

## Quick Check (Try It Yourself)

1. A chemical reaction is carried out in an open beaker at $1\text{ atm}$, and another reaction is carried out by heating a gas inside a sealed, rigid steel cylinder. Identify the type of thermodynamic process in each case and state which state variable remains constant.

<details>
<summary>Show Answer & Explanation</summary>

- **Open beaker:** **Isobaric process**, because the system is open to the atmosphere and remains at constant pressure ($P = 1\text{ atm}$, $\Delta P = 0$).
- **Sealed rigid steel cylinder:** **Isochoric (isometric) process**, because the rigid walls prevent any change in volume ($V = \text{constant}$, $\Delta V = 0$), so $w = 0$.

</details>

2. An ideal gas expands freely into a vacuum ($P_{\text{ext}} = 0$). What are $w$, $\Delta T$, and $q$ for this process, and is it reversible or irreversible?

<details>
<summary>Show Answer & Explanation</summary>

- Because $P_{\text{ext}} = 0$, the gas faces no opposing force, so **$w = 0$**.
- For an ideal gas, internal energy depends only on temperature, and since no work is done and no heat is exchanged ($q = 0$), $\Delta U = 0$, which means **$\Delta T = 0$**.
- Free expansion is an **irreversible** process (it is both irreversible isothermal and irreversible adiabatic), because the gas will not spontaneously compress back into its original volume.

</details>

3. What three equilibrium conditions must a system satisfy simultaneously to be in **thermodynamic equilibrium**, and what happens to the entropy of the universe at that point?

<details>
<summary>Show Answer & Explanation</summary>

A system must simultaneously satisfy:
1. **Thermal equilibrium:** Uniform temperature throughout (no heat transfer).
2. **Mechanical equilibrium:** Uniform pressure/force throughout (no work performed by one part on another).
3. **Material equilibrium:** Constant composition with time (no mass transfer).

At thermodynamic equilibrium, the entropy of the universe ($S_{\text{universe}}$) reaches its **maximum** and cannot increase further.

</details>

