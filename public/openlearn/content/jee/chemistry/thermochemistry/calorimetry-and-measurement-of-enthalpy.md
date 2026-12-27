## Introduction

Every chemical reaction either releases energy to its surroundings or absorbs energy from them. Whether a fuel burns in an engine, a salt dissolves in water, or food is metabolized in the body, knowing the exact amount of heat exchanged is essential in chemistry and engineering. **Calorimetry** is the experimental technique used to measure these energy changes during physical or chemical processes.

Think of a calorimeter like an insulated thermos flask holding a known amount of water and a thermometer. If you drop a hot piece of metal into the water, the metal cools down and the water warms up. Because the flask is insulated, the heat lost by the metal equals the heat gained by the water and the flask. By simply reading the temperature change on the thermometer and knowing how much heat it takes to raise the temperature of the water and container by $1\text{ K}$, you can calculate the exact amount of heat transferred.

Before diving into calorimetry, you should be familiar with:
- **System and surroundings:** The reacting substances form the system, while the calorimeter and surrounding medium form the surroundings.
- **First Law of Thermodynamics:** Energy is conserved; heat ($q$) and work ($w$) are the two ways energy crosses the boundary of a system.
- **State functions:** Internal energy ($U$) and enthalpy ($H$) depend only on the initial and final states of the system, not on the path taken.

---

## Principles of Experimental Calorimetry

In calorimetry, a chemical or physical process is carried out inside a vessel called a **calorimeter**, which is immersed in a known volume of a liquid (typically water). The key idea is thermal balance: the heat evolved or absorbed by the reaction is transferred to or from the calorimeter and the surrounding liquid, causing a measurable temperature change $\Delta T$.

If we know:
1. The heat capacity of the liquid in which the calorimeter is immersed, and
2. The heat capacity of the calorimeter itself,

we can determine the heat evolved or absorbed in the process directly from the observed temperature change $\Delta T$.

Depending on how the container is set up, calorimetry measurements are carried out under two distinct experimental conditions:
- **At constant volume ($q_V$):** The reaction takes place in a rigid, sealed container so the volume cannot change ($\Delta V = 0$).
- **At constant pressure ($q_P$):** The reaction takes place in a vessel open to the atmosphere so the pressure remains constant (usually atmospheric pressure).

```mermaid
flowchart TD
    A["Calorimetry Experiment"] --> B{"Which condition is held constant?"}
    B -->|"Constant Volume (V = constant)"| C["Bomb Calorimeter"]
    B -->|"Constant Pressure (P = constant)"| D["Polystyrene Cup Calorimeter"]
    C --> E["No PV work done (Delta V = 0)"]
    E --> F["Measures q_V = Delta U"]
    D --> G["Open to atmospheric pressure"]
    G --> H["Measures q_P = Delta_r H"]
```

---

## Measuring Internal Energy Change ($\Delta U$): Constant-Volume Calorimetry

### Why Constant Volume Measures $\Delta U$

We can never measure the absolute value of the internal energy ($U$) of a system, only its change ($\Delta U = U_{\text{final}} - U_{\text{initial}}$). When a reaction is carried out in a rigid, sealed vessel, the volume does not change ($\Delta V = 0$). Since pressure-volume work is zero when $\Delta V = 0$ (even for reactions involving gases), all heat exchanged at constant volume goes directly into changing the internal energy of the system:

$$
q_V = \Delta U
$$

### Bomb Calorimeter

To measure heat absorbed or evolved at constant volume ($q_V$) for chemical reactions especially combustion reactions chemists use a **bomb calorimeter**.

![Diagram of a bomb calorimeter apparatus showing the sealed steel bomb immersed in a water bath with thermometer, stirrer, and ignition leads](assets/bomb-calorimeter.webp)
*Figure: Schematic of a bomb calorimeter used to measure internal energy changes ($\Delta U$) at constant volume.*

The apparatus consists of the following main parts:
- **Steel bomb:** A strong, sealed steel vessel where the reaction takes place. Because it is sealed, its volume remains strictly constant ($\Delta V = 0$).
- **Sample and firing leads:** A known mass of the combustible substance (the sample) is placed inside the bomb and ignited electrically using firing leads.
- **Oxygen inlet and oxygen under pressure:** Pure dioxygen ($\text{O}_2$) is supplied into the steel bomb under pressure through the oxygen inlet so the sample burns completely.
- **Water bath:** The steel bomb is immersed in a known quantity of water inside an insulated outer vessel to ensure that no heat is lost to the surroundings.
- **Stirrer and thermometer:** A stirrer keeps the water temperature uniform throughout the bath, and a sensitive thermometer monitors the temperature rise or fall.

When the sample burns inside the sealed bomb, the heat evolved is transferred to the bomb and the surrounding water bath. Because the heat lost by the reaction mixture equals the heat gained by the calorimeter, the heat from the reaction is:

$$
q = -C_V \Delta T
$$

where $C_V$ is the heat capacity of the bomb calorimeter and $\Delta T = T_{\text{final}} - T_{\text{initial}}$ is the observed temperature change.

---

## Measuring Enthalpy Change ($\Delta H$): Constant-Pressure Calorimetry

### Why Constant Pressure Measures $\Delta H$

Most laboratory chemical reactions are carried out in open vessels at constant atmospheric pressure rather than in sealed bombs. Under constant pressure, a system can expand or contract, doing pressure-volume work ($P\Delta V$). To account for this, **enthalpy ($H$)** is defined as:

$$
H = U + PV
$$

For a change at constant pressure, the enthalpy change is:

$$
\Delta H = \Delta U + P\Delta V
$$

Combining this with the First Law of Thermodynamics shows that the heat transferred at constant pressure ($q_P$) equals the enthalpy change of the system:

$$
\Delta H = q_P
$$

Therefore, heat absorbed or evolved at constant pressure ($q_P$) is also called the **heat of reaction** or **enthalpy of reaction**, written as $\Delta_r H$.

### Foamed Polystyrene Cup Calorimeter

To measure $q_P$ at atmospheric pressure, a simple **foamed polystyrene cup calorimeter** is used. The cup acts as an effective thermal insulator to minimize heat exchange with the outside environment, while remaining open to atmospheric pressure so that pressure stays constant.

Inside the cup:
- The **reaction mixture** is placed directly in the insulated cup.
- A **thermometer** dips into the reaction mixture to measure the temperature change during the reaction.

The sign of $q_P$ and $\Delta_r H$ immediately tells us the thermal nature of the reaction:
- **Exothermic reaction:** Heat is evolved and the system loses heat to the surroundings, so $q_P$ is negative ($q_P < 0$) and $\Delta_r H$ is negative ($\Delta_r H < 0$).
- **Endothermic reaction:** Heat is absorbed by the system from the surroundings, so $q_P$ is positive ($q_P > 0$) and $\Delta_r H$ is positive ($\Delta_r H > 0$).

---

## Relating $\Delta H$ and $\Delta U$

The difference between $\Delta H$ and $\Delta U$ is insignificant for reactions involving only solids and liquids, because their volume changes are negligible. However, when gases are involved, the volume change can be substantial.

Starting from $\Delta H = \Delta U + \Delta(PV)$, for a chemical reaction carried out at constant temperature $T$ involving gaseous components (assuming ideal gas behavior):

$$
\Delta H = \Delta U + \Delta n_g RT
$$

where $\Delta n_g = (\text{moles of gaseous products}) - (\text{moles of gaseous reactants})$ and $R$ is the universal gas constant. Since $q_P = \Delta H$ and $q_V = \Delta U$, this also gives:

$$
q_P = q_V + \Delta n_g RT
$$

This leads to three useful cases:
- If $\Delta n_g = 0$, then $\Delta H = \Delta U$.
- If $\Delta n_g > 0$, then $\Delta H > \Delta U$.
- If $\Delta n_g < 0$, then $\Delta H < \Delta U$.

---

## Worked Examples

### Example 1: Combustion of Graphite in a Bomb Calorimeter

$1\text{ g}$ of graphite is burnt in a bomb calorimeter in excess of oxygen at $298\text{ K}$ and $1\text{ atm}$ pressure according to the equation:

$$
\text{C (graphite)} + \text{O}_2(g) \rightarrow \text{CO}_2(g)
$$

During the reaction, the temperature rises from $298\text{ K}$ to $299\text{ K}$. If the heat capacity of the bomb calorimeter is $20.7\text{ kJ/K}$, what is the enthalpy change for the reaction at $298\text{ K}$ and $1\text{ atm}$?

**Idea / Strategy:** A bomb calorimeter operates at constant volume, so the heat released by burning $1\text{ g}$ of graphite equals $\Delta U$ for $1\text{ g}$. Scale $\Delta U$ to $1\text{ mol}$ of graphite ($12.0\text{ g/mol}$), then use $\Delta H = \Delta U + \Delta n_g RT$ to find the molar enthalpy change.

**Step 1: Find the temperature change $\Delta T$.**

$$
\Delta T = T_{\text{final}} - T_{\text{initial}} = 299\text{ K} - 298\text{ K} = 1\text{ K}
$$

**Step 2: Calculate the heat absorbed by the calorimeter and the heat evolved by the reaction.**

Let $q$ be the quantity of heat from the reaction mixture and $C_V$ be the heat capacity of the calorimeter. The heat absorbed by the calorimeter is $C_V \Delta T$. Because the heat lost by the system (reaction mixture) equals the heat gained by the calorimeter, $q$ has the same magnitude and opposite sign:

$$
q = -C_V \times \Delta T = -20.7\text{ kJ/K} \times (299 - 298)\text{ K} = -20.7\text{ kJ}
$$

The negative sign indicates the exothermic nature of the reaction. Since the bomb calorimeter is at constant volume, this gives $\Delta U$ for the combustion of $1\text{ g}$ of graphite:

$$
\Delta U_{\text{(1 g)}} = -20.7\text{ kJ}
$$

**Step 3: Scale to $1\text{ mol}$ of graphite.**

The molar mass of carbon (graphite) is $12.0\text{ g mol}^{-1}$. Therefore, for $1\text{ mol}$ of graphite:

$$
\Delta U = \frac{12.0\text{ g mol}^{-1} \times (-20.7\text{ kJ})}{1\text{ g}} = -248.4\text{ kJ mol}^{-1} \approx -2.48 \times 10^2\text{ kJ mol}^{-1}
$$

**Step 4: Find $\Delta H$ from $\Delta U$.**

From the balanced equation $\text{C (graphite)} + \text{O}_2(g) \rightarrow \text{CO}_2(g)$, there is $1\text{ mol}$ of gaseous product ($\text{CO}_2$) and $1\text{ mol}$ of gaseous reactant ($\text{O}_2$). Thus:

$$
\Delta n_g = 1 - 1 = 0
$$

Using $\Delta H = \Delta U + \Delta n_g RT$:

$$
\Delta H = \Delta U = -2.48 \times 10^2\text{ kJ mol}^{-1}
$$

---

### Example 2: Comparing $\Delta H$ and $\Delta U$ for Gas-Phase Reactions

Determine whether $\Delta H$ is equal to, greater than, or less than $\Delta U$ for each of the following reactions at constant temperature:
1. $\text{H}_2(g) + \text{I}_2(g) \rightarrow 2\text{HI}(g)$
2. $\text{PCl}_5(g) \rightarrow \text{PCl}_3(g) + \text{Cl}_2(g)$
3. $\text{N}_2(g) + 3\text{H}_2(g) \rightarrow 2\text{NH}_3(g)$

**Idea / Strategy:** Calculate $\Delta n_g = n_{\text{gaseous products}} - n_{\text{gaseous reactants}}$ for each balanced equation and apply $\Delta H = \Delta U + \Delta n_g RT$.

**Step 1: Reaction 1 ($\text{H}_2(g) + \text{I}_2(g) \rightarrow 2\text{HI}(g)$).**

$$
\Delta n_g = 2 - (1 + 1) = 0
$$

Since $\Delta n_g = 0$, we have $\Delta H = \Delta U$.

**Step 2: Reaction 2 ($\text{PCl}_5(g) \rightarrow \text{PCl}_3(g) + \text{Cl}_2(g)$).**

$$
\Delta n_g = (1 + 1) - 1 = +1 > 0
$$

Since $\Delta n_g > 0$, we have $\Delta H > \Delta U$.

**Step 3: Reaction 3 ($\text{N}_2(g) + 3\text{H}_2(g) \rightarrow 2\text{NH}_3(g)$).**

$$
\Delta n_g = 2 - (1 + 3) = -2 < 0
$$

Since $\Delta n_g < 0$, we have $\Delta H < \Delta U$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Heat at constant volume | $q_V = \Delta U$ | Heat exchanged in a sealed, rigid vessel ($\text{J}$ or $\text{kJ}$) |
| Heat at constant pressure | $q_P = \Delta H = \Delta_r H$ | Heat exchanged at constant atmospheric pressure ($\text{J}$ or $\text{kJ}$) |
| Reaction heat in a bomb calorimeter | $q = -C_V \Delta T$ | $C_V$ in $\text{kJ K}^{-1}$, $\Delta T = T_f - T_i$ in $\text{K}$ |
| Enthalpy definition | $H = U + PV$ | State function; extensive property ($\text{J}$ or $\text{kJ}$) |
| Enthalpy vs. internal energy (constant $P$) | $\Delta H = \Delta U + P\Delta V$ | Valid for constant-pressure processes ($\text{J}$ or $\text{kJ}$) |
| Enthalpy vs. internal energy (gaseous reactions) | $\Delta H = \Delta U + \Delta n_g RT$ | $\Delta n_g = n_P(g) - n_R(g)$ at constant $T$ |

---

## Common Mistakes and JEE Traps

1. **Confusing the sign of $q_{\text{cal}}$ and $q_{\text{reaction}}$:**
   - **Wrong:** Writing $q_{\text{reaction}} = +C_V \Delta T$ when the water temperature rises ($\Delta T > 0$).
   - **Right:** A temperature rise in the calorimeter means the calorimeter *gained* heat, so the reaction *lost* heat (exothermic). Always use $q_{\text{reaction}} = -C_V \Delta T$.

2. **Thinking a bomb calorimeter measures $\Delta H$ directly:**
   - **Wrong:** Assuming $q$ from a bomb calorimeter equals $\Delta H$ for every reaction.
   - **Right:** A bomb calorimeter is sealed ($\Delta V = 0$), so it measures $q_V = \Delta U$. It equals $\Delta H$ only when $\Delta n_g = 0$ (or when gases are absent and $\Delta(PV)$ is negligible). Otherwise, convert using $\Delta H = \Delta U + \Delta n_g RT$.

3. **Counting solids or liquids in $\Delta n_g$:**
   - **Wrong:** Including $\text{C (graphite)}$ when calculating $\Delta n_g$ for $\text{C (graphite)} + \text{O}_2(g) \rightarrow \text{CO}_2(g)$.
   - **Right:** Only *gaseous* reactants and products count in $\Delta n_g$. Here, $\Delta n_g = 1 - 1 = 0$, not $1 - 2 = -1$.

4. **Forgetting to scale from sample mass to $1\text{ mol}$:**
   - **Wrong:** Reporting $-20.7\text{ kJ}$ as the molar enthalpy of combustion when only $1\text{ g}$ of graphite was burned.
   - **Right:** Divide by the number of moles burned (or multiply by molar mass divided by sample mass) to report the molar value in $\text{kJ mol}^{-1}$.

---

## Quick Check (Try It Yourself)

1. Why is no work done during a reaction carried out inside a bomb calorimeter, even when gases are produced or consumed?

<details>
<summary>Show Answer & Explanation</summary>

Because the steel bomb is a sealed, rigid vessel, its volume cannot change ($\Delta V = 0$). Since pressure-volume work requires a volume change, no work is done even for reactions involving gases, and the measured heat equals $\Delta U$.

</details>

2. In a foamed polystyrene cup calorimeter open to the atmosphere, a reaction causes the temperature of the reaction mixture to drop. What are the signs of $q_P$ and $\Delta_r H$, and is the reaction exothermic or endothermic?

<details>
<summary>Show Answer & Explanation</summary>

The reaction is **endothermic**, because it absorbs heat from the surroundings (causing the temperature of the mixture to drop). For an endothermic reaction at constant pressure, both $q_P$ and $\Delta_r H$ are **positive** ($q_P > 0$, $\Delta_r H > 0$).

</details>

3. A combustion reaction in a bomb calorimeter with heat capacity $C_V = 15.0\text{ kJ K}^{-1}$ raises the temperature from $298.0\text{ K}$ to $300.0\text{ K}$. What is $\Delta U$ for the amount of sample burned?

<details>
<summary>Show Answer & Explanation</summary>

First find the temperature rise:

$$
\Delta T = 300.0\text{ K} - 298.0\text{ K} = 2.0\text{ K}
$$

Since the reaction occurs at constant volume:

$$
\Delta U = q_V = -C_V \Delta T = -15.0\text{ kJ K}^{-1} \times 2.0\text{ K} = -30.0\text{ kJ}
$$

</details>

