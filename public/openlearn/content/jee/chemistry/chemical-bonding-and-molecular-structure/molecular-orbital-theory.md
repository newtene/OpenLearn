## Introduction

Why is liquid oxygen pulled toward a strong magnet while nitrogen gas is completely unaffected, even though both are simple diatomic molecules made of two identical atoms? Classical Lewis structures and Valence Bond Theory (VBT) pair up all the electrons in $\text{O}_2$ and predict it should be non-magnetic, which contradicts reality. **Molecular Orbital Theory (MOT)** resolves this puzzle by treating electrons as belonging to the entire molecule rather than being locked onto individual atoms.

Think of atomic orbitals as individual rooms in two separate houses, and molecular orbitals as the shared halls created when you knock down the walls between them to build one combined house. Once the walls are gone, anyone inside can roam across the entire floor plan under the influence of both foundations.

**Prerequisites:** Before starting this lesson, you should be familiar with atomic orbitals ($s, p, d$), electron configurations, quantum numbers, and basic rules for filling orbitals (Aufbau principle, Pauli Exclusion principle, and Hund's rule), as well as the idea of constructive and destructive wave interference.

---

## Salient Features of Molecular Orbital Theory

Developed by **F. Hund** and **R.S. Mulliken** in **1932**, Molecular Orbital Theory extends quantum mechanics from single atoms to whole molecules:

- **Molecular orbitals (MOs) hold molecular electrons:** Just as electrons in an atom occupy atomic orbitals (AOs), electrons in a molecule occupy molecular orbitals.
- **Comparable energy and proper symmetry:** Molecular orbitals form by the combination of atomic orbitals that have comparable energies and proper symmetry.
- **Monocentric AO vs. polycentric MO:** An electron in an atomic orbital is influenced by **one nucleus** (monocentric), whereas an electron in a molecular orbital is influenced by **two or more nuclei** depending on the number of atoms in the molecule (polycentric).
- **Conservation of orbital count:** The number of molecular orbitals formed equals the number of combining atomic orbitals. When two atomic orbitals combine, they produce two molecular orbitals: a **bonding molecular orbital (BMO)** and an **antibonding molecular orbital (ABMO)**.
- **Energy and stability:** The bonding molecular orbital has **lower energy** and therefore **greater stability** than the corresponding antibonding molecular orbital.
- **Electron probability distribution:** Just as an atomic orbital gives the electron probability distribution around a single nucleus, a molecular orbital gives the electron probability distribution around a group of nuclei in a molecule.
- **Orbital filling rules:** Molecular orbitals are filled according to the **Aufbau principle** (lowest energy first), the **Pauli Exclusion principle** (a maximum of two electrons with opposite spins per MO), and **Hund's Rule of Maximum Multiplicity** (degenerate MOs are singly filled before pairing begins).

---

## Linear Combination of Atomic Orbitals (LCAO)

Because electrons behave as standing waves described by wave functions ($\psi$) from the Schrödinger wave equation, combining two atomic orbitals means adding or subtracting their wave amplitudes. When two atoms $A$ and $B$ approach to form a molecule $AB$, their atomic orbital wave functions $\psi_A$ and $\psi_B$ combine linearly:

$$
\psi_{\text{MO}} = \psi_A \pm \psi_B
$$

### Constructive Interference (Bonding MO)

When the two electron waves are **in the same phase**, their amplitudes add up. Electron density builds up in the region between the two nuclei, pulling the positively charged nuclei together and lowering the energy of the system:

$$
\psi_{\text{MO}} = \psi_A + \psi_B
$$

### Destructive Interference (Antibonding MO)

When the two electron waves are **out of phase**, their amplitudes subtract from each other. A nodal plane (zero electron density) forms between the nuclei, leaving the nuclei unshielded so they repel each other and raise the energy of the system:

$$
\psi^*_{\text{MO}} = \psi_A - \psi_B
$$

### Conditions for Combination of Atomic Orbitals

Not every pair of atomic orbitals can combine to form a molecular orbital. Three conditions must be satisfied:

1. **Comparable energy:** The combining atomic orbitals must have the same or nearly the same energy. In homonuclear diatomic molecules $A_2$ (such as $\text{H}_2$, $\text{O}_2$, $\text{N}_2$, $\text{F}_2$), a $1s$ orbital of one atom combines with the $1s$ orbital of the other atom, not with its $2s$ orbital. In heteronuclear molecules $AB$ (such as $\text{HF}$ or $\text{HCl}$), combination between orbitals of different shells is permissible if their energies are comparable.
2. **Same symmetry about the molecular axis:** By convention, the **$z$-axis** is taken as the internuclear (molecular) axis. Orbitals of similar energy will not combine if their symmetries differ. For example, a $2p_z$ orbital of one atom combines with a $2p_z$ orbital (or a $2s$ orbital) of the other atom, because both are symmetric along the $z$-axis. However, a $2s$ orbital cannot combine with a $2p_y$ (or $2p_x$) orbital because the positive and negative lobes cancel out, giving **net overlap = $0$**. Similarly, $2p_z$ cannot combine with $2p_x$ or $2p_y$.
3. **Maximum overlap:** The combining atomic orbitals must overlap to the maximum possible extent. Greater overlap produces higher electron probability density between the nuclei and a stronger bond.

---

## Types of Molecular Orbitals and Symmetry

Molecular orbitals of diatomic molecules are designated as **$\sigma$ (sigma)**, **$\pi$ (pi)**, **$\delta$ (delta)**, and so on.

![Diagram comparing sigma head-on orbital overlap and pi side-by-side orbital overlap](assets/sigma-pi-bonding.webp)
*Figure: Formation of sigma (head-on) and pi (side-by-side) molecular orbitals from atomic orbital overlap.*

- **$\sigma$ molecular orbitals** are **symmetrical** around the internuclear axis ($z$-axis).
- **$\pi$ molecular orbitals** are **not symmetrical** around the internuclear axis; they have a nodal plane containing the internuclear axis.
- **$\delta$ molecular orbitals** arise from the involvement of **$d$-orbitals** in bonding (four-lobe overlap; all $d$-orbitals except $d_{z^2}$ can form $\delta$ bonds, such as $d_{xy} + d_{xy}$ along the $z$-axis).

### Orbital Combinations

Different pairs of atomic orbitals combine along the $z$-axis to form distinct bonding and antibonding MOs:

![Diagram showing bonding and antibonding combinations of an s orbital and a pz orbital](assets/s-pz-ao-mo.webp)
*Figure: Bonding (constructive) and antibonding (destructive) combinations of $s$ and $p_z$ atomic orbitals along the internuclear axis.*

| Combining Atomic Orbitals | Mode of Overlap | Bonding MO | Antibonding MO | Nodal Planes (ABMO) |
| :--- | :--- | :--- | :--- | :--- |
| $1s + 1s$ ($s$-$s$) | Head-on (axial) | $\sigma_{1s}$ | $\sigma^*_{1s}$ | $1$ nodal plane between nuclei |
| $2p_z + 2p_z$ ($p$-$p$ axial) | End-to-end along $z$-axis | $\sigma_{2p_z}$ | $\sigma^*_{2p_z}$ | $1$ nodal plane between nuclei |
| $2p_x + 2p_x$ or $2p_y + 2p_y$ ($p$-$p$ lateral) | Side-by-side (lateral) | $\pi_{2p_x}, \pi_{2p_y}$ | $\pi^*_{2p_x}, \pi^*_{2p_y}$ | Nodal plane along axis (BMO has $1$; ABMO has $2$) |
| $2s + 2p_z$ ($s$-$p$) | Head-on along $z$-axis | $\sigma_{2sp_z}$ | $\sigma^*_{2sp_z}$ | Nodal plane between nuclei |

### Gerade ($g$) vs. Ungerade ($u$) Symmetry

Molecular orbital wave functions are further labelled as $\psi(g)$ or $\psi(u)$, where **$g$** stands for **gerade (even)** and **$u$** stands for **ungerade (odd)**. These labels describe the symmetry of the orbital about its centre.

To test whether an MO is gerade or ungerade, rotate the orbital about the line joining the two nuclei (the internuclear axis) and then about a line perpendicular to it (equivalently, invert every point through the molecular centre):

- If the **sign of the lobes remains the same**, the orbital is **gerade ($g$)**.
- If the **sign of the lobes changes**, the orbital is **ungerade ($u$)**.

Applying this test to the standard MOs gives:

| Molecular Orbital | Bonding / Antibonding | Symmetry Label |
| :--- | :--- | :--- |
| $\sigma_s$ | Bonding | $\psi(g)$ |
| $\sigma^*_s$ | Antibonding | $\psi(u)$ |
| $\sigma_p$ ($\sigma_{2p_z}$) | Bonding | $\psi(g)$ |
| $\sigma^*_p$ ($\sigma^*_{2p_z}$) | Antibonding | $\psi(u)$ |
| $\pi$ ($\pi_{2p_x}, \pi_{2p_y}$) | Bonding | $\psi(u)$ |
| $\pi^*$ ($\pi^*_{2p_x}, \pi^*_{2p_y}$) | Antibonding | $\psi(g)$ |

---

## Energy Level Diagrams and $s$-$p$ Mixing

When we fill electrons into molecular orbitals for second-period homonuclear diatomic molecules, the energy ordering of the $2p$-derived MOs depends on the total number of electrons in the species.

![Comparison of second-row diatomic molecular orbital energy level diagrams with and without s-p mixing](assets/2nd-row-diatomic-mos.webp)
*Figure: MO energy level ordering for second-row diatomics: with $s$-$p$ mixing ($\le 14$ electrons, left) versus without $s$-$p$ mixing ($> 14$ electrons, right).*

### Case 1: Species with $\le 14$ Electrons (up to $\text{N}_2$)

For lighter diatomics ($\text{Li}_2, \text{Be}_2, \text{B}_2, \text{C}_2, \text{N}_2$, and ions with $\le 14$ electrons), the $2s$ and $2p_z$ atomic orbitals are close enough in energy that **$s$-$p$ mixing** occurs. This interaction pushes $\sigma_{2p_z}$ higher in energy than the degenerate $\pi_{2p_x}$ and $\pi_{2p_y}$ orbitals:

$$
\sigma_{1s} < \sigma^*_{1s} < \sigma_{2s} < \sigma^*_{2s} < \pi_{2p_x} = \pi_{2p_y} < \sigma_{2p_z} < \pi^*_{2p_x} = \pi^*_{2p_y} < \sigma^*_{2p_z}
$$

**Why $s$-$p$ mixing matters   the paramagnetism of $\text{B}_2$:** Without $s$-$p$ mixing, $\sigma_{2p_z}$ would lie below $\pi_{2p_x}$ and $\pi_{2p_y}$. In $\text{B}_2$ ($10$ electrons), the last two electrons would pair up inside $\sigma_{2p_z}$, falsely predicting $\text{B}_2$ to be diamagnetic. With $s$-$p$ mixing, $\pi_{2p_x} = \pi_{2p_y}$ is lower in energy than $\sigma_{2p_z}$. By Hund's rule, the two electrons occupy $\pi_{2p_x}^1$ and $\pi_{2p_y}^1$ with parallel spins, explaining why $\text{B}_2$ is **paramagnetic**.

### Case 2: Species with $> 14$ Electrons ($\text{O}_2$, $\text{F}_2$, $\text{Ne}_2$)

For heavier diatomics ($\text{O}_2, \text{F}_2, \text{Ne}_2$, and species with $> 14$ electrons), the energy gap between $2s$ and $2p$ is larger, so $s$-$p$ mixing is negligible and $\sigma_{2p_z}$ remains lower in energy than $\pi_{2p_x} = \pi_{2p_y}$:

$$
\sigma_{1s} < \sigma^*_{1s} < \sigma_{2s} < \sigma^*_{2s} < \sigma_{2p_z} < \pi_{2p_x} = \pi_{2p_y} < \pi^*_{2p_x} = \pi^*_{2p_y} < \sigma^*_{2p_z}
$$

### $KK$ Closed-Shell Notation

In second-row molecules, the core $\sigma_{1s}^2$ and ${\sigma^*_{1s}}^2$ molecular orbitals are completely filled and do not contribute to net bonding. They are collectively represented as **$KK$**, which stands for the closed K-shell structure. For example, $\text{N}_2$ ($14$ electrons) can be written as $KK (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\pi_{2p_x})^2 (\pi_{2p_y})^2 (\sigma_{2p_z})^2$.

```mermaid
flowchart TD
    A["Count total electrons in the diatomic species"] --> B{"Total electrons <= 14?"}
    B -- "Yes (e.g., B2, C2, N2)" --> C["Use s-p mixing order: pi_2px = pi_2py < sigma_2pz"]
    B -- "No, > 14 (e.g., O2, F2)" --> D["Use standard order: sigma_2pz < pi_2px = pi_2py"]
    C --> E["Fill electrons via Aufbau, Pauli, and Hund's rules"]
    D --> E
    E --> F["Count Nb and Na, then compute B.O. = 1/2 (Nb - Na)"]
    F --> G{"Any unpaired electrons?"}
    G -- "Yes" --> H["Paramagnetic"]
    G -- "No" --> I["Diamagnetic"]
```

---

## Bond Order, Stability, Bond Length, and Magnetic Behaviour

Once the MO electronic configuration is written, let $N_b$ be the total number of electrons in **bonding** molecular orbitals and $N_a$ be the total number of electrons in **antibonding** molecular orbitals.

### Molecular Stability

- If **$N_b > N_a$**, the bonding influence dominates and the molecule is **stable**.
- If **$N_b < N_a$** or **$N_b = N_a$**, the antibonding influence dominates or cancels bonding, so the molecule is **unstable**.

### Bond Order

Bond order measures the net number of covalent bonds between the two atoms. Because each bond corresponds to a pair of bonding electrons, we divide $(N_b - N_a)$ by $2$:

$$
\text{Bond Order (B.O.)} = \frac{1}{2}(N_b - N_a)
$$

- A **positive bond order** ($N_b > N_a$) indicates a **stable** molecule.
- A **zero or negative bond order** ($N_b \le N_a$) indicates an **unstable** molecule; if $\text{B.O.} = 0$, the molecule **does not exist**.
- **Nature of the bond:** Integral bond orders of $1$, $2$, or $3$ correspond to **single**, **double**, or **triple** bonds, respectively.

### Bond Length

Bond order gives an approximate measure of bond length: as **bond order increases, bond length decreases** (stronger, higher-order bonds pull the nuclei closer together).

### Magnetic Nature

- **Paramagnetic:** If one or more molecular orbitals are **singly occupied** (at least one unpaired electron), the species is **attracted by a magnetic field** (e.g., $\text{O}_2$, $\text{B}_2$).
- **Diamagnetic:** If all molecular orbitals are **completely paired** (zero unpaired electrons), the species is **weakly repelled by a magnetic field** (e.g., $\text{N}_2$, $\text{H}_2$).

---

## Homonuclear Diatomic Species

The table below summarises the MO configurations, $N_b$, $N_a$, bond orders, and magnetic behaviour for key homonuclear diatomic molecules and ions.

| Species | Total $e^-$ | MO Electronic Configuration | $N_b$ | $N_a$ | Bond Order | Magnetic Behaviour |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $\text{H}_2$ | $2$ | $(\sigma_{1s})^2$ | $2$ | $0$ | $1$ | Diamagnetic |
| $\text{He}_2$ | $4$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2$ | $2$ | $2$ | $0$ | Does not exist |
| $\text{Li}_2$ | $6$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2$ | $4$ | $2$ | $1$ | Diamagnetic |
| $\text{Be}_2$ | $8$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2$ | $4$ | $4$ | $0$ | Does not exist |
| $\text{B}_2$ | $10$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\pi_{2p_x}^1 = \pi_{2p_y}^1)$ | $6$ | $4$ | $1$ | Paramagnetic |
| $\text{C}_2$ | $12$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2)$ | $8$ | $4$ | $2$ | Diamagnetic |
| $\text{N}_2$ | $14$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2) (\sigma_{2p_z})^2$ | $10$ | $4$ | $3$ | Diamagnetic |
| $\text{N}_2^+$ | $13$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2) (\sigma_{2p_z})^1$ | $9$ | $4$ | $2.5$ | Paramagnetic |
| $\text{N}_2^-$ | $15$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2) (\sigma_{2p_z})^2 (\pi^*_{2p_x})^1$ | $10$ | $5$ | $2.5$ | Paramagnetic |
| $\text{O}_2$ | $16$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\sigma_{2p_z})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2) (\pi^{*1}_{2p_x} = \pi^{*1}_{2p_y})$ | $10$ | $6$ | $2$ | Paramagnetic |
| $\text{O}_2^+$ | $15$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\sigma_{2p_z})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2) (\pi^{*1}_{2p_x})$ | $10$ | $5$ | $2.5$ | Paramagnetic |
| $\text{O}_2^{2+}$ | $14$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\sigma_{2p_z})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2)$ | $10$ | $4$ | $3$ | Diamagnetic |
| $\text{O}_2^-$ | $17$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\sigma_{2p_z})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2) (\pi^{*2}_{2p_x} = \pi^{*1}_{2p_y})$ | $10$ | $7$ | $1.5$ | Paramagnetic |
| $\text{O}_2^{2-}$ | $18$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\sigma_{2p_z})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2) (\pi^{*2}_{2p_x} = \pi^{*2}_{2p_y})$ | $10$ | $8$ | $1$ | Diamagnetic |
| $\text{F}_2$ | $18$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\sigma_{2p_z})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2) (\pi^{*2}_{2p_x} = \pi^{*2}_{2p_y})$ | $10$ | $8$ | $1$ | Diamagnetic |
| $\text{Ne}_2$ | $20$ | $(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\sigma_{2p_z})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2) (\pi^{*2}_{2p_x} = \pi^{*2}_{2p_y}) (\sigma^*_{2p_z})^2$ | $10$ | $10$ | $0$ | Does not exist |

---

## Applications of Molecular Orbital Theory

### Colour of Halogens (HOMO–LUMO Transitions)

Halogens ($\text{F}_2, \text{Cl}_2, \text{Br}_2, \text{I}_2$) are coloured because electrons absorb visible light to jump from the **Highest Occupied Molecular Orbital (HOMO)** to the **Lowest Unoccupied Molecular Orbital (LUMO)**. Moving down Group $17$, the energy gap between the HOMO and LUMO **decreases**, shifting the absorbed wavelength and producing distinct colours:

- $\text{F}_2$: **Yellow**
- $\text{Cl}_2$: **Greenish yellow**
- $\text{Br}_2$: **Reddish brown**
- $\text{I}_2$: **Violet**

### Ionisation Energy Comparison Between Molecules and Atoms

Molecular orbital diagrams also let us compare the ionisation energy of a molecule with that of its constituent atom. We compare the energy level of the molecule's **HOMO** with the energy level of the **atomic orbital** of the free atom:

- If the **HOMO has higher energy** than the atomic orbital, removing an electron from the molecule is **easier**, so the molecule has a **lower ionisation energy** than the atom.
- Conversely, if the **HOMO has lower energy** than the atomic orbital, removing an electron is **harder**, so the molecule has a **higher ionisation energy** than the atom.

---

## Worked Examples

### Example 1: Explaining the Paramagnetism and Bond Order of $\text{B}_2$

**Idea / Strategy:** Count the total electrons in $\text{B}_2$ ($10$ electrons, which is $\le 14$), apply the $s$-$p$ mixing energy order, fill the MOs using Hund's rule, and calculate the bond order.

1. Each boron atom ($Z = 5$) has $5$ electrons, so $\text{B}_2$ has $10$ electrons.
2. Since $10 \le 14$, use the $s$-$p$ mixing order:

$$
\sigma_{1s}^2 < \sigma^{*2}_{1s} < \sigma_{2s}^2 < \sigma^{*2}_{2s} < \pi_{2p_x}^1 = \pi_{2p_y}^1
$$

3. Count bonding and antibonding electrons: $N_b = 2 + 2 + 2 = 6$, and $N_a = 2 + 2 = 4$.
4. Calculate bond order:

$$
\text{B.O.} = \frac{1}{2}(N_b - N_a) = \frac{1}{2}(6 - 4) = 1
$$

5. Because $\pi_{2p_x}$ and $\pi_{2p_y}$ are degenerate, Hund's rule places one electron in each with parallel spins. Having two unpaired electrons makes $\text{B}_2$ **paramagnetic** with a single bond ($\text{B.O.} = 1$).

### Example 2: Comparing Stability and Bond Length of $\text{N}_2$, $\text{N}_2^+$, and $\text{N}_2^-$

**Idea / Strategy:** Write the MO configuration of $\text{N}_2$ ($14$ electrons), then remove one electron for $\text{N}_2^+$ ($13$ electrons) and add one electron for $\text{N}_2^-$ ($15$ electrons). Compare their bond orders and magnetic behaviour.

1. **For $\text{N}_2$ ($14$ electrons):** $KK (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2) (\sigma_{2p_z})^2$. Here $N_b = 10, N_a = 4$, so:

$$
\text{B.O.}(\text{N}_2) = \frac{1}{2}(10 - 4) = 3
$$

All electrons are paired, so $\text{N}_2$ is **diamagnetic**.

2. **For $\text{N}_2^+$ ($13$ electrons):** One electron is removed from the bonding $\sigma_{2p_z}$ orbital, giving $N_b = 9, N_a = 4$:

$$
\text{B.O.}(\text{N}_2^+) = \frac{1}{2}(9 - 4) = 2.5
$$

3. **For $\text{N}_2^-$ ($15$ electrons):** One electron enters the antibonding $\pi^*_{2p_x}$ orbital, giving $N_b = 10, N_a = 5$:

$$
\text{B.O.}(\text{N}_2^-) = \frac{1}{2}(10 - 5) = 2.5
$$

4. Both $\text{N}_2^+$ and $\text{N}_2^-$ have $\text{B.O.} = 2.5$ and $1$ unpaired electron (both are **paramagnetic**). Since higher bond order corresponds to shorter bond length, $\text{N}_2$ ($\text{B.O.} = 3$) has a **shorter** and **stronger** bond than both $\text{N}_2^+$ and $\text{N}_2^-$.

### Example 3: Bond Order and Magnetic Behaviour of $\text{O}_2$ and $\text{O}_2^{2-}$

**Idea / Strategy:** $\text{O}_2$ has $16$ electrons ($> 14$), so use the energy order without $s$-$p$ mixing ($\sigma_{2p_z} < \pi_{2p_x} = \pi_{2p_y}$). Then add two electrons to $\pi^*$ to obtain $\text{O}_2^{2-}$.

![Molecular orbital energy diagram for the O2 molecule showing two unpaired electrons in pi* orbitals](assets/oxygen-mo-diagram-svg.webp)
*Figure: Molecular orbital energy level diagram for $\text{O}_2$ ($16$ electrons), showing the two unpaired electrons in degenerate $\pi^*_{2p}$ orbitals.*

1. **For $\text{O}_2$ ($16$ electrons):**

$$
KK (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\sigma_{2p_z})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2) (\pi^{*1}_{2p_x} = \pi^{*1}_{2p_y})
$$

2. Here $N_b = 10$ and $N_a = 6$, so:

$$
\text{B.O.}(\text{O}_2) = \frac{1}{2}(10 - 6) = 2
$$

Because $\pi^*_{2p_x}$ and $\pi^*_{2p_y}$ each hold one unpaired electron, $\text{O}_2$ is **paramagnetic**.

3. **For $\text{O}_2^{2-}$ ($18$ electrons):** Two additional electrons fill $\pi^*_{2p_x}$ and $\pi^*_{2p_y}$ completely, giving $N_b = 10$ and $N_a = 8$:

$$
\text{B.O.}(\text{O}_2^{2-}) = \frac{1}{2}(10 - 8) = 1
$$

All electrons are now paired, so $\text{O}_2^{2-}$ is **diamagnetic** and has a **longer** bond than $\text{O}_2$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Bonding MO wave function | $\psi_{\text{MO}} = \psi_A + \psi_B$ | Constructive interference (lower energy, dimensionless amplitude) |
| Antibonding MO wave function | $\psi^*_{\text{MO}} = \psi_A - \psi_B$ | Destructive interference (higher energy, dimensionless amplitude) |
| Bond Order ($\text{B.O.}$) | $\text{B.O.} = \frac{1}{2}(N_b - N_a)$ | Net covalent bonds; $N_b$ = bonding $e^-$, $N_a$ = antibonding $e^-$ (dimensionless) |
| Stability condition | $N_b > N_a$ ($\text{B.O.} > 0$) | Positive bond order $\implies$ stable; $\text{B.O.} = 0 \implies$ does not exist |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Using the $\sigma_{2p_z} < \pi_{2p_x} = \pi_{2p_y}$ order for $\text{B}_2$, $\text{C}_2$, and $\text{N}_2$.
   **Right:** Any species with **$\le 14$ electrons** experiences $s$-$p$ mixing, so $\pi_{2p_x} = \pi_{2p_y} < \sigma_{2p_z}$. Only species with **$> 14$ electrons** ($\text{O}_2$, $\text{F}_2$) have $\sigma_{2p_z} < \pi_{2p_x} = \pi_{2p_y}$.

2. **Wrong:** Assuming $\pi$ bonding MOs are gerade ($g$) just like $\sigma$ bonding MOs.
   **Right:** Under inversion through the molecular centre, $\sigma$ bonding MOs are **gerade ($g$)** and $\sigma^*$ antibonding MOs are **ungerade ($u$)**, whereas $\pi$ bonding MOs are **ungerade ($u$)** and $\pi^*$ antibonding MOs are **gerade ($g$)**.

3. **Wrong:** Thinking $2s$ and $2p_y$ can combine because they are in the same valence shell.
   **Right:** When the $z$-axis is the internuclear axis, $2s$ and $2p_y$ have **different symmetries** about the $z$-axis, giving **net overlap = $0$**. Only $2s$ and $2p_z$ share the same symmetry along the $z$-axis.

---

## Quick Check (Try It Yourself)

1. Determine the bond order and magnetic behaviour of $\text{C}_2$ ($12$ electrons) using the appropriate MO energy order.

<details>
<summary>Show Answer & Explanation</summary>

Since $\text{C}_2$ has $12 \le 14$ electrons, we use the $s$-$p$ mixing order:

$$(\sigma_{1s})^2 (\sigma^*_{1s})^2 (\sigma_{2s})^2 (\sigma^*_{2s})^2 (\pi_{2p_x}^2 = \pi_{2p_y}^2)$$

Here $N_b = 8$ and $N_a = 4$, so:

$$\text{B.O.} = \frac{1}{2}(8 - 4) = 2$$

All electrons are paired, so $\text{C}_2$ is **diamagnetic**.

</details>

2. Arrange $\text{O}_2$, $\text{O}_2^+$, $\text{O}_2^-$, and $\text{O}_2^{2-}$ in increasing order of bond length.

<details>
<summary>Show Answer & Explanation</summary>

Bond length decreases as bond order increases. From their MO configurations:
- $\text{O}_2^+$ ($15\ e^-$): $\text{B.O.} = \frac{1}{2}(10 - 5) = 2.5$
- $\text{O}_2$ ($16\ e^-$): $\text{B.O.} = \frac{1}{2}(10 - 6) = 2$
- $\text{O}_2^-$ ($17\ e^-$): $\text{B.O.} = \frac{1}{2}(10 - 7) = 1.5$
- $\text{O}_2^{2-}$ ($18\ e^-$): $\text{B.O.} = \frac{1}{2}(10 - 8) = 1$

Therefore, the increasing order of bond length is:

$$\text{O}_2^+ < \text{O}_2 < \text{O}_2^- < \text{O}_2^{2-}$$

</details>

3. Explain why $\text{I}_2$ appears violet while $\text{F}_2$ appears yellow using Molecular Orbital Theory.

<details>
<summary>Show Answer & Explanation</summary>

The colour of halogens arises from **HOMO–LUMO electronic transitions**. Moving down Group $17$ from $\text{F}_2$ to $\text{I}_2$, the energy gap between the HOMO and LUMO **decreases**, changing the energy of light absorbed and giving $\text{F}_2$ a yellow colour and $\text{I}_2$ a violet colour.

</details>

