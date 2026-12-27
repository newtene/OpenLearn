## Introduction

Every chemical reaction is fundamentally a story of breaking old bonds and building new ones. Whether a fuel burns in an engine or a plant builds glucose from carbon dioxide and water, the overall heat absorbed or released depends on the energy cost of snapping existing bonds apart versus the energy payoff when new bonds snap together.

Think of chemical bonds like LEGO bricks snapped together. Pulling two bricks apart always takes effort from your hands, whereas snapping two bricks firmly into place releases a satisfying click of stability. In the same way, **breaking a chemical bond always requires energy** (endothermic, $\Delta H > 0$), and **forming a chemical bond always releases energy** (exothermic, $\Delta H < 0$).

Before diving in, make sure you are comfortable with two foundational ideas:
- **Enthalpy of reaction ($\Delta_r H$)** and standard conditions ($\Delta H^\ominus$).
- **Hess's Law**, which states that the total enthalpy change of a reaction is the same whether it occurs in one step or several steps.

---

## Bond Dissociation Enthalpy vs. Mean Bond Enthalpy

To connect the energy of individual chemical bonds to the enthalpy of a whole reaction, thermodynamics uses two distinct terms: **bond dissociation enthalpy** and **mean bond enthalpy**.

### Diatomic Molecules: Bond Dissociation vs. Atomization

Let us start with the simplest possible molecule: a diatomic gas such as dihydrogen, $\text{H}_2(g)$, which has only one covalent bond ($\text{H–H}$). When we break one mole of $\text{H–H}$ bonds in the gas phase to form separated gaseous hydrogen atoms, the process is:

![Potential energy curve of a hydrogen molecule as a function of internuclear distance](assets/hydrogen-molecule-potential.webp)
*Figure: Potential energy graph for the hydrogen molecule (H2), illustrating the stable bond energy minimum and the energy required to separate the two bonded hydrogen atoms.*

$$
\text{H}_2(g) \rightarrow 2\text{H}(g) \qquad \Delta_{\text{H–H}} H^\ominus = 435.0\text{ kJ mol}^{-1}
$$

**Bond dissociation enthalpy** is the change in enthalpy when one mole of covalent bonds of a gaseous covalent compound is broken to form products in the gas phase.

Notice that for $\text{H}_2(g)$, breaking that single $\text{H–H}$ bond completely separates the molecule into its constituent gaseous atoms. Therefore, for **all diatomic molecules**, the bond dissociation enthalpy is identical to the **enthalpy of atomization** ($\Delta_a H^\ominus$).

Here are the bond dissociation enthalpies (and atomization enthalpies) for common diatomic molecules:

| Diatomic Reaction | Bond Broken | Bond Dissociation Enthalpy ($\Delta_{\text{bond}} H^\ominus$) | Enthalpy of Atomization ($\Delta_a H^\ominus$) |
| :--- | :--- | :--- | :--- |
| $\text{H}_2(g) \rightarrow 2\text{H}(g)$ | $\text{H–H}$ | $+435.0\text{ kJ mol}^{-1}$ | $+435.0\text{ kJ mol}^{-1}$ |
| $\text{Cl}_2(g) \rightarrow 2\text{Cl}(g)$ | $\text{Cl–Cl}$ | $+242\text{ kJ mol}^{-1}$ | $+242\text{ kJ mol}^{-1}$ |
| $\text{O}_2(g) \rightarrow 2\text{O}(g)$ | $\text{O=O}$ | $+428\text{ kJ mol}^{-1}$ | $+428\text{ kJ mol}^{-1}$ |

### Polyatomic Molecules: Stepwise Dissociation and Mean Bond Enthalpy

In a polyatomic molecule one with more than two atoms things are more nuanced. Consider methane, $\text{CH}_4(g)$, which has four $\text{C–H}$ bonds. In the intact $\text{CH}_4$ molecule, all four $\text{C–H}$ bonds are completely identical in bond length and energy.

However, if you pull off the four hydrogen atoms one by one, each step leaves behind a different fragment ($\text{CH}_3$, then $\text{CH}_2$, then $\text{CH}$), so the chemical environment changes at every step. As a result, the individual bond dissociation enthalpies for each successive step are different:

$$
\text{CH}_4(g) \rightarrow \text{CH}_3(g) + \text{H}(g) \qquad \Delta_{\text{bond}} H^\ominus = +427\text{ kJ mol}^{-1}
$$

$$
\text{CH}_3(g) \rightarrow \text{CH}_2(g) + \text{H}(g) \qquad \Delta_{\text{bond}} H^\ominus = +439\text{ kJ mol}^{-1}
$$

$$
\text{CH}_2(g) \rightarrow \text{CH}(g) + \text{H}(g) \qquad \Delta_{\text{bond}} H^\ominus = +452\text{ kJ mol}^{-1}
$$

$$
\text{CH}(g) \rightarrow \text{C}(g) + \text{H}(g) \qquad \Delta_{\text{bond}} H^\ominus = +347\text{ kJ mol}^{-1}
$$

Adding these four stepwise equations together gives the overall atomization reaction of methane:

$$
\text{CH}_4(g) \rightarrow \text{C}(g) + 4\text{H}(g) \qquad \Delta_a H^\ominus = 427 + 439 + 452 + 347 = +1665\text{ kJ mol}^{-1}
$$

Because the four individual steps have different values, we define the **mean bond enthalpy** of the $\text{C–H}$ bond as the average energy required to break one mole of $\text{C–H}$ bonds across all four steps:

$$
\Delta_{\text{C–H}} H^\ominus = \frac{1}{4}\left(\Delta_a H^\ominus\right) = \frac{1}{4}\left(1665\text{ kJ mol}^{-1}\right) = 416\text{ kJ mol}^{-1}
$$

It is important to note that mean $\text{C–H}$ bond enthalpies vary slightly from one compound to another for example, in $\text{CH}_3\text{CH}_2\text{Cl}$ or $\text{CH}_3\text{NO}_2$ because neighboring atoms subtly affect bond strength, although the difference is not very large. Using Hess's law, such bond enthalpies can be calculated for any compound.

---

## Calculating Reaction Enthalpy from Mean Bond Enthalpies

Suppose we want to find the enthalpy change ($\Delta_r H$) for a reaction occurring entirely in the gas phase:

$$
\text{Reactants (R, }g\text{)} \rightarrow \text{Products (P, }g\text{)}
$$

Imagine taking a detour through a "cloud of free gaseous atoms" $\text{A}(g)$, just like taking apart one LEGO model completely into loose bricks before building a new model:

```mermaid
flowchart LR
    R["Reactants: R(g)"] -->|"Step 1: Break all reactant bonds\n+ Σ Δ_bond H(Reactants)"| A["Gaseous Atoms: A(g)"]
    A -->|"Step 2: Form all product bonds\n− Σ Δ_bond H(Products)"| P["Products: P(g)"]
    R -->|"Direct Reaction: Δ_r H"| P
```

Let us derive the formula step by step using enthalpy levels:
- Breaking all bonds in the gaseous reactants $\text{R}(g)$ to form gaseous atoms $\text{A}(g)$ absorbs energy:
  

$$
\sum \Delta_{\text{bond}} H_R = H_A - H_R
$$

- Breaking all bonds in the gaseous products $\text{P}(g)$ to form the same gaseous atoms $\text{A}(g)$ would absorb:
  

$$
\sum \Delta_{\text{bond}} H_P = H_A - H_P
$$

Subtracting the second expression from the first gives the reaction enthalpy $\Delta_r H = H_P - H_R$:

$$
\Delta_r H = \sum \Delta_{\text{bond}} H(\text{Reactants}) - \sum \Delta_{\text{bond}} H(\text{Products})
$$

### Handling Non-Gaseous Components

Bond enthalpies are strictly defined for **gaseous** covalent species. Therefore, if the physical state of any reactant or product is **not gaseous** (for example, a solid like $\text{C}(s)$ or a liquid), you **must first convert it into gaseous atoms** (using its enthalpy of atomization, sublimation, or vaporization) before applying bond enthalpies.

---

## Theoretical vs. Experimental Enthalpy: Resonance, Hyperconjugation, and Strain Energy

When we calculate a reaction enthalpy using mean bond enthalpies, we obtain a **theoretical** value, $\Delta_r H_{\text{theo}}$, because we used average bond energies rather than the exact bond dissociation enthalpies of those specific molecules.

For most simple molecules, $\Delta_r H_{\text{theo}}$ is very close to the experimentally measured reaction enthalpy, $\Delta_r H_{\text{exp}}$. However, if a reactant or product is unusually stabilized or destabilized by structural or electronic effects such as **resonance**, **hyperconjugation**, or **ring/angle strain** the experimental enthalpy differs significantly from the theoretical prediction.

This difference is called the **effect energy** ($\Delta H_{\text{effect}}$), such as **resonance energy** or **strain energy**, and is given by:

$$
\Delta H_{\text{effect}} = \Delta_r H_{\text{exp}} - \Delta_r H_{\text{theo}}
$$

Intuitively, if a molecule is extra stable due to resonance, it sits at a lower enthalpy than the localized Lewis structure predicts, creating a measurable gap between $\Delta_r H_{\text{exp}}$ and $\Delta_r H_{\text{theo}}$. Conversely, if a molecule suffers from strain, it sits at a higher enthalpy (less stable) than predicted by mean bond enthalpies.

---

## Progressive Worked Examples

### Example 1: Mean Bond Enthalpy of Methane

Given the four successive bond dissociation enthalpies of methane ($\text{CH}_4$):
- $\text{CH}_4(g) \rightarrow \text{CH}_3(g) + \text{H}(g)$, $\Delta H^\ominus = +427\text{ kJ mol}^{-1}$
- $\text{CH}_3(g) \rightarrow \text{CH}_2(g) + \text{H}(g)$, $\Delta H^\ominus = +439\text{ kJ mol}^{-1}$
- $\text{CH}_2(g) \rightarrow \text{CH}(g) + \text{H}(g)$, $\Delta H^\ominus = +452\text{ kJ mol}^{-1}$
- $\text{CH}(g) \rightarrow \text{C}(g) + \text{H}(g)$, $\Delta H^\ominus = +347\text{ kJ mol}^{-1}$

Calculate the enthalpy of atomization of methane and the mean $\text{C–H}$ bond enthalpy.

**Idea / Strategy:** Add the four sequential bond-breaking steps via Hess's law to find the total enthalpy of atomization $\Delta_a H^\ominus$, then divide by $4$ (the number of $\text{C–H}$ bonds broken) to obtain the mean $\text{C–H}$ bond enthalpy.

**Step 1: Find the enthalpy of atomization ($\Delta_a H^\ominus$).**

$$
\Delta_a H^\ominus = 427 + 439 + 452 + 347 = 1665\text{ kJ mol}^{-1}
$$

**Step 2: Divide by the number of $\text{C–H}$ bonds.**

$$
\Delta_{\text{C–H}} H^\ominus = \frac{1665\text{ kJ mol}^{-1}}{4} = 416\text{ kJ mol}^{-1}
$$

### Example 2: Enthalpy of Formation of Propane from Bond Energies and Atomization Enthalpies

If $E_{\text{C–C}}$ is $344\text{ kJ mol}^{-1}$ and $E_{\text{C–H}}$ is $415\text{ kJ mol}^{-1}$, calculate the enthalpy of formation of propane, $\text{C}_3\text{H}_8(g)$. The enthalpies of atomization of $\text{C}(s)$ and $\text{H}_2(g)$ are $716\text{ kJ mol}^{-1}$ and $433\text{ kJ mol}^{-1}$, respectively.

**Idea / Strategy:** Write the balanced formation equation for $1\text{ mol}$ of propane from its elements in their reference states: $3\text{C}(s) + 4\text{H}_2(g) \rightarrow \text{C}_3\text{H}_8(g)$. Because $\text{C}(s)$ is a solid, first convert all reactants into gaseous atoms using their enthalpies of atomization (energy absorbed), then form the $2$ $\text{C–C}$ bonds and $8$ $\text{C–H}$ bonds of propane (energy released).

**Step 1: Atomize the reactants into gaseous atoms.**

For $3\text{ mol}$ of solid carbon:

$$
3\text{C}(s) \rightarrow 3\text{C}(g) \qquad \Delta H_1 = 3 \times 716 = +2148\text{ kJ}
$$

For $4\text{ mol}$ of dihydrogen gas:

$$
4\text{H}_2(g) \rightarrow 8\text{H}(g) \qquad \Delta H_2 = 4 \times 433 = +1732\text{ kJ}
$$

**Step 2: Form the bonds in $1\text{ mol}$ of propane ($\text{CH}_3\text{–CH}_2\text{–CH}_3$).**

Propane contains $2$ $\text{C–C}$ single bonds and $8$ $\text{C–H}$ single bonds. Forming bonds releases energy (negative sign):

$$
2E_{\text{C–C}} = 2 \times (-344) = -688\text{ kJ}
$$

$$
8E_{\text{C–H}} = 8 \times (-415) = -3320\text{ kJ}
$$

**Step 3: Sum all enthalpy changes.**

$$
3\text{C}(s) + 4\text{H}_2(g) \rightarrow \text{C}_3\text{H}_8(g)
$$

$$
\Delta_f H = 2148 + 1732 - 688 - 3320 = -128\text{ kJ mol}^{-1}
$$

### Example 3: Determining Effect Energy from Theoretical and Experimental Enthalpies

Suppose a gaseous reaction has a theoretical enthalpy change calculated from mean bond enthalpies of $\Delta_r H_{\text{theo}} = -240\text{ kJ mol}^{-1}$, while the experimentally measured enthalpy change is $\Delta_r H_{\text{exp}} = -390\text{ kJ mol}^{-1}$. Calculate $\Delta H_{\text{effect}}$.

**Idea / Strategy:** Apply the definition $\Delta H_{\text{effect}} = \Delta_r H_{\text{exp}} - \Delta_r H_{\text{theo}}$ directly, keeping careful track of the negative signs.

**Step 1: Substitute the given values.**

$$
\Delta H_{\text{effect}} = (-390\text{ kJ mol}^{-1}) - (-240\text{ kJ mol}^{-1})
$$

**Step 2: Compute the difference.**

$$
\Delta H_{\text{effect}} = -390 + 240 = -150\text{ kJ mol}^{-1}
$$

The large discrepancy of $-150\text{ kJ mol}^{-1}$ indicates significant stabilization or destabilization (such as resonance, hyperconjugation, or strain) in the reaction components.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Mean bond enthalpy (in $\text{CH}_4$) | $\Delta_{\text{C–H}} H^\ominus = \frac{1}{4}\Delta_a H^\ominus$ | Average enthalpy to break $1\text{ mol}$ of $\text{C–H}$ bonds ($\text{kJ mol}^{-1}$) |
| Reaction enthalpy (gaseous) | $\Delta_r H = \sum \Delta_{\text{bond}} H(\text{Reactants}) - \sum \Delta_{\text{bond}} H(\text{Products})$ | Enthalpy change for gaseous reaction ($\text{kJ}$ or $\text{kJ mol}^{-1}$) |
| Effect energy (resonance, strain, etc.) | $\Delta H_{\text{effect}} = \Delta_r H_{\text{exp}} - \Delta_r H_{\text{theo}}$ | Difference between experimental and mean-bond-enthalpy values ($\text{kJ mol}^{-1}$) |

---

## Common Mistakes and JEE Traps

1. **Reversing Products and Reactants in the Bond Enthalpy Formula**
   - **Wrong:** Using $\sum \Delta_{\text{bond}} H(\text{Products}) - \sum \Delta_{\text{bond}} H(\text{Reactants})$ by confusing it with the enthalpy of formation formula.
   - **Right:** Always use $\Delta_r H = \sum \Delta_{\text{bond}} H(\text{Reactants}) - \sum \Delta_{\text{bond}} H(\text{Products})$, because breaking reactant bonds absorbs energy ($+$) and forming product bonds releases energy ($-$).

2. **Forgetting to Atomize Non-Gaseous Elements or Compounds**
   - **Wrong:** Plugging solid carbon $\text{C}(s)$ directly into a bond-energy calculation without accounting for its enthalpy of atomization.
   - **Right:** Convert every solid or liquid reactant/product into gaseous atoms first (for example, $3\text{C}(s) \rightarrow 3\text{C}(g)$ with $\Delta H = 3 \times 716\text{ kJ}$ in the propane calculation).

3. **Assuming All Four $\text{C–H}$ Dissociation Steps in $\text{CH}_4$ Have the Same Enthalpy**
   - **Wrong:** Thinking each step $\text{CH}_4 \rightarrow \text{CH}_3 + \text{H}$, $\text{CH}_3 \rightarrow \text{CH}_2 + \text{H}$, etc. requires $416\text{ kJ mol}^{-1}$.
   - **Right:** The four stepwise dissociation enthalpies are all different ($+427$, $+439$, $+452$, and $+347\text{ kJ mol}^{-1}$); $416\text{ kJ mol}^{-1}$ is only their **mean** value.

4. **Miscounting Bonds in Alkanes**
   - **Wrong:** Counting $3$ $\text{C–C}$ bonds in propane ($\text{C}_3\text{H}_8$) because there are $3$ carbon atoms.
   - **Right:** An open-chain alkane with $n$ carbons has $n - 1$ $\text{C–C}$ bonds, so propane ($\text{CH}_3\text{–CH}_2\text{–CH}_3$) has **$2$ $\text{C–C}$ bonds** and **$8$ $\text{C–H}$ bonds**.

---

## Quick Check (Try It Yourself)

1. Why is the bond dissociation enthalpy of $\text{Cl}_2(g)$ equal to its enthalpy of atomization ($242\text{ kJ mol}^{-1}$), whereas for $\text{CH}_4(g)$ the mean $\text{C–H}$ bond enthalpy ($416\text{ kJ mol}^{-1}$) is only one-fourth of its enthalpy of atomization ($1665\text{ kJ mol}^{-1}$)?

<details>
<summary>Show Answer & Explanation</summary>

For a diatomic molecule like $\text{Cl}_2(g)$, breaking one mole of $\text{Cl–Cl}$ bonds directly yields two moles of gaseous $\text{Cl}(g)$ atoms, so bond dissociation enthalpy and enthalpy of atomization describe the exact same process ($\text{Cl}_2(g) \rightarrow 2\text{Cl}(g)$, $\Delta H^\ominus = 242\text{ kJ mol}^{-1}$).

For a polyatomic molecule like $\text{CH}_4(g)$, complete atomization ($\text{CH}_4(g) \rightarrow \text{C}(g) + 4\text{H}(g)$, $\Delta_a H^\ominus = 1665\text{ kJ mol}^{-1}$) breaks four $\text{C–H}$ bonds, each with a different stepwise dissociation enthalpy ($+427, +439, +452, +347\text{ kJ mol}^{-1}$). Therefore, the mean $\text{C–H}$ bond enthalpy is one-fourth of the total atomization enthalpy:

$$
\Delta_{\text{C–H}} H^\ominus = \frac{1665}{4} = 416\text{ kJ mol}^{-1}
$$

</details>

2. If you want to calculate $\Delta_r H$ for a reaction using mean bond enthalpies and one of the reactants is a solid, what extra step must you perform before applying $\sum \Delta_{\text{bond}} H(\text{Reactants}) - \sum \Delta_{\text{bond}} H(\text{Products})$?

<details>
<summary>Show Answer & Explanation</summary>

You must first convert the non-gaseous component into **gaseous atoms** (by including its enthalpy of atomization or sublimation/vaporization). Mean bond enthalpies apply only to covalent bonds in the gaseous state.

</details>

3. What does a large difference between $\Delta_r H_{\text{exp}}$ and $\Delta_r H_{\text{theo}}$ indicate, and how is $\Delta H_{\text{effect}}$ defined?

<details>
<summary>Show Answer & Explanation</summary>

A large difference indicates that at least one reactant or product is stabilized or destabilized by an effect such as **resonance**, **hyperconjugation**, or **strain**. The energy of this effect is defined as:

$$
\Delta H_{\text{effect}} = \Delta_r H_{\text{exp}} - \Delta_r H_{\text{theo}}
$$

</details>

