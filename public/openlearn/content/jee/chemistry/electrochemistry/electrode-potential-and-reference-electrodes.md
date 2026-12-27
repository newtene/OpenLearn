# Electrode Potential, Reference Electrodes, and Cell EMF

## Introduction

Have you ever wondered why a simple AA battery can power a flashlight, or why a zinc strip starts fizzing when dipped into acid while a copper strip stays completely calm? The answer lies in how strongly different metals hold onto or let go of their electrons when placed in a solution. This driving tendency is quantified by **electrode potential**, and the difference in potential between two electrodes is what pushes electrons through a circuit as **electromotive force (EMF)**.

Think of electrode potential like **water pressure** in two connected tanks. A single tank of water has some internal pressure, but water only flows when there is a *pressure difference* between two tanks. Similarly, a single electrode develops an electrical potential against its solution, and connecting two different electrodes creates a voltage difference the cell EMF that drives electric current.

To get the most out of this lesson, you should already be comfortable with:
- Balancing simple oxidation and reduction (redox) half-reactions
- Basic molarity ($M$) and logarithm ($\log_{10}$) calculations

---

## What Is Electrode Potential?

When a strip of metal ($M$) is dipped into a solution containing its own ions ($M^{n+}$), a dynamic interaction begins at the boundary between the metal and the liquid. Depending on the metal's reactivity, either metal atoms lose electrons and enter the solution as positive ions, or positive ions from the solution gain electrons and deposit onto the metal strip.

This charge separation creates an **electrical double layer** one charged layer on the metal surface and an oppositely charged layer of solvated ions in the solution immediately surrounding it. The potential difference developed across this double layer between the metallic strip and its solution is called **electrode potential**.

### Oxidation Potential and Reduction Potential

Depending on which process dominates at an electrode, we define two complementary potentials:

- **Oxidation Potential (at the anode):** The tendency of an electrode to **lose electrons** (undergo oxidation). For example, when a zinc rod is dipped in $\text{ZnSO}_4$ solution, zinc atoms oxidize and leave electrons behind on the rod, giving it a negative polarity:

$$
M(s) \longrightarrow M^{n+}(aq) + ne^-
$$

- **Reduction Potential (at the cathode):** The tendency of an electrode to **gain electrons** (undergo reduction). For example, when a copper rod is dipped in $\text{CuSO}_4$ solution, $\text{Cu}^{2+}$ ions accept electrons from the rod to become neutral copper atoms:

$$
M^{n+}(aq) + ne^- \longrightarrow M(s)
$$

For the same metal–ion couple, a stronger tendency to get oxidized means a weaker tendency to get reduced. Thus, a higher oxidation potential corresponds to a stronger reducing agent (reductant), while a higher reduction potential corresponds to a stronger oxidising agent (oxidant).

### Factors Affecting Electrode Potential

The magnitude of an electrode's potential is not fixed it responds to the chemical environment around the electrode. Three key factors govern its value:

1. **Nature of the electrode:** Different metals have different tendencies to lose or gain electrons (for instance, zinc oxidizes much more readily than copper).
2. **Concentration of the solution:** Changing the concentration of $M^{n+}$ ions shifts the equilibrium between the metal and its ions, altering the charge separation at the double layer.
3. **Temperature:** Higher or lower thermal energy changes the equilibrium tendency of the half-reaction.

---

## Standard Electrode Potential and the IUPAC Convention

Because electrode potential changes with concentration, temperature, and gas pressure, comparing two metals requires a level playing field. When an electrode is measured under **standard conditions**, its potential is called the **standard electrode potential ($E^\circ$)**.

The standard conditions are:
- **Concentration of ions:** $1\text{ M}$ (unity)
- **Temperature:** $25^\circ\text{C}$ ($298\text{ K}$) (or any specified constant temperature)
- **Pressure of gases:** $1\text{ bar}$

### The IUPAC Convention

To avoid confusion between oxidation and reduction values, **IUPAC convention** sets a universal rule: **any given value of electrode potential is treated as a reduction potential unless it is specifically stated to be an oxidation potential.**

For example, if you see $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0.34\text{ V}$, this refers to the **standard reduction potential (SRP)** for $\text{Cu}^{2+} + 2e^- \to \text{Cu}$. The corresponding **standard oxidation potential (SOP)** has the exact same magnitude with the opposite sign: $E^\circ(\text{Cu}/\text{Cu}^{2+}) = -0.34\text{ V}$.

### Why Can't We Measure a Single Electrode's Absolute Potential?

It is **impossible to measure the absolute potential of a single half-cell** on its own. Electrode potential arises from the charge distribution difference between two surfaces: the solid metal electrode and the surface of solvated ions in solution. To measure voltage with a voltmeter, you need two metallic wire leads and there is no way to place a wire directly onto the solvated ion surface without introducing a *second* metal–solution interface.

Because we can only measure the *difference* between two electrodes, we solve this problem by pairing any unknown electrode with a **reference electrode** whose potential is fixed and known.

---

## Reference Electrodes

A **reference electrode** is a half-cell with a well-defined, stable potential used to measure the electrode potential of other half-cells. Let us examine the three most important reference electrodes.

### Standard Hydrogen Electrode (SHE)

The **Standard Hydrogen Electrode (SHE)** is the primary universal reference electrode. By **IUPAC convention**, its standard potential is assigned **exactly $0\text{ V}$ at all temperatures**.

![Schematic diagram of a Standard Hydrogen Electrode showing platinized platinum, hydrogen gas inlet, and acid solution](assets/she-diagram.webp)
*Figure: Schematic of the Standard Hydrogen Electrode (SHE) with platinized platinum electrode, H2 gas supply, and 1 M H+ acid solution.*

**Construction:**
- A **platinized platinum (Pt black) electrode** (which adsorbs $\text{H}_2$ gas and provides an inert conducting surface)
- Pure **$\text{H}_2$ gas** bubbled over the electrode at **$1\text{ bar}$** (or $1\text{ atm}$) pressure
- Immersed in an aqueous acid solution containing **$1\text{ M }\text{H}^+$** (or $\text{H}_3\text{O}^+$) ions

The core reduction half-reaction at standard conditions is:

$$
2\text{H}^+(aq, 1\text{ M}) + 2e^- \longrightarrow \text{H}_2(g, 1\text{ bar}) \quad E^\circ = 0\text{ V}
$$

Depending on which half-cell it is paired with, the SHE can act as either the anode or the cathode:

| Role in Cell | Half-Reaction | Notation & Potential |
| :--- | :--- | :--- |
| **Anode (Oxidation)** | $\text{H}_2(g) \longrightarrow 2\text{H}^+(aq) + 2e^-$ | $\text{Pt}(s) \mid \text{H}_2(g, 1\text{ bar}) \mid \text{H}^+(1\text{ M})$, $E^\circ_{\text{H}_2/\text{H}^+} = \text{SOP} = 0\text{ V}$ |
| **Cathode (Reduction)** | $2\text{H}^+(aq) + 2e^- \longrightarrow \text{H}_2(g)$ | $\text{H}^+(1\text{ M}) \mid \text{H}_2(g, 1\text{ bar}) \mid \text{Pt}(s)$, $E^\circ_{\text{H}^+/\text{H}_2} = \text{SRP} = 0\text{ V}$ |

Note that while $E^\circ = 0\text{ V}$ under standard conditions ($1\text{ M }\text{H}^+$, $1\text{ bar }\text{H}_2$), under **non-standard** conditions $E_{\text{H}_2/\text{H}^+} \neq 0$ and $E_{\text{H}^+/\text{H}_2} \neq 0$.

**Measuring $E^\circ(\text{Zn}^{2+}/\text{Zn})$ using SHE:**
To find the standard reduction potential of zinc, a standard zinc half-cell ($\text{Zn}$ rod in $1\text{ M }\text{Zn}^{2+}$) is connected as the anode to the SHE as the cathode:

$$
\text{Zn}(s) \mid \text{Zn}^{2+}(1\text{ M}) \parallel \text{H}^+(1\text{ M}) \mid \text{H}_2(1\text{ bar}) \mid \text{Pt}(s)
$$

Experimentally at $298\text{ K}$, the voltmeter reads $E^\circ_{\text{cell}} = 0.76\text{ V}$. Since $E^\circ_{\text{cell}} = E^\circ_{\text{H}^+/\text{H}_2} - E^\circ_{\text{Zn}^{2+}/\text{Zn}}$ and $E^\circ_{\text{H}^+/\text{H}_2} = 0\text{ V}$:

$$
0.76\text{ V} = 0 - E^\circ_{\text{Zn}^{2+}/\text{Zn}} \implies E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\text{ V (SRP)}
$$

Equivalently, the standard oxidation potential of zinc is $E^\circ_{\text{Zn}/\text{Zn}^{2+}} = +0.76\text{ V (SOP)}$.

### Silver–Silver Chloride ($\text{Ag}$–$\text{AgCl}$) Electrode

Because handling $\text{H}_2$ gas at $1\text{ bar}$ is inconvenient in routine lab work, chemists often use **metal–insoluble salt–salt anion** electrodes as secondary reference electrodes. In this type of electrode, a metal coated with its sparingly soluble salt is dipped into a solution containing the common anion.

**Construction and Representation:**
A silver wire ($\text{Ag}$) coated with a paste of insoluble silver chloride ($\text{AgCl}$) is immersed in an aqueous $\text{KCl}$ solution providing $\text{Cl}^-$ ions:

- **As Anode:** $\text{Ag}(s) \mid \text{AgCl}(s) \mid \text{Cl}^-(aq)$
- **As Cathode:** $\text{Cl}^-(aq) \mid \text{AgCl}(s) \mid \text{Ag}(s)$

**Two-Step Anode Reaction:**
When acting as an anode, the overall oxidation half-reaction is:

$$
\text{Ag}(s) + \text{Cl}^-(aq) \longrightarrow \text{AgCl}(s) + e^-
$$

This occurs in two sequential steps:
1. Silver metal oxidizes to silver ions: $\text{Ag}(s) \longrightarrow \text{Ag}^+(aq) + e^-$
2. Silver ions combine with chloride ions to precipitate $\text{AgCl}$: $\text{Ag}^+(aq) + \text{Cl}^-(aq) \longrightarrow \text{AgCl}(s)$

When acting as a cathode, the reverse equilibrium occurs: $\text{AgCl}(s) + e^- \rightleftharpoons \text{Ag}(s) + \text{Cl}^-(aq)$ (with $E^\circ = +0.22\text{ V}$ at $298\text{ K}$).

**Dependence on $[\text{Cl}^-]$:**
Applying the Nernst equation at $298\text{ K}$ ($n = 1$) to the reduction reaction shows that the electrode potential depends solely on the chloride ion concentration $[\text{Cl}^-]$:

$$
E_{\text{Cl}^-/\text{AgCl}/\text{Ag}} = E^\circ_{\text{Cl}^-/\text{AgCl}/\text{Ag}} - \frac{0.0591}{1}\log[\text{Cl}^-]
$$

### Calomel Electrode

The **calomel electrode** is another classic metal–insoluble salt–salt anion reference electrode, named after "calomel" (mercurous chloride, $\text{Hg}_2\text{Cl}_2$).

![Diagram of a calomel reference electrode showing platinum wire, mercury, Hg2Cl2 paste, and KCl solution](assets/calomel-electrode.webp)
*Figure: Calomel reference electrode consisting of a Pt wire in contact with Hg and Hg2Cl2 paste immersed in KCl solution.*

**Construction and Representation:**
A platinum ($\text{Pt}$) wire dips into liquid mercury ($\text{Hg}$) in contact with a paste of $\text{Hg}$ and $\text{Hg}_2\text{Cl}_2$, all immersed in a $\text{KCl}$ solution of concentration $c\text{ M}$. As a cathode, it is represented as:

$$
\text{Cl}^-(c\text{ M}) \mid \text{Hg}_2\text{Cl}_2(s) \mid \text{Hg}(l) \mid \text{Pt}(s)
$$

**Two-Step Cathode Reaction:**
The overall cathode reduction reaction has a standard reduction potential of **$E^\circ = +0.27\text{ V}$**:

$$
\text{Hg}_2\text{Cl}_2(s) + 2e^- \longrightarrow 2\text{Hg}(l) + 2\text{Cl}^-(aq) \quad E^\circ = +0.27\text{ V}
$$

This reduction takes place in two steps:
1. Solid calomel dissolves slightly into mercurous and chloride ions: $\text{Hg}_2\text{Cl}_2(s) \longrightarrow \text{Hg}_2^{2+}(aq) + 2\text{Cl}^-(aq)$
2. Mercurous ions gain electrons to form liquid mercury: $\text{Hg}_2^{2+}(aq) + 2e^- \longrightarrow 2\text{Hg}(l)$

**Dependence on $[\text{Cl}^-]$:**
Applying the Nernst equation at $298\text{ K}$ ($n = 2$), the potential of the calomel electrode is governed by $[\text{Cl}^-]$:

$$
E_{\text{Cl}^-/\text{Hg}_2\text{Cl}_2/\text{Hg}} = E^\circ_{\text{Cl}^-/\text{Hg}_2\text{Cl}_2/\text{Hg}} - \frac{0.059}{2}\log[\text{Cl}^-]^2
$$

Because $E^\circ$ is fixed and $[\text{Cl}^-]$ is held constant by the $\text{KCl}$ solution, the calomel electrode maintains a very steady potential.

---

## Electromotive Force (EMF) or Cell Voltage

When two half-cells are connected to form a galvanic cell, the difference between their electrode potentials creates an electrical driving force that pushes electrons from the anode to the cathode. This potential difference is called the **electromotive force (EMF)** or **cell voltage ($E_{\text{cell}}$)**.

![Labeled diagram of a zinc-copper galvanic cell with a salt bridge and voltmeter](assets/galvanic-cell-labeled.webp)
*Figure: A Zn-Cu galvanic cell showing oxidation at the zinc anode, reduction at the copper cathode, and electron flow driven by the cell EMF.*

Remember that by IUPAC convention, both electrodes are usually given in terms of their **reduction potentials**. Since the cathode undergoes reduction and the anode undergoes oxidation (the reverse of reduction), the cell EMF is the reduction potential of the cathode minus the reduction potential of the anode. Using $E_{\text{oxi}} = -E_{\text{red}}$, we get three equivalent ways to write $E_{\text{cell}}$:

$$
E_{\text{cell}} = E_{\text{red}}(\text{cathode}) - E_{\text{red}}(\text{anode}) = E_{\text{oxi}}(\text{anode}) - E_{\text{oxi}}(\text{cathode}) = E_{\text{oxi}}(\text{anode}) + E_{\text{red}}(\text{cathode})
$$

**Spontaneity Rule:**
- If $E_{\text{cell}} > 0$ (positive), the overall redox reaction is **spontaneous (feasible)** in the forward direction.
- If $E_{\text{cell}} < 0$ (negative), the reaction is **non-spontaneous** as written.

---

## Progressive Worked Examples

### Example 1: Calculating Standard Cell EMF from Reduction Potentials

**Idea / Strategy:** Identify which half-cell is the anode (oxidation) and which is the cathode (reduction), then apply $E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode})$.

A galvanic cell (Daniell cell) is constructed using a zinc electrode in $1\text{ M }\text{Zn}^{2+}$ and a copper electrode in $1\text{ M }\text{Cu}^{2+}$ at $298\text{ K}$. Given $E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0.76\text{ V}$ and $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0.34\text{ V}$, calculate $E^\circ_{\text{cell}}$ and state whether the reaction is spontaneous.

**Step 1: Assign Anode and Cathode**
In the Daniell cell, $\text{Cu}^{2+}/\text{Cu}$ has the higher (more positive) reduction potential ($+0.34\text{ V} > -0.76\text{ V}$), so $\text{Cu}$ acts as the **cathode** (reduction) and $\text{Zn}$ acts as the **anode** (oxidation).

**Step 2: Apply the EMF Formula**

$$
E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode})
$$

$$
E^\circ_{\text{cell}} = (+0.34\text{ V}) - (-0.76\text{ V}) = +1.10\text{ V}
$$

**Step 3: Check Spontaneity**
Since $E^\circ_{\text{cell}} = +1.10\text{ V} > 0$, the cell reaction $\text{Zn}(s) + \text{Cu}^{2+}(aq) \to \text{Zn}^{2+}(aq) + \text{Cu}(s)$ is **spontaneous**.

---

### Example 2: Using Mixed Oxidation and Reduction Potentials

**Idea / Strategy:** Convert any given oxidation potential to a reduction potential (by flipping its sign) before subtracting, or use $E_{\text{cell}} = E_{\text{oxi}}(\text{anode}) + E_{\text{red}}(\text{cathode})$ directly.

For the reaction $\text{Fe}(s) + \text{Cu}^{2+}(aq) \to \text{Fe}^{2+}(aq) + \text{Cu}(s)$ at standard conditions, you are given $E^\circ(\text{Fe}/\text{Fe}^{2+}) = +0.44\text{ V}$ and $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0.34\text{ V}$. Find $E^\circ_{\text{cell}}$.

**Step 1: Identify the Given Potential Types**
- $\text{Fe}/\text{Fe}^{2+}$ represents $\text{Fe} \to \text{Fe}^{2+} + 2e^-$, which is an **oxidation potential**: $E^\circ_{\text{oxi}}(\text{anode}) = +0.44\text{ V}$.
- $\text{Cu}^{2+}/\text{Cu}$ represents $\text{Cu}^{2+} + 2e^- \to \text{Cu}$, which is a **reduction potential**: $E^\circ_{\text{red}}(\text{cathode}) = +0.34\text{ V}$.

**Step 2: Calculate $E^\circ_{\text{cell}}$**
Using $E^\circ_{\text{cell}} = E^\circ_{\text{oxi}}(\text{anode}) + E^\circ_{\text{red}}(\text{cathode})$:

$$
E^\circ_{\text{cell}} = (+0.44\text{ V}) + (+0.34\text{ V}) = +0.78\text{ V}
$$

*(Alternatively, converting $\text{Fe}$ to SRP gives $E^\circ_{\text{Fe}^{2+}/\text{Fe}} = -0.44\text{ V}$, and $0.34 - (-0.44) = +0.78\text{ V}$.)*

---

### Example 3: Potential of a Reference Electrode with Varying $[\text{Cl}^-]$

**Idea / Strategy:** Use the Nernst dependence of the $\text{Ag}$–$\text{AgCl}$ electrode on $[\text{Cl}^-]$ at $298\text{ K}$.

Calculate the reduction potential of an $\text{Ag}$–$\text{AgCl}$ electrode immersed in a $0.1\text{ M }\text{KCl}$ solution at $298\text{ K}$, given $E^\circ_{\text{Cl}^-/\text{AgCl}/\text{Ag}} = +0.22\text{ V}$.

**Step 1: Write the Electrode Equilibrium and Formula**
The reduction reaction is $\text{AgCl}(s) + e^- \to \text{Ag}(s) + \text{Cl}^-(aq)$, with $n = 1$ and $[\text{Cl}^-] = 0.1\text{ M} = 10^{-1}\text{ M}$.

$$
E_{\text{Cl}^-/\text{AgCl}/\text{Ag}} = E^\circ_{\text{Cl}^-/\text{AgCl}/\text{Ag}} - \frac{0.0591}{1}\log[\text{Cl}^-]
$$

**Step 2: Substitute Values and Solve**

$$
E = 0.22 - 0.0591 \log(10^{-1}) = 0.22 - 0.0591(-1) = 0.22 + 0.0591 = +0.2791\text{ V}
$$

Notice that lowering $[\text{Cl}^-]$ below $1\text{ M}$ makes the reduction potential *more positive* because fewer $\text{Cl}^-$ ions in solution favor the forward reduction $\text{AgCl}(s) + e^- \to \text{Ag}(s) + \text{Cl}^-(aq)$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Cell EMF (using SRP)** | $E_{\text{cell}} = E_{\text{red}}(\text{cathode}) - E_{\text{red}}(\text{anode})$ | Cell voltage in Volts ($\text{V}$) |
| **Cell EMF (using SOP)** | $E_{\text{cell}} = E_{\text{oxi}}(\text{anode}) - E_{\text{oxi}}(\text{cathode})$ | Cell voltage in Volts ($\text{V}$) |
| **Cell EMF (mixed)** | $E_{\text{cell}} = E_{\text{oxi}}(\text{anode}) + E_{\text{red}}(\text{cathode})$ | Sum of anode SOP and cathode SRP ($\text{V}$) |
| **SHE Standard Potential** | $E^\circ_{\text{H}^+/\text{H}_2} = E^\circ_{\text{H}_2/\text{H}^+} = 0\text{ V}$ | Exact at all temperatures ($1\text{ M }\text{H}^+$, $1\text{ bar }\text{H}_2$) |
| **$\text{Ag}$–$\text{AgCl}$ Potential ($298\text{ K}$)** | $E = E^\circ - \frac{0.0591}{1}\log[\text{Cl}^-]$ | Reduction potential in $\text{V}$ ($n = 1$) |
| **Calomel Potential ($298\text{ K}$)** | $E = E^\circ - \frac{0.059}{2}\log[\text{Cl}^-]^2$ | Reduction potential in $\text{V}$; $E^\circ = +0.27\text{ V}$ ($n = 2$) |

---

## Common Mistakes and JEE Traps

1. **Assuming SHE is always $0\text{ V}$ even when $[\text{H}^+] \neq 1\text{ M}$ or $P_{\text{H}_2} \neq 1\text{ bar}$**
   - **Wrong:** Setting $E_{\text{H}^+/\text{H}_2} = 0\text{ V}$ in a cell where $\text{pH} = 6$.
   - **Right:** Only $E^\circ_{\text{H}^+/\text{H}_2} = 0\text{ V}$ under standard conditions ($1\text{ M }\text{H}^+$, $1\text{ bar }\text{H}_2$). Under non-standard conditions, $E_{\text{H}^+/\text{H}_2} \neq 0$ and must be found using the Nernst equation.

2. **Subtracting an oxidation potential from a reduction potential directly**
   - **Wrong:** Computing $E_{\text{cell}} = E_{\text{red}}(\text{cathode}) - E_{\text{oxi}}(\text{anode})$.
   - **Right:** Check the notation! If you have $E_{\text{oxi}}(\text{anode})$ and $E_{\text{red}}(\text{cathode})$, you **add** them: $E_{\text{cell}} = E_{\text{oxi}}(\text{anode}) + E_{\text{red}}(\text{cathode})$. Only subtract when both are reduction potentials (or both are oxidation potentials).

3. **Misreading the sign of $E^\circ$ when $\text{Zn}$ is coupled with SHE**
   - **Wrong:** Seeing $E^\circ_{\text{cell}} = 0.76\text{ V}$ for $\text{Zn} \parallel \text{SHE}$ and reporting $E^\circ(\text{Zn}^{2+}/\text{Zn}) = +0.76\text{ V}$.
   - **Right:** Since $\text{Zn}$ acts as the anode and SHE acts as the cathode, $0.76 = 0 - E^\circ(\text{Zn}^{2+}/\text{Zn})$, so the standard **reduction** potential is $E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0.76\text{ V}$.

4. **Using $n = 1$ instead of $n = 2$ for the Calomel electrode**
   - **Wrong:** Writing $E = E^\circ - 0.059\log[\text{Cl}^-]^2$ without dividing by $2$.
   - **Right:** The calomel reaction $\text{Hg}_2\text{Cl}_2(s) + 2e^- \to 2\text{Hg}(l) + 2\text{Cl}^-(aq)$ involves $2$ electrons, so the prefactor is $\frac{0.059}{2}$ multiplying $\log[\text{Cl}^-]^2$ (which mathematically simplifies to $0.059\log[\text{Cl}^-]$).

---

## Quick Check (Try It Yourself)

**Question 1:** A student writes a cell using a Nickel electrode ($E^\circ_{\text{Ni}^{2+}/\text{Ni}} = -0.25\text{ V}$) and a Cadmium electrode ($E^\circ_{\text{Cd}^{2+}/\text{Cd}} = -0.40\text{ V}$). Which metal acts as the cathode in a spontaneous galvanic cell, and what is $E^\circ_{\text{cell}}$?

<details>
<summary>Show Answer & Explanation</summary>

Nickel acts as the **cathode** and $E^\circ_{\text{cell}} = +0.15\text{ V}$.

Because $-0.25\text{ V} > -0.40\text{ V}$, $\text{Ni}^{2+}/\text{Ni}$ has the higher standard reduction potential and undergoes reduction at the cathode, while $\text{Cd}$ undergoes oxidation at the anode:

$$
E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode}) = (-0.25\text{ V}) - (-0.40\text{ V}) = +0.15\text{ V}
$$

</details>

**Question 2:** Why is it impossible to measure the absolute potential of a single half-cell, such as a copper rod in $\text{CuSO}_4$ solution?

<details>
<summary>Show Answer & Explanation</summary>

Electrode potential is the potential difference between two surfaces: the solid metal electrode and the layer of solvated ions in the solution. It is impossible to measure this absolute potential because we cannot connect a voltmeter wire directly to the solvated ion surface without introducing a second metal–solution interface. Therefore, we can only measure the potential difference relative to a reference electrode.

</details>

**Question 3:** Write the two-step anode reaction for the $\text{Ag}$–$\text{AgCl}$ electrode and state what happens to its reduction potential if the concentration of $\text{KCl}$ is increased from $0.1\text{ M}$ to $1.0\text{ M}$.

<details>
<summary>Show Answer & Explanation</summary>

At the anode, $\text{Ag}(s) + \text{Cl}^-(aq) \longrightarrow \text{AgCl}(s) + e^-$ occurs in two steps:
1. $\text{Ag}(s) \longrightarrow \text{Ag}^+(aq) + e^-$
2. $\text{Ag}^+(aq) + \text{Cl}^-(aq) \longrightarrow \text{AgCl}(s)$

From $E = E^\circ - \frac{0.0591}{1}\log[\text{Cl}^-]$, increasing $[\text{Cl}^-]$ from $0.1\text{ M}$ to $1.0\text{ M}$ makes $\log[\text{Cl}^-]$ increase from $-1$ to $0$, so the reduction potential **decreases** (from $E^\circ + 0.0591\text{ V}$ down to $E^\circ$).

</details>

