## Introduction

Have you ever wondered why an iron nail dropped into a blue copper sulphate solution quickly gets coated with reddish-brown copper, while a silver ring dropped into the exact same solution comes out completely untouched? Or why batteries made from lithium can deliver such high voltage, whereas gold resists tarnishing for thousands of years?

Think of the **electrochemical series** as a "tug-of-war leaderboard" for electrons. Every chemical species (a metal, a non-metal, or an ion) has a measurable appetite for electrons. When two species meet in water, the one with the stronger pull for electrons wins them, forcing the weaker one to give its electrons up. By ranking half-reactions in order of their **standard electrode reduction potential ($E^\circ$)**, we can predict at a glance which reactions happen spontaneously, which metals dissolve in acid, which vessels can safely store a salt solution, and how much voltage a galvanic cell will produce.

**Prerequisites:** To get the most out of this lesson, you should be familiar with:
- Oxidation and reduction (loss and gain of electrons).
- Basic galvanic cell notation (anode on the left, cathode on the right, separated by a salt bridge `||`).
- The concept of standard conditions ($298\text{ K}$, $1\text{ bar}$ pressure, $1\text{ M}$ ion concentration).

---

## Standard Electrode Potential and the Reference Electrode

Before we can rank elements on a leaderboard, we need a fair way to score each one. A single half-cell (such as a strip of zinc dipped in a $\text{Zn}^{2+}$ solution) develops an electric potential between the metal surface and the solvated ions, but it is impossible to measure the absolute potential of an isolated electrode there is nowhere to attach the second probe of a voltmeter without creating another interface.

![Schematic diagram of the Standard Hydrogen Electrode (SHE) showing platinum electrode, hydrogen gas inlet, and 1 M acid solution.](assets/she-diagram.webp)
*Figure: The Standard Hydrogen Electrode (SHE) serves as the universal 0 V reference for measuring standard electrode potentials.*

To solve this, electrochemists measure every electrode potential relative to a universal zero-point: the **Standard Hydrogen Electrode (SHE)**. In an SHE, $\text{H}_2$ gas at $1\text{ bar}$ pressure is bubbled over a platinum electrode immersed in a $1\text{ M}$ $\text{H}^+$ solution:

$$
2\text{H}^+(aq) + 2e^- \longrightarrow \text{H}_2(g)
$$

By IUPAC convention, the potential of the SHE is defined as exactly $0\text{ V}$ at all temperatures. When we couple any other half-cell under standard conditions ($1\text{ M}$ concentration, $1\text{ bar}$ pressure, $298\text{ K}$) with the SHE, the measured cell EMF gives the **standard electrode potential ($E^\circ$)** of that electrode. Unless stated otherwise, $E^\circ$ always refers to the **standard reduction potential (SRP)** the tendency of the species to gain electrons and undergo reduction.

### Relating Cell EMF to Spontaneity

When any two half-cells are connected to form a galvanic cell, the difference in their electrode potentials drives electrons from the anode (oxidation) to the cathode (reduction). The standard cell potential, $E^\circ_{\text{cell}}$, is given by:

$$
E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode}) = E^\circ_{\text{oxi}}(\text{anode}) + E^\circ_{\text{red}}(\text{cathode})
$$

Notice that reversing a half-reaction flips the sign of its potential:

$$
E^\circ_{\text{oxi}} = -E^\circ_{\text{red}}
$$

In thermodynamics, a chemical reaction at constant temperature and pressure is spontaneous only when the Gibbs free energy change ($\Delta G^\circ$) is negative. Since electrical work comes from the decrease in Gibbs free energy:

$$
\Delta G^\circ = -nFE^\circ_{\text{cell}}
$$

where $n$ is the number of moles of electrons transferred and $F$ is Faraday's constant ($96500\text{ C mol}^{-1}$). Furthermore, $E^\circ_{\text{cell}}$ is linked to the equilibrium constant $K$ by:

$$
E^\circ_{\text{cell}} = \frac{RT}{nF} \ln K
$$

This gives us a direct test for reaction feasibility under standard conditions:

| $\Delta G^\circ$ | Equilibrium Constant ($K$) | $E^\circ_{\text{cell}}$ | Reaction Behaviour |
| :--- | :--- | :--- | :--- |
| $< 0$ | $> 1$ | $> 0$ | Spontaneous (feasible) |
| $0$ | $1$ | $0$ | At equilibrium |
| $> 0$ | $< 1$ | $< 0$ | Non-spontaneous (not feasible) |

---

## The Electrochemical Series at 298 K

When we arrange standard aqueous electrode reduction potentials in **increasing order** from the most negative to the most positive at $298\text{ K}$, we obtain the **electrochemical series**.

Intuitively, a very **negative** $E^\circ_{\text{red}}$ means the ion strongly resists gaining electrons so the reduced species (on the right side of the arrow) eagerly *loses* electrons and acts as a powerful **reducing agent**. Conversely, a very **positive** $E^\circ_{\text{red}}$ means the species on the left side eagerly *gains* electrons and acts as a powerful **oxidising agent**.

| Electrode Reduction Reaction | Standard Reduction Potential $E^\circ$ (V) |
| :--- | :--- |
| $\text{Li}^+ + e^- \rightarrow \text{Li}$ | $-3.05$ |
| $\text{K}^+ + e^- \rightarrow \text{K}$ | $-2.93$ |
| $\text{Ba}^{2+} + 2e^- \rightarrow \text{Ba}$ | $-2.90$ |
| $\text{Ca}^{2+} + 2e^- \rightarrow \text{Ca}$ | $-2.87$ |
| $\text{Na}^+ + e^- \rightarrow \text{Na}$ | $-2.71$ |
| $\text{Mg}^{2+} + 2e^- \rightarrow \text{Mg}$ | $-2.37$ |
| $\text{Al}^{3+} + 3e^- \rightarrow \text{Al}$ | $-1.66$ |
| $\text{Mn}^{2+} + 2e^- \rightarrow \text{Mn}$ | $-1.18$ |
| $\text{H}_2\text{O} + e^- \rightarrow \frac{1}{2}\text{H}_2 + \text{OH}^-$ | $-0.83$ |
| $\text{Zn}^{2+} + 2e^- \rightarrow \text{Zn}$ | $-0.76$ |
| $\text{Cr}^{3+} + 3e^- \rightarrow \text{Cr}$ | $-0.74$ |
| $\text{Fe}^{2+} + 2e^- \rightarrow \text{Fe}$ | $-0.44$ |
| $\text{Cd}^{2+} + 2e^- \rightarrow \text{Cd}$ | $-0.40$ |
| $\text{Ni}^{2+} + 2e^- \rightarrow \text{Ni}$ | $-0.25$ |
| $\text{Sn}^{2+} + 2e^- \rightarrow \text{Sn}$ | $-0.14$ |
| $\text{Pb}^{2+} + 2e^- \rightarrow \text{Pb}$ | $-0.13$ |
| $2\text{D}^+ + 2e^- \rightarrow \text{D}_2$ | $-0.01$ |
| $2\text{H}^+ + 2e^- \rightarrow \text{H}_2$ | $0.00$ |
| $\text{AgBr}(s) + e^- \rightarrow \text{Ag}(s) + \text{Br}^-$ | $+0.09$ |
| $\text{AgCl}(s) + e^- \rightarrow \text{Ag}(s) + \text{Cl}^-$ | $+0.22$ |
| $\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}$ | $+0.34$ |
| $\frac{1}{4}\text{O}_2 + \frac{1}{2}\text{H}_2\text{O} + e^- \rightarrow \text{OH}^-$ | $+0.401$ |
| $\text{I}_2 + 2e^- \rightarrow 2\text{I}^-$ | $+0.54$ |
| $\text{Q} + 2\text{H}^+ + 2e^- \rightarrow \text{H}_2\text{Q}$ | $+0.70$ |
| $\text{Hg}_2^{2+} + 2e^- \rightarrow 2\text{Hg}$ | $+0.79$ |
| $\text{Ag}^+ + e^- \rightarrow \text{Ag}$ | $+0.80$ |
| $\text{Hg}^{2+} + 2e^- \rightarrow \text{Hg}$ | $+0.85$ |
| $\text{Br}_2 + 2e^- \rightarrow 2\text{Br}^-$ | $+1.08$ |
| $\text{Pt}^{2+} + 2e^- \rightarrow \text{Pt}$ | $+1.20$ |
| $\frac{1}{4}\text{O}_2 + \text{H}^+ + e^- \rightarrow \frac{1}{2}\text{H}_2\text{O}$ | $+1.23$ |
| $\text{Cl}_2 + 2e^- \rightarrow 2\text{Cl}^-$ | $+1.36$ |
| $\text{Au}^{3+} + 3e^- \rightarrow \text{Au}$ | $+1.50$ |
| $\text{Au}^+ + e^- \rightarrow \text{Au}$ | $+1.69$ |
| $\text{S}_2\text{O}_8^{2-} + 2e^- \rightarrow 2\text{SO}_4^{2-}$ | $+2.0$ |
| $\text{F}_2 + 2e^- \rightarrow 2\text{F}^-$ | $+2.87$ |

---

## Applications of the Electrochemical Series

The real power of the electrochemical series lies in five core predictions you can make without running a single experiment.

### 1. Activity of Metals and Evolution of $\text{H}_2$ Gas

Metals placed **above hydrogen** in the series have negative reduction potentials ($E^\circ_{\text{red}} < 0$). Because they lose electrons more easily than $\text{H}_2$ does, they are stronger reducing agents than hydrogen and can donate electrons to $\text{H}^+$ ions in acids (or to water for very active metals) to evolve $\text{H}_2$ gas.

- **Active metals above hydrogen** (such as $\text{Na}$, $\text{K}$, $\text{Zn}$) readily liberate $\text{H}_2$:

$$
2\text{Na} + \text{H}_2\text{SO}_4 \longrightarrow \text{Na}_2\text{SO}_4 + \text{H}_2\uparrow
$$

$$
2\text{Na} + 2\text{H}_2\text{O} \longrightarrow 2\text{NaOH} + \text{H}_2\uparrow
$$

- **Metals below hydrogen** (such as $\text{Cu}$, $\text{Hg}$, $\text{Ag}$) have positive reduction potentials ($E^\circ_{\text{red}} > 0$). They are weaker reducing agents than $\text{H}_2$ and cannot transfer electrons to $\text{H}^+$ ions, so they do **not** evolve $\text{H}_2$ gas from dilute acids:

$$
\text{Cu} + \text{H}_2\text{SO}_4 \longrightarrow \text{No } \text{H}_2 \text{ gas evolved}
$$

### 2. Metal Displacement Reactions from Aqueous Salt Solutions

A more active metal (placed higher in the series, with a more negative $E^\circ_{\text{red}}$) can displace a less active metal (placed lower in the series, with a higher $E^\circ_{\text{red}}$) from its aqueous salt solution.

![Diagram of a zinc-copper galvanic cell with zinc anode, copper cathode, and salt bridge.](assets/zn-cu-galvanic-cell.webp)
*Figure: In a Zn-Cu galvanic cell, zinc (higher in the electrochemical series) oxidises at the anode while Cu2+ ions reduce at the cathode.*

- **$\text{Zn}$ displaces $\text{Cu}^{2+}$:** Since $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\text{ V}$ is lower than $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\text{ V}$, zinc readily reduces $\text{Cu}^{2+}$ in $\text{CuSO}_4(aq)$ to copper metal. The reverse reaction ($\text{Cu}$ displacing $\text{Zn}^{2+}$) does not occur.
- **$\text{Cu}$ displaces $\text{Ag}^+$, but $\text{Ag}$ cannot displace $\text{Cu}^{2+}$:** Since $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\text{ V} < E^\circ_{\text{Ag}^+/\text{Ag}} = +0.80\text{ V}$, copper displaces silver from $\text{AgNO}_3(aq)$:

$$
2\text{AgNO}_3(aq) + \text{Cu}(s) \longrightarrow \text{Cu(NO}_3)_2(aq) + 2\text{Ag}(s)
$$

However, silver cannot displace copper from $\text{CuSO}_4(aq)$:

$$
\text{CuSO}_4(aq) + \text{Ag}(s) \longrightarrow \text{No reaction}
$$

### 3. Feasibility and Spontaneity of Redox Reactions

A redox reaction is **feasible (spontaneous)** if the species placed higher in the series (with greater reducing power) is oxidised while the species placed lower in the series is reduced. Quantitatively, we calculate $E^\circ_{\text{cell}}$ for the proposed reaction:

$$
E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode}) = E^\circ_{\text{oxi}}(\text{oxidised species}) + E^\circ_{\text{red}}(\text{reduced species})
$$

- If $E^\circ_{\text{cell}} > 0$, the reaction is **spontaneous / feasible**.
- If $E^\circ_{\text{cell}} < 0$, the reaction is **non-spontaneous / not feasible**.

**Storing salt solutions in metal vessels:** Can we store a $\text{NiSO}_4$ solution in an iron ($\text{Fe}$) vessel? Look at their positions in the series: $\text{Fe}$ ($E^\circ = -0.44\text{ V}$) lies above $\text{Ni}$ ($E^\circ = -0.25\text{ V}$). If $\text{Fe}$ acts as the anode and $\text{Ni}^{2+}$ is reduced at the cathode:

$$
E^\circ_{\text{cell}} = (-0.25\text{ V}) - (-0.44\text{ V}) = +0.19\text{ V} > 0
$$

Because $E^\circ_{\text{cell}}$ is positive, the redox reaction between $\text{Fe}$ and $\text{Ni}^{2+}$ is spontaneous the iron vessel would corrode and contaminate the solution. Therefore, $\text{NiSO}_4$ **cannot** be stored in an $\text{Fe}$ vessel.

**Checking specific redox pairs:**
- Consider $\text{Cl}^- + \text{Cr}_2\text{O}_7^{2-} \longrightarrow \text{Cl}_2 + \text{Cr}^{3+}$: Here $\text{Cl}^-$ is oxidised ($E^\circ_{\text{oxi}} = -1.36\text{ V}$) and $\text{Cr}_2\text{O}_7^{2-}$ is reduced ($E^\circ_{\text{red}} = +1.33\text{ V}$). Since $E^\circ_{\text{cell}} = -1.36 + 1.33 = -0.03\text{ V} < 0$, this reaction is not spontaneous under standard conditions.
- Consider $\text{Ni} + \text{Fe}^{2+} \longrightarrow \text{Ni}^{2+} + \text{Fe}$: Here $\text{Ni}$ would be oxidised ($E^\circ_{\text{oxi}} = +0.25\text{ V}$) and $\text{Fe}^{2+}$ reduced ($E^\circ_{\text{red}} = -0.44\text{ V}$), giving $E^\circ_{\text{cell}} = +0.25 + (-0.44) = -0.19\text{ V} < 0$, which is also non-spontaneous.

### 4. Oxidising and Reducing Powers

- **Greater reduction potential ($E^\circ_{\text{red}}$)** means a stronger tendency to gain electrons, so the oxidised form is a **stronger oxidising agent (oxidant)**.
- **Greater oxidation potential ($E^\circ_{\text{oxi}} = -E^\circ_{\text{red}}$)** means a stronger tendency to lose electrons, so the reduced form is a **stronger reducing agent (reductant)**.
- Metals placed **above hydrogen** are strong reducing agents (with $\text{Li}$ at $-3.05\text{ V}$ being the strongest), whereas non-metals placed **below hydrogen** are strong oxidising agents (with $\text{F}_2$ at $+2.87\text{ V}$ being the strongest).
- **Conjugate rule:** The stronger an oxidant is, the weaker is its conjugate reductant, and vice versa.

```mermaid
flowchart LR
    A["Top of Series (Most Negative E°_red)"] --> B["Strongest Reducing Agent (e.g., Li)"]
    C["Bottom of Series (Most Positive E°_red)"] --> D["Strongest Oxidising Agent (e.g., F2)"]
    B --> E["Spontaneous electron flow: Higher species (anode) to Lower species (cathode)"]
    D --> E
```

### 5. Displacement of One Non-Metal by Another from Salt Solutions

Just as a more active metal displaces a less active metal, a **non-metal lower in the series** (with a **higher reduction potential**) will displace a non-metal with a **lower reduction potential** from its aqueous salt solution.

Because fluorine has the highest reduction potential ($E^\circ_{\text{F}_2/\text{F}^-} = +2.87\text{ V}$), $\text{F}_2$ can displace all other halide ions from solution. Similarly, chlorine ($E^\circ = +1.36\text{ V}$) can displace iodine ($E^\circ = +0.54\text{ V}$):

$$
\text{F}_2 + 2\text{KCl} \longrightarrow 2\text{KF} + \text{Cl}_2
$$

$$
\text{Cl}_2 + 2\text{KI} \longrightarrow 2\text{KCl} + \text{I}_2
$$

---

## Worked Examples

### Example 1: Identifying Strongest/Weakest Oxidants and Reductants & Spontaneous Reactions

Standard reduction potentials ($E^\circ$) of four couples are given:
- $\text{I}_2 + 2e^- \longrightarrow 2\text{I}^-$, $E^\circ = +0.54\text{ V}$
- $\text{MnO}_4^- + 8\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}$, $E^\circ = +1.52\text{ V}$
- $\text{Fe}^{3+} + e^- \longrightarrow \text{Fe}^{2+}$, $E^\circ = +0.77\text{ V}$
- $\text{Sn}^{4+} + 2e^- \longrightarrow \text{Sn}^{2+}$, $E^\circ = +0.10\text{ V}$

Find: (a) the strongest reductant and weakest oxidant, (b) the strongest oxidant and weakest reductant, and (c) which of the following reactions is spontaneous:
1. $\text{Sn}^{4+} + 2\text{Fe}^{2+} \longrightarrow \text{Sn}^{2+} + 2\text{Fe}^{3+}$
2. $2\text{Fe}^{2+} + \text{I}_2 \longrightarrow 2\text{Fe}^{3+} + 2\text{I}^-$
3. $\text{Sn}^{4+} + 2\text{I}^- \longrightarrow \text{Sn}^{2+} + \text{I}_2$
4. $\text{Sn}^{2+} + \text{I}_2 \longrightarrow \text{Sn}^{4+} + 2\text{I}^-$

**Idea / Strategy:** Compare $E^\circ_{\text{oxi}}$ to find the strongest reductant (highest $E^\circ_{\text{oxi}}$) and $E^\circ_{\text{red}}$ to find the strongest oxidant (highest $E^\circ_{\text{red}}$). For spontaneity, compute $E^\circ_{\text{cell}} = E^\circ_{\text{oxi}}(\text{oxidised}) + E^\circ_{\text{red}}(\text{reduced})$ for each option and pick the one with $E^\circ_{\text{cell}} > 0$.

**Step 1 (Part a):** Reverse each reduction to get the oxidation potentials ($E^\circ_{\text{oxi}} = -E^\circ_{\text{red}}$):
- $2\text{I}^- \longrightarrow \text{I}_2 + 2e^-$, $E^\circ_{\text{oxi}} = -0.54\text{ V}$
- $\text{Mn}^{2+} + 4\text{H}_2\text{O} \longrightarrow \text{MnO}_4^- + 8\text{H}^+ + 5e^-$, $E^\circ_{\text{oxi}} = -1.52\text{ V}$
- $\text{Fe}^{2+} \longrightarrow \text{Fe}^{3+} + e^-$, $E^\circ_{\text{oxi}} = -0.77\text{ V}$
- $\text{Sn}^{2+} \longrightarrow \text{Sn}^{4+} + 2e^-$, $E^\circ_{\text{oxi}} = -0.10\text{ V}$

The highest (least negative) $E^\circ_{\text{oxi}}$ is $-0.10\text{ V}$ for $\text{Sn}^{2+}$. Therefore, **strongest reductant:** $\text{Sn}^{2+}$, and its conjugate **weakest oxidant:** $\text{Sn}^{4+}$.

**Step 2 (Part b):** The most positive $E^\circ_{\text{red}}$ is $+1.52\text{ V}$ for $\text{MnO}_4^-$. Therefore, **strongest oxidant:** $\text{MnO}_4^-$, and its conjugate **weakest reductant:** $\text{Mn}^{2+}$.

**Step 3 (Part c):** Compute $E^\circ_{\text{cell}}$ for each candidate reaction:
- Reaction 1 ($\text{Fe}^{2+}$ oxidised, $\text{Sn}^{4+}$ reduced):
  

$$
E^\circ_{\text{cell}} = E^\circ_{\text{oxi}}(\text{Fe}^{2+}/\text{Fe}^{3+}) + E^\circ_{\text{red}}(\text{Sn}^{4+}/\text{Sn}^{2+}) = -0.77 + 0.10 = -0.67\text{ V} < 0 \text{ (non-spontaneous)}
$$

- Reaction 2 ($\text{Fe}^{2+}$ oxidised, $\text{I}_2$ reduced):
  

$$
E^\circ_{\text{cell}} = E^\circ_{\text{oxi}}(\text{Fe}^{2+}/\text{Fe}^{3+}) + E^\circ_{\text{red}}(\text{I}_2/\text{I}^-) = -0.77 + 0.54 = -0.23\text{ V} < 0 \text{ (non-spontaneous)}
$$

- Reaction 3 ($\text{I}^-$ oxidised, $\text{Sn}^{4+}$ reduced):
  

$$
E^\circ_{\text{cell}} = E^\circ_{\text{oxi}}(\text{I}^-/\text{I}_2) + E^\circ_{\text{red}}(\text{Sn}^{4+}/\text{Sn}^{2+}) = -0.54 + 0.10 = -0.44\text{ V} < 0 \text{ (non-spontaneous)}
$$

- Reaction 4 ($\text{Sn}^{2+}$ oxidised, $\text{I}_2$ reduced):
  

$$
E^\circ_{\text{cell}} = E^\circ_{\text{oxi}}(\text{Sn}^{2+}/\text{Sn}^{4+}) + E^\circ_{\text{red}}(\text{I}_2/\text{I}^-) = -0.10 + 0.54 = +0.44\text{ V} > 0 \text{ (spontaneous)}
$$

**Answer:** (a) Strongest reductant: $\text{Sn}^{2+}$, weakest oxidant: $\text{Sn}^{4+}$; (b) Strongest oxidant: $\text{MnO}_4^-$, weakest reductant: $\text{Mn}^{2+}$; (c) **Reaction 4** ($\text{Sn}^{2+} + \text{I}_2 \rightarrow \text{Sn}^{4+} + 2\text{I}^-$) is spontaneous.

---

### Example 2: Ordering Metals by Reducing Power

Given the standard electrode potentials:
$\text{K}^+ | \text{K} = -2.93\text{ V}$, $\text{Ag}^+ | \text{Ag} = +0.80\text{ V}$, $\text{Hg}^{2+} | \text{Hg} = +0.79\text{ V}$, $\text{Mg}^{2+} | \text{Mg} = -2.37\text{ V}$, $\text{Cr}^{3+} | \text{Cr} = -0.74\text{ V}$.
Arrange these metals in **increasing order of reducing power**.

**Idea / Strategy:** A higher (more positive) $E^\circ_{\text{red}}$ means a greater tendency to get reduced which means *lesser* reducing power of the metal. Rank the $E^\circ_{\text{red}}$ values from highest to lowest to get increasing reducing power.

**Step 1:** List the given $E^\circ_{\text{red}}$ values in decreasing order:

$$
+0.80\text{ V } (\text{Ag}) > +0.79\text{ V } (\text{Hg}) > -0.74\text{ V } (\text{Cr}) > -2.37\text{ V } (\text{Mg}) > -2.93\text{ V } (\text{K})
$$

**Step 2:** Since reducing power increases as $E^\circ_{\text{red}}$ becomes more negative, the increasing order of reducing power is:

$$
\text{Ag} < \text{Hg} < \text{Cr} < \text{Mg} < \text{K}
$$

---

### Example 3: Analyzing a $\text{Ni}$–$\text{Cu}$ Galvanic Cell

A cell is prepared by dipping a copper rod in $1\text{ M}$ $\text{CuSO}_4$ solution and a nickel rod in $1\text{ M}$ $\text{NiSO}_4$ solution. Their standard reduction potentials are $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\text{ V}$ and $E^\circ_{\text{Ni}^{2+}/\text{Ni}} = -0.25\text{ V}$.
Find: (1) which electrode is the anode and which is the cathode, (2) the cell reaction, (3) the cell representation, and (4) the EMF of the cell.

**Idea / Strategy:** The electrode with the smaller (more negative) $E^\circ_{\text{red}}$ acts as the anode (oxidation), and the one with the larger $E^\circ_{\text{red}}$ acts as the cathode (reduction). Then compute $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$.

**Step 1 (Anode & Cathode):** Since $-0.25\text{ V} < +0.34\text{ V}$, the **nickel electrode** works as the **anode** and the **copper electrode** works as the **cathode**.

**Step 2 (Cell Reaction):**
- At anode (oxidation): $\text{Ni}(s) \longrightarrow \text{Ni}^{2+}(aq) + 2e^-$
- At cathode (reduction): $\text{Cu}^{2+}(aq) + 2e^- \longrightarrow \text{Cu}(s)$
- Overall cell reaction: $\text{Ni}(s) + \text{Cu}^{2+}(aq) \longrightarrow \text{Ni}^{2+}(aq) + \text{Cu}(s)$

**Step 3 (Cell Representation):** Write the anode on the left and the cathode on the right, separated by `||`:

$$
\text{Ni}(s) \mid \text{Ni}^{2+}(aq) \parallel \text{Cu}^{2+}(aq) \mid \text{Cu}(s)
$$

**Step 4 (EMF of Cell):**

$$
E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = (+0.34\text{ V}) - (-0.25\text{ V}) = +0.59\text{ V}
$$

---

### Example 4: Why $\text{Co}^{3+}$ Is Unstable in Aqueous Solution

Given:
- $\text{Co}^{3+} + e^- \longrightarrow \text{Co}^{2+}$, $E^\circ = +1.82\text{ V}$
- $2\text{H}_2\text{O} \longrightarrow \text{O}_2 + 4\text{H}^+ + 4e^-$, $E^\circ = -1.23\text{ V}$

Explain why $\text{Co}^{3+}$ ions are not stable in aqueous solutions.

**Idea / Strategy:** Check whether $\text{Co}^{3+}$ can spontaneously oxidise water to $\text{O}_2$ by combining the two half-reactions and checking the sign of $E^\circ_{\text{cell}}$.

**Step 1:** Multiply the reduction half-reaction by $4$ to balance the $4$ electrons (note: $E^\circ$ is an intensive property, so it is *not* multiplied by $4$):
- $4 \times [\text{Co}^{3+} + e^- \longrightarrow \text{Co}^{2+}]$, $E^\circ_{\text{red}} = +1.82\text{ V}$
- $1 \times [2\text{H}_2\text{O} \longrightarrow \text{O}_2 + 4\text{H}^+ + 4e^-]$, $E^\circ_{\text{oxi}} = -1.23\text{ V}$

**Step 2:** Add the two half-reactions and their potentials:

$$
4\text{Co}^{3+} + 2\text{H}_2\text{O} \longrightarrow 4\text{Co}^{2+} + 4\text{H}^+ + \text{O}_2
$$

$$
E^\circ_{\text{cell}} = 1.82\text{ V} + (-1.23\text{ V}) = +0.59\text{ V}
$$

**Step 3:** Because $E^\circ_{\text{cell}} = +0.59\text{ V} > 0$, the oxidation of water by $\text{Co}^{3+}$ is **spontaneous**. Thus $\text{Co}^{3+}$ ions react with water to form $\text{Co}^{2+}$ and $\text{O}_2$, making $\text{Co}^{3+}$ unstable in aqueous solution.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Standard Cell EMF | $E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode})$ | Voltage of cell under standard conditions (V) |
| EMF via Oxidation & Reduction | $E^\circ_{\text{cell}} = E^\circ_{\text{oxi}}(\text{anode}) + E^\circ_{\text{red}}(\text{cathode})$ | Alternative form using $E^\circ_{\text{oxi}} = -E^\circ_{\text{red}}$ (V) |
| Gibbs Free Energy | $\Delta G^\circ = -nFE^\circ_{\text{cell}}$ | Spontaneity condition: $\Delta G^\circ < 0$ when $E^\circ_{\text{cell}} > 0$ (J) |
| Equilibrium Constant | $E^\circ_{\text{cell}} = \frac{RT}{nF} \ln K$ | Connects cell EMF to equilibrium constant $K$ (V) |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Multiplying $E^\circ$ by the stoichiometric coefficient when balancing electrons (e.g., multiplying $+1.82\text{ V}$ by $4$ in the $\text{Co}^{3+}$ reaction).
   **Right:** Electrode potential $E^\circ$ is an **intensive** property never multiply it by stoichiometric coefficients when adding half-reactions for a complete cell.
2. **Wrong:** Assuming a negative $E^\circ_{\text{red}}$ means a metal is a weak reducing agent.
   **Right:** A more negative $E^\circ_{\text{red}}$ means the metal ion resists reduction, so the **metal itself** has a greater tendency to oxidise and is a **stronger** reducing agent.
3. **Wrong:** Using $E^\circ_{\text{red}}(\text{anode}) - E^\circ_{\text{red}}(\text{cathode})$ or forgetting to flip the sign when using oxidation potentials.
   **Right:** Always use $E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode})$, or equivalently $E^\circ_{\text{oxi}}(\text{anode}) + E^\circ_{\text{red}}(\text{cathode})$.
4. **Wrong:** Thinking any metal can displace $\text{H}_2$ from dilute acids.
   **Right:** Only metals **above hydrogen** ($E^\circ_{\text{red}} < 0$, like $\text{Zn}$, $\text{Na}$) evolve $\text{H}_2$; metals **below hydrogen** ($E^\circ_{\text{red}} > 0$, like $\text{Cu}$, $\text{Ag}$, $\text{Hg}$) do not.

---

## Quick Check (Try It Yourself)

**Question 1:** Can a $\text{CuSO}_4$ solution be stored in a zinc ($\text{Zn}$) vessel? Justify using $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\text{ V}$ and $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\text{ V}$.

<details>
<summary>Show Answer & Explanation</summary>

No, $\text{CuSO}_4$ cannot be stored in a zinc vessel. Since $\text{Zn}$ has a lower reduction potential ($-0.76\text{ V}$) than $\text{Cu}$ ($+0.34\text{ V}$), $\text{Zn}$ acts as the anode and reduces $\text{Cu}^{2+}$:

$$E^\circ_{\text{cell}} = E^\circ_{\text{Cu}^{2+}/\text{Cu}} - E^\circ_{\text{Zn}^{2+}/\text{Zn}} = (+0.34) - (-0.76) = +1.10\text{ V} > 0$$

Because $E^\circ_{\text{cell}}$ is positive, the displacement reaction $\text{Zn}(s) + \text{Cu}^{2+}(aq) \rightarrow \text{Zn}^{2+}(aq) + \text{Cu}(s)$ is spontaneous and will corrode the vessel.

</details>

**Question 2:** Which halogen can displace $\text{Cl}^-$ from $\text{KCl}(aq)$: $\text{F}_2$ ($E^\circ = +2.87\text{ V}$) or $\text{Br}_2$ ($E^\circ = +1.08\text{ V}$)? (Given $E^\circ_{\text{Cl}_2/\text{Cl}^-} = +1.36\text{ V}$.)

<details>
<summary>Show Answer & Explanation</summary>

Only $\text{F}_2$ can displace $\text{Cl}^-$ from $\text{KCl}(aq)$:

$$\text{F}_2 + 2\text{KCl} \longrightarrow 2\text{KF} + \text{Cl}_2$$

A non-metal can displace another non-metal from its salt solution only if it has a higher standard reduction potential. Since $+2.87\text{ V} > +1.36\text{ V}$, $\text{F}_2$ displaces $\text{Cl}_2$, whereas $\text{Br}_2$ ($+1.08\text{ V} < +1.36\text{ V}$) cannot.

</details>

**Question 3:** Arrange the metals $\text{Fe}$ ($E^\circ = -0.44\text{ V}$), $\text{Ag}$ ($E^\circ = +0.80\text{ V}$), and $\text{Mg}$ ($E^\circ = -2.37\text{ V}$) in increasing order of their ability to evolve $\text{H}_2$ gas from dilute acid.

<details>
<summary>Show Answer & Explanation</summary>

$$\text{Ag} < \text{Fe} < \text{Mg}$$

$\text{Ag}$ lies below hydrogen ($+0.80\text{ V} > 0\text{ V}$), so it cannot evolve $\text{H}_2$ gas at all. Both $\text{Fe}$ ($-0.44\text{ V}$) and $\text{Mg}$ ($-2.37\text{ V}$) lie above hydrogen, and $\text{Mg}$ has the more negative reduction potential, making it the stronger reducing agent.

</details>

