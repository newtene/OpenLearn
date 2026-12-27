## Introduction

Every modern electronic device you use from a smartphone and laptop to a television or an MRI machine relies on semiconductor materials. Yet a piece of copper wire lets electric current race through effortlessly, a block of plastic blocks current completely, and a silicon chip sits right in between, able to act as an insulator at one temperature and a conductor at another. Why do solids made of atoms behave so differently?

Think of an isolated atom like a solo musician practicing in a soundproof room: they can only play a few specific, discrete notes. Now imagine packing $10^{23}$ musicians into a single concert hall shoulder-to-shoulder. Their sounds overlap and split into a continuous range of allowed pitches, with silent gaps where no note is played. In a solid, atoms are packed so closely together that their outermost electron energy levels split and spread into **energy bands**, separated by **forbidden energy gaps**.

**Prerequisites:** Before starting this lesson, you should be familiar with the basic idea of quantized energy levels in an atom, valence electrons in the outermost shell, and electrical resistance ($R = \rho \frac{l}{A}$) and conductivity ($\sigma = \frac{1}{\rho}$).

## How Energy Bands Form in Solids

In an isolated atom, quantum mechanical laws dictate that electrons cannot have arbitrary energies; they can only occupy definite, quantized energy levels. However, in a solid crystal, atoms are not isolated they are packed closely together and interact strongly with their neighbors.

Based on Pauli's exclusion principle, this interatomic interaction causes the sharp, discrete energy levels of individual atoms to split into many closely spaced levels:

- **Inner shells:** The electrons in completely filled inner shells are tightly bound to their own nucleus and shielded from neighboring atoms, so their energy levels experience no appreciable modification.
- **Outermost (valence) shells:** Electrons in the outermost shells are shared by many neighboring atoms, so the modification is significant. Their discrete energy levels split up and spread out to form **energy bands**.

The number of split energy levels inside a band depends on the number of interacting atoms. In a macroscopic solid, the order of energy levels in a band is about $10^{23}$, and the energy difference between adjacent levels is about $10^{-23}\text{ eV}$. Because these levels are so extraordinarily close, they form a nearly continuous **range of energy possessed by an electron in a solid**, which is defined as an **energy band**.

## Valence Band, Conduction Band, and Forbidden Energy Gap

To understand electrical conduction in any solid, we focus on the two outermost energy bands and the gap between them.

![Energy band diagram showing valence band, conduction band, and forbidden band gap](assets/energy-band-diagram.webp)
*Figure: Layout of the valence band, forbidden band gap, and conduction band in a solid.*

### Valence Band (VB)

The **valence band** is the range of energies possessed by valence electrons. Its key properties are:

1. It contains **bonded electrons** (electrons involved in bonding with neighboring atoms).
2. **No flow of current** takes place due to electrons remaining in the valence band.
3. It is always occupied by electrons.
4. It is either **partially or completely filled** with electrons, but it is **never empty**.

### Conduction Band (CB)

The **conduction band** is the range of energies possessed by free electrons. Its key properties are:

1. It contains **conducting (free) electrons**.
2. **Current flows** due to the motion of electrons in this band.
3. If the conduction band is **fully empty**, then current conduction is not possible.
4. Electrons **may or may not exist** in it (it can be empty or partially filled).

### Forbidden Energy Gap (FEG)

Between the top of the valence band and the bottom of the conduction band lies a region where no allowed electron energy states exist. This is the **forbidden energy gap** ($\Delta E_g$ or $E_g$).

Intuitively, $\Delta E_g$ is the minimum energy an electron at the very top of the valence band must gain to break free from its bond and enter the conduction band. Formally, it is the difference between the minimum energy of the conduction band and the maximum energy of the valence band:

$$
\Delta E_g = (\text{CB})_{\min} - (\text{VB})_{\max}
$$

Here are the essential characteristics of the forbidden energy gap:

- **No free electron can exist** inside the forbidden energy gap.
- Its width **depends upon the nature of the substance**.
- A **wider** forbidden energy gap means the valence electrons are **more strongly attached** to the nucleus.
- Its width is measured in **electron-volts ($\text{eV}$)**.
- As **temperature increases**, the forbidden energy gap **decreases very slightly**.

## Classification of Solids Using Energy Bands

On the basis of relative electrical conductivity and energy band structure, solids are broadly classified into three categories: **conductors**, **semiconductors**, and **insulators**.

![Comparison of valence and conduction band gaps in metals, semiconductors, and insulators](content/jee/chemistry/solid-state/assets/band-gap-comparison.webp)
*Figure: Comparison of energy band structures for conductors (overlapping bands), semiconductors (small band gap), and insulators (large band gap).*

```mermaid
flowchart TD
    A["Classification of Solids"] --> B["Conductors"]
    A --> C["Semiconductors"]
    A --> D["Insulators"]
    B --> B1["Overlapping VB and CB, Eg ≈ 0 eV"]
    C --> C1["Small gap, Eg ≈ 1 eV"]
    D --> D1["Large gap, Eg ≥ 3 eV"]
```

### Conductors

In **conductors** (such as $\text{Pt}$, $\text{Al}$, $\text{Cu}$, and $\text{Ag}$), the valence band and conduction band **overlap** each other. Because there is no forbidden energy gap between them:

$$
E_g \approx 0\text{ eV}
$$

As a result, there is an **abundance of free electrons** available for conduction even at ordinary temperatures. Conductors have **low resistivity**, **high conductivity**, and a **positive temperature coefficient of resistance ($\alpha$)** meaning their resistance increases as temperature rises.

### Semiconductors

In **semiconductors** (such as $\text{Ge}$, $\text{Si}$, $\text{GaAs}$, and $\text{GaF}_2$), there is a small forbidden energy gap of about $1\text{ eV}$:

$$
E_g \approx 1\text{ eV}
$$

Specifically, for **silicon ($\text{Si}$)**, $E_g = 1.1\text{ eV}$, and for **germanium ($\text{Ge}$)**, $E_g = 0.7\text{ eV}$.

Temperature plays a dramatic role in semiconductors:

- **At absolute zero ($0\text{ K}$):** All covalent bonds are complete and strong, and no electron has enough energy to jump from the valence band to the conduction band. The valence band is completely filled, the conduction band is completely empty, and the semiconductor behaves as a **perfect insulator**.
- **At room temperature ($300\text{ K}$):** Some valence electrons gain thermal energy greater than $E_g$, break their covalent bonds, and jump into the conduction band. This leaves the valence band **partially empty** (creating positively charged vacancies called **holes**) and the conduction band **partially filled**. Both electrons and holes contribute to current under a weak electric field.

Semiconductors have **few free electrons**, **intermediate resistivity**, **intermediate conductivity**, and a **negative temperature coefficient of resistance ($\alpha$)** as temperature increases, more electrons jump into the conduction band, so resistance decreases.

### Insulators

In **insulators** (such as wood, plastic, diamond, and mica), the forbidden energy gap between the valence band and conduction band is very large:

$$
E_g \ge 3\text{ eV}
$$

Because this gap is so wide, at ordinary temperatures **no electrons can gain enough thermal energy to reach the conduction band**. Insulators have **very few free electrons**, **high resistivity**, **low conductivity**, **no current conduction**, and a **negative temperature coefficient of resistance ($\alpha$)**.

## Comparison of Conductors, Semiconductors, and Insulators

Before looking at the numbers, notice the clear pattern across the three classes: as the forbidden energy gap grows from $0\text{ eV}$ to $\ge 3\text{ eV}$, resistivity skyrockets by more than $20$ orders of magnitude while conductivity plunges by the same factor.

| Property | Conductor | Semiconductor | Insulator |
| :--- | :--- | :--- | :--- |
| **Resistivity ($\rho$)** | $10^{-2} - 10^{-8}\ \Omega\text{m}$ | $10^{-5} - 10^{6}\ \Omega\text{m}$ | $10^{11} - 10^{19}\ \Omega\text{m}$ |
| **Conductivity ($\sigma$)** | $10^{2} - 10^{8}\text{ mho/m}$ | $10^{5} - 10^{-6}\text{ mho/m}$ | $10^{-11} - 10^{-19}\text{ mho/m}$ |
| **Temperature Coefficient ($\alpha$)** | Positive | Negative | Negative |
| **Current Carriers** | Free electrons | Electrons and holes | No current |
| **Forbidden Energy Gap ($E_g$)** | $\approx 0\text{ eV}$ | $\approx 1\text{ eV}$ | $\ge 3\text{ eV}$ |
| **Band Diagram Structure** | Overlapping VB and CB (no gap) | Small gap between VB and CB ($E_g \approx 1\text{ eV}$) | Large gap between VB and CB ($E_g \ge 3\text{ eV}$) |
| **Examples** | $\text{Pt}$, $\text{Al}$, $\text{Cu}$, $\text{Ag}$ | $\text{Ge}$, $\text{Si}$, $\text{GaAs}$, $\text{GaF}_2$ | Wood, plastic, diamond, mica |

## Worked Examples

### Example 1: Identifying a Material from Its Band Edges

**Idea / Strategy:** Use the forbidden energy gap formula $\Delta E_g = (\text{CB})_{\min} - (\text{VB})_{\max}$ to find the band gap in $\text{eV}$, then classify the solid using the $E_g$ ranges.

Suppose in a solid, the maximum energy of the valence band is $(\text{VB})_{\max} = 4.2\text{ eV}$ and the minimum energy of the conduction band is $(\text{CB})_{\min} = 5.3\text{ eV}$. Calculate the forbidden energy gap and identify whether the solid is a conductor, semiconductor, or insulator.

**Step 1:** Write the formula for the forbidden energy gap:

$$
\Delta E_g = (\text{CB})_{\min} - (\text{VB})_{\max}
$$

**Step 2:** Substitute the given band edge energies:

$$
\Delta E_g = 5.3\text{ eV} - 4.2\text{ eV} = 1.1\text{ eV}
$$

**Step 3:** Compare with standard band gap values. Since $\Delta E_g = 1.1\text{ eV}$ (which matches $\text{Si}$ and lies around $1\text{ eV}$), the solid is a **semiconductor**.

### Example 2: Effect of Heating Platinum vs. Silicon

**Idea / Strategy:** Identify each material as a conductor or semiconductor, then use the sign of its temperature coefficient of resistance ($\alpha$) to predict how resistance changes with temperature.

A Platinum ($\text{Pt}$) rod and a Silicon ($\text{Si}$) rod are heated. What happens to their resistances?

**Step 1:** Classify both materials:
- **Platinum ($\text{Pt}$)** is a **conductor**, which has a **positive** temperature coefficient of resistance ($\alpha > 0$).
- **Silicon ($\text{Si}$)** is a **semiconductor**, which has a **negative** temperature coefficient of resistance ($\alpha < 0$).

**Step 2:** Apply the temperature dependence of resistance:
- As temperature increases, the resistance of **platinum increases**.
- As temperature increases, more covalent bonds break in silicon and more electrons jump to the conduction band, so the resistance of **silicon decreases**.

### Example 3: Cooling a Semiconductor Strip in a Circuit

**Idea / Strategy:** Relate temperature decrease in a semiconductor to its resistance change (using $\alpha < 0$), and then use Ohm's law ($I = \frac{V}{R_{\text{total}}}$) to determine the change in ammeter reading.

A semiconductor strip $S$ is connected in series with a battery $V$, a resistor $R$, and an ammeter $A$. Comment on the reading of the ammeter if the temperature of the strip $S$ is reduced.

**Step 1:** Since $S$ is a semiconductor, it has a **negative** temperature coefficient of resistance ($\alpha$).

**Step 2:** When the temperature of the strip $S$ is **reduced**, fewer electrons have enough thermal energy to cross the forbidden energy gap into the conduction band, so the **resistance of $S$ increases**.

**Step 3:** Because total circuit resistance increases while battery voltage $V$ remains constant, the current in the circuit **decreases**. Therefore, the **reading of the ammeter decreases**.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Forbidden Energy Gap** | $\Delta E_g = (\text{CB})_{\min} - (\text{VB})_{\max}$ | Energy gap between CB and VB; measured in $\text{eV}$ |
| **Conductor Band Gap** | $E_g \approx 0\text{ eV}$ | VB and CB overlap |
| **Semiconductor Band Gap** | $E_g \approx 1\text{ eV}$ | $\text{Si} = 1.1\text{ eV}$, $\text{Ge} = 0.7\text{ eV}$ |
| **Insulator Band Gap** | $E_g \ge 3\text{ eV}$ | Large gap; no conduction at ordinary temperatures |
| **Energy Levels in a Band** | $N \sim 10^{23}$, $\Delta E \sim 10^{-23}\text{ eV}$ | Number of levels and spacing in a macroscopic solid |

## Common Mistakes and JEE Traps

1. **Thinking the valence band can be empty:**
   - **Wrong:** "In an insulator or semiconductor at $0\text{ K}$, the valence band is empty."
   - **Right:** The valence band is **never empty**; it is either partially or completely filled. It is the **conduction band** that is completely empty at $0\text{ K}$.

2. **Confusing the sign of $\alpha$ for conductors and semiconductors:**
   - **Wrong:** "All solids increase in resistance when heated."
   - **Right:** Conductors have $\alpha > 0$ (resistance increases with temperature), whereas semiconductors and insulators have $\alpha < 0$ (resistance decreases with temperature).

3. **Thinking $\Delta E_g$ increases with temperature:**
   - **Wrong:** "Heating a semiconductor widens its forbidden energy gap."
   - **Right:** As temperature increases, the forbidden energy gap **decreases very slightly**.

4. **Forgetting holes as current carriers in semiconductors:**
   - **Wrong:** "Current in a semiconductor is carried only by free electrons, just like in metals."
   - **Right:** In semiconductors, current is due to **both electrons and holes**, whereas in conductors it is due to **free electrons** only.

## Quick Check (Try It Yourself)

**Question 1:** A solid has a forbidden energy gap of $0.7\text{ eV}$ at room temperature. What happens to its electrical conductivity if it is cooled down to $0\text{ K}$?

<details>
<summary>Show Answer & Explanation</summary>

At $0\text{ K}$ (absolute zero), the solid behaves as a **perfect insulator**, so its electrical conductivity drops to **zero**.

A band gap of $0.7\text{ eV}$ corresponds to a semiconductor (specifically germanium, $\text{Ge}$). At $0\text{ K}$, all covalent bonds are complete, no electron has enough thermal energy to jump from the valence band to the conduction band, the valence band is completely filled, and the conduction band is completely empty.

</details>

**Question 2:** In a solid crystal, why do the outermost electron energy levels spread out into bands while the inner-shell energy levels remain sharp?

<details>
<summary>Show Answer & Explanation</summary>

Electrons in the **inner shells** are completely filled and tightly bound, so they experience no appreciable modification from neighboring atoms. In contrast, electrons in the **outermost shells** are shared by many neighboring atoms, causing significant interaction that splits their discrete energy levels into **energy bands** containing on the order of $10^{23}$ levels separated by about $10^{-23}\text{ eV}$.

</details>

**Question 3:** Which of the following materials has a positive temperature coefficient of resistance ($\alpha$): $\text{Ge}$, $\text{GaAs}$, $\text{Ag}$, or mica?

<details>
<summary>Show Answer & Explanation</summary>

**$\text{Ag}$ (silver)** has a positive temperature coefficient of resistance ($\alpha$) because it is a **conductor**. $\text{Ge}$ and $\text{GaAs}$ are semiconductors (negative $\alpha$), and mica is an insulator (negative $\alpha$).

</details>

