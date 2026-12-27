# Valence Bond Theory and Orbital Overlapping

## Introduction

Have you ever wondered why a water molecule ($\text{H}_2\text{O}$) is bent at $104.5^\circ$ rather than straight, or why nitrogen gas ($\text{N}_2$) is so unreactive at room temperature while phosphorus ($\text{P}_4$) behaves completely differently? Earlier Lewis dot structures tell us *how many* electrons are shared between atoms, but they cannot explain molecular shapes, bond angles, or why some covalent bonds are far stronger than others. **Valence Bond Theory (VBT)** bridges that gap by treating covalent bonding as the physical overlapping of atomic orbitals in space.

Think of two half-filled atomic orbitals approaching each other like two puzzle pieces or two people shaking hands. A firm, direct handshake along the line between two people gives a much stronger grip than a sideways brush past each other. In the same way, the strength and direction of a covalent bond depend on *which* orbitals overlap and *how* they line up in three-dimensional space.

**Prerequisites:** Before starting this lesson, you should be familiar with:
- Atomic orbitals ($s$, $p_x$, $p_y$, $p_z$, and the five $d$ orbitals) and their shapes
- Principal quantum number ($n$) and valence-shell electronic configurations
- Basic Lewis structures of simple covalent molecules ($\text{H}_2$, $\text{O}_2$, $\text{N}_2$, $\text{CH}_4$, $\text{NH}_3$, $\text{H}_2\text{O}$)

---

## Foundations of Valence Bond Theory

Valence Bond Theory was originally presented by **Heitler and London** to explain how a covalent bond forms, and it was later extended by **Pauling and Slater**. Instead of treating shared electrons as mere dots between symbols, VBT describes bond formation in terms of wave-function overlap between atomic orbitals.

### Core Postulates of VBT

1. **Half-Filled Valence Orbital Overlap:** A covalent bond forms when half-filled valence-shell atomic orbitals of two approaching atoms overlap with each other. Each overlapping orbital contains one unpaired electron, and the two electrons pair up with opposite spins.
2. **Directional Character:** The orbitals approach each other from the direction that produces maximum overlapping. Because orbitals like $p$, $d$, and $f$ have specific orientations in space, covalent bonds exhibit **directional character**.
3. **Bond Strength and Extent of Overlapping:** The greater the overlap between two orbitals, the higher the electron density between the two nuclei and the stronger the resulting bond:

$$
\text{Strength of covalent bond} \propto \text{Extent of overlapping}
$$

---

## Factors Affecting the Extent of Overlapping

Not all orbital overlaps are equal. Two main factors govern how strongly two atomic orbitals overlap: the **nature of the orbitals** themselves and the **nature (geometry) of their overlapping**.

### 1. Nature of Orbitals

Three key rules determine how the identity and shell of an orbital affect bond strength:

1. **Principal Quantum Number ($n$) and Orbital Size:** As the principal quantum number $n$ increases, atomic orbitals become larger and more diffuse, so the electron density in the overlap region decreases. Therefore, bond strength is inversely proportional to orbital size:

$$
\text{Bond strength} \propto \frac{1}{\text{Size of orbitals}}
$$

For example, when comparing $s\text{-}p$ overlaps across shells:

$$
1s\text{-}2p > 2s\text{-}2p > 3s\text{-}3p
$$

Similarly, keeping one orbital fixed as $1s$ and increasing $n$ on the $p$ orbital gives:

$$
1s\text{-}2p > 1s\text{-}3p > 1s\text{-}4p
$$

2. **Directional ($p, d, f$) vs. Non-Directional ($s$) Orbitals:** An $s$ orbital is spherically symmetric (non-directional), so its electron density is spread evenly in all directions. In contrast, $p$, $d$, and $f$ orbitals are **directional**, concentrating electron density along specific axes or lobes. Consequently, overlapping directional orbitals produces stronger bonds than overlapping non-directional orbitals:

$$
p\text{-}p > s\text{-}p > s\text{-}s
$$

3. **Orbitals of the Same Shell ($n$ is Constant):** When the principal quantum number $n$ is the same (such as $n = 2$), directional properties determine the order of bond strength:

$$
2p\text{-}2p > 2s\text{-}2p > 2s\text{-}2s
$$

### 2. Nature of Overlapping (Co-axial vs. Collateral)

Even with the same orbitals, the angle of approach changes the overlap:

- **Co-axial (Head-on / End-to-End) Overlapping:** Orbitals approach directly along the internuclear axis. The extent of overlapping is **large**, giving a strong bond. For co-axial overlapping, the bond strength order is:

$$
p\text{-}p > s\text{-}p > s\text{-}s
$$

- **Collateral (Sidewise) Overlapping:** Orbitals approach parallel to each other and perpendicular to the internuclear axis. The extent of overlapping is **small**, giving a weaker bond.

Putting both factors together for the $n = 2$ shell gives the complete strength sequence:

$$
2p\text{-}2p \text{ (axial)} > 2s\text{-}2p \text{ (axial)} > 2s\text{-}2s \text{ (axial)} > 2p\text{-}2p \text{ (co-lateral)}
$$

```mermaid
flowchart TD
    A["Extent of Orbital Overlapping"] --> B["Nature of Orbitals"]
    A --> C["Nature of Overlapping"]
    B --> B1["Principal Quantum Number n: smaller n gives stronger bond"]
    B --> B2["Directional Character: p-p > s-p > s-s"]
    C --> C1["Co-axial / Head-on: larger overlap (sigma bond)"]
    C --> C2["Collateral / Sidewise: smaller overlap (pi bond)"]
```

---

## Types of Covalent Bonds

Depending on the geometry of orbital overlapping relative to the **internuclear axis** (the imaginary line joining the two nuclei), covalent bonds are classified into three types: **sigma ($\sigma$)**, **pi ($\pi$)**, and **delta ($\delta$)**.

### Sigma ($\sigma$) Bond

A **sigma ($\sigma$) bond** is formed by the **end-to-end (head-on or axial)** overlap of bonding orbitals along the internuclear axis. Because the overlap occurs directly between the nuclei, the electron density is concentrated symmetrically around the internuclear axis. It can form via three orbital combinations:

![Diagram showing a sigma bond formed by axial overlap between two atoms with electron density localized along the internuclear axis](assets/sigma-bond-svg.webp)
*Figure: Axial overlap forming a sigma bond with electron density concentrated along the internuclear axis.*

1. **$s\text{-}s$ overlapping:** Two half-filled $s$ orbitals overlap along the internuclear axis (for example, in $\text{H}_2$).
2. **$s\text{-}p$ overlapping:** A half-filled $s$ orbital of one atom overlaps axially with a half-filled $p$ orbital of another atom.
3. **$p\text{-}p$ axial overlapping:** Two half-filled similar $p$ orbitals overlap end-to-end along the internuclear axis.

### Pi ($\pi$) Bond

A **pi ($\pi$) bond** is formed when atomic orbitals overlap **sidewise (collaterally)** such that their axes remain **parallel to each other** and **perpendicular to the internuclear axis**. The resulting electron cloud consists of two saucer-shaped charged clouds located above and below the plane of the participating atoms. Two common types are:

![Comparison of s-s and p-p axial sigma bonds with sidewise p-p pi bond formation](assets/sigma-pi-comparison-svg.webp)
*Figure: Comparison of symmetric axial sigma bonds (s-s and p-p) with sidewise p-p overlap forming a pi bond.*

1. **$p\pi\text{-}p\pi$ overlapping:** Sidewise overlap between two parallel $p$ orbitals (for example, in $\text{C}_2\text{H}_4$, $\text{O}_2$, or $\text{N}_2$).
2. **$p\pi\text{-}d\pi$ overlapping:** Sidewise overlap between a $p$ orbital on one atom and a $d$ orbital on another atom (for example, one of the $\pi$ bonds in $\text{SO}_2$).

### Delta ($\delta$) Bond

A **delta ($\delta$) bond** is formed when **four lobes** of a $d$ orbital on one atom overlap face-to-face with **four lobes** of a similar $d$ orbital on the other atom. Because four-lobe overlap requires four planar lobes, **all $d$ orbitals except $d_{z^2}$ can form a $\delta$ bond** (since $d_{z^2}$ has only two main lobes along the $z$-axis and a central doughnut-shaped ring, rather than four equivalent lobes).

![Boundary surface diagram showing the formation of a delta bond from four-lobe overlap of two d orbitals](assets/delta-bond-svg.webp)
*Figure: Formation of a delta bond through four-lobe face-to-face overlap of two d orbitals.*

---

## Complete Orbital Combination Table Along $x$, $y$, and $z$ Internuclear Axes

Whether two given orbitals form a $\sigma$ bond, a $\pi$ bond, a $\delta$ bond, or **no bond ($\times$, zero net overlap)** depends on which axis is chosen as the internuclear axis. Symmetry must match: if positive and negative lobes cancel out equally, net overlap is zero ($\times$).

The table below summarizes every combination of $s$, $p_x$, $p_y$, $p_z$, $d_{xy}$, $d_{yz}$, and $d_{zx}$ along the $x$, $y$, and $z$ internuclear axes:

| Atomic Orbitals | $x$-axis | $y$-axis | $z$-axis |
| :--- | :---: | :---: | :---: |
| $s + p_x$ | $\sigma$ | $\times$ | $\times$ |
| $s + p_y$ | $\times$ | $\sigma$ | $\times$ |
| $s + p_z$ | $\times$ | $\times$ | $\sigma$ |
| $p_x + p_x$ | $\sigma$ | $\pi$ | $\pi$ |
| $p_y + p_y$ | $\pi$ | $\sigma$ | $\pi$ |
| $p_z + p_z$ | $\pi$ | $\pi$ | $\sigma$ |
| $p_x + p_y$ | $\times$ | $\times$ | $\times$ |
| $p_y + p_z$ | $\times$ | $\times$ | $\times$ |
| $p_x + p_z$ | $\times$ | $\times$ | $\times$ |
| $p_x + d_{xy}$ | $\times$ | $\pi$ | $\times$ |
| $p_x + d_{yz}$ | $\times$ | $\times$ | $\times$ |
| $p_x + d_{zx}$ | $\times$ | $\times$ | $\pi$ |
| $p_y + d_{xy}$ | $\pi$ | $\times$ | $\times$ |
| $p_y + d_{yz}$ | $\times$ | $\times$ | $\pi$ |
| $p_y + d_{zx}$ | $\times$ | $\times$ | $\times$ |
| $p_z + d_{xy}$ | $\times$ | $\times$ | $\times$ |
| $p_z + d_{yz}$ | $\times$ | $\pi$ | $\times$ |
| $p_z + d_{zx}$ | $\pi$ | $\times$ | $\times$ |
| $d_{xy} + d_{xy}$ | $\pi$ | $\pi$ | $\delta$ |
| $d_{yz} + d_{yz}$ | $\delta$ | $\pi$ | $\pi$ |
| $d_{zx} + d_{zx}$ | $\pi$ | $\delta$ | $\pi$ |

**How to read this table quickly:**
- For $s + p_i$, a $\sigma$ bond forms **only** when the internuclear axis matches the $p$-orbital axis ($i$). Otherwise, the $s$ orbital overlaps equally with both the $+$ and $-$ lobes of $p_i$, giving zero net overlap ($\times$).
- For two identical $p_i + p_i$ orbitals, axial alignment gives $\sigma$, while the other two perpendicular axes give $\pi$.
- For two identical planar $d$ orbitals ($d_{xy}, d_{yz}, d_{zx}$), the axis **perpendicular** to their plane gives a four-lobe $\delta$ bond (for example, $d_{xy} + d_{xy}$ along the $z$-axis), while the two axes lying in their plane give $\pi$ bonds.

---

## Strength of Sigma vs. Pi Bonds and Room-Temperature Existence

### Sigma ($\sigma$) vs. Pi ($\pi$) Bond Strength

Because bond strength is proportional to the extent of overlapping, a **$\sigma$ bond is stronger than a $\pi$ bond**. In a $\sigma$ bond, head-on overlap places substantial electron density directly between the two nuclei; in a $\pi$ bond, sidewise overlap occurs to a smaller extent above and below the internuclear axis. Furthermore, a $\pi$ bond between two atoms is formed **in addition to** a $\sigma$ bond and is always present in molecules containing multiple bonds (double or triple bonds).

### Order of $\pi$-Bond Strength

Not all $\pi$ bonds have the same strength. When comparing $2p$, $3p$, and $3d$ orbitals, the $\pi$-bond strength order is:

$$
2p\pi\text{-}2p\pi > 2p\pi\text{-}3d\pi > 2p\pi\text{-}3p\pi > 3p\pi\text{-}3p\pi
$$

Notice that $2p\pi\text{-}2p\pi$ overlap is the strongest because $2p$ orbitals are compact and allow effective sidewise overlap. In contrast, $3p$ orbitals are larger and more diffuse, making $3p\pi\text{-}3p\pi$ sidewise overlap much weaker.

### Room-Temperature Existence Comparisons

This sharp drop in $\pi$-bond strength from $2p\pi\text{-}2p\pi$ to $3p\pi\text{-}3p\pi$ explains key differences between Period 2 and Period 3 elements at room temperature:

| Period 2 Molecule (Exists at Room Temp.) | Period 3 Analog (Does Not Exist at Room Temp.) | Key Reason |
| :--- | :--- | :--- |
| $\text{O}=\text{O}$ ($\text{O}_2$) | $\text{S}=\text{S}$ ($\text{S}_2$) | Strong $2p\pi\text{-}2p\pi$ vs. weak $3p\pi\text{-}3p\pi$ |
| $\text{N}\equiv\text{N}$ ($\text{N}_2$) | $\text{P}\equiv\text{P}$ ($\text{P}_2$) | Strong $2p\pi\text{-}2p\pi$ vs. weak $3p\pi\text{-}3p\pi$ |
| $\text{O}=\text{C}=\text{O}$ ($\text{CO}_2$) | $\text{O}=\text{Si}=\text{O}$ | Strong $2p\pi\text{-}2p\pi$ vs. weak $2p\pi\text{-}3p\pi$ |

---

## Advantages and Disadvantages of Valence Bond Theory

### Advantages of VBT

1. **Explains Bond Characteristics:** VBT accounts for key covalent bond properties such as **bond length** and **bond strength**.
2. **Quantitative Link to Bond Dissociation Energy:** It explains the relationship between the extent of orbital overlapping and bond dissociation energy.
3. **Explains Excited-State Covalency:** VBT accounts for the bonding and shape of molecules whose covalency does not match the number of half-filled orbitals in the ground state.
4. **Redefines Stability Beyond the Octet Rule:** It explains the stability of molecules that are exceptions to the octet rule, such as $\text{BF}_3$, $\text{AlCl}_3$, $\text{PCl}_5$, and $\text{SF}_6$.

### Disadvantages of VBT (Bond Angle Discrepancies)

Simple VBT fails to predict the correct bond angles in several common polyatomic molecules:

1. **Methane ($\text{CH}_4$):** According to pure orbital overlap in VBT, three $\text{C–H}$ bonds formed by $p$-orbital overlapping should be at $90^\circ$ to each other. Experimentally, all $\text{H–C–H}$ bond angles in $\text{CH}_4$ are **$109^\circ 28'$**.
2. **Ammonia ($\text{NH}_3$) and Water ($\text{H}_2\text{O}$):** Simple VBT predicts $90^\circ$ bond angles (from orthogonal $2p$ orbitals on $\text{N}$ and $\text{O}$). However, the actual bond angles are **$107^\circ$** in $\text{NH}_3$ and **$104.5^\circ$** in $\text{H}_2\text{O}$.

To resolve these geometric discrepancies and explain the equivalent nature of bonds in polyatomic molecules like $\text{CH}_4$, $\text{NH}_3$, and $\text{H}_2\text{O}$, **Pauling introduced the concept of hybridisation**.

---

## Worked Examples

### Example 1: Ranking Bond Strength by Principal Quantum Number and Orbital Type

**Idea / Strategy:** Compare the extent of overlapping using the two orbital-nature rules: smaller principal quantum number $n$ gives stronger overlap, and directional orbitals ($p$) overlap more strongly than non-directional orbitals ($s$).

Arrange the following orbital overlaps in decreasing order of bond strength:
(a) $1s\text{-}2p$, $2s\text{-}2p$, $3s\text{-}3p$
(b) $2p\text{-}2p$ (axial), $2s\text{-}2p$ (axial), $2s\text{-}2s$ (axial), $2p\text{-}2p$ (co-lateral)

**Solution:**
1. For set (a), all three are $s\text{-}p$ overlaps, so we compare orbital sizes via $n$. Smaller $n$ means more compact orbitals and greater overlap:

$$
1s\text{-}2p > 2s\text{-}2p > 3s\text{-}3p
$$

2. For set (b), all orbitals belong to the same shell ($n = 2$). First, co-axial (head-on) overlaps are stronger than co-lateral (sidewise) overlap. Among the three co-axial overlaps, directional $p\text{-}p$ beats $s\text{-}p$, which beats non-directional $s\text{-}s$:

$$
2p\text{-}2p \text{ (axial)} > 2s\text{-}2p \text{ (axial)} > 2s\text{-}2s \text{ (axial)} > 2p\text{-}2p \text{ (co-lateral)}
$$

---

### Example 2: Identifying Bond Types Along Specific Internuclear Axes

**Idea / Strategy:** Check whether the two orbitals lie along the internuclear axis (head-on $\sigma$), parallel and perpendicular to it (sidewise $\pi$), face-to-face with four lobes ($\delta$), or have mismatched symmetry ($\times$).

Predict the type of covalent bond formed (or $\times$ if no bond forms) for:
(a) $p_x + d_{zx}$ along the $z$-axis
(b) $d_{yz} + d_{yz}$ along the $x$-axis
(c) $p_z + d_{xy}$ along the $y$-axis

**Solution:**
1. **(a) $p_x + d_{zx}$ along the $z$-axis:** The $z$-axis is perpendicular to the $x$-axis of $p_x$, and $d_{zx}$ has lobes in the $xz$-plane that align sidewise with $p_x$ when nuclei approach along $z$. Thus, it forms a **$\pi$ bond**.
2. **(b) $d_{yz} + d_{yz}$ along the $x$-axis:** Both $d_{yz}$ orbitals lie in the $yz$-plane. Approaching along the $x$-axis brings all four lobes of one $d_{yz}$ orbital face-to-face with all four lobes of the other $d_{yz}$ orbital, forming a **$\delta$ bond**.
3. **(c) $p_z + d_{xy}$ along the $y$-axis:** The $p_z$ orbital is antisymmetric across the $xy$-plane (where $d_{xy}$ lies), so positive and negative overlap regions cancel out. Net overlap is zero (**$\times$**, no bond).

---

### Example 3: Explaining $\pi$-Bond Strength and Molecular Existence

**Idea / Strategy:** Use the $\pi$-bond strength hierarchy $2p\pi\text{-}2p\pi > 2p\pi\text{-}3d\pi > 2p\pi\text{-}3p\pi > 3p\pi\text{-}3p\pi$ to compare Period 2 and Period 3 multiple bonds.

Why does $\text{N}\equiv\text{N}$ exist as a stable diatomic gas at room temperature while $\text{P}\equiv\text{P}$ does not?

**Solution:**
1. A triple bond ($\text{N}\equiv\text{N}$) consists of one $\sigma$ bond and two $\pi$ bonds.
2. In $\text{N}_2$, both $\pi$ bonds are formed by $2p\pi\text{-}2p\pi$ sidewise overlap, which is the strongest type of $\pi$ bond because $2p$ orbitals are small and overlap effectively.
3. In $\text{P}_2$, the valence $p$ orbitals are $3p$ orbitals, which would require $3p\pi\text{-}3p\pi$ overlap. Because $3p\pi\text{-}3p\pi$ overlap is at the bottom of the $\pi$-bond strength order ($2p\pi\text{-}2p\pi > 2p\pi\text{-}3d\pi > 2p\pi\text{-}3p\pi > 3p\pi\text{-}3p\pi$), $\text{P}\equiv\text{P}$ does not exist at room temperature.

---

## Quick Formula Summary

| Quantity / Relationship | Formula / Order | Meaning / Condition |
| :--- | :--- | :--- |
| Bond strength and overlap | $\text{Strength} \propto \text{Extent of overlapping}$ | Larger orbital overlap gives a stronger covalent bond |
| Bond strength and orbital size | $\text{Strength} \propto \frac{1}{\text{Size of orbitals}}$ | Smaller principal quantum number $n$ gives stronger overlap ($1s\text{-}2p > 1s\text{-}3p > 1s\text{-}4p$) |
| Directional vs. non-directional (axial) | $p\text{-}p > s\text{-}p > s\text{-}s$ | Directional $p$ orbitals overlap more strongly than spherical $s$ orbitals |
| Same-shell overlap order ($n = 2$) | $2p\text{-}2p \text{ (axial)} > 2s\text{-}2p \text{ (axial)} > 2s\text{-}2s \text{ (axial)} > 2p\text{-}2p \text{ (co-lateral)}$ | Co-axial overlap beats co-lateral overlap |
| $\pi$-bond strength order | $2p\pi\text{-}2p\pi > 2p\pi\text{-}3d\pi > 2p\pi\text{-}3p\pi > 3p\pi\text{-}3p\pi$ | Explains room-temperature existence of $\text{O}_2$, $\text{N}_2$, and $\text{CO}_2$ vs. $\text{S}_2$, $\text{P}_2$, and $\text{O}=\text{Si}=\text{O}$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Concept (Right) |
| :--- | :--- |
| Assuming $s\text{-}s$ overlap is strongest because $s$ orbitals are closest to the nucleus | Within the same shell, directional $p\text{-}p$ axial overlap is stronger than $s\text{-}p$ and $s\text{-}s$ ($2p\text{-}2p > 2s\text{-}2p > 2s\text{-}2s$). |
| Thinking all five $d$ orbitals can form a $\delta$ bond | Only four $d$ orbitals ($d_{xy}, d_{yz}, d_{zx}, d_{x^2-y^2}$) can form a $\delta$ bond; $d_{z^2}$ cannot. |
| Assuming $p_x + p_x$ always forms a $\pi$ bond (or always forms a $\sigma$ bond) | It depends on the internuclear axis: $p_x + p_x$ forms a $\sigma$ bond along the $x$-axis, but a $\pi$ bond along the $y$- or $z$-axis. |
| Thinking $2p\pi\text{-}3p\pi$ is stronger than $2p\pi\text{-}3d\pi$ | The correct order is $2p\pi\text{-}2p\pi > 2p\pi\text{-}3d\pi > 2p\pi\text{-}3p\pi > 3p\pi\text{-}3p\pi$. |

---

## Quick Check (Try It Yourself)

1. Which is stronger: a $2s\text{-}2p$ co-axial overlap or a $2p\text{-}2p$ co-lateral overlap? Why?

<details>
<summary>Show Answer & Explanation</summary>

The $2s\text{-}2p$ **co-axial** overlap is stronger than the $2p\text{-}2p$ **co-lateral** overlap. Co-axial (head-on) overlapping occurs to a much larger extent along the internuclear axis than co-lateral (sidewise) overlapping, giving the same-shell order:

$$2p\text{-}2p \text{ (axial)} > 2s\text{-}2p \text{ (axial)} > 2s\text{-}2s \text{ (axial)} > 2p\text{-}2p \text{ (co-lateral)}$$

</details>

2. Identify the bond type ($\sigma$, $\pi$, $\delta$, or $\times$) formed by $d_{xy} + d_{xy}$ along the $y$-axis and along the $z$-axis.

<details>
<summary>Show Answer & Explanation</summary>

- Along the **$y$-axis**: **$d_{xy} + d_{xy}$ forms a $\pi$ bond** (the $y$-axis lies in the $xy$-plane, producing two-lobe sidewise overlap).
- Along the **$z$-axis**: **$d_{xy} + d_{xy}$ forms a $\delta$ bond** (the $z$-axis is perpendicular to the $xy$-plane, bringing all four lobes face-to-face).

</details>

3. What bond angles do simple VBT predict for $\text{CH}_4$, $\text{NH}_3$, and $\text{H}_2\text{O}$, and what are their actual bond angles?

<details>
<summary>Show Answer & Explanation</summary>

Simple VBT predicts bond angles of **$90^\circ$** in $\text{CH}_4$, $\text{NH}_3$, and $\text{H}_2\text{O}$ because $p$ orbitals are mutually perpendicular. In reality, their bond angles are:
- $\text{CH}_4$: $109^\circ 28'$
- $\text{NH}_3$: $107^\circ$
- $\text{H}_2\text{O}$: $104.5^\circ$

This discrepancy led Pauling to introduce the concept of **hybridisation**.

</details>

