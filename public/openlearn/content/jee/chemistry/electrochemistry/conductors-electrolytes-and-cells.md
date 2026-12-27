## Introduction

Every time you unlock your phone, start a car, or wear a wristwatch, you are relying on **electrochemistry** the branch of chemistry that studies the electrical properties of electrolyte solutions and the inter-relation between chemical phenomena and electrical energy. In simple terms, electrochemistry explains how a chemical reaction can produce electricity (like a battery) and how electricity can force a chemical reaction to happen (like electroplating or charging a phone).

Think of an electrochemical system like a busy highway toll plaza. In a metal wire, tiny cars (electrons) zip down open lanes without changing the road itself. In a salt-water solution, however, heavy delivery trucks (ions) physically move through the liquid, carrying cargo and changing what happens at each end of the road. Understanding who carries the charge and what happens when they arrive is the key to mastering this chapter.

Before diving in, it helps to be comfortable with two basic ideas:
- **Redox reactions**: Oxidation is the loss of electrons, and reduction is the gain of electrons.
- **Ions in solution**: Ionic compounds split into positively charged cations and negatively charged anions when dissolved in water or melted.

---

## Classification of Electric Conductors

Before we build a cell or battery, we need materials that can actually carry an electric current. Not all conductors move electricity in the same way. Depending on *what* moves inside the material, electric conductors are divided into two main classes.

```mermaid
flowchart TD
    A[Electric Conductors] --> B[Metallic Conductors]
    A --> C[Electrolytic Conductors / Electrolytes]
    B --> B1[Charge carriers: Free electrons]
    B --> B2[Examples: Cu, Ag, Fe, Al, graphite, alloys]
    C --> C1[Charge carriers: Ions in aqueous or fused state]
    C --> C2[Strong Electrolytes: alpha = 1]
    C --> C3[Weak Electrolytes: alpha << 1]
```

### Metallic Conductors

**Metallic conductors** are substances that conduct electric current by the movement of **free electrons** without undergoing any chemical change. When you plug in a copper lamp cord, electrons drift through the metal lattice, but the copper wire remains pure copper no new chemical substance is formed.

Examples of metallic conductors include:
- **Metals**: Copper ($\text{Cu}$), Silver ($\text{Ag}$), Iron ($\text{Fe}$), Aluminium ($\text{Al}$), etc.
- **Non-metals**: Graphite (an allotrope of carbon that has delocalized electrons).
- **Alloys**: Mixtures of metals used in wiring and heating elements.

### Electrolytic Conductors (Electrolytes)

**Electrolytic conductors** (or **electrolytes**) are substances whose **aqueous solution** conducts electric current and which are **chemically decomposed** by the passage of direct current (DC). Unlike metals, electrolytes do not have a sea of free electrons; instead, conduction takes place by the movement of **ions** (cations and anions).

Electrolytes also conduct electricity in the **fused (molten) state** and undergo decomposition when electric current passes through them. For example, solid table salt ($\text{NaCl}$) does not conduct electricity because its ions are locked in a crystal lattice, but molten $\text{NaCl}$ or aqueous $\text{NaCl}$ conducts electricity freely because its $\text{Na}^+$ and $\text{Cl}^-$ ions are mobile.

### Strong vs. Weak Electrolytes

Not all electrolytes break apart into ions to the same extent. Intuitively, if you dissolve a spoonful of salt in water, every formula unit splits into ions, creating a crowded highway of charge carriers. If you dissolve vinegar (acetic acid), most molecules stay intact, leaving only a few ions to carry current.

1. **Strong Electrolytes**:
   Electrolytes that are **completely ionized** in aqueous solution or in their molten state are called strong electrolytes. Because they produce a large number of ions, their aqueous solutions are **strongly conducting**.
   - **Degree of dissociation ($\alpha$)**: $\alpha = 1$ (always) $\Rightarrow$ more ions $\Rightarrow$ highly conducting.
   - **Examples**: All salts (such as $\text{NaCl}$, $\text{KCl}$, $\text{CuSO}_4$, $\text{ZnSO}_4$), strong acids (such as $\text{HCl}$, $\text{H}_2\text{SO}_4$, $\text{HNO}_3$), and strong bases (such as $\text{NaOH}$, $\text{KOH}$).

2. **Weak Electrolytes**:
   Electrolytes that are **not completely ionized** in aqueous solution are called weak electrolytes. Their aqueous solutions are **weakly conducting**.
   - **Degree of dissociation ($\alpha$)**: $\alpha \ll 1 \Rightarrow$ fewer ions $\Rightarrow$ weakly conducting.
   - **Examples**: Organic acids such as acetic acid ($\text{CH}_3\text{COOH}$) and hydrocyanic acid ($\text{HCN}$) **except** alkyl sulphonic acids ($\text{RSO}_3\text{H}$), which behave as strong electrolytes and organic bases such as **amines** and **aniline**.
   - **Ostwald's Dilution Law Note**: Ostwald's dilution law is applicable **only** to weak electrolytes. According to this law, the degree of dissociation ($\alpha$) of a weak electrolyte **increases on dilution** (adding more water shifts the ionization equilibrium forward, producing more ions from the undissociated molecules).

---

## Metallic Conduction vs. Electrolytic Conduction

Why does a metal wire heat up and carry current *worse* when it gets hot, whereas a salt solution carries current *better* when warmed? In a metal, hotter atoms vibrate more violently and scatter the moving electrons, increasing resistance. In an electrolyte, higher temperature gives ions more kinetic energy and lowers the viscosity of the solvent, letting ions zip through faster and *decreasing* resistance.

| Feature | Metallic Conduction | Electrolytic Conduction |
| :--- | :--- | :--- |
| **Charge carriers** | Free electrons | Ions (cations and anions) |
| **Chemical change** | Takes place without decomposition of the substance | Substance undergoes chemical decomposition |
| **Transfer of matter** | No transfer of matter takes place | Transfer of matter takes place (ions physically migrate) |
| **Effect of temperature on resistance** | Resistance increases with an increase in temperature | Resistance decreases with an increase in temperature |
| **Effect of temperature on conduction** | Conduction decreases with an increase in temperature | Conduction increases with an increase in temperature |

---

## Types of Electrochemical Cells

An **electrochemical cell** is a device that converts **chemical energy into electrical energy**, or **vice versa**. Depending on which direction the energy flows, electrochemical cells are classified into two types:

| Property | Galvanic Cell (or Voltaic Cell) | Electrolytic Cell |
| :--- | :--- | :--- |
| **Energy conversion** | Chemical energy $\rightarrow$ Electrical energy | Electrical energy $\rightarrow$ Chemical energy |
| **Spontaneity of reaction** | A **spontaneous** redox reaction generates an electric current or EMF | An external electric current drives a **non-spontaneous** reaction |
| **Common example** | Daniell cell ($\text{Zn}$–$\text{Cu}$ cell), batteries | Electrolysis of molten $\text{NaCl}$ or aqueous $\text{CuSO}_4$ |

In a **Galvanic cell** (or **Voltaic cell**), the overall chemical reaction is a spontaneous redox reaction split into two separate **half-cells**: an **anodic half-cell** where **oxidation** occurs, and a **cathodic half-cell** where **reduction** occurs.

---

## The Daniell Cell: Construction and Working Principle

### Construction of a Galvanic Cell

A classic Galvanic cell like the **Daniell cell** consists of:
- **Two half-cells**: Each half-cell has a beaker containing a metal strip (**electrode**) dipped into an aqueous solution of its own salt.
- **External circuit**: The two metal electrodes are connected by a conducting metallic wire (often with a voltmeter or ammeter in between).
- **Internal circuit**: The two aqueous solutions are connected by an inverted U-shaped tube called a **salt bridge**.

![Labeled diagram of a zinc-copper galvanic cell showing anode, cathode, salt bridge, and electron flow](assets/galvanic-cell-labeled.webp)
*Figure: Schematic of a zinc-copper Galvanic (Daniell) cell showing the two half-cells, external wire, and salt bridge.*

In the Daniell cell specifically:
- A **zinc ($\text{Zn}$) rod** immersed in **$\text{ZnSO}_4$ solution** behaves as the **anode** (placed on the left-hand side, LHS).
- A **copper ($\text{Cu}$) rod** immersed in **$\text{CuSO}_4$ solution** behaves as the **cathode** (placed on the right-hand side, RHS).

### How the Anode Works (Zinc Half-Cell)

When the $\text{Zn}$ rod is placed in $\text{ZnSO}_4$ solution, zinc atoms on the surface of the rod have a natural tendency to enter the solution phase as $\text{Zn}^{2+}$ ions, leaving their two valence electrons behind on the metal rod.

$$
\text{Zn(s)} \rightleftharpoons \text{Zn}^{2+}\text{(aq)} + 2e^-
$$

As more $\text{Zn}^{2+}$ ions enter the solution, the rod accumulates negative charge (electrons). Soon, this negative charge on the rod attracts the positive $\text{Zn}^{2+}$ ions back, preventing extra zinc ions from dissolving into the solution (the immediate layer around the rod becomes saturated with $\text{Zn}^{2+}$ ions).

Very soon, a **dynamic equilibrium** is established:
- The negatively charged $\text{Zn}$ rod is surrounded by a concentrated layer of positively charged $\text{Zn}^{2+}$ ions in the solution.
- This forms an **electrical double layer** that behaves like a **cylindrical capacitor** at the electrode surface.
- The resulting potential difference between the metal rod and the solution is called the **electrode potential**.

Key properties of the Daniell cell **anode**:
- **Oxidation** takes place here (release of electrons).
- It develops **negative polarity** (acts as the negative terminal).
- Its oxidation potential is represented as $E_{\text{Zn(s)}/\text{Zn}^{2+}\text{(aq)}}$ and its reduction potential as $E_{\text{Zn}^{2+}\text{(aq)}/\text{Zn(s)}}$.

### How the Cathode Works (Copper Half-Cell)

When the $\text{Cu}$ rod is placed in $\text{CuSO}_4$ solution, the opposite tendency dominates: $\text{Cu}^{2+}$ ions from the solution shed their solvating water molecules, move onto the metal rod, and accept two electrons from the rod to deposit as neutral copper atoms.

$$
\text{Cu}^{2+}\text{(aq)} + 2e^- \rightleftharpoons \text{Cu(s)}
$$

Because electrons are pulled off the copper rod, the rod develops a **deficiency of electrons** (a net positive charge). Extra negative charge (anions such as $\text{SO}_4^{2-}$) in the solution gathers around this positively charged rod, once again establishing a **dynamic equilibrium** and forming an **electrical double layer** (**cylindrical capacitor**).

Key properties of the Daniell cell **cathode**:
- **Reduction** takes place here (gain of electrons).
- It acts as a **sink of electrons**.
- It develops **positive polarity** (acts as the positive terminal).
- Its reduction potential is represented as $E_{\text{Cu}^{2+}\text{(aq)}/\text{Cu(s)}}$.

### Overall Cell Process and Current Flow

When the external wire and salt bridge are connected, electrons flow spontaneously from the **anode ($\text{Zn}$ rod)** to the **cathode ($\text{Cu}$ rod)** through the external wire. Conventional electric current ($I$) flows in the opposite direction, from cathode to anode.

Adding the two half-cell reactions gives the **overall cell reaction**:

$$
\text{Zn(s)} + \text{Cu}^{2+}\text{(aq)} \rightarrow \text{Cu(s)} + \text{Zn}^{2+}\text{(aq)}
$$

As the cell operates, $\text{Zn}$ dissolves as $\text{Zn}^{2+}$ (increasing $[\text{Zn}^{2+}]$) and $\text{Cu}^{2+}$ plates out as $\text{Cu}$ (decreasing $[\text{Cu}^{2+}]$). Consequently, the cell's electrode potential **keeps decreasing with time** as the driving tendency of the cell reaction drops, until eventually the cell attains equilibrium and stops delivering current.

---

## The Salt Bridge

Imagine running the Daniell cell without a salt bridge. Within a split second, the zinc beaker would become overly positive (flooded with new $\text{Zn}^{2+}$ ions) and the copper beaker would become overly negative (left with excess $\text{SO}_4^{2-}$ ions). That charge buildup would immediately stop electrons from flowing.

![Diagram of a Daniell cell using a KNO3 salt bridge to maintain electrical neutrality](assets/daniell-cell-kno3-salt-bridge.webp)
*Figure: A Daniell cell with a potassium nitrate (KNO3) salt bridge maintaining electrical neutrality between the zinc and copper half-cells.*

A **salt bridge** solves this problem. It is an inverted **U-shaped tube** filled with a semi-solid paste of **agar-agar** or **gelatin** permeated with an **inert electrolyte** (such as $\text{KCl}$, $\text{KNO}_3$, or $\text{NH}_4\text{Cl}$), sealed at both mouths with porous plugs.

### Functions of a Salt Bridge

1. **Completes the electrical circuit**: It connects the solutions of the two half-cells internally so charge can flow continuously.
2. **Maintains electrical neutrality**: It supplies inert anions (e.g., $\text{Cl}^-$ or $\text{NO}_3^-$) to the anodic compartment to balance excess $\text{Zn}^{2+}$, and inert cations (e.g., $\text{K}^+$ or $\text{NH}_4^+$) to the cathodic compartment to balance excess $\text{SO}_4^{2-}$.
3. **Prevents mechanical mixing**: The agar-agar/gelatin gel prevents the two electrolytic solutions from physically pouring into and mixing with each other.
4. **Minimises liquid junction potential**: When two different electrolyte solutions touch directly, a potential difference called the **liquid junction potential** arises at their boundary due to unequal ion diffusion speeds. The salt bridge removes or minimises this effect by providing appropriate, balanced migration of ions.

If the salt bridge is removed from a working Galvanic cell, the **voltage drops to zero** and the cell stops working immediately.

### Characteristics of the Electrolyte Used in a Salt Bridge

To work properly, the electrolyte chosen for a salt bridge must satisfy three conditions:
1. **Inertness**: The electrolyte must be chemically inert.
2. **Equal ionic mobility**: The cations and anions of the electrolyte should have **almost equal ionic mobility (or velocity)** (for example, $\text{K}^+$ and $\text{NO}_3^-$, or $\text{K}^+$ and $\text{Cl}^-$), ensuring simultaneous neutralization of both chambers.
3. **No interference**: The ions of the electrolyte must **not react** with the ions in either half-cell solution, and must **not be oxidized or reduced** at the electrodes.

---

## IUPAC Representation of Galvanic Cells

Drawing a full beaker-and-wire diagram every time we discuss a battery would be tedious. Chemists use a compact, standardized **IUPAC cell notation** instead.

The rules are straightforward:
1. **Anode on the LHS**: Write the oxidation half-cell (anode) on the left-hand side.
2. **Cathode on the RHS**: Write the reduction half-cell (cathode) on the right-hand side.
3. **Phase boundaries ($|$)**: Use a single vertical line ($|$) to separate an electrode from its electrolyte solution (or different phases).
4. **Salt bridge ($\parallel$)**: Use two vertical parallel lines ($\parallel$) between the anode and cathode to represent the salt bridge.

For the **Daniell cell**:

$$
\text{Zn(s)} \mid \text{Zn}^{2+}\text{(aq)} \parallel \text{Cu}^{2+}\text{(aq)} \mid \text{Cu(s)}
$$

For the cell reaction $\text{H}_2\text{(g)} + \text{Cu}^{2+}\text{(aq)} \rightarrow 2\text{H}^+\text{(aq)} + \text{Cu(s)}$, hydrogen gas cannot act as a solid wire by itself, so an inert platinum ($\text{Pt}$) electrode is used on the anode side:

$$
\text{Pt} \mid \text{H}_2\text{(g)} \mid \text{H}^+\text{(aq)} \parallel \text{Cu}^{2+}\text{(aq)} \mid \text{Cu(s)}
$$

---

## Worked Examples

### Example 1: Classifying Conductors and Electrolytes

Classify each of the following as a **metallic conductor**, **strong electrolyte**, or **weak electrolyte**:
(a) Graphite, (b) Aqueous $\text{CH}_3\text{COOH}$, (c) Molten $\text{KCl}$, (d) Aqueous $\text{RSO}_3\text{H}$ (alkyl sulphonic acid), (e) Aniline in water.

**Idea / Strategy:** Identify whether conduction happens via free electrons (metallic) or ions (electrolytic), then check whether the electrolyte ionizes completely ($\alpha = 1$) or partially ($\alpha \ll 1$).

- **(a) Graphite**: Conducts electricity via free (delocalized) electrons without chemical decomposition $\rightarrow$ **Metallic conductor**.
- **(b) Aqueous $\text{CH}_3\text{COOH}$**: An organic acid that is only partially ionized in water ($\alpha \ll 1$) $\rightarrow$ **Weak electrolyte**.
- **(c) Molten $\text{KCl}$**: A salt in the fused state; it is completely ionized ($\alpha = 1$) and decomposes upon passing DC current $\rightarrow$ **Strong electrolyte**.
- **(d) Aqueous $\text{RSO}_3\text{H}$**: Although it is an organic acid, alkyl sulphonic acids are the explicit exception to weak organic acids and ionize completely $\rightarrow$ **Strong electrolyte**.
- **(e) Aniline in water**: An organic base (aromatic amine) that is only partially ionized ($\alpha \ll 1$) $\rightarrow$ **Weak electrolyte**.

### Example 2: Identifying Anode, Cathode, and Electron Flow

In a Daniell cell, a student connects a $\text{Zn}$ strip dipped in $\text{ZnSO}_4\text{(aq)}$ to a $\text{Cu}$ strip dipped in $\text{CuSO}_4\text{(aq)}$ using a wire and a $\text{KNO}_3$ salt bridge. Identify:
(a) Which electrode loses mass and why,
(b) The direction of electron flow and conventional current in the external wire, and
(c) Which ion from the salt bridge migrates into the $\text{ZnSO}_4$ beaker.

**Idea / Strategy:** Trace the spontaneous redox reaction $\text{Zn(s)} + \text{Cu}^{2+}\text{(aq)} \rightarrow \text{Zn}^{2+}\text{(aq)} + \text{Cu(s)}$ from anode (oxidation, negative terminal) to cathode (reduction, positive terminal).

1. **Mass change**: At the **anode** ($\text{Zn}$ rod), oxidation occurs:
   

$$
\text{Zn(s)} \rightarrow \text{Zn}^{2+}\text{(aq)} + 2e^-
$$

   Because solid $\text{Zn}$ atoms enter the solution as $\text{Zn}^{2+}$ ions, the **$\text{Zn}$ electrode loses mass**.
2. **Electron and current flow**: Electrons released at the negative anode ($\text{Zn}$) travel through the external wire to the positive cathode ($\text{Cu}$). Conventional current ($I$) flows in the opposite direction, from **$\text{Cu}$ to $\text{Zn}$**.
3. **Salt bridge ion migration**: As $\text{Zn}^{2+}$ builds up in the anodic beaker, negatively charged **$\text{NO}_3^-$ ions** from the $\text{KNO}_3$ salt bridge migrate into the $\text{ZnSO}_4$ solution to maintain electrical neutrality.

### Example 3: Writing IUPAC Cell Notation from a Reaction

Write the IUPAC cell representation for a Galvanic cell in which the overall spontaneous reaction is:

$$
\text{H}_2\text{(g)} + \text{Cu}^{2+}\text{(aq)} \rightarrow 2\text{H}^+\text{(aq)} + \text{Cu(s)}
$$

**Idea / Strategy:** Separate the overall equation into oxidation (anode, LHS) and reduction (cathode, RHS) half-reactions, include an inert $\text{Pt}$ electrode for the gas phase, and join the half-cells with $\parallel$.

1. **Identify oxidation (Anode, LHS)**:
   $\text{H}_2\text{(g)}$ is oxidized to $\text{H}^+\text{(aq)}$:
   

$$
\text{H}_2\text{(g)} \rightarrow 2\text{H}^+\text{(aq)} + 2e^-
$$

   Since $\text{H}_2$ is a gas, an inert platinum ($\text{Pt}$) electrode is needed to make electrical contact:
   $\text{Pt} \mid \text{H}_2\text{(g)} \mid \text{H}^+\text{(aq)}$.
2. **Identify reduction (Cathode, RHS)**:
   $\text{Cu}^{2+}\text{(aq)}$ is reduced to $\text{Cu(s)}$:
   

$$
\text{Cu}^{2+}\text{(aq)} + 2e^- \rightarrow \text{Cu(s)}
$$

   Cathode representation: $\text{Cu}^{2+}\text{(aq)} \mid \text{Cu(s)}$.
3. **Combine with salt bridge ($\parallel$)**:

$$
\text{Pt} \mid \text{H}_2\text{(g)} \mid \text{H}^+\text{(aq)} \parallel \text{Cu}^{2+}\text{(aq)} \mid \text{Cu(s)}
$$

---

## Quick Formula Summary

| Quantity / Concept | Expression / Rule | Meaning / Context |
| :--- | :--- | :--- |
| **Strong electrolyte dissociation** | $\alpha = 1$ | Complete ionization in aqueous or molten state; high conductivity |
| **Weak electrolyte dissociation** | $\alpha \ll 1$ | Partial ionization; $\alpha$ increases on dilution (Ostwald's dilution law) |
| **Daniell cell anode reaction** | $\text{Zn(s)} \rightarrow \text{Zn}^{2+}\text{(aq)} + 2e^-$ | Oxidation at negative terminal (LHS) |
| **Daniell cell cathode reaction** | $\text{Cu}^{2+}\text{(aq)} + 2e^- \rightarrow \text{Cu(s)}$ | Reduction at positive terminal (RHS) |
| **Daniell cell overall reaction** | $\text{Zn(s)} + \text{Cu}^{2+}\text{(aq)} \rightarrow \text{Cu(s)} + \text{Zn}^{2+}\text{(aq)}$ | Spontaneous redox reaction converting chemical to electrical energy |
| **IUPAC Galvanic cell notation** | $\text{Anode} \mid \text{Anolyte} \parallel \text{Catholyte} \mid \text{Cathode}$ | Anode on LHS, cathode on RHS, $\parallel$ denotes salt bridge |

---

## Common Mistakes and JEE Traps

1. **Trap 1: Treating all organic acids as weak electrolytes**
   - **Wrong**: Assuming every organic acid has $\alpha \ll 1$.
   - **Right**: Organic acids like $\text{CH}_3\text{COOH}$ and $\text{HCN}$ are weak electrolytes, **except** alkyl sulphonic acids ($\text{RSO}_3\text{H}$), which are strong electrolytes.

2. **Trap 2: Confusing temperature effects on metallic vs. electrolytic conduction**
   - **Wrong**: Thinking higher temperature always increases conductivity for all conductors.
   - **Right**: Increasing temperature **increases** resistance (decreases conduction) in **metallic conductors**, but **decreases** resistance (increases conduction) in **electrolytic conductors**.

3. **Trap 3: Mixing up anode/cathode polarity in Galvanic vs. Electrolytic cells**
   - **Wrong**: Memorizing "anode is always positive" or "anode is always negative."
   - **Right**: Oxidation **always** occurs at the anode and reduction **always** occurs at the cathode. In a **Galvanic cell**, the anode is the **negative** terminal and the cathode is the **positive** terminal. (In an electrolytic cell connected to an external battery, the signs are reversed.)

4. **Trap 4: Forgetting why the salt bridge must use an inert electrolyte with equal ion mobilities**
   - **Wrong**: Thinking any soluble salt (like $\text{Na}_2\text{SO}_4$ or $\text{AgNO}_3$) works in any salt bridge.
   - **Right**: The salt bridge electrolyte must be inert, must not react with the cell's ions, and its cation and anion must have **almost equal ionic mobility** (like $\text{K}^+$ and $\text{NO}_3^-$, or $\text{K}^+$ and $\text{Cl}^-$) to maintain simultaneous electrical neutrality and minimise liquid junction potential.

---

## Quick Check (Try It Yourself)

1. A metallic copper wire and an aqueous $\text{CuSO}_4$ solution are both heated from $25^\circ\text{C}$ to $50^\circ\text{C}$. How does the electrical conduction of each change?

<details>
<summary>Show Answer & Explanation</summary>

The conduction of the **metallic copper wire decreases** (because its resistance increases with temperature), whereas the conduction of the **aqueous $\text{CuSO}_4$ solution increases** (because the resistance of an electrolytic conductor decreases with temperature).

</details>

2. What happens to the voltage of a Daniell cell if the salt bridge is removed, and why?

<details>
<summary>Show Answer & Explanation</summary>

The **voltage drops to zero** and the cell stops working. Without the salt bridge, the internal circuit is broken and electrical neutrality cannot be maintained in the anodic and cathodic compartments.

</details>

3. Write the overall cell reaction for the Galvanic cell represented by $\text{Zn(s)} \mid \text{Zn}^{2+}\text{(aq)} \parallel \text{Cu}^{2+}\text{(aq)} \mid \text{Cu(s)}$, and identify which electrode has positive polarity.

<details>
<summary>Show Answer & Explanation</summary>

The LHS ($\text{Zn}$) is the anode (oxidation) and the RHS ($\text{Cu}$) is the cathode (reduction):

$$
\text{Zn(s)} + \text{Cu}^{2+}\text{(aq)} \rightarrow \text{Zn}^{2+}\text{(aq)} + \text{Cu(s)}
$$

In a Galvanic cell, the **cathode ($\text{Cu}$ electrode)** has **positive polarity**.

</details>

