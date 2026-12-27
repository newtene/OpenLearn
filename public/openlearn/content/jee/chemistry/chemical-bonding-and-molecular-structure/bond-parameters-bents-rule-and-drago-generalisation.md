# Bond Parameters, Bent's Rule, and Drago Generalisation

## Introduction

When atoms join to form a molecule, the resulting structure is not a random cluster it has a definite **bond angle**, **bond length**, and **bond energy**. These three quantities, known as **bond parameters**, govern everything from the bent shape of a water molecule to the strength of nitrogen triple bonds in the atmosphere and the reactivity of phosphorus and sulfur halides.

Think of a molecule like a bridge built from rods and joints: the length of each rod is the **bond length**, the angle between two rods at a joint is the **bond angle**, and the force needed to snap a rod is the **bond energy**. Just as engineers adjust rod thickness and joint angles to keep a bridge stable, atoms adjust their orbital character through **Bent's rule**, **Drago generalisation**, and **$d$-orbital contraction** to achieve the lowest possible energy.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Covalent bonding and Lewis structures
- Hybridisation ($sp$, $sp^2$, $sp^3$, $sp^3d$, $sp^3d^2$) and VSEPR shapes
- Periodic trends in atomic size and electronegativity

---

## Bond Angle

The **bond angle** is the angle between any two adjacent bonds around a central atom, measured in degrees ($^\circ$), minutes ($'$), and seconds ($''$). Four main factors control how wide or narrow a bond angle is, and we apply them in a clear priority order.

```mermaid
flowchart TD
    A["Compare Bond Angles"] --> B{"Same hybridisation?"}
    B -- "No" --> C["Higher % s-character gives larger bond angle"]
    B -- "Yes" --> D{"Same number of lone pairs?"}
    D -- "No" --> E["More lone pairs gives smaller bond angle"]
    D -- "Yes" --> F{"Same central atom?"}
    F -- "No" --> G["Higher central atom EN gives larger bond angle"]
    F -- "Yes" --> H["Higher side atom EN gives smaller bond angle; larger side atom gives larger angle"]
```

### 1. Hybridisation and Percentage $s$-Character

An $s$ orbital is spherical and pulls electrons closer to the nucleus, whereas $p$ orbitals are directional and extend farther out. When a central atom uses hybrid orbitals with a higher percentage of $s$-character, the bonding pairs spread farther apart to minimise repulsion, increasing the bond angle:

$$
\text{Bond angle} \propto \%\ s\text{-character}
$$

Comparing $\text{BeCl}_2$, $\text{BCl}_3$, and $\text{CCl}_4$ (all with zero lone pairs on the central atom):

| Molecule | Hybridisation | $\%$ $s$-character | Shape | Bond Angle |
| :--- | :--- | :--- | :--- | :--- |
| $\text{BeCl}_2$ | $sp$ | $50\%$ | Linear | $180^\circ$ |
| $\text{BCl}_3$ | $sp^2$ | $33.3\%$ | Trigonal planar | $120^\circ$ |
| $\text{CCl}_4$ | $sp^3$ | $25\%$ | Tetrahedral | $109^\circ 28'$ |

Thus, the bond angle order is $\text{BeCl}_2 > \text{BCl}_3 > \text{CCl}_4$.

### 2. Number of Lone Pairs

When two molecules have the **same hybridisation** but a **different number of lone pairs**, the lone pairs which are held closer to the central nucleus and occupy more space than bonding pairs push the bond pairs closer together:

$$
\text{Bond angle} \propto \frac{1}{\text{Number of lone pairs}}
$$

For $sp^3$-hybridised hydrides of Period 2:

| Molecule | Hybridisation | Lone Pairs | Shape | Bond Angle |
| :--- | :--- | :--- | :--- | :--- |
| $\text{CH}_4$ | $sp^3$ | $0$ | Tetrahedral | $109^\circ 28'$ |
| $\text{NH}_3$ | $sp^3$ | $1$ | Trigonal pyramidal | $107^\circ$ |
| $\text{H}_2\text{O}$ | $sp^3$ | $2$ | Bent / V-shaped | $104.5^\circ$ |

Thus, $\text{CH}_4 > \text{NH}_3 > \text{H}_2\text{O}$.

### 3. Electronegativity of the Central Atom

When the **hybridisation and number of lone pairs are the same** and the **side atoms are identical**, a more electronegative central atom pulls the shared bonding electron pairs closer to itself. Because the bonding pairs sit closer together near the central atom, bond pair–bond pair ($\text{bp--bp}$) repulsion increases and pushes the bonds farther apart:

$$
\text{Bond angle} \propto \text{Electronegativity of central atom}
$$

For example, oxygen is more electronegative than sulfur, so $\text{H}_2\text{O}$ ($105^\circ$) has a larger bond angle than $\text{H}_2\text{S}$ ($92^\circ$). Across Group 15 and Group 16 hydrides, as we move down the group, the central atom's electronegativity decreases and the bond angle decreases steadily:

| Group 15 Hydride | Bond Angle | Group 16 Hydride | Bond Angle |
| :--- | :--- | :--- | :--- |
| $\text{NH}_3$ | $107^\circ 48'$ | $\text{H}_2\text{O}$ | $104^\circ 28'$ |
| $\text{PH}_3$ | $93^\circ 36'$ | $\text{H}_2\text{S}$ | $92^\circ$ |
| $\text{AsH}_3$ | $91^\circ 48'$ | $\text{H}_2\text{Se}$ | $91^\circ$ |
| $\text{SbH}_3$ | $91^\circ 18'$ | $\text{H}_2\text{Te}$ | $90.5^\circ$ |

Thus:
- $\text{NH}_3 > \text{PH}_3 > \text{AsH}_3 > \text{SbH}_3$
- $\text{H}_2\text{O} > \text{H}_2\text{S} > \text{H}_2\text{Se} > \text{H}_2\text{Te}$

### 4. Electronegativity and Size of Bonded (Side) Atoms

When the **central atom, hybridisation, and number of lone pairs are all the same**, changing the side atoms alters the bond angle in two reinforcing ways. A more electronegative side atom pulls the shared electron pair away from the central atom, reducing $\text{bp--bp}$ repulsion near the centre and shrinking the bond angle. Conversely, a larger side atom experiences greater steric repulsion with neighbouring side atoms, widening the bond angle:

$$
\text{Bond angle} \propto \frac{1}{\text{Electronegativity of bonded atom}} \propto \text{Size of side atom}
$$

Because fluorine is more electronegative than chlorine, and electronegativity decreases down the halogen group ($\text{F} > \text{Cl} > \text{Br} > \text{I}$):
- $\text{OF}_2 < \text{Cl}_2\text{O} < \text{Br}_2\text{O}$
- $\text{PF}_3 < \text{PCl}_3 < \text{PBr}_3 < \text{PI}_3$
- $\text{SF}_2 < \text{SCl}_2 < \text{SBr}_2$

| Molecule | Hybridisation | Bond Angle | Trend in Bonded Atom EN |
| :--- | :--- | :--- | :--- |
| $\text{OF}_2$ | $sp^3$ | $103^\circ\text{--}105^\circ$ | Highest EN ($\text{F}$) |
| $\text{Cl}_2\text{O}$ | $sp^3$ | $109^\circ\text{--}111^\circ$ | Intermediate EN ($\text{Cl}$) |
| $\text{Br}_2\text{O}$ | $sp^3$ | $116^\circ\text{--}118^\circ$ | Lowest EN ($\text{Br}$) |

Similarly, comparing $\text{Cl}_2\text{O}$ and $\text{H}_2\text{O}$, the larger size of $\text{Cl}$ atoms compared to $\text{H}$ atoms gives $\text{Cl}_2\text{O}$ ($110^\circ$) a larger bond angle than $\text{H}_2\text{O}$ ($105^\circ$).

---

## Bond Length

**Bond length** is the average distance between the nuclei of two bonded atoms, normally expressed in angstroms ($\text{\AA}$) or picometres ($\text{pm}$).

### Calculating Bond Length

**Case I: Zero electronegativity difference ($\Delta \text{EN} = 0$)**  
When two atoms have identical electronegativity (such as in a homonuclear bond like $\text{Cl}-\text{Cl}$), the bond length is simply the sum of their covalent radii:

$$
d_{A-B} = r_A + r_B
$$

If $r_A = r_B$, then $d_{A-A} = 2r_A$.

**Case II: Non-zero electronegativity difference ($\Delta \text{EN} \neq 0$)**  
When one atom is more electronegative than the other, partial ionic attraction pulls the nuclei slightly closer together, shortening the bond. This correction is given by the **Schomaker–Stevenson formula**:

$$
d_{A-B} = r_A + r_B - 0.09(x_A - x_B)
$$

where $r_A$ and $r_B$ are the covalent radii of $A$ and $B$ (in $\text{\AA}$), and $x_A - x_B$ is the difference in their electronegativities.

### Factors Affecting Bond Length

1. **Electronegativity difference ($\Delta \text{EN}$):** A larger electronegativity difference increases polar attraction and shortens the bond:

$$
\text{Bond length} \propto \frac{1}{\Delta \text{EN}}
$$

For hydrogen halides: $\text{H}-\text{F} < \text{H}-\text{Cl} < \text{H}-\text{Br} < \text{H}-\text{I}$.

2. **Bond order (number of bonds):** More shared electron pairs between two nuclei pull them closer together:

$$
\text{Bond length} \propto \frac{1}{\text{Bond order}}
$$

| Bond Series | Single Bond | Double Bond | Triple Bond |
| :--- | :--- | :--- | :--- |
| Carbon–Carbon | $\text{C}-\text{C}$ ($1.54\text{ \AA}$) | $\text{C}=\text{C}$ ($1.34\text{ \AA}$) | $\text{C}\equiv\text{C}$ ($1.20\text{ \AA}$) |
| Carbon–Oxygen | $\text{C}-\text{O}$ ($1.43\text{ \AA}$) | $\text{C}=\text{O}$ ($1.20\text{ \AA}$) | $\text{C}\equiv\text{O}$ ($1.13\text{ \AA}$) |
| Carbon–Nitrogen | $\text{C}-\text{N}$ ($1.47\text{ \AA}$) | $\text{C}=\text{N}$ ($1.28\text{ \AA}$) | $\text{C}\equiv\text{N}$ ($1.15\text{ \AA}$) |

3. **Percentage $s$-character:** Orbitals with higher $s$-character are smaller and closer to the nucleus, shortening the bond:

$$
\text{Bond length} \propto \frac{1}{\%\ s\text{-character}}
$$

---

## Bond Energy

When two atoms approach to form a bond, potential energy decreases to a minimum at the equilibrium internuclear distance. The energy released during bond formation is the **bond formation energy**, while the energy required to break the bond is the **bond dissociation energy**. Because measuring dissociation energy is experimentally easier, bond dissociation energy is used as **bond energy**. In diatomic molecules, bond energy equals bond dissociation energy (for example, $\text{N}_2 > \text{O}_2 > \text{H}_2 > \text{F}_2$).

![Potential energy curve versus internuclear distance showing bond length and bond energy](assets/bond-length-energy.webp)
*Figure: Potential energy as a function of internuclear distance, illustrating the energy minimum corresponding to bond formation and equilibrium bond length.*

### Factors Affecting Bond Energy

1. **Electronegativity difference ($\Delta \text{EN}$) and Bond Polarity:** Greater polarity strengthens the electrostatic attraction between bonded atoms:

$$
\text{Bond energy} \propto \Delta \text{EN} \quad \text{and} \quad \text{Bond energy} \propto \text{Bond polarity}
$$

Example: $\text{H}-\text{F} > \text{H}-\text{Cl} > \text{H}-\text{Br} > \text{H}-\text{I}$.

2. **Bond order:** Multiple bonds require more energy to break than single bonds:

$$
\text{Bond energy} \propto \text{Bond order}
$$

Example: $\text{C}-\text{C}$ ($79\text{ kcal}$) $< \text{C}=\text{C}$ ($143.3\text{ kcal}$) $< \text{C}\equiv\text{C}$ ($199.0\text{ kcal}$).

3. **Atomic size:** Smaller atoms allow closer orbital overlap and stronger bonds:

$$
\text{Bond energy} \propto \frac{1}{\text{Atomic size}}
$$

Examples: $\text{C}\equiv\text{C} < \text{C}\equiv\text{N} < \text{N}\equiv\text{N}$, and down Group 14: $\text{C}-\text{C} > \text{Si}-\text{Si} > \text{Ge}-\text{Ge}$.

4. **Lone-pair repulsion and the halogen exception:** Normally, smaller atoms form stronger bonds, but when small Period 2 atoms carry lone pairs, intense electron–electron repulsion weakens the single bond:

$$
\text{Bond energy} \propto \frac{1}{\text{Lone pairs on bonded atoms}}
$$

- Across Period 2 single bonds: $\text{C}-\text{C} > \text{N}-\text{N} > \text{O}-\text{O} > \text{F}-\text{F}$.
- **Halogen exception:** $\text{Cl}-\text{Cl} > \text{Br}-\text{Br} > \text{F}-\text{F} > \text{I}-\text{I}$. Even though $\text{F}$ is the smallest halogen, its high electron density and three lone pairs on each $\text{F}$ atom repel each other strongly across the short $\text{F}-\text{F}$ bond, making $\text{F}_2$ weaker than both $\text{Cl}_2$ and $\text{Br}_2$.
- **Chalcogen comparison:** $\text{S}-\text{S} > \text{O}-\text{O}$ for the same reason lone-pair repulsion is much stronger in the small $\text{O}-\text{O}$ bond than in $\text{S}-\text{S}$.

5. **Resonance:** Delocalisation of $\pi$ electrons stabilises the molecule and increases bond energy (for example, the $\text{C}-\text{C}$ bond energy in benzene increases due to $\pi$ electron delocalisation).

6. **Hybridisation ($\%$ $s$-character):** Greater $s$-character gives shorter, stronger bonds:

$$
\text{Bond energy} \propto \%\ s\text{-character}
$$

Example: $sp\text{-}sp\ (50\%\ s) > sp^2\text{-}sp^2\ (33.3\%\ s) > sp^3\text{-}sp^3\ (25\%\ s)$.

---

## Bent's Rule

Hybrid orbitals around a central atom are not always identical when different atoms or lone pairs are attached. **Bent's rule** explains how a central atom redistributes its $s$- and $p$-character to achieve maximum stability:

1. **A lone pair prefers to occupy the hybrid orbital with a greater percentage of $s$-character.** Because an $s$ orbital lies closer to the nucleus, placing a non-bonding lone pair there maximises nuclear attraction and stabilises the molecule.
2. **A more electronegative atom or group prefers to occupy the hybrid orbital with a smaller percentage of $s$-character (more $p$-character).** Since a highly electronegative substituent pulls the shared electron pair away from the central atom anyway, the central atom saves its low-energy $s$-character for less electronegative groups or lone pairs, letting the electronegative atom bond through a $p$-rich orbital farther from the nucleus.

### Worked Examples on Bent's Rule

### Example 1: Comparing $\text{C}-\text{C}$ Bond Length in $\text{C}_2\text{H}_6$ and $\text{C}_2\text{Cl}_6$

**Idea / Strategy:** Both carbons in $\text{C}_2\text{H}_6$ and $\text{C}_2\text{Cl}_6$ are $sp^3$-hybridised with no lone pairs, so compare the electronegativity of the attached substituents ($\text{H}$ vs $\text{Cl}$) relative to carbon and apply Bent's rule to the $\text{C}-\text{C}$ bond.

1. In $\text{C}_2\text{H}_6$, each carbon is bonded to three $\text{H}$ atoms and one $\text{C}$ atom. Since $\text{C}$ is more electronegative than $\text{H}$, the $\text{C}-\text{C}$ bond receives **less $s$-character** (and more $p$-character), while the $\text{C}-\text{H}$ bonds receive more $s$-character.
2. In $\text{C}_2\text{Cl}_6$, each carbon is bonded to three $\text{Cl}$ atoms and one $\text{C}$ atom. Since $\text{Cl}$ is more electronegative than $\text{C}$, the three $\text{C}-\text{Cl}$ bonds take the orbitals with **less $s$-character**, leaving the $\text{C}-\text{C}$ bond with **more $s$-character** (and less $p$-character).
3. Because bond length increases as $p$-character increases (and decreases as $s$-character increases), the $\text{C}-\text{C}$ bond in $\text{C}_2\text{H}_6$ is longer than in $\text{C}_2\text{Cl}_6$:

$$
d_{\text{C}-\text{C}}(\text{C}_2\text{H}_6) > d_{\text{C}-\text{C}}(\text{C}_2\text{Cl}_6)
$$

### Example 2: Geometry of $\text{PCl}_3\text{F}_2$

**Idea / Strategy:** Identify the steric number and parent geometry of $\text{PCl}_3\text{F}_2$, then place the more electronegative substituents at the positions with lower $s$-character.

![Trigonal bipyramidal molecular geometry showing axial and equatorial positions](assets/trigonal-bipyramidal.webp)
*Figure: Trigonal bipyramidal geometry ($sp^3d$) with two axial and three equatorial positions around the central atom.*

1. Phosphorus in $\text{PCl}_3\text{F}_2$ has $5$ $\sigma$ bonds and $0$ lone pairs, giving $sp^3d$ hybridisation and a **trigonal bipyramidal** geometry.
2. A trigonal bipyramid has three **equatorial** positions (from $s + p_x + p_y$, having $33.3\%$ $s$-character) and two **axial** positions (from $p_z + d_{z^2}$, having lower $s$-character).
3. Fluorine is more electronegative than chlorine. By Bent's rule, the two more electronegative $\text{F}$ atoms occupy the **axial** positions, and the three $\text{Cl}$ atoms occupy the **equatorial** positions.

---

## Drago Generalisation

Why do $\text{PH}_3$ ($93^\circ 36'$) and $\text{H}_2\text{S}$ ($92^\circ$) have bond angles so close to $90^\circ$, instead of the tetrahedral $109^\circ 28'$? **Drago's generalisation** states that when a molecule satisfies all **three** of the following conditions, it is best explained by **no hybridisation** meaning almost pure $p$ atomic orbitals overlap, giving a bond angle of approximately $90^\circ$:

1. The central atom belongs to the **3rd or lower period** of the periodic table.
2. The central atom contains **at least one lone pair** ($\ge 1$ lone pair).
3. The electronegativity of the surrounding atom is **$\le 2.5$** (such as $\text{H}$).

This explains why Group 15 hydrides $\text{PH}_3$, $\text{AsH}_3$, $\text{SbH}_3$ and Group 16 hydrides $\text{H}_2\text{S}$, $\text{H}_2\text{Se}$, $\text{H}_2\text{Te}$ all cluster near $90^\circ\text{--}93^\circ$, whereas Period 2 hydrides $\text{NH}_3$ ($107^\circ 48'$) and $\text{H}_2\text{O}$ ($104^\circ 28'$) undergo $sp^3$ hybridisation.

---

## $d$-Orbital Contraction and Non-Existence of Compounds

Not every molecule that looks plausible on paper can actually exist. Three principles govern whether hypervalent or sterically crowded species form:

1. **Absence of $2d$ orbitals in Period 2:** Nitrogen and oxygen cannot expand their octet because they lack vacant $2d$ orbitals. Therefore, $\text{NCl}_3$ and $\text{OF}_2$ exist, whereas $\text{NCl}_5$ ($\text{NF}_5$), $\text{OF}_4$, and $\text{OF}_6$ do **not** exist. By contrast, Period 3 elements $\text{P}$ and $\text{S}$ have vacant $3d$ orbitals, so $\text{PCl}_5$, $\text{SF}_4$, and $\text{SF}_6$ exist.
2. **$d$-Orbital contraction by electronegative ligands:** $\text{SF}_6$, $\text{PF}_5$, $\text{XeF}_6$, $\text{XeF}_4$, and $\text{XeF}_2$ all exist, whereas their hydrogen analogues $\text{SH}_6$, $\text{PH}_5$, $\text{XeH}_6$, $\text{XeH}_4$, and $\text{XeH}_2$ do **not** exist. Highly electronegative $\text{F}$ atoms pull electron density and cause **$d$-orbital contraction**, bringing the $d$ orbitals close enough in energy to participate in hybridisation. Less electronegative $\text{H}$ atoms cannot contract the $d$ orbitals, so the required hybridisation cannot occur.
3. **Steric crowding and solid-state ion pairs:**
   - $\text{SCl}_6$ does **not** exist because six large $\text{Cl}$ atoms cannot fit around the small sulfur atom (steric crowding), whereas $\text{TeCl}_6$ **exists** because $\text{Te}$ is larger than $\text{S}$.
   - $\text{PI}_5$ in the **vapour phase** does **not** exist due to steric crowding of five large iodine atoms around phosphorus. However, **solid $\text{PI}_5$ exists** by avoiding steric crowding through ion-pair formation as $[\text{PI}_4]^+[\text{I}]^-$.

---

## Progressive Worked Examples

### Example 3: Ordering Bond Angles Using Priority Rules

**Idea / Strategy:** Check hybridisation first, then lone pairs, then central atom electronegativity, and finally side atom electronegativity.

Arrange $\text{BF}_3$, $\text{NH}_3$, $\text{H}_2\text{O}$, and $\text{H}_2\text{S}$ in decreasing order of bond angle.

1. **Hybridisation:** $\text{BF}_3$ is $sp^2$ ($120^\circ$), whereas $\text{NH}_3$ and $\text{H}_2\text{O}$ are $sp^3$ ($\approx 109.5^\circ$ parent). So $\text{BF}_3$ is largest.
2. **Lone pairs ($sp^3$ group):** $\text{NH}_3$ has $1$ lone pair ($107^\circ$), while $\text{H}_2\text{O}$ has $2$ lone pairs ($104.5^\circ$). So $\text{NH}_3 > \text{H}_2\text{O}$.
3. **Central atom EN / Drago rule:** $\text{H}_2\text{S}$ has a Period 3 central atom with $2$ lone pairs and $\text{H}$ side atoms ($\text{EN} \le 2.5$), giving a bond angle of $92^\circ < 104.5^\circ$.

Final order: $\text{BF}_3 > \text{NH}_3 > \text{H}_2\text{O} > \text{H}_2\text{S}$.

### Example 4: Predicting Bond Energy Order in Halogens and Period 2 Single Bonds

**Idea / Strategy:** Combine the inverse atomic-size trend with lone-pair repulsion on small Period 2 atoms.

Explain why the $\text{Cl}-\text{Cl}$ bond energy is greater than $\text{F}-\text{F}$, and why $\text{S}-\text{S} > \text{O}-\text{O}$.

1. Normally, smaller atomic size gives stronger bonds ($\text{F} < \text{Cl} < \text{Br} < \text{I}$ in size).
2. However, $\text{F}$ and $\text{O}$ are very small Period 2 atoms carrying three and two lone pairs respectively. When two $\text{F}$ atoms (or two $\text{O}$ atoms) form a single bond, the lone pairs sit very close together and repel strongly.
3. This repulsion weakens $\text{F}-\text{F}$ and $\text{O}-\text{O}$, giving the experimental orders:

$$
\text{Cl}_2 > \text{Br}_2 > \text{F}_2 > \text{I}_2 \quad \text{and} \quad \text{S}-\text{S} > \text{O}-\text{O}
$$

---

## Quick Formula Summary

| Quantity | Formula / Proportionality | Meaning / Units |
| :--- | :--- | :--- |
| Bond angle vs $s$-character | $\text{Bond angle} \propto \%\ s\text{-character}$ | Degrees ($^\circ$); higher $s$ widens angle |
| Bond angle vs lone pairs | $\text{Bond angle} \propto \dfrac{1}{\text{No. of lone pairs}}$ | Same hybridisation; lone pairs compress angle |
| Bond length ($\Delta \text{EN} = 0$) | $d_{A-B} = r_A + r_B$ | $\text{\AA}$; sum of covalent radii |
| Schomaker–Stevenson formula | $d_{A-B} = r_A + r_B - 0.09(x_A - x_B)$ | $\text{\AA}$; $x_A - x_B$ is EN difference |
| Bond length vs bond order | $\text{Bond length} \propto \dfrac{1}{\text{Bond order}}$ | Higher bond order shortens bond |
| Bond energy vs bond order | $\text{Bond energy} \propto \text{Bond order}$ | $\text{kcal/mol}$ or $\text{kJ/mol}$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming $\text{F}_2$ has the highest bond energy among halogens because $\text{F}$ is the smallest atom.  
   **Right:** Lone-pair repulsion in the tiny $\text{F}-\text{F}$ bond weakens it, so the true order is $\text{Cl}_2 > \text{Br}_2 > \text{F}_2 > \text{I}_2$.

2. **Wrong:** Placing $\text{F}$ atoms at equatorial positions in $\text{PCl}_3\text{F}_2$ to keep them away from each other.  
   **Right:** By Bent's rule, more electronegative $\text{F}$ atoms prefer orbitals with **lower $s$-character**, which are the **axial** positions in a trigonal bipyramid.

3. **Wrong:** Assigning $sp^3$ hybridisation and a $\sim 109^\circ$ bond angle to $\text{PH}_3$ or $\text{H}_2\text{S}$.  
   **Right:** Both satisfy Drago's three conditions (Period 3 central atom, $\ge 1$ lone pair, surrounding atom $\text{EN} \le 2.5$), so they use almost pure $p$ orbitals with bond angles near $90^\circ$ ($\text{PH}_3 \approx 93^\circ 36'$, $\text{H}_2\text{S} = 92^\circ$).

4. **Wrong:** Thinking $\text{PI}_5$ does not exist in any state, or that $\text{SH}_6$ exists like $\text{SF}_6$.  
   **Right:** $\text{PI}_5$ exists as a solid in the ionic form $[\text{PI}_4]^+[\text{I}]^-$ (only vapour-phase $\text{PI}_5$ does not exist), and $\text{SH}_6$ does not exist because $\text{H}$ cannot cause $d$-orbital contraction.

---

## Quick Check (Try It Yourself)

1. Arrange $\text{OF}_2$, $\text{Cl}_2\text{O}$, and $\text{Br}_2\text{O}$ in increasing order of bond angle and explain why.

<details>
<summary>Show Answer & Explanation</summary>

$$\text{OF}_2 < \text{Cl}_2\text{O} < \text{Br}_2\text{O}$$

All three molecules have the same central atom ($\text{O}$), $sp^3$ hybridisation, and two lone pairs. As the electronegativity of the side atom decreases ($\text{F} > \text{Cl} > \text{Br}$) and its size increases, electron density stays closer to $\text{O}$ and steric repulsion between side atoms increases, widening the bond angle ($103^\circ\text{--}105^\circ < 109^\circ\text{--}111^\circ < 116^\circ\text{--}118^\circ$).

</details>

2. Using Bent's rule, state which molecule has the shorter $\text{C}-\text{C}$ bond: $\text{C}_2\text{H}_6$ or $\text{C}_2\text{Cl}_6$.

<details>
<summary>Show Answer & Explanation</summary>

$\text{C}_2\text{Cl}_6$ has the shorter $\text{C}-\text{C}$ bond ($d_{\text{C}-\text{C}}(\text{C}_2\text{H}_6) > d_{\text{C}-\text{C}}(\text{C}_2\text{Cl}_6)$).

In $\text{C}_2\text{Cl}_6$, the highly electronegative $\text{Cl}$ atoms take hybrid orbitals with less $s$-character, increasing the $\%$ $s$-character in the $\text{C}-\text{C}$ bond and shortening it.

</details>

3. Why does $\text{TeCl}_6$ exist whereas $\text{SCl}_6$ does not, and why does $\text{SF}_6$ exist whereas $\text{SH}_6$ does not?

<details>
<summary>Show Answer & Explanation</summary>

- **$\text{TeCl}_6$ vs $\text{SCl}_6$:** Tellurium is much larger than sulfur ($\text{size of Te} > \text{size of S}$), so six $\text{Cl}$ atoms can fit around $\text{Te}$ without excessive steric crowding, whereas $\text{SCl}_6$ fails due to steric crowding.
- **$\text{SF}_6$ vs $\text{SH}_6$:** Highly electronegative $\text{F}$ causes **$d$-orbital contraction** in sulfur, enabling $sp^3d^2$ hybridisation; less electronegative $\text{H}$ cannot contract the $d$ orbitals, so $\text{SH}_6$ does not exist.

</details>

