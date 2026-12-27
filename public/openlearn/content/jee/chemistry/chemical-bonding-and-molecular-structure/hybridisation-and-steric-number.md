## Introduction

Why does methane ($\text{CH}_4$) have four identical $\text{C–H}$ bonds arranged symmetrically at $109^\circ 28'$ instead of three bonds at $90^\circ$ and one odd bond out? Simple Valence Bond Theory (VBT) ran into trouble here: based on pure $p\text{–}p$ orbital overlap, it predicted bond angles of $90^\circ$ in $\text{CH}_4$, $\text{NH}_3$, and $\text{H}_2\text{O}$ in clear disagreement with the experimentally observed angles of $109^\circ 28'$ in $\text{CH}_4$, $107^\circ$ in $\text{NH}_3$, and $104.5^\circ$ in $\text{H}_2\text{O}$. To explain the equivalent nature of covalent bonds and the characteristic 3D shapes of polyatomic molecules, Linus Pauling introduced the concept of **hybridisation**.

Think of hybridisation like blending two different paint colours say, blue and yellow before painting a wall. Rather than painting some stripes blue and others yellow, you mix them first to get a uniform batch of green paint, ensuring every coat looks identical. Similarly, before a central atom forms bonds, it blends its valence atomic orbitals of slightly different shapes and energies into a set of identical **hybrid orbitals**.

**Prerequisites:** Before starting, you should be familiar with atomic orbitals ($s$, $p$, and $d$), ground-state vs. excited-state electron configurations, and the distinction between sigma ($\sigma$) and pi ($\pi$) covalent bonds.

---

## What Is Hybridisation?

**Hybridisation** is defined as the mixing of atomic orbitals of different shapes and approximately equal energies, followed by a redistribution of energy to form new orbitals of the **same shape and same energy**. These newly formed orbitals are called **hybrid orbitals**.

![Diagram showing excitation of an s electron and mixing of s and p orbitals to form sp3, sp2, and sp hybrid orbitals](assets/hybridisation-scheme.webp)
*Figure: Orbital mixing of s and p atomic orbitals to form sp3, sp2, and sp hybrid orbitals.*

### Core Rules of Hybridisation

Before applying hybridisation to any molecule, keep these fundamental rules in mind:

- **Central atom only:** It is the central atom of the molecule or polyatomic ion that undergoes hybridisation.
- **Occurs before bond formation:** Orbital mixing takes place *prior* to the overlap with surrounding atoms to form covalent bonds.
- **Any orbital occupancy can participate:** Full-filled (completely filled), half-filled, and empty atomic orbitals can all participate in hybridisation.

---

## Steric Number: Predicting Hybridisation Quickly

Drawing electron-box diagrams for every molecule takes time. Instead, you can predict the hybridisation state of a central atom directly by counting how many regions of electron density surround it known as its **Steric Number ($\text{S.N.}$)**.

Because $\sigma$-bonds and lone pairs occupy hybrid orbitals (whereas $\pi$-bonds are formed by unhybridised orbitals), the total number of hybrid orbitals required equals the sum of $\sigma$-bonds and lone pairs on that atom:

$$
\text{Steric Number (S.N.)} = \text{Number of }\sigma\text{-bonds around the atom} + \text{Number of lone pairs on the atom}
$$

```mermaid
flowchart TD
    A["Count sigma bonds + lone pairs on central atom"] --> B["Calculate Steric Number (S.N.)"]
    B --> C{"Value of S.N."}
    C -->|2| D["sp (Linear, 180 deg)"]
    C -->|3| E["sp2 (Trigonal planar, 120 deg)"]
    C -->|4| F["sp3 (Tetrahedral, 109 deg 28')"]
    C -->|5| G["sp3d (Trigonal bipyramidal, 120 deg & 90 deg)"]
    C -->|6| H["sp3d2 (Octahedral, 90 deg)"]
    C -->|7| I["sp3d3 (Pentagonal bipyramidal, 72 deg & 90 deg)"]
```

### Steric Number to Hybridisation Mapping

| Number of Hybrid Orbitals ($\text{S.N.}$) | Hybridisation |
| :--- | :--- |
| Two ($2$) | $sp$ |
| Three ($3$) | $sp^2$ |
| Four ($4$) | $sp^3$ |
| Five ($5$) | $sp^3d$ |
| Six ($6$) | $sp^3d^2$ |
| Seven ($7$) | $sp^3d^3$ |

### Practice with the Steric Number Formula

Notice how each molecule or ion below maps cleanly from its $\sigma$-bonds and lone pairs to its hybridisation state:

| Molecule / Ion | $\sigma$-bonds | Lone Pairs | Steric Number ($\text{S.N.}$) | Hybridisation |
| :--- | :--- | :--- | :--- | :--- |
| $\text{NH}_4^+$ | $4$ | $0$ | $\text{S.N.} = 4 + 0 = 4$ | $sp^3$ |
| $\text{SF}_4$ | $4$ | $1$ | $\text{S.N.} = 4 + 1 = 5$ | $sp^3d$ |
| $\text{SO}_4^{2-}$ | $4$ | $0$ | $\text{S.N.} = 4 + 0 = 4$ | $sp^3$ |
| $\text{NO}_3^-$ | $3$ | $0$ | $\text{S.N.} = 3 + 0 = 3$ | $sp^2$ |

---

## Types of Hybridisation and Molecular Geometries

As the Steric Number increases from $2$ to $7$, the central atom mixes more $p$ and $d$ orbitals with its $s$ orbital. To minimise mutual electronic repulsion (as described by VSEPR theory), these hybrid orbitals arrange themselves as far apart in 3D space as possible.

![Chart of molecular geometries predicted by VSEPR theory across steric numbers and lone-pair counts](assets/vsepr-geometries.webp)
*Figure: Overview of molecular shapes across steric numbers and lone-pair counts.*

### $sp$ Hybridisation (Linear)

In $sp$ hybridisation, one $s$ orbital and any one $p$ orbital ($s + p$) belonging to the same shell of an atom mix together to form **two new $sp$ hybrid orbitals**. They arrange themselves in a straight line at an angle of $180^\circ$, giving a **linear** shape.

- **Formation of $\text{BeF}_2$:** In the ground state, $\text{Be}$ has a paired $2s^2$ configuration. In the excited state, one $2s$ electron is promoted to a $2p$ orbital. The $2s$ and one $2p$ orbital mix to form two $sp$ hybrid orbitals at $180^\circ$, each overlapping with a $p$ orbital of fluorine to form $\text{F–Be–F}$.
- **Formation of $\text{C}_2\text{H}_2$:** Each carbon atom uses two $sp$ hybrid orbitals (to form one $\text{C–C}$ $\sigma$-bond and one $\text{C–H}$ $\sigma$-bond) and retains two unhybridised $p$ orbitals ($2p_y$ and $2p_z$) to form two $\pi$-bonds.
- **Examples:** $\text{BeH}_2$, $\text{BeF}_2$, $\text{BeCl}_2$, $\text{BeBr}_2$, $\text{BeI}_2$, $\text{CO}_2$, $\text{CO}$, $\text{NO}_2^+$, $\text{C}_2\text{H}_2$, $\text{HCN}$, $\text{ZnCl}_2$, $\text{HgCl}_2$, $\text{CdCl}_2$, $\text{N}_2\text{O}$, $\text{N}_3^-$.

### $sp^2$ Hybridisation (Trigonal Planar)

In $sp^2$ hybridisation, one $s$ orbital and any two $p$ orbitals ($s + \text{two } p$) from the same shell mix to form **three new $sp^2$ hybrid orbitals**. These lie in a single plane at an angle of $120^\circ$, giving a **trigonal planar** geometry.

- **Formation of $\text{BF}_3$:** Boron promotes one $2s$ electron to $2p$ in its excited state, then mixes one $2s$ and two $2p$ orbitals to form three $sp^2$ hybrid orbitals at $120^\circ$, which bond with three $\text{F}$ atoms.
- **Formation of $\text{C}_2\text{H}_4$:** Each carbon atom forms three $\sigma$-bonds using $sp^2$ hybrid orbitals and retains one unhybridised $2p_z$ orbital to form a $\pi$-bond.
- **Effect of a lone pair:** With $3$ bond pairs and $0$ lone pairs ($\text{AB}_3$), the shape is trigonal planar ($120^\circ$). With $2$ bond pairs and $1$ lone pair ($\text{AB}_2$, e.g., $\text{SO}_2$, $\text{O}_3$, $\text{SnCl}_2$), the shape is **V-shaped (bent or angular)** with a bond angle $< 120^\circ$.
- **Examples:** $\text{BF}_3$, $\text{BCl}_3$, $\text{CH}_2\text{=CH}_2$, Graphite, $\text{HNO}_3$, $\text{NO}_3^-$, $\text{SO}_3$, $\text{HCO}_3^-$, $\text{CO}_3^{2-}$, $\text{AlCl}_3$, $\text{GaCl}_3$, $\text{SnCl}_2$, $\text{SnBr}_2$, $\text{SnI}_2$, $\text{PbCl}_2$, $\text{HNO}_2$, $\text{SO}_2$.

### $sp^3$ Hybridisation (Tetrahedral)

In $sp^3$ hybridisation, one $s$ orbital and all three $p$ orbitals ($s + p_x + p_y + p_z$) of the same shell mix to form **four new $sp^3$ hybrid orbitals**, directed towards the corners of a regular tetrahedron at an angle of $109^\circ 28'$.

- **Formation of $\text{CH}_4$ and $\text{C}_2\text{H}_6$:** In $\text{CH}_4$, carbon in its excited state mixes $2s$ and three $2p$ orbitals into four $sp^3$ orbitals, which undergo $sp^3\text{–}s$ overlap with four $\text{H}$ atoms. In ethane ($\text{C}_2\text{H}_6$), two $sp^3$ carbons join via an $sp^3\text{–}sp^3$ $\sigma$-bond, while the remaining six $sp^3$ orbitals form $sp^3\text{–}s$ $\sigma$-bonds with $\text{H}$ atoms.
- **Effect of lone pairs:** Because $\text{lone pair–lone pair} > \text{lone pair–bond pair} > \text{bond pair–bond pair}$ repulsion, lone pairs compress bond angles:
  - $0$ lone pairs ($\text{AB}_4$, e.g., $\text{CH}_4$, $\text{SiF}_4$, $\text{NH}_4^+$): **Tetrahedral**, $109^\circ 28'$.
  - $1$ lone pair ($\text{AB}_3$, e.g., $\text{NH}_3$, $\text{CH}_3^-$): **Trigonal pyramidal**, $< 109^\circ$ ($107^\circ$ in $\text{NH}_3$).
  - $2$ lone pairs ($\text{AB}_2$, e.g., $\text{H}_2\text{O}$, $\text{SF}_2$): **V-shaped / Bent / Angular**, $< 109^\circ$ ($104.5^\circ$ in $\text{H}_2\text{O}$).
  - $3$ lone pairs ($\text{AB}$, e.g., $\text{ClO}^-$): **Linear**.
- **Examples:** $\text{CH}_4$, $\text{CCl}_4$, $\text{CBr}_4$, $\text{PCl}_4^+$, $\text{NH}_4^+$, $\text{BF}_4^-$, $\text{AlF}_4^-$, $\text{BeF}_4^{2-}$, $\text{NF}_3$, $\text{NCl}_3$, $\text{N(CH}_3)_3$, $\text{PF}_3$, $\text{PCl}_3$, $\text{AsCl}_3$, $\text{SbCl}_3$, $\text{BiCl}_3$, $\text{NH}_3$, $\text{CH}_3^-$, $\text{H}_3\text{O}^+$, $\text{SO}_3^{2-}$, $\text{ClO}_3^-$, $\text{XeO}_3$, $\text{H}_2\text{O}$, $\text{H}_2\text{S}$, $\text{OF}_2$, $\text{Cl}_2\text{O}$, $\text{SCl}_2$, Diamond, $\text{SiO}_2$, $\text{SiC}$.

### $sp^3d$ Hybridisation (Trigonal Bipyramidal)

When the Steric Number reaches $5$, $s$ and $p$ orbitals are no longer enough a $d$ orbital must join. Specifically, one $s$ orbital, three $p$ orbitals, and the $d_{z^2}$ orbital ($s + p_x + p_y + p_z + d_{z^2}$) mix to form **five $sp^3d$ hybrid orbitals**.

![3D ball-and-stick model of trigonal bipyramidal geometry with axial and equatorial positions labeled](assets/trigonal-bipyramidal-ax-eq.webp)
*Figure: Trigonal bipyramidal geometry showing the three equatorial positions (120 degrees apart) and two axial positions (90 degrees to the plane).*

Three of these orbitals lie in a flat triangle at $120^\circ$ to each other (**equatorial positions**), while the other two point straight up and down perpendicular to that plane at $90^\circ$ (**axial positions**), creating a **trigonal bipyramidal** geometry.

- **Axial vs. Equatorial Bond Lengths in $\text{PCl}_5$:** The two axial $\text{P–Cl}$ bonds are **longer** than the three equatorial $\text{P–Cl}$ bonds because each axial bond pair experiences $90^\circ$ repulsion from three equatorial bond pairs, whereas equatorial bond pairs are $120^\circ$ apart in the plane.
- **Shapes with lone pairs:**
  - $0$ lone pairs ($\text{AB}_5$, e.g., $\text{PF}_5$, $\text{PCl}_5$, $\text{SbBr}_5$, $\text{XeO}_3\text{F}_2$): **Trigonal bipyramidal** ($120^\circ$ and $90^\circ$).
  - $1$ lone pair ($\text{AB}_4$, e.g., $\text{SF}_4$): **Seesaw** ($< 120^\circ$).
  - $2$ lone pairs ($\text{AB}_3$, e.g., $\text{ClF}_3$, $\text{BrF}_3$): **T-shaped** ($< 90^\circ$).
  - $3$ lone pairs ($\text{AB}_2$, e.g., $\text{XeF}_2$, $\text{I}_3^-$, $\text{ICl}_2^-$): **Linear** ($180^\circ$).
- **Examples:** $\text{PF}_5$, $\text{PCl}_5$, $\text{PBr}_5$, $\text{AsF}_5$, $\text{AsCl}_5$, $\text{SbCl}_5$, $\text{SbF}_5$, $\text{SF}_4$, $\text{SeF}_4$, $\text{TeF}_4$, $\text{PF}_4^-$, $\text{SbF}_4^-$, $\text{SCl}_4$, $\text{SeCl}_4$, $\text{TeCl}_4$, $\text{ClF}_3$, $\text{BrF}_3$, $\text{IF}_3$, $\text{BrCl}_3$, $\text{ICl}_3$, $\text{ICl}_2^-$, $\text{IBr}_2^-$, $\text{ClF}_2^-$, $\text{IF}_2^-$, $\text{BrF}_2^-$, $\text{XeF}_2$, $\text{I}_3^-$, $\text{Br}_3^-$.

### $sp^3d^2$ Hybridisation (Octahedral)

In $sp^3d^2$ hybridisation, one $s$ orbital, three $p$ orbitals, and two $d$ orbitals specifically $d_{z^2}$ and $d_{x^2-y^2}$ ($s + p_x + p_y + p_z + d_{z^2} + d_{x^2-y^2}$) mix to form **six $sp^3d^2$ hybrid orbitals**. All adjacent hybrid orbitals are at $90^\circ$ to one another, forming an **octahedral (or square bipyramidal)** arrangement.

- **Shapes with lone pairs:**
  - $0$ lone pairs ($\text{AB}_6$, e.g., $\text{SF}_6$, $\text{IF}_6^+$): **Octahedral / Square bipyramidal** (all bond angles $= 90^\circ$).
  - $1$ lone pair ($\text{AB}_5$, e.g., $\text{IF}_5$, $\text{XeOF}_4$, $\text{BrF}_5$): **Square pyramidal** (all angles $< 90^\circ$).
  - $2$ lone pairs ($\text{AB}_4$, e.g., $\text{XeF}_4$, $\text{IF}_4^-$, $\text{ICl}_4^-$): **Square planar** ($90^\circ$).
- **Examples:** $\text{SF}_6$, $\text{AlF}_6^{3-}$, $\text{PF}_6^-$, $\text{ICl}_5$, $\text{XeOF}_4$, $\text{ClF}_5$, $\text{SF}_5^-$, $\text{XeF}_4$, $\text{ICl}_4^-$.

### $sp^3d^3$ Hybridisation (Pentagonal Bipyramidal)

In $sp^3d^3$ hybridisation, one $s$ orbital, three $p$ orbitals, and three $d$ orbitals specifically $d_{xy}$, $d_{z^2}$, and $d_{x^2-y^2}$ ($s + p_x + p_y + p_z + d_{z^2} + d_{x^2-y^2} + d_{xy}$) mix to form **seven $sp^3d^3$ hybrid orbitals**. They arrange in a **pentagonal bipyramidal** geometry with five equatorial angles of $72^\circ$ and two axial angles of $90^\circ$.

- **Shapes with lone pairs:**
  - $0$ lone pairs ($\text{AB}_7$, e.g., $\text{IF}_7$): **Pentagonal bipyramidal** ($72^\circ$ and $90^\circ$).
  - $2$ lone pairs ($\text{AB}_5$, e.g., $\text{XeF}_5^-$): **Pentagonal planar** ($72^\circ$).
- **Examples:** $\text{IF}_7$, $\text{XeF}_6$, $\text{XeF}_5^-$.

### Summary of Orbital Mixing

| Hybridisation | Atomic Orbitals Mixed | Ideal Bond Angles | Basic Geometry (0 Lone Pairs) |
| :--- | :--- | :--- | :--- |
| $sp$ | $s + \text{any } p$ | $180^\circ$ | Linear |
| $sp^2$ | $s + \text{any two } p$ | $120^\circ$ | Trigonal planar |
| $sp^3$ | $s + p_x + p_y + p_z$ | $109^\circ 28'$ | Tetrahedral |
| $sp^3d$ | $s + p_x + p_y + p_z + d_{z^2}$ | $120^\circ$ (eq), $90^\circ$ (ax) | Trigonal bipyramidal |
| $sp^3d^2$ | $s + p_x + p_y + p_z + d_{z^2} + d_{x^2-y^2}$ | $90^\circ$ | Octahedral (Square bipyramidal) |
| $sp^3d^3$ | $s + p_x + p_y + p_z + d_{z^2} + d_{x^2-y^2} + d_{xy}$ | $72^\circ$ (eq), $90^\circ$ (ax) | Pentagonal bipyramidal |

---

## Worked Examples

### Example 1: Determining Hybridisation and Orbitals in $\text{CCl}_4$

**Idea / Strategy:** Identify the central atom, count its $\sigma$-bonds and lone pairs to get the Steric Number, and match it to the exact atomic orbitals mixed.

1. The central atom is carbon ($\text{C}$), which has $4$ valence electrons.
2. Carbon forms $4$ single ($\sigma$) bonds with four $\text{Cl}$ atoms and has $0$ lone pairs.
3. Calculate the Steric Number:

$$
\text{S.N.} = 4 + 0 = 4
$$

4. A Steric Number of $4$ corresponds to **$sp^3$ hybridisation**, formed by mixing $s + p_x + p_y + p_z$. With $0$ lone pairs, the geometry is **tetrahedral** ($109^\circ 28'$).

### Example 2: Determining Hybridisation and Orbitals in $\text{CO}_2$ (Along $z$-axis)

**Idea / Strategy:** Remember that only $\sigma$-bonds and lone pairs contribute to the Steric Number; $\pi$-bonds use unhybridised orbitals.

1. Carbon ($\text{C}$) is the central atom, bonded to two oxygen atoms ($\text{O=C=O}$).
2. Each double bond consists of one $\sigma$-bond and one $\pi$-bond, so carbon has $2$ $\sigma$-bonds and $0$ lone pairs.
3. Calculate the Steric Number:

$$
\text{S.N.} = 2 + 0 = 2
$$

4. A Steric Number of $2$ corresponds to **$sp$ hybridisation**. Since the molecule lies along the $z$-axis, the orbitals involved are **$s + p_z$**, giving a **linear** geometry ($180^\circ$).

### Example 3: Determining Hybridisation and Orbitals in $\text{SO}_2$ (In $yz$-plane)

**Idea / Strategy:** Account for both $\sigma$-bonds and any remaining lone pair on sulfur, and match the in-plane $p$ orbitals to the given molecular plane.

1. Sulfur ($\text{S}$) has $6$ valence electrons and forms two $\sigma$-bonds and two $\pi$-bonds ($p\pi\text{–}p\pi$ and $p\pi\text{–}d\pi$) with two oxygen atoms, leaving $1$ lone pair on $\text{S}$.
2. Calculate the Steric Number:

$$
\text{S.N.} = 2 + 1 = 3
$$

3. A Steric Number of $3$ corresponds to **$sp^2$ hybridisation**. Since the molecule lies in the $yz$-plane, the atomic orbitals mixed are **$s + p_y + p_z$**. With $1$ lone pair, the shape is **V-shaped / bent** ($< 120^\circ$).

### Example 4: Determining Hybridisation and Orbitals in $\text{ClF}_3$

**Idea / Strategy:** Halogen central atoms have $7$ valence electrons; subtract electrons used in single bonds to find lone pairs, then compute $\text{S.N.}$

1. Chlorine ($\text{Cl}$) has $7$ valence electrons and forms $3$ $\sigma$-bonds with three $\text{F}$ atoms.
2. Remaining non-bonding electrons on $\text{Cl} = 7 - 3 = 4$ electrons $= 2$ lone pairs.
3. Calculate the Steric Number:

$$
\text{S.N.} = 3 + 2 = 5
$$

4. A Steric Number of $5$ corresponds to **$sp^3d$ hybridisation**, mixing **$s + p_x + p_y + p_z + d_{z^2}$**. With $3$ bond pairs and $2$ lone pairs, the molecular shape is **T-shaped** ($< 90^\circ$).

### Example 5: Determining Hybridisation and Orbitals in $\text{IF}_5$

**Idea / Strategy:** Use iodine's $7$ valence electrons to determine the number of lone pairs after forming five $\text{I–F}$ $\sigma$-bonds.

1. Iodine ($\text{I}$) has $7$ valence electrons and forms $5$ $\sigma$-bonds with five $\text{F}$ atoms.
2. Remaining non-bonding electrons on $\text{I} = 7 - 5 = 2$ electrons $= 1$ lone pair.
3. Calculate the Steric Number:

$$
\text{S.N.} = 5 + 1 = 6
$$

4. A Steric Number of $6$ corresponds to **$sp^3d^2$ hybridisation**, mixing **$s + p_x + p_y + p_z + d_{z^2} + d_{x^2-y^2}$**. With $5$ bond pairs and $1$ lone pair, the molecular shape is **square pyramidal** (all bond angles $< 90^\circ$).

### Example 6: Determining Hybridisation and Orbitals in $\text{IF}_7$

**Idea / Strategy:** Check if all $7$ valence electrons of iodine are used in $\sigma$-bonding to find $\text{S.N.} = 7$.

1. Iodine ($\text{I}$) has $7$ valence electrons and forms $7$ $\sigma$-bonds with seven $\text{F}$ atoms, leaving $0$ lone pairs.
2. Calculate the Steric Number:

$$
\text{S.N.} = 7 + 0 = 7
$$

3. A Steric Number of $7$ corresponds to **$sp^3d^3$ hybridisation**, mixing **$s + p_x + p_y + p_z + d_{z^2} + d_{x^2-y^2} + d_{xy}$**. With $0$ lone pairs, the geometry is **pentagonal bipyramidal** ($72^\circ$ and $90^\circ$).

---

## Hybridisation in Solid and Liquid Ionic States

Several covalent halides and oxides undergo auto-ionisation in the solid or liquid state, splitting into a **cationic part** and an **anionic part** each with its own hybridisation state! You cannot predict these from the neutral molecular formula alone; you must know their ionic dissociation.

| Species | Cationic Part (Hybridisation) | Anionic Part (Hybridisation) |
| :--- | :--- | :--- |
| $\text{PCl}_5$ | $\text{PCl}_4^+$ ($sp^3$) | $\text{PCl}_6^-$ ($sp^3d^2$) |
| $\text{PBr}_5$ | $\text{PBr}_4^+$ ($sp^3$) | $\text{Br}^-$ |
| $\text{XeF}_6$ | $\text{XeF}_5^+$ ($sp^3d^2$) | $\text{F}^-$ |
| $\text{N}_2\text{O}_5$ | $\text{NO}_2^+$ ($sp$) | $\text{NO}_3^-$ ($sp^2$) |
| $\text{I}_2\text{Cl}_6$ (liquid) | $\text{ICl}_2^+$ ($sp^3$) | $\text{ICl}_4^-$ ($sp^3d^2$) |
| $\text{Cl}_2\text{O}_6$ | $\text{ClO}_2^+$ ($sp^2$) | $\text{ClO}_4^-$ ($sp^3$) |

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Steric Number ($\text{S.N.}$) | $\text{S.N.} = \text{No. of }\sigma\text{-bonds} + \text{No. of lone pairs}$ | Dimensionless count of hybrid orbitals on the central atom |
| Number of Hybrid Orbitals | $\text{Equal to }\text{S.N.}$ | $2 \rightarrow sp$, $3 \rightarrow sp^2$, $4 \rightarrow sp^3$, $5 \rightarrow sp^3d$, $6 \rightarrow sp^3d^2$, $7 \rightarrow sp^3d^3$ |

---

## Common Mistakes and JEE Traps

1. **Counting $\pi$-bonds in the Steric Number**
   - *Wrong:* Counting both $\sigma$- and $\pi$-bonds around $\text{C}$ in $\text{CO}_2$ to get $\text{S.N.} = 4$ ($sp^3$).
   - *Right:* Count only $\sigma$-bonds and lone pairs. In $\text{CO}_2$, $\text{C}$ has $2$ $\sigma$-bonds and $0$ lone pairs, so $\text{S.N.} = 2$ ($sp$).

2. **Confusing the $d$ orbitals in $sp^3d$, $sp^3d^2$, and $sp^3d^3$**
   - *Wrong:* Assuming $sp^3d$ uses $d_{xy}$ or $sp^3d^2$ uses $d_{xy} + d_{yz}$.
   - *Right:* $sp^3d$ specifically uses $d_{z^2}$; $sp^3d^2$ uses $d_{z^2} + d_{x^2-y^2}$; and $sp^3d^3$ uses $d_{z^2} + d_{x^2-y^2} + d_{xy}$.

3. **Assuming all $\text{P–Cl}$ bonds in gaseous $\text{PCl}_5$ are equal**
   - *Wrong:* Treating trigonal bipyramidal $\text{PCl}_5$ as having five identical bond lengths.
   - *Right:* The two axial $\text{P–Cl}$ bonds are longer than the three equatorial $\text{P–Cl}$ bonds due to greater repulsion between the $3$ equatorial bond pairs and $2$ axial bond pairs.

4. **Using gaseous hybridisation for solid/liquid ionic states**
   - *Wrong:* Writing $sp^3d$ for solid $\text{PCl}_5$ or $sp^3d^2$ for solid $\text{PBr}_5$.
   - *Right:* Solid $\text{PCl}_5$ exists as $\text{PCl}_4^+$ ($sp^3$) and $\text{PCl}_6^-$ ($sp^3d^2$), whereas solid $\text{PBr}_5$ exists as $\text{PBr}_4^+$ ($sp^3$) and $\text{Br}^-$.

---

## Quick Check (Try It Yourself)

1. Calculate the Steric Number and identify the hybridisation of $\text{S}$ in $\text{SF}_4$.

<details>
<summary>Show Answer & Explanation</summary>

Sulfur ($\text{S}$) has $6$ valence electrons and forms $4$ $\sigma$-bonds with four $\text{F}$ atoms, leaving $6 - 4 = 2$ non-bonding electrons ($1$ lone pair).

$$\text{S.N.} = 4 + 1 = 5$$

A Steric Number of $5$ corresponds to **$sp^3d$ hybridisation** (with a seesaw molecular shape).

</details>

2. Which specific $d$ orbitals participate in $sp^3d^2$ hybridisation, and what is the ideal bond angle?

<details>
<summary>Show Answer & Explanation</summary>

The two $d$ orbitals involved in $sp^3d^2$ hybridisation are **$d_{z^2}$ and $d_{x^2-y^2}$** (along with $s, p_x, p_y, p_z$). All adjacent hybrid orbitals are arranged at an ideal bond angle of **$90^\circ$** in an octahedral geometry.

</details>

3. What are the cationic and anionic parts of $\text{N}_2\text{O}_5$ in its ionic state, and what is the hybridisation of each?

<details>
<summary>Show Answer & Explanation</summary>

In its ionic state, $\text{N}_2\text{O}_5$ exists as:
- **Cationic part:** $\text{NO}_2^+$ with **$sp$ hybridisation**
- **Anionic part:** $\text{NO}_3^-$ with **$sp^2$ hybridisation**

</details>

