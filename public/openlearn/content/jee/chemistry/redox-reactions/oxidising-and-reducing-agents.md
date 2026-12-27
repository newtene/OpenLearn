## Introduction

Every time a battery powers your phone, an iron gate rusts in the rain, or a fuel burns in an engine, electrons are quietly jumping from one substance to another. In chemistry, these electron-transfer processes are called **redox reactions**, and they always involve two partners working in tandem: one substance gives up electrons while the other accepts them.

Think of a redox reaction like a financial transaction. You cannot have a buyer without a seller: if one person gives away money, someone else must receive it. In the same way, an atom cannot lose electrons unless another atom is present to gain them. Understanding **oxidising agents** and **reducing agents** lets you predict who donates electrons, who accepts them, and whether a given chemical can act as a donor, an acceptor, or even both.

**Prerequisites:** Before diving in, you should be comfortable with:
- Calculating the **oxidation number (O.N.)** or **oxidation state (O.S.)** of an atom in a molecule or ion.
- Recognizing **oxidation** as an increase in oxidation number (loss of electrons) and **reduction** as a decrease in oxidation number (gain of electrons).

## Oxidising and Reducing Agents: Core Definitions

Before classifying reactants, it helps to connect the everyday language of "acting on another substance" with what happens to the reagent itself. A helpful mental anchor is that an agent's name describes **what it does to the other reactant**, not what happens to itself.

![Diagram showing electron transfer between a reducing agent and an oxidising agent using the OIL RIG mnemonic](assets/redox-example.webp)
*Figure: Electron transfer between a reducing agent (which loses electrons and is oxidised) and an oxidising agent (which gains electrons and is reduced).*

### Oxidising Agent (Oxidant)

An **oxidising agent** (or **oxidant**) is a compound or reagent that **oxidises others** and **reduces itself** during a chemical reaction. Because it gets reduced, its own oxidation number **decreases**, meaning it **gains electrons** in a redox reaction.

Common powerful oxidising agents include:
- Potassium permanganate ($\text{KMnO}_4$)
- Potassium dichromate ($\text{K}_2\text{Cr}_2\text{O}_7$)
- Nitric acid ($\text{HNO}_3$)
- Concentrated sulphuric acid ($\text{conc. H}_2\text{SO}_4$)

### Reducing Agent (Reductant)

A **reducing agent** (or **reductant**) is a compound or reagent that **reduces others** and **oxidises itself** during a chemical reaction. Because it gets oxidised, its own oxidation number **increases**, meaning it **loses electrons** in a redox reaction.

Common powerful reducing agents include:
- Potassium iodide ($\text{KI}$)
- Sodium thiosulphate ($\text{Na}_2\text{S}_2\text{O}_3$)

### Dual-Action Compounds (Both Oxidant and Reductant)

Some compounds are not locked into a single role. Depending on the reaction partner, they can either gain electrons or lose electrons, allowing them to work as **both an oxidising agent and a reducing agent**.

Key examples include:
- Hydrogen peroxide ($\text{H}_2\text{O}_2$), where oxygen is in the $-1$ oxidation state
- Nitrite ion ($\text{NO}_2^-$), where nitrogen is in the $+3$ oxidation state

## Classifying a Substance Using Its Central-Atom Oxidation State

How can you tell just by looking at a formula whether a substance will act only as an oxidising agent, only as a reducing agent, or as both? The secret lies in the **range of oxidation states** available to its central atom.

For non-metals, the span between the highest and lowest possible oxidation states follows a simple periodic rule:

$$
\text{Maximum O.S.} - \text{Minimum O.S.} = 8
$$

Once you determine the current oxidation state of the central atom and compare it against its maximum and minimum possible values, three cases emerge:

1. **At Maximum Oxidation State:** The central atom cannot lose any more electrons, so its oxidation number cannot increase further. It can only decrease, meaning the substance acts **only as an oxidising agent** (for example, $\text{Mn}$ in $\text{KMnO}_4$ is at $+7$, and $\text{S}$ in $\text{H}_2\text{SO}_4$ is at $+6$).
2. **At Minimum Oxidation State:** The central atom cannot gain any more electrons, so its oxidation number cannot decrease further. It can only increase, meaning the substance acts **only as a reducing agent** (for example, $\text{I}$ in $\text{KI}$ is at $-1$, and $\text{S}$ in $\text{H}_2\text{S}$ is at $-2$).
3. **At an Intermediate Oxidation State:** The central atom sits between its minimum and maximum values. It can either increase its oxidation state (acting as a reducing agent) or decrease it (acting as an oxidising agent). Because it can go both ways, it can act **as both a reducing and an oxidising agent**, and it can also undergo **disproportionation** (where the same element is simultaneously oxidised and reduced).

The decision flowchart below summarizes this classification method:

```mermaid
flowchart TD
    A["Find the Oxidation State (O.S.) of the central atom"] --> B{"Compare O.S. with its min and max limits"}
    B -->|"O.S. = Maximum O.S."| C["Acts as an Oxidising Agent only"]
    B -->|"O.S. = Minimum O.S."| D["Acts as a Reducing Agent only"]
    B -->|"Intermediate (Minimum < O.S. < Maximum)"| E["Can act as BOTH Reducing Agent and Oxidising Agent"]
    E --> F["Can undergo Disproportionation as well"]
```

## Worked Identification Examples

Let us apply oxidation-number tracking to nine classic reactions to identify which species undergo oxidation, which undergo reduction, which represent **disproportionation**, and which are **non-redox** reactions.

### Example 1: Synthesis of Ammonia

**Idea / Strategy:** Assign oxidation states to every atom on both sides of the equation; an increase in O.N. marks oxidation (reductant), and a decrease marks reduction (oxidant).

Consider the reaction:

$$
\text{N}_2 + 3\text{H}_2 \rightarrow 2\text{NH}_3
$$

- On the left, both $\text{N}_2$ and $\text{H}_2$ are free elements, so their oxidation numbers are $0$.
- In $\text{NH}_3$, hydrogen has an oxidation state of $+1$, so nitrogen must be $-3$.
- **$\text{N}_2$** changes from $0 \rightarrow -3$ (O.N. decreases): $\text{N}_2$ undergoes **reduction** and acts as the **oxidising agent**.
- **$\text{H}_2$** changes from $0 \rightarrow +1$ (O.N. increases): $\text{H}_2$ undergoes **oxidation** and acts as the **reducing agent**.

### Example 2: Zinc with Hydrochloric Acid

**Idea / Strategy:** Check whether the metal loses electrons to hydrogen ions in the acid.

Consider the reaction:

$$
\text{Zn} + 2\text{HCl} \rightarrow \text{ZnCl}_2 + \text{H}_2
$$

- $\text{Zn}$ goes from $0$ in elemental zinc to $+2$ in $\text{ZnCl}_2$: **oxidation** ($\text{Zn}$ is the **reductant**).
- $\text{H}$ goes from $+1$ in $\text{HCl}$ to $0$ in $\text{H}_2$: **reduction** ($\text{HCl}$ is the **oxidant**).
- $\text{Cl}$ remains at $-1$ throughout and is a spectator.

### Example 3: Combustion of Magnesium

**Idea / Strategy:** Track electron transfer from the alkaline earth metal to molecular oxygen.

Consider the reaction:

$$
2\text{Mg} + \text{O}_2 \rightarrow 2\text{MgO}
$$

- $\text{Mg}$ goes from $0$ to $+2$ in $\text{MgO}$: **oxidation** ($\text{Mg}$ is the **reductant**).
- $\text{O}_2$ goes from $0$ to $-2$ in $\text{MgO}$: **reduction** ($\text{O}_2$ is the **oxidant**).

### Example 4: Zinc with Sodium Hydroxide

**Idea / Strategy:** Even in basic medium, determine the oxidation state of $\text{Zn}$ in the zincate salt $\text{Na}_2\text{ZnO}_2$ and track $\text{H}$ in $\text{H}_2$.

Consider the reaction:

$$
\text{Zn} + 2\text{NaOH} \rightarrow \text{Na}_2\text{ZnO}_2 + \text{H}_2
$$

- In $\text{Na}_2\text{ZnO}_2$, $\text{Na}$ is $+1$ and $\text{O}$ is $-2$, so $\text{Zn}$ is $+2$ because $2(+1) + x + 2(-2) = 0 \implies x = +2$.
- $\text{Zn}$ goes from $0 \rightarrow +2$: **oxidation** ($\text{Zn}$ is the **reductant**).
- $\text{H}$ in $\text{NaOH}$ goes from $+1 \rightarrow 0$ in $\text{H}_2$: **reduction** ($\text{NaOH}$ acts as the **oxidant**).

### Example 5: Magnesium with Sulphuric Acid

**Idea / Strategy:** Compare the oxidation states of $\text{Mg}$, $\text{S}$, and $\text{H}$ across all products, noting that $\text{H}_2\text{SO}_4$ produces both $\text{SO}_2$ and $\text{H}_2$.

Consider the reaction:

$$
\text{H}_2\text{SO}_4 + \text{Mg} \rightarrow \text{MgSO}_4 + \text{SO}_2 + \text{H}_2
$$

- $\text{Mg}$ goes from $0 \rightarrow +2$ in $\text{MgSO}_4$: **oxidation** ($\text{Mg}$ is the **reductant**).
- $\text{S}$ in $\text{H}_2\text{SO}_4$ is $+6$. While it stays $+6$ in $\text{MgSO}_4$, it drops to $+4$ in $\text{SO}_2$: **reduction**.
- $\text{H}$ in $\text{H}_2\text{SO}_4$ drops from $+1 \rightarrow 0$ in $\text{H}_2$: **reduction**.
- Thus, $\text{H}_2\text{SO}_4$ acts as the **oxidant** (being reduced to $\text{SO}_2$ and $\text{H}_2$).

### Example 6: Acid–Base Neutralisation (Non-Redox)

**Idea / Strategy:** Check every atom's oxidation state before deciding whether a reaction is redox.

Consider the reaction:

$$
\text{H}_2\text{SO}_4 + 2\text{NaOH} \rightarrow \text{Na}_2\text{SO}_4 + 2\text{H}_2\text{O}
$$

- $\text{H}$ is $+1$ on both sides; $\text{S}$ is $+6$ on both sides; $\text{Na}$ is $+1$ on both sides; $\text{O}$ is $-2$ on both sides.
- Since no atom changes its oxidation state, there is **neither oxidation nor reduction**. This is a **non-redox** neutralisation reaction.

### Example 7: Chlorine with Sodium Hydroxide (Disproportionation)

**Idea / Strategy:** Check if a single element in one reactant simultaneously increases and decreases its oxidation number in the products.

Consider the reaction:

$$
\text{Cl}_2 + \text{NaOH} \rightarrow \text{NaCl} + \text{NaClO}_3 + \text{H}_2\text{O}
$$

- In $\text{Cl}_2$, chlorine has an oxidation state of $0$.
- In $\text{NaCl}$, chlorine has an oxidation state of $-1$ ($0 \rightarrow -1$: **reduction**).
- In $\text{NaClO}_3$, chlorine has an oxidation state of $+5$ because $+1 + x + 3(-2) = 0 \implies x = +5$ ($0 \rightarrow +5$: **oxidation**).
- Because the same element ($\text{Cl}$) is both oxidised and reduced simultaneously, this is a **disproportionation reaction**, and $\text{Cl}_2$ acts as both the **oxidant** and the **reductant**.

### Example 8: Ferric Chloride with Stannous Chloride

**Idea / Strategy:** Track the variable oxidation states of the two metal cations ($\text{Fe}$ and $\text{Sn}$).

Consider the reaction:

$$
2\text{FeCl}_3 + \text{SnCl}_2 \rightarrow 2\text{FeCl}_2 + \text{SnCl}_4
$$

- $\text{Fe}$ goes from $+3$ in $\text{FeCl}_3$ to $+2$ in $\text{FeCl}_2$: **reduction** ($\text{FeCl}_3$ is the **oxidant**).
- $\text{Sn}$ goes from $+2$ in $\text{SnCl}_2$ to $+4$ in $\text{SnCl}_4$: **oxidation** ($\text{SnCl}_2$ is the **reductant**).

### Example 9: Double Displacement Precipitation (Non-Redox)

**Idea / Strategy:** Verify whether ion exchange changes any oxidation numbers.

Consider the reaction:

$$
\text{AgNO}_3 + \text{NaCl} \rightarrow \text{AgCl} + \text{NaNO}_3
$$

- $\text{Ag}$ stays $+1$, $\text{N}$ stays $+5$, $\text{O}$ stays $-2$, $\text{Na}$ stays $+1$, and $\text{Cl}$ stays $-1$.
- There is **no oxidation and no reduction**; this is a **non-redox** precipitation reaction.

## Summary Table of 9 Key Redox Reactions

Before reading the table, notice how each entry pairs the **oxidant** (whose O.N. drops) with the **reductant** (whose O.N. rises). Notice especially reactions 2 and 8, which demonstrate $\text{H}_2\text{O}_2$ acting first as an oxidant and then as a reductant.

| S. No. | Reaction | Oxidant (Getting Reduced) | Reductant (Getting Oxidised) |
| :--- | :--- | :--- | :--- |
| 1 | $\text{C} + \text{O}_2 \rightarrow \text{CO}_2$ | $\text{O}\; [0 \rightarrow -2]$ | $\text{C}\; [0 \rightarrow +4]$ |
| 2 | $\text{PbS} + 4\text{H}_2\text{O}_2 \rightarrow \text{PbSO}_4 + 4\text{H}_2\text{O}$ | $\text{O}\; [-1 \rightarrow -2]$ | $\text{S}\; [-2 \rightarrow +6]$ |
| 3 | $\text{Sn} + 2\text{F}_2 \rightarrow \text{SnF}_4$ | $\text{F}\; [0 \rightarrow -1]$ | $\text{Sn}\; [0 \rightarrow +4]$ |
| 4 | $\text{SO}_2 + 2\text{H}_2\text{O} + \text{Cl}_2 \rightarrow 2\text{HCl} + \text{H}_2\text{SO}_4$ | $\text{Cl}\; [0 \rightarrow -1]$ | $\text{S}\; [+4 \rightarrow +6]$ |
| 5 | $\text{I}_2 + 10\text{HNO}_3 \rightarrow 2\text{HIO}_3 + 10\text{NO}_2 + 4\text{H}_2\text{O}$ | $\text{N}\; [+5 \rightarrow +4]$ | $\text{I}\; [0 \rightarrow +5]$ |
| 6 | $\text{CuO} + \text{H}_2 \rightarrow \text{Cu} + \text{H}_2\text{O}$ | $\text{Cu}\; [+2 \rightarrow 0]$ | $\text{H}\; [0 \rightarrow +1]$ |
| 7 | $2\text{KMnO}_4 + 3\text{H}_2\text{SO}_4 + 5\text{H}_2\text{S} \rightarrow \text{K}_2\text{SO}_4 + 2\text{MnSO}_4 + 8\text{H}_2\text{O} + 5\text{S}$ | $\text{Mn}\; [+7 \rightarrow +2]$ | $\text{S}\; [-2 \rightarrow 0]$ |
| 8 | $\text{H}_2\text{O}_2 + \text{Ag}_2\text{O} \rightarrow 2\text{Ag} + \text{H}_2\text{O} + \text{O}_2$ | $\text{Ag}\; [+1 \rightarrow 0]$ | $\text{O}\text{ of }\text{H}_2\text{O}_2\; [-1 \rightarrow 0]$ |
| 9 | $\text{H}_2\text{SO}_4 + 2\text{HI} \rightarrow \text{SO}_2 + \text{I}_2 + 2\text{H}_2\text{O}$ | $\text{S}\; [+6 \rightarrow +4]$ | $\text{I}\; [-1 \rightarrow 0]$ |

## Quick Formula Summary

| Quantity | Formula / Rule | Meaning / Units |
| :--- | :--- | :--- |
| Oxidising Agent (Oxidant) | $\Delta \text{O.N.} < 0$ (gains $e^-$) | Oxidises others, reduces itself (dimensionless O.N. change) |
| Reducing Agent (Reductant) | $\Delta \text{O.N.} > 0$ (loses $e^-$) | Reduces others, oxidises itself (dimensionless O.N. change) |
| Non-Metal O.S. Span | $\text{Max O.S.} - \text{Min O.S.} = 8$ | Relates highest and lowest oxidation states of non-metals |
| Maximum O.S. Rule | $\text{O.S.} = \text{Max O.S.}$ | Substance acts as an oxidising agent only |
| Minimum O.S. Rule | $\text{O.S.} = \text{Min O.S.}$ | Substance acts as a reducing agent only |
| Intermediate O.S. Rule | $\text{Min O.S.} < \text{O.S.} < \text{Max O.S.}$ | Can act as both oxidant & reductant; can disproportionate |

## Common Mistakes and JEE Traps

1. **Confusing "gets oxidised" with "oxidising agent":**
   - **Wrong:** Thinking that because $\text{KMnO}_4$ is an oxidising agent, $\text{Mn}$ gets oxidised.
   - **Right:** An oxidising agent **oxidises others** and **reduces itself**, so its central atom's oxidation number **decreases** (e.g., $\text{Mn}$ in $\text{KMnO}_4$ drops from $+7$ to $+2$ in acidic medium).

2. **Assuming every reaction with oxygen or acids is a redox reaction:**
   - **Wrong:** Labelling $\text{H}_2\text{SO}_4 + 2\text{NaOH} \rightarrow \text{Na}_2\text{SO}_4 + 2\text{H}_2\text{O}$ or $\text{AgNO}_3 + \text{NaCl} \rightarrow \text{AgCl} + \text{NaNO}_3$ as redox reactions.
   - **Right:** Always calculate oxidation states first; if no atom changes its oxidation state, it is a **non-redox** reaction.

3. **Assuming $\text{H}_2\text{O}_2$ is always an oxidising agent:**
   - **Wrong:** Treating $\text{H}_2\text{O}_2$ solely as an oxidant because it has "peroxide" oxygen.
   - **Right:** Oxygen in $\text{H}_2\text{O}_2$ is in the intermediate $-1$ state (between $-2$ and $0$). It acts as an oxidant against $\text{PbS}$ ($\text{O}: -1 \rightarrow -2$) and as a reductant against $\text{Ag}_2\text{O}$ ($\text{O}: -1 \rightarrow 0$).

4. **Mistaking any decomposition with two products for disproportionation:**
   - **Wrong:** Calling $2\text{KClO}_3 \rightarrow 2\text{KCl} + 3\text{O}_2$ a disproportionation reaction.
   - **Right:** In $2\text{KClO}_3 \rightarrow 2\text{KCl} + 3\text{O}_2$, $\text{Cl}$ is reduced ($+5 \rightarrow -1$) while $\text{O}$ is oxidised ($-2 \rightarrow 0$). Because **different** elements are oxidised and reduced, it is not disproportionation (whereas $4\text{KClO}_3 \rightarrow 3\text{KClO}_4 + \text{KCl}$ is disproportionation of $\text{Cl}$).

## Quick Check (Try It Yourself)

1. Using the central-atom oxidation state rule, classify $\text{HNO}_3$, $\text{H}_2\text{S}$, and $\text{NO}_2^-$ as an oxidising agent only, reducing agent only, or both.

<details>
<summary>Show Answer & Explanation</summary>

- **$\text{HNO}_3$:** Nitrogen is in the $+5$ oxidation state, which is its **maximum** oxidation state (Group VA). Therefore, $\text{HNO}_3$ acts as an **oxidising agent only**.
- **$\text{H}_2\text{S}$:** Sulphur is in the $-2$ oxidation state, which is its **minimum** oxidation state ($+6 - 8 = -2$). Therefore, $\text{H}_2\text{S}$ acts as a **reducing agent only**.
- **$\text{NO}_2^-$:** Nitrogen is in the $+3$ oxidation state ($x + 2(-2) = -1 \implies x = +3$), which is **intermediate** between $-3$ and $+5$. Therefore, $\text{NO}_2^-$ can act as **both an oxidising and a reducing agent** (and can disproportionate).

</details>

2. Identify the oxidant, reductant, and oxidation number changes in the reaction: $\text{SO}_2 + 2\text{H}_2\text{O} + \text{Cl}_2 \rightarrow 2\text{HCl} + \text{H}_2\text{SO}_4$.

<details>
<summary>Show Answer & Explanation</summary>

- **Oxidant (getting reduced):** $\text{Cl}_2$, because chlorine changes from $0$ in $\text{Cl}_2$ to $-1$ in $\text{HCl}$ ($\text{Cl}: 0 \rightarrow -1$).
- **Reductant (getting oxidised):** $\text{SO}_2$, because sulphur changes from $+4$ in $\text{SO}_2$ to $+6$ in $\text{H}_2\text{SO}_4$ ($\text{S}: +4 \rightarrow +6$).

</details>

3. Which of the following is NOT a redox reaction: (a) $\text{Zn} + \text{NaOH} \rightarrow \text{Na}_2\text{ZnO}_2 + \text{H}_2$, (b) $\text{AgNO}_3 + \text{NaCl} \rightarrow \text{AgCl} + \text{NaNO}_3$, or (c) $\text{Cl}_2 + \text{NaOH} \rightarrow \text{NaCl} + \text{NaClO}_3 + \text{H}_2\text{O}$?

<details>
<summary>Show Answer & Explanation</summary>

**(b) $\text{AgNO}_3 + \text{NaCl} \rightarrow \text{AgCl} + \text{NaNO}_3$** is not a redox reaction because none of the elements change their oxidation numbers ($\text{Ag}: +1$, $\text{N}: +5$, $\text{O}: -2$, $\text{Na}: +1$, $\text{Cl}: -1$ on both sides). In (a), $\text{Zn}$ is oxidised ($0 \rightarrow +2$) and $\text{H}$ is reduced ($+1 \rightarrow 0$); in (c), $\text{Cl}_2$ undergoes disproportionation ($0 \rightarrow -1$ and $0 \rightarrow +5$).

</details>

