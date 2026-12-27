## Introduction

Look at two everyday objects made of the exact same element: the soft, dark, slippery "lead" inside a wooden pencil and the sparkling, ultra-hard tip of an industrial glass cutter. Both are pure carbon, yet one rubs off onto paper at the slightest touch while the other can scratch steel. Meanwhile, further down the same column of the periodic table, tin serves as a classic reducing agent in the laboratory, and lead batteries rely on lead preferring its $+2$ state over $+4$.

Why do elements in the same family behave so differently, and how can one element carbon transform from a soft lubricant into the hardest natural material on Earth?

Think of Group 14 atoms like builders who all start with four bricks (four valence electrons in an $ns^2 np^2$ configuration). At the top of the group, carbon is small and tight-fisted with its electrons, capable of locking its four bricks into rigid 3D cages, flat conductive sheets, or hollow soccer balls. As you walk down the group from silicon to lead, the builders grow larger, gain inner $d$ and $f$ shells that shield the nucleus poorly, and become reluctant to share two of their four bricks a phenomenon called the **inert pair effect**.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Ground-state electronic configurations ($s$, $p$, $d$, $f$ orbitals)
- Basic concepts of hybridisation ($sp^3$, $sp^2$, $sp^3d^2$)
- Oxidation states, ionisation enthalpy, and redox reactions (oxidising vs. reducing agents)

---

## Oxidation States and Chemical Reactivity Trends

Every Group 14 element ($\text{C}, \text{Si}, \text{Ge}, \text{Sn}, \text{Pb}$) has **four valence electrons** in an $ns^2 np^2$ outer shell. Because of this shared configuration, the two common oxidation states across the group are **$+4$** (using all four valence electrons) and **$+2$** (using only the two $np$ electrons). Carbon also exhibits **negative oxidation states** when bonded to less electronegative elements.

### Why $+4$ Compounds Are Covalent

To form a simple $M^{4+}$ ionic cation, an atom would have to lose four electrons in succession. The energy required is the sum of the first four ionisation enthalpies:

$$
\text{IE}_{\text{total}} = \Delta_i H_1 + \Delta_i H_2 + \Delta_i H_3 + \Delta_i H_4
$$

Because this sum is **very high** for Group 14 elements, forming a bare $+4$ ion is energetically unfavourable. Instead, elements in the $+4$ oxidation state share electrons, making their $+4$ compounds **generally covalent in nature**.

### The Inert Pair Effect and $+2$ vs. $+4$ Stability

As we descend Group 14 from germanium to lead, the tendency to show the **$+2$ oxidation state** increases steadily in the order:

$$
\text{Ge} < \text{Sn} < \text{Pb}
$$

Why does this happen? In heavier elements, completely filled inner $d$ and $f$ orbitals sit between the nucleus and the valence shell. Because $d$ and $f$ electrons have a **poor shielding effect**, the increased effective nuclear charge pulls the valence $ns^2$ electrons tightly toward the nucleus. As a result, the $ns^2$ pair becomes reluctant to participate in bonding (the **inert pair effect**), leaving only the $np^2$ electrons available to form bonds.

```mermaid
flowchart TD
    A["Group 14 Valence Shell: ns2 np2"] --> B["Top: C and Si"]
    A --> C["Middle: Ge and Sn"]
    A --> D["Bottom: Pb"]
    B --> B1["No inner d/f shielding issue -> +4 state dominates"]
    C --> C1["Ge: +4 stable, few +2 compounds"]
    C --> C2["Sn: Both +4 and +2; Sn(II) is a reducing agent"]
    D --> D1["Strong inert pair effect -> +2 state stable; Pb(IV) is a strong oxidising agent"]
```

Let us compare the oxidation state behaviour of each element in the table below.

| Element | Primary Oxidation States | Stability & Redox Behaviour |
| :--- | :--- | :--- |
| Carbon ($\text{C}$) | $+4$ (and negative states) | Mostly $+4$; cannot expand covalence beyond $4$ |
| Silicon ($\text{Si}$) | $+4$ | Mostly $+4$; forms $sp^3d^2$ complexes via $d$-orbitals |
| Germanium ($\text{Ge}$) | $+4$, $+2$ | Stable $+4$ compounds; only a few $+2$ compounds |
| Tin ($\text{Sn}$) | $+4$, $+2$ | Forms compounds in both states; $\text{Sn}^{2+}$ acts as a **reducing agent** ($\text{Sn}^{2+} \to \text{Sn}^{4+} + 2e^-$) |
| Lead ($\text{Pb}$) | $+2$, $+4$ | $+2$ state is **stable**; $+4$ state is a **strong oxidising agent** ($\text{Pb}^{4+} + 2e^- \to \text{Pb}^{2+}$) |

### Electron-Precise Molecules and Covalence Expansion

In a tetravalent molecule such as $\text{CCl}_4$, the central carbon atom is surrounded by **eight electrons** (four covalent bonds). Molecules with an exact octet like this are called **electron-precise molecules** unlike electron-deficient Group 13 molecules (such as $\text{BF}_3$), they are normally neither electron acceptors nor electron donors.

However, there is a sharp divide between carbon and the heavier elements ($\text{Si}, \text{Ge}, \text{Sn}, \text{Pb}$) when interacting with water or donor ligands:

1. **Carbon** has only $2s$ and $2p$ orbitals in its valence shell and **no vacant $d$-orbitals**. Therefore, carbon's maximum covalence is strictly **$4$**.
2. **Heavier elements** ($\text{Si}$ onward) possess **vacant $d$-orbitals** in their valence shell. They can expand their covalence beyond $4$ by accepting lone pairs from donor species.

Because of these accessible $d$-orbitals:
- Halides of heavier elements (such as $\text{SiCl}_4$) readily **undergo hydrolysis** with water, whereas $\text{CCl}_4$ does not.
- Heavier elements form octahedral **$sp^3d^2$ complexes** with coordination number $6$, such as $\text{SiF}_6^{2-}$, $[\text{GeCl}_6]^{2-}$, and $[\text{Sn(OH)}_6]^{2-}$.

---

## Group 14 Hydrides

All Group 14 elements form covalent hydrides of the general formula $\text{EH}_4$: methane ($\text{CH}_4$), silane ($\text{SiH}_4$), germane ($\text{GeH}_4$), stannane ($\text{SnH}_4$), and plumbane ($\text{PbH}_4$).

As you move down the group from $\text{C}$ to $\text{Pb}$, the atomic radius of the central atom increases significantly. A larger central atom has more diffuse valence orbitals, which overlap less effectively with the small $1s$ orbital of hydrogen. This single structural change drives four predictable trends across the hydride series.

| Hydride | $\text{E–H}$ Bond Strength | Thermal Stability | Reducing Strength | Acidic Strength |
| :--- | :--- | :--- | :--- | :--- |
| $\text{CH}_4$ | Highest | Highest | Lowest | Lowest |
| $\text{SiH}_4$ | Decreases $\downarrow$ | Decreases $\downarrow$ | Increases $\uparrow$ | Increases $\uparrow$ |
| $\text{GeH}_4$ | Decreases $\downarrow$ | Decreases $\downarrow$ | Increases $\uparrow$ | Increases $\uparrow$ |
| $\text{SnH}_4$ | Decreases $\downarrow$ | Decreases $\downarrow$ | Increases $\uparrow$ | Increases $\uparrow$ |
| $\text{PbH}_4$ | Lowest | Lowest | Highest | Highest |

Notice how the trends pair together naturally:
- **Bond strength decreases** down the group because of poorer orbital overlap as atom size increases.
- **Thermal stability decreases** because weaker $\text{E–H}$ bonds break more easily upon heating.
- **Reducing strength increases** because a hydride that breaks apart easily releases hydrogen readily to reduce other substances.
- **Acidic strength increases** down the group as the $\text{E–H}$ bond weakens and cleaves more readily.

---

## Allotropes of Carbon

Carbon exhibits **allotropy** the ability of the same element to exist in different structural forms with distinct physical and chemical properties. The three crystalline allotropes of carbon are **diamond**, **graphite**, and **fullerenes**.

### Diamond: The Rigid 3D Network

Diamond is the **kinetically most stable** allotrope of carbon, though thermodynamically it is a **metastable phase** (it does not spontaneously convert to graphite at room temperature because the activation barrier to break its network is enormous).

![Three-dimensional tetrahedral crystal lattice of diamond](assets/diamond-lattice.webp)
*Figure: Three-dimensional tetrahedral network structure of diamond, where each sp3-hybridised carbon atom is bonded to four neighbours.*

- **Hybridisation and Geometry:** Each carbon atom undergoes **$sp^3$ hybridisation** and is covalently bonded to four neighbouring carbon atoms in a **tetrahedral** arrangement.
- **Lattice Structure:** This creates a continuous, rigid **three-dimensional network** of carbon atoms.
- **Bond Length:** Every $\text{C–C}$ single bond length is **$154\text{ pm}$**.
- **Properties:** Because it is very difficult to break extended covalent bonding in three dimensions, diamond is an **extremely hard** substance.
- **Uses:**
  - Used as an **abrasive** for sharpening hard tools.
  - Used in making **dies** and in the manufacture of **tungsten filaments** for electric light bulbs.
  - Used as a precious stone in **jewellery**, where its mass is measured in **carats** ($1\text{ carat} = 200\text{ mg}$).

### Graphite: Layered Sheets and Delocalised Electrons

Graphite is the **thermodynamically most stable** allotrope of carbon. Instead of a 3D cage, graphite builds flat 2D sheets stacked like pages in a book.

![Layered hexagonal sheet structure of graphite with dashed interlayer interactions](assets/graphite-layers-svg.webp)
*Figure: Layered structure of graphite showing planar hexagonal carbon sheets held together by weak van der Waals forces.*

- **Hybridisation and Bonding:** Each carbon atom undergoes **$sp^2$ hybridisation**, forming three $\sigma$ bonds with three neighbouring carbon atoms in the same plane. This creates **planar hexagonal rings** with an in-plane $\text{C–C}$ bond length of **$141.5\text{ pm}$**.
- **Delocalised $\pi$-Electrons:** The fourth valence electron on each carbon atom occupies an unhybridised $p$-orbital and forms a $\pi$ bond. These $\pi$-electrons are **delocalised over the whole sheet**, giving graphite a **lustrous** appearance and making the electrons mobile.
- **Electrical Conductivity:** Because the $\pi$-electrons are mobile within each sheet, graphite **conducts electricity along the sheet**.
- **Interlayer Forces:** Adjacent sheets are held together only by weak **van der Waals forces**, separated by an interlayer distance of **$340\text{ pm}$**.
- **Softness and Slipperiness:** Because the weak van der Waals forces allow layers to slide and cleave easily between sheets, graphite is **very soft and slippery**.
- **Uses:**
  - Used as a **dry lubricant** in machines running at high temperatures, where liquid oils cannot be used.
  - Used to make **electrodes** in batteries and industrial electrolysis due to its good electrical conductivity.

### Fullerenes: The Cage-Like Buckyball

Fullerenes are cage-like carbon molecules discovered much more recently than diamond and graphite.

![Ball-and-stick 3D model of a C60 Buckminsterfullerene molecule](assets/buckminsterfullerene-c60.webp)
*Figure: Cage-like soccer-ball structure of Buckminsterfullerene (C60) made of 20 six-membered and 12 five-membered rings.*

- **Preparation:** Fullerenes are made by heating **graphite in an electric arc** in the presence of inert gases such as **helium ($\text{He}$) or argon ($\text{Ar}$)**. The vapourised $\text{C}_n$ small molecules condense into a sooty material consisting mainly of **$\text{C}_{60}$**, along with smaller quantities of $\text{C}_{70}$ and traces of even-numbered fullerenes up to $350$ or more carbon atoms.
- **Purity:** Fullerenes are the **only pure form of carbon** because their closed, smooth cage structure has **no 'dangling' bonds** (unlike the edges of graphite sheets or the surface of a diamond crystal).
- **Structure of $\text{C}_{60}$ (Buckminsterfullerene / Buckyball):**
  - Shaped like a **soccer ball**, with **$60$ vertices** (each occupied by one carbon atom).
  - Contains **$20$ six-membered rings** and **$12$ five-membered rings**.
  - **Ring Fusion Rule:** A six-membered ring is fused with either six-membered or five-membered rings, whereas a **five-membered ring can only fuse with six-membered rings**.
- **Bond Lengths and Hybridisation:**
  - All $60$ carbon atoms are equivalent and undergo **$sp^2$ hybridisation**, each forming three $\sigma$ bonds with three neighbours.
  - The molecule contains both single and double bonds: $\text{C–C}$ single bond length is **$143.5\text{ pm}$**, and $\text{C=C}$ double bond length is **$138.3\text{ pm}$**.
  - The remaining electron at each carbon is delocalised in molecular orbitals, giving the molecule **aromatic character**. However, because the cage is **non-planar** (curved), its **aromaticity is diminished** and its **reactivity increases** compared to planar aromatic systems.

### Comparing the Three Allotropes and Thermodynamic Stability

| Property | Diamond | Graphite | Fullerene ($\text{C}_{60}$) |
| :--- | :--- | :--- | :--- |
| Hybridisation | $sp^3$ | $sp^2$ | $sp^2$ |
| Structure | Rigid 3D network | Layered 2D hexagonal sheets | Hollow soccer-ball cage ($20$ hexagons, $12$ pentagons) |
| $\text{C–C}$ Bond Length | $154\text{ pm}$ | $141.5\text{ pm}$ (in-plane) | $143.5\text{ pm}$ (single), $138.3\text{ pm}$ (double) |
| Interlayer Distance | Not applicable | $340\text{ pm}$ (van der Waals) | Discrete cage molecules |
| Electrical Conductivity | Insulator | Conducts along the sheet | Semiconductors / molecular |
| Stability Type | Kinetically most stable (metastable) | Thermodynamically most stable | Least stable thermodynamically |
| $\Delta_f H^\circ$ ($\text{kJ mol}^{-1}$) | $1.90$ | $0$ (reference state) | $38.1$ |

The **thermodynamic stability order** of the three allotropes is:

$$
\text{Graphite} > \text{Diamond} > \text{Fullerene }\text{C}_{60}
$$

Because graphite is the thermodynamically most stable allotrope, its standard enthalpy of formation ($\Delta_f H$) is taken as **$0\text{ kJ mol}^{-1}$**, while diamond ($1.90\text{ kJ mol}^{-1}$) and $\text{C}_{60}$ ($38.1\text{ kJ mol}^{-1}$) have positive enthalpies of formation. Other forms of elemental carbon such as **carbon black**, **coke**, and **charcoal** are **impure forms** of graphite or fullerenes.

---

## Progressive Worked Examples

### Example 1: Explaining Oxidation State Stability in Lead Halides

**Question:** Why does $\text{PbCl}_4$ exist at room temperature, whereas $\text{PbI}_4$ does not exist?

**Idea / Strategy:** Compare the stability of $\text{Pb}^{4+}$ vs. $\text{Pb}^{2+}$ using the inert pair effect, and pair that with the relative reducing strength of halide ions ($\text{Cl}^-$ vs. $\text{I}^-$).

1. **Identify the oxidation state of lead:** In both $\text{PbCl}_4$ and $\text{PbI}_4$, lead would be in the $+4$ oxidation state.
2. **Apply the inert pair effect:** For lead (at the bottom of Group 14), the $+2$ oxidation state is much more stable than the $+4$ oxidation state. Therefore, $\text{Pb(IV)}$ is a **very strong oxidising agent** that readily gains two electrons:

$$
\text{Pb(IV)} + 2e^- \longrightarrow \text{Pb(II)}
$$

3. **Compare halide reducing power:** The reducing ability of halide ions increases down Group 17 as size increases:

$$
\text{I}^- > \text{Br}^- > \text{Cl}^-
$$

4. **Draw the conclusion:** Iodide ($\text{I}^-$) is a strong enough reducing agent to reduce $\text{Pb}^{4+}$ to $\text{Pb}^{2+}$ (being oxidised to $\text{I}_2$ in the process), so $\text{PbI}_4$ cannot survive. Chloride ($\text{Cl}^-$) is a much weaker reducing agent and cannot reduce $\text{Pb}^{4+}$ at room temperature, allowing $\text{PbCl}_4$ to remain stable.

### Example 2: Predicting Covalence Expansion and Complex Formation

**Question:** Carbon forms $\text{CCl}_4$ but does not form $[\text{CCl}_6]^{2-}$, whereas silicon forms $\text{SiF}_6^{2-}$ and tin forms $[\text{Sn(OH)}_6]^{2-}$. Explain the difference in maximum covalence and state the hybridisation of the central atom in $\text{SiF}_6^{2-}$.

**Idea / Strategy:** Check whether the central atom has vacant $d$-orbitals in its valence shell to accept additional electron pairs beyond an octet.

1. **Examine carbon:** Carbon belongs to Period 2 ($2s^2 2p^2$). Its valence shell ($n = 2$) contains only one $2s$ and three $2p$ orbitals four orbitals in total, with **no vacant $d$-orbitals**. Thus, carbon's maximum covalence is $4$, and $\text{CCl}_4$ (an electron-precise molecule with $8$ valence electrons around $\text{C}$) cannot accept extra chloride ligands.
2. **Examine silicon and tin:** Silicon ($n = 3$) and tin ($n = 5$) both have **vacant $d$-orbitals** in their valence shells. They can accept lone pairs from donor species (such as $\text{F}^-$ or $\text{OH}^-$) to expand their coordination number to $6$.
3. **Determine hybridisation:** Forming six $\sigma$ bonds around the central atom in $\text{SiF}_6^{2-}$, $[\text{GeCl}_6]^{2-}$, and $[\text{Sn(OH)}_6]^{2-}$ uses one $s$, three $p$, and two $d$ orbitals, giving **$sp^3d^2$ hybridisation**.

### Example 3: Ordering Group 14 Hydrides and Carbon Allotropes

**Question:** Arrange the following in the requested order:
(a) $\text{CH}_4, \text{SiH}_4, \text{SnH}_4, \text{PbH}_4$ in increasing order of **reducing strength**.
(b) Diamond, Graphite, and $\text{C}_{60}$ in decreasing order of **thermodynamic stability**.
(c) Diamond, Graphite, and $\text{C}_{60}$ in increasing order of **$\text{C–C}$ single bond length**.

**Idea / Strategy:** Relate hydride reducing strength to $\text{E–H}$ bond weakening down Group 14, and recall the exact enthalpy of formation and bond-length values for carbon allotropes.

1. **Part (a)   Hydride reducing strength:** Down Group 14, $\text{E–H}$ bond strength decreases, so thermal stability decreases and the hydride loses hydrogen more easily. Therefore, reducing strength increases down the group:

$$
\text{CH}_4 < \text{SiH}_4 < \text{SnH}_4 < \text{PbH}_4
$$

2. **Part (b)   Thermodynamic stability:** Using standard enthalpy of formation ($\Delta_f H^\circ$): Graphite ($0\text{ kJ mol}^{-1}$) is lowest in energy, followed by Diamond ($1.90\text{ kJ mol}^{-1}$), and $\text{C}_{60}$ ($38.1\text{ kJ mol}^{-1}$) is highest. Thus, decreasing thermodynamic stability is:

$$
\text{Graphite} > \text{Diamond} > \text{Fullerene }\text{C}_{60}
$$

3. **Part (c)   $\text{C–C}$ single bond length:** From the structural data:
   - Graphite (in-plane $\text{C–C}$): $141.5\text{ pm}$
   - $\text{C}_{60}$ ($\text{C–C}$ single bond): $143.5\text{ pm}$ (note: its double bond is $138.3\text{ pm}$)
   - Diamond ($\text{C–C}$ single bond): $154\text{ pm}$

   Increasing order of $\text{C–C}$ single bond length:

$$
\text{Graphite } (141.5\text{ pm}) < \text{Fullerene }\text{C}_{60} \text{ single bond } (143.5\text{ pm}) < \text{Diamond } (154\text{ pm})
$$

---

## Quick Formula Summary

| Quantity | Formula / Order | Meaning / Units |
| :--- | :--- | :--- |
| Stability of $+2$ oxidation state | $\text{Ge}^{2+} < \text{Sn}^{2+} < \text{Pb}^{2+}$ | Increases down Group 14 due to inert pair effect |
| Group 14 hydride bond strength & thermal stability | $\text{CH}_4 > \text{SiH}_4 > \text{GeH}_4 > \text{SnH}_4 > \text{PbH}_4$ | Decreases down the group |
| Group 14 hydride reducing & acidic strength | $\text{CH}_4 < \text{SiH}_4 < \text{GeH}_4 < \text{SnH}_4 < \text{PbH}_4$ | Increases down the group |
| Diamond $\text{C–C}$ bond length | $154\text{ pm}$ | Rigid 3D $sp^3$ tetrahedral network |
| Graphite in-plane $\text{C–C}$ bond length | $141.5\text{ pm}$ | Planar $sp^2$ hexagonal rings |
| Graphite interlayer spacing | $340\text{ pm}$ | Distance between sheets held by van der Waals forces |
| $\text{C}_{60}$ bond lengths | $143.5\text{ pm}$ (single), $138.3\text{ pm}$ (double) | $60$ vertices, $20$ hexagons, $12$ pentagons |
| Carat conversion | $1\text{ carat} = 200\text{ mg}$ | Unit used to measure diamond mass in jewellery |
| Carbon allotrope thermodynamic stability | $\text{Graphite} > \text{Diamond} > \text{C}_{60}$ | $\Delta_f H^\circ = 0, 1.90, 38.1\text{ kJ mol}^{-1}$ |

---

## Common Mistakes and JEE Traps

1. **Confusing kinetic stability with thermodynamic stability for diamond:**
   - **Trap:** Assuming diamond is the *thermodynamically* most stable form of carbon because it is the hardest.
   - **Correction:** **Graphite** is thermodynamically most stable ($\Delta_f H^\circ = 0$). **Diamond** is **kinetically** most stable (a metastable phase) because converting it to graphite requires breaking a rigid 3D covalent network.

2. **Reversing the redox roles of $\text{Sn}^{2+}$ and $\text{Pb}^{4+}$:**
   - **Trap:** Treating both $\text{Sn}^{2+}$ and $\text{Pb}^{4+}$ as reducing agents, or forgetting which state each element prefers.
   - **Correction:** Tin forms stable compounds in both states, and $\text{Sn}^{2+}$ readily oxidises to $\text{Sn}^{4+}$, making $\text{Sn}^{2+}$ a **reducing agent**. Lead strongly prefers $+2$ over $+4$, so $\text{Pb}^{4+}$ readily reduces to $\text{Pb}^{2+}$, making $\text{Pb}^{4+}$ a **strong oxidising agent**.

3. **Thinking $\text{C}_{60}$ is fully aromatic like benzene or graphite:**
   - **Trap:** Assuming $sp^2$ hybridisation and delocalised electrons in $\text{C}_{60}$ give it full planar aromatic stability.
   - **Correction:** Because $\text{C}_{60}$ is **non-planar** (curved into a sphere), orbital overlap is less effective; its **aromatic character is diminished** and its **reactivity increases**.

4. **Miscounting rings or ring fusions in $\text{C}_{60}$:**
   - **Trap:** Thinking five-membered rings can fuse with other five-membered rings in Buckminsterfullerene.
   - **Correction:** $\text{C}_{60}$ has **$20$ six-membered rings** and **$12$ five-membered rings**. A six-membered ring fuses with both six- and five-membered rings, but a **five-membered ring can only fuse with six-membered rings**.

---

## Quick Check (Try It Yourself)

1. Why do Group 14 elements form covalent compounds in the $+4$ oxidation state rather than $M^{4+}$ ionic compounds?

<details>
<summary>Show Answer & Explanation</summary>

The sum of the first four ionisation enthalpies ($\Delta_i H_1 + \Delta_i H_2 + \Delta_i H_3 + \Delta_i H_4$) is very high for Group 14 elements. Because removing four electrons to form a bare $M^{4+}$ ion requires too much energy, $+4$ compounds are generally covalent in nature.

</details>

2. Explain why $\text{SiCl}_4$ undergoes hydrolysis in water and forms $\text{SiF}_6^{2-}$, whereas $\text{CCl}_4$ does not.

<details>
<summary>Show Answer & Explanation</summary>

Carbon has no vacant $d$-orbitals in its valence shell ($n = 2$), so its maximum covalence is $4$ and $\text{CCl}_4$ cannot accept lone pairs from water or donor ligands. Silicon ($n = 3$) has vacant $d$-orbitals, allowing it to expand its covalence beyond $4$ to undergo hydrolysis and form $sp^3d^2$-hybridised octahedral complexes such as $\text{SiF}_6^{2-}$.

</details>

3. State the hybridisation, number of five- and six-membered rings, and $\text{C–C}$ bond lengths in Buckminsterfullerene ($\text{C}_{60}$). Why is it considered the only pure form of carbon?

<details>
<summary>Show Answer & Explanation</summary>

In $\text{C}_{60}$, every carbon atom is **$sp^2$ hybridised**. The soccer-ball cage has $60$ vertices composed of **$20$ six-membered rings** and **$12$ five-membered rings**, with $\text{C–C}$ single bond lengths of **$143.5\text{ pm}$** and $\text{C=C}$ double bond lengths of **$138.3\text{ pm}$**. Fullerenes are the only pure form of carbon because their closed, smooth cage structure has **no dangling bonds**.

</details>

