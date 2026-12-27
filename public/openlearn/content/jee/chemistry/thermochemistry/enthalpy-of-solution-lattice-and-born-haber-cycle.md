## Introduction

Have you ever noticed that a cold pack turns icy the moment you squeeze it and dissolve ammonium nitrate in water, while dissolving anhydrous calcium chloride in water makes the beaker feel warm? Both processes involve breaking apart a rigid ionic crystal and surrounding the freed ions with water molecules, yet one absorbs heat and the other releases it. Understanding this energy balance explains why some salts dissolve with cooling, why others release heat, and why the solubility of most ionic solids increases as you heat the water.

Think of dissolving an ionic crystal like dismantling a tightly built brick wall and then wrapping every brick in a protective bubble wrap. Pulling the bricks apart costs energy (**lattice enthalpy**), whereas wrapping each brick in bubble wrap releases energy (**hydration enthalpy**). The net thermal effect you feel in the beaker the **enthalpy of solution** depends on which of these two competing effects wins.

### Prerequisites

Before diving in, make sure you are comfortable with:
- Standard enthalpy of reaction ($\Delta_r H^\circ$) and standard enthalpy of formation ($\Delta_f H^\circ$).
- **Hess's Law of Constant Heat Summation**: the total enthalpy change for a process is the same whether it occurs in one step or in several steps.
- **Lavoisier and Laplace Law**: reversing a thermochemical equation reverses the sign of $\Delta H$.

---

## Enthalpy of Solution ($\Delta_{\text{sol}}H^\ominus$)

When a solute dissolves in a solvent to form a solution, heat is either absorbed or evolved. The **enthalpy of solution** ($\Delta_{\text{sol}}H^\ominus$) is the change in enthalpy when $1\text{ mol}$ of a solute is dissolved in a specified quantity of solvent at a given temperature.

Because the heat change can vary slightly with concentration, enthalpy of solution is usually defined at **infinite dilution**: the enthalpy change when $1\text{ mol}$ of a substance is dissolved in such a large quantity of solvent that further dilution produces no further enthalpy change.

For example, dissolving $\text{KCl(s)}$ in excess water is endothermic, whereas dissolving $\text{CaCl}_2\text{(s)}$ is exothermic:

$$
\text{KCl(s)} + \text{aq.} \longrightarrow \text{KCl(aq)} \qquad \Delta_{\text{sol}}H = +18.6\text{ kJ mol}^{-1}
$$

$$
\text{CaCl}_2\text{(s)} + \text{aq.} \longrightarrow \text{CaCl}_2\text{(aq)} \qquad \Delta_{\text{sol}}H = -75.3\text{ kJ mol}^{-1}
$$

### Breaking Down the Dissolution Process

When an ionic solid $\text{AB(s)}$ dissolves in water, two things happen:
1. Ions leave their ordered positions in the crystal lattice and become free gaseous ions (requiring **lattice enthalpy**, $\Delta_{\text{lattice}}H^\ominus$).
2. Water molecules surround and stabilize these gaseous ions (releasing **hydration enthalpy**, $\Delta_{\text{hyd}}H^\ominus$).

```mermaid
flowchart LR
    A["AB(s)"] -->|"\u0394_sol H\u2296"| B["A+(aq) + B-(aq)"]
    A -->|"\u0394_lattice H\u2296 (Endothermic, +)"| C["A+(g) + B-(g)"]
    C -->|"\u0394_hyd H\u2296 (Exothermic, -)"| B
```

Applying Hess's law to this cycle gives the fundamental relation for the enthalpy of solution of an ionic compound $\text{AB(s)}$ in water:

$$
\Delta_{\text{sol}}H^\ominus = \Delta_{\text{lattice}}H^\ominus + \Delta_{\text{hyd}}H^\ominus
$$

For most ionic compounds, the energy required to break the crystal lattice outweighs the energy released during hydration, so $\Delta_{\text{sol}}H^\circ$ is **positive** (the dissolution process is endothermic). Because endothermic dissolution absorbs heat, the solubility of most ionic salts in water **increases with a rise in temperature**.

---

## Enthalpy of Hydration ($\Delta_{\text{hyd}}H$)

Many anhydrous salts can bind a fixed number of water molecules into their crystal structure to form a **hydrated salt**. The **enthalpy of hydration** ($\Delta_{\text{hyd}}H$) is the enthalpy change (evolved or absorbed) when $1\text{ mol}$ of an anhydrous salt combines with the required number of moles of water to form the specific hydrated salt.

Hydration is generally an **exothermic** change. For example, anhydrous copper(II) sulfate combines with five moles of water to form blue hydrated copper(II) sulfate crystals:

$$
\text{CuSO}_4\text{(s)} + 5\text{H}_2\text{O(l)} \longrightarrow \text{CuSO}_4.5\text{H}_2\text{O(s)} \qquad \Delta H_{\text{Hydration}} = -78.21\text{ kJ mol}^{-1}
$$

If you know the enthalpies of solution of both the anhydrous salt and the hydrated salt, you can calculate the enthalpy of hydration using Hess's law.

### Example 1: Enthalpy of Hydration of Anhydrous Copper(II) Sulfate

**Idea / Strategy:** Both the anhydrous salt $\text{CuSO}_4\text{(s)}$ and the hydrated salt $\text{CuSO}_4.5\text{H}_2\text{O(s)}$ dissolve in excess water to reach the exact same final state, $\text{CuSO}_4\text{(aq.)}$. Subtracting the second dissolution equation from the first cancels $\text{CuSO}_4\text{(aq.)}$ and leaves the hydration reaction.

Given:
- Equation (a): $\text{CuSO}_4\text{(s)} + \text{aq.} \longrightarrow \text{CuSO}_4\text{(aq.)}$, $\Delta_{\text{sol}}H_a = -66.50\text{ kJ}$
- Equation (b): $\text{CuSO}_4.5\text{H}_2\text{O(s)} + \text{aq.} \longrightarrow \text{CuSO}_4\text{(aq.)}$, $\Delta_{\text{sol}}H_b = +11.71\text{ kJ}$

Subtracting equation (b) from equation (a) gives:

$$
\text{CuSO}_4\text{(s)} + 5\text{H}_2\text{O(l)} \longrightarrow \text{CuSO}_4.5\text{H}_2\text{O(s)}
$$

$$
\Delta H_{\text{Hydration}} = \Delta_{\text{sol}}H_a - \Delta_{\text{sol}}H_b = -66.50\text{ kJ} - 11.71\text{ kJ} = -78.21\text{ kJ}
$$

### Example 2: Enthalpy of Precipitation of $\text{CaCO}_3$

**Idea / Strategy:** In infinitely dilute aqueous solutions, strong electrolytes are $100\%$ dissociated into ions. Cancel spectator ions to obtain the net ionic precipitation equation, then compute $\Delta H = \sum \Delta_f H^\circ_{\text{products}} - \sum \Delta_f H^\circ_{\text{reactants}}$.

**Problem:** Calculate the enthalpy change when infinitely dilute solutions of $\text{CaCl}_2$ and $\text{Na}_2\text{CO}_3$ are mixed. The standard enthalpies of formation ($\Delta_f H^\circ$) for $\text{Ca}^{2+}\text{(aq.)}$, $\text{CO}_3^{2-}\text{(aq.)}$, and $\text{CaCO}_3\text{(s)}$ are $-129.80$, $-161.65$, and $-288.5\text{ kcal mol}^{-1}$, respectively.

**Step 1: Write the molecular and full ionic equations.**

$$
\text{CaCl}_2\text{(aq.)} + \text{Na}_2\text{CO}_3\text{(aq.)} \longrightarrow \text{CaCO}_3\text{(s)} \downarrow + 2\text{NaCl(aq.)}
$$

Because the solutions are infinitely dilute, $100\%$ dissociation occurs:

$$
\text{Ca}^{2+}\text{(aq.)} + 2\text{Cl}^-\text{(aq.)} + 2\text{Na}^+\text{(aq.)} + \text{CO}_3^{2-}\text{(aq.)} \longrightarrow \text{CaCO}_3\text{(s)} \downarrow + 2\text{Na}^+\text{(aq.)} + 2\text{Cl}^-\text{(aq.)}
$$

**Step 2: Cancel spectator ions ($\text{Na}^+$ and $\text{Cl}^-$) to get the net ionic equation.**

$$
\text{Ca}^{2+}\text{(aq.)} + \text{CO}_3^{2-}\text{(aq.)} \longrightarrow \text{CaCO}_3\text{(s)}
$$

**Step 3: Calculate $\Delta H$ from the enthalpies of formation.**

$$
\Delta H = \Delta_f H^\circ(\text{CaCO}_3\text{(s)}) - \left[ \Delta_f H^\circ(\text{Ca}^{2+}\text{(aq.)}) + \Delta_f H^\circ(\text{CO}_3^{2-}\text{(aq.)}) \right]
$$

$$
\Delta H = -288.5 - (-129.80 - 161.65) = -288.5 + 291.45 = +2.95\text{ kcal}
$$

---

## Lattice Enthalpy ($\Delta_{\text{lattice}}H$)

The **lattice enthalpy** ($\Delta_{\text{lattice}}H$) of an ionic compound is the enthalpy change that occurs when **one mole of an ionic compound dissociates into its ions in the gaseous state** under conditions of constant temperature and pressure.

![3D ionic crystal lattice of sodium chloride dissociating into gaseous sodium and chloride ions](assets/lattice-enthalpy-nacl.webp)
*Figure: Dissociation of a three-dimensional NaCl ionic crystal lattice into separated gaseous Na+ and Cl- ions, illustrating lattice enthalpy.*

For sodium chloride, breaking $1\text{ mol}$ of solid $\text{Na}^+\text{Cl}^-\text{(s)}$ into gaseous $\text{Na}^+\text{(g)}$ and $\text{Cl}^-\text{(g)}$ ions requires $+788\text{ kJ mol}^{-1}$:

$$
\text{Na}^+\text{Cl}^-\text{(s)} \longrightarrow \text{Na}^+\text{(g)} + \text{Cl}^-\text{(g)} \qquad \Delta_{\text{lattice}}H = +788\text{ kJ mol}^{-1}
$$

Note on sign conventions: dissociating an ionic solid into gaseous ions is always **endothermic** ($\Delta_{\text{lattice}}H > 0$). Conversely, forming $1\text{ mol}$ of the solid crystalline lattice from its gaseous ions is **exothermic** ($\Delta H < 0$, e.g. $-788\text{ kJ mol}^{-1}$ for $\text{NaCl}$). Always check which direction a problem defines!

---

## Ionisation Enthalpy ($\Delta_i H$) and Electron Gain Enthalpy ($\Delta_{\text{eg}}H$)

Before constructing the Born-Haber cycle, we need two gas-phase atomic enthalpy terms:

- **Ionisation Enthalpy ($\Delta_i H$):** The enthalpy change when **one mole of gaseous atoms** is converted into gaseous cations by removing one mole of electrons from the ground state. For example:

$$
\text{Na(g)} \longrightarrow \text{Na}^+\text{(g)} + \text{e}^- \qquad \Delta_i H(\text{Na(g)})
$$

$$
\text{H(g)} \longrightarrow \text{H}^+\text{(g)} + \text{e}^- \qquad \Delta_i H(\text{H(g)})
$$

Ionisation enthalpy is related to ionisation energy ($\text{I.E.}$) by:

$$
\Delta_i H = \text{I.E.} + \frac{5}{2}RT
$$

- **Electron Gain Enthalpy ($\Delta_{\text{eg}}H$):** The enthalpy change when $1\text{ mol}$ of electrons is added to the valence shell of gaseous atoms, e.g. $\text{Cl(g)} + \text{e}^- \longrightarrow \text{Cl}^-\text{(g)}$. It is related to electron affinity ($E_a$) by:

$$
\Delta_{\text{eg}}H = -E_a - \frac{5}{2}RT
$$

---

## The Born-Haber Cycle

Because it is impossible to measure lattice enthalpies directly by experiment, they are determined indirectly using **Hess's law** through a thermochemical cycle called the **Born-Haber cycle**.

![Born-Haber thermochemical energy cycle diagram for lithium fluoride showing sublimation, dissociation, ionisation, electron gain, and lattice enthalpy steps](assets/born-haber-cycle-lif-svg.webp)
*Figure: Example Born-Haber cycle for LiF showing how formation enthalpy connects to sublimation, bond dissociation, ionisation, electron gain, and lattice enthalpy via Hess's law.*

Consider the formation of $1\text{ mol}$ of a solid ionic compound $\text{MX(s)}$ from its constituent elements in their standard states:

$$
\text{M(s)} + \frac{1}{2}\text{X}_2\text{(g)} \longrightarrow \text{MX(s)} \qquad \Delta_f H(\text{MX})
$$

Instead of going directly from $\text{M(s)} + \frac{1}{2}\text{X}_2\text{(g)}$ to $\text{MX(s)}$, we break the formation into five sequential steps:

```mermaid
flowchart TD
    A["M(s) + 1/2 X2(g)"] -->|"\u0394_f H(MX)"| F["MX(s)"]
    A -->|"Step 1: \u0394H1 (Sublimation) & Step 2: 1/2 \u0394H2 (Dissociation)"| B["M(g) + X(g)"]
    B -->|"Step 3: \u0394H3 (Ionisation) & Step 4: \u0394H4 (Electron Gain)"| C["M+(g) + X-(g)"]
    C -->|"Step 5: \u0394H5 (Lattice Formation)"| F
```

| Step | Process | Equation | Enthalpy Term |
| :--- | :--- | :--- | :--- |
| **Step 1** | Conversion of solid metal to gaseous atoms | $\text{M(s)} \longrightarrow \text{M(g)}$ | $\Delta H_1 = \text{Sublimation energy}$ |
| **Step 2** | Dissociation of $\text{X}_2$ molecules to $\text{X}$ atoms | $\text{X}_2\text{(g)} \longrightarrow 2\text{X(g)}$ (use $\frac{1}{2}$ mole) | $\frac{1}{2}\Delta H_2$ ($\Delta H_2 = \text{Dissociation energy}$) |
| **Step 3** | Gaseous metal atom loses an electron | $\text{M(g)} \longrightarrow \text{M}^+\text{(g)} + \text{e}^-$ | $\Delta H_3 = \text{Ionisation enthalpy}$ ($\Delta_i H$) |
| **Step 4** | Gaseous $\text{X}$ atom gains an electron | $\text{X(g)} + \text{e}^- \longrightarrow \text{X}^-\text{(g)}$ | $\Delta H_4 = \text{Electron gain enthalpy}$ ($\Delta_{\text{eg}}H$) |
| **Step 5** | Gaseous ions combine to form crystal lattice | $\text{M}^+\text{(g)} + \text{X}^-\text{(g)} \longrightarrow \text{MX(s)}$ | $\Delta H_5 = \text{Lattice enthalpy (formation)}$ |

Applying Hess's law around the cycle gives the **Born-Haber equation**:

$$
\Delta H_1 + \frac{1}{2}\Delta H_2 + \Delta H_3 + \Delta H_4 + \Delta H_5 = \Delta_f H(\text{MX})
$$

If any five of these quantities are known experimentally, the sixth (usually the lattice enthalpy $\Delta H_5$) can be solved algebraically.

### Example 3: Proton Affinity of $\text{NH}_3\text{(g)}$

**Idea / Strategy:** Write out the thermochemical equation for every piece of given data with its exact sign, identify the target equation $\text{NH}_3\text{(g)} + \text{H}^+\text{(g)} \longrightarrow \text{NH}_4^+\text{(g)}$, and combine the equations algebraically using Hess's law so all intermediate species cancel.

**Problem:** Calculate the proton affinity of $\text{NH}_3\text{(g)}$ from the following data (all in $\text{kJ mol}^{-1}$):
- $\Delta H_{\text{dissociation}}$ of $\text{H}_2\text{(g)} = 218$
- $\Delta H_{\text{formation}}$ of $\text{NH}_3\text{(g)} = -46$
- Lattice energy of $\text{NH}_4\text{Cl} = -683$
- Ionisation energy of $\text{H} = 1310$
- Electron affinity of $\text{Cl} = 348$
- Bond dissociation energy of $\text{Cl}_2\text{(g)} = 124$
- $\Delta H_{\text{formation}}$ of $\text{NH}_4\text{Cl(s)} = -314$

**Step 1: Define the target reaction.**
Proton affinity of $\text{NH}_3\text{(g)}$ is the enthalpy change for:

$$
\text{NH}_3\text{(g)} + \text{H}^+\text{(g)} \longrightarrow \text{NH}_4^+\text{(g)} \qquad \Delta H = ?
$$

**Step 2: Write each given thermochemical equation carefully.**
1. $\text{H}_2\text{(g)} \longrightarrow 2\text{H(g)}$; $\Delta H_1 = +218\text{ kJ mol}^{-1}$
2. $\frac{1}{2}\text{N}_2\text{(g)} + \frac{3}{2}\text{H}_2\text{(g)} \longrightarrow \text{NH}_3\text{(g)}$; $\Delta H_2 = -46\text{ kJ mol}^{-1}$
3. $\text{NH}_4\text{Cl(s)} \longrightarrow \text{NH}_4^+\text{(g)} + \text{Cl}^-\text{(g)}$; $\Delta H_3 = +683\text{ kJ mol}^{-1}$ (dissociation of lattice, opposite of $-683$)
4. $\text{H(g)} \longrightarrow \text{H}^+\text{(g)} + \text{e}^-$; $\Delta H_4 = +1310\text{ kJ mol}^{-1}$
5. $\text{Cl(g)} + \text{e}^- \longrightarrow \text{Cl}^-\text{(g)}$; $\Delta H_5 = -348\text{ kJ mol}^{-1}$ (exothermic electron gain)
6. $\text{Cl}_2\text{(g)} \longrightarrow 2\text{Cl(g)}$; $\Delta H_6 = +124\text{ kJ mol}^{-1}$
7. $\frac{1}{2}\text{N}_2\text{(g)} + 2\text{H}_2\text{(g)} + \frac{1}{2}\text{Cl}_2\text{(g)} \longrightarrow \text{NH}_4\text{Cl(s)}$; $\Delta H_7 = -314\text{ kJ mol}^{-1}$

**Step 3: Combine the equations to get the target equation.**
To place $\text{NH}_3\text{(g)}$ and $\text{H}^+\text{(g)}$ on the reactant side and $\text{NH}_4^+\text{(g)}$ on the product side while cancelling $\text{N}_2$, $\text{H}_2$, $\text{H}$, $\text{Cl}_2$, $\text{Cl}$, $\text{Cl}^-$, $\text{e}^-$, and $\text{NH}_4\text{Cl(s)}$:

$$
\Delta H = -\frac{1}{2}\Delta H_1 - \Delta H_2 + \Delta H_3 - \Delta H_4 - \Delta H_5 - \frac{1}{2}\Delta H_6 + \Delta H_7
$$

**Step 4: Substitute the values and compute.**

$$
\Delta H = -\frac{1}{2}(218) - (-46) + 683 - 1310 - (-348) - \frac{1}{2}(124) + (-314)
$$

$$
\Delta H = -109 + 46 + 683 - 1310 + 348 - 62 - 314 = -768\text{ kJ mol}^{-1}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Enthalpy of Solution | $\Delta_{\text{sol}}H^\ominus = \Delta_{\text{lattice}}H^\ominus + \Delta_{\text{hyd}}H^\ominus$ | Net enthalpy to dissolve $1\text{ mol}$ ionic solid at infinite dilution ($\text{kJ mol}^{-1}$) |
| Hydration Enthalpy (via Hess's Law) | $\Delta H_{\text{hyd}} = \Delta_{\text{sol}}H(\text{anhydrous}) - \Delta_{\text{sol}}H(\text{hydrated})$ | Enthalpy to form hydrated salt from $1\text{ mol}$ anhydrous salt ($\text{kJ mol}^{-1}$) |
| Ionisation Enthalpy | $\Delta_i H = \text{I.E.} + \frac{5}{2}RT$ | Enthalpy to remove $1\text{ mol}$ electrons from gaseous ground-state atoms ($\text{kJ mol}^{-1}$) |
| Electron Gain Enthalpy | $\Delta_{\text{eg}}H = -E_a - \frac{5}{2}RT$ | Enthalpy change when $1\text{ mol}$ electrons is added to gaseous atoms ($\text{kJ mol}^{-1}$) |
| Born-Haber Cycle ($\text{MX}$) | $\Delta_f H(\text{MX}) = \Delta H_1 + \frac{1}{2}\Delta H_2 + \Delta H_3 + \Delta H_4 + \Delta H_5$ | Relates formation enthalpy to sublimation, dissociation, $\Delta_i H$, $\Delta_{\text{eg}}H$, and lattice formation ($\text{kJ mol}^{-1}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting the $\frac{1}{2}$ factor on diatomic bond dissociation energy:**
   - **Wrong:** Adding full $\Delta H_2$ ($\text{X}_2\text{(g)} \longrightarrow 2\text{X(g)}$) when forming $1\text{ mol}$ of $\text{MX(s)}$.
   - **Right:** Forming $1\text{ mol}$ of $\text{MX(s)}$ requires only $1\text{ mol}$ of $\text{X(g)}$ atoms, so always use $\frac{1}{2}\Delta H_2$.
2. **Mixing up the sign of lattice enthalpy:**
   - **Wrong:** Using $+788\text{ kJ mol}^{-1}$ for Step 5 ($\text{Na}^+\text{(g)} + \text{Cl}^-\text{(g)} \longrightarrow \text{NaCl(s)}$) in the Born-Haber sum.
   - **Right:** Lattice dissociation ($\text{s} \longrightarrow \text{g ions}$) is $+788\text{ kJ mol}^{-1}$, whereas lattice formation ($\text{g ions} \longrightarrow \text{s}$) in Step 5 is $-788\text{ kJ mol}^{-1}$.
3. **Confusing electron affinity ($E_a$) sign with electron gain enthalpy ($\Delta_{\text{eg}}H$):**
   - **Wrong:** Plugging "Electron affinity of $\text{Cl} = 348\text{ kJ mol}^{-1}$" as $+348$ for $\text{Cl(g)} + \text{e}^- \longrightarrow \text{Cl}^-\text{(g)}$.
   - **Right:** Adding an electron to $\text{Cl(g)}$ is exothermic, so $\Delta H = -348\text{ kJ mol}^{-1}$.

---

## Quick Check (Try It Yourself)

1. For an ionic salt $\text{AB(s)}$, the lattice dissociation enthalpy is $\Delta_{\text{lattice}}H^\circ = +788\text{ kJ mol}^{-1}$ and the hydration enthalpy of its ions is $\Delta_{\text{hyd}}H^\circ = -784\text{ kJ mol}^{-1}$. Calculate $\Delta_{\text{sol}}H^\circ$ and state whether the solubility of $\text{AB(s)}$ in water will increase or decrease with rising temperature.

<details>
<summary>Show Answer & Explanation</summary>

Using $\Delta_{\text{sol}}H^\circ = \Delta_{\text{lattice}}H^\circ + \Delta_{\text{hyd}}H^\circ$:

$$
\Delta_{\text{sol}}H^\circ = +788\text{ kJ mol}^{-1} + (-784\text{ kJ mol}^{-1}) = +4\text{ kJ mol}^{-1}
$$

Because $\Delta_{\text{sol}}H^\circ$ is positive (endothermic), the solubility of $\text{AB(s)}$ in water **increases** with a rise in temperature.

</details>

2. The enthalpy of solution of an anhydrous salt $\text{MX}_2\text{(s)}$ is $-50\text{ kJ mol}^{-1}$, while the enthalpy of solution of its dihydrate $\text{MX}_2.2\text{H}_2\text{O(s)}$ is $+15\text{ kJ mol}^{-1}$. Calculate the enthalpy of hydration of $\text{MX}_2\text{(s)}$ to $\text{MX}_2.2\text{H}_2\text{O(s)}$.

<details>
<summary>Show Answer & Explanation</summary>

Subtract the dissolution equation of the hydrated salt from that of the anhydrous salt:

$$
\Delta H_{\text{hyd}} = \Delta_{\text{sol}}H(\text{MX}_2) - \Delta_{\text{sol}}H(\text{MX}_2.2\text{H}_2\text{O}) = -50 - (+15) = -65\text{ kJ mol}^{-1}
$$

</details>

3. In a Born-Haber cycle for $\text{NaCl(s)}$, you are given: $\Delta_f H(\text{NaCl}) = -411\text{ kJ mol}^{-1}$, sublimation enthalpy of $\text{Na(s)}$ ($\Delta H_1$) $= +108\text{ kJ mol}^{-1}$, dissociation enthalpy of $\text{Cl}_2\text{(g)}$ ($\Delta H_2$) $= +242\text{ kJ mol}^{-1}$, ionisation enthalpy of $\text{Na(g)}$ ($\Delta H_3$) $= +496\text{ kJ mol}^{-1}$, and electron gain enthalpy of $\text{Cl(g)}$ ($\Delta H_4$) $= -349\text{ kJ mol}^{-1}$. Calculate the lattice formation enthalpy ($\Delta H_5$).

<details>
<summary>Show Answer & Explanation</summary>

Using the Born-Haber cycle equation $\Delta_f H(\text{NaCl}) = \Delta H_1 + \frac{1}{2}\Delta H_2 + \Delta H_3 + \Delta H_4 + \Delta H_5$:

$$
-411 = 108 + \frac{1}{2}(242) + 496 + (-349) + \Delta H_5
$$

$$
-411 = 108 + 121 + 496 - 349 + \Delta H_5 = 376 + \Delta H_5
$$

$$
\Delta H_5 = -411 - 376 = -787\text{ kJ mol}^{-1}
$$

</details>

