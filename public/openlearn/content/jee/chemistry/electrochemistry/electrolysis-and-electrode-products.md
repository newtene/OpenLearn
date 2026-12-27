# Electrolysis and Products of Electrolysis

## Introduction

Every time you charge a smartphone, admire silver-plated jewelry, or use pure copper wiring in your home, you are seeing **electrolysis** in action. While a battery (a galvanic cell) uses spontaneous chemical reactions to generate electricity, an **electrolytic cell** does the exact opposite: it forces a non-spontaneous chemical reaction to happen by pumping electrical energy into a solution or molten salt.

Think of it like pumping water uphill. Water naturally flows downhill on its own (spontaneous, like a galvanic cell), but if you connect an electric water pump, you can force water to climb to an overhead tank (non-spontaneous, like an electrolytic cell). In chemistry, an external battery acts as that "electron pump," driving ions toward electrodes where they gain or lose electrons to form new elements or compounds.

Before diving in, it helps to be comfortable with two basic ideas: oxidation is the loss of electrons, reduction is the gain of electrons, and a more positive standard reduction potential ($E^\circ$) means a stronger tendency for a species to be reduced.

---

## Principle of Electrolysis and the Electrolytic Cell

**Electrolysis** (also called electrolytic dissociation) is the process of decomposing an electrolyte by passing an electric current through it. It is carried out in an **electrolytic cell**, where **electrical energy is converted into chemical energy**.

To set up electrolysis, two suitable electrodes are immersed in a molten (fused) electrolyte or an aqueous solution of an electrolyte containing mobile ions. When an external electric potential is applied across the electrodes:

- **Cations (positively charged ions)** migrate toward the **negative electrode (cathode)**. When a cation reaches the cathode, it accepts electron(s) and becomes neutral. Because gaining electrons decreases the oxidation number, **reduction always takes place at the cathode**.
- **Anions (negatively charged ions)** migrate toward the **positive electrode (anode)**. When an anion reaches the anode, it gives up electron(s) and gets discharged. Because losing electrons increases the oxidation number, **oxidation always takes place at the anode**.

Notice the sign convention carefully: in an electrolytic cell, the **anode is positive** and the **cathode is negative** (the opposite of a galvanic cell's polarity), yet the chemical definitions remain universal oxidation at the anode, reduction at the cathode.

### Oxidation Potential, Reduction Potential, and Agent Strength

When multiple species compete to react at an electrode, their electrode potentials tell us how strongly they want to lose or gain electrons:

- **Oxidation potential ($E_{\text{ox}}$):** The tendency of an electrode/species to **lose electrons**. A greater oxidation potential means a stronger tendency to get oxidised, making the species a **stronger reducing agent (reductant)**.
- **Reduction potential ($E_{\text{red}}$):** The tendency of an electrode/species to **gain electrons**. A greater reduction potential means a stronger tendency to get reduced, making the species a **stronger oxidising agent (oxidant)**.

---

## Discharge Rules in Aqueous Solutions

In a molten salt, only one type of cation and one type of anion exist, so predicting the products is straightforward. In an **aqueous solution**, however, water itself can be both reduced (at the cathode) and oxidised (at the anode), creating a competition between the solute's ions and $\text{H}_2\text{O}$ molecules.

The guiding rule is simple: **if more than one type of ion is present at a given electrode, the species that requires the least energy is discharged first**. The minimum applied potential required to liberate an ion at an electrode is called the **discharge potential** (or **deposition potential**).

```mermaid
flowchart TD
    A["Aqueous Electrolyte at Electrodes"] --> B["At Cathode (Reduction)"]
    A --> C["At Anode (Oxidation)"]
    B --> B1{"Is the cation from s-block or Al3+?"}
    B1 -- "Yes (e.g., Na+, K+, Ca2+, Al3+)" --> B2["Water reduces instead: 2H2O + 2e- -> H2 + 2OH-"]
    B1 -- "No (moderately/least electropositive metal, e.g., Cu2+, Ag+, Pb2+, Zn2+)" --> B3["Metal cation discharges first to form metal"]
    C --> C1{"What is the anode material?"}
    C1 -- "Active / Attackable (e.g., Cu, Ag)" --> C2["Anode metal itself oxidises into cations"]
    C1 -- "Inert (Pt or Graphite)" --> C3["Anion or H2O oxidises based on discharge potential and overvoltage"]
```

### Cathode Rules in Water

1. **Most electropositive metal cations do not discharge:** Cations of **s-block metals** (such as $\text{Li}^+$, $\text{Na}^+$, $\text{K}^+$, $\text{Mg}^{2+}$, $\text{Ca}^{2+}$) and $\text{Al}^{3+}$ have very negative reduction potentials (much lower than water's $-0.83\text{ V}$). Therefore, they stay in solution and **$\text{H}_2\text{O}$ is reduced** at the cathode instead:

$$
2\text{H}_2\text{O}(l) + 2e^- \longrightarrow \text{H}_2(g) + 2\text{OH}^-(aq) \quad (E^\circ = -0.83\text{ V})
$$

2. **Moderately and least electropositive metal cations discharge first:** Cations of moderately electropositive metals ($\text{Mn}$, $\text{Co}$, $\text{Fe}$, $\text{Zn}$, etc.) and least electropositive metals ($\text{Cu}$, $\text{Hg}$, $\text{Au}$, $\text{Ag}$, $\text{Pt}$) have higher reduction potentials and **get discharged at the cathode** before water.

---

## Active vs. Inactive (Inert) Electrodes

The material of the electrodes themselves can completely change the products of electrolysis:

- **Inactive (Inert) Electrodes:** Materials such as **graphite** or **platinum ($\text{Pt}$)** conduct electrons into and out of the cell without taking part in the half-reactions. Platinum is especially favoured because it is highly conducting, chemically unreactive, and highly malleable and ductile.
- **Active (Attackable / Reactive) Electrodes:** Metal electrodes (such as $\text{Cu}$ or $\text{Ag}$) that participate directly in the half-cell reactions. Instead of anions or water being oxidised at the anode, the active metal anode itself dissolves by losing electrons.

---

## Detailed Electrolysis Examples

### 1. Electrolysis of Fused (Molten) $\text{NaCl}$

When molten $\text{NaCl}$ is electrolysed using inert electrodes, there is no water present only $\text{Na}^+$ and $\text{Cl}^-$ ions.

- **At the cathode (reduction):** $\text{Na}^+$ ions accept electrons to form liquid/solid sodium metal.

$$
\text{Na}^+ + e^- \longrightarrow \text{Na}(s)
$$

- **At the anode (oxidation):** Each $\text{Cl}^-$ ion loses an electron to form chlorine gas.

$$
\text{Cl}^- \longrightarrow \frac{1}{2}\text{Cl}_2(g) + e^-
$$

### 2. Electrolysis of Aqueous $\text{PbBr}_2$ (Inert $\text{Pt}$/Graphite Electrodes)

In aqueous $\text{PbBr}_2$, $\text{Pb}^{2+}$ (a less electropositive metal ion than $\text{H}_2\text{O}$'s reduction threshold) and $\text{Br}^-$ ions compete with water.

- **At the cathode:**

$$
\text{Pb}^{2+} + 2e^- \longrightarrow \text{Pb}(s) \quad (E^\circ_{\text{red}} = -0.126\text{ V})
$$

- **At the anode:**

$$
2\text{Br}^- \longrightarrow \text{Br}_2 + 2e^- \quad (E^\circ_{\text{ox}} = -1.08\text{ V})
$$

Adding the two half-cell potentials gives the standard cell EMF:

$$
E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) + E^\circ_{\text{ox}}(\text{anode}) = -0.126\text{ V} + (-1.08\text{ V}) = -1.206\text{ V}
$$

Because $E^\circ_{\text{cell}}$ is negative, the reaction is non-spontaneous. To drive the electrolysis, the applied external voltage must exceed $1.206\text{ V}$:

$$
E_{\text{ext}} > 1.206\text{ V}
$$

### 3. Electrolysis of Aqueous $\text{CuSO}_4$: Inert vs. Copper Electrodes

This classic pair of experiments shows why electrode choice matters.

#### Case A: Using Inert ($\text{Pt}$ or Graphite) Electrodes

At the cathode, $\text{Cu}^{2+}$ competes with $\text{H}_2\text{O}$:

$$
\text{Cu}^{2+} + 2e^- \longrightarrow \text{Cu}(s) \quad (E^\circ = +0.34\text{ V})
$$

$$
2\text{H}_2\text{O}(l) + 2e^- \longrightarrow \text{H}_2(g) + 2\text{OH}^-(aq) \quad (E^\circ = -0.83\text{ V})
$$

Since $+0.34\text{ V} > -0.83\text{ V}$, **$\text{Cu}$ is deposited at the cathode**.

At the anode, $\text{SO}_4^{2-}$ competes with $\text{H}_2\text{O}$:

$$
2\text{SO}_4^{2-} \longrightarrow \text{S}_2\text{O}_8^{2-} + 2e^- \quad (E^\circ_{\text{ox}} = -2.05\text{ V})
$$

$$
2\text{H}_2\text{O}(l) \longrightarrow \text{O}_2(g) + 4\text{H}^+ + 4e^- \quad (E^\circ_{\text{ox}} = -1.23\text{ V})
$$

Since $-1.23\text{ V} > -2.05\text{ V}$, water is oxidised much more easily, so **$\text{O}_2$ gas is evolved at the anode**.

#### Case B: Using Attackable Copper ($\text{Cu}$) Electrodes

At the **cathode**, the competition is the same, so **$\text{Cu}^{2+}$ reduces to $\text{Cu}(s)$** ($E^\circ = +0.34\text{ V}$).

At the **anode**, however, copper metal itself can now oxidise alongside $\text{SO}_4^{2-}$ and $\text{H}_2\text{O}$:

$$
\text{Cu}(s) \longrightarrow \text{Cu}^{2+} + 2e^- \quad (E^\circ_{\text{ox}} = -0.34\text{ V})
$$

$$
2\text{H}_2\text{O}(l) \longrightarrow \text{O}_2(g) + 4\text{H}^+ + 4e^- \quad (E^\circ_{\text{ox}} = -1.23\text{ V})
$$

$$
2\text{SO}_4^{2-} \longrightarrow \text{S}_2\text{O}_8^{2-} + 2e^- \quad (E^\circ_{\text{ox}} = -2.05\text{ V})
$$

Because $-0.34\text{ V}$ is the highest oxidation potential, **$\text{Cu}$ dissolves from the anode** as $\text{Cu}^{2+}$ ions while an equal amount of **$\text{Cu}$ deposits at the cathode**. As a result, the concentration of $\text{CuSO}_4$ and the **density of the solution remain constant**.

### 4. Electrolysis of Aqueous $\text{NaCl}$ and Overvoltage (Overpotential)

Using inert ($\text{Pt}$ or graphite) electrodes in concentrated aqueous $\text{NaCl}$:

- **At the cathode:** $\text{Na}^+ + e^- \rightarrow \text{Na}$ ($E^\circ = -2.71\text{ V}$) loses to $2\text{H}_2\text{O}(l) + 2e^- \rightarrow \text{H}_2(g) + 2\text{OH}^-$ ($E^\circ = -0.83\text{ V}$), so **$\text{H}_2$ gas is released at the cathode**.
- **At the anode:** $\text{Cl}^-$ and $\text{H}_2\text{O}$ compete:

$$
2\text{Cl}^- \longrightarrow \text{Cl}_2 + 2e^- \quad (E^\circ_{\text{ox}} = -1.30\text{ V})
$$

$$
2\text{H}_2\text{O}(l) \longrightarrow \text{O}_2 + 4\text{H}^+ + 4e^- \quad (E^\circ_{\text{ox}} = -1.23\text{ V})
$$

Thermodynamically, the discharge potential for $\text{O}_2$ is lower than for $\text{Cl}_2$, so $\text{O}_2$ ought to form first. Experimentally, however, **$\text{Cl}_2$ is released at the anode** instead!

Why does this happen? Electrode potentials are thermodynamic properties measured under ideal standard conditions and ignore **kinetic factors** such as the activation energy of the process or non-uniform ionic concentrations. In practice, the oxidation of water to $\text{O}_2$ has a **greater activation energy barrier**, making its rate very slow. To overcome this kinetic barrier and drive $\text{O}_2$ evolution at a practical rate, an extra potential called **overvoltage** or **overpotential** must be applied. Because of this overpotential for $\text{O}_2$, the oxidation of $\text{Cl}^-$ ions becomes kinetically faster and more feasible, so **$\text{Cl}_2$ is evolved at the anode** and **$\text{H}_2$ at the cathode**.

### 5. Electrolysis of Aqueous $\text{AgNO}_3$ with $\text{Ag}$ Electrodes

Using an impure silver anode and a pure silver cathode in aqueous $\text{AgNO}_3$:

- **At the anode:** $\text{NO}_3^-$ does not react. Comparing $\text{H}_2\text{O}$ ($E^\circ_{\text{ox}} = -1.23\text{ V}$) with silver ($E^\circ_{\text{ox}} = -0.80\text{ V}$), silver oxidises preferentially:

$$
\text{Ag}(s) \text{ (impure)} \longrightarrow \text{Ag}^+(aq) + e^- \quad (E^\circ_{\text{ox}} = -0.80\text{ V})
$$

- **At the cathode:** Comparing $\text{Ag}^+$ ($E^\circ = +0.80\text{ V}$) with $\text{H}_2\text{O}$ ($E^\circ = -0.83\text{ V}$), silver ions reduce preferentially:

$$
\text{Ag}^+(aq) + e^- \longrightarrow \text{Ag}(s) \text{ (pure)} \quad (E^\circ = +0.80\text{ V})
$$

Thus, both oxidation and reduction of $\text{Ag}$ occur, and electrical energy from the battery drives a net **mass transfer of pure $\text{Ag}$** from the impure anode to the pure cathode.

---

## Summary Table: Products of Electrolysis (Inert $\text{Pt}$ or Graphite Electrodes)

Before checking any single electrolyte, compare the cation against water's reduction ($-0.83\text{ V}$) and the anion against water's oxidation ($-1.23\text{ V}$, accounting for $\text{Cl}^-$ overvoltage in concentrated solutions). The table below summarizes the 10 standard electrolytes:

| Electrolyte | Electrode | Product at Anode | Product at Cathode |
| :--- | :--- | :--- | :--- |
| Fused (molten) $\text{NaCl}$ | $\text{Pt}$ or Graphite | $\text{Cl}_2$ | $\text{Na}$ |
| Aqueous $\text{NaCl}$ (conc.) | $\text{Pt}$ or Graphite | $\text{Cl}_2$ | $\text{H}_2$ |
| Dilute $\text{NaCl}$ | $\text{Pt}$ or Graphite | $\text{O}_2$ | $\text{H}_2$ |
| Aqueous $\text{NaOH}$ | $\text{Pt}$ or Graphite | $\text{O}_2$ | $\text{H}_2$ |
| Fused $\text{NaOH}$ | $\text{Pt}$ or Graphite | $\text{O}_2$ | $\text{Na}$ |
| Aqueous $\text{CuSO}_4$ | $\text{Pt}$ or Graphite | $\text{O}_2$ | $\text{Cu}$ |
| Dilute $\text{HCl}$ | $\text{Pt}$ or Graphite | $\text{Cl}_2$ | $\text{H}_2$ |
| Dilute $\text{H}_2\text{SO}_4$ | $\text{Pt}$ or Graphite | $\text{O}_2$ | $\text{H}_2$ |
| Aqueous $\text{AgNO}_3$ | $\text{Pt}$ or Graphite | $\text{O}_2$ | $\text{Ag}$ |
| Aqueous $\text{CH}_3\text{COONa}$ | $\text{Pt}$ or Graphite | $\text{CH}_3\text{–CH}_3 + \text{CO}_2$ | $\text{H}_2$ |

---

## Applications of Electrolysis

### 1. Electroplating

Electroplating coats a thin, uniform layer of a desired metal onto another object to protect it or improve its appearance. The setup assigns the two roles clearly:

![Diagram illustrating the principle of copper electroplating with an anode, cathode, and electrolyte](assets/copper-electroplating-principle.webp)
*Figure: Principle of electroplating: the plating metal serves as the anode and the object to be coated serves as the cathode.*

- **Anode:** The metal used for plating (e.g., $\text{Ag}$).
- **Cathode:** The object to be plated (e.g., a metallic tray).

When current flows through an electrolyte containing ions of the plating metal (such as $\text{AgNO}_3(aq)$), the anode dissolves into $\text{Ag}^+$ ions, which migrate to the cathode and deposit onto the object.

### 2. Electrorefining

Electrorefining purifies crude metals extracted from ores by transferring the pure metal across an electrolytic cell while leaving impurities behind:

![Schematic diagram of electrolytic refining of copper showing impure anode and pure cathode](assets/copper-electrorefining-svg.webp)
*Figure: Electrolytic refining: impure metal dissolves from the anode and deposits as pure metal onto the cathode.*

- **Anode:** Impure metal.
- **Cathode:** Pure metal.
- **Electrolyte:** An aqueous salt solution of the same metal (e.g., $\text{AgNO}_3(aq)$ for silver).

### 3. Electrometallurgy (Electrolytic Reduction)

Highly reactive metals that cannot be reduced easily by chemical reducing agents are extracted using electrolytic reduction. A key example is the electrolysis of $\text{NaCl}$ (from seawater) using a **mercury ($\text{Hg}$) cathode**:

- **At the anode:** Chloride ions oxidise to chlorine gas.

$$
2\text{Cl}^- \longrightarrow \text{Cl}_2(g) + 2e^-
$$

- **At the cathode:** Using a mercury cathode allows $\text{Na}^+$ ions to reduce and form a sodium amalgam ($\text{Na–Hg}$):

$$
\text{Na}^+ + e^- \xrightarrow{\text{Hg}} \text{Na–Hg}
$$

---

## Progressive Worked Examples

### Example 1: Predicting Cathode and Anode Products in Molten vs. Aqueous $\text{NaOH}$

**Idea / Strategy:** Check whether water is present. In a fused (molten) salt or base, only the ions of the compound exist; in an aqueous solution, water competes at both electrodes.

1. **Fused $\text{NaOH}$ (inert electrodes):** Only $\text{Na}^+$ and $\text{OH}^-$ ions are present.
   - At the **cathode**, $\text{Na}^+$ reduces to **$\text{Na}$**.
   - At the **anode**, $\text{OH}^-$ oxidises to **$\text{O}_2$**.
2. **Aqueous $\text{NaOH}$ (inert electrodes):** Water is present alongside $\text{Na}^+$ and $\text{OH}^-$.
   - At the **cathode**, $\text{Na}^+$ is an s-block cation and will not discharge; $\text{H}_2\text{O}$ reduces instead to give **$\text{H}_2$**.
   - At the **anode**, oxidation produces **$\text{O}_2$**.

### Example 2: Minimum External Voltage for Electrolysis of Aqueous $\text{PbBr}_2$

**Idea / Strategy:** Write the cathode reduction and anode oxidation half-reactions with their standard potentials, compute $E^\circ_{\text{cell}}$, and set $E_{\text{ext}} > |E^\circ_{\text{cell}}|$.

1. **Cathode (reduction):**

$$
\text{Pb}^{2+} + 2e^- \longrightarrow \text{Pb}(s) \quad (E^\circ_{\text{red}} = -0.126\text{ V})
$$

2. **Anode (oxidation):**

$$
2\text{Br}^- \longrightarrow \text{Br}_2 + 2e^- \quad (E^\circ_{\text{ox}} = -1.08\text{ V})
$$

3. **Cell EMF and external voltage:**

$$
E^\circ_{\text{cell}} = -0.126\text{ V} + (-1.08\text{ V}) = -1.206\text{ V}
$$

Therefore, an external potential **$E_{\text{ext}} > 1.206\text{ V}$** is required to drive the electrolysis of aqueous $\text{PbBr}_2$.

### Example 3: Choosing Electrodes for $\text{CuSO}_4$ Electrolysis

**Idea / Strategy:** Compare the oxidation potential of the anode material against $\text{H}_2\text{O}$ ($-1.23\text{ V}$) and $\text{SO}_4^{2-}$ ($-2.05\text{ V}$).

1. **Cathode:** In both setups, $\text{Cu}^{2+}$ ($E^\circ = +0.34\text{ V}$) discharges ahead of $\text{H}_2\text{O}$ ($E^\circ = -0.83\text{ V}$), depositing **$\text{Cu}$**.
2. **Anode with $\text{Pt}$ electrodes:** $\text{Pt}$ is inert, so $\text{H}_2\text{O}$ ($E^\circ_{\text{ox}} = -1.23\text{ V}$) oxidises ahead of $\text{SO}_4^{2-}$ ($E^\circ_{\text{ox}} = -2.05\text{ V}$), liberating **$\text{O}_2$**.
3. **Anode with $\text{Cu}$ electrodes:** $\text{Cu}$ is an active electrode with $E^\circ_{\text{ox}} = -0.34\text{ V}$, which is higher than $-1.23\text{ V}$. Therefore, **$\text{Cu}$ oxidises to $\text{Cu}^{2+}$**, keeping the $\text{CuSO}_4$ concentration and solution density constant.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Standard cell EMF | $E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) + E^\circ_{\text{ox}}(\text{anode})$ | Minimum thermodynamic voltage magnitude needed for electrolysis (Volts, $\text{V}$) |
| Minimum applied voltage | $E_{\text{ext}} > \|E^\circ_{\text{cell}}\|$ | External potential required to drive a non-spontaneous electrolytic reaction ($\text{V}$) |
| Water reduction at cathode | $2\text{H}_2\text{O}(l) + 2e^- \rightarrow \text{H}_2(g) + 2\text{OH}^-(aq)$ | Competes with cations; standard reduction potential $E^\circ = -0.83\text{ V}$ |
| Water oxidation at anode | $2\text{H}_2\text{O}(l) \rightarrow \text{O}_2(g) + 4\text{H}^+ + 4e^-$ | Competes with anions; standard oxidation potential $E^\circ_{\text{ox}} = -1.23\text{ V}$ |

---

## Common Mistakes and JEE Traps

1. **Confusing electrolytic cell polarity with galvanic cell polarity:**
   - **Wrong:** Thinking the cathode is always positive and the anode is always negative.
   - **Right:** In an electrolytic cell, the **cathode is negative** (attracts cations for reduction) and the **anode is positive** (attracts anions for oxidation). Only the reaction definitions (oxidation at anode, reduction at cathode) stay the same.
2. **Discharging $\text{Na}^+$ or $\text{Al}^{3+}$ from aqueous solutions:**
   - **Wrong:** Writing $\text{Na}^+ + e^- \rightarrow \text{Na}$ at the cathode during electrolysis of aqueous $\text{NaCl}$.
   - **Right:** s-block cations and $\text{Al}^{3+}$ do not discharge from aqueous solution; **$\text{H}_2\text{O}$ reduces to $\text{H}_2 + 2\text{OH}^-$** instead. Sodium metal is obtained only from **fused** $\text{NaCl}$ (or as $\text{Na–Hg}$ using a mercury cathode).
3. **Ignoring overvoltage in concentrated aqueous $\text{NaCl}$:**
   - **Wrong:** Predicting $\text{O}_2$ at the anode in concentrated $\text{NaCl}(aq)$ solely because $E^\circ_{\text{ox}}(\text{H}_2\text{O}) = -1.23\text{ V}$ is higher than $E^\circ_{\text{ox}}(\text{Cl}^-) = -1.30\text{ V}$.
   - **Right:** Due to the high activation energy barrier (overvoltage/overpotential) for $\text{O}_2$ evolution, **$\text{Cl}_2$ is evolved at the anode** in concentrated $\text{NaCl}(aq)$, whereas **$\text{O}_2$** is evolved in **dilute $\text{NaCl}(aq)$**.
4. **Forgetting to check whether electrodes are inert or active:**
   - **Wrong:** Assuming $\text{O}_2$ is always produced at the anode during electrolysis of $\text{CuSO}_4(aq)$ or $\text{AgNO}_3(aq)$.
   - **Right:** With inert ($\text{Pt}$/graphite) electrodes, $\text{O}_2$ is evolved; with **$\text{Cu}$ or $\text{Ag}$ electrodes**, the anode metal itself dissolves into solution.

---

## Quick Check (Try It Yourself)

1. During the electrolysis of aqueous $\text{CuSO}_4$ using copper electrodes, what happens to the mass of the cathode, the mass of the anode, and the density of the solution?

<details>
<summary>Show Answer & Explanation</summary>

The **mass of the cathode increases** (as $\text{Cu}^{2+}$ reduces to $\text{Cu}(s)$), the **mass of the anode decreases** (as $\text{Cu}(s)$ oxidises to $\text{Cu}^{2+}$), and the **density of the solution remains constant** because the rate of $\text{Cu}^{2+}$ entering the solution at the anode equals the rate of $\text{Cu}^{2+}$ leaving at the cathode.

</details>

2. Predict the products at the anode and cathode when **aqueous $\text{CH}_3\text{COONa}$** is electrolysed using platinum electrodes.

<details>
<summary>Show Answer & Explanation</summary>

At the **anode**, acetate ions oxidise to produce **ethane ($\text{CH}_3\text{–CH}_3$) and $\text{CO}_2$**. At the **cathode**, $\text{Na}^+$ (an s-block cation) does not discharge, so water reduces to liberate **$\text{H}_2$** gas.

</details>

3. Why is **$\text{Cl}_2$** rather than **$\text{O}_2$** evolved at the anode during the electrolysis of concentrated aqueous $\text{NaCl}$, even though the standard oxidation potential of $\text{H}_2\text{O}$ ($-1.23\text{ V}$) is less negative than that of $\text{Cl}^-$ ($-1.30\text{ V}$)?

<details>
<summary>Show Answer & Explanation</summary>

The oxidation of water to $\text{O}_2$ has a **greater activation energy barrier**, making the reaction kinetically very slow. An extra potential called **overvoltage (or overpotential)** is required to liberate $\text{O}_2$ at a noticeable rate, which makes the oxidation of $\text{Cl}^-$ ions faster and feasible so that **$\text{Cl}_2$** is evolved at the anode.

</details>

