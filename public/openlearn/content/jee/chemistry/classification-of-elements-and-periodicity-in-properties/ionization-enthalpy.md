# Ionization Enthalpy and Applications

## Introduction

Imagine trying to pull a magnet off a refrigerator. If the magnet is weak or separated from the metal door by a thick stack of papers, it slides off effortlessly. If the magnet is powerful and pressed directly against bare steel, you have to pull much harder. Removing an electron from an atom works the same way: the nucleus is the steel door, the valence electron is the magnet, and the inner electron shells are the stack of papers in between.

**Why it matters:** Ionization enthalpy (also called ionization potential or ionization energy) measures how tightly an atom holds onto its outermost electron. Because chemical reactions, metallic behavior, reactivity, and compound formation all depend on whether an atom gives up or keeps its electrons, ionization enthalpy is one of the most predictive properties in chemistry.

**Prerequisites:** Before starting this lesson, you should be familiar with writing ground-state electronic configurations ($s, p, d, f$ subshells), atomic number ($Z$), and the concepts of **screening effect** ($\sigma$) and **effective nuclear charge** ($Z_{\text{eff}} = Z - \sigma$).

---

## Definition, Successive Ionization, and Units

To compare how tightly different elements hold their electrons on a level playing field, we must remove the electron from a lone atom in the gas phase free from any neighboring atoms or crystal lattice forces.

**Ionization Potential (IP) / Ionization Energy (IE) / Ionization Enthalpy ($\Delta H_{\text{IE}}$)** is the **minimum energy** required to remove the most loosely bound outermost shell electron ($e^-$) in the ground state from an **isolated gaseous atom** (an atom without any bonding to other atoms).

### Sublimation Energy and Endothermic Nature

An electron cannot be removed directly from an atom in the solid state. A solid atom must first be converted into an isolated gaseous atom. The energy required to convert a solid into the gaseous state is called **sublimation energy**.

Because energy must always be supplied to overcome the electrostatic attraction between the negatively charged electron and the positively charged nucleus, ionization is **always an endothermic process** ($\Delta H = +\text{ve}$).

### Successive Ionization Enthalpies

Once the first electron is removed, we can keep removing additional electrons one by one. For a gaseous atom $M$:

$$
M(g) + E_1 \rightarrow M^+(g) + e^- \quad (E_1 = \text{IP}_1)
$$

$$
M^+(g) + E_2 \rightarrow M^{2+}(g) + e^- \quad (E_2 = \text{IP}_2)
$$

$$
M^{2+}(g) + E_3 \rightarrow M^{3+}(g) + e^- \quad (E_3 = \text{IP}_3)
$$

With each electron removed, the number of protons stays the same while the number of electrons decreases. The remaining electrons experience a stronger effective nuclear charge ($Z_{\text{eff}}$) and are pulled closer to the nucleus. Therefore, removing each subsequent electron requires more energy:

$$
\text{IP}_3 > \text{IP}_2 > \text{IP}_1
$$

### Units of Measurement

Ionization enthalpy is commonly expressed in three units:
- **$\text{eV/atom}$** (electron volts per atom)
- **$\text{kcal/mol}$** (kilocalories per mole)
- **$\text{kJ/mol}$** (kilojoules per mole)

---

## Factors Affecting Ionization Enthalpy

Six key atomic factors govern how large or small an element's ionization enthalpy is. Understanding how they compete explains every trend and exception in the periodic table.

```mermaid
flowchart TD
    A["Factors Affecting Ionization Enthalpy"] --> B["Atomic Size (Inverse)"]
    A --> C["Effective Nuclear Charge Zeff (Direct)"]
    A --> D["Screening Effect (Inverse)"]
    A --> E["Penetration Power: ns > np > nd > nf"]
    A --> F["Half-Filled & Fully-Filled Stability"]
    A --> G["Oxidation State (Direct)"]
```

### Atomic Size, Effective Nuclear Charge, and Screening Effect

1. **Atomic Size:** Larger atoms place their outermost electrons farther from the nucleus. Nuclear attraction weakens with distance, making the electron easier to remove (generally, IE decreases down a group):

$$
\text{IE} \propto \frac{1}{\text{Atomic size}}
$$

2. **Effective Nuclear Charge ($Z_{\text{eff}}$):** Higher nuclear charge pulls valence electrons more strongly toward the nucleus, increasing the energy needed to remove them (generally, IE increases across a period):

$$
\text{IE} \propto Z_{\text{eff}}
$$

3. **Screening (Shielding) Effect:** Inner-shell electrons repel valence electrons and shield them from the full nuclear pull. Greater screening reduces attraction and lowers ionization enthalpy:

$$
\text{IE} \propto \frac{1}{\text{Screening effect}}
$$

### Penetration Power and Orbital Stability

4. **Penetration Power of Subshells (within the same shell):** Different subshells in the same principal shell ($n$) approach the nucleus to different extents. The order of attraction toward the nucleus (penetration power) is:

![Labeled ionization energy chart indicating s, p, and d orbital filling across periods](assets/ionization-energy-orbital-filling.webp)
*Figure: First ionization energies labeled with atomic orbital filling, illustrating peaks and dips at filled and half-filled subshells.*

$$
ns > np > nd > nf
$$

Because an $s$-subshell lies closer to the nucleus than $p$, $d$, or $f$ subshells of the same shell, removing an electron from an $s$-orbital requires more energy. For the same shell, the decreasing order of ionization enthalpy is $s > p > d > f$.

- **Classic $\text{Be}$ vs. $\text{B}$ example:** $\text{Be}$ ($1s^2 2s^2$) has $\text{IP}_1 > \text{B}$ ($1s^2 2s^2 2p^1$) because removing a $2s$ electron from $\text{Be}$ is harder than removing a less-penetrating $2p$ electron from $\text{B}$.
- **Reversal in $\text{IP}_2$:** After losing one electron, $\text{B}^+$ ($1s^2 2s^2$) attains the stable $2s^2$ configuration of $\text{Be}$, whereas $\text{Be}^+$ ($1s^2 2s^1$) has only one $2s$ electron. Thus, $\text{IP}_2$ of $\text{B} > \text{IP}_2$ of $\text{Be}$.

5. **Stability of Half-Filled and Fully-Filled Orbitals:** Electronic configurations with exactly **half-filled** ($p^3, d^5, f^7$) or **fully-filled** ($s^2, p^6, d^{10}, f^{14}$) subshells possess extra stability, so they resist electron loss and have higher ionization enthalpies.

- **In $\text{C}, \text{N}, \text{O}, \text{F}$:** Nitrogen ($1s^2 2s^2 2p^3$) has a half-filled $2p$ subshell, making it more stable than oxygen ($1s^2 2s^2 2p^4$). Hence the $\text{IP}_1$ order is:

$$
\text{C} < \text{O} < \text{N} < \text{F}
$$

- **In $\text{Na}, \text{Mg}, \text{Al}$:** Magnesium ($3s^2$) has a completely filled $3s$ orbital with higher penetration power than the $3p^1$ electron of aluminium. Thus the $\text{IP}_1$ order is $\text{Na} < \text{Al} < \text{Mg}$. For the second ionization enthalpy, $\text{Na}^+$ ($2, 8$) has a noble-gas configuration, $\text{Al}^+$ ($2, 8, 2$) has a filled $3s^2$ subshell, and $\text{Mg}^+$ ($2, 8, 1$) has a single $3s$ electron, giving:

$$
\text{Mg}^+ < \text{Al}^+ < \text{Na}^+ \quad (\text{order of } \text{IP}_2)
$$

### Oxidation State

6. **Oxidation State:** As positive charge increases on an atom or ion, $Z_{\text{eff}}$ increases and size shrinks, so ionization enthalpy rises proportionally:

$$
\text{IE} \propto \text{Oxidation state}
$$

For example, across iron species:

$$
\text{Fe}^{3+} > \text{Fe}^{2+} > \text{Fe}
$$

---

## Periodic Trends and Exceptions

![Graph of first ionization energy versus atomic number across the periodic table](assets/first-ionization-energy-vs-z.webp)
*Figure: Variation of first ionization energy with atomic number, showing sharp peaks at noble gases and minima at alkali metals.*

### Down a Group (and Contraction Exceptions)

Generally, moving down a group adds new electron shells, increasing atomic size and **decreasing** ionization enthalpy (for example, $\text{Li} > \text{Na} > \text{K} > \text{Rb} > \text{Cs}$ and $\text{Sc} > \text{Y} > \text{La}$). However, poor shielding by inner $d$ and $f$ electrons causes two major exceptions:

- **$\text{Al} < \text{Ga}$ (Transition Contraction):** In Group 13, gallium ($3d^{10} 4s^2 4p^1$) has higher ionization enthalpy than aluminium ($3s^2 3p^1$) due to **transition contraction** ($d$-contraction), where poor shielding by the $3d^{10}$ electrons increases $Z_{\text{eff}}$.
- **$\text{Zr} < \text{Hf}$ (Lanthanide Contraction):** Moving from the $4d$ series ($\text{Zr}$) to the $5d$ series ($\text{Hf}$), poor shielding by the $4f^{14}$ electrons causes **lanthanide contraction**, making their atomic radii nearly equal while nuclear charge jumps, so $\text{IE}(\text{Zr}) < \text{IE}(\text{Hf})$.

**$d$-Block Group Orders:** Because of lanthanide contraction and shell-size effects, $5d$ elements consistently have the highest ionization enthalpy in their groups:
- **Groups 7, 8, 9, 11, and 12:** $4d < 3d < 5d$
- **Groups 4, 5, 6, and 10:** $3d < 4d < 5d$

### Across a Period (Period 2)

Moving left to right across a period, atomic size decreases and $Z_{\text{eff}}$ increases, so electron removal becomes harder and ionization enthalpy generally increases. Accounting for the $\text{Be}/\text{B}$ (penetration power) and $\text{N}/\text{O}$ (half-filled $2p^3$) inversions, the complete Period 2 order is:

![Periodic table diagram showing ionization energy increasing up and to the right](assets/ionization-energy-periodic-trend.webp)
*Figure: General periodic trend of ionization energy increasing from left to right across a period and from bottom to top up a group.*

$$
\text{Ne} > \text{F} > \text{N} > \text{O} > \text{C} > \text{Be} > \text{B} > \text{Li}
$$

### $s$-Block and First Transition ($3d$) Series Orders

- **Overall $s$-block IE order (including $\text{H}$):**

$$
\text{H} > \text{Be} > \text{Mg} > \text{Ca} > \text{Sr} > \text{Li} > \text{Ba} > \text{Na} > \text{K} > \text{Rb} > \text{Cs}
$$

- **First Transition Series ($3d$ elements):** $\text{IE}_1$, $\text{IE}_2$, and $\text{IE}_3$ generally increase from left to right, but not regularly. Important orders to remember are:
  - **1st IE ($\text{IE}_1$):** $\text{Cr} < \text{Mn} < \text{Fe}$ and $\text{Cu} < \text{Zn}$
  - **2nd IE ($\text{IE}_2$):** $\text{Mn} < \text{Fe} < \text{Cr}$ and $\text{Cu} > \text{Zn}$
  - **3rd IE ($\text{IE}_3$):** $\text{Fe} > \text{Cr} > \text{Mn}$, and $\text{Zn}$ has the highest $\text{IE}_3$

### Group-Wise Numerical Trends

The table below compiles the first ionization enthalpy values (in $\text{kJ/mol}$) across Period 2 and the main-group families.

| Family / Group | Elements and $\text{IE}_1$ Values ($\text{kJ/mol}$) | Key Trend / Anomaly |
| :--- | :--- | :--- |
| **Period 2** | $\text{Li}$ (520), $\text{Be}$ (899), $\text{B}$ (801), $\text{C}$ (1086), $\text{N}$ (1402), $\text{O}$ (1314), $\text{F}$ (1681), $\text{Ne}$ (2080) | Inversions at $\text{Be} > \text{B}$ and $\text{N} > \text{O}$ |
| **Alkali Metals (Group 1)** | $\text{Li}$ (520), $\text{Na}$ (496), $\text{K}$ (419), $\text{Rb}$ (403), $\text{Cs}$ (376) | Smooth decrease down the group |
| **Alkaline Earth Metals (Group 2)** | $\text{Be}$ (899), $\text{Mg}$ (737), $\text{Ca}$ (590), $\text{Sr}$ (549), $\text{Ba}$ (503) | Smooth decrease down the group |
| **Boron Family (Group 13)** | $\text{B}$ (801), $\text{Al}$ (577), $\text{Ga}$ (579), $\text{In}$ (558), $\text{Tl}$ (589) | $\text{Ga} > \text{Al}$ (transition contraction); $\text{Tl} > \text{In}$ |
| **Carbon Family (Group 14)** | $\text{C}$ (1086), $\text{Si}$ (786), $\text{Ge}$ (760), $\text{Sn}$ (708), $\text{Pb}$ (715) | $\text{Pb} > \text{Sn}$ (lanthanide contraction) |
| **Nitrogen Family (Group 15)** | $\text{N}$ (1403), $\text{P}$ (1012), $\text{As}$ (947), $\text{Sb}$ (834), $\text{Bi}$ (703) | Smooth decrease down the group |
| **Chalcogens (Group 16)** | $\text{O}$ (1314), $\text{S}$ (999), $\text{Se}$ (941), $\text{Te}$ (869), $\text{Po}$ (813) | Smooth decrease down the group |
| **Halogens (Group 17)** | $\text{F}$ (1681), $\text{Cl}$ (1255), $\text{Br}$ (1142), $\text{I}$ (1008) | Smooth decrease down the group |
| **Noble Gases (Group 18)** | $\text{He}$ (2372), $\text{Ne}$ (2080), $\text{Ar}$ (1520), $\text{Kr}$ (1351), $\text{Xe}$ (1170), $\text{Rn}$ (1037) | Highest $\text{IE}_1$ in each period; decreases down the group |

---

## Applications of Ionization Enthalpy

Knowing an element's ionization enthalpy lets us predict six major chemical properties:

1. **Metallic and Non-Metallic Character:** Metals lose electrons easily (low IE, such as $\text{Na}, \text{K}, \text{Rb}$), whereas non-metals hold electrons tightly (high IE, such as $\text{F}, \text{Cl}, \text{Br}$):

$$
\text{Metallic property} \propto \frac{1}{\text{IE}}
$$

2. **Reactivity of Metals:** Generally for metals, lower ionization enthalpy means higher reactivity. Reactivity increases down a group as IE decreases:

$$
\text{Reactivity (metals)} \propto \frac{1}{\text{IE}}
$$

3. **Reducing and Oxidising Character:** Elements with low IE lose electrons readily and act as strong reducing agents in the gaseous state (Group IA metals have the lowest IE). Elements with high IE resist losing electrons and act as strong oxidising agents (Group VIIA halogens, with oxidising power $\text{F} > \text{Cl} > \text{Br} > \text{I}$):

$$
\text{Reducing character} \propto \frac{1}{\text{IE}}
$$

4. **Basic Nature of Oxides and Hydroxides:** Elements with loosely held electrons form strongly basic oxides and hydroxides:

$$
\text{Basic nature} \propto \frac{1}{\text{IE}}
$$

- Comparing across periods and charges: $\text{M}_2\text{O} > \text{MO}$, $\text{Na}_2\text{O} > \text{MgO}$, and $\text{NaOH} > \text{Mg(OH)}_2$.
- Down Group 1: $\text{Cs}_2\text{O} > \text{Rb}_2\text{O} > \text{K}_2\text{O} > \text{Na}_2\text{O} > \text{Li}_2\text{O}$.

5. **Determining the Number of Valence Electrons:** A sudden, massive jump between two successive ionization enthalpies means the atom has lost all its valence electrons and is now breaking into a deeper, more stable inner shell.
   - **Example ($\text{Li}$):** $\text{IP}_1 = 5.4\text{ eV}$ and $\text{IP}_2 = 75.4\text{ eV}$. The huge energy jump between $\text{IP}_1$ and $\text{IP}_2$ proves that lithium has only **1 valence electron**.

6. **Ionic Nature of Compounds:** Lower ionization enthalpy favors cation formation and ionic bonding:

$$
\text{Ionic nature} \propto \frac{1}{\text{IE}}
$$

Consequently, the ionic character of compounds decreases from left to right across a period.

---

## Progressive Worked Examples

### Example 1: Identifying the Correct First Ionization Process

**Idea / Strategy:** Check the definition of $\text{IP}_1$: it applies strictly to an **isolated gaseous atom** in its ground state losing one electron.

Which of the following equations corresponds to first ionization potential ($\text{IP}_1$) only?
- (A) $X(g) \rightarrow X^+(g) + e^-$
- (B) $X_2(g) \rightarrow X^+(g) + e^-$
- (C) $X(s) \rightarrow X^+(g) + e^-$
- (D) $X(aq) \rightarrow X^+(aq) + e^-$

**Step 1:** Inspect the physical state and bonding in each option.
- Option (B) starts with a diatomic molecule $X_2(g)$, so bond dissociation energy is involved.
- Option (C) starts with a solid $X(s)$, so sublimation energy is included along with ionization energy.
- Option (D) involves hydrated aqueous species, not isolated gaseous atoms.

**Step 2:** Option (A) shows a single isolated gaseous atom $X(g)$ losing one electron to form $X^+(g)$.

**Answer:** (A) $X(g) \rightarrow X^+(g) + e^-$.

---

### Example 2: Finding Valence Electrons from a Jump in Successive Ionization Energies

**Idea / Strategy:** Look for the largest relative jump between consecutive ionization enthalpies; the number of electrons removed before that jump equals the number of valence electrons.

An element has the following electronic configurations as candidates:
1. $1s^2 2s^2 2p^6 3s^2 3p^1$
2. $1s^2 2s^2 2p^6 3s^2$
3. $1s^2 2s^2 2p^6 3s^1$
4. $1s^2 2s^2 2p^6 3s^2 3p^2$

Which configuration has the largest difference between its **2nd** and **3rd** ionization energies ($\text{IE}_2$ and $\text{IE}_3$)?

**Step 1:** A huge jump between $\text{IE}_2$ and $\text{IE}_3$ means the 1st and 2nd electrons come from the outermost shell, while the 3rd electron must be pulled from a stable inner noble-gas core.

**Step 2:** Count the valence ($n=3$) electrons in each option:
- Configuration 1 has 3 valence electrons ($3s^2 3p^1$); its big jump occurs between $\text{IE}_3$ and $\text{IE}_4$.
- Configuration 2 has **2 valence electrons** ($3s^2$). Removing two electrons leaves the stable $1s^2 2s^2 2p^6$ core, so $\text{IE}_3$ requires breaking into the $2p^6$ octet.
- Configuration 3 has 1 valence electron ($3s^1$); its big jump occurs between $\text{IE}_1$ and $\text{IE}_2$.
- Configuration 4 has 4 valence electrons ($3s^2 3p^2$); its big jump occurs between $\text{IE}_4$ and $\text{IE}_5$.

**Answer:** Configuration 2 ($1s^2 2s^2 2p^6 3s^2$).

---

### Example 3: Ordering Second Ionization Enthalpies Across Period 2

**Idea / Strategy:** Write the electronic configuration of the **unipositive ion ($M^+$)** for each element, because $\text{IE}_2$ is the energy required to remove an electron from $M^+(g)$.

Arrange $\text{Li}, \text{Be}, \text{B}, \text{C}, \text{Ne}$ in decreasing order of their second ionization energy ($\text{IE}_2$).

**Step 1:** Write the configuration of each $M^+$ ion:
- $\text{Li}^+$: $1s^2$ (noble-gas core, $n=1$ shell, extremely stable and tiny)
- $\text{Be}^+$: $1s^2 2s^1$ (single $2s$ electron, easy to remove to reach $1s^2$)
- $\text{B}^+$: $1s^2 2s^2$ (completely filled $2s^2$ subshell)
- $\text{C}^+$: $1s^2 2s^2 2p^1$ (one $2p$ electron)
- $\text{Ne}^+$: $1s^2 2s^2 2p^5$ (very high $Z_{\text{eff}}$ and small size)

**Step 2:** Compare stability and $Z_{\text{eff}}$:
- $\text{Li}^+$ has the highest $\text{IE}_2$ because its electron is in the inner $1s^2$ shell.
- Next is $\text{Ne}^+$ due to its very high effective nuclear charge in Period 2.
- Among $\text{Be}^+, \text{B}^+, \text{C}^+$: $\text{B}^+$ ($2s^2$, filled $s$-subshell with high penetration) is higher than $\text{C}^+$ ($2s^2 2p^1$, less-penetrating $2p$ electron), and $\text{Be}^+$ ($2s^1$) is lowest because losing that electron gives a stable $1s^2$ core.

**Answer:** $\text{Li} > \text{Ne} > \text{B} > \text{C} > \text{Be}$.

---

## Quick Formula Summary

| Quantity | Formula / Relationship | Meaning / Units |
| :--- | :--- | :--- |
| **First Ionization ($\text{IP}_1$)** | $M(g) + E_1 \rightarrow M^+(g) + e^-$ | Minimum energy to remove 1st $e^-$ from isolated gaseous atom; $\text{eV/atom}$, $\text{kcal/mol}$, or $\text{kJ/mol}$ |
| **Successive IE Order** | $\text{IP}_3 > \text{IP}_2 > \text{IP}_1$ | Each subsequent $e^-$ faces higher $Z_{\text{eff}}$ |
| **Effective Nuclear Charge** | $Z_{\text{eff}} = Z - \sigma$ | Net nuclear pull felt by valence $e^-$ (dimensionless) |
| **Size & Screening Dependence** | $\text{IE} \propto \frac{Z_{\text{eff}}}{\text{Atomic size} \times \text{Screening effect}}$ | Larger $Z_{\text{eff}}$ increases IE; larger size or screening lowers IE |
| **Penetration Power** | $ns > np > nd > nf$ | Attraction of subshells in the same shell toward the nucleus |
| **Chemical Applications** | $\text{Metallic, Reactivity, Reducing, Basic, Ionic} \propto \frac{1}{\text{IE}}$ | Lower IE favors metallic, basic, reducing, and ionic behavior |

---

## Common Mistakes and JEE Traps

- **Wrong:** Thinking ionization enthalpy can be measured directly from a solid metal sample.
  **Right:** Ionization enthalpy applies strictly to an **isolated gaseous atom**. A solid atom must first absorb **sublimation energy** to become a gas.

- **Wrong:** Writing the Period 2 $\text{IE}_1$ order monotonically as $\text{Ne} > \text{F} > \text{O} > \text{N} > \text{C} > \text{B} > \text{Be} > \text{Li}$.
  **Right:** Two inversions occur: $\text{Be} > \text{B}$ (higher penetration of $2s$ over $2p$) and $\text{N} > \text{O}$ (extra stability of half-filled $2p^3$). The true order is $\text{Ne} > \text{F} > \text{N} > \text{O} > \text{C} > \text{Be} > \text{B} > \text{Li}$.

- **Wrong:** Assuming $\text{IE}_2$ follows the same order as $\text{IE}_1$ (for example, thinking $\text{Be} > \text{B}$ for $\text{IE}_2$ as well).
  **Right:** Always write the configuration of the **cation ($M^+$)** before comparing $\text{IE}_2$. Because $\text{B}^+$ is $1s^2 2s^2$ and $\text{Be}^+$ is $1s^2 2s^1$, $\text{IP}_2$ of $\text{B} > \text{Be}$, and $\text{IP}_2$ of $\text{Mg}^+ < \text{Al}^+ < \text{Na}^+$.

- **Wrong:** Expecting IE to decrease smoothly down Group 13 and across $4d \rightarrow 5d$ transition elements.
  **Right:** Transition contraction makes $\text{Al} < \text{Ga}$, and lanthanide contraction makes $\text{Zr} < \text{Hf}$ (with $5d$ having the highest IE in all $d$-block groups).

---

## Quick Check (Try It Yourself)

1. Arrange $\text{C}, \text{N}, \text{O}, \text{F}$ in increasing order of their first ionization enthalpy ($\text{IE}_1$).

<details>
<summary>Show Answer & Explanation</summary>

The increasing order is:

$$
\text{C} < \text{O} < \text{N} < \text{F}
$$

Generally, $\text{IE}_1$ increases from left to right across Period 2 as $Z_{\text{eff}}$ increases and atomic size decreases. However, nitrogen ($2p^3$) has a half-filled $p$-subshell, which is extra stable compared to oxygen ($2p^4$), so $\text{N}$ has a higher $\text{IE}_1$ than $\text{O}$.

</details>

2. An element $X$ has successive ionization energies (in $\text{eV}$): $\text{IP}_1 = 16$, $\text{IP}_2 = 28$, $\text{IP}_3 = 34$, $\text{IP}_4 = 260$. What is its valence electronic configuration among $ns^1$, $ns^2$, $ns^2 np^1$, and $ns^2 np^2$?

<details>
<summary>Show Answer & Explanation</summary>

The valence electronic configuration is $ns^2 np^1$.

The values $\text{IP}_1$ (16), $\text{IP}_2$ (28), and $\text{IP}_3$ (34) increase moderately, followed by a massive jump to $\text{IP}_4$ (260). This large jump between the 3rd and 4th ionization energies shows that the atom has **3 valence electrons**, matching $ns^2 np^1$.

</details>

3. Why is the first ionization enthalpy of $\text{Hf}$ higher than that of $\text{Zr}$, even though $\text{Hf}$ lies below $\text{Zr}$ in Group 4?

<details>
<summary>Show Answer & Explanation</summary>

$\text{IE}(\text{Hf}) > \text{IE}(\text{Zr})$ due to **lanthanide contraction**. Poor shielding by the $4f^{14}$ electrons in $\text{Hf}$ keeps its atomic radius nearly equal to that of $\text{Zr}$ while its nuclear charge is much larger, holding the valence electrons more tightly.

</details>

