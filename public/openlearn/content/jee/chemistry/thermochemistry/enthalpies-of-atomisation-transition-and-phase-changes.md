## Introduction

Why does boiling a pot of water take so much longer than melting a tray of ice cubes, and why does dry ice vanish straight into gas without leaving a puddle? Every time matter changes its physical state, rearranges its crystal structure, or breaks apart into individual gaseous atoms, energy is either absorbed or released at constant temperature and pressure. Understanding these enthalpy changes lets chemists and engineers design refrigeration cycles, calculate bond energies, and predict how much energy is needed to transform materials from one form to another.

Think of molecules in a substance like people in a crowded room. In a solid, everyone is standing shoulder-to-shoulder in assigned seats; loosening up so people can walk around (melting) takes a modest amount of energy. Sending everyone out the door into the open street (vaporising) takes far more energy because every connection must be broken. Taking it one step further breaking every molecule apart into completely isolated, individual atoms in the gas phase (atomisation) requires breaking the strong covalent bonds holding each molecule together.

Before diving in, you should be comfortable with:
- The definition of **enthalpy** ($H$) as a state function where the heat absorbed at constant pressure equals the enthalpy change ($q_P = \Delta H$).
- Writing balanced thermochemical equations with physical state symbols: `(s)` for solid, `(l)` for liquid, and `(g)` for gas.
- The sign convention for $\Delta H$: **positive ($\Delta H > 0$)** for endothermic processes (heat absorbed) and **negative ($\Delta H < 0$)** for exothermic processes (heat released).

---

## Enthalpy of Atomisation ($\Delta_a H$)

When you want to measure how strongly atoms are held together inside a molecule, the cleanest benchmark is to pull the entire molecule apart into completely separated, neutral atoms in the gas phase.

The **enthalpy of atomisation** ($\Delta_a H$) is defined as the enthalpy change when **one mole of a substance is completely dissociated into atoms in the gaseous state**, under conditions of constant temperature and pressure.

Because breaking chemical bonds or separating atoms from a condensed phase always requires an input of energy, **$\Delta_a H$ is always positive** ($\Delta_a H > 0$).

### Diatomic Molecules: The Simplest Case

Consider one mole of dihydrogen gas, $H_2(g)$, dissociating into gaseous hydrogen atoms:

$$
H_2(g) \longrightarrow 2H(g) \qquad \Delta_a H = +435.0\text{ kJ/mol}
$$

Notice that one mole of $H_2(g)$ contains only one mole of $H\text{–}H$ covalent bonds. Breaking that single type of bond produces two moles of gaseous $H$ atoms directly. Therefore, for any diatomic molecule (such as $H_2$, $Cl_2$, or $O_2$), the **enthalpy of atomisation is identical to the bond dissociation enthalpy**.

### Polyatomic Molecules: Breaking Multiple Bonds

Now consider methane, $CH_4(g)$, which has four $C\text{–}H$ bonds in each molecule. Completely atomising one mole of methane gas gives one mole of gaseous carbon atoms and four moles of gaseous hydrogen atoms:

$$
CH_4(g) \longrightarrow C(g) + 4H(g) \qquad \Delta_a H = +1665\text{ kJ/mol}
$$

Even though all four $C\text{–}H$ bonds in $CH_4$ are identical in bond length and symmetry, breaking them one at a time does not cost the exact same amount of energy at each step because the remaining molecular fragment changes after each $H$ atom leaves:

$$
CH_4(g) \longrightarrow CH_3(g) + H(g) \qquad \Delta_{\text{bond}}H^\ominus = +427\text{ kJ/mol}
$$

$$
CH_3(g) \longrightarrow CH_2(g) + H(g) \qquad \Delta_{\text{bond}}H^\ominus = +439\text{ kJ/mol}
$$

$$
CH_2(g) \longrightarrow CH(g) + H(g) \qquad \Delta_{\text{bond}}H^\ominus = +452\text{ kJ/mol}
$$

$$
CH(g) \longrightarrow C(g) + H(g) \qquad \Delta_{\text{bond}}H^\ominus = +347\text{ kJ/mol}
$$

Adding these four steps together gives the overall enthalpy of atomisation ($427 + 439 + 452 + 347 = 1665\text{ kJ/mol}$). Because the four individual steps differ slightly, chemists define the **mean bond enthalpy** of the $C\text{–}H$ bond in methane as one-fourth of its enthalpy of atomisation:

$$
\Delta_{C\text{–}H}H^\ominus = \frac{1}{4}\Delta_a H^\ominus = \frac{1665\text{ kJ/mol}}{4} = 416.25\text{ kJ/mol} \approx 416\text{ kJ/mol}
$$

---

## Enthalpy of Allotropic Transition ($\Delta_{trs} H$)

Many elements can exist in more than one structural form in the same physical state these different forms are called **allotropes**. For example, solid carbon exists as soft, black **graphite** (made of flat hexagonal sheets) and as hard, transparent **diamond** (a 3D tetrahedral network).

![Crystal structures of carbon allotropes including diamond and graphite](assets/carbon-allotropes.webp)
*Figure: Structural comparison of carbon allotropes such as diamond (3D tetrahedral network) and graphite (layered hexagonal sheets).*

The **enthalpy of transition** ($\Delta_{trs} H$), also called the **enthalpy of allotropic form**, is the enthalpy change when **one mole of one allotropic form changes into another** under conditions of constant temperature and pressure.

For the conversion of graphite into diamond:

$$
C(\text{graphite}) \longrightarrow C(\text{diamond}) \qquad \Delta_{trs} H = +1.90\text{ kJ/mol}
$$

Because $\Delta_{trs} H$ is positive ($+1.90\text{ kJ/mol}$), diamond sits slightly higher in enthalpy than graphite. That small positive value tells us graphite is the slightly lower-enthalpy, reference form of carbon at standard conditions, and converting graphite to diamond absorbs $1.90\text{ kJ}$ per mole of carbon.

---

## Enthalpy Changes During Phase Transformations

Matter can also change between **solid**, **liquid**, and **gas** phases without any chemical bonds breaking or new substances forming. At a given pressure, each phase transformation occurs at a **constant temperature** (the melting point, boiling point, or sublimation temperature).

![Diagram of phase transitions between solid, liquid, and gas showing melting, vaporization, sublimation, freezing, condensation, and deposition](content/jee/chemistry/chemical-equilibrium/assets/phase-changes.webp)
*Figure: Overview of phase transitions between solid, liquid, and gas phases and how enthalpy increases from solid to liquid to gas.*

```mermaid
flowchart LR
    S["Solid"] -->|"+Δ_fus H (Fusion / Melting)"| L["Liquid"]
    L -->|"+Δ_vap H (Vaporisation)"| G["Gas"]
    S -->|"+Δ_sub H (Sublimation)"| G
```

### Enthalpy of Fusion ($\Delta_{fus} H$)

The **enthalpy of fusion** ($\Delta_{fus} H$) is the enthalpy change that accompanies the **melting of one mole of a solid substance** at constant temperature (its melting point) and constant pressure.

For ice melting into liquid water:

$$
H_2O(s) \longrightarrow H_2O(l) \qquad \Delta_{fus} H = +6.00\text{ kJ/mol}
$$

Energy is absorbed to overcome part of the rigid intermolecular forces holding the crystal lattice together so the molecules can slide past one another.

### Enthalpy of Vaporisation ($\Delta_{vap} H$)

The **enthalpy of vaporisation** ($\Delta_{vap} H$) is the enthalpy change required to **vaporise one mole of a liquid substance** at constant temperature (its boiling point) and constant pressure.

For liquid water turning into steam:

$$
H_2O(l) \longrightarrow H_2O(g) \qquad \Delta_{vap} H = +40.79\text{ kJ/mol}
$$

Notice that $\Delta_{vap} H$ ($+40.79\text{ kJ/mol}$) is nearly seven times larger than $\Delta_{fus} H$ ($+6.00\text{ kJ/mol}$). During melting, molecules stay close together in the liquid phase; during vaporisation, they must completely escape one another's attractions and expand into a gas.

### Enthalpy of Sublimation ($\Delta_{sub} H$)

Some solids like dry ice, $CO_2(s)$ skip the liquid phase altogether at atmospheric pressure and pass straight into the gas phase.

The **enthalpy of sublimation** ($\Delta_{sub} H$) is the enthalpy change to **sublime one mole of a solid substance** directly into gas at constant temperature (its sublimation temperature) and constant pressure.

For solid carbon dioxide (dry ice):

$$
CO_2(s) \longrightarrow CO_2(g) \qquad \Delta_{sub} H = +25.2\text{ kJ/mol}
$$

### Connecting the Three Phase Changes

Because enthalpy ($H$) is a **state function**, the total enthalpy change between solid and gas depends only on the initial and final states, not on whether the substance goes directly from solid to gas or stops at the liquid phase along the way (assuming the comparison is made at the same temperature and pressure):

$$
\Delta_{sub} H = \Delta_{fus} H + \Delta_{vap} H
$$

Additionally, if you reverse any phase transformation freezing a liquid, condensing a gas, or depositing a gas straight to a solid the **magnitude stays the same and the sign flips to negative** (exothermic).

| Process | Equation Example | Enthalpy Symbol | Standard Value ($\text{kJ/mol}$) | Heat Direction |
| :--- | :--- | :--- | :--- | :--- |
| Atomisation (diatomic) | $H_2(g) \longrightarrow 2H(g)$ | $\Delta_a H$ | $+435.0$ | Endothermic |
| Atomisation (polyatomic) | $CH_4(g) \longrightarrow C(g) + 4H(g)$ | $\Delta_a H$ | $+1665$ | Endothermic |
| Allotropic Transition | $C(\text{graphite}) \longrightarrow C(\text{diamond})$ | $\Delta_{trs} H$ | $+1.90$ | Endothermic |
| Fusion (Melting) | $H_2O(s) \longrightarrow H_2O(l)$ | $\Delta_{fus} H$ | $+6.00$ | Endothermic |
| Vaporisation (Boiling) | $H_2O(l) \longrightarrow H_2O(g)$ | $\Delta_{vap} H$ | $+40.79$ | Endothermic |
| Sublimation | $CO_2(s) \longrightarrow CO_2(g)$ | $\Delta_{sub} H$ | $+25.2$ | Endothermic |

---

## Worked Examples

### Example 1: Scaling Enthalpy of Atomisation by Moles

Calculate the enthalpy change when $0.50\text{ mol}$ of $H_2(g)$ is completely dissociated into gaseous hydrogen atoms at constant temperature and pressure. Given $\Delta_a H$ for $H_2(g)$ is $435.0\text{ kJ/mol}$.

**Idea / Strategy:** Enthalpy is an extensive property, so it scales directly with the number of moles dissociated.

1. Write the balanced thermochemical equation for $1\text{ mol}$ of $H_2(g)$:

$$
H_2(g) \longrightarrow 2H(g) \qquad \Delta_a H = +435.0\text{ kJ/mol}
$$

2. Multiply the molar enthalpy of atomisation by the given number of moles ($n = 0.50\text{ mol}$):

$$
\Delta H = n \times \Delta_a H = 0.50\text{ mol} \times 435.0\text{ kJ/mol} = +217.5\text{ kJ}
$$

Thus, $+217.5\text{ kJ}$ of heat is absorbed.

### Example 2: Finding $\Delta_{trs} H$ Indirectly from Combustion Data

Direct conversion of graphite to diamond requires extreme pressure and temperature, making direct calorimetry difficult. Instead, we can burn each allotrope in excess oxygen:

$$
C(\text{graphite}) + O_2(g) \longrightarrow CO_2(g) \qquad \Delta H_1 = -393.51\text{ kJ/mol}
$$

$$
C(\text{diamond}) + O_2(g) \longrightarrow CO_2(g) \qquad \Delta H_2 = -395.41\text{ kJ/mol}
$$

Use these values to find $\Delta_{trs} H$ for $C(\text{graphite}) \longrightarrow C(\text{diamond})$.

**Idea / Strategy:** Because enthalpy is a state function, we can reverse the second equation and add it to the first so that $O_2(g)$ and $CO_2(g)$ cancel out.

1. Keep the graphite combustion equation as written:

$$
C(\text{graphite}) + O_2(g) \longrightarrow CO_2(g) \qquad \Delta H_1 = -393.51\text{ kJ/mol}
$$

2. Reverse the diamond combustion equation (which flips the sign of $\Delta H_2$):

$$
CO_2(g) \longrightarrow C(\text{diamond}) + O_2(g) \qquad -\Delta H_2 = +395.41\text{ kJ/mol}
$$

3. Add the two equations and their enthalpy changes:

$$
C(\text{graphite}) \longrightarrow C(\text{diamond})
$$

$$
\Delta_{trs} H = \Delta H_1 + (-\Delta H_2) = -393.51 + 395.41 = +1.90\text{ kJ/mol}
$$

### Example 3: Mass-to-Moles Calculation for Phase Changes

How much heat is absorbed when $22.0\text{ g}$ of solid dry ice, $CO_2(s)$, sublimes completely into $CO_2(g)$ at constant temperature and pressure? (Molar mass of $CO_2 = 44.0\text{ g/mol}$; $\Delta_{sub} H = +25.2\text{ kJ/mol}$.)

**Idea / Strategy:** Convert the given mass of $CO_2$ into moles first, then multiply by $\Delta_{sub} H$.

1. Calculate the number of moles of $CO_2$:

$$
n = \frac{\text{mass}}{\text{molar mass}} = \frac{22.0\text{ g}}{44.0\text{ g/mol}} = 0.500\text{ mol}
$$

2. Multiply by the molar enthalpy of sublimation:

$$
\Delta H = n \times \Delta_{sub} H = 0.500\text{ mol} \times (+25.2\text{ kJ/mol}) = +12.6\text{ kJ}
$$

### Example 4: Reversing a Phase Transformation

Calculate the enthalpy change when $36.0\text{ g}$ of steam, $H_2O(g)$, condenses into liquid water, $H_2O(l)$, at its boiling point and constant pressure. (Molar mass of $H_2O = 18.0\text{ g/mol}$; $\Delta_{vap} H = +40.79\text{ kJ/mol}$.)

**Idea / Strategy:** Condensation is the exact reverse of vaporisation, so $\Delta_{\text{cond}} H = -\Delta_{vap} H$.

1. Find the number of moles of $H_2O$:

$$
n = \frac{36.0\text{ g}}{18.0\text{ g/mol}} = 2.00\text{ mol}
$$

2. Flip the sign of $\Delta_{vap} H$ for condensation:

$$
\Delta_{\text{cond}} H = -\Delta_{vap} H = -40.79\text{ kJ/mol}
$$

3. Multiply by $2.00\text{ mol}$:

$$
\Delta H = 2.00\text{ mol} \times (-40.79\text{ kJ/mol}) = -81.58\text{ kJ}
$$

Here, $81.58\text{ kJ}$ of heat is released to the surroundings.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Enthalpy of Atomisation | $\Delta_a H$ (for $1\text{ mol} \longrightarrow \text{gaseous atoms}$) | Energy to break $1\text{ mol}$ into gaseous atoms ($\text{kJ/mol}$, always $> 0$) |
| Mean Bond Enthalpy (for $CH_4$) | $\Delta_{C\text{–}H}H^\ominus = \frac{1}{4}\Delta_a H^\ominus$ | Average bond energy per $C\text{–}H$ bond in methane ($\text{kJ/mol}$) |
| Enthalpy of Transition | $\Delta_{trs} H$ (allotrope A $\longrightarrow$ allotrope B) | Enthalpy change per mole between allotropes at constant $T, P$ ($\text{kJ/mol}$) |
| Enthalpy of Fusion | $\Delta_{fus} H$ ($s \longrightarrow l$) | Heat absorbed to melt $1\text{ mol}$ solid at melting point ($\text{kJ/mol}$) |
| Enthalpy of Vaporisation | $\Delta_{vap} H$ ($l \longrightarrow g$) | Heat absorbed to vaporise $1\text{ mol}$ liquid at boiling point ($\text{kJ/mol}$) |
| Enthalpy of Sublimation | $\Delta_{sub} H$ ($s \longrightarrow g$) | Heat absorbed to sublime $1\text{ mol}$ solid at sublimation point ($\text{kJ/mol}$) |
| Sublimation Relation | $\Delta_{sub} H = \Delta_{fus} H + \Delta_{vap} H$ | State-function link at identical $T$ and $P$ ($\text{kJ/mol}$) |

---

## Common Mistakes and JEE Traps

1. **Confusing atomisation of polyatomic molecules with a single bond dissociation:**
   - **Wrong:** Thinking $\Delta_a H$ of $CH_4(g)$ ($1665\text{ kJ/mol}$) is the energy of one $C\text{–}H$ bond.
   - **Right:** $\Delta_a H$ breaks **all four** $C\text{–}H$ bonds to form $C(g) + 4H(g)$. You must divide by $4$ to get the mean $C\text{–}H$ bond enthalpy ($416.25\text{ kJ/mol}$).

2. **Forgetting to flip the sign for reverse phase changes:**
   - **Wrong:** Using $+40.79\text{ kJ/mol}$ when steam condenses to liquid water, or $+6.00\text{ kJ/mol}$ when liquid water freezes.
   - **Right:** Fusion, vaporisation, and sublimation are endothermic ($+$), whereas freezing, condensation, and deposition are exothermic ($-$).

3. **Assuming $\Delta_{fus} H$ and $\Delta_{vap} H$ are similar in size:**
   - **Wrong:** Estimating that melting and boiling require roughly the same amount of heat per mole.
   - **Right:** $\Delta_{vap} H$ is much larger than $\Delta_{fus} H$ (for water, $40.79\text{ kJ/mol}$ vs. $6.00\text{ kJ/mol}$) because vaporisation completely separates molecules into the gas phase.

4. **Using the wrong allotrope sign in $\Delta_{trs} H$:**
   - **Wrong:** Writing $C(\text{diamond}) \longrightarrow C(\text{graphite})$ with $\Delta_{trs} H = +1.90\text{ kJ/mol}$.
   - **Right:** $C(\text{graphite}) \longrightarrow C(\text{diamond})$ has $\Delta_{trs} H = +1.90\text{ kJ/mol}$; reversing the direction to form graphite gives $-1.90\text{ kJ/mol}$.

---

## Quick Check (Try It Yourself)

1. Why is the enthalpy of atomisation ($\Delta_a H$) always positive for every substance, and for which class of molecules is $\Delta_a H$ equal to the bond dissociation enthalpy?

<details>
<summary>Show Answer & Explanation</summary>

$\Delta_a H$ is always positive because energy must be supplied to break all attractive forces and chemical bonds in one mole of a substance to produce isolated gaseous atoms. It is equal to the bond dissociation enthalpy for **diatomic molecules** (such as $H_2(g) \longrightarrow 2H(g)$, $\Delta_a H = 435.0\text{ kJ/mol}$), because breaking one mole of that single bond directly yields the gaseous atoms.

</details>

2. Using $\Delta_{fus} H = +6.00\text{ kJ/mol}$ and $\Delta_{vap} H = +40.79\text{ kJ/mol}$ for water, how much heat is released when $3.00\text{ mol}$ of liquid water freezes to ice at $0^\circ\text{C}$ and $1\text{ atm}$?

<details>
<summary>Show Answer & Explanation</summary>

Freezing is the reverse of fusion, so $\Delta_{\text{freeze}} H = -\Delta_{fus} H = -6.00\text{ kJ/mol}$. For $3.00\text{ mol}$ of water:

$$
\Delta H = 3.00\text{ mol} \times (-6.00\text{ kJ/mol}) = -18.0\text{ kJ}
$$

So $18.0\text{ kJ}$ of heat is released.

</details>

3. If the enthalpy of transition for $C(\text{graphite}) \longrightarrow C(\text{diamond})$ is $+1.90\text{ kJ/mol}$, what is the enthalpy change when $24.0\text{ g}$ of diamond converts into graphite at constant temperature and pressure? (Molar mass of $C = 12.0\text{ g/mol}$.)

<details>
<summary>Show Answer & Explanation</summary>

First, find the moles of carbon:

$$
n = \frac{24.0\text{ g}}{12.0\text{ g/mol}} = 2.00\text{ mol}
$$

Reversing the transition $C(\text{diamond}) \longrightarrow C(\text{graphite})$ flips the sign to $-1.90\text{ kJ/mol}$. Multiplying by $2.00\text{ mol}$:

$$
\Delta H = 2.00\text{ mol} \times (-1.90\text{ kJ/mol}) = -3.80\text{ kJ}
$$

</details>

