## Introduction

Why do iron nails rust to reddish-brown $\text{Fe}_2\text{O}_3$, potassium dichromate ($\text{K}_2\text{Cr}_2\text{O}_7$) turn from orange to green in acidic titrations, and vanadium(V) oxide ($\text{V}_2\text{O}_5$) speed up sulfuric acid production? All of these behaviors stem from a defining superpower of **d-block (transition) elements**: their ability to exist in **multiple oxidation states** and shift between them with distinct **standard electrode potentials**.

Think of a main-group metal like sodium or calcium as a vending machine that only accepts one type of coin sodium always gives up 1 electron ($\text{Na}^+$), and calcium always gives up 2 ($\text{Ca}^{2+}$). A transition metal in the middle of the $3d$ series, by contrast, is like a multi-currency exchange counter: because its $(n-1)d$ and $ns$ orbitals sit very close in energy, it can lose or share different numbers of electrons depending on the chemical partner.

**Prerequisites:** Before diving in, you should be comfortable with basic electron configurations (especially the $3d^1 4s^2$ to $3d^{10} 4s^2$ filling pattern), the definition of oxidation number, and what a standard reduction potential ($E^\circ$) measures (a more positive $E^\circ$ means a stronger tendency to gain electrons and get reduced).

---

## Variable Oxidation States Across the 3d Series

Transition elements show variable oxidation states because their $(n-1)d$ orbitals are incompletely filled and lie close in energy to the outer $ns$ orbitals. Removing electrons step by step from $ns$ and $(n-1)d$ produces oxidation states that differ from each other by **unity** (steps of $+1$), such as $\text{V(II)}$, $\text{V(III)}$, $\text{V(IV)}$, and $\text{V(V)}$.

![Chart of oxidation states of transition metals showing common and less stable states across groups](assets/transition-metal-oxidation-states.webp)
*Figure: Oxidation states of transition metals, highlighting the widest range in the middle of the series and fewer states at the extremes.*

This is very different from non-transition ($p$-block) elements, where oxidation states normally differ by a **unit of two** (for example, $+2$ and $+4$, or $+3$ and $+5$, due to the inert pair effect).

Before looking at the full table of oxidation states, notice the overall bell-shaped pattern across the $3d$ series:

- **Fewest oxidation states at the extremes:** At the far left ($\text{Sc}$, $\text{Ti}$), there are too few valence electrons to lose or share. At the far right ($\text{Cu}$, $\text{Zn}$), there are too many $d$ electrons, leaving fewer empty or half-filled orbitals available to share electrons for higher valency. Thus, $\text{Sc(II)}$ is virtually unknown, $\text{Ti(IV)}$ is more stable than $\text{Ti(III)}$ or $\text{Ti(II)}$, and $\text{Zn}$ shows **only $+2$** (no $d$ electrons are involved).
- **Greatest number in the middle:** Elements in or near the middle of the series have the maximum number of unpaired $d$ electrons available for bonding. **Manganese ($\text{Mn}$)** exhibits all oxidation states from **$+2$ to $+7$**.

The table below lists all observed oxidation states of the first ($3d$) transition series, with the most common ones shown in **bold**:

| Element | Sc | Ti | V | Cr | Mn | Fe | Co | Ni | Cu | Zn |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $+1$ | | | | | | | | | $+1$ | |
| $+2$ | | $+2$ | $+2$ | $+2$ | **$+2$** | **$+2$** | **$+2$** | **$+2$** | **$+2$** | **$+2$** |
| $+3$ | **$+3$** | **$+3$** | **$+3$** | **$+3$** | $+3$ | **$+3$** | **$+3$** | $+3$ | | |
| $+4$ | | **$+4$** | $+4$ | $+4$ | **$+4$** | $+4$ | $+4$ | $+4$ | | |
| $+5$ | | | **$+5$** | $+5$ | $+5$ | | | | | |
| $+6$ | | | | **$+6$** | $+6$ | $+6$ | | | | |
| $+7$ | | | | | **$+7$** | | | | | |

### Maximum Oxidation State: Up to Mn vs. After Mn

If you look at the top of each column from $\text{Sc}$ to $\text{Mn}$, the maximum oxidation state of reasonable stability equals the **sum of the $s$ and $d$ electrons**:

$$
\text{Maximum oxidation state (Sc to Mn)} = \text{number of } ns \text{ electrons} + \text{number of } (n-1)d \text{ electrons}
$$

For example, in stable oxo-species:
- Titanium ($3d^2 4s^2$): $2 + 2 = 4 \rightarrow \text{TiO}_2$ ($\text{IV}$)
- Vanadium ($3d^3 4s^2$): $3 + 2 = 5 \rightarrow \text{VO}_2^+$ ($\text{V}$)
- Chromium ($3d^5 4s^1$): $5 + 1 = 6 \rightarrow \text{CrO}_4^{2-}$ ($\text{VI}$)
- Manganese ($3d^5 4s^2$): $5 + 2 = 7 \rightarrow \text{MnO}_4^-$ ($\text{VII}$)

Right after manganese, however, there is an **abrupt decrease** in the stability of higher oxidation states. Beyond Group 7, the $3d$ electrons are pulled more tightly toward the nucleus as nuclear charge increases, so the typical species that follow are $\text{Fe(II, III)}$, $\text{Co(II, III)}$, $\text{Ni(II)}$, $\text{Cu(I, II)}$, and $\text{Zn(II)}$.

```mermaid
flowchart LR
    A["Sc to Mn: Max OS = s + d electrons<br/>(TiO2 IV, VO2+ V, CrO4^2- VI, MnO4^- VII)"] --> B["Peak at Mn (+2 to +7)"]
    B --> C["Abrupt drop after Mn<br/>(Fe II/III, Co II/III, Ni II, Cu I/II, Zn II)"]
```

---

## Group Trends and Ligand Effects on Oxidation States

### Group 6 Stability: Cr(VI) vs. Mo(VI) and W(VI)

In the $p$-block, heavier elements usually prefer *lower* oxidation states (the inert pair effect). In the $d$-block, the trend is the exact opposite: **higher oxidation states become more stable down a group**.

In Group 6, $\text{Mo(VI)}$ and $\text{W(VI)}$ are significantly more stable than $\text{Cr(VI)}$. Because $\text{Cr(VI)}$ is less stable in its highest state, it eagerly gains electrons to drop down to $\text{Cr(III)}$. Consequently, $\text{Cr(VI)}$ in the form of **dichromate ($\text{Cr}_2\text{O}_7^{2-}$) in acidic medium is a strong oxidising agent**:

$$
\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \rightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O} \quad (E^\circ = +1.33\text{ V})
$$

By contrast, $\text{MoO}_3$ and $\text{WO}_3$ (where $\text{Mo}$ and $\text{W}$ are in the $+6$ state) are **not** strong oxidising agents because their $+6$ state is already very stable.

### Zero and Low Oxidation States with $\pi$-Acceptor Ligands

Normally, transition metals in compounds have positive oxidation states. However, **zero or very low oxidation states** occur when a metal is bonded to ligands capable of **$\pi$-acceptor character** in addition to $\sigma$-bonding (such as carbon monoxide, $\text{CO}$).

In $\text{Ni(CO)}_4$ and $\text{Fe(CO)}_5$, the oxidation state of nickel and iron is **zero**:
- The $\text{CO}$ ligand donates a lone pair to the metal ($\sigma$-bond).
- The metal back-donates electron density from its filled $d$ orbitals into the empty $\pi^*$ orbitals of $\text{CO}$ ($\pi$-acceptor bonding), stabilizing the electron-rich zero-valent metal.

---

## Ionic, Covalent, and Acidic Character of Oxides

As the oxidation number of a transition metal increases, its cation becomes smaller and more polarizing. As a result, **ionic character decreases** and **covalent and acidic character increase**.

- **Manganese(VII) oxide ($\text{Mn}_2\text{O}_7$):** A **covalent green oil** (each $\text{Mn}$ is tetrahedrally surrounded by $\text{O}$ atoms with a $\text{Mn}-\text{O}-\text{Mn}$ bridge). Because it is strongly acidic, dissolving it in water gives permanganic acid, $\text{HMnO}_4$.
- **Chromium(VI) oxide ($\text{CrO}_3$):** Has a **low melting point** (reflecting covalent character) and is acidic, giving chromic acid ($\text{H}_2\text{CrO}_4$) and dichromic acid ($\text{H}_2\text{Cr}_2\text{O}_7$). By contrast, $\text{CrO}$ ($+2$) is basic, and $\text{Cr}_2\text{O}_3$ ($+3$) is amphoteric.
- **Vanadium(V) oxide ($\text{V}_2\text{O}_5$):** Also has a **low melting point**. Vanadium oxides illustrate the complete progression across oxidation states: $\text{V}_2\text{O}_3$ ($+3$) is basic, $\text{V}_2\text{O}_4$ ($+4$) is less basic (dissolving in acids to give $\text{VO}^{2+}$ salts), and $\text{V}_2\text{O}_5$ ($+5$) is **amphoteric though mainly acidic** reacting with alkalis to give $\text{VO}_4^{3-}$ salts and with acids to give $\text{VO}_2^+$ salts.

| Oxide | Metal Oxidation State | Bonding / Physical Nature | Acid–Base Character | Species Formed in Acid / Alkali |
| :--- | :---: | :--- | :--- | :--- |
| $\text{CrO}$ | $+2$ | Ionic | Basic | $\text{Cr}^{2+}$ in acid |
| $\text{Cr}_2\text{O}_3$ | $+3$ | Intermediate | Amphoteric | $\text{Cr}^{3+}$ (acid) / chromite (alkali) |
| $\text{CrO}_3$ | $+6$ | Covalent (low m.p.) | Acidic | $\text{H}_2\text{CrO}_4$, $\text{H}_2\text{Cr}_2\text{O}_7$ |
| $\text{V}_2\text{O}_3$ | $+3$ | Ionic | Basic | $\text{V}^{3+}$ in acid |
| $\text{V}_2\text{O}_4$ | $+4$ | Intermediate | Less basic | $\text{VO}^{2+}$ salts in acid |
| $\text{V}_2\text{O}_5$ | $+5$ | Covalent (low m.p.) | Amphoteric (mainly acidic) | $\text{VO}_2^+$ (acid) / $\text{VO}_4^{3-}$ (alkali) |
| $\text{Mn}_2\text{O}_7$ | $+7$ | Covalent green oil | Strongly acidic | $\text{HMnO}_4$ in water |

---

## Standard Electrode Potentials ($E^\circ$) of the 3d Series

The standard electrode potential $E^\circ(\text{M}^{2+}/\text{M})$ measures how easily a solid metal $\text{M}(s)$ is converted to hydrated $\text{M}^{2+}(\text{aq})$ ions in water (specifically, the reverse reduction $\text{M}^{2+}(\text{aq}) + 2e^- \rightarrow \text{M}(s)$).

Intuitively, turning a solid metal into an aqueous $\text{M}^{2+}$ ion is a three-step energy budget:
1. **Sublimation / Atomisation ($\Delta_a H^\circ$):** Break the metallic crystal into gaseous atoms (energy cost, endothermic).
2. **Ionisation ($\text{IE}_1 + \text{IE}_2$):** Remove two electrons from the gaseous atom (energy cost, endothermic).
3. **Hydration ($\Delta_{\text{hyd}} H^\circ$):** Surround the $\text{M}^{2+}$ ion with water molecules (energy release, exothermic).

The overall enthalpy change for $\text{M}(s) \rightarrow \text{M}^{2+}(\text{aq}) + 2e^-$ is:

$$
\Delta H_{\text{overall}}^\circ = \Delta_a H^\circ + (\text{IE}_1 + \text{IE}_2) + \Delta_{\text{hyd}} H^\circ
$$

Because $\Delta_a H^\circ$, $(\text{IE}_1 + \text{IE}_2)$, and $\Delta_{\text{hyd}} H^\circ$ all vary **irregularly** across the $3d$ period, there is **no regular trend** in the standard electrode potential values.

Here are the standard electrode potentials ($E^\circ$ in volts) for the $3d$ series:

| Element | Sc | Ti | V | Cr | Mn | Fe | Co | Ni | Cu | Zn |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $E^\circ(\text{M}^{2+}/\text{M})$ (V) |   | $-1.63$ | $-1.18$ | $-0.90$ | $-1.18$ | $-0.44$ | $-0.28$ | $-0.25$ | $+0.34$ | $-0.76$ |
| $E^\circ(\text{M}^{3+}/\text{M}^{2+})$ (V) | $-2.08$ | $-0.37$ | $-0.26$ | $-0.41$ | $+1.57$ | $+0.77$ | $+1.97$ |   |   |   |

### Key Irregularities to Understand

1. **Why is $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0.34\text{ V}$ positive?**
   Copper is the only $3d$ metal with a positive $E^\circ(\text{M}^{2+}/\text{M})$. Its high enthalpy of atomisation ($339\text{ kJ mol}^{-1}$) and high $(\text{IE}_1 + \text{IE}_2)$ ($745 + 1958 = 2703\text{ kJ mol}^{-1}$) are not compensated by its hydration enthalpy. As a result, $\text{Cu}$ does not displace $\text{H}_2$ from dilute non-oxidising acids.
2. **Why is $\text{Cu}^{2+}(\text{aq})$ more stable than $\text{Cu}^+(\text{aq})$?**
   Even though $\text{Cu}^+$ has a stable $3d^{10}$ configuration, $\text{Cu}^+(\text{aq})$ undergoes disproportionation in water: $2\text{Cu}^+ \rightarrow \text{Cu}^{2+} + \text{Cu}$. The much more negative $\Delta_{\text{hyd}}H^\circ$ of $\text{Cu}^{2+}(\text{aq})$ than $\text{Cu}^+$ more than compensates for the high second ionisation enthalpy of $\text{Cu}$.
3. **Why are $E^\circ(\text{Mn}^{2+}/\text{Mn}) = -1.18\text{ V}$ and $E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0.76\text{ V}$ more negative than expected?**
   $\text{Mn}^{2+}$ has a stable half-filled $3d^5$ configuration and $\text{Zn}^{2+}$ has a stable completely filled $3d^{10}$ configuration, along with relatively low enthalpies of atomisation ($281\text{ kJ mol}^{-1}$ for $\text{Mn}$ and $126\text{ kJ mol}^{-1}$ for $\text{Zn}$).
4. **Why are $E^\circ(\text{Mn}^{3+}/\text{Mn}^{2+}) = +1.57\text{ V}$ and $E^\circ(\text{Co}^{3+}/\text{Co}^{2+}) = +1.97\text{ V}$ so strongly positive?**
   Both $\text{Mn}^{3+}$ ($3d^4$) and $\text{Co}^{3+}$ ($3d^6$) are strong oxidising agents in aqueous solution because reducing $\text{Mn}^{3+}$ gives the stable half-filled $3d^5$ $\text{Mn}^{2+}$ ion, while $\text{Co}^{3+}$ has a very high third ionisation enthalpy ($3243\text{ kJ mol}^{-1}$) that makes $\text{Co}^{2+}$ strongly favoured. By contrast, $E^\circ(\text{Sc}^{3+}/\text{Sc}^{2+}) = -2.08\text{ V}$ is strongly negative because $\text{Sc}^{3+}$ achieves the noble-gas $[\text{Ar}]$ core.

---

## Progressive Worked Examples

### Example 1: Predicting Maximum Oxidation States and Formulae

**Idea / Strategy:** Up to manganese (Group 7), the maximum stable oxidation state equals the sum of $ns$ and $(n-1)d$ electrons. After manganese, higher oxidation states drop abruptly in stability.

**Problem:** Using the electron configurations of Titanium ($Z = 22$), Manganese ($Z = 25$), and Zinc ($Z = 30$), predict their maximum stable oxidation states and explain why $\text{Sc(II)}$ is virtually unknown.

**Step 1:** Write the valence configurations:
- $\text{Ti}$ ($Z = 22$): $3d^2 4s^2 \rightarrow 2 + 2 = 4$ valence electrons. Maximum stable oxidation state is $+4$ (e.g., $\text{TiO}_2$), which is more stable than $\text{Ti(III)}$ or $\text{Ti(II)}$.
- $\text{Mn}$ ($Z = 25$): $3d^5 4s^2 \rightarrow 5 + 2 = 7$ valence electrons. Maximum stable oxidation state is $+7$ (e.g., $\text{MnO}_4^-$ and $\text{Mn}_2\text{O}_7$).
- $\text{Zn}$ ($Z = 30$): $3d^{10} 4s^2$. Because the $3d$ subshell is completely filled, no $d$ electrons participate in bonding; only the two $4s$ electrons are lost, so $\text{Zn}$ shows **only $+2$**.

**Step 2:** For $\text{Sc}$ ($Z = 21$, $3d^1 4s^2$), losing all three valence electrons gives $\text{Sc}^{3+}$ with the noble-gas $[\text{Ar}]$ core ($E^\circ(\text{Sc}^{3+}/\text{Sc}^{2+}) = -2.08\text{ V}$). Thus, $\text{Sc(III)}$ is overwhelmingly favoured and $\text{Sc(II)}$ is virtually unknown.

---

### Example 2: Comparing Oxidising Power in Group 6 and Oxide Acidity

**Idea / Strategy:** Down a $d$-block group, higher oxidation states become more stable. Across oxidation states of the same metal, higher oxidation number means more covalent and more acidic character.

**Problem:**
1. Why is acidic $\text{K}_2\text{Cr}_2\text{O}_7$ a strong oxidising agent, whereas $\text{MoO}_3$ and $\text{WO}_3$ are not?
2. Arrange $\text{V}_2\text{O}_3$, $\text{V}_2\text{O}_4$, and $\text{V}_2\text{O}_5$ in order of increasing acidic character and state the ions formed when $\text{V}_2\text{O}_5$ reacts with acid and alkali.

**Step 1:** In Group 6, $\text{Cr}$, $\text{Mo}$, and $\text{W}$ are all in the $+6$ oxidation state in $\text{Cr}_2\text{O}_7^{2-}$, $\text{MoO}_3$, and $\text{WO}_3$. However, $\text{Mo(VI)}$ and $\text{W(VI)}$ are much more stable than $\text{Cr(VI)}$. Therefore, $\text{Cr(VI)}$ readily undergoes reduction to $\text{Cr}^{3+}$ ($E^\circ = +1.33\text{ V}$), making acidic dichromate a strong oxidising agent, whereas $\text{MoO}_3$ and $\text{WO}_3$ resist reduction.

**Step 2:** Determine the vanadium oxidation states:
- $\text{V}_2\text{O}_3$: $\text{V}$ is $+3$ (basic)
- $\text{V}_2\text{O}_4$: $\text{V}$ is $+4$ (less basic; dissolves in acids to form $\text{VO}^{2+}$ salts)
- $\text{V}_2\text{O}_5$: $\text{V}$ is $+5$ (amphoteric, though mainly acidic)

Order of increasing acidic character: $\text{V}_2\text{O}_3 < \text{V}_2\text{O}_4 < \text{V}_2\text{O}_5$.
When $\text{V}_2\text{O}_5$ reacts with alkalis, it gives $\text{VO}_4^{3-}$ salts; when it reacts with acids, it gives $\text{VO}_2^+$ salts.

---

### Example 3: Interpreting $E^\circ$ Values and Ionisation Enthalpies

**Idea / Strategy:** Use the $E^\circ(\text{M}^{3+}/\text{M}^{2+})$ and $E^\circ(\text{M}^{2+}/\text{M})$ data to decide which oxidation state is favoured in aqueous solution and which species act as strong oxidising or reducing agents.

**Problem:** From the $3d$ electrode potential table, $E^\circ(\text{Cr}^{3+}/\text{Cr}^{2+}) = -0.41\text{ V}$, $E^\circ(\text{Mn}^{3+}/\text{Mn}^{2+}) = +1.57\text{ V}$, and $E^\circ(\text{Fe}^{3+}/\text{Fe}^{2+}) = +0.77\text{ V}$. Identify which $+2$ ion is the strongest reducing agent and which $+3$ ion is the strongest oxidising agent, and explain why using electron configurations.

**Step 1:** Recall what $E^\circ(\text{M}^{3+}/\text{M}^{2+})$ represents:

$$
\text{M}^{3+}(\text{aq}) + e^- \rightarrow \text{M}^{2+}(\text{aq})
$$

- A **negative** $E^\circ$ means $\text{M}^{3+}$ is hard to reduce; equivalently, $\text{M}^{2+}$ easily loses an electron to become $\text{M}^{3+}$ (so $\text{M}^{2+}$ is a **reducing agent**).
- A **large positive** $E^\circ$ means $\text{M}^{3+}$ strongly attracts an electron to become $\text{M}^{2+}$ (so $\text{M}^{3+}$ is a **strong oxidising agent**).

**Step 2:** Compare the values:
- $\text{Cr}^{2+}$ ($3d^4$) has $E^\circ(\text{Cr}^{3+}/\text{Cr}^{2+}) = -0.41\text{ V}$. Oxidising $\text{Cr}^{2+}$ to $\text{Cr}^{3+}$ gives a stable half-filled $t_{2g}^3$ ($3d^3$) configuration, making $\text{Cr}^{2+}$ the strongest reducing agent among the three.
- $\text{Mn}^{3+}$ ($3d^4$) has $E^\circ(\text{Mn}^{3+}/\text{Mn}^{2+}) = +1.57\text{ V}$ (much larger than $+0.77\text{ V}$ for $\text{Fe}^{3+}$). Reducing $\text{Mn}^{3+}$ to $\text{Mn}^{2+}$ achieves the stable half-filled $3d^5$ configuration, making $\text{Mn}^{3+}$ the strongest oxidising agent among the three.

---

## Quick Formula Summary

| Quantity | Formula / Relationship | Meaning / Units |
| :--- | :--- | :--- |
| Max Oxidation State ($\text{Sc}$ to $\text{Mn}$) | $\text{Max OS} = n_{ns} + n_{(n-1)d}$ | Sum of $s$ and $d$ electrons; holds up to $\text{Mn}$ ($+7$) |
| Enthalpy for $\text{M}(s) \rightarrow \text{M}^{2+}(\text{aq})$ | $\Delta H^\circ = \Delta_a H^\circ + (\text{IE}_1 + \text{IE}_2) + \Delta_{\text{hyd}} H^\circ$ | Governs $E^\circ(\text{M}^{2+}/\text{M})$; units in $\text{kJ mol}^{-1}$ |
| Acidic Dichromate Reduction | $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \rightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$ | $E^\circ = +1.33\text{ V}$ (strong oxidising agent) |
| $\text{Cu}^+$ Disproportionation | $2\text{Cu}^+(\text{aq}) \rightarrow \text{Cu}^{2+}(\text{aq}) + \text{Cu}(s)$ | Driven by much more negative $\Delta_{\text{hyd}}H^\circ$ of $\text{Cu}^{2+}$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming $\text{Cr(VI)}$, $\text{Mo(VI)}$, and $\text{W(VI)}$ have similar oxidising power because they are in the same group.
   **Right:** Down a $d$-block group, higher oxidation states become more stable. $\text{Mo(VI)}$ and $\text{W(VI)}$ are far more stable than $\text{Cr(VI)}$, so acidic $\text{Cr}_2\text{O}_7^{2-}$ is a strong oxidising agent whereas $\text{MoO}_3$ and $\text{WO}_3$ are not.

2. **Wrong:** Thinking $\text{Cu}^+(\text{aq})$ is more stable than $\text{Cu}^{2+}(\text{aq})$ because $\text{Cu}^+$ has a $3d^{10}$ configuration.
   **Right:** In aqueous solution, $\text{Cu}^+$ disproportionates to $\text{Cu}^{2+}$ and $\text{Cu}$ because the much more negative hydration enthalpy of $\text{Cu}^{2+}(\text{aq})$ more than compensates for the second ionisation enthalpy of $\text{Cu}$.

3. **Wrong:** Expecting $E^\circ(\text{M}^{2+}/\text{M})$ to increase smoothly from $\text{Ti}$ to $\text{Zn}$ across the $3d$ series.
   **Right:** $E^\circ(\text{M}^{2+}/\text{M})$ varies irregularly (e.g., $\text{Mn}$ dips to $-1.18\text{ V}$, $\text{Cu}$ spikes to $+0.34\text{ V}$, and $\text{Zn}$ drops back to $-0.76\text{ V}$) due to irregular variations in $(\text{IE}_1 + \text{IE}_2)$, hydration energies, and sublimation (atomisation) energies.

4. **Wrong:** Treating all transition metal oxides as basic like $s$-block metal oxides.
   **Right:** Ionic character decreases and acidic character increases with oxidation number so low-oxidation oxides like $\text{CrO}$ ($+2$) and $\text{V}_2\text{O}_3$ ($+3$) are basic, while high-oxidation oxides like $\text{CrO}_3$ ($+6$) and $\text{Mn}_2\text{O}_7$ ($+7$) are covalent and acidic.

---

## Quick Check (Try It Yourself)

1. Why do transition metals show oxidation states differing by $1$ (such as $\text{V}^{2+}, \text{V}^{3+}, \text{V}^{4+}, \text{V}^{5+}$), whereas non-transition elements typically show oxidation states differing by $2$?

<details>
<summary>Show Answer & Explanation</summary>

In transition elements, the $(n-1)d$ and $ns$ orbitals are very close in energy and the $d$ orbitals are incompletely filled, so electrons can be lost or shared one at a time, giving oxidation states that differ by unity. In non-transition ($p$-block) elements, oxidation states normally differ by a unit of two (for instance, due to the inertness of the $ns^2$ electron pair).

</details>

2. What is the oxidation state of iron in $\text{Fe(CO)}_5$, and what bonding feature of $\text{CO}$ stabilizes it?

<details>
<summary>Show Answer & Explanation</summary>

The oxidation state of iron in $\text{Fe(CO)}_5$ is **$0$**. Low or zero oxidation states are stabilized when ligands like $\text{CO}$ possess $\pi$-acceptor character in addition to $\sigma$-bonding.

</details>

3. Explain why $\text{Mn}_2\text{O}_7$ is a covalent green oil that forms $\text{HMnO}_4$ in water, whereas $\text{MnO}$ is an ionic basic oxide.

<details>
<summary>Show Answer & Explanation</summary>

As the oxidation number of a metal increases, ionic character decreases and covalent as well as acidic character increases. In $\text{Mn}_2\text{O}_7$, manganese is in the high $+7$ oxidation state, making it a covalent green oil with predominantly acidic character that gives $\text{HMnO}_4$ on reaction with water.

</details>

