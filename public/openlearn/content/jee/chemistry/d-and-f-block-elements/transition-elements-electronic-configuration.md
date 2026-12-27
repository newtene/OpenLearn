## Introduction

Think of the periodic table as a city with two very different neighborhoods. On the far left sits the $s$-block, home to highly reactive metals that readily give up electrons to form ionic compounds. On the right sits the $p$-block, home to non-metals and metalloids that tend to share electrons to form largely covalent compounds. Between them lies a wide, busy bridge: the **$d$-block elements**, also known as the **transition elements**.

Why does this bridge matter? Almost every metal that shapes modern life iron in steel bridges, copper in electrical wiring, chromium in stainless steel, titanium in aerospace, and platinum in catalytic converters lives in the $d$-block. Before you can understand why transition metals form colorful compounds, act as catalysts, or exhibit multiple oxidation states, you first need to know where they sit in the periodic table, what qualifies an element as a true transition element, and how their electrons are arranged in both neutral atoms and ions.

**Prerequisites:** You should be familiar with the basic layout of the periodic table ($s$-block and $p$-block), principal quantum numbers ($n$), and the standard Aufbau filling order of atomic orbitals ($s$, $p$, and $d$ subshells).

---

## Position and Definition of Transition Elements

In the periodic table, the $d$-block elements occupy the central region between the $s$-block (groups 1 and 2) and the $p$-block (groups 13 to 18). They are called **transition elements** because their position and their chemical behavior represents a gradual transition from the highly metallic nature of $s$-block elements (which typically form ionic compounds) to the non-metallic nature of $p$-block elements (which form largely covalent compounds).

![Wide periodic table highlighting the d-block transition metals between the s-block and p-block](assets/periodic-table-transition-metals.webp)
*Figure: Periodic table showing the position of the d-block transition metals between the s-block and p-block elements.*

By definition, **transition elements have an incompletely filled $d$-level** (either in their ground-state neutral atom or in a chemically significant oxidation state). Because the incoming electron enters the penultimate $(n - 1)d$ subshell, these elements are collectively grouped into the $d$-block.

### The Zinc Group Exception (Zn, Cd, and Hg)

Not every $d$-block element is considered a transition element. Consider the elements of Group 12: **zinc ($\text{Zn}$, $Z = 30$), cadmium ($\text{Cd}$, $Z = 48$), and mercury ($\text{Hg}$, $Z = 80$)**.

In their neutral ground states, all three have completely filled $d$ subshells:

$$
\text{Zn}: [\text{Ar}]\,3d^{10}4s^2, \quad \text{Cd}: [\text{Kr}]\,4d^{10}5s^2, \quad \text{Hg}: [\text{Xe}]\,4f^{14}5d^{10}6s^2
$$

What happens when they react? Their chemically significant oxidation state is $+2$, formed by losing the two outermost $ns$ electrons. Even in the $+2$ state, their $d$ subshell remains completely full:

$$
\text{Zn}^{2+}: [\text{Ar}]\,3d^{10}, \quad \text{Cd}^{2+}: [\text{Kr}]\,4d^{10}, \quad \text{Hg}^{2+}: [\text{Xe}]\,4f^{14}5d^{10}
$$

Because the zinc group has a $d^{10}$ configuration in its ground state as well as in its chemically significant oxidation state, **Zn, Cd, and Hg are $d$-block elements, but they are NOT considered transition elements**.

```mermaid
flowchart TD
    A["Element in the d-block"] --> B{"Does it have an incompletely filled d-level in ground state or significant oxidation state?"}
    B -- "Yes (e.g., Fe, Cu, Cr)" --> C["Transition Element"]
    B -- "No: d10 in both ground state and +2 state (Zn, Cd, Hg)" --> D["d-Block Element, NOT a Transition Element"]
```

---

## General Electronic Configuration and Metallic Character

![Aufbau principle diagram showing the filling order of ns and (n-1)d orbitals](assets/aufbau-madelung-rule.webp)
*Figure: Orbital filling order illustrating how (n-1)d and ns subshells lie close in energy.*

### Metallic Character

All $d$-block elements share a clear physical identity: **they are all metals** and are **good conductors of heat and electricity**. Their metallic nature arises from their outermost $ns$ electrons and the participation of $(n - 1)d$ electrons in metallic bonding.

### General Electronic Configuration

For a $d$-block element in period $n$, electrons fill the outer $ns$ orbital and the inner $(n - 1)d$ orbitals. The general outer electronic configuration of $d$-block elements is:

$$
(n - 1)d^{1\text{--}10}\,ns^{1\text{--}2}
$$

Why does the $ns$ exponent vary between $1$ and $2$ (and even drop to $0$ in palladium)? In $d$-block atoms, the $(n - 1)d$ and $ns$ subshells lie very close to each other in energy. While the expected pattern is to fill $ns^2$ first and then add electrons to $(n - 1)d$ one by one, several elements shift one (or two) $ns$ electrons into the $(n - 1)d$ subshell. This often occurs to achieve extra stability associated with half-filled ($d^5$) or completely filled ($d^{10}$) subshells, or due to subtle inter-electronic repulsion and relativistic effects in heavier periods.

---

## Electronic Configurations of the Four d-Block Series

The $d$-block consists of four horizontal rows (series), corresponding to the filling of the $3d$, $4d$, $5d$, and $6d$ subshells.

### First Transition Series ($3d$ Series: Sc 21 to Zn 30)

The $3d$ series spans Period 4, from Scandium ($Z = 21$) to Zinc ($Z = 30$). Eight of the ten elements follow the regular $3d^x 4s^2$ pattern, while **Chromium ($\text{Cr}$, $Z = 24$)** and **Copper ($\text{Cu}$, $Z = 29$)** are the two classic exceptions:

- **Chromium ($\text{Cr}$, $Z = 24$):** Instead of $3d^4 4s^2$, one $4s$ electron shifts to $3d$ to give a half-filled $3d^5 4s^1$ configuration.
- **Copper ($\text{Cu}$, $Z = 29$):** Instead of $3d^9 4s^2$, one $4s$ electron shifts to $3d$ to give a completely filled $3d^{10} 4s^1$ configuration.

| Element | Sc | Ti | V | Cr | Mn | Fe | Co | Ni | Cu | Zn |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Atomic Number ($Z$) | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |
| $4s$ electrons | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 2 | 1 | 2 |
| $3d$ electrons | 1 | 2 | 3 | 5 | 5 | 6 | 7 | 8 | 10 | 10 |
| Outer Config | $3d^1 4s^2$ | $3d^2 4s^2$ | $3d^3 4s^2$ | $3d^5 4s^1$ | $3d^5 4s^2$ | $3d^6 4s^2$ | $3d^7 4s^2$ | $3d^8 4s^2$ | $3d^{10} 4s^1$ | $3d^{10} 4s^2$ |

### Second Transition Series ($4d$ Series: Y 39 to Cd 48)

The $4d$ series spans Period 5, from Yttrium ($Z = 39$) to Cadmium ($Z = 48$). Unlike the $3d$ series, the $4d$ series has **six exceptions** where $5s$ electrons shift into $4d$: **Nb, Mo, Ru, Rh, Pd, and Ag**. Notice especially **Palladium ($\text{Pd}$, $Z = 46$)**, which is the only $d$-block element with **zero** electrons in its outer $s$ orbital ($4d^{10} 5s^0$).

| Element | Y | Zr | Nb | Mo | Tc | Ru | Rh | Pd | Ag | Cd |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Atomic Number ($Z$) | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 |
| $5s$ electrons | 2 | 2 | 1 | 1 | 2 | 1 | 1 | 0 | 1 | 2 |
| $4d$ electrons | 1 | 2 | 4 | 5 | 5 | 7 | 8 | 10 | 10 | 10 |
| Outer Config | $4d^1 5s^2$ | $4d^2 5s^2$ | $4d^4 5s^1$ | $4d^5 5s^1$ | $4d^5 5s^2$ | $4d^7 5s^1$ | $4d^8 5s^1$ | $4d^{10} 5s^0$ | $4d^{10} 5s^1$ | $4d^{10} 5s^2$ |

### Third Transition Series ($5d$ Series: La 57, Hf 72 to Hg 80)

The $5d$ series spans Period 6. It begins with **Lanthanum ($\text{La}$, $Z = 57$)**, which has configuration $5d^1 6s^2$. Immediately after Lanthanum, the 14 lanthanide elements ($Z = 58$ to $71$) fill the $4f$ subshell before the $5d$ series resumes at **Hafnium ($\text{Hf}$, $Z = 72$)** and continues to **Mercury ($\text{Hg}$, $Z = 80$)**.

In this series, there are two exceptions: **Platinum ($\text{Pt}$, $Z = 78$)** with $5d^9 6s^1$ and **Gold ($\text{Au}$, $Z = 79$)** with $5d^{10} 6s^1$.

| Element | La | Hf | Ta | W | Re | Os | Ir | Pt | Au | Hg |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Atomic Number ($Z$) | 57 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 |
| $6s$ electrons | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 1 | 2 |
| $5d$ electrons | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 9 | 10 | 10 |
| Outer Config | $5d^1 6s^2$ | $5d^2 6s^2$ | $5d^3 6s^2$ | $5d^4 6s^2$ | $5d^5 6s^2$ | $5d^6 6s^2$ | $5d^7 6s^2$ | $5d^9 6s^1$ | $5d^{10} 6s^1$ | $5d^{10} 6s^2$ |

### Fourth Transition Series ($6d$ Series: Ac 89, Rf 104 to Uub 112)

The $6d$ series spans Period 7. Just like the $5d$ series, it begins with **Actinium ($\text{Ac}$, $Z = 89$)** ($6d^1 7s^2$), followed by the 14 actinide elements ($Z = 90$ to $103$) filling the $5f$ subshell, and then resumes from **Rutherfordium ($\text{Rf}$, $Z = 104$)** to **Uub ($Z = 112$)**.

In this series, the exception is **Roentgenium ($\text{Rg}$, $Z = 111$)**, which has configuration $6d^{10} 7s^1$.

| Element | Ac | Rf | Db | Sg | Bh | Hs | Mt | Ds | Rg | Uub |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Atomic Number ($Z$) | 89 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 |
| $7s$ electrons | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 |
| $6d$ electrons | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 10 |
| Outer Config | $6d^1 7s^2$ | $6d^2 7s^2$ | $6d^3 7s^2$ | $6d^4 7s^2$ | $6d^5 7s^2$ | $6d^6 7s^2$ | $6d^7 7s^2$ | $6d^8 7s^2$ | $6d^{10} 7s^1$ | $6d^{10} 7s^2$ |

---

## Electronic Configurations of 3d-Series Ions ($M$, $M^+$, $M^{2+}$, and $M^{3+}$)

When a $3d$-block metal atom $M$ loses electrons to form a positive ion ($M^+$, $M^{2+}$, or $M^{3+}$), **electrons are always removed from the outermost $4s$ orbital first**, and only after the $4s$ orbital is empty are electrons removed from the $3d$ orbital.

Why? Even though $4s$ is filled before $3d$ in neutral atoms, once electrons occupy the $3d$ orbitals, the $4s$ orbital remains spatially outermost (farther from the nucleus) and higher in energy when ionized.

The table below gives the complete outer electronic configurations for $M$, $M^+$, $M^{2+}$, and $M^{3+}$ across the $3d$ series:

| Element | $Z$ | $M$ | $M^+$ | $M^{2+}$ | $M^{3+}$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Sc | 21 | $3d^1 4s^2$ | $3d^1 4s^1$ | $3d^1$ | $[\text{Ar}]$ |
| Ti | 22 | $3d^2 4s^2$ | $3d^2 4s^1$ | $3d^2$ | $3d^1$ |
| V | 23 | $3d^3 4s^2$ | $3d^3 4s^1$ | $3d^3$ | $3d^2$ |
| Cr | 24 | $3d^5 4s^1$ | $3d^5$ | $3d^4$ | $3d^3$ |
| Mn | 25 | $3d^5 4s^2$ | $3d^5 4s^1$ | $3d^5$ | $3d^4$ |
| Fe | 26 | $3d^6 4s^2$ | $3d^6 4s^1$ | $3d^6$ | $3d^5$ |
| Co | 27 | $3d^7 4s^2$ | $3d^7 4s^1$ | $3d^7$ | $3d^6$ |
| Ni | 28 | $3d^8 4s^2$ | $3d^8 4s^1$ | $3d^8$ | $3d^7$ |
| Cu | 29 | $3d^{10} 4s^1$ | $3d^{10}$ | $3d^9$ | -- |
| Zn | 30 | $3d^{10} 4s^2$ | $3d^{10} 4s^1$ | $3d^{10}$ | -- |

Notice that for $\text{Cu}$ and $\text{Zn}$, the $+3$ ion is omitted (marked `--`) because $\text{Cu}$ does not form a common $+3$ ion in this series and $\text{Zn}$ only exhibits the $+2$ oxidation state.

---

## Worked Examples

### Example 1: Identifying Transition vs. Non-Transition d-Block Elements

**Problem:** Copper ($\text{Cu}$, $Z = 29$) has a $3d^{10} 4s^1$ configuration in its ground state, and Zinc ($\text{Zn}$, $Z = 30$) has a $3d^{10} 4s^2$ configuration. Both have a full $3d^{10}$ subshell in the neutral atom. Why is $\text{Cu}$ considered a transition element while $\text{Zn}$ is not?

**Idea / Strategy:** Check whether either element has an incompletely filled $d$-level in its chemically significant oxidation state, not just in its neutral ground state.

1. Write the ground-state configurations:
   - $\text{Cu}$: $[\text{Ar}]\,3d^{10} 4s^1$ ($d$-level is full).
   - $\text{Zn}$: $[\text{Ar}]\,3d^{10} 4s^2$ ($d$-level is full).
2. Check the common, chemically significant $+2$ oxidation state for both elements:
   - $\text{Cu}^{2+}$ loses the $4s^1$ electron and one $3d$ electron, giving $[\text{Ar}]\,3d^9$. Here, the $3d$ subshell is **incompletely filled**.
   - $\text{Zn}^{2+}$ loses only the two $4s$ electrons, giving $[\text{Ar}]\,3d^{10}$. Here, the $3d$ subshell remains **completely filled**.
3. Conclusion: Because $\text{Cu}$ has an incompletely filled $3d^9$ subshell in its $+2$ state, $\text{Cu}$ is a transition element. Because $\text{Zn}$ has a $d^{10}$ configuration in both its ground state and its $+2$ oxidation state, $\text{Zn}$ is a $d$-block element but **not** a transition element.

### Example 2: Ground-State Configuration of Palladium (Pd, Z = 46)

**Problem:** Predict the outer electronic configuration of Palladium ($\text{Pd}$, $Z = 46$) and state how many electrons occupy its $5s$ and $4d$ subshells.

**Idea / Strategy:** Locate $\text{Pd}$ in the $4d$ series (Period 5) and recall the unique $5s^0$ exception in the second transition series.

1. $\text{Pd}$ ($Z = 46$) is the eighth element of the $4d$ series (starting from $\text{Y}$, $Z = 39$).
2. A naive expectation following the regular pattern would give $4d^8 5s^2$ (a total of $10$ valence-region electrons outside $[\text{Kr}]$).
3. However, in the $4d$ series, $\text{Pd}$ transfers **both** $5s$ electrons into the $4d$ subshell to achieve a completely filled $4d^{10}$ subshell.
4. Therefore, the outer electronic configuration of $\text{Pd}$ is $[\text{Kr}]\,4d^{10} 5s^0$, with **$0$ electrons in $5s$** and **$10$ electrons in $4d$**.

### Example 3: Writing Ion Configurations ($\text{Cr}^+$, $\text{Mn}^{2+}$, and $\text{Fe}^{3+}$)

**Problem:** Write the outer electronic configurations of $\text{Cr}^+$, $\text{Mn}^{2+}$, and $\text{Fe}^{3+}$ and identify how many $3d$ electrons each ion has.

**Idea / Strategy:** Always start from the true ground-state neutral atom configuration (accounting for exceptions like $\text{Cr}$), and remove electrons from $4s$ first before touching $3d$.

1. For $\text{Cr}^+$ ($Z = 24$):
   - Neutral $\text{Cr}$ is an exception: $[\text{Ar}]\,3d^5 4s^1$.
   - Remove $1$ electron from $4s$: $\text{Cr}^+ = [\text{Ar}]\,3d^5$ ($5$ electrons in $3d$).
2. For $\text{Mn}^{2+}$ ($Z = 25$):
   - Neutral $\text{Mn}$: $[\text{Ar}]\,3d^5 4s^2$.
   - Remove $2$ electrons from $4s$: $\text{Mn}^{2+} = [\text{Ar}]\,3d^5$ ($5$ electrons in $3d$).
3. For $\text{Fe}^{3+}$ ($Z = 26$):
   - Neutral $\text{Fe}$: $[\text{Ar}]\,3d^6 4s^2$.
   - Remove $2$ electrons from $4s$ first, then $1$ electron from $3d$: $\text{Fe}^{3+} = [\text{Ar}]\,3d^5$ ($5$ electrons in $3d$).

### Example 4: Comparing Exceptions Across the Four Series

**Problem:** Group 10 consists of $\text{Ni}$ ($Z = 28$), $\text{Pd}$ ($Z = 46$), $\text{Pt}$ ($Z = 78$), and $\text{Ds}$ ($Z = 110$). Compare their outer $s$-orbital occupancy.

**Idea / Strategy:** Check each element's position in the $3d$, $4d$, $5d$, and $6d$ series tables.

1. $\text{Ni}$ ($3d$ series): $3d^8 4s^2$ ($2$ electrons in $4s$).
2. $\text{Pd}$ ($4d$ series): $4d^{10} 5s^0$ ($0$ electrons in $5s$).
3. $\text{Pt}$ ($5d$ series): $5d^9 6s^1$ ($1$ electron in $6s$).
4. $\text{Ds}$ ($6d$ series): $6d^8 7s^2$ ($2$ electrons in $7s$).

Even though all four belong to the same vertical group, their $ns$ occupancies differ ($2, 0, 1, 2$), showing that $d$-block exceptions do not repeat identically down a group.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| General $d$-block configuration | $(n - 1)d^{1\text{--}10}\,ns^{1\text{--}2}$ | Outer subshell electron distribution for period $n$ ($n = 4, 5, 6, 7$) |
| $4d$ Palladium exception | $4d^{10} 5s^0$ | Unique $d$-block atom with $0$ electrons in the outer $ns$ orbital |
| $3d$ exceptions | $\text{Cr}: 3d^5 4s^1$, $\text{Cu}: 3d^{10} 4s^1$ | Half-filled and full $d$-subshell configurations in Period 4 |
| $5d$ exceptions | $\text{Pt}: 5d^9 6s^1$, $\text{Au}: 5d^{10} 6s^1$ | Period 6 exceptions in the $5d$ series |
| $6d$ exception | $\text{Rg}: 6d^{10} 7s^1$ | Period 7 exception in the $6d$ series |
| Non-transition $d$-block condition | $(n - 1)d^{10}$ in $M$ and $M^{2+}$ | Full $d$-subshell in ground and $+2$ states ($\text{Zn}, \text{Cd}, \text{Hg}$) |

---

## Common Mistakes and JEE Traps

1. **Removing $3d$ electrons before $4s$ electrons when forming ions**
   - **Wrong:** Writing $\text{Fe}^{2+}$ as $3d^4 4s^2$ or $\text{Ti}^{2+}$ as $4s^2$ by removing $3d$ electrons first.
   - **Right:** Always empty $4s$ first, giving $\text{Fe}^{2+} = 3d^6$ and $\text{Ti}^{2+} = 3d^2$.

2. **Classifying $\text{Zn}$, $\text{Cd}$, and $\text{Hg}$ as transition elements**
   - **Wrong:** Assuming all $d$-block elements are transition elements.
   - **Right:** $\text{Zn}$, $\text{Cd}$, and $\text{Hg}$ are $d$-block elements, but they are **not** transition elements because they have a completely filled $d^{10}$ configuration in both the ground state and their $+2$ oxidation state.

3. **Assuming $\text{Pd}$ ($Z = 46$) and $\text{Pt}$ ($Z = 78$) have the same configuration pattern**
   - **Wrong:** Writing $\text{Pd}$ as $4d^8 5s^2$ (or $4d^9 5s^1$) or writing $\text{Pt}$ as $5d^{10} 6s^0$.
   - **Right:** $\text{Pd}$ is $4d^{10} 5s^0$, whereas $\text{Pt}$ is $5d^9 6s^1$.

4. **Forgetting the $4f$ and $5f$ jumps in the $5d$ and $6d$ series**
   - **Wrong:** Thinking Hafnium ($Z = 72$) follows Lanthanum ($Z = 57$) directly in atomic number, or $\text{Rf}$ ($Z = 104$) follows $\text{Ac}$ ($Z = 89$) directly.
   - **Right:** The $4f$ lanthanides ($Z = 58\text{--}71$) sit between $\text{La}$ ($57$) and $\text{Hf}$ ($72$), and the $5f$ actinides ($Z = 90\text{--}103$) sit between $\text{Ac}$ ($89$) and $\text{Rf}$ ($104$).

---

## Quick Check (Try It Yourself)

1. Which of the following pairs of elements are $d$-block elements but **not** transition elements: $\text{Sc}$ and $\text{Ti}$, $\text{Cu}$ and $\text{Ag}$, or $\text{Cd}$ and $\text{Hg}$?

<details>
<summary>Show Answer & Explanation</summary>

**$\text{Cd}$ and $\text{Hg}$** are $d$-block elements but not transition elements. Both belong to the zinc group and have a completely filled $d^{10}$ configuration in their ground state ($4d^{10} 5s^2$ and $5d^{10} 6s^2$) as well as in their chemically significant $+2$ oxidation state ($4d^{10}$ and $5d^{10}$).

</details>

2. Write the outer electronic configurations of neutral $\text{Ag}$ ($Z = 47$) and neutral $\text{Au}$ ($Z = 79$).

<details>
<summary>Show Answer & Explanation</summary>

Both $\text{Ag}$ and $\text{Au}$ are exceptions in their respective series with one $ns$ electron shifted into the $(n - 1)d$ subshell:

$$\text{Ag}\,(Z = 47): [\text{Kr}]\,4d^{10} 5s^1, \qquad \text{Au}\,(Z = 79): [\text{Xe}]\,4f^{14} 5d^{10} 6s^1$$

</details>

3. How many $3d$ electrons are present in $\text{Co}^{2+}$ ($Z = 27$) and $\text{Ni}^{3+}$ ($Z = 28$)?

<details>
<summary>Show Answer & Explanation</summary>

Neutral $\text{Co}$ is $[\text{Ar}]\,3d^7 4s^2$. Removing $2$ electrons from $4s$ gives $\text{Co}^{2+} = [\text{Ar}]\,3d^7$, which has **$7$ electrons in $3d$**.

Neutral $\text{Ni}$ is $[\text{Ar}]\,3d^8 4s^2$. Removing $2$ electrons from $4s$ and $1$ electron from $3d$ gives $\text{Ni}^{3+} = [\text{Ar}]\,3d^7$, which also has **$7$ electrons in $3d$**.

</details>

