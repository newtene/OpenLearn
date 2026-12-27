## Introduction

Why is water a liquid at room temperature while hydrogen sulfide ($\text{H}_2\text{S}$) a heavier molecule from the same periodic group is a gas? Why does ice float on liquid water instead of sinking? And how can noble gases like helium or neon be liquefied at all if their atoms do not form covalent or ionic bonds?

Think of molecules in a room like people at a gathering. Covalent and ionic bonds are the strong, permanent connections holding each person's body together. Between different people, however, there are weaker social interactions some people are drawn strongly together across the room, while others only nudge each other lightly when they pass close by. In chemistry, these weaker attractions between molecules (or within different parts of the same large molecule) are **hydrogen bonds** and **van der Waals forces**. Even though they are much weaker than covalent or ionic bonds (weak intermolecular bonds have energies around $2.42\text{ kJ/mol}$, compared to roughly $200\text{ kJ/mol}$ for strong interatomic bonds), they govern boiling points, melting points, solubility, viscosity, surface tension, and the physical states of matter.

**Prerequisites:** Before starting, you should be comfortable with electronegativity (the tendency of an atom to attract shared electrons), polar covalent bonds ($\delta^+$ and $\delta^-$ partial charges), molecular dipole moments, and basic hybridization ($sp$, $sp^2$, $sp^3$).

---

## What Is Hydrogen Bonding?

When hydrogen is covalently bonded to a very electronegative atom, the shared electron pair is pulled strongly away from hydrogen. Because hydrogen has no inner core of electrons, its bare proton becomes partially exposed with a significant positive charge ($\delta^+$), while the electronegative atom acquires a partial negative charge ($\delta^-$). This positively polarized hydrogen can then attract a lone pair or negative end on a neighboring electronegative atom.

**Hydrogen bonding** is defined as an electrostatic attractive force between a covalently bonded hydrogen atom of one molecule and an electronegative atom ($F$, $O$, $N$, or an $sp$-hybridized carbon).

Key features of hydrogen bonding:
- It is formed in **polar covalent compounds**, not in non-polar covalent compounds or ionic compounds.
- It is a very weak bond compared to covalent or ionic bonds, yet it is **stronger than van der Waals forces**.
- Because it involves attraction between permanent partial charges, it is also viewed as a specialized, strong form of **dipole-dipole attraction**:

$$
\text{H}^{\delta+} - \text{F}^{\delta-} \cdots \text{H}^{\delta+} - \text{F}^{\delta-} \cdots \text{H}^{\delta+} - \text{F}^{\delta-}
$$

### Conditions for Hydrogen Bonding

Not every molecule containing hydrogen can form hydrogen bonds. Two main conditions must be satisfied:

1. **High electronegativity of the atom attached to H:** Hydrogen must be covalently bonded to a highly electronegative element such as fluorine ($F$), oxygen ($O$), or nitrogen ($N$).
   - **Special case ($sp$-hybridized carbon in $\text{HCN}$):** Carbon normally does not form hydrogen bonds, but in hydrogen cyanide ($\text{H}-\text{C}\equiv\text{N}$), the carbon is $sp$-hybridized due to the $-\text{C}\equiv\text{N}$ triple bond. This increases the electronegativity of both carbon and nitrogen enough for hydrogen bonding to occur:

$$
\text{H}-\text{C}\equiv\text{N} \cdots \text{H}-\text{C}\equiv\text{N} \cdots \text{H}-\text{C}\equiv\text{N}
$$

2. **Small atomic size of the electronegative element:** A smaller atom concentrates the partial negative charge into a tighter region, creating a stronger electrostatic pull on $\text{H}^{\delta+}$.
   - Decreasing order of atomic size: $N > O > F$
   - Decreasing order of electronegativity: $F (4.0) > O (3.5) > N (3.0)$

Combining these two factors gives the intuitive proportionality for hydrogen bond strength:

$$
\text{Strength of H-bond} \propto \frac{\text{Electronegativity of } Z}{\text{Atomic size of } Z}
$$

where $Z$ is the electronegative atom ($F$, $O$, or $N$). Since fluorine has the highest electronegativity and the smallest atomic size among the three, an individual $\text{H}-\text{F} \cdots \text{H}-\text{F}$ hydrogen bond is stronger than an $\text{O}-\text{H} \cdots \text{O}$ or $\text{N}-\text{H} \cdots \text{N}$ bond.

---

## Types of Hydrogen Bonding

Hydrogen bonds are classified based on whether the attraction occurs *between* different molecules or *within* a single molecule.

```mermaid
flowchart TD
    A[Hydrogen Bonding] --> B[Intermolecular H-Bonding]
    A --> C[Intramolecular H-Bonding]
    B --> D[Homo-intermolecular: same compound, e.g., H2O, HF]
    B --> E[Hetero-intermolecular: different compounds, e.g., alcohol + water]
    C --> F[Chelation / ring formation within one molecule, e.g., o-hydroxybenzaldehyde]
```

### Intermolecular Hydrogen Bonding

**Intermolecular hydrogen bonding** occurs between two or more molecules of either the same compound or different compounds. Because it links separate molecules together into larger clusters or networks, **more molecular association takes place**, giving intermolecular hydrogen bonding greater overall strength in affecting bulk properties.

![2D diagram of intermolecular hydrogen bonding between water molecules](assets/h-bond-water.webp)
*Figure: Intermolecular hydrogen bonding between partial positive hydrogen and partial negative oxygen atoms in liquid water.*

It has two subtypes:

1. **Homo-intermolecular hydrogen bonding:** Occurs between molecules of the **same** compound.
   - **Water ($\text{H}_2\text{O}$):** Each $\text{H}_2\text{O}$ molecule can attach to $4$ other $\text{H}_2\text{O}$ molecules, so the **extent** of hydrogen bonding is very high.
   - **Hydrogen fluoride ($\text{HF}$):** The **strength** of each individual hydrogen bond is greater in $\text{HF}$ than in $\text{H}_2\text{O}$ because fluorine has higher electronegativity than oxygen.
2. **Hetero-intermolecular hydrogen bonding:** Occurs between molecules of **different** compounds, such as between an alcohol ($\text{R}-\text{O}-\text{H}$) and water ($\text{H}-\text{O}-\text{H}$):

$$
\text{R}-\text{O}-\text{H} \cdots \text{O}(\text{H})-\text{H} \cdots \text{O}(\text{R})-\text{H}
$$

### Intramolecular Hydrogen Bonding

**Intramolecular hydrogen bonding** takes place **within the same molecule**. A hydrogen atom bonded to an electronegative element of one functional group forms a hydrogen bond with another electronegative element located at the nearest position on the same molecule.

Key characteristics:
- Most commonly observed in organic compounds.
- Results in ring formation, a process called **chelation**.
- Produces **less association** between separate molecules compared to intermolecular hydrogen bonding, so its effect on intermolecular attraction is weaker.
- **Examples:** *o*-hydroxybenzaldehyde (salicylaldehyde), *o*-nitrophenol, *o*-fluorophenol, and chloral hydrate.

---

## Applications of Hydrogen Bonding

Because hydrogen bonding alters how strongly molecules hold onto one another, it dramatically changes physical properties.

### Solubility

When a solute dissolves in water, its molecules must interact favorably with water molecules.
- **Intermolecular H-bonding increases solubility:** Organic compounds that can form intermolecular hydrogen bonds with water (a polar solvent) dissolve readily. Examples include alcohols ($\text{R}-\text{OH}$), glucose, and fructose.
- Compounds like alkanes, ketones, and most ethers cannot form strong H-bonds with water and are generally insoluble. Among ethers, dimethyl ether ($\text{CH}_3\text{OCH}_3$) is soluble in water, whereas diethyl ether is only partially soluble because its bulky ethyl groups interrupt H-bonding. Thus:

$$
\text{CH}_3\text{OCH}_3 < \text{CH}_3\text{OH} \quad (\text{solubility in water})
$$

- **Intramolecular H-bonding decreases solubility:** Compare *p*-hydroxybenzaldehyde and *o*-hydroxybenzaldehyde. In *p*-hydroxybenzaldehyde, the $-\text{OH}$ and $-\text{CHO}$ groups are far apart, so it forms intermolecular H-bonds with water and dissolves. In *o*-hydroxybenzaldehyde, the adjacent $-\text{OH}$ and $-\text{CHO}$ groups form an intramolecular H-bond (chelate), tying up the hydrogen so it is not free to bond with water making it insoluble/much less soluble in water.

### Viscosity

**Viscosity** is a liquid's resistance to flow. Stronger intermolecular association makes it harder for molecules to slide past one another.

$$
\text{Viscosity} \propto \text{Extent of H-bonding} \propto \text{Number of } -\text{OH groups}
$$

Important viscosity orders:
- Increasing number of $-\text{OH}$ groups: $\text{CH}_3\text{OH} < \text{glycol } (\text{CH}_2\text{OH}-\text{CH}_2\text{OH}) < \text{glycerol } (\text{CH}_2\text{OH}-\text{CHOH}-\text{CH}_2\text{OH})$
- Comparing H-bonding extent: $\text{H}_2\text{O} > \text{CH}_3\text{OH} > \text{CH}_3\text{OCH}_3$
- Oxyacids: $\text{H}_3\text{PO}_4 > \text{H}_2\text{SO}_4 > \text{HNO}_3$

### Surface Tension

Molecules at the surface of a liquid are pulled inward by neighboring molecules. The stronger the intermolecular H-bonding, the stronger this inward pull:

$$
\text{Surface tension of a liquid} \propto \text{Extent of H-bonding}
$$

### Melting Point and Boiling Point

Extra thermal energy is required to break intermolecular hydrogen bonds during melting or boiling.
- **Intermolecular H-bonding raises M.P. and B.P.:** $\text{H}_2\text{O} > \text{CH}_3\text{OH} > \text{CH}_3-\text{O}-\text{CH}_3$.
- **Hydride anomalies:** Normally, boiling point increases down a group as molecular mass increases. However, $\text{NH}_3$, $\text{H}_2\text{O}$, and $\text{HF}$ show a sudden jump in boiling point due to intermolecular H-bonding:
  - Group 16 hydrides: $\text{H}_2\text{O} > \text{TeH}_2 > \text{SeH}_2 > \text{H}_2\text{S}$
  - Group 17 hydrides: $\text{HF} > \text{HI} > \text{HBr} > \text{HCl}$
- **Intramolecular H-bonding lowers M.P. and B.P.:** Ring formation satisfies the H-bond internally, leaving only weak van der Waals forces between separate molecules. Therefore, *ortho*-derivatives with intramolecular H-bonding have lower M.P. and B.P. than *para*-derivatives with intermolecular H-bonding:

$$
\text{o-derivative} < \text{p-derivative} \quad (\text{M.P. and B.P.})
$$

### Volatility

**Volatility** (how easily a liquid vaporizes) works opposite to intermolecular attraction:

$$
\text{Volatility} \propto \frac{1}{\text{H-bonding strength}}
$$

Because intramolecular H-bonding creates weaker attraction between separate molecules than intermolecular H-bonding, compounds with intramolecular H-bonding are more volatile:

$$
\text{Intramolecular H-bonding} > \text{Intermolecular H-bonding} \quad (\text{volatility})
$$

### Molecular Weight and Dimerization

In acetic acid ($\text{CH}_3\text{COOH}$), two molecules pair up through two intermolecular hydrogen bonds to form a **dimer**. As a result, the observed molecular weight of acetic acid is **double** that of its simple molecular formula.

![3D space-filling model of an acetic acid dimer held together by hydrogen bonds](assets/acetic-acid-dimer.webp)
*Figure: Two acetic acid molecules forming a hydrogen-bonded dimer, doubling the apparent molecular weight.*

### Physical States and the Density of Ice

- **Physical states:** Because $\text{H}_2\text{O}$ molecules are held together by extensive intermolecular H-bonding, $\text{H}_2\text{O}$ is a **liquid** at room temperature, whereas $\text{H}_2\text{S}$ (which lacks H-bonding) is a **gas**.
- **Lower density of ice than water:** Both liquid water and ice have hydrogen bonding, yet ice is less dense than liquid water. When water freezes, each $\text{H}_2\text{O}$ molecule forms **four hydrogen bonds in a tetrahedral manner**, creating an **open cage-like crystal structure**. This open cage traps empty space and increases the volume of ice for the same mass, lowering its density compared to liquid water.

![Open cage-like tetrahedral crystal lattice of ice Ih formed by hydrogen bonding](assets/ice-crystal-lattice.webp)
*Figure: Open cage-like tetrahedral crystal structure of ice formed by four hydrogen bonds per water molecule.*

---

## Van der Waals Forces and Other Weak Interactions

What holds molecules together when there is no hydrogen bonding for example, in $\text{Cl}_2$, $\text{N}_2$, or noble gases? **Van der Waals forces** are the weakest type of intermolecular forces. They are **non-directional, non-valence cohesive forces** acting between molecules, and the attraction between any two molecules is independent of the presence of other molecules. They explain why even inert gases can exist in liquid and solid states at low temperatures.

### Types of Van der Waals Forces

| Interaction Type | Species Involved | Mechanism & Examples | Energy-Distance Law |
| :--- | :--- | :--- | :--- |
| **Dipole-dipole** | Two polar molecules | Attraction between oppositely charged poles ($\delta^+$ and $\delta^-$); e.g., $\text{H}_2\text{O}$, $\text{HF}$, $\text{NH}_3$, $\text{HCl}$. Weaker than ion-dipole. | $E \propto \frac{1}{r^3}$ (stationary polar molecules) |
| **Dipole-induced dipole** | Polar + non-polar molecule | The polar molecule distorts the electron cloud of the non-polar molecule, inducing a temporary dipole; e.g., $\text{H}_2\text{O}$ and $\text{Cl}_2$. | $E \propto \frac{1}{r^6}$ |
| **Instantaneous dipole-induced dipole (London dispersion)** | Non-polar molecules or noble gas atoms | Fleeting, instantaneous electron-cloud asymmetry induces a dipole in a neighbor; very weak, significant at low temperatures; e.g., $\text{F}_2$, $\text{Cl}_2$, $\text{N}_2$, noble gases. | $E \propto \frac{1}{r^6}$ |

**Factors affecting London dispersion forces:**
1. **Size of the molecule** (larger size $\rightarrow$ stronger dispersion forces)
2. **Number of polarisable electrons** (more polarisable electrons $\rightarrow$ stronger dispersion forces)
3. **Molecular mass** (higher molecular mass $\rightarrow$ stronger dispersion forces)

### Other Weak Interactions: Ion-Dipole and Ion-Induced Dipole

1. **Ion-dipole attraction:** Ions attract polar molecules the negative pole of the polar molecule aggregates around cations, and the positive pole aggregates around anions. This is observed during the solvation (hydration) of sodium chloride ($\text{Na}^+\text{Cl}^-$) in water: the $\delta^-$ oxygen ends of $\text{H}_2\text{O}$ surround $\text{Na}^+$, while the $\delta^+$ hydrogen ends surround $\text{Cl}^-$.
   - Energy-distance relationship: $E \propto \frac{1}{r^2}$
2. **Ion-induced dipole attraction:** When a non-polar molecule comes in contact with an ion, its electron cloud gets polarised, and the oppositely charged induced end is attracted by the ion (for example, attraction between $\text{Na}^+$ and a $\text{Cl}_2$ molecule).
   - Energy-distance relationship: $E \propto \frac{1}{r^4}$

![Hydration of sodium and chloride ions by polar water molecules via ion-dipole attraction](assets/nacl-hydration.webp)
*Figure: Ion-dipole attraction during NaCl dissolution in water, with water poles oriented around Na+ and Cl- ions.*

*(For comparison, full **ionic interaction** between two ions follows $E \propto \frac{1}{r}$.)*

---

## Progressive Worked Examples

### Example 1: Identifying Hydrogen Bonding and Comparing Strength

Compare the hydrogen bonding in $\text{HF}$, $\text{H}_2\text{O}$, and $\text{HCN}$:
1. Why does $\text{HCN}$ form hydrogen bonds even though hydrogen is bonded to carbon?
2. Which has a stronger individual hydrogen bond: $\text{HF}$ or $\text{H}_2\text{O}$? Why does $\text{H}_2\text{O}$ still have a higher boiling point than $\text{HF}$?

**Idea / Strategy:** Check the hybridization and electronegativity of the atom attached to H, apply $\text{Strength} \propto \text{EN}_Z / \text{size}_Z$, and distinguish between *individual bond strength* and *extent of H-bonding*.

**Step 1:** In $\text{H}-\text{C}\equiv\text{N}$, the carbon atom is $sp$-hybridized due to the triple bond. High $s$-character increases the electronegativity of carbon (and nitrogen), making the $\text{C}-\text{H}$ bond polar enough for $\text{H}-\text{C}\equiv\text{N} \cdots \text{H}-\text{C}\equiv\text{N}$ hydrogen bonding.

**Step 2:** Comparing individual H-bond strength using $\text{EN}_Z / \text{size}_Z$: fluorine has higher electronegativity ($4.0$) and smaller atomic size than oxygen ($3.5$). Therefore, an individual H-bond in $\text{HF}$ is stronger than in $\text{H}_2\text{O}$.

**Step 3:** However, each $\text{H}_2\text{O}$ molecule forms hydrogen bonds with $4$ neighboring $\text{H}_2\text{O}$ molecules, giving a greater **extent** of H-bonding. Consequently, $\text{H}_2\text{O}$ has a higher boiling point than $\text{HF}$.

### Example 2: Solubility and Volatility of Isomers

Explain why *p*-hydroxybenzaldehyde is soluble in water and has a higher boiling point, whereas *o*-hydroxybenzaldehyde is insoluble in water and more volatile.

**Idea / Strategy:** Determine whether each isomer forms intermolecular or intramolecular H-bonding.

**Step 1:** In *o*-hydroxybenzaldehyde (salicylaldehyde), the $-\text{OH}$ and $-\text{CHO}$ groups are adjacent. They form an **intramolecular H-bond** (chelation), creating a ring within the same molecule.

**Step 2:** Because the hydrogen is locked in an internal ring, it is not free to form H-bonds with water molecules, so *o*-hydroxybenzaldehyde cannot dissolve in water. Moreover, attraction *between* separate molecules is reduced to weak van der Waals forces, giving it a lower boiling point and higher volatility.

**Step 3:** In *p*-hydroxybenzaldehyde, the groups are far apart, preventing intramolecular chelation. It forms **intermolecular H-bonds** with water (making it soluble) and with other *p*-hydroxybenzaldehyde molecules (raising its boiling point and lowering its volatility).

### Example 3: Boiling Point Trends in Group 16 and Group 17 Hydrides

Arrange the following in decreasing order of boiling point and justify the position of the first member in each series:
1. $\text{H}_2\text{O}$, $\text{H}_2\text{S}$, $\text{H}_2\text{Se}$, $\text{H}_2\text{Te}$
2. $\text{HF}$, $\text{HCl}$, $\text{HBr}$, $\text{HI}$

**Idea / Strategy:** Combine the general molecular-mass trend (London dispersion forces) with the hydrogen-bonding anomaly for the lightest member.

**Step 1:** Without H-bonding, boiling points decrease as molecular mass decreases down the series from $\text{TeH}_2 \to \text{SeH}_2 \to \text{H}_2\text{S}$ (and $\text{HI} \to \text{HBr} \to \text{HCl}$).

**Step 2:** Both $\text{H}_2\text{O}$ and $\text{HF}$ exhibit strong intermolecular H-bonding, causing a sudden jump to the highest boiling point in their respective groups:
- Group 16: $\text{H}_2\text{O} > \text{TeH}_2 > \text{SeH}_2 > \text{H}_2\text{S}$
- Group 17: $\text{HF} > \text{HI} > \text{HBr} > \text{HCl}$

### Example 4: Comparing Viscosity and Energy-Distance Scaling

1. Arrange $\text{CH}_3\text{OH}$, glycol, and glycerol in increasing order of viscosity.
2. How does the interaction energy $E$ change if the distance $r$ between two species is doubled ($r \to 2r$) for (a) an ion-dipole pair and (b) two non-polar molecules interacting via London dispersion forces?

**Idea / Strategy:** Use $\text{Viscosity} \propto \text{number of } -\text{OH}$ groups, and apply the $1/r^n$ scaling laws.

**Step 1:** Viscosity increases with the number of $-\text{OH}$ groups (extent of H-bonding):
- $\text{CH}_3\text{OH}$ has $1$ $-\text{OH}$ group, glycol has $2$, and glycerol has $3$.
- Increasing viscosity order: $\text{CH}_3\text{OH} < \text{glycol} < \text{glycerol}$.

**Step 2:** Apply the energy-distance laws:
- For **ion-dipole** interaction, $E \propto \frac{1}{r^2}$. Doubling $r$ changes $E$ by a factor of $\frac{1}{2^2} = \frac{1}{4}$.
- For **London dispersion** (instantaneous dipole-induced dipole) interaction, $E \propto \frac{1}{r^6}$. Doubling $r$ changes $E$ by a factor of $\frac{1}{2^6} = \frac{1}{64}$.

---

## Quick Formula Summary

| Quantity / Relationship | Formula / Proportionality | Meaning / Application |
| :--- | :--- | :--- |
| H-bond strength | $\text{Strength} \propto \frac{\text{EN}_Z}{\text{size}_Z}$ | Increases with electronegativity of $Z$ and decreases with atomic size ($F > O > N$) |
| Viscosity | $\text{Viscosity} \propto \text{Extent of H-bonding} \propto -\text{OH groups}$ | More $-\text{OH}$ groups give higher resistance to flow |
| Surface tension | $\text{Surface tension} \propto \text{Extent of H-bonding}$ | Stronger H-bonding increases inward surface pull |
| Volatility | $\text{Volatility} \propto \frac{1}{\text{H-bonding strength}}$ | Stronger intermolecular H-bonding lowers volatility |
| Ionic interaction energy | $E \propto \frac{1}{r}$ | Longest-range electrostatic attraction |
| Ion-dipole energy | $E \propto \frac{1}{r^2}$ | Hydration of ions such as $\text{Na}^+$ and $\text{Cl}^-$ in water |
| Dipole-dipole energy | $E \propto \frac{1}{r^3}$ | Stationary polar molecules |
| Ion-induced dipole energy | $E \propto \frac{1}{r^4}$ | Polarisation of non-polar molecule by an ion (e.g., $\text{Na}^+$ with $\text{Cl}_2$) |
| Dipole-induced dipole & London dispersion energy | $E \propto \frac{1}{r^6}$ | Shortest-range van der Waals attractions |

---

## Common Mistakes and JEE Traps

- **Wrong:** *HF has a higher boiling point than $\text{H}_2\text{O}$ because fluorine is more electronegative than oxygen.*
  **Right:** Individual H-bonds are stronger in $\text{HF}$, **but** $\text{H}_2\text{O}$ has a greater *extent* of H-bonding (each $\text{H}_2\text{O}$ bonds to $4$ neighbors), so $\text{H}_2\text{O}$ has the higher boiling point.

- **Wrong:** *Intramolecular H-bonding increases the boiling point and water solubility of ortho-substituted compounds.*
  **Right:** Intramolecular H-bonding (chelation) ties up the hydrogen internally, leaving only weak van der Waals forces between molecules. Thus, *o*-derivatives have **lower** M.P./B.P., **higher** volatility, and **lower** water solubility than *p*-derivatives.

- **Wrong:** *Ice has a higher density than liquid water because H-bonding pulls water molecules closer together when frozen.*
  **Right:** In ice, each $\text{H}_2\text{O}$ forms four tetrahedral H-bonds, creating an **open cage-like crystal structure** with larger volume, so ice has a **lower** density than liquid water.

- **Wrong:** *Dipole-induced dipole and ion-induced dipole interactions follow the same distance law.*
  **Right:** Ion-induced dipole follows $E \propto \frac{1}{r^4}$, whereas dipole-induced dipole (and London dispersion) follows $E \propto \frac{1}{r^6}$.

---

## Quick Check (Try It Yourself)

1. Why is the experimentally observed molecular weight of acetic acid ($\text{CH}_3\text{COOH}$) double its formula weight?

<details>
<summary>Show Answer & Explanation</summary>

Acetic acid undergoes **dimer formation** via intermolecular hydrogen bonding between two $\text{CH}_3\text{COOH}$ molecules. Because two molecules associate into a single dimer unit, the effective molecular weight doubles.

</details>

2. Arrange $\text{H}_3\text{PO}_4$, $\text{H}_2\text{SO}_4$, and $\text{HNO}_3$ in decreasing order of viscosity, and state the principle behind it.

<details>
<summary>Show Answer & Explanation</summary>

Decreasing order of viscosity: $\text{H}_3\text{PO}_4 > \text{H}_2\text{SO}_4 > \text{HNO}_3$. Viscosity is directly proportional to the extent of hydrogen bonding (and the number of $-\text{OH}$ groups available for H-bonding).

</details>

3. What type of weak interaction occurs between $\text{Na}^+$ and $\text{Cl}_2$, and how does its interaction energy depend on distance $r$?

<details>
<summary>Show Answer & Explanation</summary>

This is an **ion-induced dipole** attraction: the $\text{Na}^+$ ion polarises the electron cloud of the non-polar $\text{Cl}_2$ molecule and attracts the induced negative end. Its interaction energy scales as:

$$
E \propto \frac{1}{r^4}
$$

</details>

