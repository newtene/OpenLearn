# Entropy Changes and the Third Law of Thermodynamics

## Introduction

Have you ever noticed that a hot cup of coffee left on a table always cools down to room temperature, yet a lukewarm cup of coffee never spontaneously heats itself back up by drawing thermal energy from the cooler air? The First Law of Thermodynamics tells us that energy is conserved in both directions, so it cannot explain why nature prefers one direction over the other. To predict the direction of spontaneous change, we need **entropy** ($S$), a state function that measures the **disorder** or **randomness** of a system.

Think of a neat stack of playing cards on a desk. If you toss the stack into the air, the cards scatter randomly across the floor. There are countless ways for the cards to be scattered, but only one way for them to be neatly stacked. Nature naturally moves from ordered, low-probability states toward disordered, high-probability states. In thermodynamics, entropy quantifies this spread of energy and matter.

Before diving into this lesson, you should be comfortable with:
- **State functions vs. path functions** (such as internal energy $U$ and enthalpy $H$ versus heat $q$ and work $w$)
- **The First Law of Thermodynamics** ($dq = dU + P\,dV$ for $P\text{--}V$ work)
- **Ideal gas processes** (isothermal, isochoric, isobaric, and adiabatic changes) and molar heat capacities ($C_{V,m}$ and $C_{P,m}$)

---

## Defining Entropy and the Second Law

### Intuition: Why Temperature Matters When Adding Heat

Suppose you add the same small amount of heat to two identical blocks of metal: one is ice-cold at $T_1 = 100\text{ K}$ and the other is red-hot at $T_2 = 1000\text{ K}$ ($T_2 \gg T_1$). At the lower temperature, the particles are barely vibrating, so adding heat causes a large *percentage* increase in their kinetic energy and creates a dramatic jump in molecular randomness. At the higher temperature, the particles are already moving rapidly, so the same heat input produces a much smaller fractional increase in disorder.

Therefore, the change in entropy ($dS$) is directly proportional to the reversible heat absorbed by the system ($dq_{\text{rev}}$) and inversely proportional to the absolute temperature ($T$) at which that heat is transferred:

$$
dS_{\text{system}} = \frac{dq_{\text{rev}}}{T}
$$

Because entropy is a **state function**, $\Delta S_{\text{system}}$ depends only on the initial and final states of the system, not on the path taken between them.

### System, Surroundings, and the Universe

To track the total impact of any process, we divide the universe into three entropy changes:
1. **$\Delta S_{\text{system}}$**: The entropy change of the system (often written simply as $\Delta S$).
2. **$\Delta S_{\text{surrounding}}$**: The entropy change of the surroundings.
3. **$\Delta S_{\text{total}}$** (also written $\Delta S_{\text{universe}}$ or $\Delta S_{\text{isolated}}$): The sum of both:

$$
\Delta S_{\text{total}} = \Delta S_{\text{universe}} = \Delta S_{\text{system}} + \Delta S_{\text{surrounding}}
$$

According to the **Second Law of Thermodynamics**:
- For any **spontaneous (irreversible) process**, the entropy of the universe increases: $\Delta S_{\text{universe}} > 0$.
- For a **reversible process**, the entropy of the universe remains constant: $\Delta S_{\text{universe}} = 0$.

---

## Reversible vs. Irreversible Processes: Calculating $\Delta S_{\text{system}}$ and $\Delta S_{\text{surrounding}}$

### Intuition: Why We Need an Imaginary Path for the System

An irreversible process happens rapidly and uncontrollably, so the temperature and pressure inside the system are not uniform during the change. We cannot plug an unknown, shifting temperature into $\int \frac{dq}{T}$. However, because $S$ is a **state function**, we can connect the exact same initial and final states using an **imaginary (hypothetical) reversible path**, where the heat exchange $dq_{\text{rev}}$ and exact temperature $T$ are known at every infinitesimal step.

What about the surroundings? The surroundings act as a massive thermal reservoir. Any heat exchanged with the system is tiny compared to the size of the surroundings, so their internal equilibrium is undisturbed and their temperature stays well-defined. Consequently, the actual heat absorbed or lost by the system in an irreversible process ($q_{\text{irr}}$) acts as a *reversible* heat exchange for the surroundings: $(q_{\text{rev}})_{\text{surr}} = -q_{\text{irr}}$.

| Feature | $\Delta S_{\text{system}}$ | $\Delta S_{\text{surrounding}}$ |
| :--- | :--- | :--- |
| **Reversible process** | $\Delta S_{\text{system}} = \int_{T_1}^{T_2} \frac{dq_{\text{rev}}}{T}$ | $\Delta S_{\text{surr}} = \int_{T_1}^{T_2} \frac{dq_{\text{rev}}}{T} = -\Delta S_{\text{system}}$ |
| **Irreversible process** | $\Delta S_{\text{system}} = \int_{T_1}^{T_2} \frac{dq_{\text{rev}}}{T}$ (evaluated along an imaginary reversible path between the same initial and final states) | $\Delta S_{\text{surr}} = -\frac{q_{\text{irr}}}{T}$ (where $q_{\text{irr}}$ is the actual heat gained by the system) |
| **Path used for calculation** | Always evaluated along a reversible path (for both reversible and irreversible processes) | Evaluated along a reversible path for reversible processes; evaluated using actual irreversible heat $q_{\text{irr}}$ for irreversible processes |
| **Real vs. hypothetical** | Because no actual process is truly reversible, $\Delta S_{\text{system}}$ is always evaluated along a hypothetical reversible path | For a hypothetical reversible process, evaluated using hypothetical heat; for a real irreversible process, evaluated using actual heat exchanged |

---

## Entropy Change of an Ideal Gas

### General Equations Derivation

To find a universal formula for the entropy change of $n$ moles of an ideal gas moving from state $(T_1, V_1, P_1)$ to state $(T_2, V_2, P_2)$, we start from the definition of entropy along a reversible path:

$$
dS_{\text{system}} = \frac{dq_{\text{rev}}}{T}
$$

From the First Law of Thermodynamics for a reversible process involving only $P\text{--}V$ work on an ideal gas, $dq_{\text{rev}} = dU + P\,dV$. Substituting $dU = n C_{V,m}\,dT$ and $P = \frac{nRT}{V}$:

$$
dq_{\text{rev}} = n C_{V,m}\,dT + \frac{nRT}{V}\,dV
$$

Dividing both sides by $T$ and integrating from state $1$ to state $2$:

$$
\Delta S_{\text{system}} = \int_{T_1}^{T_2} \frac{n C_{V,m}\,dT}{T} + \int_{V_1}^{V_2} \frac{nR\,dV}{V}
$$

Assuming $C_{V,m}$ is constant over the temperature range, we obtain the general $(T, V)$ equation:

$$
\Delta S_{\text{system}} = n C_{V,m} \ln\left(\frac{T_2}{T_1}\right) + nR \ln\left(\frac{V_2}{V_1}\right)
$$

To express this in terms of temperature and pressure, substitute $\frac{V_2}{V_1} = \frac{T_2 P_1}{T_1 P_2}$ and use $C_{P,m} = C_{V,m} + R$:

$$
\Delta S_{\text{system}} = n C_{P,m} \ln\left(\frac{T_2}{T_1}\right) - nR \ln\left(\frac{P_2}{P_1}\right)
$$

Because entropy is a state function, both general equations apply to **all** ideal gas processes reversible or irreversible.

---

## Specific Ideal-Gas Processes

### Isothermal Process

In an isothermal process, temperature is constant ($T_1 = T_2 = T$), so $\ln(T_2/T_1) = 0$. Using the definition directly:

$$
\Delta S = \int_{1}^{2} \frac{dq_{\text{rev}}}{T} = \frac{1}{T} \int_{1}^{2} dq_{\text{rev}} = \frac{q_{\text{rev}}}{T}
$$

Since $q_{\text{rev}} = nRT \ln\left(\frac{V_2}{V_1}\right)$ for an ideal gas:

$$
\Delta S = nR \ln\left(\frac{V_2}{V_1}\right) = nR \ln\left(\frac{P_1}{P_2}\right)
$$

Notice an important consequence for **free expansion** (expansion into a vacuum where $P_{\text{ext}} = 0$ and $\Delta T = 0$). Even though the actual heat exchanged is $q_{\text{actual}} = 0$, the volume increases ($V_f > V_i$), so $\Delta S_{\text{system}} = nR \ln(V_f/V_i) > 0$. Meanwhile, $\Delta S_{\text{surr}} = 0$, giving $\Delta S_{\text{universe}} > 0$. This highlights why $\Delta S_{\text{system}}$ must be calculated using $q_{\text{rev}}$, never $q_{\text{actual}}$.

### Isochoric Process

At constant volume ($V_1 = V_2$), $\ln(V_2/V_1) = 0$ and $dq_V = n C_{V,m}\,dT$:

$$
\Delta S = \int_{T_1}^{T_2} \frac{dq_V}{T} = n C_{V,m} \int_{T_1}^{T_2} \frac{dT}{T} = n C_{V,m} \ln\left(\frac{T_2}{T_1}\right)
$$

### Isobaric Process

At constant pressure ($P_1 = P_2$), $\ln(P_2/P_1) = 0$ and $dq_P = n C_{P,m}\,dT$:

$$
\Delta S = \int_{T_1}^{T_2} \frac{dq_P}{T} = n C_{P,m} \int_{T_1}^{T_2} \frac{dT}{T} = n C_{P,m} \ln\left(\frac{T_2}{T_1}\right)
$$

### Reversible Adiabatic Process

In a reversible adiabatic process, no heat is exchanged ($q_{\text{rev}} = 0$), so $dS = \frac{dq_{\text{rev}}}{T} = 0$, and therefore:

![Diagram illustrating a reversible adiabatic state change](assets/adiabatic-reversible.webp)
*Figure: Illustration of a reversible adiabatic state change where no heat is exchanged and total entropy remains constant.*

$$
\Delta S = n C_{V,m} \ln\left(\frac{T_2}{T_1}\right) + nR \ln\left(\frac{V_2}{V_1}\right) = 0
$$

Even though $\Delta S = 0$, both individual terms are non-zero they simply have opposite signs and equal magnitudes:

1. **Reversible adiabatic expansion ($V_2 > V_1$, $T_2 < T_1$):** The temperature drops, making $n C_{V,m} \ln(T_2/T_1)$ negative, while the volume increases, making $nR \ln(V_2/V_1)$ positive. The decrease in entropy due to cooling is **exactly cancelled** by the increase in entropy due to expansion, yielding $\Delta S = 0$.
2. **Reversible adiabatic compression ($V_2 < V_1$, $T_2 > T_1$):** The temperature rises, making $n C_{V,m} \ln(T_2/T_1)$ positive, while the volume decreases, making $nR \ln(V_2/V_1)$ negative. The increase in entropy due to heating is **exactly compensated** by the decrease in entropy due to compression, yielding $\Delta S = 0$.

### Irreversible Adiabatic Process

Because the process is irreversible, the Second Law requires $\Delta S_{\text{total}} > 0$, meaning $\Delta S_{\text{system}} + \Delta S_{\text{surr}} > 0$. Since the process is adiabatic ($q_{\text{irr}} = 0$), $\Delta S_{\text{surr}} = 0$. Therefore:

![Diagram illustrating an irreversible adiabatic state change](assets/adiabatic-irreversible.webp)
*Figure: Illustration of an irreversible adiabatic state change where total entropy increases despite zero heat exchange with the surroundings.*

$$
\Delta S_{\text{system}} > 0
$$

Why does the system's entropy strictly increase in both compression and expansion?
- **Irreversible adiabatic compression:** Because compression happens against a large, sudden external pressure, a large amount of work is done on the gas, producing a large temperature rise while the volume decrease is comparatively modest. Thus, the positive entropy change from the rise in temperature exceeds the negative entropy change from the decrease in volume, making $\Delta S_{\text{system}} > 0$.
- **Irreversible adiabatic expansion:** Due to a sudden drop in external pressure, the system faces less opposing force and performs less work than in a reversible expansion. As a result, its temperature drops *less* (the final temperature $T_2$ is higher than in the reversible case). The smaller negative temperature term cannot cancel the positive volume-expansion term, leaving $\Delta S_{\text{system}} > 0$.

---

## Reversible Phase Transitions

### Intuition: Constant Temperature and Pressure

When a pure substance melts, boils, sublimes, or changes crystal form at its equilibrium transition temperature and constant pressure, the two phases are in equilibrium and the process is **isothermal, isobaric, and reversible**. Since heat absorbed at constant pressure equals the enthalpy change ($q_{\text{rev}} = \Delta H_{P,T}$) and temperature stays constant at $T_{\text{transition}}$:

$$
\Delta S_{\text{system}, P, T} = \frac{q_{\text{rev}}}{T_{\text{transition}}} = \frac{\Delta H_{P,T}}{T_{\text{transition}}}
$$

$$
\Delta S_{\text{surr}} = -\frac{\Delta H_{P,T}}{T_{\text{transition}}}
$$

$$
\Delta S_{\text{total}} = \Delta S_{\text{system}} + \Delta S_{\text{surr}} = 0
$$

Applying this to specific phase transitions gives:
- **Vaporization (at boiling point $T_{\text{vap}}$):** $\Delta S_{\text{vap}} = \frac{\Delta H_{\text{vap}}}{T_{\text{vap}}}$
- **Fusion (at melting point $T_{\text{fus}}$):** $\Delta S_{\text{fus}} = \frac{\Delta H_{\text{fus}}}{T_{\text{fus}}}$
- **Sublimation (at sublimation point $T_{\text{sub}}$):** $\Delta S_{\text{sub}} = \frac{\Delta H_{\text{sub}}}{T_{\text{sub}}}$
- **Allotropic modification (at transition temperature $T_{\text{transition}}$):** $\Delta S_{\text{allotropic}} = \frac{\Delta H_{\text{allotropic}}}{T_{\text{transition}}}$

---

## Progressive Worked Examples

### Example 1: Heat Transfer Between Two Reservoirs

Suppose $100\text{ kJ}$ of heat is transferred from a large heat reservoir at $400\text{ K}$ (source) to another large heat reservoir at $300\text{ K}$ (sink). Assuming neither reservoir changes temperature during the transfer, calculate $\Delta S_{\text{source}}$, $\Delta S_{\text{sink}}$, and $\Delta S_{\text{total}}$, and comment on spontaneity.

**Idea / Strategy:** Because both reservoirs are very large and stay at constant temperature, each reservoir undergoes a reversible-like heat exchange at its own fixed temperature. Use $\Delta S = q / T$ with proper signs for heat lost vs. heat gained, then add them to find $\Delta S_{\text{total}}$.

**Step 1: Entropy change of the source ($400\text{ K}$)**
The source *loses* $100\text{ kJ} = 100{,}000\text{ J}$ of heat, so $q_{\text{source}} = -100{,}000\text{ J}$:

$$
\Delta S_{\text{source}} = \frac{-100{,}000\text{ J}}{400\text{ K}} = -250\text{ J/K}
$$

**Step 2: Entropy change of the sink ($300\text{ K}$)**
The sink *gains* $100\text{ kJ} = 100{,}000\text{ J}$ of heat, so $q_{\text{sink}} = +100{,}000\text{ J}$:

$$
\Delta S_{\text{sink}} = \frac{+100{,}000\text{ J}}{300\text{ K}} = +333.33\text{ J/K}
$$

**Step 3: Total entropy change**

$$
\Delta S_{\text{total}} = \Delta S_{\text{source}} + \Delta S_{\text{sink}} = -250\text{ J/K} + 333.33\text{ J/K} = +83.33\text{ J/K}
$$

**Conclusion:** Since $\Delta S_{\text{total}} = +83.33\text{ J/K} > 0$, the heat transfer from the hotter ($400\text{ K}$) reservoir to the colder ($300\text{ K}$) reservoir is **spontaneous**.

### Example 2: Isothermal Expansion of an Ideal Gas

Three moles of an ideal gas expand isothermally from $2\text{ L}$ to $10\text{ L}$ at $27^\circ\text{C}$ ($300\text{ K}$). Calculate $\Delta S_{\text{system}}$, $\Delta S_{\text{surr}}$, and $\Delta S_{\text{universe}}$ if the process is performed: (1) reversibly, (2) irreversibly against a constant external pressure of $1\text{ atm}$, and (3) as a free expansion.

**Idea / Strategy:** Because entropy is a state function and all three processes share the same initial and final states, $\Delta S_{\text{system}}$ is identical in all three cases and is found using $\Delta S_{\text{system}} = nR \ln(V_2/V_1)$. Only $\Delta S_{\text{surr}}$ changes with the path.

**Step 1: Calculate $\Delta S_{\text{system}}$ (same for all three paths)**
Using $R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$:

$$
\Delta S_{\text{system}} = nR \ln\left(\frac{V_2}{V_1}\right) = 3 \times 8.314 \times \ln\left(\frac{10}{2}\right) = 3 \times 8.314 \times \ln(5) = +40.14\text{ J/K}
$$

**Step 2: Case (1)   Reversible expansion**
For a reversible process, $\Delta S_{\text{universe}} = 0$, so:

$$
\Delta S_{\text{surr}} = -\Delta S_{\text{system}} = -40.14\text{ J/K}
$$

$$
\Delta S_{\text{universe}} = 40.14 + (-40.14) = 0\text{ J/K}
$$

**Step 3: Case (2)   Irreversible expansion against $P_{\text{ext}} = 1\text{ atm}$**
For an isothermal ideal gas, $\Delta U = 0$, so $q_{\text{irr}} = -w_{\text{irr}} = P_{\text{ext}}(V_2 - V_1)$. Converting $1\text{ L}\cdot\text{atm}$ to $101.3\text{ J}$:

$$
q_{\text{irr}} = 1 \times (10 - 2) \times 101.3\text{ J} = +810.4\text{ J}
$$

$$
\Delta S_{\text{surr}} = -\frac{q_{\text{irr}}}{T} = -\frac{810.4\text{ J}}{300\text{ K}} = -2.70\text{ J/K}
$$

$$
\Delta S_{\text{universe}} = 40.14 + (-2.70) = +37.44\text{ J/K}
$$

**Step 4: Case (3)   Free expansion ($P_{\text{ext}} = 0$)**
Here $w_{\text{irr}} = 0$ and $q_{\text{irr}} = 0$, so $\Delta S_{\text{surr}} = 0$:

$$
\Delta S_{\text{universe}} = \Delta S_{\text{system}} + \Delta S_{\text{surr}} = 40.14 + 0 = +40.14\text{ J/K}
$$

### Example 3: Boiling Point from Phase Transition Entropy

The enthalpy of vaporization of a liquid is $30\text{ kJ mol}^{-1}$ and its entropy of vaporization is $75\text{ J mol}^{-1}\text{K}^{-1}$. Find the boiling point of the liquid at $1\text{ atm}$.

**Idea / Strategy:** At the normal boiling point, vaporization is a reversible, isothermal, and isobaric phase transition, so $\Delta S_{\text{vap}} = \Delta H_{\text{vap}} / T_b$. Solve for $T_b$ after matching energy units (convert $\text{kJ}$ to $\text{J}$).

**Step 1: Convert units and rearrange**
$\Delta H_{\text{vap}} = 30\text{ kJ mol}^{-1} = 30{,}000\text{ J mol}^{-1}$.

$$
T_b = \frac{\Delta H_{\text{vap}}}{\Delta S_{\text{vap}}} = \frac{30{,}000\text{ J mol}^{-1}}{75\text{ J mol}^{-1}\text{K}^{-1}} = 400\text{ K}
$$

---

## The Third Law of Thermodynamics

![Figure showing entropy approaching zero at 0 K and increasing with temperature](assets/entropy-at-0k.webp)
*Figure: Entropy of a pure substance approaching zero at absolute zero (0 K) and increasing as temperature rises.*

### Intuition: Why Absolute Entropy Exists

For internal energy ($U$) and enthalpy ($H$), we can only measure *changes* ($\Delta U$, $\Delta H$), never absolute values, because there is no universal zero reference point. Entropy is different. As a substance is cooled toward absolute zero ($0\text{ K}$), thermal motion dies down until every atom in a perfectly ordered crystal locks into a single, completely ordered arrangement.

The **Third Law of Thermodynamics** states:
> *At absolute zero ($0\text{ K}$), the entropy of a perfectly crystalline substance is zero.*

Mathematically:

$$
S_{0\text{ K}} = 0
$$

Because we have a true zero at $0\text{ K}$, we can determine the **absolute entropy** $S_T$ of any pure substance at temperature $T$ by integrating along a reversible heating path from $0\text{ K}$ to $T$:

$$
S_T - S_{0\text{ K}} = \int_0^T \frac{dq_{\text{rev}}}{T} \implies S_T = \int_0^T \frac{dq_{\text{rev}}}{T}
$$

### The 6-Stage Entropy vs. Temperature Graph at Constant Pressure

When a pure crystalline substance is heated reversibly at constant pressure from $0\text{ K}$ (Point 1) into the gas phase (Point 6), its entropy rises through five distinct stages connecting six points:

1. **Point 1 ($0\text{ K}$):** The perfectly crystalline solid has zero entropy ($S_1 = 0$).
2. **Stage 1 $\rightarrow$ 2 (Heating the solid from $T_1 = 0\text{ K}$ to melting point $T_2 = T_f$):**
   

$$
S_2 - S_1 = \int_{T_1}^{T_2} \frac{C_{P,\text{solid}}\,dT}{T}
$$

3. **Stage 2 $\rightarrow$ 3 (Reversible fusion at constant temperature $T_f$):** Temperature stays constant while entropy jumps vertically by $\Delta S_{\text{fus}}$:
   

$$
S_3 - S_2 = \Delta S_{\text{fus}} = \frac{\Delta H_{\text{fus}}}{T_f}
$$

4. **Stage 3 $\rightarrow$ 4 (Heating the liquid from $T_3 = T_f$ to boiling point $T_4 = T_b$):**
   

$$
S_4 - S_3 = \int_{T_3}^{T_4} \frac{C_{P,\text{liquid}}\,dT}{T}
$$

5. **Stage 4 $\rightarrow$ 5 (Reversible vaporization at constant temperature $T_b$):** Temperature stays constant while entropy jumps vertically by $\Delta S_{\text{vap}}$ (a much larger jump than fusion because gas molecules are far more disordered than liquid molecules):
   

$$
S_5 - S_4 = \Delta S_{\text{vap}} = \frac{\Delta H_{\text{vap}}}{T_b}
$$

6. **Stage 5 $\rightarrow$ 6 (Heating the gas from $T_5 = T_b$ to $T_6$):**
   

$$
S_6 - S_5 = \int_{T_5}^{T_6} \frac{C_{P,\text{gas}}\,dT}{T}
$$

Adding all five stages together gives the absolute entropy $S_6$ at temperature $T_6$ (since $S_1 = 0$):

$$
S_6 = \int_{T_1}^{T_2} \frac{C_{P,\text{solid}}\,dT}{T} + \frac{\Delta H_{\text{fus}}}{T_f} + \int_{T_3}^{T_4} \frac{C_{P,\text{liquid}}\,dT}{T} + \frac{\Delta H_{\text{vap}}}{T_b} + \int_{T_5}^{T_6} \frac{C_{P,\text{gas}}\,dT}{T}
$$

```mermaid
flowchart LR
    P1["1: Solid at 0 K (S1 = 0)"] -->|"Heat solid: ∫ Cp,solid dT / T"| P2["2: Solid at Tf"]
    P2 -->|"Fusion at Tf: ΔHfus / Tf"| P3["3: Liquid at Tf"]
    P3 -->|"Heat liquid: ∫ Cp,liquid dT / T"| P4["4: Liquid at Tb"]
    P4 -->|"Vaporization at Tb: ΔHvap / Tb"| P5["5: Gas at Tb"]
    P5 -->|"Heat gas: ∫ Cp,gas dT / T"| P6["6: Gas at T6 (Absolute S6)"]
```

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Differential Entropy** | $dS_{\text{system}} = \frac{dq_{\text{rev}}}{T}$ | Infinitesimal entropy change ($\text{J K}^{-1}$) |
| **Universe Entropy** | $\Delta S_{\text{total}} = \Delta S_{\text{system}} + \Delta S_{\text{surr}}$ | $>0$ spontaneous; $=0$ reversible ($\text{J K}^{-1}$) |
| **Surroundings (Irreversible)** | $\Delta S_{\text{surr}} = -\frac{q_{\text{irr}}}{T}$ | $q_{\text{irr}}$ = actual heat gained by system ($\text{J K}^{-1}$) |
| **Ideal Gas (General, $T, V$)** | $\Delta S = n C_{V,m} \ln\left(\frac{T_2}{T_1}\right) + nR \ln\left(\frac{V_2}{V_1}\right)$ | Valid for all ideal gas processes ($\text{J K}^{-1}$) |
| **Ideal Gas (General, $T, P$)** | $\Delta S = n C_{P,m} \ln\left(\frac{T_2}{T_1}\right) - nR \ln\left(\frac{P_2}{P_1}\right)$ | Valid for all ideal gas processes ($\text{J K}^{-1}$) |
| **Isothermal Ideal Gas** | $\Delta S = \frac{q_{\text{rev}}}{T} = nR \ln\left(\frac{V_2}{V_1}\right)$ | Constant $T$ ($\text{J K}^{-1}$) |
| **Isochoric / Isobaric** | $\Delta S_V = n C_{V,m} \ln\left(\frac{T_2}{T_1}\right)$; $\Delta S_P = n C_{P,m} \ln\left(\frac{T_2}{T_1}\right)$ | Constant $V$ or constant $P$ ($\text{J K}^{-1}$) |
| **Phase Transition** | $\Delta S_{\text{system}} = \frac{\Delta H_{P,T}}{T_{\text{transition}}}$, $\Delta S_{\text{total}} = 0$ | Reversible, isothermal, isobaric ($\text{J K}^{-1}$) |
| **Third Law Absolute Entropy** | $S_T = \int_0^T \frac{dq_{\text{rev}}}{T}$ ($S_{0\text{ K}} = 0$) | Absolute entropy of pure crystal ($\text{J K}^{-1}\text{mol}^{-1}$) |

---

## Common Mistakes and JEE Traps

1. **Using $q_{\text{actual}} = 0$ to claim $\Delta S_{\text{system}} = 0$ in free expansion or irreversible adiabatic processes.**
   - **Wrong:** "In free expansion into vacuum, $q = 0$, so $\Delta S_{\text{system}} = q/T = 0$."
   - **Right:** $\Delta S_{\text{system}}$ must always be evaluated along a *reversible* path ($\int dq_{\text{rev}}/T$). For free expansion of an ideal gas, $V_2 > V_1$ at constant $T$, so $\Delta S_{\text{system}} = nR \ln(V_2/V_1) > 0$, while $\Delta S_{\text{surr}} = 0$.
2. **Assuming $\Delta S_{\text{system}} = 0$ for *all* adiabatic processes.**
   - **Wrong:** "Adiabatic means $q = 0$, so $\Delta S_{\text{system}} = 0$ whether the process is reversible or irreversible."
   - **Right:** Only a *reversible* adiabatic process has $\Delta S_{\text{system}} = 0$. An *irreversible* adiabatic process has $\Delta S_{\text{surr}} = 0$ and $\Delta S_{\text{system}} > 0$ (both in expansion and compression).
3. **Mixing up signs or using $q_{\text{rev}}$ instead of $q_{\text{irr}}$ for $\Delta S_{\text{surr}}$ in irreversible processes.**
   - **Wrong:** "Since $\Delta S_{\text{system}} = 40.14\text{ J/K}$ for isothermal expansion, $\Delta S_{\text{surr}}$ is always $-40.14\text{ J/K}$."
   - **Right:** $\Delta S_{\text{surr}} = -\Delta S_{\text{system}}$ holds *only* for reversible processes. For an irreversible process, use the actual heat exchanged with the surroundings: $\Delta S_{\text{surr}} = -q_{\text{irr}} / T$.
4. **Forgetting to convert $\Delta H$ from $\text{kJ}$ to $\text{J}$ when computing $\Delta S = \Delta H / T$.**
   - **Wrong:** Dividing $\Delta H$ in $\text{kJ/mol}$ directly by $T$ in $\text{K}$ and reporting the answer in $\text{J K}^{-1}\text{mol}^{-1}$.
   - **Right:** Always convert $\Delta H$ to $\text{J}$ (multiply by $1000$) before dividing by $T$ in Kelvin so units match $\text{J K}^{-1}\text{mol}^{-1}$.

---

## Quick Check (Try It Yourself)

1. An ideal gas undergoes an **irreversible adiabatic compression**. What are the signs of $\Delta S_{\text{surr}}$, $\Delta S_{\text{system}}$, and $\Delta S_{\text{total}}$?

<details>
<summary>Show Answer & Explanation</summary>

$\Delta S_{\text{surr}} = 0$, $\Delta S_{\text{system}} > 0$, and $\Delta S_{\text{total}} > 0$.

Because the process is adiabatic, $q_{\text{irr}} = 0$, so $\Delta S_{\text{surr}} = 0$. Because it is irreversible, $\Delta S_{\text{total}} = \Delta S_{\text{system}} + \Delta S_{\text{surr}} > 0$, which forces $\Delta S_{\text{system}} > 0$. Physically, the large temperature rise produces a positive entropy term that outweighs the negative entropy term from the smaller volume decrease.

</details>

2. $50\text{ kJ}$ of heat is transferred from a large reservoir at $500\text{ K}$ to another large reservoir at $250\text{ K}$. Calculate $\Delta S_{\text{total}}$.

<details>
<summary>Show Answer & Explanation</summary>

Convert $50\text{ kJ}$ to $50{,}000\text{ J}$:

$$\Delta S_{\text{source}} = \frac{-50{,}000\text{ J}}{500\text{ K}} = -100\text{ J/K}$$

$$\Delta S_{\text{sink}} = \frac{+50{,}000\text{ J}}{250\text{ K}} = +200\text{ J/K}$$

$$\Delta S_{\text{total}} = -100 + 200 = +100\text{ J/K}$$

</details>

3. What is the entropy of a perfectly crystalline solid at $0\text{ K}$, and why does the Entropy vs. Temperature graph show vertical jumps at $T_f$ and $T_b$?

<details>
<summary>Show Answer & Explanation</summary>

By the Third Law of Thermodynamics, the entropy of a perfectly crystalline solid at $0\text{ K}$ is $S_{0\text{ K}} = 0$.

The vertical jumps occur during isothermal, isobaric phase transitions (fusion at $T_f$ and vaporization at $T_b$), where heat is absorbed at constant temperature to increase molecular disorder by $\Delta S_{\text{fus}} = \frac{\Delta H_{\text{fus}}}{T_f}$ and $\Delta S_{\text{vap}} = \frac{\Delta H_{\text{vap}}}{T_b}$.

</details>

