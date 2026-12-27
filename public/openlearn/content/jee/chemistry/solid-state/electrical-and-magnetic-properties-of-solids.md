# Electrical and Magnetic Properties of Solids

## Introduction

Why does a copper wire carry electric current effortlessly, a piece of glass block it completely, and a silicon chip switch between conducting and blocking inside a solar cell or transistor? And why does an iron nail stick permanently to a magnet while water is faintly pushed away?

In a solid, billions of atoms sit packed together so closely that their electrons no longer behave like isolated passengers on individual atoms. Instead, their outer electron orbitals overlap into shared "energy highways" that govern **electrical conductivity**, while the orbital and spin motions of those same electrons act like microscopic current loops that govern **magnetism**.

Think of electrical conduction like a multi-lane highway system:
- **Conductors** have an open, overlapping lane right above the traffic, so electrons glide freely.
- **Insulators** have a massive canyon separating the filled lower road from the empty upper highway, so traffic cannot cross.
- **Semiconductors** have a small, jumpable gap just a bit of heat or a few carefully chosen impurity atoms can get traffic flowing.

**Prerequisites:** You should be comfortable with the idea of valence electrons, covalent bonding, Group 13, 14, and 15 elements on the periodic table, and how atomic orbitals combine into bonding and antibonding molecular orbitals (MOs).

---

## Electrical Properties of Solids

### Energy Band Theory

Before looking at how solids are classified, let us build the physical picture of how **energy bands** form when atoms come together to form a crystal.

1. In an isolated atom, electrons occupy discrete atomic orbitals with sharp, well-defined energies.
2. When a large number of atoms come together in a solid, their outermost atomic orbitals (containing the valence electrons) superimpose to form a huge number of **molecular orbitals**: lower-energy **bonding MOs** and higher-energy **antibonding MOs**.
3. Because so many orbitals overlap, the energy spacing between adjacent bonding MOs (and between adjacent antibonding MOs) becomes extraordinarily small so small that the discrete levels merge into continuous-looking **energy bands**:
   - The **valence band** is formed by the collection of **bonding MOs**.
   - The **conduction band** is formed by the collection of **antibonding MOs**, and its energy is higher than that of the valence band.

How easily electrons can move from the valence band into the conduction band determines whether a solid is a **conductor**, an **insulator**, or a **semiconductor**.

![Valence band, conduction band, and band-gap comparison](assets/band-gap-comparison.webp)

### Conductors, Insulators, and Semiconductors

- **Conductors (Metals):** The valence band **overlaps** with the conduction band (or a band is only partially filled). Because a large number of electrons are already free to move into the conduction band, metals are good conductors. When temperature increases, conductance **decreases**.
- **Insulators:** The energy gap (**forbidden zone**) between the filled valence band and the empty conduction band is **large**. Electrons cannot jump across this gap, so insulators do not conduct electricity, and heating produces **no effect** on their conduction.
- **Semiconductors:** The energy gap between the valence band and the conduction band is **small (moderate)**. On increasing temperature, more electrons gain enough energy to jump from the valence band to the conduction band, so conductance **increases** with temperature.

The table below summarizes the conductivity ranges and temperature behavior from the source material. *(Note the exact units reported in the source table: conductivity is given in $\Omega^{-1}\text{m}^{-1}$ for conductors and insulators, while the semiconductor range is listed in $\text{ohm}^{-1}\text{cm}^{-1}$.)*

| Substance | Range of Conductivity | Effect of Temperature |
| :--- | :--- | :--- |
| **Conductor** | $10^{4}\text{ to }10^{7}\ \Omega^{-1}\text{m}^{-1}$ | Conductance decreases |
| **Insulator** | $10^{-20}\text{ to }10^{-10}\ \Omega^{-1}\text{m}^{-1}$ | No effect |
| **Semiconductors** | $10^{-6}\text{ to }10^{4}\ \text{ohm}^{-1}\text{cm}^{-1}$ | Conductance increases |

### Intrinsic Semiconductors and Doping

Pure substances like **silicon ($\text{Si}$)** and **germanium ($\text{Ge}$)** have a small band gap and show increasing conductivity as temperature rises. These pure semiconductors are called **intrinsic semiconductors**.

However, the conductivity of intrinsic semiconductors is too low to be of practical use. To boost their conductivity, we add a controlled amount of a suitable impurity a process called **doping**. Doping introduces **electrical defects** using either **electron-rich** or **electron-deficient** impurities relative to Group 14 ($\text{Si}$ or $\text{Ge}$), which each have **4 valence electrons** and form **4 covalent bonds** with neighboring atoms.

#### 1. Electron-Rich Impurities ($n$-type Semiconductors)
When $\text{Si}$ or $\text{Ge}$ is doped with a **Group 15 element** such as **phosphorus ($\text{P}$)** or **arsenic ($\text{As}$)**, which has **5 valence electrons**:
- The impurity atom replaces a $\text{Si}$ (or $\text{Ge}$) atom at a lattice site.
- **4** of its 5 valence electrons form covalent bonds with the 4 neighboring $\text{Si}$ atoms.
- The **5th electron** is extra and becomes **delocalised**.
- Because the increased conductivity comes from negatively charged electrons, this material is called an **$n$-type semiconductor**.

#### 2. Electron-Deficit Impurities ($p$-type Semiconductors)
When $\text{Si}$ or $\text{Ge}$ is doped with a **Group 13 element** such as **boron ($\text{B}$)**, **aluminium ($\text{Al}$)**, or **gallium ($\text{Ga}$)**, which has only **3 valence electrons**:
- The impurity atom forms 3 covalent bonds, leaving the 4th bond missing an electron an **electron hole** (or **electron vacancy**).
- An electron from a neighboring atom can jump in to fill this hole, leaving a new hole behind at its original position.
- Under an electric field, electrons move toward the positively charged plate through these holes, making it appear as if positively charged holes are moving toward the negatively charged plate. This is called a **$p$-type semiconductor**.

#### Applications and Compound Semiconductors
- **Electronic Devices:** Combining $n$-type and $p$-type semiconductors produces a **diode** (used as a **rectifier**). Sandwiching one type between two layers of the other gives **$npn$** and **$pnp$ transistors** (used to detect or amplify radio and audio signals). A **solar cell** is an efficient photo-diode that converts light energy into electrical energy.
- **Group 13–15 and 12–16 Compounds:** Combining Group 13 and Group 15 elements (such as $\text{InSb}$, $\text{AlP}$, and $\text{GaAs}$) or Group 12 and Group 16 elements (such as $\text{ZnS}$, $\text{CdS}$, $\text{CdSe}$, and $\text{HgTe}$) simulates an average valence of four like $\text{Ge}$ or $\text{Si}$. **Gallium arsenide ($\text{GaAs}$)** has a very fast response and has revolutionised semiconductor device design. In these compounds, bonds are not perfectly covalent; their ionic character depends on the electronegativities of the two elements.
- **Transition Metal Oxides:** Some transition metal oxides such as $\text{TiO}$, $\text{CrO}_2$, and $\text{ReO}_3$ behave like metals ($\text{ReO}_3$ resembles metallic copper in conductivity and appearance). Others, like $\text{VO}$, $\text{VO}_2$, $\text{VO}_3$, and $\text{TiO}_3$, show metallic or insulating properties depending on temperature.

---

## Magnetic Properties of Solids

### Origin of Magnetism and the Bohr Magneton

Every substance has magnetic properties, and their origin lies in its **electrons**. Each electron in an atom behaves like a tiny magnet because it undergoes two types of motion:
1. **Orbital motion** around the atomic nucleus (producing an **orbital magnetic moment**).
2. **Spin** around its own axis (producing a **spin magnetic moment**).

Because an electron is a charged particle, both motions act like small loops of electric current, each generating a magnetic moment. The magnitude of this magnetic moment is very small and is measured in **Bohr magnetons ($\mu_B$)**:

$$
\mu_B = 9.27 \times 10^{-24}\ \text{A m}^2
$$

In general, the orbital magnetic moment is weak and negligible, whereas the **spin magnetic moment** is stronger but spin magnetism only operates when there are **net unpaired electrons**. If all electrons are paired, their spin moments cancel out, leaving only the weak orbital effect.

### The Five Magnetic Categories

Based on how their electrons and crystal **domains** (small regions where metal ions group together so their magnetic moments align) respond to an external magnetic field, solids fall into five categories:

```mermaid
flowchart TD
    A["Magnetic Properties of Solids"] --> B["No unpaired electrons (all paired)"]
    A --> C["Unpaired electrons present"]
    B --> D["Diamagnetic: weakly repelled (H2O, NaCl, C6H6)"]
    C --> E["No permanent domain alignment"]
    C --> F["Domain ordering in solid state"]
    E --> G["Paramagnetic: weakly attracted, temporary (O2, Cu2+, Fe3+, Cr3+)"]
    F --> H["Parallel alignment -> Ferromagnetic (Fe, Co, Ni, Gd, CrO2)"]
    F --> I["Equal antiparallel pairs -> Antiferromagnetic (MnO)"]
    F --> J["Unequal parallel & antiparallel -> Ferrimagnetic (Fe3O4, MgFe2O4, ZnFe2O4)"]
```

#### 1. Paramagnetic Substances
- **Behavior:** Weakly attracted by a magnetic field and magnetised in the **same direction** as the applied field. They lose their magnetism when the external field is removed.
- **Cause:** Presence of **one or more unpaired electrons**, whose spin magnetic moments are attracted by the magnetic field.
- **Examples:** $\text{O}_2$, $\text{Cu}^{2+}$, $\text{Fe}^{3+}$, $\text{Cr}^{3+}$.

#### 2. Diamagnetic Substances
- **Behavior:** Weakly repelled by a magnetic field and weakly magnetised in the **opposite direction**.
- **Cause:** **All electrons are paired** (no unpaired electrons). Pairing cancels their spin magnetic moments, leaving only the weak orbital repulsion.
- **Examples:** $\text{H}_2\text{O}$, $\text{NaCl}$, $\text{C}_6\text{H}_6$ (benzene).

#### 3. Ferromagnetic Substances
- **Behavior:** Very strongly attracted by a magnetic field and **can be permanently magnetised**.
- **Cause:** Metal ions group into small regions called **domains**, each acting as a tiny magnet. In an unmagnetised piece, domains are randomly oriented and cancel out. In a magnetic field, all domains orient in the **same direction** as the field, producing a strong magnetic effect that **persists even after the field is removed**.
- **Examples:** $\text{Fe}$ (iron), $\text{Co}$ (cobalt), $\text{Ni}$ (nickel), $\text{Gd}$ (gadolinium), and $\text{CrO}_2$.

![Parallel spin alignment in ferromagnetic ordering](assets/ferromagnetic-ordering.webp)

#### 4. Antiferromagnetic Substances
- **Behavior:** Individual ions possess magnetic moments (unpaired electrons), yet the solid as a whole shows **zero net magnetic moment**.
- **Cause:** Domains occur in pairs with their magnetic moments **oppositely oriented** (antiparallel) in equal numbers, cancelling each other out completely.
- **Example:** $\text{MnO}$.

![Antiparallel spin alignment in antiferromagnetic ordering](assets/antiferromagnetic-ordering.webp)

#### 5. Ferrimagnetic Substances
- **Behavior:** Weakly attracted by a magnetic field compared to ferromagnetic substances, showing a **small net magnetic moment**. On heating, they **lose ferrimagnetism and become paramagnetic**.
- **Cause:** Magnetic moments of the domains are aligned in parallel and antiparallel directions in **unequal numbers**, so they do not cancel out completely.
- **Examples:** $\text{Fe}_3\text{O}_4$ (magnetite) and ferrites such as $\text{MgFe}_2\text{O}_4$ and $\text{ZnFe}_2\text{O}_4$.

| Category | Response to Magnetic Field | Electron / Domain Alignment | Permanent Magnet? | Key Examples |
| :--- | :--- | :--- | :--- | :--- |
| **Paramagnetic** | Weakly attracted (same direction) | $\ge 1$ unpaired electrons | No (loses magnetism without field) | $\text{O}_2$, $\text{Cu}^{2+}$, $\text{Fe}^{3+}$, $\text{Cr}^{3+}$ |
| **Diamagnetic** | Weakly repelled (opposite direction) | All electrons paired | No | $\text{H}_2\text{O}$, $\text{NaCl}$, $\text{C}_6\text{H}_6$ |
| **Ferromagnetic** | Very strongly attracted | All domains aligned parallel | Yes (alignment persists) | $\text{Fe}$, $\text{Co}$, $\text{Ni}$, $\text{Gd}$, $\text{CrO}_2$ |
| **Antiferromagnetic** | Zero net magnetic moment | Domains oppositely oriented in equal pairs | No | $\text{MnO}$ |
| **Ferrimagnetic** | Weakly attracted (small net moment) | Parallel and antiparallel domains in unequal numbers | Loses ferrimagnetism on heating (becomes paramagnetic) | $\text{Fe}_3\text{O}_4$, $\text{MgFe}_2\text{O}_4$, $\text{ZnFe}_2\text{O}_4$ |

---

## Worked Examples

### Example 1: Differentiating Conductors, Insulators, and Semiconductors (Easy)

**Idea / Strategy:** Compare the three classes using two criteria: their electrical conductivity ranges and how their conductance responds to an increase in temperature (explained by the band gap between valence and conduction bands).

**Step 1   Compare conductivity ranges:**
- **Conductors** have overlapping valence and conduction bands, giving high conductivity: $10^{4}\text{ to }10^{7}\ \Omega^{-1}\text{m}^{-1}$.
- **Insulators** have a large forbidden energy gap, giving extremely low conductivity: $10^{-20}\text{ to }10^{-10}\ \Omega^{-1}\text{m}^{-1}$.
- **Semiconductors** have a small (moderate) energy gap, giving intermediate conductivity: $10^{-6}\text{ to }10^{4}\ \text{ohm}^{-1}\text{cm}^{-1}$.

**Step 2   Compare temperature effects:**
- In **conductors**, conductance **decreases** with increasing temperature.
- In **insulators**, temperature has **no effect** on conduction because the energy gap is too large for electrons to cross.
- In **semiconductors**, conductance **increases** with increasing temperature because more electrons gain energy to jump from the valence band to the conduction band.

---

### Example 2: Choosing a Dopant for an $n$-Type Semiconductor (Easy)

**Idea / Strategy:** An $n$-type semiconductor requires extra, delocalised negatively charged electrons. Since Group 14 elements ($\text{Si}$, $\text{Ge}$) have 4 valence electrons, the dopant must have more than 4 valence electrons.

**Step 1   Count valence electrons needed:**
Each $\text{Si}$ or $\text{Ge}$ atom uses **4** valence electrons to form 4 covalent bonds with its neighbors.

**Step 2   Identify the impurity group:**
To leave an extra delocalised electron after forming 4 covalent bonds, the impurity atom must have **5 valence electrons**, which places it in **Group 15**.

**Answer:** The impurity should belong to **Group 15** (for example, **phosphorus ($\text{P}$)** or **arsenic ($\text{As}$)**).

---

### Example 3: Factors Governing the Magnetic Properties of a Substance (Medium)

**Idea / Strategy:** Trace magnetism back to the two motions of an electron in an atom, then determine whether electron spins are paired or unpaired.

**Step 1   Identify the two sources of electronic magnetic moment:**
An electron creates two types of magnetic fields due to two motions:
1. **Orbital magnetic moment** from the orbital motion of the electron around the nucleus.
2. **Spin magnetic moment** from the spinning of the electron around its own axis.

**Step 2   Compare their strengths and pairing effects:**
- The orbital magnetic moment is generally weak and negligible.
- The spin magnetic moment is stronger, but it operates only when there are **net unpaired electrons**.

**Step 3   Classify the resulting behavior:**
- If **all electrons are paired**, the spin moments cancel out; only the weak orbital effect operates, and the substance is repelled by an external magnetic field (**diamagnetic**).
- If there are **one or more unpaired electrons**, the spin magnetic moment attracts the external magnetic field (**paramagnetic**).

---

### Example 4: Permanent Magnets   Ferromagnetic vs. Ferrimagnetic Substances (Medium)

**Idea / Strategy:** A strong permanent magnet requires both a large net magnetic moment and domain alignment that persists after the external field is removed.

**Step 1   Compare domain alignment:**
- In **ferromagnetic** substances (such as $\text{Fe}$, $\text{Co}$, $\text{Ni}$), all domains align in **one single direction** when placed in a magnetic field, and this ordering persists after the field is removed.
- In **ferrimagnetic** substances (such as $\text{Fe}_3\text{O}_4$), domains align in parallel and antiparallel directions in **unequal numbers**, so partial cancellation leaves only a small net magnetic moment.

**Answer:** **Ferromagnetic substances** make better permanent magnets because all their domains are aligned in one single direction, producing a much stronger permanent magnet.

---

### Example 5: Antiferromagnetism vs. Ferrimagnetism and Heating Effects (JEE Level)

**Idea / Strategy:** Distinguish between equal antiparallel cancellation ($\text{MnO}$) and unequal antiparallel cancellation ($\text{Fe}_3\text{O}_4$), and track how thermal energy disrupts domain alignment.

**Question:** Both $\text{MnO}$ and $\text{Fe}_3\text{O}_4$ contain transition metal ions with unpaired electrons and show antiparallel domain orientations. Why does $\text{MnO}$ show zero net magnetic moment while $\text{Fe}_3\text{O}_4$ is attracted by a magnetic field, and what happens when $\text{Fe}_3\text{O}_4$ is heated?

**Step 1   Analyze $\text{MnO}$ (Antiferromagnetic):**
Although individual ions in $\text{MnO}$ have unpaired electrons, its magnetic domains occur in pairs with magnetic moments aligned in **opposite directions in equal numbers**. Their magnetic moments cancel each other out completely, resulting in **zero** net magnetic moment.

**Step 2   Analyze $\text{Fe}_3\text{O}_4$ (Ferrimagnetic):**
In $\text{Fe}_3\text{O}_4$ (magnetite), the magnetic moments of the domains are aligned in parallel and antiparallel directions in **unequal numbers**. Because cancellation is incomplete, a small net magnetic moment remains, so $\text{Fe}_3\text{O}_4$ is weakly attracted by a magnetic field.

**Step 3   Analyze the effect of heating $\text{Fe}_3\text{O}_4$:**
Upon heating, ferrimagnetic substances like $\text{Fe}_3\text{O}_4$ lose their ferrimagnetic domain ordering and become **paramagnetic**.

---

## Common Mistakes and JEE Traps

1. **Confusing the temperature dependence of metals vs. semiconductors:**
   - **Wrong:** "Heating increases the conductivity of all solids."
   - **Right:** Heating **increases** the conductance of **semiconductors** (more electrons jump across the small band gap), has **no effect** on **insulators**, and **decreases** the conductance of **metallic conductors**.

2. **Assuming unpaired electrons always guarantee nonzero net magnetism:**
   - **Wrong:** "If a solid has unpaired electrons, it must have a nonzero magnetic moment."
   - **Right:** $\text{MnO}$ has unpaired electrons, yet it is **antiferromagnetic** and shows **zero** net magnetic moment because its domains are oppositely oriented in equal pairs and cancel out.

3. **Thinking holes are actual positive particles moving in $p$-type semiconductors:**
   - **Wrong:** "Positive protons or nuclei move toward the negative plate in a $p$-type semiconductor."
   - **Right:** Electrons from neighboring atoms move toward the positively charged plate by jumping into electron vacancies, making it *appear* as if positively charged holes move toward the negatively charged plate.

4. **Overlooking the unit difference in the conductivity table:**
   - **Wrong:** Treating the semiconductor conductivity range ($10^{-6}\text{ to }10^{4}$) as having the same $\Omega^{-1}\text{m}^{-1}$ unit as conductors and insulators without checking.
   - **Right:** In the source table, conductors ($10^{4}\text{ to }10^{7}$) and insulators ($10^{-20}\text{ to }10^{-10}$) are listed in $\Omega^{-1}\text{m}^{-1}$, whereas semiconductors are explicitly written as $10^{-6}\text{ to }10^{4}\ \text{ohm}^{-1}\text{cm}^{-1}$.

---

## Quick Check (Try It Yourself)

**1.** In energy band theory, which type of molecular orbitals form the valence band, and which form the conduction band?

<details>
<summary>Show Answer & Explanation</summary>

The **valence band** is formed by **bonding molecular orbitals (MOs)**, while the **conduction band** is formed by **antibonding molecular orbitals (MOs)**, which lie at higher energy.

</details>

**2.** A student dopes pure germanium ($\text{Ge}$) with boron ($\text{B}$). What type of semiconductor is formed, and what are the charge carriers?

<details>
<summary>Show Answer & Explanation</summary>

A **$p$-type semiconductor** is formed. Germanium is in Group 14 (4 valence electrons) and boron is in Group 13 (3 valence electrons), creating an **electron hole (electron vacancy)** where the fourth bond is missing an electron. Conduction appears to occur via positively charged electron holes moving toward the negative plate (as electrons jump to fill the vacancies).

</details>

**3.** Classify $\text{C}_6\text{H}_6$, $\text{CrO}_2$, $\text{MnO}$, and $\text{MgFe}_2\text{O}_4$ into their respective magnetic categories.

<details>
<summary>Show Answer & Explanation</summary>

- $\text{C}_6\text{H}_6$: **Diamagnetic** (all electrons paired; weakly repelled).
- $\text{CrO}_2$: **Ferromagnetic** (strongly attracted; domains align permanently).
- $\text{MnO}$: **Antiferromagnetic** (oppositely oriented domains cancel out to zero net moment).
- $\text{MgFe}_2\text{O}_4$: **Ferrimagnetic** (unequal parallel and antiparallel domain alignment).

</details>

