# Shielding Effect, Effective Nuclear Charge, and Periodicity

## Introduction

Have you ever tried to watch a concert from the back of a dense crowd? Even though the stage lights are bright, the people standing in front of you block part of your view. Inside an atom, an outermost (valence) electron faces a very similar situation. The positively charged nucleus pulls the valence electron inward, while the inner-shell electrons sit in between and push it outward through electrostatic repulsion.

Understanding this tug-of-war is essential because it explains almost every trend in the periodic table why atoms shrink across a period, why alkali metals lose electrons so easily, and why elements in the same vertical column behave alike.

**Prerequisites:** Before starting this lesson, you should be familiar with atomic number ($Z$), principal quantum numbers ($n = 1, 2, 3, \dots$), and basic ground-state electronic configurations ($1s, 2s, 2p, 3s, 3p, 3d, \dots$).

---

## Screening Effect and Effective Nuclear Charge

In a multi-electron atom, a valence shell electron experiences two opposing electrostatic forces:

![Diagram showing inner electrons shielding an outer valence electron from the full positive charge of the nucleus](assets/effective-nuclear-charge.webp)
*Figure: Inner-shell electrons repel the valence electron, reducing the net nuclear attraction it experiences.*

1. **Force of attraction** exerted by the positively charged nucleus.
2. **Force of repulsion** exerted by the inner-shell electrons (and other electrons in the same shell).

Because of this inter-electronic repulsion, the valence electron does not feel the full nuclear charge $Z$. Instead, the inner electrons act as a screen that reduces the inward pull. This decrease in the force of attraction on the valence electron due to inner-shell electrons is called the **screening effect** or **shielding effect**, represented by the **screening constant** (or shielding constant), $\sigma$. In other words, $\sigma$ represents the total repulsive screening effect experienced by the electron.

As a result, the net reduced nuclear charge actually experienced by the valence electron is called the **effective nuclear charge**, denoted by $Z_{\text{eff}}$.

$$
Z_{\text{eff}} = Z - \sigma
$$

Here, $Z$ is the actual nuclear charge (equal to the atomic number of the element), and $\sigma$ is the screening constant. Whenever $\sigma$ increases, $Z_{\text{eff}}$ decreases, meaning the nucleus holds the outer electron less tightly.

---

## Slater's Rules for Calculating $\sigma$

To quantify how strongly different electrons shield a valence electron, we use **Slater's rules**. Electrons closer to the nucleus block the nuclear pull much more effectively than electrons in the same outer shell.

```mermaid
flowchart TD
    A["Identify the target electron"] --> B{"How many electrons<br>in the species?"}
    B -->|"1 electron"| C["sigma = 0"]
    B -->|"2 electrons (e.g., He)"| D["sigma = 0.30 for the other 1s electron"]
    B -->|"3 or more electrons"| E{"Where is the<br>target electron?"}
    E -->|"ns or np (outermost shell)"| F["Same shell (ns/np): 0.35 each<br>(n - 1) shell (s, p, d): 0.85 each<br>(n - 2) and lower shells: 1.0 each"]
    E -->|"nd or nf subshell"| G["Same nd or nf group: 0.35 each<br>All electrons below nd/nf: 1.0 each"]
```

Let us break down each case clearly.

### Single-Electron Species

If an atom or ion has only one electron (such as $\text{H}$, $\text{He}^+$, or $\text{Li}^{2+}$), there are no other electrons to cause repulsion. Therefore, there is zero shielding:

$$
\sigma = 0 \implies Z_{\text{eff}} = Z
$$

### Two-Electron Species

For a two-electron species in the $1s^2$ configuration (such as $\text{He}$), each $1s$ electron shields the other. According to Slater's rule, the screening constant for one $1s$ electron due to the other $1s$ electron is $\sigma = 0.30$.

### Outermost $ns$ or $np$ Electrons

When the target electron is in the outermost $ns$ or $np$ subshell (principal quantum number $n$):

- **Each other electron in the outermost $ns$ or $np$ shell** contributes $0.35$ to $\sigma$. (Remember: an electron does not shield itself.)
- **Each electron in the penultimate $(n - 1)$ shell** (whether in $s$, $p$, or $d$ orbitals) contributes $0.85$ to $\sigma$.
- **Each electron in the $(n - 2)$ shell and all lower shells** (in $s$, $p$, $d$, or $f$ orbitals) contributes $1.0$ to $\sigma$.

### Electrons in $nd$ or $nf$ Subshells

When the target electron is in an $nd$ or $nf$ subshell:

- **Each other electron in the same $nd$ or $nf$ group** contributes $0.35$ to $\sigma$.
- **All electrons lying below the $nd$ or $nf$ group** contribute $1.0$ to $\sigma$.

---

## Subshell Shielding Order

Even within the same principal shell $n$, electrons in different subshells do not shield equally. Because orbitals have different shapes and distances from the nucleus, their **penetration power** (how close an orbital gets to the nucleus) follows the order $ns > np > nd > nf$.

An $s$-electron penetrates closest to the nucleus, so it sits effectively between the nucleus and outer electrons, making it the strongest shield. An $f$-electron is much more diffuse and stays farther out, making it the weakest shield. Therefore, for the same shell, the shielding effect follows the order:

$$
s > p > d > f
$$

---

## $Z_{\text{eff}}$ Trends Across Periods and Down Groups

Using Slater's rules, we can observe two remarkably consistent patterns in the periodic table:

1. **Across a Period (Left to Right):** Each step to the right adds $1$ proton to the nucleus ($Z$ increases by $1$) and $1$ electron to the same outermost $ns$ or $np$ shell ($\sigma$ increases by $0.35$). Consequently, $Z_{\text{eff}}$ increases steadily by $1 - 0.35 = 0.65$ per element.
2. **Down a Group (Top to Bottom):** Moving down a group, $Z_{\text{eff}}$ remains **constant** from Sodium ($\text{Na}$) to Francium ($\text{Fr}$).

### Effective Nuclear Charge Across Period 2

The table below shows $Z_{\text{eff}}$ values for the Period 2 elements from Beryllium ($\text{Be}$) to Fluorine ($\text{F}$):

![Diagram of a fluorine atom illustrating the nucleus, inner electrons, and valence electrons experiencing effective nuclear charge](assets/fluorine-shielding.webp)
*Figure: Shielding of valence electrons in a fluorine atom (Period 2).*

| Element | Be | B | C | N | O | F |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **$Z_{\text{eff}}$** | $1.95$ | $2.60$ | $3.25$ | $3.90$ | $4.55$ | $5.20$ |

### Effective Nuclear Charge Down Group 1

The table below shows $Z_{\text{eff}}$ values for the Group 1 alkali metals:

| Element | Li | Na | K | Rb | Cs | Fr |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **$Z_{\text{eff}}$** | $1.30$ | $2.20$ | $2.20$ | $2.20$ | $2.20$ | $2.20$ |

Notice that $\text{Li}$ has $Z_{\text{eff}} = 1.30$, while every element from $\text{Na}$ through $\text{Fr}$ has a constant $Z_{\text{eff}} = 2.20$.

---

## $Z_{\text{eff}}$ Trends in Ions and Isoelectronic Series

### Different Ions of the Same Element

When a neutral atom loses or gains electrons, its nuclear charge $Z$ (number of protons) stays fixed, while the number of electrons and therefore inter-electronic repulsion and shielding changes:

- **Positive charge increases (cation formation):** Fewer electrons remain to repel one another, so shielding decreases and $Z_{\text{eff}}$ **increases**.
- **Negative charge increases (anion formation):** More electrons are added, increasing inter-electronic repulsion and shielding, so $Z_{\text{eff}}$ **decreases**.

For example, comparing nitrogen species:

$$
\text{N}^+ > \text{N} > \text{N}^- \quad (\text{order of } Z_{\text{eff}})
$$

### Isoelectronic Species

**Isoelectronic species** are atoms or ions that have the exact same number of electrons, but different nuclear charges ($Z$). Since every species in an isoelectronic series has the same electron count and configuration, the shielding effect is nearly the same, and $Z_{\text{eff}}$ increases directly as the atomic number $Z$ increases.

- **For $2$-electron isoelectronic species** ($\text{H}^-, \text{Li}^+, \text{Be}^{2+}, \text{B}^{3+}$):

$$
\text{H}^- < \text{Li}^+ < \text{Be}^{2+} < \text{B}^{3+} \quad (\text{increasing } Z_{\text{eff}})
$$

- **For $10$-electron isoelectronic species** ($\text{N}^{3-}, \text{O}^{2-}, \text{F}^-, \text{Na}^+, \text{Mg}^{2+}$):

$$
\text{N}^{3-} < \text{O}^{2-} < \text{F}^- < \text{Na}^+ < \text{Mg}^{2+} \quad (\text{increasing } Z_{\text{eff}})
$$

---

## Periodicity and Cause of Periodicity

**Periodicity** is defined as the regular gradation in physical and chemical properties of elements from top to bottom in a group and from left to right in a period.

- **In a period:** The ultimate (outermost) shell $n$ remains the same, while the number of electrons gradually increases.
- **In a group:** The number of electrons in the ultimate shell remains the same, while the value of $n$ (the number of shells) increases.

### Cause of Periodicity

Why do elements in the same group share similar chemical and physical properties? The **cause of periodicity** is the repetition of the same outermost shell electronic configuration at regular intervals.

In the periodic table, elements with similar properties recur at intervals of $2, 8, 8, 18, 18,$ and $32$ atomic numbers. These intervals are called **magic numbers**. For instance, starting from Hydrogen ($Z = 1$) in Group 1:

$$
1 \xrightarrow{+2} 3\ (\text{Li}) \xrightarrow{+8} 11\ (\text{Na}) \xrightarrow{+8} 19\ (\text{K}) \xrightarrow{+18} 37\ (\text{Rb}) \xrightarrow{+18} 55\ (\text{Cs}) \xrightarrow{+32} 87\ (\text{Fr})
$$

Each jump lands on an element with an $ns^1$ valence configuration, explaining why Group 1 elements exhibit repeating behavior.

---

## Worked Examples

### Example 1: $Z_{\text{eff}}$ for a Two-Electron Species (Helium)

Calculate the screening constant ($\sigma$) and effective nuclear charge ($Z_{\text{eff}}$) for a $1s$ electron in a neutral Helium atom ($\text{He}$, $Z = 2$).

**Idea / Strategy:** Identify the electronic configuration of Helium, apply Slater's rule for a two-electron species, and subtract $\sigma$ from $Z$.

1. Write the electronic configuration of $\text{He}$ ($Z = 2$): $1s^2$.
2. For a two-electron species, the screening effect of one $1s$ electron on the other is $\sigma = 0.30$.
3. Calculate $Z_{\text{eff}}$:

$$
Z_{\text{eff}} = Z - \sigma = 2 - 0.30 = 1.70
$$

So, each $1s$ electron in Helium experiences an effective nuclear charge of $1.70$.

### Example 2: Calculating $Z_{\text{eff}}$ for a Valence Electron in Period 2 (Nitrogen)

Verify the Period 2 table value for Nitrogen ($\text{N}$, $Z = 7$) by calculating $\sigma$ and $Z_{\text{eff}}$ for its outermost electron.

**Idea / Strategy:** Group the electrons by shell ($n$ and $n-1$), count how many *other* electrons are in the outermost shell and how many are in the penultimate shell, and apply Slater's weights ($0.35$ and $0.85$).

1. Write the electronic configuration of $\text{N}$ ($Z = 7$): $1s^2\, 2s^2\, 2p^3$.
2. Here, the outermost shell is $n = 2$, which contains $2 + 3 = 5$ electrons. Excluding the target valence electron itself, there are $5 - 1 = 4$ other electrons in the $n = 2$ shell.
3. The $(n - 1)$ penultimate shell is $n = 1$, which contains $2$ electrons.
4. Compute $\sigma$:

$$
\sigma = (4 \times 0.35) + (2 \times 0.85) = 1.40 + 1.70 = 3.10
$$

5. Compute $Z_{\text{eff}}$:

$$
Z_{\text{eff}} = Z - \sigma = 7 - 3.10 = 3.90
$$

This matches the value $3.90$ in the Period 2 data table.

### Example 3: Why $Z_{\text{eff}}$ Equals $2.20$ for Sodium

Using Slater's rules, calculate $Z_{\text{eff}}$ for the $3s$ valence electron of Sodium ($\text{Na}$, $Z = 11$).

**Idea / Strategy:** Separate the electrons into the $n = 3$ outermost shell, the $n - 1 = 2$ penultimate shell, and the $n - 2 = 1$ inner shell, then apply weights $0.35$, $0.85$, and $1.0$.

1. Write the electronic configuration of $\text{Na}$ ($Z = 11$): $1s^2\, 2s^2\, 2p^6\, 3s^1$.
2. Count the shielding electrons for the single $3s$ electron:
   - Other electrons in $n = 3$ ($3s/3p$): $0$
   - Electrons in $n - 1 = 2$ ($2s^2\, 2p^6$): $8$
   - Electrons in $n - 2 = 1$ ($1s^2$): $2$
3. Compute $\sigma$:

$$
\sigma = (0 \times 0.35) + (8 \times 0.85) + (2 \times 1.0) = 0 + 6.80 + 2.00 = 8.80
$$

4. Compute $Z_{\text{eff}}$:

$$
Z_{\text{eff}} = 11 - 8.80 = 2.20
$$

### Example 4: Comparing $Z_{\text{eff}}$ in Ions and Isoelectronic Species

Arrange the following two sets in increasing order of $Z_{\text{eff}}$:
(a) $\text{N}^-, \text{N}, \text{N}^+$
(b) $\text{F}^-, \text{Mg}^{2+}, \text{N}^{3-}, \text{Na}^+, \text{O}^{2-}$

**Idea / Strategy:** For ions of the same element, $Z_{\text{eff}}$ increases with positive charge and decreases with negative charge. For isoelectronic species, $Z_{\text{eff}}$ increases with atomic number $Z$.

1. For set (a), all three species have $Z = 7$. Losing an electron ($\text{N}^+$) reduces repulsion and raises $Z_{\text{eff}}$, while gaining an electron ($\text{N}^-$) increases repulsion and lowers $Z_{\text{eff}}$:

$$
\text{N}^- < \text{N} < \text{N}^+
$$

2. For set (b), count the electrons in each species:
   - $\text{N}^{3-}$ ($Z = 7$): $7 + 3 = 10e^-$
   - $\text{O}^{2-}$ ($Z = 8$): $8 + 2 = 10e^-$
   - $\text{F}^-$ ($Z = 9$): $9 + 1 = 10e^-$
   - $\text{Na}^+$ ($Z = 11$): $11 - 1 = 10e^-$
   - $\text{Mg}^{2+}$ ($Z = 12$): $12 - 2 = 10e^-$
3. Since all five species are isoelectronic ($10$ electrons each), $Z_{\text{eff}}$ increases directly with atomic number $Z$:

$$
\text{N}^{3-} < \text{O}^{2-} < \text{F}^- < \text{Na}^+ < \text{Mg}^{2+}
$$

---

## Quick Formula Summary

| Quantity | Formula / Rule | Meaning / Values |
| :--- | :--- | :--- |
| Effective nuclear charge | $Z_{\text{eff}} = Z - \sigma$ | Net nuclear pull felt by a valence electron (dimensionless) |
| Slater's $\sigma$ (1-electron) | $\sigma = 0$ | No other electrons to shield the single electron |
| Slater's $\sigma$ (2-electron) | $\sigma = 0.30$ | Screening of one $1s$ electron by the other (e.g., $\text{He}$: $Z_{\text{eff}} = 1.7$) |
| Slater's $\sigma$ ($ns/np$ target) | $\sigma = 0.35 N_{n} + 0.85 N_{n-1} + 1.0 N_{\le n-2}$ | $N_{n}$ excludes the target electron itself |
| Slater's $\sigma$ ($nd/nf$ target) | $\sigma = 0.35 N_{nd/nf} + 1.0 N_{\text{below}}$ | $N_{nd/nf}$ excludes the target electron itself |
| Subshell shielding order | $s > p > d > f$ | Same-shell shielding decreases as penetration decreases |
| Magic numbers | $2, 8, 8, 18, 18, 32$ | Atomic number intervals at which valence configuration repeats |

---

## Common Mistakes and JEE Traps

1. **Forgetting to exclude the target electron when counting $ns/np$ electrons**
   - *Wrong:* For $\text{Be}$ ($1s^2\, 2s^2$), counting both $2s$ electrons: $\sigma = 2(0.35) + 2(0.85) = 2.40$.
   - *Right:* An electron does not shield itself! Only $1$ other $2s$ electron shields the target electron: $\sigma = 1(0.35) + 2(0.85) = 2.05$, giving $Z_{\text{eff}} = 4 - 2.05 = 1.95$.

2. **Using $0.35$ for a two-electron $1s^2$ species**
   - *Wrong:* Applying $0.35$ to Helium ($1s^2$) to get $\sigma = 0.35$ and $Z_{\text{eff}} = 1.65$.
   - *Right:* For a two-electron $1s^2$ species, Slater's rule specifies $\sigma = 0.30$, so $Z_{\text{eff}} = 2 - 0.30 = 1.70$.

3. **Assuming $Z_{\text{eff}}$ decreases down a group**
   - *Wrong:* Thinking $Z_{\text{eff}}$ drops from $\text{Na}$ to $\text{K}$ to $\text{Rb}$ because atomic size increases.
   - *Right:* Atomic size increases due to new shells ($n$ increases), but by Slater's rules, $Z_{\text{eff}}$ remains constant at $2.20$ from $\text{Na}$ to $\text{Fr}$.

4. **Using $0.85$ for $(n-1)$ electrons when the target electron is in $nd$ or $nf$**
   - *Wrong:* Applying the $ns/np$ weights ($0.85$ and $1.0$) to a $3d$ electron.
   - *Right:* For an $nd$ or $nf$ electron, every electron in the same $nd/nf$ group contributes $0.35$, and **all** electrons below that $nd/nf$ group contribute $1.0$.

---

## Quick Check (Try It Yourself)

1. Calculate $Z_{\text{eff}}$ for the outermost electron of Boron ($\text{B}$, $Z = 5$, configuration $1s^2\, 2s^2\, 2p^1$).

<details>
<summary>Show Answer & Explanation</summary>

The electronic configuration of Boron is $1s^2\, 2s^2\, 2p^1$. For a valence electron in $n = 2$, there are $3 - 1 = 2$ other electrons in the $n = 2$ shell and $2$ electrons in the $n = 1$ shell.

$$
\sigma = (2 \times 0.35) + (2 \times 0.85) = 0.70 + 1.70 = 2.40
$$

$$
Z_{\text{eff}} = Z - \sigma = 5 - 2.40 = 2.60
$$

</details>

2. Arrange the following $2$-electron species in **increasing** order of $Z_{\text{eff}}$: $\text{Be}^{2+}, \text{H}^-, \text{B}^{3+}, \text{Li}^+$.

<details>
<summary>Show Answer & Explanation</summary>

All four species have $2$ electrons, so they form an isoelectronic series. For isoelectronic species, $Z_{\text{eff}}$ increases as the atomic number $Z$ increases ($\text{H}: 1, \text{Li}: 3, \text{Be}: 4, \text{B}: 5$). Therefore, the increasing order is:

$$
\text{H}^- < \text{Li}^+ < \text{Be}^{2+} < \text{B}^{3+}
$$

</details>

3. What is the atomic number of the element located directly below Potassium ($Z = 19$) in Group 1, and what causes elements in the same group to have similar properties?

<details>
<summary>Show Answer & Explanation</summary>

Using the magic number interval $+18$ after Potassium ($Z = 19$), the element directly below it is Rubidium ($\text{Rb}$) with atomic number $19 + 18 = 37$. Elements in the same group have similar properties because the same outermost shell electronic configuration repeats at regular magic number intervals ($2, 8, 8, 18, 18, 32$).

</details>

