## Introduction

Look around you: the air you breathe is made of oxygen ($\text{O}_2$) and nitrogen ($\text{N}_2$) molecules, the water you drink is made of $\text{H}_2\text{O}$ molecules, and table salt is a crystal of sodium ($\text{Na}^+$) and chloride ($\text{Cl}^-$) ions. Yet helium gas in a party balloon floats around as lone, unattached helium atoms. Why do almost all elements prefer to team up rather than stay solo?

Think of atoms like people standing outside on a freezing winter night. Standing alone, each person loses heat and feels uncomfortable (a **high-energy, unstable state**). When two people huddle together, they conserve warmth and feel much more comfortable (a **lower-energy, stable state**). Only someone wearing a heavy, insulated thermal suit like an **inert gas** (noble gas) with a complete valence shell can stand alone comfortably under ordinary conditions.

Except for inert gases, no other element exists as independent atoms under ordinary conditions; most elements exist as **molecules**, which are clusters of atoms. A molecule forms only if it is **more stable** and has a **lower energy** than the individual, separated atoms.

**Prerequisites:** Before starting this lesson, you should be familiar with basic atomic structure (protons in the nucleus, electrons in shells), valence electrons, and the idea of positive and negative electrostatic charges.

---

## What Is a Chemical Bond?

Before we ask *why* atoms combine, we need a clear definition of what holds them together.

A **chemical bond** is a force that acts between two or more atoms to hold them together as a stable molecule. It represents the union of two or more atoms involving a **redistribution of electrons** ($e^-$) among them.

Whenever a chemical bond forms, the system releases energy, meaning the process is accompanied by a **decrease in energy**. The greater the energy drop when a bond forms, the harder it is to break that bond apart. Intuitively, a deeper "energy valley" traps the atoms more tightly together. This gives us a fundamental proportionality:

$$
\text{Decrease in energy} \propto \text{Strength of the bond}
$$

Because bond formation lowers the energy of the atoms, **molecules are more stable than individual atoms**.

---

## Cause of Chemical Combination

Why does bringing two atoms together lower their energy in the first place? The answer comes down to a **tug-of-war between attractive and repulsive electrostatic forces** and nature's universal **tendency to acquire minimum energy**.

### Attraction vs. Repulsion

Imagine two isolated atoms approaching each other from far apart. As their electron clouds and nuclei begin to sense one another, two opposite sets of forces turn on:

1. **Attractive forces:** The positively charged nucleus of one atom attracts the negatively charged electrons of the other atom.
2. **Repulsive forces:** The two positively charged nuclei repel each other, and the negatively charged electrons of both atoms repel each other.

If the **net result** of this tug-of-war is **attraction**, the total energy of the system decreases and a chemical bond is formed. Stronger attraction pulls the system into a lower energy state, which directly translates to higher stability:

$$
\text{Attraction} \propto \frac{1}{\text{Energy}} \propto \text{Stability}
$$

Because the system loses energy to its surroundings as the bond forms, **bond formation is an exothermic process**, meaning its enthalpy change is negative:

$$
\Delta H < 0 \quad (\text{negative})
$$

### Potential Energy vs. Internuclear Distance Curve

To visualize this balance of forces, we plot the **potential energy** of a two-atom system (in $\text{kJ/mol}$) against the **internuclear distance** (the distance of separation between the two nuclei).

![Potential energy as a function of internuclear distance showing attraction, minimum energy at bond formation, and repulsion at short distances](assets/bond-length-energy.webp)
*Figure: Potential energy versus internuclear distance for two approaching atoms, illustrating the energy minimum where a stable bond forms.*

- **Far apart (large internuclear distance):** The two atoms are too far away to interact significantly. Both attractive and repulsive forces are negligible, so the potential energy is close to $0$.
- **Approaching each other (attractive region):** As the distance decreases, attractive forces between each nucleus and the other atom's electrons dominate over repulsion. The potential energy drops below $0$ into negative values.
- **Equilibrium bond distance (minimum energy):** At one specific internuclear distance, net attraction reaches its maximum balance against repulsion, and the potential energy hits its **minimum**. A stable chemical bond is formed here. The depth of this energy well the energy released during bond formation is the **Bond Energy**.
- **Too close (repulsive region):** If the two atoms are pushed closer than the equilibrium distance, the repulsion between the two nuclei (and between the inner electrons) skyrockets. The potential energy shoots upward steeply, making the system unstable.

---

## Classification of Chemical Bonds

Not all chemical bonds are equally strong. Some hold atoms together inside a single molecule or crystal, while others gently attract neighboring molecules to one another. Based on their nature and energy scale, chemical bonds are divided into **Strong Bonds** and **Weak Bonds**.

```mermaid
flowchart TD
    A[Chemical Bonds] --> B[Strong Bonds: Interatomic, Energy approx 200 kJ/mol]
    A --> C[Weak Bonds: Intermolecular, Energy approx 2.42 kJ/mol]
    B --> B1[Ionic Bond]
    B --> B2[Covalent Bond]
    B --> B3[Co-ordinate Bond]
    B --> B4[Metallic Bond]
    C --> C1[Hydrogen Bond]
    C --> C2[Van der Waals Bond]
```

### Strong Bonds (Interatomic, Energy ~ 200 kJ/mol)

Strong bonds act **between atoms** (interatomic) and have bond energies on the order of **$200\text{ kJ/mol}$**. There are four types of strong bonds:

![Electron transfer from sodium to chlorine forming an ionic bond in NaCl](assets/ionic-bond-nacl.webp)
*Figure: Formation of a strong interatomic ionic bond via electron transfer from sodium to chlorine.*

1. **Ionic (or Electrovalent) Bond:** Formed by the **complete transfer** of one or more electrons from an electropositive (metal) atom to an electronegative (non-metal) atom. The metal loses electrons to form a cation, and the non-metal gains electrons to form an anion. The electrostatic force of attraction between the cation and anion is the ionic bond (for example, $\text{Na}^+\text{Cl}^-$, $\text{MgO}$, and $\text{CaCl}_2$).
2. **Covalent Bond:** Formed by the **mutual sharing of electrons** between two atoms of electronegative elements so each completes its octet (or duplet in the case of hydrogen). Depending on whether $2$, $4$, or $6$ electrons are shared, atoms form a single ($\text{H}-\text{H}$), double ($\text{O}=\text{O}$), or triple ($\text{N}\equiv\text{N}$) bond.
3. **Co-ordinate (or Dative) Bond:** A special type of covalent bond in which the **shared electron pair comes from only one atom**. The atom that provides the electron pair (with a complete octet and at least one lone pair) is the **donor** (Lewis base), and the atom that accepts it (with a vacant orbital) is the **acceptor** (Lewis acid). Examples include $\text{NH}_3 \rightarrow \text{BF}_3$, $\text{NH}_4^+$, and $\text{H}_3\text{O}^+$.
4. **Metallic Bond:** The strong interatomic bond that holds metal atoms together in metallic solids.

### Weak Bonds (Intermolecular, Energy ~ 2.42 kJ/mol)

Weak bonds act **between molecules** (intermolecular) and have much smaller energies, on the order of **$2.42\text{ kJ/mol}$**. There are two types of weak bonds:

![Hydrogen bonding network between water molecules](content/jee/chemistry/hydrogen-and-its-compounds/assets/ice-tetrahedral-hbond.webp)
*Figure: Weak intermolecular hydrogen bonds connecting neighboring water molecules.*

1. **Hydrogen Bond:** An electrostatic attractive force between a hydrogen atom covalently bonded to a small, highly electronegative atom ($\text{F}$, $\text{O}$, $\text{N}$, or $sp$-hybridized carbon) and another electronegative atom (for example, $\text{H}^{\delta+}-\text{F}^{\delta-} \cdots \text{H}^{\delta+}-\text{F}^{\delta-}$ or between water molecules in $\text{H}_2\text{O}$). It is stronger than Van der Waals forces but much weaker than covalent or ionic bonds.
2. **Van der Waals Bond (Forces):** The weakest, non-directional, non-valence cohesive forces operating between molecules (and even between inert gas atoms at low temperatures). They include dipole–dipole attraction, dipole–induced dipole attraction, and instantaneous dipole–induced dipole (London) forces.

| Category | Scope | Typical Energy | Bond Types |
| :--- | :--- | :--- | :--- |
| **Strong Bonds** | Interatomic (between atoms) | $\approx 200\text{ kJ/mol}$ | Ionic, Covalent, Co-ordinate, Metallic |
| **Weak Bonds** | Intermolecular (between molecules) | $\approx 2.42\text{ kJ/mol}$ | Hydrogen bond, Van der Waals bond |

---

## Worked Examples

### Example 1: Comparing Stability Using Energy Changes

**Idea / Strategy:** Use the relationship $\text{Decrease in energy} \propto \text{Strength of the bond}$ and $\text{Attraction} \propto \frac{1}{\text{Energy}} \propto \text{Stability}$ to compare two hypothetical diatomic molecules.

Suppose molecule $\text{X}_2$ forms from two $\text{X}$ atoms with an enthalpy change of $\Delta H = -436\text{ kJ/mol}$, while molecule $\text{Y}_2$ forms from two $\text{Y}$ atoms with $\Delta H = -158\text{ kJ/mol}$.
1. Are both bond formations exothermic?
2. Which molecule has the stronger chemical bond?

**Step 1: Check the sign of $\Delta H$.**
Both values ($-436\text{ kJ/mol}$ and $-158\text{ kJ/mol}$) are negative ($\Delta H < 0$). Therefore, energy is released in both cases, and both bond formations are **exothermic processes**.

**Step 2: Compare the decrease in energy.**
The magnitude of energy decrease for $\text{X}_2$ is $436\text{ kJ/mol}$, which is greater than $158\text{ kJ/mol}$ for $\text{Y}_2$.

**Step 3: Relate energy decrease to bond strength.**
Since $\text{Decrease in energy} \propto \text{Strength of the bond}$, **$\text{X}_2$ has the stronger chemical bond** and sits in a deeper potential energy well than $\text{Y}_2$.

---

### Example 2: Interpreting the Potential Energy Curve

**Idea / Strategy:** Track how net attraction and repulsion change across the three regions of the potential energy vs. internuclear distance curve.

Two hydrogen atoms are initially separated by a very large distance, then brought together until they form $\text{H}_2$, and finally pushed even closer together. Describe the sign of potential energy and the dominant force in each stage.

**Step 1: At very large separation.**
The nuclei and electrons of the two atoms are too far apart to interact. Net force is essentially zero, and the potential energy approaches **$0\text{ kJ/mol}$**.

**Step 2: Approaching down to the equilibrium bond distance.**
Attractive forces between each nucleus and the other atom's electron dominate over nuclear–nuclear and electron–electron repulsion. The potential energy becomes **negative** and reaches its **minimum** at the equilibrium internuclear distance, where the stable $\text{H}_2$ molecule forms. The energy drop from $0$ to this minimum equals the **bond energy**.

**Step 3: Pushing closer than the equilibrium distance.**
Repulsion between the two positively charged nuclei and between the electron clouds increases rapidly and overwhelms attraction. The potential energy rises sharply toward large **positive** values, making the system unstable.

---

### Example 3: Classifying Bonds in Real Compounds

**Idea / Strategy:** Identify whether the interaction is interatomic ($\approx 200\text{ kJ/mol}$) or intermolecular ($\approx 2.42\text{ kJ/mol}$), then check whether electrons are transferred, mutually shared, or donated by one atom.

Classify all types of bonds present in:
1. Solid ammonium chloride ($\text{NH}_4\text{Cl}$)
2. Liquid hydrogen fluoride ($\text{HF}$)

**Step 1: Analyze $\text{NH}_4\text{Cl}$.**
- Between $\text{NH}_4^+$ (cation) and $\text{Cl}^-$ (anion), complete electron transfer creates an electrostatic attraction: an **ionic bond** (strong, interatomic).
- Inside $\text{NH}_4^+$, nitrogen shares electron pairs with three $\text{H}$ atoms: three **covalent bonds** (strong, interatomic).
- The fourth $\text{N}-\text{H}$ bond forms when $\text{NH}_3$ (donor, with a lone pair) donates both electrons to $\text{H}^+$ (acceptor, with a vacant orbital): one **co-ordinate bond** (strong, interatomic).

So $\text{NH}_4\text{Cl}$ contains **ionic, covalent, and co-ordinate bonds**.

**Step 2: Analyze liquid $\text{HF}$.**
- Inside each $\text{HF}$ molecule, $\text{H}$ and $\text{F}$ share an electron pair: a **covalent bond** (strong, interatomic).
- Between neighboring $\text{HF}$ molecules, the partially positive $\text{H}^{\delta+}$ of one molecule attracts the small, highly electronegative $\text{F}^{\delta-}$ of another: an intermolecular **hydrogen bond** (weak, intermolecular).

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| **Bond Strength Proportionality** | $\text{Decrease in energy} \propto \text{Strength of the bond}$ | Larger energy drop on formation gives a stronger bond ($\text{kJ/mol}$) |
| **Attraction–Energy–Stability** | $\text{Attraction} \propto \frac{1}{\text{Energy}} \propto \text{Stability}$ | Greater net attraction lowers system energy and increases stability |
| **Enthalpy of Bond Formation** | $\Delta H < 0$ | Negative enthalpy change; bond formation is always exothermic ($\text{kJ/mol}$) |
| **Strong Bond Energy Scale** | $E_{\text{strong}} \approx 200\text{ kJ/mol}$ | Typical energy of interatomic bonds (Ionic, Covalent, Co-ordinate, Metallic) |
| **Weak Bond Energy Scale** | $E_{\text{weak}} \approx 2.42\text{ kJ/mol}$ | Typical energy of intermolecular bonds (Hydrogen, Van der Waals) |

---

## Common Mistakes and JEE Traps

1. **Thinking bond formation absorbs energy:**
   - **Wrong:** "Breaking a bond releases energy and forming a bond absorbs energy."
   - **Right:** **Forming** a bond always **releases** energy ($\Delta H < 0$, exothermic) because attraction lowers the system's energy. **Breaking** a bond always **absorbs** energy.

2. **Confusing intermolecular and interatomic bonds:**
   - **Wrong:** Treating a hydrogen bond in water as an $\text{O}-\text{H}$ covalent bond, or assuming both have similar energies.
   - **Right:** The $\text{O}-\text{H}$ bond inside $\text{H}_2\text{O}$ is a **strong interatomic covalent bond** ($\approx 200\text{ kJ/mol}$ scale), whereas the attraction *between* two $\text{H}_2\text{O}$ molecules is a **weak intermolecular hydrogen bond** ($\approx 2.42\text{ kJ/mol}$ scale).

3. **Assuming inert gases have zero intermolecular forces under all conditions:**
   - **Wrong:** "Inert gases never form any bonds, so they can never exist as liquids or solids."
   - **Right:** Inert gases do not form strong interatomic bonds under ordinary conditions, which is why they exist as independent atoms. However, weak **Van der Waals forces** (instantaneous dipole–induced dipole / London forces) allow them to exist in liquid and solid states at low temperatures.

---

## Quick Check (Try It Yourself)

1. Why do almost all elements except inert gases exist as molecules rather than independent atoms under ordinary conditions?

<details>
<summary>Show Answer & Explanation</summary>

A molecule forms only if it is **more stable** and has **lower energy** than the individual, separated atoms. Except for inert gases, atoms achieve a lower-energy, more stable state by redistributing electrons to form chemical bonds, whereas inert gases are already stable as independent atoms.

</details>

2. On a potential energy vs. internuclear distance curve, what happens to the potential energy and net force if two bonded atoms are pushed closer together than their equilibrium bond distance?

<details>
<summary>Show Answer & Explanation</summary>

If the internuclear distance becomes smaller than the equilibrium bond distance, **repulsive forces** between the two nuclei and between the electron clouds dominate over attractive forces. As a result, the **potential energy rises sharply** toward large positive values, making the system unstable.

</details>

3. Which of the following interactions has an energy scale closer to $2.42\text{ kJ/mol}$ rather than $200\text{ kJ/mol}$: (a) the $\text{Na}^+\text{Cl}^-$ bond in table salt, (b) the $\text{N}\equiv\text{N}$ bond in nitrogen gas, or (c) the attraction between $\text{Cl}_2$ molecules at low temperature?

<details>
<summary>Show Answer & Explanation</summary>

**(c) The attraction between $\text{Cl}_2$ molecules at low temperature.** Both $\text{Na}^+\text{Cl}^-$ (ionic) and $\text{N}\equiv\text{N}$ (covalent) are **strong interatomic bonds** with energies on the order of $200\text{ kJ/mol}$. The attraction between non-polar $\text{Cl}_2$ molecules is a **weak intermolecular Van der Waals (London) force**, which lies on the $\approx 2.42\text{ kJ/mol}$ energy scale.

</details>

