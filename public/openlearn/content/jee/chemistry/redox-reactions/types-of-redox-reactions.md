## Introduction

Every time a car battery starts an engine, iron rusts in the rain, or bleach removes a stain, electrons are on the move. Chemical reactions in which electrons transfer from one species to another causing simultaneous oxidation (increase in oxidation number) and reduction (decrease in oxidation number) are called **redox reactions**.

![Diagram illustrating electron transfer in a redox reaction between hydrogen and fluorine to form hydrogen fluoride](assets/redox-reaction.webp)
*Figure: Illustration of a redox reaction showing simultaneous oxidation (loss of electrons) and reduction (gain of electrons).*

Think of a redox reaction like a financial transaction: one person cannot simply give away money unless someone else receives it. In chemistry, one atom cannot lose electrons (get oxidized) unless another atom gains them (get reduced). While all redox reactions share this electron-transfer mechanism, chemists classify them into **five major types** based on how atoms rearrange and how oxidation states shift. Recognizing these five patterns lets you instantly predict reaction products, spot non-redox impostors, and avoid classic exam traps.

**Prerequisites:** Before diving in, you should be comfortable assigning **oxidation numbers** (rules for free elements $= 0$, oxygen usually $-2$ except $-1$ in peroxides like $\text{H}_2\text{O}_2$ and $+2$ in $\text{OF}_2$, hydrogen usually $+1$ except $-1$ in metallic hydrides, alkali metals $+1$, alkaline earth metals $+2$, and halogens usually $-1$).

```mermaid
flowchart TD
    A["Redox Reactions"] --> B["1. Combination<br/>A + B -> C"]
    A --> C["2. Decomposition<br/>C -> A + B (at least one element)"]
    A --> D["3. Displacement<br/>X + YZ -> XZ + Y"]
    A --> E["4. Disproportionation<br/>Same element oxidized & reduced"]
    A --> F["5. Comproportionation<br/>Two O.S. merge into one O.S."]
    D --> D1["Metal Displacement"]
    D --> D2["Non-Metal Displacement"]
```

---

### 1. Combination Reactions

**Intuition:** A combination reaction is the chemical equivalent of building a house from raw bricks two or more simpler substances join together to form a single, more complex compound. When at least one of the reactants is an element in its free state (oxidation number $0$), combining them forces a transfer of electrons, making the process a redox reaction.

![Diagram showing sodium losing an electron to chlorine to form Na+ and Cl- ions in NaCl](assets/oxidation-reduction-nacl.webp)
*Figure: Electron transfer during the combination of sodium and chlorine: sodium is oxidized to Na+ while chlorine is reduced to Cl-.*

A combination reaction is represented generally as:

$$
A + B \longrightarrow C
$$

Let us examine the key examples and track the oxidation number of every atom:

1. **Magnesium with nitrogen:**

$$
3\overset{0}{\text{Mg}}(s) + \overset{0}{\text{N}}_2(g) \xrightarrow{\Delta} \overset{+2}{\text{Mg}}_3\overset{-3}{\text{N}}_2(s)
$$

Magnesium is oxidized ($0 \to +2$) and nitrogen is reduced ($0 \to -3$).

2. **Carbon with oxygen:**

$$
\overset{0}{\text{C}}(s) + \overset{0}{\text{O}}_2(g) \xrightarrow{\Delta} \overset{+4}{\text{CO}}_2(g)
$$

Carbon is oxidized ($0 \to +4$) and oxygen is reduced ($0 \to -2$).

3. **Combustion of methane:**

$$
\overset{-4}{\text{C}}\overset{+1}{\text{H}}_4(g) + 2\overset{0}{\text{O}}_2(g) \xrightarrow{\Delta} \overset{+4}{\text{CO}}_2(g) + 2\overset{+1}{\text{H}}_2\overset{-2}{\text{O}}(l)
$$

Carbon is oxidized ($-4 \to +4$) and oxygen is reduced ($0 \to -2$). Notice that **there is no change in the oxidation number of hydrogen** it remains $+1$ on both sides.

4. **Lithium with nitrogen:**

$$
6\overset{0}{\text{Li}}(s) + \overset{0}{\text{N}}_2(g) \xrightarrow{\Delta} 2\overset{+1}{\text{Li}}_3\overset{-3}{\text{N}}(s)
$$

Lithium is oxidized ($0 \to +1$) and nitrogen is reduced ($0 \to -3$).

---

### 2. Decomposition Reactions

**Intuition:** If combination is building a structure from parts, decomposition is tearing it back down. A single compound breaks apart into two or more simpler substances. However, not every breakdown is a redox reaction! For a decomposition reaction to be a redox reaction, **at least one of the products must be in the elemental state** (oxidation number $0$).

Let us verify this rule across four classic redox decompositions:

1. **Thermal decomposition of potassium chlorate:**

$$
2\overset{+1}{\text{K}}\overset{+5}{\text{Cl}}\overset{-2}{\text{O}}_3(s) \xrightarrow{\Delta} 2\overset{+1}{\text{K}}\overset{-1}{\text{Cl}}(s) + 3\overset{0}{\text{O}}_2(g)
$$

Chlorine is reduced ($+5 \to -1$) and oxygen is oxidized ($-2 \to 0$). Oxygen is produced in its elemental state ($\text{O}_2$).

2. **Decomposition of calcium hydride:**

$$
\overset{+2}{\text{Ca}}\overset{-1}{\text{H}}_2(s) \xrightarrow{\Delta} \overset{0}{\text{Ca}}(s) + \overset{0}{\text{H}}_2(g)
$$

Calcium is reduced ($+2 \to 0$) and hydride hydrogen is oxidized ($-1 \to 0$). Both products are elements.

3. **Decomposition of sodium hydride:**

$$
2\overset{+1}{\text{Na}}\overset{-1}{\text{H}}(s) \xrightarrow{\Delta} 2\overset{0}{\text{Na}}(s) + \overset{0}{\text{H}}_2(g)
$$

Sodium is reduced ($+1 \to 0$) and hydrogen is oxidized ($-1 \to 0$).

4. **Decomposition of water:**

$$
2\overset{+1}{\text{H}}_2\overset{-2}{\text{O}}(l) \xrightarrow{\Delta} 2\overset{0}{\text{H}}_2(g) + \overset{0}{\text{O}}_2(g)
$$

Hydrogen is reduced ($+1 \to 0$) and oxygen is oxidized ($-2 \to 0$).

#### Non-Redox Exception: Calcium Carbonate

Consider the heating of limestone:

$$
\overset{+2}{\text{Ca}}\overset{+4}{\text{C}}\overset{-2}{\text{O}}_3(s) \xrightarrow{\Delta} \overset{+2}{\text{Ca}}\overset{-2}{\text{O}}(s) + \overset{+4}{\text{C}}\overset{-2}{\text{O}}_2(g)
$$

Check the oxidation states: $\text{Ca}$ stays $+2$, $\text{C}$ stays $+4$, and $\text{O}$ stays $-2$. Neither product is an element, and **no atom changes oxidation state**. Therefore, the decomposition of $\text{CaCO}_3$ is **not a redox reaction**.

---

### 3. Displacement Reactions

**Intuition:** Imagine a more active player stepping onto a sports field and taking the spot of another player in a team. In a displacement reaction, an atom or ion in a compound is replaced by an atom or ion of another element:

$$
X + YZ \longrightarrow XZ + Y
$$

Displacement reactions are divided into two sub-categories depending on whether a metal or a non-metal is being displaced.

#### (a) Metal Displacement Reactions

A metal in a compound is displaced by another metal in the uncombined (elemental) state.

1. **Zinc displacing copper from copper(II) sulfate:**

$$
\overset{+2}{\text{Cu}}\overset{+6}{\text{S}}\overset{-2}{\text{O}}_4(aq) + \overset{0}{\text{Zn}}(s) \xrightarrow{\Delta} \overset{0}{\text{Cu}}(s) + \overset{+2}{\text{Zn}}\overset{+6}{\text{S}}\overset{-2}{\text{O}}_4(aq)
$$

2. **Aluminium displacing chromium (thermite-type reduction):**

$$
\overset{+3}{\text{Cr}}_2\overset{-2}{\text{O}}_3(s) + 2\overset{0}{\text{Al}}(s) \xrightarrow{\Delta} 2\overset{0}{\text{Cr}}(s) + \overset{+3}{\text{Al}}_2\overset{-2}{\text{O}}_3(s)
$$

3. **Calcium displacing vanadium:**

$$
\overset{+5}{\text{V}}_2\overset{-2}{\text{O}}_5(s) + 5\overset{0}{\text{Ca}}(s) \xrightarrow{\Delta} 5\overset{+2}{\text{Ca}}\overset{-2}{\text{O}}(s) + 2\overset{0}{\text{V}}(s)
$$

4. **Magnesium displacing titanium:**

$$
\overset{+4}{\text{Ti}}\overset{-1}{\text{Cl}}_4(l) + 2\overset{0}{\text{Mg}}(s) \xrightarrow{\Delta} \overset{0}{\text{Ti}}(s) + 2\overset{+2}{\text{Mg}}\overset{-1}{\text{Cl}}_2(s)
$$

#### (b) Non-Metal Displacement Reactions

A metal or a non-metal displaces another non-metal from its compound. These reactions include **hydrogen displacement** and a rarely occurring reaction involving **oxygen displacement**.

1. **Alkali and alkaline earth metals displacing hydrogen from water:**

$$
2\overset{0}{\text{K}}(s) + 2\overset{+1}{\text{H}}_2\overset{-2}{\text{O}}(l) \xrightarrow{\Delta} 2\overset{+1}{\text{K}}\overset{-2}{\text{O}}\overset{+1}{\text{H}}(aq) + \overset{0}{\text{H}}_2(g)
$$

$$
\overset{0}{\text{Ba}}(s) + 2\overset{+1}{\text{H}}_2\overset{-2}{\text{O}}(l) \xrightarrow{\Delta} \overset{+2}{\text{Ba}}(\overset{-2}{\text{O}}\overset{+1}{\text{H}})_2(aq) + \overset{0}{\text{H}}_2(g)
$$

$$
\overset{0}{\text{Mg}}(s) + 2\overset{+1}{\text{H}}_2\overset{-2}{\text{O}}(l) \xrightarrow{\Delta} \overset{+2}{\text{Mg}}(\overset{-2}{\text{O}}\overset{+1}{\text{H}})_2(s) + \overset{0}{\text{H}}_2(g)
$$

2. **Iron displacing hydrogen from steam:**

$$
2\overset{0}{\text{Fe}}(s) + 3\overset{+1}{\text{H}}_2\overset{-2}{\text{O}}(l) \xrightarrow{\Delta} \overset{+3}{\text{Fe}}_2\overset{-2}{\text{O}}_3(s) + 3\overset{0}{\text{H}}_2(g)
$$

3. **Metals displacing hydrogen from acids ($\text{HCl}$):**

$$
\overset{0}{\text{Zn}}(s) + 2\overset{+1}{\text{H}}\overset{-1}{\text{Cl}}(aq) \xrightarrow{\Delta} \overset{+2}{\text{Zn}}\overset{-1}{\text{Cl}}_2(aq) + \overset{0}{\text{H}}_2(g)
$$

$$
\overset{0}{\text{Fe}}(s) + 2\overset{+1}{\text{H}}\overset{-1}{\text{Cl}}(aq) \xrightarrow{\Delta} \overset{+2}{\text{Fe}}\overset{-1}{\text{Cl}}_2(aq) + \overset{0}{\text{H}}_2(g)
$$

---

### 4. Disproportionation Reactions

**Intuition:** Imagine two identical twins starting with the exact same amount of money, and one hands half of their cash to the other one ends up richer and the other ends up poorer. In a **disproportionation reaction**, the **same element** present in a particular compound in a **definite intermediate oxidation state** is simultaneously oxidized (to a higher oxidation state) and reduced (to a lower oxidation state).

**Mandatory Condition:** Because the element must be able to move both *up* and *down* in oxidation number, the disproportionating element **must exist in at least three oxidation states**, and it must start in an **intermediate** oxidation state.

#### Important Disproportionation Reactions

1. **Decomposition of hydrogen peroxide:**

$$
2\text{H}_2\overset{-1}{\text{O}}_2(aq) \longrightarrow 2\text{H}_2\overset{-2}{\text{O}}(l) + \overset{0}{\text{O}}_2(g)
$$

Oxygen starts at $-1$ (intermediate between $-2$ and $0$) and simultaneously reduces to $-2$ in $\text{H}_2\text{O}$ and oxidizes to $0$ in $\text{O}_2$.

2. **Halogens ($X_2$) in dilute alkali:**

$$
\overset{0}{\text{X}}_2 + 2\text{OH}^-(\text{dil.}) \longrightarrow \overset{-1}{\text{X}}^- + \overset{+1}{\text{X}}\text{O}^- + \text{H}_2\text{O}
$$

Specifically for chlorine:

$$
\overset{0}{\text{Cl}}_2(g) + 2\text{OH}^-(aq) \longrightarrow \overset{+1}{\text{Cl}}\text{O}^-(aq) + \overset{-1}{\text{Cl}}^-(aq) + \text{H}_2\text{O}(l)
$$

3. **Halogens ($X_2$) in concentrated alkali:**

$$
3\overset{0}{\text{X}}_2 + 6\text{OH}^-(\text{conc.}) \longrightarrow 5\overset{-1}{\text{X}}^- + \overset{+5}{\text{X}}\text{O}_3^- + 3\text{H}_2\text{O}
$$

4. **Sulfur in basic medium:**

$$
\overset{0}{\text{S}}_8(s) + 12\text{OH}^-(aq) \longrightarrow 4\overset{-2}{\text{S}}^{2-}(aq) + 2\overset{+2}{\text{S}}_2\text{O}_3^{2-}(aq) + 6\text{H}_2\text{O}(l)
$$

Sulfur goes from $0$ down to $-2$ in $\text{S}^{2-}$ and up to $+2$ (average oxidation state) in $\text{S}_2\text{O}_3^{2-}$.

5. **Self-oxidation-reduction of potassium chlorate:**

$$
4\text{K}\overset{+5}{\text{Cl}}\text{O}_3 \longrightarrow 3\text{K}\overset{+7}{\text{Cl}}\text{O}_4 + \text{K}\overset{-1}{\text{Cl}}
$$

Here, chlorine in $+5$ is simultaneously oxidized to $+7$ ($\text{KClO}_4$) and reduced to $-1$ ($\text{KCl}$).

#### Crucial Contrast: Why $2\text{KClO}_3 \to 2\text{KCl} + 3\text{O}_2$ is NOT Disproportionation

Look closely at:

$$
2\text{K}\overset{+5}{\text{Cl}}\overset{-2}{\text{O}}_3 \longrightarrow 2\text{K}\overset{-1}{\text{Cl}} + 3\overset{0}{\text{O}}_2
$$

Although $\text{KClO}_3$ acts as both oxidant and reductant, **the same element is not being oxidized and reduced**. Chlorine ($\text{Cl}$) is reduced ($+5 \to -1$) while oxygen ($\text{O}$) is oxidized ($-2 \to 0$). Because two *different* elements change oxidation states, this is **not** a disproportionation reaction, even though it looks like one at first glance.

#### Exception: Why Fluorine ($\text{F}_2$) Cannot Disproportionate

Fluorine is the **most electronegative element** in the periodic table, so it can never exhibit a positive oxidation state it only shows $0$ and $-1$. Since it cannot be oxidized from $0$ to a positive state, **$\text{F}_2$ cannot undergo disproportionation**. Instead, when $\text{F}_2$ reacts with $\text{NaOH}$, fluorine is only reduced ($0 \to -1$) while oxygen is oxidized:

$$
\overset{0}{\text{F}}_2 + 2\text{Na}\overset{-2}{\text{O}}\text{H}(\text{dil.}) \longrightarrow 2\text{Na}\overset{-1}{\text{F}} + \overset{+2}{\text{O}}\text{F}_2 + \text{H}_2\text{O}
$$

$$
2\overset{0}{\text{F}}_2 + 4\text{Na}\overset{-2}{\text{O}}\text{H}(\text{conc.}) \longrightarrow 4\text{Na}\overset{-1}{\text{F}} + \overset{0}{\text{O}}_2 + 2\text{H}_2\text{O}
$$

---

### 5. Comproportionation Reactions

**Intuition:** Comproportionation is the exact **reverse of disproportionation**. Instead of one intermediate state splitting into a higher and a lower state, atoms of the **same element starting in two different oxidation states** (one higher, one lower) meet in the middle and convert into a **single oxidation state**.

In some disproportionation reactions, simply changing the medium (for example, from basic to acidic) reverses the direction and produces a comproportionation reaction:

1. **Iodide and iodate in acidic medium:**

$$
5\overset{-1}{\text{I}}^- + \overset{+5}{\text{I}}\text{O}_3^- + 6\text{H}^+ \longrightarrow 3\overset{0}{\text{I}}_2 + 3\text{H}_2\text{O}
$$

Iodine starts at $-1$ and $+5$, and both convert to $0$ in $\text{I}_2$.

2. **Decomposition of ammonium nitrite:**

$$
\overset{-3}{\text{N}}\text{H}_4\overset{+3}{\text{N}}\text{O}_2 \longrightarrow \overset{0}{\text{N}}_2 + 2\text{H}_2\text{O}
$$

Why is this comproportionation and not disproportionation? In $\text{NH}_4\text{NO}_2$, nitrogen does **not** have a single definite oxidation state it is $-3$ in $\text{NH}_4^+$ and $+3$ in $\text{NO}_2^-$. Those two different oxidation states merge into a single oxidation state ($0$) in $\text{N}_2$.

---

## Progressive Worked Examples

### Example 1: Classifying Everyday and Industrial Reactions

**Idea / Strategy:** Assign oxidation numbers to every element on both sides of the equation, then match the pattern of elements and oxidation-state changes against the five definitions.

Classify each of the following reactions and identify the oxidized and reduced species:
(a) $\text{CH}_4(g) + 2\text{O}_2(g) \xrightarrow{\Delta} \text{CO}_2(g) + 2\text{H}_2\text{O}(l)$
(b) $\text{CaCO}_3(s) \xrightarrow{\Delta} \text{CaO}(s) + \text{CO}_2(g)$
(c) $\text{TiCl}_4(l) + 2\text{Mg}(s) \xrightarrow{\Delta} \text{Ti}(s) + 2\text{MgCl}_2(s)$

**Solution:**
- **(a)** Oxidation states: $\text{C}$ goes from $-4$ in $\text{CH}_4$ to $+4$ in $\text{CO}_2$ (oxidized); $\text{O}$ goes from $0$ in $\text{O}_2$ to $-2$ in $\text{CO}_2$ and $\text{H}_2\text{O}$ (reduced); $\text{H}$ stays $+1$. Two reactants combine into oxidized/reduced products with elemental $\text{O}_2$ as a reactant $\implies$ **Combination redox reaction**.
- **(b)** Oxidation states: $\text{Ca}$ ($+2 \to +2$), $\text{C}$ ($+4 \to +4$), $\text{O}$ ($-2 \to -2$). No element changes oxidation number and no elemental product forms $\implies$ **Non-redox decomposition reaction**.
- **(c)** Oxidation states: $\text{Ti}$ goes from $+4$ in $\text{TiCl}_4$ to $0$ in $\text{Ti}$ (reduced); $\text{Mg}$ goes from $0$ to $+2$ in $\text{MgCl}_2$ (oxidized). Elemental $\text{Mg}$ displaces $\text{Ti}$ from its compound $\implies$ **Metal displacement redox reaction**.

### Example 2: Spotting Disproportionation vs. Non-Disproportionation

**Idea / Strategy:** Check whether the *same* element starts in a single definite oxidation state and splits into *both* a higher and a lower oxidation state.

Compare the two reactions of $\text{KClO}_3$:
1. $2\text{KClO}_3 \longrightarrow 2\text{KCl} + 3\text{O}_2$
2. $4\text{KClO}_3 \longrightarrow 3\text{KClO}_4 + \text{KCl}$

Which one is a disproportionation reaction, and why?

**Solution:**
- **Reaction 1:** $\text{Cl}$ changes from $+5$ to $-1$ (reduction), while $\text{O}$ changes from $-2$ to $0$ (oxidation). Two *different* elements are oxidized and reduced. Therefore, Reaction 1 is a **redox decomposition reaction, NOT disproportionation**.
- **Reaction 2:** $\text{Cl}$ starts in a single definite oxidation state ($+5$ in $\text{KClO}_3$) and is simultaneously oxidized to $+7$ (in $\text{KClO}_4$) and reduced to $-1$ (in $\text{KCl}$), while $\text{K}$ ($+1$) and $\text{O}$ ($-2$) remain unchanged. Therefore, Reaction 2 **is a disproportionation reaction**.

### Example 3: Distinguishing Comproportionation from Disproportionation

**Idea / Strategy:** Check whether a single oxidation state is splitting into two (disproportionation) or two different oxidation states are merging into one (comproportionation).

Determine whether $\text{NH}_4\text{NO}_2 \longrightarrow \text{N}_2 + 2\text{H}_2\text{O}$ is a disproportionation or comproportionation reaction, and explain why $\text{F}_2$ behaves differently from $\text{Cl}_2$ in $\text{NaOH}$.

**Solution:**
1. In $\text{NH}_4\text{NO}_2$, the two nitrogen atoms are in different ions: $\text{NH}_4^+$ has $\text{N}$ at $-3$, and $\text{NO}_2^-$ has $\text{N}$ at $+3$. Both nitrogen atoms convert into a single oxidation state ($0$) in $\text{N}_2$. Since two different oxidation states merge into one, this is a **comproportionation reaction** (not disproportionation).
2. In $\text{NaOH}$, $\text{Cl}_2$ ($0$) disproportionates to $\text{Cl}^-$ ($-1$) and $\text{ClO}^-$ ($+1$) or $\text{ClO}_3^-$ ($+5$). By contrast, $\text{F}_2$ is the most electronegative element and cannot attain a positive oxidation state, so it cannot disproportionate; it only reduces to $\text{F}^-$ ($-1$) while oxidizing oxygen in $\text{OH}^-$ to $\text{OF}_2$ ($+2$, in dilute $\text{NaOH}$) or $\text{O}_2$ ($0$, in concentrated $\text{NaOH}$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
|---|---|---|
| Combination Reaction | $A + B \to C$ | Two or more substances combine; redox when elemental reactant(s) change O.S. (dimensionless O.S. shift) |
| Decomposition Reaction | $C \to A + B$ | Single compound breaks down; redox requires at least one elemental product ($\text{O.S.} = 0$) |
| Displacement Reaction | $X + YZ \to XZ + Y$ | Element $X$ replaces $Y$ in compound $YZ$ (metal or non-metal displacement) |
| Disproportionation | $\text{E}^{n} \to \text{E}^{n+a} + \text{E}^{n-b}$ | Single element in intermediate O.S. $n$ ($a, b > 0$) is both oxidized and reduced; needs $\ge 3$ O.S. |
| Comproportionation | $\text{E}^{n+a} + \text{E}^{n-b} \to \text{E}^{n}$ | Same element in two different O.S. merges into a single intermediate O.S. $n$ |

---

## Common Mistakes and JEE Traps

1. **Trap: Calling every decomposition a redox reaction.**
   - *Wrong:* $\text{CaCO}_3 \to \text{CaO} + \text{CO}_2$ is a redox reaction because it is a decomposition.
   - *Right:* Check oxidation numbers first. No product is an element and all oxidation states ($\text{Ca}: +2$, $\text{C}: +4$, $\text{O}: -2$) stay constant, so it is non-redox.

2. **Trap: Confusing $2\text{KClO}_3 \to 2\text{KCl} + 3\text{O}_2$ with disproportionation.**
   - *Wrong:* Treating $2\text{KClO}_3 \to 2\text{KCl} + 3\text{O}_2$ as disproportionation because a single reactant acts as both oxidant and reductant.
   - *Right:* Disproportionation requires the **same element** to be both oxidized and reduced. Here $\text{Cl}$ is reduced ($+5 \to -1$) and $\text{O}$ is oxidized ($-2 \to 0$). Only $4\text{KClO}_3 \to 3\text{KClO}_4 + \text{KCl}$ is disproportionation.

3. **Trap: Expecting $\text{F}_2$ to disproportionate with $\text{NaOH}$ like $\text{Cl}_2$, $\text{Br}_2$, or $\text{I}_2$.**
   - *Wrong:* Writing $\text{F}_2 + 2\text{OH}^- \to \text{F}^- + \text{FO}^- + \text{H}_2\text{O}$.
   - *Right:* Fluorine is the most electronegative element and cannot show a positive oxidation state, so it never disproportionates. It gives $\text{F}^- + \text{OF}_2$ (dilute $\text{NaOH}$) or $\text{F}^- + \text{O}_2$ (concentrated $\text{NaOH}$).

4. **Trap: Thinking $\text{NH}_4\text{NO}_2 \to \text{N}_2 + 2\text{H}_2\text{O}$ is disproportionation.**
   - *Wrong:* Assuming $\text{N}$ starts in one average oxidation state ($0$) and disproportionates.
   - *Right:* $\text{N}$ starts in two *different* definite oxidation states ($-3$ in $\text{NH}_4^+$ and $+3$ in $\text{NO}_2^-$) and merges to $0$ in $\text{N}_2$, making it **comproportionation**.

---

## Quick Check (Try It Yourself)

1. Identify which of the following is **not** a redox reaction:
   (a) $2\text{NaH}(s) \xrightarrow{\Delta} 2\text{Na}(s) + \text{H}_2(g)$
   (b) $\text{CaCO}_3(s) \xrightarrow{\Delta} \text{CaO}(s) + \text{CO}_2(g)$
   (c) $2\text{H}_2\text{O}(l) \xrightarrow{\Delta} 2\text{H}_2(g) + \text{O}_2(g)$

<details>
<summary>Show Answer & Explanation</summary>

**(b) $\text{CaCO}_3(s) \xrightarrow{\Delta} \text{CaO}(s) + \text{CO}_2(g)$** is not a redox reaction.

The oxidation numbers remain unchanged on both sides ($\text{Ca}: +2$, $\text{C}: +4$, $\text{O}: -2$), and neither product is in the elemental state. In (a) and (c), elemental products ($\text{Na}$, $\text{H}_2$, $\text{O}_2$) are formed with changes in oxidation number.

</details>

2. What are the oxidation states of sulfur in the products when $\text{S}_8$ reacts with $\text{OH}^-$ according to $\text{S}_8(s) + 12\text{OH}^-(aq) \to 4\text{S}^{2-}(aq) + 2\text{S}_2\text{O}_3^{2-}(aq) + 6\text{H}_2\text{O}(l)$, and what type of redox reaction is this?

<details>
<summary>Show Answer & Explanation</summary>

This is a **disproportionation reaction**.

- Sulfur starts at $0$ in $\text{S}_8$.
- In $\text{S}^{2-}$, sulfur is reduced to $-2$.
- In $\text{S}_2\text{O}_3^{2-}$, the average oxidation state of sulfur is $+2$ (since $2x + 3(-2) = -2 \implies x = +2$), so sulfur is oxidized.

</details>

3. In the reaction $\text{I}^- + \text{IO}_3^- + \text{H}^+ \to \text{I}_2 + \text{H}_2\text{O}$ (acidic medium), what type of redox reaction occurs and how does the oxidation state of iodine change?

<details>
<summary>Show Answer & Explanation</summary>

This is a **comproportionation reaction** (the reverse of disproportionation).

Iodine starts in two different oxidation states $-1$ in $\text{I}^-$ and $+5$ in $\text{IO}_3^-$ and both convert into a single oxidation state of $0$ in $\text{I}_2$.

</details>

