# Cell Thermodynamics and Concentration Cells

## Introduction

Every time a battery powers your phone or a fuel cell drives an electric vehicle, a chemical reaction is doing electrical work. **Cell thermodynamics** connects the electrical voltage you measure with a voltmeter ($E_{\text{cell}}$) to the fundamental thermodynamic quantities that govern whether a reaction can happen, how much energy it can deliver, and where it finally stops: Gibbs free energy ($\Delta G$), enthalpy ($\Delta H$), entropy ($\Delta S$), and the equilibrium constant ($K_{\text{eq}}$).

Think of water stored behind a dam. The height difference between the upper reservoir and the river below determines how much useful work the falling water can do as it spins a turbine. In an electrochemical cell, the cell potential ($E_{\text{cell}}$) plays the role of that height difference, and the total charge transferred ($nF$) plays the role of the mass of water flowing down. Even more remarkably, you do not always need two different chemicals to create this "height difference" just having the **same** chemical at two different concentrations or gas pressures is enough to generate a voltage, which is the core idea behind **concentration cells**.

### Prerequisites
- Basic understanding of galvanic cells (anode, cathode, salt bridge, and cell notation).
- Standard electrode potentials and how to calculate $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$.
- The Nernst equation for non-standard cell potentials: $E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{RT}{nF}\ln Q$.

---

## Maximum Useful Work and Gibbs Free Energy

When a galvanic cell operates spontaneously at constant temperature ($T$) and pressure ($P$), the chemical energy released by the redox reaction is converted into electrical energy. In thermodynamics, the decrease in Gibbs free energy ($-\Delta G$) represents the maximum amount of non-expansion (useful) work that a system can perform.

![Labeled diagram of a galvanic cell showing anode, cathode, salt bridge, and electron flow](assets/galvanic-cell-diagram.webp)
*Figure: A galvanic cell converts chemical energy (decrease in Gibbs free energy) into electrical work as electrons flow from anode to cathode.*

For a cell transferring $n$ moles of electrons across a potential difference $E_{\text{cell}}$, the total electric charge passed is $nF$ (where $F = 96500\text{ C mol}^{-1}$ is Faraday's constant). Because electrical work equals charge multiplied by potential difference, the maximum useful work and Gibbs free energy change are related by:

$$
(\Delta G)_{T,P} = w_{\text{useful,max}} = -nFE_{\text{cell}}
$$

Here, the negative sign reflects the convention that when a cell performs useful work spontaneously ($E_{\text{cell}} > 0$), the Gibbs free energy of the system decreases ($\Delta G < 0$).

Under standard-state conditions (all ion concentrations at $1\text{ M}$ and gas pressures at $1\text{ bar}$), $E_{\text{cell}}$ becomes the standard cell potential $E^\circ_{\text{cell}}$, and $\Delta G$ becomes the standard Gibbs free energy change $\Delta G^\circ$:

$$
\Delta G^\circ = -nFE^\circ_{\text{cell}}
$$

---

## Determining the Equilibrium Constant ($K_{\text{eq}}$)

As a galvanic cell runs, reactants are consumed and products accumulate, causing the reaction quotient $Q$ to increase and the cell voltage $E_{\text{cell}}$ to drop. Eventually, the cell "goes dead" not because the chemicals have vanished, but because the forward and reverse reaction rates have become equal.

At this point of **chemical equilibrium**:
- The cell potential drops to zero: $E_{\text{cell}} = 0$.
- The reaction quotient equals the equilibrium constant: $Q = K_{\text{eq}}$.

### Deriving the Relation Between $E^\circ_{\text{cell}}$ and $K_{\text{eq}}$

Start with the Nernst equation:

$$
E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{RT}{nF} \ln Q
$$

Substitute the equilibrium conditions $E_{\text{cell}} = 0$ and $Q = K_{\text{eq}}$:

$$
0 = E^\circ_{\text{cell}} - \frac{RT}{nF} \ln K_{\text{eq}}
$$

Rearranging gives:

$$
E^\circ_{\text{cell}} = \frac{RT}{nF} \ln K_{\text{eq}}
$$

Converting from natural logarithm ($\ln$) to base-10 logarithm ($\log$) using $\ln x = 2.303 \log x$:

$$
E^\circ_{\text{cell}} = \frac{2.303 RT}{nF} \log K_{\text{eq}}
$$

At $25^\circ\text{C}$ ($298\text{ K}$), the factor $\frac{2.303 RT}{F} = \frac{2.303 \times 8.314 \times 298}{96500} \approx 0.0591\text{ V}$. Substituting this gives:

$$
E^\circ_{\text{cell}} = \frac{0.0591}{n} \log K_{\text{eq}}
$$

Solving for $K_{\text{eq}}$:

$$
\log K_{\text{eq}} = \frac{n E^\circ_{\text{cell}}}{0.0591}
$$

$$
K_{\text{eq}} = \text{antilog}\left(\frac{n E^\circ_{\text{cell}}}{0.0591}\right) = 10^{n E^\circ_{\text{cell}} / 0.0591}
$$

Because $E^\circ_{\text{cell}}$ sits in the exponent of $10$, even a modest positive voltage produces a huge equilibrium constant, driving the reaction almost completely toward products.

---

## Spontaneity Criteria at Standard-State Conditions

The signs of $\Delta G^\circ$ and $E^\circ_{\text{cell}}$, together with the magnitude of $K$, give three equivalent ways to judge whether a cell reaction is spontaneous under standard-state conditions:

| $\Delta G^\circ$ | $K$ | $E^\circ_{\text{cell}}$ | Reaction Behavior at Standard-State Conditions |
| :--- | :--- | :--- | :--- |
| $< 0$ | $> 1$ | $> 0$ | Spontaneous |
| $0$ | $1$ | $0$ | At equilibrium |
| $> 0$ | $< 1$ | $< 0$ | Non-spontaneous |

---

## Heat of Reaction and Entropy Change Inside the Cell

Not all of the heat released or absorbed by a chemical reaction ($\Delta H$) turns into electrical work ($\Delta G$). Some energy is exchanged as heat with the surroundings depending on the entropy change ($\Delta S$). To find $\Delta H$ and $\Delta S$ directly from cell potential measurements, we combine $\Delta G = -nFE$ with the **Gibbs-Helmholtz equation**.

### Heat of Reaction ($\Delta H$) via the Gibbs-Helmholtz Equation

Let $n$ Faradays of charge flow out of a cell of EMF $E$ at constant pressure $P$. Then:

$$
\Delta G = -nFE
$$

From thermodynamics, the Gibbs-Helmholtz equation is:

$$
\Delta G = \Delta H + T\left(\frac{\partial \Delta G}{\partial T}\right)_P
$$

Substitute $\Delta G = -nFE$ into both sides of the Gibbs-Helmholtz equation:

$$
-nFE = \Delta H + T\left[\frac{\partial (-nFE)}{\partial T}\right]_P
$$

Since $n$ and $F$ are constants independent of temperature:

$$
-nFE = \Delta H - nFT\left(\frac{\partial E}{\partial T}\right)_P
$$

Rearranging for the enthalpy change (heat of reaction inside the cell) gives:

$$
\Delta H = -nFE + nFT\left(\frac{\partial E}{\partial T}\right)_P
$$

### Entropy Change ($\Delta S$) and Temperature Coefficient

We also know the fundamental thermodynamic relation between free energy, enthalpy, and entropy:

$$
\Delta G = \Delta H - T\Delta S
$$

Comparing this directly with the Gibbs-Helmholtz equation $\Delta G = \Delta H + T\left(\frac{\partial \Delta G}{\partial T}\right)_P$:

$$
-T\Delta S = T\left(\frac{\partial \Delta G}{\partial T}\right)_P
$$

Dividing both sides by $-T$:

$$
\Delta S = -\left(\frac{\partial \Delta G}{\partial T}\right)_P
$$

Now substitute $\Delta G = -nFE$:

$$
\Delta S = -\left[\frac{\partial (-nFE)}{\partial T}\right]_P = nF\left(\frac{\partial E}{\partial T}\right)_P
$$

The term $\left(\frac{\partial E}{\partial T}\right)_P$ (also written $\left(\frac{dE}{dT}\right)_P$) is called the **temperature coefficient of the cell**. It tells you how the cell's voltage changes per kelvin rise in temperature at constant pressure:
- If $\left(\frac{dE}{dT}\right)_P > 0$, then $\Delta S > 0$ (entropy increases during the cell reaction).
- If $\left(\frac{dE}{dT}\right)_P < 0$, then $\Delta S < 0$ (entropy decreases during the cell reaction).
- If $\left(\frac{dE}{dT}\right)_P = 0$, then $\Delta S = 0$ and $\Delta H = -nFE$ (all enthalpy change becomes electrical work).

---

## Concentration Cells

Can a galvanic cell produce a voltage when both half-cells use the **same** chemical species? Yes! Just as gas flows from high pressure to low pressure or solute diffuses from high concentration to low concentration, a difference in concentration or partial pressure between two identical half-cells creates a spontaneous driving force. Because both electrodes are made of the same material, the standard cell potential is always zero:

$$
E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = 0
$$

Thus, the entire EMF of a concentration cell comes purely from the concentration (or pressure) ratio in the Nernst equation. There are two main types: **electrode concentration cells** and **electrolyte concentration cells**.

### Electrode Concentration Cells

In an electrode concentration cell, two identical electrodes at different gas pressures (or amalgam concentrations) are dipped into the **same** electrolyte solution of concentration $C$.

![Diagram of a hydrogen gas electrode with platinum wire immersed in acidic solution](assets/she-diagram.webp)
*Figure: Setup of a gas-ion hydrogen electrode, which forms the half-cells of a hydrogen electrode concentration cell when operated at two different partial pressures.*

Consider a hydrogen electrode concentration cell:

$$
\text{Pt}(s) \mid \text{H}_2(p_1) \mid \text{H}^+(C) \mid \text{H}_2(p_2) \mid \text{Pt}(s)
$$

Here, hydrogen gas is bubbled at partial pressure $p_1$ at the anode and partial pressure $p_2$ at the cathode into the same acidic solution of concentration $C$.

The half-cell and overall reactions are:
- **Anode (oxidation):** $\frac{1}{2}\text{H}_2(p_1) \rightarrow \text{H}^+(C) + e^-$
- **Cathode (reduction):** $\text{H}^+(C) + e^- \rightarrow \frac{1}{2}\text{H}_2(p_2)$
- **Final cell reaction:** $\frac{1}{2}\text{H}_2(p_1) \rightleftharpoons \frac{1}{2}\text{H}_2(p_2)$

Applying the Nernst equation with $n = 1$ (for $\frac{1}{2}\text{H}_2$) and $E^\circ_{\text{cell}} = 0$:

$$
E = 0 - \frac{2.303 RT}{1 \times F} \log\left(\frac{p_2^{1/2}}{p_1^{1/2}}\right)
$$

Bringing the exponent $\frac{1}{2}$ in front of the logarithm:

$$
E = -\frac{2.303 RT}{2F} \log\left(\frac{p_2}{p_1}\right) = \frac{2.303 RT}{2F} \log\left(\frac{p_1}{p_2}\right)
$$

At $25^\circ\text{C}$ ($298\text{ K}$), substituting $\frac{2.303 RT}{F} = 0.059\text{ V}$ gives:

$$
E = \frac{0.059}{2} \log\left(\frac{p_1}{p_2}\right)
$$

**Condition for spontaneity:** For $E > 0$, we need $\log(p_1 / p_2) > 0$, which means **$p_1 > p_2$**. Hydrogen spontaneously moves from the higher-pressure anode to the lower-pressure cathode.

### Electrolyte Concentration Cells

In an electrolyte concentration cell, two identical metal electrodes are dipped into solutions of the **same** electrolyte at two different concentrations $C_1$ and $C_2$, connected by a salt bridge.

Consider a zinc-based electrolyte concentration cell:

$$
\text{Zn}(s) \mid \text{ZnSO}_4(C_1) \parallel \text{ZnSO}_4(C_2) \mid \text{Zn}(s)
$$

The half-cell and overall reactions are:
- **Anodic reaction:** $\text{Zn}(s) \rightarrow \text{Zn}^{2+}(C_1) + 2e^-$
- **Cathodic reaction:** $\text{Zn}^{2+}(C_2) + 2e^- \rightarrow \text{Zn}(s)$
- **Final cell reaction:** $\text{Zn}^{2+}(C_2) \rightleftharpoons \text{Zn}^{2+}(C_1)$

Applying the Nernst equation with $n = 2$ and $E^\circ_{\text{cell}} = 0$:

$$
E = 0 - \frac{2.303 RT}{2F} \log\left(\frac{C_1}{C_2}\right) = \frac{2.303 RT}{2F} \log\left(\frac{C_2}{C_1}\right)
$$

At $25^\circ\text{C}$ ($298\text{ K}$):

$$
E = \frac{0.059}{2} \log\left(\frac{C_2}{C_1}\right)
$$

**Condition for spontaneity:** For $E > 0$, we need $\log(C_2 / C_1) > 0$, which means **$C_2 > C_1$**. The cell operates spontaneously when the cathode compartment is more concentrated than the anode compartment, working to equalize the two concentrations.

```mermaid
flowchart LR
    A[Concentration Cell: E°cell = 0] --> B[Electrode Concentration Cell]
    A --> C[Electrolyte Concentration Cell]
    B --> D["Pt(s) | H2(p1) | H+(C) | H2(p2) | Pt(s)"]
    D --> E["Spontaneous if p1 > p2"]
    C --> F["Zn(s) | ZnSO4(C1) || ZnSO4(C2) | Zn(s)"]
    F --> G["Spontaneous if C2 > C1"]
```

---

## Worked Examples

### Example 1: Calculating Standard Gibbs Free Energy Change ($\Delta G^\circ$)

Calculate $\Delta G^\circ$ for the reaction:

$$
\text{Cu}^{2+}(\text{aq}) + \text{Fe}(s) \rightarrow \text{Fe}^{2+}(\text{aq}) + \text{Cu}(s)
$$

Given that $E^\circ_{\text{Cu}^{2+}|\text{Cu}} = +0.34\text{ V}$ and $E^\circ_{\text{Fe}^{2+}|\text{Fe}} = -0.44\text{ V}$.

**Idea / Strategy:** Identify the anode (oxidation) and cathode (reduction) half-reactions to find $n$ and $E^\circ_{\text{cell}}$, then apply $\Delta G^\circ = -nFE^\circ_{\text{cell}}$.

**Step 1: Write the half-cell reactions.**
- At anode (oxidation): $\text{Fe}(s) \rightarrow \text{Fe}^{2+}(\text{aq}) + 2e^-$
- At cathode (reduction): $\text{Cu}^{2+}(\text{aq}) + 2e^- \rightarrow \text{Cu}(s)$

From the balanced half-reactions, the number of electrons transferred is $n = 2$.

**Step 2: Calculate $E^\circ_{\text{cell}}$.**

$$
E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = E^\circ_{\text{Cu}^{2+}/\text{Cu}} - E^\circ_{\text{Fe}^{2+}/\text{Fe}}
$$

$$
E^\circ_{\text{cell}} = (+0.34\text{ V}) - (-0.44\text{ V}) = +0.78\text{ V}
$$

**Step 3: Calculate $\Delta G^\circ$.**

Using $F = 96500\text{ C mol}^{-1}$:

$$
\Delta G^\circ = -nFE^\circ_{\text{cell}} = -(2) \times (96500\text{ C}) \times (+0.78\text{ V}) = -150540\text{ C V} = -150540\text{ J}
$$

Since $\Delta G^\circ < 0$, the reaction is spontaneous under standard-state conditions.

---

### Example 2: Calculating the Equilibrium Constant ($K_c$)

Calculate the equilibrium constant for the reaction at $298\text{ K}$:

$$
\text{Zn}(s) + \text{Cu}^{2+}(\text{aq}) \rightleftharpoons \text{Zn}^{2+}(\text{aq}) + \text{Cu}(s)
$$

Given: $E^\circ_{\text{Zn}^{2+}|\text{Zn}} = -0.76\text{ V}$ and $E^\circ_{\text{Cu}^{2+}|\text{Cu}} = +0.34\text{ V}$.

**Idea / Strategy:** Find $E^\circ_{\text{cell}}$ and $n$, then use the equilibrium relation $\log K_c = \frac{nE^\circ_{\text{cell}}}{0.0591}$.

**Step 1: Determine $n$ and $E^\circ_{\text{cell}}$.**
Here, $\text{Zn}$ is oxidized to $\text{Zn}^{2+}$ (anode) and $\text{Cu}^{2+}$ is reduced to $\text{Cu}$ (cathode), so $n = 2$.

$$
E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = (+0.34\text{ V}) - (-0.76\text{ V}) = 1.10\text{ V}
$$

**Step 2: Calculate $\log K_c$ and $K_c$.**

$$
\log K_c = \frac{nE^\circ_{\text{cell}}}{0.0591} = \frac{2 \times 1.10\text{ V}}{0.0591\text{ V}} = 37.29
$$

$$
K_c = \text{antilog}(37.29) = 1.95 \times 10^{37}
$$

The enormous value of $K_c$ shows that the Daniell cell reaction goes virtually to completion at $298\text{ K}$.

---

### Example 3: EMF and $\Delta G$ for a Non-Standard $\text{Zn}\text{--}\text{Cd}$ Cell

Calculate the cell EMF and $\Delta G$ for the cell reaction at $298\text{ K}$ for the cell:

$$
\text{Zn}(s) \mid \text{Zn}^{2+}(0.0004\text{ M}) \parallel \text{Cd}^{2+}(0.2\text{ M}) \mid \text{Cd}(s)
$$

Given: $E^\circ_{\text{Zn}^{2+}|\text{Zn}} = -0.763\text{ V}$, $E^\circ_{\text{Cd}^{2+}|\text{Cd}} = -0.403\text{ V}$ at $298\text{ K}$, and $F = 96500\text{ C mol}^{-1}$.

**Idea / Strategy:** First compute $E_{\text{cell}}$ using the Nernst equation with the given ion concentrations, then substitute $E_{\text{cell}}$ into $\Delta G = -nFE_{\text{cell}}$.

**Step 1: Calculate $E^\circ_{\text{cell}}$.**

$$
E^\circ_{\text{cell}} = E^\circ_{\text{Cd}^{2+}/\text{Cd}} - E^\circ_{\text{Zn}^{2+}/\text{Zn}} = (-0.403\text{ V}) - (-0.763\text{ V}) = 0.36\text{ V}
$$

**Step 2: Calculate the cell EMF ($E_{\text{cell}}$) using the Nernst equation.**

The cell reaction is $\text{Zn}(s) + \text{Cd}^{2+}(\text{aq}) \rightarrow \text{Zn}^{2+}(\text{aq}) + \text{Cd}(s)$, so $n = 2$.

$$
E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.059}{n} \log\left(\frac{[\text{Zn}^{2+}(\text{aq})]}{[\text{Cd}^{2+}(\text{aq})]}\right)
$$

Substituting $[\text{Zn}^{2+}] = 0.0004\text{ M}$ and $[\text{Cd}^{2+}] = 0.2\text{ M}$:

$$
E_{\text{cell}} = 0.36 - \frac{0.059}{2} \log\left(\frac{0.0004}{0.2}\right) = 0.36 - \frac{0.059}{2} \log(0.002)
$$

Since $\log(0.002) = -2.6990$:

$$
E_{\text{cell}} = 0.36 - \frac{0.059}{2} \times (-2.6990) = 0.36 + 0.08 = 0.44\text{ V}
$$

**Step 3: Calculate $\Delta G$.**

$$
\Delta G = -nFE_{\text{cell}} = -(2\text{ mol}) \times (96500\text{ C mol}^{-1}) \times (0.44\text{ V}) = -84920\text{ C V} = -84920\text{ J}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Gibbs free energy change | $\Delta G = -nFE_{\text{cell}}$ | Maximum useful electrical work; $\Delta G$ in $\text{J}$, $F = 96500\text{ C mol}^{-1}$ |
| Standard Gibbs free energy | $\Delta G^\circ = -nFE^\circ_{\text{cell}}$ | Standard-state free energy change in $\text{J}$ |
| Equilibrium constant ($298\text{ K}$) | $K_{\text{eq}} = 10^{nE^\circ_{\text{cell}} / 0.0591}$ | Derived from $E^\circ_{\text{cell}} = \frac{RT}{nF} \ln K_{\text{eq}}$; dimensionless |
| Enthalpy change (cell heat) | $\Delta H = -nFE + nFT\left(\frac{dE}{dT}\right)_P$ | Heat of reaction inside the cell from Gibbs-Helmholtz equation; $\text{J}$ |
| Entropy change inside cell | $\Delta S = nF\left(\frac{dE}{dT}\right)_P$ | $\left(\frac{dE}{dT}\right)_P$ is temperature coefficient ($\text{V K}^{-1}$); $\Delta S$ in $\text{J K}^{-1}$ |
| Electrode concentration cell ($25^\circ\text{C}$) | $E = \frac{0.059}{2}\log\left(\frac{p_1}{p_2}\right)$ | For $\text{Pt}(s) \mid \text{H}_2(p_1) \mid \text{H}^+(C) \mid \text{H}_2(p_2) \mid \text{Pt}(s)$; spontaneous if $p_1 > p_2$ |
| Electrolyte concentration cell | $E = \frac{2.303RT}{2F}\log\left(\frac{C_2}{C_1}\right)$ | For $\text{Zn}(s) \mid \text{ZnSO}_4(C_1) \parallel \text{ZnSO}_4(C_2) \mid \text{Zn}(s)$; spontaneous if $C_2 > C_1$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the sign or unit conversion in $\Delta G^\circ = -nFE^\circ_{\text{cell}}$:**
   - **Wrong:** Reporting $\Delta G^\circ$ in $\text{kJ}$ directly after multiplying $n \times 96500 \times E^\circ_{\text{cell}}$.
   - **Right:** $1\text{ C} \times 1\text{ V} = 1\text{ J}$, so $-nFE^\circ_{\text{cell}}$ with $F = 96500\text{ C mol}^{-1}$ gives $\Delta G^\circ$ in **Joules ($\text{J}$)**. Divide by $1000$ to convert to $\text{kJ}$.

2. **Confusing $p_1/p_2$ with $C_1/C_2$ in concentration cells:**
   - **Wrong:** Using $\log(C_1 / C_2)$ for an electrolyte concentration cell or $\log(p_2 / p_1)$ for a hydrogen electrode concentration cell.
   - **Right:** In the **electrode** concentration cell $\text{Pt} \mid \text{H}_2(p_1) \mid \text{H}^+(C) \mid \text{H}_2(p_2) \mid \text{Pt}$, $\text{H}_2(p_1)$ is the reactant (at the anode), so $E = \frac{0.059}{2}\log\left(\frac{p_1}{p_2}\right)$ and spontaneity requires $p_1 > p_2$. In the **electrolyte** concentration cell $\text{Zn} \mid \text{Zn}^{2+}(C_1) \parallel \text{Zn}^{2+}(C_2) \mid \text{Zn}$, $\text{Zn}^{2+}(C_2)$ is the reactant (at the cathode), so $E = \frac{2.303RT}{2F}\log\left(\frac{C_2}{C_1}\right)$ and spontaneity requires $C_2 > C_1$.

3. **Setting $n = 1$ for the $\text{H}_2$ electrode concentration cell formula:**
   - **Wrong:** Writing $E = \frac{0.059}{1}\log\left(\frac{p_1}{p_2}\right)$ because the half-reaction $\frac{1}{2}\text{H}_2 \rightarrow \text{H}^+ + e^-$ uses $1$ electron.
   - **Right:** The reaction quotient contains $p_2^{1/2} / p_1^{1/2}$, and pulling the $\frac{1}{2}$ power out of the logarithm introduces a factor of $2$ in the denominator, giving $E = \frac{0.059}{2}\log\left(\frac{p_1}{p_2}\right)$.

4. **Using $\Delta G = -nFE$ instead of $\Delta H = -nFE + nFT\left(\frac{dE}{dT}\right)_P$ for cell enthalpy:**
   - **Wrong:** Assuming the heat of reaction $\Delta H$ equals $-nFE$.
   - **Right:** $\Delta H$ equals $-nFE$ **only** when the temperature coefficient $\left(\frac{dE}{dT}\right)_P = 0$. Otherwise, you must include the entropy term $T\Delta S = nFT\left(\frac{dE}{dT}\right)_P$.

---

## Quick Check (Try It Yourself)

1. A galvanic cell with $n = 2$ has a standard cell potential $E^\circ_{\text{cell}} = +1.10\text{ V}$. Calculate $\Delta G^\circ$ in $\text{kJ}$ (take $F = 96500\text{ C mol}^{-1}$).

<details>
<summary>Show Answer & Explanation</summary>

Using $\Delta G^\circ = -nFE^\circ_{\text{cell}}$:

$$\Delta G^\circ = -2 \times 96500\text{ C mol}^{-1} \times 1.10\text{ V} = -212300\text{ J} = -212.3\text{ kJ}$$

</details>

2. Calculate the EMF at $25^\circ\text{C}$ of the electrolyte concentration cell $\text{Zn}(s) \mid \text{ZnSO}_4(0.01\text{ M}) \parallel \text{ZnSO}_4(1.0\text{ M}) \mid \text{Zn}(s)$ and state whether it is spontaneous.

<details>
<summary>Show Answer & Explanation</summary>

Here $C_1 = 0.01\text{ M}$ and $C_2 = 1.0\text{ M}$. At $25^\circ\text{C}$:

$$E = \frac{0.059}{2} \log\left(\frac{C_2}{C_1}\right) = \frac{0.059}{2} \log\left(\frac{1.0}{0.01}\right) = \frac{0.059}{2} \log(100) = \frac{0.059}{2} \times 2 = 0.059\text{ V}$$

Since $C_2 > C_1$ (and $E > 0$), the cell reaction is **spontaneous**.

</details>

3. What happens to the entropy change $\Delta S$ and enthalpy change $\Delta H$ of a cell if its temperature coefficient $\left(\frac{dE}{dT}\right)_P$ is zero?

<details>
<summary>Show Answer & Explanation</summary>

From $\Delta S = nF\left(\frac{dE}{dT}\right)_P$, if $\left(\frac{dE}{dT}\right)_P = 0$, then:

$$\Delta S = 0$$

Substituting this into $\Delta H = -nFE + nFT\left(\frac{dE}{dT}\right)_P$ gives:

$$\Delta H = -nFE = \Delta G$$

</details>

