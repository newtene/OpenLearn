## Introduction

Why do two molecules with three atoms like carbon dioxide ($\text{CO}_2$) and water ($\text{H}_2\text{O}$) behave completely differently? Carbon dioxide is a straight, linear gas, whereas water is bent into a V-shape and forms a life-sustaining liquid. The secret lies in the **three-dimensional shape** (molecular geometry) of the molecule, which governs its polarity, boiling point, reactivity, and biological function.

Think of electron pairs around a central atom like inflated balloons tied together at a single knot. If you tie two balloons together, they naturally push apart to point in opposite directions ($180^\circ$). Tie three together, and they spread into a flat triangle ($120^\circ$). Add a fourth, and they pop out into three dimensions to form a pyramid-like tetrahedron ($109^\circ 28'$). Nobody forces the balloons into these shapes they simply settle into the arrangement where they crowd each other the least.

Before diving into this lesson, you should be comfortable with:
- Counting **valence electrons** of main-group atoms.
- Drawing basic **Lewis structures** (identifying single $\sigma$-bonds and unshared **lone pairs**).
- The concept of **hybridisation** ($sp, sp^2, sp^3, sp^3d, sp^3d^2, sp^3d^3$) via the steric number:

$$
\text{Steric Number (S.N.)} = \text{Number of } \sigma\text{-bonds around central atom} + \text{Number of lone pairs on central atom}
$$

---

## Postulates of VSEPR Theory (Gillespie and Nyholm, 1957)

Because covalent bonds have directional characteristics, molecules with covalent bonds possess definite geometries. In 1957, **Gillespie and Nyholm** proposed the **Valence Shell Electron Pair Repulsion (VSEPR)** theory to predict the shape of covalent molecules by finding the most stable configuration of bond angles.

Here are the core postulates of VSEPR theory:

- **Localised electron pairs:** Electron pairs in the valence shell of the central atom whether **bond pairs (b.p.)** or **lone pairs (l.p.)** are regarded as occupying localised orbitals. These orbitals arrange themselves in space so as to **minimize mutual electronic repulsions**.
- **Maximum separation:** The electronic repulsion between two pairs of electrons is minimum when they are **as far apart as possible**.
- **Repulsion hierarchy:** Not all electron pairs repel equally. A lone pair is held by only one nucleus, so its electron cloud is more spread out and exerts greater repulsion than a bond pair (which is shared between two nuclei). The magnitude of electronic repulsions follows the strict order:

$$
\text{lone pair–lone pair (lp–lp)} > \text{lone pair–bond pair (lp–bp)} > \text{bond pair–bond pair (bp–bp)}
$$

```mermaid
flowchart TD
    A["Determine Central Atom & Lewis Structure"] --> B["Count sigma-bonds (b.p.) and lone pairs (l.p.)"]
    B --> C["Calculate Steric Number: S.N. = b.p. + l.p."]
    C --> D["Identify Hybridisation & Basic Electron Geometry"]
    D --> E{"Are lone pairs present?"}
    E -- "No (l.p. = 0)" --> F["Molecular Shape = Basic Geometry (Ideal Angles)"]
    E -- "Yes (l.p. > 0)" --> G["Apply lp-lp > lp-bp > bp-bp Repulsion"]
    G --> H["Determine Actual Shape & Distorted Bond Angles"]
```

---

## Distortion of Bond Angles Due to Lone Pairs

When a central atom has no lone pairs, all hybrid orbitals are equivalent bond pairs, and the molecule adopts a symmetric, ideal geometry. However, when one or more bond pairs are replaced by lone pairs, the stronger **lp–bp** and **lp–lp** repulsions push the bonding pairs closer together. As a result, the actual shape is slightly **distorted** from the basic geometry, and the bond angle decreases as the number of lone pairs increases (for the same hybridisation):

$$
\text{Bond angle} \propto \frac{1}{\text{Number of lone pairs}}
$$

Consider the classic $sp^3$ series where the total number of hybrid orbitals is 4:

### Methane ($\text{CH}_4$): 4 b.p. + 0 l.p.

Carbon has 4 bond pairs and 0 lone pairs. All four $\text{C}-\text{H}$ bond pairs repel each other equally, giving a symmetric **tetrahedral** shape with the ideal tetrahedral angle of $109^\circ 28'$.

### Ammonia ($\text{NH}_3$): 3 b.p. + 1 l.p.

Nitrogen has 3 bond pairs and 1 lone pair. Because $\text{lp–bp} > \text{bp–bp}$ repulsion, the single lone pair pushes the three $\text{N}-\text{H}$ bonds slightly inward, compressing the $\text{H}-\text{N}-\text{H}$ bond angle from $109^\circ 28'$ down to **$107^\circ$** and giving a **trigonal pyramidal** shape.

### Water ($\text{H}_2\text{O}$): 2 b.p. + 2 l.p.

Oxygen has 2 bond pairs and 2 lone pairs. Now there is strong $\text{lp–lp}$ repulsion in addition to $\text{lp–bp}$ repulsion, squeezing the two $\text{O}-\text{H}$ bonds even closer together. The $\text{H}-\text{O}-\text{H}$ bond angle drops further to **$104.5^\circ$**, giving a **V-shaped (bent or angular)** molecule.

| Molecule | Hybridisation | Bond Pairs (b.p.) | Lone Pairs (l.p.) | Basic Geometry | Actual Shape | Bond Angle |
| :--- | :---: | :---: | :---: | :--- | :--- | :---: |
| $\text{CH}_4$ | $sp^3$ | 4 | 0 | Tetrahedral | Tetrahedron | $109^\circ 28'$ |
| $\text{NH}_3$ | $sp^3$ | 3 | 1 | Tetrahedral | Trigonal pyramidal | $107^\circ$ |
| $\text{H}_2\text{O}$ | $sp^3$ | 2 | 2 | Tetrahedral | V / Bent / Angular | $104.5^\circ$ |

---

## Complete VSEPR Geometry Table (2 to 7 Hybrid Orbitals)

Before reading the full table, notice how the **total number of hybrid orbitals** (the steric number) sets the **basic electron-pair arrangement** and **hybridisation**, while the split between **bond pairs (b.p.)** and **lone pairs (l.p.)** determines the observable **molecular shape** and **bond angles**.

![Summary chart of VSEPR molecular geometries by steric number and lone pairs](assets/vsepr-geometries.webp)
*Figure: Overview of VSEPR electron and molecular geometries arranged by steric number and number of lone pairs.*

### Two, Three, and Four Hybrid Orbitals ($sp$, $sp^2$, $sp^3$)

| Total Hybrid Orbitals | Bond Pairs (b.p.) | Lone Pairs (l.p.) | General Formula | Hybridisation | Stereochemical Structure & Bond Angles | Shape | Examples |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- | :--- |
| 2 | 2 | 0 | $\text{AB}_2$ | $sp$ | $\text{B}-\text{A}-\text{B}$ in a straight line; bond angle $= 180^\circ$ | Linear | $\text{BeCl}_2$ |
| 3 | 3 | 0 | $\text{AB}_3$ | $sp^2$ | Three $\text{A}-\text{B}$ bonds in one plane; bond angle $= 120^\circ$ | Trigonal planar | $\text{BCl}_3$, $\text{NO}_3^-$, $\text{GaF}_3$, $\text{CO}_3^{2-}$ |
| 3 | 2 | 1 | $\text{AB}_2$ | $sp^2$ | Two $\text{A}-\text{B}$ bonds + 1 lone pair in a plane; bond angle $< 120^\circ$ | V or Bent or angular | $\text{SnCl}_2$, $\text{O}_3$, $\text{SO}_2$ |
| 4 | 4 | 0 | $\text{AB}_4$ | $sp^3$ | Four $\text{A}-\text{B}$ bonds directed to tetrahedron corners; bond angle $= 109^\circ 28'$ | Tetrahedron | $\text{CH}_4$, $\text{SiF}_4$, $\text{NH}_4^+$ |
| 4 | 3 | 1 | $\text{AB}_3$ | $sp^3$ | Three $\text{A}-\text{B}$ bonds forming a pyramid base + 1 apical lone pair; bond angle $< 109^\circ$ | Trigonal pyramidal | $\text{NH}_3$, $\text{CH}_3^-$ |
| 4 | 2 | 2 | $\text{AB}_2$ | $sp^3$ | Two $\text{A}-\text{B}$ bonds + 2 lone pairs on $\text{A}$; bond angle $< 109^\circ$ | V or Bent or angular | $\text{H}_2\text{O}$, $\text{SF}_2$ |
| 4 | 1 | 3 | $\text{AB}$ | $sp^3$ | One $\text{A}-\text{B}$ bond + 3 lone pairs on $\text{A}$; bond angle N.A. | Linear | $\text{ClO}^-$ |

### Five Hybrid Orbitals ($sp^3d$): Trigonal Bipyramidal Family

In $sp^3d$ hybridisation, the five orbitals are not all equivalent: three lie in a flat **equatorial** triangle ($120^\circ$ apart) and two stand perpendicular along the **axial** line ($90^\circ$ to the equatorial plane). In $\text{PCl}_5$, the two axial $\text{P}-\text{Cl}$ bonds are longer than the three equatorial $\text{P}-\text{Cl}$ bonds due to greater repulsion between the 3 equatorial bond pairs and 2 axial bond pairs. When lone pairs enter an $sp^3d$ system, they always occupy the **equatorial positions** first, where they have more room ($120^\circ$ neighbors instead of $90^\circ$ neighbors).

![Trigonal bipyramidal AX5 molecular geometry diagram](assets/trigonal-bipyramidal.webp)
*Figure: Trigonal bipyramidal geometry (5 bond pairs, 0 lone pairs) showing axial and equatorial positions.*

| Total Hybrid Orbitals | Bond Pairs (b.p.) | Lone Pairs (l.p.) | General Formula | Hybridisation | Stereochemical Structure & Bond Angles | Shape | Examples |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- | :--- |
| 5 | 5 | 0 | $\text{AB}_5$ | $sp^3d$ | 3 equatorial bonds ($120^\circ$) + 2 axial bonds ($90^\circ$ to equatorial plane) | Trigonal bipyramidal | $\text{PF}_5$, $\text{SF}_5^+$, $\text{SbBr}_5$, $\text{XeO}_3\text{F}_2$ |
| 5 | 4 | 1 | $\text{AB}_4$ | $sp^3d$ | 1 equatorial lone pair, 2 equatorial bonds ($< 120^\circ$), 2 axial bonds | Seesaw | $\text{SF}_4$ |
| 5 | 3 | 2 | $\text{AB}_3$ | $sp^3d$ | 2 equatorial lone pairs, 1 equatorial bond, 2 axial bonds ($< 90^\circ$) | T-shaped | $\text{ClF}_3$, $\text{BrF}_3$ |
| 5 | 2 | 3 | $\text{AB}_2$ | $sp^3d$ | 3 equatorial lone pairs, 2 axial bonds at $180^\circ$ | Linear | $\text{ICl}_2^-$, $\text{XeF}_2$, $\text{I}_3^-$ |

### Six and Seven Hybrid Orbitals ($sp^3d^2$ and $sp^3d^3$)

In $sp^3d^2$ (octahedral), all six positions are initially $90^\circ$ apart. When two lone pairs are present (as in $\text{XeF}_4$), they sit opposite each other at $180^\circ$ to minimize $\text{lp–lp}$ repulsion, leaving the four bonds in a **square planar** arrangement. In $sp^3d^3$, five orbitals form a flat pentagon ($72^\circ$ apart) and two sit axially ($90^\circ$ to the pentagon).

![Octahedral AX6 molecular geometry diagram](assets/octahedral-geometry.webp)
*Figure: Octahedral (square bipyramidal) geometry (6 bond pairs, 0 lone pairs) with all bond angles equal to 90 degrees.*

| Total Hybrid Orbitals | Bond Pairs (b.p.) | Lone Pairs (l.p.) | General Formula | Hybridisation | Stereochemical Structure & Bond Angles | Shape | Examples |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- | :--- |
| 6 | 6 | 0 | $\text{AB}_6$ | $sp^3d^2$ | 4 equatorial bonds in a square + 2 axial bonds; all bond angles $= 90^\circ$ | Octahedral or Square bipyramidal | $\text{SF}_6$, $\text{IF}_6^+$ |
| 6 | 5 | 1 | $\text{AB}_5$ | $sp^3d^2$ | 4 equatorial bonds + 1 axial bond + 1 axial lone pair; all bond angles $< 90^\circ$ | Square pyramidal | $\text{IF}_5$, $\text{XeOF}_4$, $\text{BrF}_5$ |
| 6 | 4 | 2 | $\text{AB}_4$ | $sp^3d^2$ | 4 equatorial bonds in a square ($90^\circ$) + 2 axial lone pairs at $180^\circ$ | Square planar | $\text{IF}_4^-$, $\text{XeF}_4$, $\text{ICl}_4^-$ |
| 7 | 7 | 0 | $\text{AB}_7$ | $sp^3d^3$ | 5 equatorial bonds in a pentagon ($72^\circ$) + 2 axial bonds ($90^\circ$) | Pentagonal bipyramidal | $\text{IF}_7$ |
| 7 | 5 | 2 | $\text{AB}_5$ | $sp^3d^3$ | 5 equatorial bonds in a pentagon ($72^\circ$) + 2 axial lone pairs | Pentagonal Planar | $\text{XeF}_5^-$ |

---

## Identifying Molecular Planarity and Counting Planes of Atoms

To determine whether a molecule is **planar** or **non-planar**, and to count the number of planes containing the maximum number of atoms:

1. **Predict the hybridisation** of the central atom and **draw its 3D shape**.
2. **Planar molecules:** All atoms lie in a **single plane**, so the number of such planes is **1**.
3. **Non-planar molecules:** Visualise the 3D geometry carefully, find the **maximum number of atoms** that can lie together in one flat plane, and count **how many distinct planes** contain that maximum number of atoms.

Let us examine the three key examples:

- **$\text{CO}_3^{2-}$ (Carbonate ion):** Central carbon is $sp^2$ hybridised with 3 bond pairs and 0 lone pairs (trigonal planar). All 4 atoms ($\text{C}$ and 3 $\text{O}$ atoms) lie in the same plane. Therefore, it is planar and has **1** such plane.
- **$\text{SF}_6$ (Sulfur hexafluoride):** Central sulfur is $sp^3d^2$ hybridised with 6 bond pairs and 0 lone pairs (octahedral). It is non-planar. Each of the three mutually perpendicular square cross-sections ($xy$, $yz$, and $xz$ planes) passes through $\text{S}$ and 4 $\text{F}$ atoms (5 atoms per plane). Therefore, $\text{SF}_6$ has **3** planes containing the maximum number of atoms.
- **$\text{XeO}_3\text{F}_2$:** Central xenon is $sp^3d$ hybridised with 5 bond pairs and 0 lone pairs (trigonal bipyramidal), with 3 $\text{O}$ atoms in the equatorial plane and 2 $\text{F}$ atoms in the axial positions. The equatorial plane contains 4 atoms ($\text{Xe} + 3\,\text{O}$), and each of the 3 vertical planes containing the axial $\text{F}-\text{Xe}-\text{F}$ line and one equatorial $\text{O}$ atom also contains 4 atoms ($\text{Xe} + 2\,\text{F} + 1\,\text{O}$). Therefore, $\text{XeO}_3\text{F}_2$ has **4** planes containing the maximum number of atoms.

| Species | Hybridisation | Shape | Planar? | Number of Planes (Max Atoms) |
| :--- | :---: | :--- | :---: | :---: |
| $\text{CO}_3^{2-}$ | $sp^2$ | Trigonal planar | Yes | 1 |
| $\text{SF}_6$ | $sp^3d^2$ | Octahedral | No | 3 |
| $\text{XeO}_3\text{F}_2$ | $sp^3d$ | Trigonal bipyramidal | No | 4 |

---

## Progressive Worked Examples

### Example 1: Predicting the Shape and Bond Angle of $\text{SO}_2$

**Idea / Strategy:** Find the steric number of the central sulfur atom by counting $\sigma$-bonds and lone pairs, then apply $sp^2$ VSEPR repulsion rules.

1. Sulfur has 6 valence electrons. In $\text{SO}_2$, sulfur forms two double bonds ($\text{O}=\text{S}=\text{O}$), which means **2 $\sigma$-bonds** (and 2 $\pi$-bonds) to the two oxygen atoms.
2. Those two double bonds use 4 of sulfur's 6 valence electrons, leaving 2 electrons as **1 lone pair**.
3. Calculate the steric number:

$$
\text{S.N.} = 2\text{ b.p.} + 1\text{ l.p.} = 3 \implies sp^2\text{ hybridisation}
$$

4. With 3 hybrid orbitals (2 b.p. + 1 l.p., general formula $\text{AB}_2$), the basic geometry is trigonal planar, and the actual molecular shape is **V-shaped (bent or angular)**.
5. Because $\text{lp–bp} > \text{bp–bp}$ repulsion, the $\text{O}-\text{S}-\text{O}$ bond angle is compressed to **$< 120^\circ$**.

---

### Example 2: Comparing Geometries of $\text{SF}_4$, $\text{ClF}_3$, and $\text{XeF}_2$

**Idea / Strategy:** All three molecules have a steric number of 5 ($sp^3d$), but they differ in their ratio of bond pairs to lone pairs. Place lone pairs in equatorial positions first.

1. **$\text{SF}_4$:** Sulfur has 6 valence electrons; 4 form $\sigma$-bonds with $\text{F}$, leaving 1 lone pair. $\text{S.N.} = 4 + 1 = 5$ ($sp^3d$). Putting the 1 lone pair in an equatorial position gives a **seesaw** shape ($\text{AB}_4$, equatorial angle $< 120^\circ$).
2. **$\text{ClF}_3$:** Chlorine has 7 valence electrons; 3 form $\sigma$-bonds with $\text{F}$, leaving 2 lone pairs. $\text{S.N.} = 3 + 2 = 5$ ($sp^3d$). Putting both lone pairs in equatorial positions gives a **T-shaped** molecule ($\text{AB}_3$, axial-equatorial angle $< 90^\circ$).
3. **$\text{XeF}_2$:** Xenon has 8 valence electrons; 2 form $\sigma$-bonds with $\text{F}$, leaving 3 lone pairs. $\text{S.N.} = 2 + 3 = 5$ ($sp^3d$). Putting all 3 lone pairs in the three equatorial positions leaves the two $\text{F}$ atoms in the axial positions, giving a **linear** shape ($\text{AB}_2$, bond angle $= 180^\circ$).

---

### Example 3: Distinguishing Between $\text{XeF}_4$ and $\text{XeF}_5^-$

**Idea / Strategy:** Both species are planar xenon fluorides, but they have different steric numbers ($6$ vs. $7$). Compute $\text{S.N.}$ carefully, accounting for the negative charge in $\text{XeF}_5^-$.

1. **$\text{XeF}_4$:** Xenon contributes 8 valence electrons; 4 form $\sigma$-bonds with $\text{F}$, leaving 4 electrons = **2 lone pairs**.

$$
\text{S.N.} = 4\text{ b.p.} + 2\text{ l.p.} = 6 \implies sp^3d^2\text{ hybridisation}
$$

With 4 b.p. + 2 l.p. ($\text{AB}_4$), the two lone pairs sit axially at $180^\circ$, and the four $\text{Xe}-\text{F}$ bonds form a **square planar** shape with $90^\circ$ bond angles.

2. **$\text{XeF}_5^-$:** Xenon has 8 valence electrons, plus 1 electron from the $-1$ charge, giving 9 electrons. Five form $\sigma$-bonds with $\text{F}$, leaving 4 electrons = **2 lone pairs**.

$$
\text{S.N.} = 5\text{ b.p.} + 2\text{ l.p.} = 7 \implies sp^3d^3\text{ hybridisation}
$$

With 5 b.p. + 2 l.p. ($\text{AB}_5$), the two lone pairs sit axially at $180^\circ$, and the five $\text{Xe}-\text{F}$ bonds form a **pentagonal planar** shape with $72^\circ$ bond angles.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Steric Number ($\text{S.N.}$) | $\text{S.N.} = \text{b.p.} + \text{l.p.}$ | Sum of $\sigma$-bonds and lone pairs on the central atom (dimensionless integer from 2 to 7) |
| Repulsion Order | $\text{lp–lp} > \text{lp–bp} > \text{bp–bp}$ | Relative strength of electron-pair repulsions in the valence shell |
| Lone-Pair Angle Trend | $\text{Bond angle} \propto \frac{1}{\text{Number of l.p.}}$ | For a fixed hybridisation, more lone pairs produce smaller bond angles (degrees, $^\circ$) |
| $s$-Character Angle Trend | $\text{Bond angle} \propto \% \, s\text{-character}$ | For $0$ lone pairs: $sp$ ($180^\circ$) $>$ $sp^2$ ($120^\circ$) $>$ $sp^3$ ($109^\circ 28'$) |

---

## Common Mistakes and JEE Traps

| Trap / Wrong Assumption | Why It Fails | Correct Approach |
| :--- | :--- | :--- |
| Confusing **electron geometry** with **molecular shape** | Saying $\text{NH}_3$ or $\text{H}_2\text{O}$ is "tetrahedral" ignores that molecular shape is defined only by the positions of **atoms**, not lone pairs. | Use $\text{S.N.}$ for hybridisation ($sp^3$ = tetrahedral arrangement), then name the **shape** from bond pairs only ($\text{NH}_3$ = trigonal pyramidal; $\text{H}_2\text{O}$ = bent). |
| Placing lone pairs in **axial** positions of $sp^3d$ (trigonal bipyramidal) | Axial positions experience three $90^\circ$ repulsions, whereas equatorial positions experience only two $90^\circ$ repulsions. | Always place lone pairs in **equatorial** positions for $sp^3d$ ($\text{SF}_4$ = seesaw, $\text{ClF}_3$ = T-shaped, $\text{XeF}_2$ = linear). |
| Counting $\pi$-bonds in the Steric Number | Only $\sigma$-bonds and lone pairs occupy hybrid orbitals and determine VSEPR geometry. | Count **only $\sigma$-bonds + lone pairs** ($\text{SO}_2$ has 2 $\sigma$-bonds + 1 l.p. $\implies \text{S.N.} = 3$, not $5$). |
| Assuming $\text{XeF}_5^-$ is square pyramidal like $\text{IF}_5$ | Forgetting the $-1$ charge on $\text{XeF}_5^-$ leads to 1 lone pair ($\text{S.N.} = 6$) instead of 2 lone pairs ($\text{S.N.} = 7$). | $\text{XeF}_5^-$ has $8 + 1 = 9$ valence electrons on $\text{Xe}$: 5 b.p. + 2 l.p. $\implies sp^3d^3$ **pentagonal planar**. |

---

## Quick Check (Try It Yourself)

1. Predict the hybridisation, molecular shape, and approximate bond angle of $\text{ClF}_3$.

<details>
<summary>Show Answer & Explanation</summary>

Chlorine has 7 valence electrons. Forming 3 $\sigma$-bonds with $\text{F}$ leaves 4 electrons, or **2 lone pairs**. Thus, $\text{S.N.} = 3 + 2 = 5$, which corresponds to **$sp^3d$ hybridisation**. Both lone pairs occupy equatorial positions to minimize repulsion, giving a **T-shaped** molecule with bond angles **$< 90^\circ$**.

</details>

2. Arrange $\text{CH}_4$, $\text{NH}_3$, and $\text{H}_2\text{O}$ in increasing order of bond angle and explain why they differ despite having the same hybridisation.

<details>
<summary>Show Answer & Explanation</summary>

Increasing order of bond angle: **$\text{H}_2\text{O}$ ($104.5^\circ$) $<$ $\text{NH}_3$ ($107^\circ$) $<$ $\text{CH}_4$ ($109^\circ 28'$)**. All three central atoms are $sp^3$ hybridised, but the number of lone pairs increases from 0 ($\text{CH}_4$) to 1 ($\text{NH}_3$) to 2 ($\text{H}_2\text{O}$). Because $\text{lp–lp} > \text{lp–bp} > \text{bp–bp}$ repulsion, adding lone pairs compresses the bonding pairs more strongly, reducing the bond angle.

</details>

3. How many planes contain the maximum number of atoms in $\text{SF}_6$, and is $\text{SF}_6$ planar?

<details>
<summary>Show Answer & Explanation</summary>

$\text{SF}_6$ is $sp^3d^2$ hybridised with 6 bond pairs and 0 lone pairs, giving an **octahedral** (non-planar) shape. The maximum number of atoms in a single plane is 5 ($\text{S}$ plus 4 $\text{F}$ atoms in a square), and there are **3** such mutually perpendicular planes.

</details>

