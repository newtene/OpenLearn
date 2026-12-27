## Introduction

Have you ever wondered why two metal complexes containing the exact same cobalt ion $[\text{Co}(\text{NH}_3)_6]^{3+}$ and $[\text{CoF}_6]^{3-}$ behave completely differently in a magnetic field, or why one nickel complex is flat like a tabletop while another is shaped like a pyramid? Understanding the three-dimensional shape and magnetic behaviour of coordination compounds is essential in chemistry, because geometry and unpaired electrons govern reactivity, stability, and biological function.

Think of a central metal ion as a host preparing seats for incoming guests (the ligands). Before the guests arrive, the host arranges a specific number of empty, identical seats vacant hybrid orbitals pointing in precise directions in space. Depending on whether the guests are "assertive" (strong field ligands that push existing electrons to pair up) or "gentle" (weak field ligands that leave unpaired electrons alone), the host uses either inner seats or outer seats, resulting in different magnetic properties and shapes.

Before diving into this lesson, you should be comfortable with:
- Ground-state electronic configurations of $3d$ transition metals (such as $\text{Cr}$, $\text{Mn}$, $\text{Fe}$, $\text{Co}$, $\text{Ni}$, $\text{Cu}$, and $\text{Zn}$).
- Calculating the oxidation state and coordination number of a central metal atom or ion in a complex.
- Basic orbital shapes ($s$, $p$, and $d$ orbitals) and the concept of hybridisation.

---

## Postulates of Pauling's Valence Bond Theory (VBT)

Developed mainly by Linus Pauling, **Valence Bond Theory (VBT)** explains how coordinate bonds form between a central metal ion and surrounding ligands, and how this bonding determines both geometry and magnetic behaviour.

1. **Coordinate bond formation:** When a metal ion forms a complex compound, it forms coordinate covalent bonds with ligands by acting as an electron-pair acceptor.
2. **Provision of vacant orbitals:** The central metal ion provides a number of vacant orbitals equal to its coordination number. For example, in $[\text{Fe}(\text{NH}_3)_6]^{3+}$, the $\text{Fe}^{3+}$ ion provides six vacant orbitals, whereas in $[\text{Cu}(\text{NH}_3)_4]^{2+}$, the $\text{Cu}^{2+}$ ion provides four vacant orbitals.
3. **Hybridisation before bonding:** These vacant metal orbitals mix (undergo hybridisation) to form an equal number of degenerate hybrid orbitals directed along specific geometries before bonding with the ligands.
4. **Orbital overlap:** Each vacant hybrid orbital of the metal ion overlaps with a filled orbital of a ligand containing a lone pair of electrons.
5. **Strong field ligands and inner orbital complexes:** If a strong ligand is present, it causes pairing of unpaired electrons in the $(n-1)d$ orbitals of the central metal ion. When $(n-1)d$ orbitals participate in hybridisation, an **inner orbital complex** is formed.
6. **Weak field ligands and outer orbital complexes:** If a weak ligand is present, there is no pairing of unpaired electrons in the $(n-1)d$ orbitals. Instead, outer $nd$ orbitals are used in hybridisation, forming an **outer orbital complex**.
7. **Magnetic nature:** If at least one unpaired electron remains in the complex, it is **paramagnetic**; if all electrons are paired, it is **diamagnetic**.

The flowchart below summarises how VBT predicts hybridisation, orbital type, and magnetic behaviour for a given complex.

```mermaid
flowchart TD
    A["Determine metal oxidation state & d-electron count"] --> B{"Check ligand strength"}
    B -- "Strong field ligand" --> C["Pair up unpaired (n-1)d electrons"]
    B -- "Weak field ligand" --> D["No pairing in (n-1)d orbitals"]
    C --> E["Use vacant (n-1)d orbitals -> Inner orbital complex"]
    D --> F["Use vacant outer nd orbitals -> Outer orbital complex"]
    E --> G{"Any unpaired electrons left?"}
    F --> G
    G -- "Yes (n > 0)" --> H["Paramagnetic"]
    G -- "No (n = 0)" --> I["Diamagnetic"]
```

---

## Worked VBT Analyses for Coordination Number 6 and 4

To see Pauling's postulates in action, let us walk through the orbital occupancy, hybridisation, geometry, and magnetic nature of key 6-coordinated and 4-coordinated complexes.

### Coordination Number 6 (Octahedral Complexes)

![Octahedral coordination geometry with six ligands around a central metal atom at 90 degree angles](assets/octahedral-geometry-svg.webp)
*Figure: Octahedral geometry adopted by coordination number 6 complexes with $d^2sp^3$ or $sp^3d^2$ hybridisation.*

#### 1. Hexaamminecobalt(III) ion: $[\text{Co}(\text{NH}_3)_6]^{3+}$

- **Electronic configuration:** $_{27}\text{Co} = [\text{Ar}]\,3d^7 4s^2$, so $\text{Co}^{3+} = [\text{Ar}]\,3d^6 4s^0 4p^0 4d^0$.
- **Ligand effect:** In $\text{Co}^{3+}$, the $3d^6$ configuration initially has 4 unpaired electrons and 1 paired orbital. Because $\text{NH}_3$ acts as a strong field ligand here, the unpaired electrons pair up into three $3d$ orbitals, leaving two $3d$ orbitals completely vacant.
- **Hybridisation:** Two vacant $3d$ orbitals, one $4s$ orbital, and three $4p$ orbitals hybridise to form six vacant $d^2sp^3$ hybrid orbitals, which accept six lone pairs from six $\text{NH}_3$ ligands.
- **Classification & Magnetism:** Since inner $(n-1)d$ ($3d$) orbitals are used, this is an **inner orbital complex** with **octahedral** geometry. All electrons are paired ($n = 0$), so it is **diamagnetic**.

#### 2. Hexafluoridocobaltate(III) ion: $[\text{CoF}_6]^{3-}$

- **Electronic configuration:** $\text{Co}^{3+} = [\text{Ar}]\,3d^6 4s^0 4p^0 4d^0$.
- **Ligand effect:** $\text{F}^-$ is a weak field ligand, so the unpaired $3d$ electrons do not pair up. Four unpaired electrons remain in the $3d$ subshell.
- **Hybridisation:** Because no $3d$ orbitals are vacant, one $4s$, three $4p$, and two outer $4d$ orbitals hybridise to give six $sp^3d^2$ hybrid orbitals.
- **Classification & Magnetism:** Since outer $nd$ ($4d$) orbitals are involved, this is an **outer orbital complex** with **octahedral** geometry. With 4 unpaired electrons ($n = 4$), it is **paramagnetic**.

### Coordination Number 4 (Tetrahedral and Square Planar Complexes)

For coordination number 4, two distinct geometries are possible: **tetrahedral** ($sp^3$) and **square planar** ($dsp^2$).

![Square planar coordination geometry with four ligands at 90 degree angles in one plane around a central atom](assets/square-planar-geometry-svg.webp)
*Figure: Square planar geometry adopted by coordination number 4 complexes with $dsp^2$ hybridisation.*

#### 1. Tetrachloridonickelate(II) ion: $[\text{NiCl}_4]^{2-}$

- **Electronic configuration:** $_{28}\text{Ni} = [\text{Ar}]\,3d^8 4s^2$, so $\text{Ni}^{2+} = [\text{Ar}]\,3d^8 4s^0 4p^0$ (three paired $3d$ orbitals and two unpaired $3d$ electrons).
- **Ligand effect:** $\text{Cl}^-$ is a weak field ligand, so there is no pairing of the unpaired $3d$ electrons.
- **Hybridisation:** One $4s$ and three $4p$ orbitals undergo $sp^3$ hybridisation.
- **Classification & Magnetism:** **Tetrahedral** geometry; **paramagnetic** ($n = 2$ unpaired electrons).

#### 2. Tetracyanidonickelate(II) ion: $[\text{Ni}(\text{CN})_4]^{2-}$

- **Electronic configuration:** $\text{Ni}^{2+} = [\text{Ar}]\,3d^8 4s^0 4p^0$.
- **Ligand effect:** $\text{CN}^-$ is a strong field ligand, so the two unpaired $3d$ electrons pair up, freeing one $3d$ orbital ($d_{x^2-y^2}$).
- **Hybridisation:** One $3d$, one $4s$, and two $4p$ orbitals undergo $dsp^2$ hybridisation.
- **Classification & Magnetism:** **Inner orbital complex** with **square planar** geometry; **diamagnetic** ($n = 0$ unpaired electrons).

#### 3. Tetraamminezinc(II) ion: $[\text{Zn}(\text{NH}_3)_4]^{2+}$

- **Electronic configuration:** $_{30}\text{Zn} = [\text{Ar}]\,3d^{10} 4s^2$, so $\text{Zn}^{2+} = [\text{Ar}]\,3d^{10} 4s^0 4p^0$.
- **Ligand effect:** Because the $3d^{10}$ subshell is completely filled, there is no possibility of pairing or vacating a $3d$ orbital.
- **Hybridisation:** One $4s$ and three $4p$ orbitals undergo $sp^3$ hybridisation.
- **Classification & Magnetism:** **Tetrahedral** geometry; **diamagnetic** (all electrons are paired).

#### 4. Tetracarbonylnickel(0): $[\text{Ni}(\text{CO})_4]$

- **Electronic configuration:** $\text{Ni}^0 = [\text{Ar}]\,3d^8 4s^2 4p^0$.
- **Ligand effect:** $\text{CO}$ is a strong field ligand, so the two $4s$ electrons are paired into the $3d$ subshell, producing a completely filled $3d^{10}$ configuration and leaving $4s$ and $4p$ vacant.
- **Hybridisation:** One $4s$ and three $4p$ orbitals undergo $sp^3$ hybridisation.
- **Classification & Magnetism:** **Tetrahedral** geometry; **diamagnetic** (no unpaired electrons).

#### 5. Tetraamminecopper(II) ion: $[\text{Cu}(\text{NH}_3)_4]^{2+}$

- **Electronic configuration:** $_{29}\text{Cu} = [\text{Ar}]\,3d^{10} 4s^1$, so $\text{Cu}^{2+} = [\text{Ar}]\,3d^9 4s^0 4p^0$.
- **Ligand effect & Electron Transference:** $\text{NH}_3$ is a strong field ligand. To form an inner orbital complex, one unpaired $3d$ electron is promoted from the $3d$ orbital to the outer $4p$ orbital ($3d \to 4p$ transference), vacating one $3d$ orbital.
- **Hybridisation:** One $3d$, one $4s$, and two $4p$ orbitals undergo $dsp^2$ hybridisation (leaving the transferred unpaired electron in the remaining $4p$ orbital).
- **Classification & Magnetism:** **Inner orbital complex** with **square planar** geometry; **paramagnetic** ($n = 1$ unpaired electron).

---

## Master Table: Coordination Number, Hybridisation, and Geometry

Notice how the specific $d$ orbitals chosen in hybridisation match the directional axes of the ligands: $dsp^2$ uses the $d_{x^2-y^2}$ orbital lying in the $xy$-plane, while both $d^2sp^3$ and $sp^3d^2$ use the axial $d_{z^2}$ and $d_{x^2-y^2}$ orbitals.

| Coordination Number | Hybridised Orbitals | Bond Angle | Geometrical Shape | Examples |
| :--- | :--- | :--- | :--- | :--- |
| $2$ | $sp$ | $180^\circ$ | Linear | $[\text{Ag}(\text{NH}_3)_2]^+$, $[\text{Ag}(\text{CN})_2]^-$ |
| $3$ | $sp^2$ | $120^\circ$ | Trigonal planar | $[\text{HgI}_3]^-$ |
| $4$ | $sp^3$ | $109^\circ 28'$ | Tetrahedral | $[\text{CuCl}_4]^{2-}$, $[\text{ZnCl}_4]^{2-}$, $[\text{Ni}(\text{CO})_4]$, $[\text{Zn}(\text{NH}_3)_4]^{2+}$ |
| $4$ | $dsp^2$ (uses $d_{x^2-y^2}$ orbital) | $90^\circ$ | Square planar | $[\text{PdCl}_4]^{2-}$, $[\text{Ni}(\text{CN})_4]^{2-}$, $[\text{Pt}(\text{NH}_3)_4]^{2+}$, $[\text{Cu}(\text{NH}_3)_4]^{2+}$, $[\text{PtCl}_4]^{2-}$ |
| $5$ | $dsp^3$ / $sp^3d$ | $90^\circ$, $120^\circ$ | Trigonal bipyramidal | $[\text{Fe}(\text{CO})_5]$ |
| $6$ | $d^2sp^3$ / $sp^3d^2$ (uses $d_{z^2}$ and $d_{x^2-y^2}$ orbitals) | $90^\circ$ | Octahedral | $[\text{Cr}(\text{NH}_3)_6]^{3+}$, $[\text{Ti}(\text{H}_2\text{O})_6]^{3+}$, $[\text{Fe}(\text{CN})_6]^{3-}$, $[\text{Co}(\text{NH}_3)_6]^{3+}$, $[\text{PtCl}_6]^{2-}$, $[\text{CoF}_6]^{3-}$ |

In $d^2sp^3$ hybridisation, the $d$ orbitals belong to the $(n-1)d$ subshell and form **inner orbital complexes**. In $sp^3d^2$ hybridisation, the $d$ orbitals belong to the $nd$ subshell and form **outer orbital complexes**.

---

## Conditions for Electron Transference and Key Exceptions

Electron transference (such as the $3d \to 4p$ promotion seen in $[\text{Cu}(\text{NH}_3)_4]^{2+}$) only occurs under strict conditions:

1. The central atom must be surrounded by **all strong field ligands**.
2. **Only one electron** can be transferred.
3. An **inner orbital complex** must be formed.

### Exceptions with $\text{NH}_3$ in $+2$ Oxidation State ($Z = 24\text{--}27$)

Although $\text{NH}_3$ often behaves as a strong field ligand, metal ions with atomic numbers $24, 25, 26,$ and $27$ ($\text{Cr}^{2+}, \text{Mn}^{2+}, \text{Fe}^{2+}, \text{Co}^{2+}$) coordinated to six $\text{NH}_3$ ligands in the $+2$ oxidation state are notable exceptions. Because the crystal field splitting energy $\Delta_o$ is smaller than the pairing energy $P$ ($\Delta_o < P$), pairing does not occur and they form outer orbital complexes:

| Complex | Expected Hybridisation | Real Hybridisation | Reason |
| :--- | :--- | :--- | :--- |
| $[\text{Cr}(\text{NH}_3)_6]^{2+}$ | $d^2sp^3$ | $sp^3d^2$ | $\Delta_o < P$ |
| $[\text{Mn}(\text{NH}_3)_6]^{2+}$ | $d^2sp^3$ | $sp^3d^2$ | $\Delta_o < P$ |
| $[\text{Fe}(\text{NH}_3)_6]^{2+}$ | $d^2sp^3$ | $sp^3d^2$ | $\Delta_o < P$ |
| $[\text{Co}(\text{NH}_3)_6]^{2+}$ | $d^2sp^3$ | $sp^3d^2$ | $\Delta_o < P$ |

### The $\text{Co}^{3+}$ Rule and Its Exceptions

In contrast, **all $\text{Co}^{3+}$ complexes are $d^2sp^3$ hybridised** ($\Delta_o > P$), **except** $[\text{CoF}_6]^{3-}$ and $[\text{Co}(\text{H}_2\text{O})_3\text{F}_3]$. For example, all of the following $\text{Co}^{3+}$ complexes are $d^2sp^3$ hybridised because $\Delta_o > P$:

| Complex | Hybridisation | Reason |
| :--- | :--- | :--- |
| $[\text{Co}(\text{H}_2\text{O})_6]^{3+}$ | $d^2sp^3$ | $\Delta_o > P$ |
| $[\text{Co}(\text{ox})_3]^{3-}$ | $d^2sp^3$ | $\Delta_o > P$ |
| $[\text{Co}(\text{NH}_3)_6]^{3+}$ | $d^2sp^3$ | $\Delta_o > P$ |
| $[\text{Co}(\text{EDTA})]^-$ | $d^2sp^3$ | $\Delta_o > P$ |
| $[\text{Co}(\text{en})_3]^{3+}$ | $d^2sp^3$ | $\Delta_o > P$ |
| $[\text{Co}(\text{NO}_2)_6]^{3-}$ | $d^2sp^3$ | $\Delta_o > P$ |
| $[\text{Co}(\text{CN})_6]^{3-}$ | $d^2sp^3$ | $\Delta_o > P$ |

---

## Drawbacks of Valence Bond Theory

Despite its success in predicting geometry and basic magnetic character, VBT has three major limitations:

1. **Qualitative only:** It describes bonding in coordination compounds only qualitatively and cannot account for the **relative stabilities** of different coordination complexes.
2. **No explanation for colour:** It offers no explanation for the **optical absorption spectra (colouration)** of complexes.
3. **Incomplete magnetic description:** It does not describe the **detailed magnetic properties** of coordination compounds (such as temperature dependence or orbital contributions).

---

## Progressive Worked Examples

### Example 1: Counting $d$-Electrons in a Complex Ion ($[\text{MnO}_4]^-$)

**Idea / Strategy:** Find the oxidation state of the central metal atom from the overall charge, then subtract the lost electrons (starting from the outer $4s$ subshell) from the neutral metal configuration.

**Step 1:** Let the oxidation state of $\text{Mn}$ in $[\text{MnO}_4]^-$ be $x$. Each oxide ligand ($\text{O}^{2-}$) carries a $-2$ charge:

$$
x + 4(-2) = -1 \implies x = +7
$$

**Step 2:** The neutral manganese atom ($Z = 25$) has configuration $\text{Mn} = [\text{Ar}]\,4s^2 3d^5$.

**Step 3:** Removing 7 electrons gives $\text{Mn}^{7+} = [\text{Ar}]\,4s^0 3d^0$. Therefore, $[\text{MnO}_4]^-$ has **zero $d$ electrons** in the central metal atom.

---

### Example 2: Hybridisation of $\text{NiCl}_2$ with Excess $\text{KCN}$ vs. Excess $\text{KCl}$

**Idea / Strategy:** Identify the coordination number ($4$) and the resulting complex ions, then check whether each ligand is strong field (causes pairing) or weak field (no pairing).

**Step 1:** With excess $\text{KCN}$, $\text{NiCl}_2$ forms the cyano complex $A = [\text{Ni}(\text{CN})_4]^{2-}$. Here $\text{Ni}^{2+}$ has a $3d^8$ configuration, and $\text{CN}^-$ is a **strong field ligand** that pairs up the two unpaired $3d$ electrons. Vacating one $3d$ orbital gives **$dsp^2$ hybridisation** (square planar).

**Step 2:** With excess $\text{KCl}$, $\text{NiCl}_2$ forms the chloro complex $B = [\text{NiCl}_4]^{2-}$. Since $\text{Cl}^-$ is a **weak field ligand**, no pairing occurs in the $3d^8$ subshell, so one $4s$ and three $4p$ orbitals combine to give **$sp^3$ hybridisation** (tetrahedral).

Thus, the hybridisations of $A$ and $B$ are **$dsp^2$ and $sp^3$**, respectively.

---

### Example 3: Comparing $[\text{Ni}(\text{CO})_4]$ and $[\text{Ni}(\text{CN})_4]^{2-}$

**Idea / Strategy:** Even though both complexes are diamagnetic and 4-coordinated, check the oxidation state of nickel first it determines how many electrons must be accommodated in the $3d$ subshell.

**Step 1:** In $[\text{Ni}(\text{CO})_4]$, nickel is in the $0$ oxidation state: $\text{Ni}^0 = [\text{Ar}]\,4s^2 3d^8$. Because $\text{CO}$ is a strong field ligand, the two $4s$ electrons are paired into the $3d$ subshell, giving $3d^{10}$. With all five $3d$ orbitals full, the four ligands use $4s$ and $4p$ orbitals, giving **$sp^3$ hybridisation** (tetrahedral, diamagnetic).

**Step 2:** In $[\text{Ni}(\text{CN})_4]^{2-}$, nickel is in the $+2$ oxidation state: $\text{Ni}^{2+} = [\text{Ar}]\,3d^8$. Under the strong field ligand $\text{CN}^-$, the two unpaired $3d$ electrons pair up, leaving one $3d$ orbital empty. Thus, it uses **$dsp^2$ hybridisation** (square planar, diamagnetic).

Therefore, the hybridisations of nickel in $[\text{Ni}(\text{CO})_4]$ and $[\text{Ni}(\text{CN})_4]^{2-}$ are **$sp^3$ and $dsp^2$**, respectively.

---

### Example 4: Spin-Only Magnetic Moment of $[\text{Cr}(\text{CO})_6]$

**Idea / Strategy:** Determine the oxidation state of $\text{Cr}$ in the carbonyl complex, apply strong-field pairing due to $\text{CO}$, and count the remaining unpaired electrons $n$.

**Step 1:** In $[\text{Cr}(\text{CO})_6]$, $\text{CO}$ is neutral, so $\text{Cr}$ is in the $0$ oxidation state: $\text{Cr}^0 = [\text{Ar}]\,4s^1 3d^5$ (6 valence electrons total).

**Step 2:** $\text{CO}$ is a strong field ligand, so all 6 valence electrons pair up into three $3d$ orbitals ($3d^6$, leaving two $3d$ orbitals vacant for $d^2sp^3$ hybridisation).

**Step 3:** The number of unpaired electrons is $n = 0$, so the spin-only magnetic moment is:

$$
\mu = 0\text{ BM}
$$

---

### Example 5: Identifying Diamagnetic Complexes

**Idea / Strategy:** A complex is diamagnetic only when all electrons are paired ($n = 0$). Check the $d$-electron count and ligand strength for each species.

Consider the six complexes:
- $\text{K}_3[\text{Fe}(\text{CN})_6]$: $\text{Fe}^{3+}$ is $3d^5$. Even after strong-field pairing by $\text{CN}^-$, an odd number of electrons ($5$) leaves $n = 1$ unpaired electron $\implies$ **paramagnetic**.
- $[\text{Co}(\text{NH}_3)_6]\text{Cl}_3$: $\text{Co}^{3+}$ is $3d^6$. $\text{NH}_3$ acts as a strong field ligand, pairing all 6 electrons ($n = 0$) $\implies$ **diamagnetic**.
- $\text{Na}_3[\text{Co}(\text{oxalate})_3]$: $\text{Co}^{3+}$ is $3d^6$. Oxalate acts as a strong field ligand for $\text{Co}^{3+}$, pairing all 6 electrons ($n = 0$) $\implies$ **diamagnetic**.
- $[\text{Ni}(\text{H}_2\text{O})_6]\text{Cl}_2$: $\text{Ni}^{2+}$ is $3d^8$ in an octahedral field with weak $\text{H}_2\text{O}$ ligands, leaving $n = 2$ unpaired electrons $\implies$ **paramagnetic**.
- $\text{K}_2[\text{Pt}(\text{CN})_4]$: $\text{Pt}^{2+}$ forms a square planar ($dsp^2$) complex where all $d$ electrons are paired ($n = 0$) $\implies$ **diamagnetic**.
- $[\text{Zn}(\text{H}_2\text{O})_6](\text{NO}_3)_2$: $\text{Zn}^{2+}$ is $3d^{10}$ with no unpaired electrons ($n = 0$) $\implies$ **diamagnetic**.

Therefore, the diamagnetic complexes are **$[\text{Co}(\text{NH}_3)_6]\text{Cl}_3$, $\text{Na}_3[\text{Co}(\text{oxalate})_3]$, $\text{K}_2[\text{Pt}(\text{CN})_4]$, and $[\text{Zn}(\text{H}_2\text{O})_6](\text{NO}_3)_2$**.

---

### Example 6: Ordering Hybridisation Across Species ($\text{NH}_3$, $[\text{PtCl}_4]^{2-}$, $\text{PCl}_5$, $\text{BCl}_3$)

**Idea / Strategy:** Match each central atom's steric number / coordination environment to its hybridisation, noting that $\text{Pt}^{2+}$ with coordination number 4 always adopts square planar geometry.

- $\text{NH}_3$: Nitrogen has 3 bond pairs and 1 lone pair (steric number 4) $\implies sp^3$.
- $[\text{PtCl}_4]^{2-}$: $\text{Pt}^{2+}$ with coordination number 4 always forms a square planar complex $\implies dsp^2$.
- $\text{PCl}_5$: Phosphorus forms 5 $\sigma$ bonds with no lone pairs $\implies sp^3d$.
- $\text{BCl}_3$: Boron forms 3 $\sigma$ bonds with no lone pairs $\implies sp^2$.

Thus, the correct order of hybridisation is **$sp^3$, $dsp^2$, $sp^3d$, and $sp^2$**.

---

### Example 7: Magnetic Nature of $\text{K}_2[\text{Ni}(\text{CN})_4]$ vs. $\text{K}_2[\text{NiCl}_4]$

**Idea / Strategy:** Both salts contain $\text{Ni}^{2+}$ ($3d^8$) in coordination number 4, so the magnetic difference comes directly from ligand strength.

- **For $A = \text{K}_2[\text{Ni}(\text{CN})_4]$:** $\text{CN}^-$ is a strong field ligand, so the two unpaired $3d$ electrons pair up ($dsp^2$ hybridisation). With $0$ unpaired electrons, $A$ is **diamagnetic**.
- **For $B = \text{K}_2[\text{NiCl}_4]$:** $\text{Cl}^-$ is a weak field ligand, so no pairing occurs ($sp^3$ hybridisation). With $2$ unpaired electrons remaining in $3d$, $B$ is **paramagnetic with two unpaired electrons**.

---

## Quick Formula Summary

| Quantity | Formula / Rule | Meaning / Context |
| :--- | :--- | :--- |
| Spin-only magnetic moment | $\mu = 0\text{ BM}$ when $n = 0$ | Diamagnetic complexes have zero unpaired electrons ($n = 0$) |
| Inner vs. outer orbital (CN = 6) | $d^2sp^3$ uses $(n-1)d$; $sp^3d^2$ uses $nd$ | Both use $d_{z^2}$ and $d_{x^2-y^2}$ orbitals |
| Square planar orbital (CN = 4) | $dsp^2$ uses $(n-1)d_{x^2-y^2}$ | Bond angle $90^\circ$ |
| Pairing condition (octahedral) | $\Delta_o > P$ (strong field); $\Delta_o < P$ (weak field) | Determines low-spin ($d^2sp^3$) vs. high-spin ($sp^3d^2$) |

---

## Common Mistakes and JEE Traps

1. **Assuming $[\text{Ni}(\text{CO})_4]$ and $[\text{Ni}(\text{CN})_4]^{2-}$ have the same hybridisation because both are diamagnetic:**
   - **Wrong:** Thinking both are $dsp^2$ because both have strong field ligands and CN = 4.
   - **Right:** In $[\text{Ni}(\text{CO})_4]$, $\text{Ni}^0$ ($3d^8 4s^2$) becomes $3d^{10}$, leaving no $3d$ orbital vacant, so it is **$sp^3$ (tetrahedral)**. In $[\text{Ni}(\text{CN})_4]^{2-}$, $\text{Ni}^{2+}$ ($3d^8$) pairs up to vacate one $3d$ orbital, so it is **$dsp^2$ (square planar)**.

2. **Forgetting that $\text{NH}_3$ fails to pair electrons in $3d$ divalent ions ($Z = 24\text{--}27$):**
   - **Wrong:** Writing $d^2sp^3$ for $[\text{Cr}(\text{NH}_3)_6]^{2+}$, $[\text{Mn}(\text{NH}_3)_6]^{2+}$, $[\text{Fe}(\text{NH}_3)_6]^{2+}$, or $[\text{Co}(\text{NH}_3)_6]^{2+}$.
   - **Right:** All four are **$sp^3d^2$ outer orbital complexes** because $\Delta_o < P$.

3. **Assuming $\text{H}_2\text{O}$ or $\text{ox}^{2-}$ is always weak with $\text{Co}^{3+}$:**
   - **Wrong:** Treating $[\text{Co}(\text{H}_2\text{O})_6]^{3+}$ as $sp^3d^2$ paramagnetic.
   - **Right:** All $\text{Co}^{3+}$ complexes are **$d^2sp^3$** ($\Delta_o > P$) except $[\text{CoF}_6]^{3-}$ and $[\text{Co}(\text{H}_2\text{O})_3\text{F}_3]$.

4. **Missing the $3d \to 4p$ electron transference in $[\text{Cu}(\text{NH}_3)_4]^{2+}$:**
   - **Wrong:** Concluding $[\text{Cu}(\text{NH}_3)_4]^{2+}$ cannot be $dsp^2$ because $\text{Cu}^{2+}$ is $3d^9$.
   - **Right:** One unpaired $3d$ electron transfers to $4p$, yielding **$dsp^2$ (square planar)** and **paramagnetic** ($n = 1$).

---

## Quick Check (Try It Yourself)

1. Determine the hybridisation, geometry, and magnetic nature of $[\text{CoF}_6]^{3-}$.

<details>
<summary>Show Answer & Explanation</summary>

$\text{Co}^{3+}$ has a $3d^6$ configuration. Because $\text{F}^-$ is a weak field ligand ($\Delta_o < P$), the unpaired $3d$ electrons do not pair up, leaving $4$ unpaired electrons. Using outer $4d$ orbitals gives **$sp^3d^2$ hybridisation**, **octahedral** geometry, an **outer orbital complex**, and **paramagnetic** behaviour.

</details>

2. Explain why $[\text{Zn}(\text{NH}_3)_4]^{2+}$ is tetrahedral rather than square planar, even though $\text{NH}_3$ is a strong field ligand.

<details>
<summary>Show Answer & Explanation</summary>

$\text{Zn}^{2+}$ has the configuration $[\text{Ar}]\,3d^{10} 4s^0 4p^0$. Because all five $3d$ orbitals are completely filled, there is no possibility of pairing to vacate a $3d$ orbital. Therefore, the four $\text{NH}_3$ ligands overlap with $4s$ and $4p$ orbitals to give **$sp^3$ hybridisation (tetrahedral)**, and the complex is **diamagnetic**.

</details>

3. Which of the following complexes is an exception to the $\text{Co}^{3+}$ $d^2sp^3$ rule: $[\text{Co}(\text{en})_3]^{3+}$, $[\text{Co}(\text{H}_2\text{O})_6]^{3+}$, or $[\text{Co}(\text{H}_2\text{O})_3\text{F}_3]$?

<details>
<summary>Show Answer & Explanation</summary>

**$[\text{Co}(\text{H}_2\text{O})_3\text{F}_3]$** is the exception. All $\text{Co}^{3+}$ complexes are $d^2sp^3$ hybridised ($\Delta_o > P$) except $[\text{CoF}_6]^{3-}$ and $[\text{Co}(\text{H}_2\text{O})_3\text{F}_3]$.

</details>

