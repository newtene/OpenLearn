# Thermodynamic Systems, State Functions, and Properties

## Introduction

Whenever a chemist studies a chemical reaction whether it is fuel burning in an engine, ice melting in a glass, or a reaction running inside a laboratory flask the very first step is deciding **what** we are studying and **what** we are keeping track of. Thermodynamics gives us a macroscopic framework to do this: it focuses on bulk properties like temperature, pressure, and volume rather than the individual motions of atoms or molecules, and it tells us whether a process can occur under given conditions (though not how fast it occurs).

Think of studying a hot cup of coffee on a desk. The coffee itself is your focus of study, the air and desk around it form the rest of the world it interacts with, and the cup walls plus the open surface of the liquid separate the two. If you pour half the coffee into another cup, some properties like its mass and volume are cut in half, while others like its temperature and density stay exactly the same. And if the coffee cools from $80^\circ\text{C}$ to $25^\circ\text{C}$, its temperature change depends only on the starting and ending temperatures, not on whether it cooled slowly on the desk or quickly in front of a fan.

**Prerequisites:** Basic familiarity with temperature, pressure, volume, mass, and mole concepts, plus elementary integral notation ($\int$) for the mathematical condition of a state function.

---

## Thermodynamic Systems, Surroundings, and Boundary

Before measuring any thermodynamic quantity, we must draw a clear line between the object of study and everything else.

### System, Surroundings, and Boundary

- **System:** The macroscopic part of the universe under study is called a **system**.
- **Surroundings:** The rest of the universe outside the system is called the **surroundings**. Because the entire universe is not affected by changes inside a small system, for all practical purposes the surroundings are the portion of the remaining universe that can interact with the system usually the region of space in its immediate neighbourhood.
- **Boundary:** The actual (real) or imaginary surface that separates the system from the surroundings is called the **boundary**.

![Diagram showing a thermodynamic system separated from its surroundings by a system boundary with energy and matter transfer arrows](assets/thermodynamic-system.webp)
*Figure: A thermodynamic system separated from the surroundings by a boundary, across which energy and matter may be transferred.*

All exchanges of matter and energy between the system and the surroundings take place across the boundary, and heat ($q$) and work ($w$) appear at the system boundary. Boundaries can be classified in four pairs:

1. **Real or imaginary:** A rigid glass flask wall is a real boundary, whereas an open top surface of a beaker or a geometric plane in a flowing fluid is an imaginary boundary.
2. **Rigid (fixed) or movable (flexible):** A steel cylinder has a rigid boundary; a gas cylinder fitted with a piston has a movable boundary.
3. **Permeable or impermeable:** A permeable boundary allows mass transfer, while an impermeable boundary blocks mass transfer.
4. **Diathermal or adiabatic:** A diathermal boundary allows heat transfer, whereas an adiabatic boundary prevents heat transfer.

### Types of Thermodynamic Systems

Depending on what can cross the boundary, thermodynamic systems fall into three categories:

![Comparison of isolated, closed, and open thermodynamic systems showing which can exchange energy and matter](assets/open-closed-isolated-systems.webp)
*Figure: Comparison of open (exchanges matter and energy), closed (exchanges energy only), and isolated (exchanges neither) thermodynamic systems.*

```mermaid
flowchart TD
    A["Thermodynamic System"] --> B["Open System<br/>Exchanges Matter + Energy"]
    A --> C["Closed System<br/>Exchanges Energy Only"]
    A --> D["Isolated System<br/>Exchanges Neither"]
```

| System Type | Matter Exchange | Energy Exchange | Everyday & Lab Examples |
| :--- | :--- | :--- | :--- |
| **Open System** | Yes | Yes | Coffee in an open glass; an unclosed steel or thermos flask; a reaction in an open container; all living systems (humans, plants, animals) |
| **Closed System** | No | Yes | Coffee in a closed stainless-steel flask; a glowing electric bulb or tube light; a reaction in a closed container |
| **Isolated System** | No | No | Coffee in a sealed thermos flask (note: a perfectly isolated system is only a theoretical ideal) |

---

## State of a System and Thermodynamic Properties

A system is said to be in a particular **state** when all of its macroscopic, measurable properties such as temperature ($T$), pressure ($P$), and volume ($V$) have definite values. If any of these measurable properties changes, the state of the system is said to have changed.

These measurable quantities that define the state of a system are called **properties of the system**, and they are divided into two fundamental groups based on whether they depend on the size (or mass) of the system.

### Extensive Properties (Size-Dependent and Additive)

An **extensive property** is one whose value **depends on the size (or mass)** of the system. Extensive properties are **additive**: if you combine two identical systems, the total value of an extensive property doubles.

Examples of extensive properties include:
- Volume ($V$)
- Number of moles ($n$)
- Mass ($M$)
- Internal energy ($E$ or $U$)
- Enthalpy ($H$)
- Entropy ($S$)
- Gibbs free energy ($G$)
- Heat capacity ($C$)

### Intensive Properties (Size-Independent and Non-Additive)

An **intensive property** is one whose value is **independent of the size (or mass)** of the system. Intensive properties are **non-additive**: if you pour two beakers of water at $25^\circ\text{C}$ together, the temperature remains $25^\circ\text{C}$, not $50^\circ\text{C}$.

Examples of intensive properties include:
- Temperature ($T$) and Pressure ($P$)
- Boiling point, melting point, and freezing point
- Density ($d$) and specific gravity
- Molar volume ($V_m$), specific volume, and free energy per mole
- Specific heat
- Refractive index, surface tension, and viscosity
- Concentration, molarity, and molality
- $\text{pH}$, dipole moment, vapour pressure, gas constant ($R$), and EMF of a dry cell

### The Ratio Rule: Converting Extensive to Intensive

Why are quantities like density or molar volume intensive even though mass and volume are extensive? Whenever you take the **ratio of two extensive properties**, the size dependence cancels out and you obtain an **intensive property**.

For example, both mass ($M$) and volume ($V$) double when you double the amount of a substance, so their ratio **density** ($d$) remains constant:

$$
d = \frac{M}{V}
$$

Similarly, dividing volume ($V$) by the number of moles ($n$) gives **molar volume** ($V_m = V/n$), dividing heat capacity ($C$) by mass gives **specific heat**, and dividing free energy ($G$) by moles gives **free energy per mole** all of which are intensive properties.

### Comparison of Extensive and Intensive Properties

Before looking at worked examples, here is a side-by-side summary of both property types:

| Feature | Extensive Properties | Intensive Properties |
| :--- | :--- | :--- |
| **Dependence on mass/size** | Depends on the amount of matter | Independent of the amount of matter |
| **Additivity** | Additive | Non-additive |
| **Examples** | Volume, number of moles, mass, free energy ($G$), entropy ($S$), enthalpy ($H$), internal energy ($E$ or $U$), heat capacity | Molar volume, density, refractive index, surface tension, viscosity, free energy per mole, specific heat, specific volume, pressure, temperature, boiling point, freezing point, melting point, concentration, dipole moment, $\text{pH}$, gas constant, vapour pressure, specific gravity, EMF of dry cell, molarity, molality |

---

## State Functions vs. Path Functions

Suppose you climb a mountain from base camp $A$ to summit $B$. Your change in altitude depends **only** on the elevations of $A$ and $B$, regardless of whether you took a steep direct trail or a long winding switchback. By contrast, the distance you walked and the energy you spent depend heavily on the **path** you chose. Thermodynamics makes this exact same distinction.

### State Functions (State Variables)

**State functions** (or **state variables**) are properties such as $P$, $V$, $T$, $E$, $H$, $S$, and $G$ whose values depend **only on the present state** of a system and **not on how that state was reached**.

Key characteristics of state functions:
- They are denoted by **capital letters** (e.g., $P, V, T, E, H, S, G$).
- Many state functions (such as $E$, $H$, $S$, and $G$) are **not absolute in nature**, so we work with changes in state functions: $\Delta E$, $\Delta H$, $\Delta S$, $\Delta G$.

### Mathematical Conditions for a State Function

For any property $\varphi$ to be a state function, it must satisfy two mathematical conditions:

### Condition 1: Path-Independent Integral Between Two States

When a system moves from initial state $A$ to final state $B$, the integral of $d\varphi$ depends solely on the endpoint values $\varphi_A$ and $\varphi_B$:

$$
\int_{A}^{B} d\varphi = \varphi_B - \varphi_A
$$

### Condition 2: Zero Cyclic Integral

If the system undergoes a **cyclic process** (returning to its exact initial state), the net change in any state function is zero:

$$
\oint d\varphi = 0
$$

Consequently, for any cyclic process, $\Delta T = \Delta P = \Delta V = \Delta E = \Delta H = \Delta S = \Delta G = 0$.

### Path Functions

A **path function** is a quantity that depends on the **path** that is, how the process is carried out between the initial and final states.

- Path functions are denoted by **small letters**: **work ($w$)** and **heat ($q$)**.
- In a cyclic process, while all state-function changes are zero, $q_{\text{net}}$ and $w_{\text{net}}$ may or may not be zero.

---

## Worked Examples

### Example 1: Classifying Properties as Extensive or Intensive

Classify the following properties into **extensive** and **intensive** properties:
Temperature, boiling point, melting point, pressure, density, viscosity, surface tension, refractive index, molar volume, free energy/mole, specific heat, specific volume, mass, volume, number of moles, heat capacity, internal energy, enthalpy, entropy, $\Delta G$, concentration, dipole moment, $\text{pH}$, gas constant, vapour pressure, specific gravity, EMF of a dry cell, molarity, molality.

**Idea / Strategy:** Ask whether doubling the size (or mass) of the system doubles the property's value. If it doubles (additive), it is **extensive**; if it stays the same (non-additive, or a ratio of two extensive properties), it is **intensive**.

1. **Check quantities that scale directly with amount of matter (Extensive):**
   - Mass, volume, and number of moles directly measure how much matter is present.
   - Internal energy ($E/U$), enthalpy ($H$), entropy ($S$), Gibbs free energy ($G$, and therefore its change $\Delta G$ for a given amount of system), and heat capacity ($C$) all double when the system size doubles.
2. **Check ratios of extensive properties (Intensive):**
   - Density ($M/V$), molar volume ($V/n$), specific volume ($V/M$), specific heat ($C/M$), free energy/mole ($G/n$), concentration, molarity, and molality are all ratios of extensive quantities, so size dependence cancels out.
3. **Check intrinsic physical/chemical conditions and constants (Intensive):**
   - Temperature, boiling point, melting point, pressure, viscosity, surface tension, refractive index, dipole moment, $\text{pH}$, gas constant ($R$), vapour pressure, specific gravity, and EMF of a dry cell do not depend on the size of the sample.

**Final Classification:**
- **Extensive properties:** Mass, volume, number of moles, heat capacity, internal energy, enthalpy, entropy, $\Delta G$.
- **Intensive properties:** Temperature, boiling point, melting point, pressure, density, viscosity, surface tension, refractive index, molar volume, free energy/mole, specific heat, specific volume, concentration, dipole moment, $\text{pH}$, gas constant, vapour pressure, specific gravity, EMF of a dry cell, molarity, molality.

### Example 2: Classifying Quantities as State Functions or Path Functions

Classify the following quantities into **state functions** and **path functions**:
Pressure, Volume, Enthalpy, Work, Heat, Gibbs energy, Temperature, Internal energy, Entropy.

**Idea / Strategy:** A quantity is a **state function** if its value (or change) depends only on the initial and final states of the system and is denoted by a capital letter. It is a **path function** if it depends on how the process is carried out and is denoted by a lowercase letter.

1. **Identify quantities fixed by the current state:**
   - Pressure ($P$), Volume ($V$), and Temperature ($T$) directly define the thermodynamic state of a system.
   - Enthalpy ($H$), Gibbs energy ($G$), Internal energy ($E$ or $U$), and Entropy ($S$) depend solely on the state variables and satisfy $\oint d\varphi = 0$ over any cycle.
2. **Identify quantities that depend on the process path:**
   - Work ($w$) and Heat ($q$) appear at the boundary during a process and vary depending on whether the process is reversible, irreversible, isothermal, or carried out in steps.

**Final Classification:**
- **State functions:** Pressure, volume, enthalpy, Gibbs energy, temperature, internal energy, entropy.
- **Path functions:** Work, heat.

---

## Quick Formula Summary

| Quantity / Rule | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Density (Ratio Rule)** | $d = \frac{M}{V}$ | Ratio of extensive mass ($M$) and volume ($V$) gives intensive density ($\text{kg m}^{-3}$ or $\text{g mL}^{-1}$) |
| **State Function Integral** | $\int_{A}^{B} d\varphi = \varphi_B - \varphi_A$ | Change in state function $\varphi$ depends only on initial state $A$ and final state $B$ |
| **Cyclic Integral (State Function)** | $\oint d\varphi = 0$ | Net change in any state function ($T, P, V, E, H, S, G$) over a closed cycle is zero |

---

## Common Mistakes and JEE Traps

1. **Mistaking a ratio of extensive properties for an extensive property:**
   - **Wrong:** "Volume and moles are both extensive, so molar volume is extensive."
   - **Right:** The ratio of two extensive properties is always **intensive**. Molar volume ($V_m = V/n$), density ($d = M/V$), and specific heat are all intensive.
2. **Confusing heat capacity with specific heat:**
   - **Wrong:** Treating heat capacity and specific heat as the same type of property.
   - **Right:** **Heat capacity** depends on the total mass of the sample and is **extensive**, whereas **specific heat** (heat capacity per unit mass) is **intensive**.
3. **Thinking $q$ and $w$ are zero in a cyclic process:**
   - **Wrong:** Assuming $\Delta E = 0$ in a cycle means $q_{\text{net}} = 0$ and $w_{\text{net}} = 0$.
   - **Right:** Only **state functions** have zero net change in a cyclic process ($\oint d\varphi = 0$). Because heat ($q$) and work ($w$) are **path functions**, $q_{\text{net}}$ and $w_{\text{net}}$ may or may not be zero.
4. **Assuming "real" means "rigid" or "impermeable" for boundaries:**
   - **Wrong:** Thinking every physical container wall is both rigid and adiabatic.
   - **Right:** A real boundary can still be movable (like a piston), permeable, or diathermal (allowing heat flow).

---

## Quick Check (Try It Yourself)

1. A sealed, rigid, insulated thermos flask contains hot coffee. Classify this system as open, closed, or isolated, and state whether matter or energy can cross its boundary.

<details>
<summary>Show Answer & Explanation</summary>

This is an **isolated system** (ideally). Neither matter nor energy can be exchanged with the surroundings across its sealed, insulated boundary. (In practice, a perfectly isolated system is only a theoretical ideal.)

</details>

2. Two identical beakers each contain $100\text{ mL}$ of water at $30^\circ\text{C}$ with a density of $1.0\text{ g mL}^{-1}$. If you pour both into a single larger beaker without heat loss, what are the new volume, temperature, and density? Which of these are extensive and which are intensive?

<details>
<summary>Show Answer & Explanation</summary>

- **Volume:** $100\text{ mL} + 100\text{ mL} = 200\text{ mL}$ (**extensive**, because it is additive and depends on system size).
- **Temperature:** $30^\circ\text{C}$ (**intensive**, non-additive).
- **Density:** $1.0\text{ g mL}^{-1}$ (**intensive**, because it is the ratio $d = M/V$ of two extensive properties).

</details>

3. A gas is taken from state $A$ to state $B$ along Path 1 and brought back from $B$ to $A$ along Path 2. Which of the following must be zero for the complete cycle: $\Delta H$, $\Delta S$, $q_{\text{net}}$, $w_{\text{net}}$?

<details>
<summary>Show Answer & Explanation</summary>

Only **$\Delta H$** and **$\Delta S$** must be zero, because $H$ and $S$ are **state functions** and satisfy $\oint d\varphi = 0$ for any cyclic process. Heat ($q$) and work ($w$) are **path functions**, so $q_{\text{net}}$ and $w_{\text{net}}$ may or may not be zero.

</details>

