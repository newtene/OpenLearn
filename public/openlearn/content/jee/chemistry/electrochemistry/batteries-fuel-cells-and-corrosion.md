## Introduction

Every time you start a car, check the time on a wristwatch, or watch a spacecraft launch, you are relying on controlled redox reactions packaged into compact devices. At the same time, an uncontrolled redox reaction rusting quietly destroys bridges, pipelines, and ships every day. Both processes obey the exact same electrochemical laws you have already seen for galvanic cells.

Think of a battery as a "canned" galvanic cell: instead of two bulky glass beakers connected by a salt bridge on a lab bench, the anode, cathode, and electrolyte are packed tightly into a sealed container. A fuel cell takes this one step further by acting like an engine you continuously feed in fuel and oxygen, and it continuously outputs electricity without running down. Corrosion, by contrast, is an accidental galvanic cell that forms on a wet metal surface and slowly eats the metal away.

**Prerequisites:** Before starting, you should be comfortable with oxidation and reduction half-reactions, standard reduction potentials ($E^\circ$), and calculating cell EMF using $E_{\text{cell}} = E_{\text{cathode}} - E_{\text{anode}}$.

---

## Classification of Commercial Batteries

A practical commercial battery is an electrochemical cell (or a series of cells) in which oxidising and reducing agents are brought together in a controlled way to generate electrical energy. For a redox reaction to be useful as a commercial battery, the device must be reasonably light and compact, and its voltage should not vary appreciably during use.

```mermaid
flowchart TD
    A[Commercial Batteries] --> B[Primary Cells: Non-rechargeable]
    A --> C[Secondary Cells: Rechargeable]
    B --> D[Dry Cell / Leclanche Cell ~1.5 V]
    B --> E[Mercury Cell ~1.35 V]
    C --> F[Lead Storage Battery]
    C --> G[Nickel-Cadmium Cell]
```

Commercial cells fall into two broad categories based on whether their reactions can be reversed by an external current:

| Feature | Primary Cells | Secondary Cells |
| :--- | :--- | :--- |
| Reusability | Reaction occurs only once; becomes dead over time and cannot be reused | Can be recharged by passing current in the opposite direction |
| Cycle life | Single discharge cycle | Undergoes a large number of discharging and charging cycles |
| Examples | Dry cell (Leclanche cell), Mercury cell | Lead storage battery, Nickel-cadmium cell |

---

## Primary Batteries (Non-Rechargeable)

Primary batteries are designed for single-use convenience. Once the reactants are consumed, the cell cannot be restored by applying an external voltage.

### Dry Cell (Leclanche Cell)

The dry cell is a compact form of the Leclanche cell, commonly used in torches, clocks, and remote controls. Despite its name, it is not completely dry it contains a moist paste so ions can still move between electrodes.

![Cross-sectional diagram of a zinc-carbon dry cell showing the zinc anode, carbon rod cathode, and electrolyte paste.](assets/dry-cell.webp)
*Figure: Internal construction of a zinc-carbon dry cell (Leclanche cell).*

- **Anode:** A zinc container that acts as both the outer casing and the negative electrode.
- **Cathode:** A central graphite (carbon) rod surrounded by powdered manganese dioxide ($\text{MnO}_2$) and carbon.
- **Electrolyte:** A moist paste of ammonium chloride ($\text{NH}_4\text{Cl}$) and zinc chloride ($\text{ZnCl}_2$) filling the space between the electrodes.

When the cell delivers current, zinc atoms at the outer container lose electrons and enter the paste as $\text{Zn}^{2+}$ ions, while $\text{MnO}_2$ at the cathode accepts those electrons. In the cathode reaction, manganese is reduced from the $+4$ oxidation state in $\text{MnO}_2$ to the $+3$ oxidation state in $\text{MnO(OH)}$.

**Anode (Oxidation):**

$$
\text{Zn(s)} \longrightarrow \text{Zn}^{2+}\text{(aq)} + 2\text{e}^-
$$

**Cathode (Reduction):**

$$
\text{MnO}_2\text{(s)} + \text{NH}_4^+\text{(aq)} + \text{e}^- \longrightarrow \text{MnO(OH)(s)} + \text{NH}_3\text{(aq)}
$$

Notice that ammonia ($\text{NH}_3$) is produced at the cathode. If $\text{NH}_3$ escaped as a gas, pressure would build up inside the sealed cell and rupture it. Instead, ammonia combines with $\text{Zn}^{2+}$ ions from the anode to form the stable tetraamminezinc(II) complex ion:

$$
\text{Zn}^{2+}\text{(aq)} + 4\text{NH}_3\text{(aq)} \longrightarrow [\text{Zn(NH}_3)_4]^{2+}\text{(aq)}
$$

A standard dry cell provides a potential of nearly $1.5\text{ V}$. Because the concentrations of ions in the paste change as the cell discharges, its voltage gradually drops over its lifetime.

### Mercury Cell

For delicate, low-current devices like hearing aids and watches, a steady voltage is essential. The mercury cell delivers this stability using an alkaline paste electrolyte.

- **Anode:** Zinc-mercury amalgam, $\text{Zn(Hg)}$.
- **Cathode:** A paste of mercury(II) oxide ($\text{HgO}$) and carbon.
- **Electrolyte:** A moist paste of potassium hydroxide ($\text{KOH}$) and zinc oxide ($\text{ZnO}$).

**Anode (Oxidation):**

$$
\text{Zn(Hg)} + 2\text{OH}^-\text{(aq)} \longrightarrow \text{ZnO(s)} + \text{H}_2\text{O(l)} + 2\text{e}^-
$$

**Cathode (Reduction):**

$$
\text{HgO(s)} + \text{H}_2\text{O(l)} + 2\text{e}^- \longrightarrow \text{Hg(l)} + 2\text{OH}^-\text{(aq)}
$$

Adding the two half-reactions cancels both $\text{OH}^-$ and $\text{H}_2\text{O}$, giving the overall cell reaction:

$$
\text{Zn(Hg)} + \text{HgO(s)} \longrightarrow \text{ZnO(s)} + \text{Hg(l)}
$$

The mercury cell maintains an approximately constant potential of $1.35\text{ V}$ throughout its entire life. Why does the voltage stay flat? Because the overall reaction involves only pure solids and liquids there is **no ion in solution** whose concentration changes during discharge, so the Nernst equation potential remains steady until the reactants run out.

---

## Secondary Batteries (Rechargeable)

Unlike primary cells, a secondary cell can be recharged by passing an electric current through it in the opposite direction. During recharging, the external power source forces the non-spontaneous reverse reaction, regenerating the original anode and cathode materials.

### Lead Storage Battery

The lead storage battery is the workhorse secondary cell used in automobiles and home inverters.

![Schematic diagram of a lead-acid storage battery cell during discharge and charge.](assets/lead-acid-battery.webp)
*Figure: Schematic of a lead storage battery showing discharge and recharge processes.*

- **Anode:** Lead grids packed with spongy lead ($\text{Pb}$).
- **Cathode:** Lead grids packed with lead dioxide ($\text{PbO}_2$).
- **Electrolyte:** A $38\%$ aqueous solution of sulphuric acid ($\text{H}_2\text{SO}_4$).

When the battery is **discharging** (in use), both electrodes react with sulphate ions from the electrolyte to form solid lead(II) sulphate ($\text{PbSO}_4$) on the plates:

**Anode (Oxidation):**

$$
\text{Pb(s)} + \text{SO}_4^{2-}\text{(aq)} \longrightarrow \text{PbSO}_4\text{(s)} + 2\text{e}^-
$$

**Cathode (Reduction):**

$$
\text{PbO}_2\text{(s)} + \text{SO}_4^{2-}\text{(aq)} + 4\text{H}^+\text{(aq)} + 2\text{e}^- \longrightarrow \text{PbSO}_4\text{(s)} + 2\text{H}_2\text{O(l)}
$$

**Overall Discharge Reaction:**

$$
\text{Pb(s)} + \text{PbO}_2\text{(s)} + 2\text{H}_2\text{SO}_4\text{(aq)} \longrightarrow 2\text{PbSO}_4\text{(s)} + 2\text{H}_2\text{O(l)}
$$

Notice that $\text{H}_2\text{SO}_4$ is consumed and water is produced during discharge, so the density of the acid solution decreases. When the battery is **recharged**, the reaction is reversed: $\text{PbSO}_4\text{(s)}$ on the anode is converted back into $\text{Pb(s)}$, and $\text{PbSO}_4\text{(s)}$ on the cathode is converted back into $\text{PbO}_2\text{(s)}$, restoring the $\text{H}_2\text{SO}_4$ concentration.

### Nickel-Cadmium Cell

The nickel-cadmium (Ni-Cd) cell is another important rechargeable battery. It has a longer service life than the lead storage battery, though it is more expensive to manufacture.

Inside the cylindrical casing, the electrodes are rolled together in a **jelly-roll arrangement** separated by a layer soaked in moist sodium hydroxide ($\text{NaOH}$) or potassium hydroxide ($\text{KOH}$).

**Overall Discharge Reaction:**

$$
\text{Cd(s)} + 2\text{Ni(OH)}_3\text{(s)} \longrightarrow \text{CdO(s)} + 2\text{Ni(OH)}_2\text{(s)} + \text{H}_2\text{O(l)}
$$

---

## Fuel Cells

Conventional thermal power plants burn fossil fuels (coal, gas, or oil) to boil water into high-pressure steam, which then spins a turbine to generate electricity. This multi-step conversion is a major source of pollution and achieves an efficiency of only about $40\%$.

A **fuel cell** is a galvanic cell designed to convert the energy of combustion of fuels such as hydrogen ($\text{H}_2$), methane ($\text{CH}_4$), or methanol ($\text{CH}_3\text{OH}$) directly into electrical energy. Unlike a battery that stores a fixed amount of reactants inside, a fuel cell receives reactants continuously at the electrodes and removes products continuously from the electrolyte compartment.

### Hydrogen-Oxygen Fuel Cell

One of the most successful designs is the $\text{H}_2\text{–O}_2$ fuel cell, famously used to provide electrical power in the Apollo space programme. As an added bonus, the water vapour produced by the cell was condensed and added to the astronauts' drinking water supply.

![Diagram of an alkaline hydrogen-oxygen fuel cell showing hydrogen and oxygen inlets, electrodes, electrolyte, and water outlet.](assets/h2-o2-fuel-cell.webp)
*Figure: Working principle of an alkaline hydrogen-oxygen fuel cell.*

- **Electrodes:** Porous carbon electrodes containing finely divided platinum ($\text{Pt}$) or palladium ($\text{Pd}$) catalysts to increase the rate of electrode reactions.
- **Electrolyte:** Concentrated aqueous sodium hydroxide ($\text{NaOH}$) solution.

Hydrogen gas is bubbled through the anode and oxygen gas through the cathode:

**Anode (Oxidation):**

$$
2\text{H}_2\text{(g)} + 4\text{OH}^-\text{(aq)} \longrightarrow 4\text{H}_2\text{O(l)} + 4\text{e}^-
$$

**Cathode (Reduction):**

$$
\text{O}_2\text{(g)} + 2\text{H}_2\text{O(l)} + 4\text{e}^- \longrightarrow 4\text{OH}^-\text{(aq)}
$$

**Overall Reaction:**

$$
2\text{H}_2\text{(g)} + \text{O}_2\text{(g)} \longrightarrow 2\text{H}_2\text{O(l)}
$$

Fuel cells run continuously as long as reactants are supplied, operate without pollution, and produce electricity with an efficiency of about $70\%$ nearly double that of thermal power plants.

---

## Corrosion: The Unwanted Galvanic Cell

Corrosion slowly coats metallic surfaces with oxides or other salts of the metal. Everyday examples include the rusting of iron, the tarnishing of silver, and the green coating that forms on copper and bronze. Corrosion causes enormous economic loss and structural damage to buildings, bridges, and ships.

![Electrochemical diagram showing anodic oxidation of iron and cathodic reduction of oxygen in water during rusting.](assets/iron-corrosion.webp)
*Figure: Electrochemical mechanism of iron corrosion (rusting) in the presence of water and oxygen.*

### Mechanism of Rusting of Iron

Rusting of iron occurs in the presence of both **water and air** and behaves essentially as an electrochemical cell set up on the iron surface:

1. **Anodic spot:** At one region on the iron object, iron is oxidised to $\text{Fe}^{2+}$ ions:

$$
\text{Anode: } 2\text{Fe(s)} \longrightarrow 2\text{Fe}^{2+}\text{(aq)} + 4\text{e}^- \quad (E^\circ_{\text{Fe}^{2+}/\text{Fe}} = -0.44\text{ V})
$$

2. **Cathodic spot:** The released electrons travel through the metallic iron to another spot on the surface, where they reduce dissolved oxygen in the presence of $\text{H}^+$ ions. These $\text{H}^+$ ions come from carbonic acid ($\text{H}_2\text{CO}_3$), formed when atmospheric $\text{CO}_2$ dissolves in water, or from other dissolved acidic oxides:

$$
\text{Cathode: } \text{O}_2\text{(g)} + 4\text{H}^+\text{(aq)} + 4\text{e}^- \longrightarrow 2\text{H}_2\text{O(l)} \quad (E^\circ_{\text{H}^+|\text{O}_2|\text{H}_2\text{O}} = 1.23\text{ V})
$$

3. **Overall electrochemical reaction:** Combining the two half-reactions gives a strongly spontaneous cell:

$$
2\text{Fe(s)} + \text{O}_2\text{(g)} + 4\text{H}^+\text{(aq)} \longrightarrow 2\text{Fe}^{2+}\text{(aq)} + 2\text{H}_2\text{O(l)}
$$

$$
E_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = 1.23\text{ V} - (-0.44\text{ V}) = 1.67\text{ V}
$$

4. **Formation of rust:** The $\text{Fe}^{2+}$ ions are further oxidised by atmospheric oxygen to $\text{Fe}^{3+}$ ions, which precipitate out as rust hydrated ferric oxide ($\text{Fe}_2\text{O}_3 \cdot x\text{H}_2\text{O}$) while regenerating $\text{H}^+$ ions that keep the corrosion cycle going.

### Methods of Preventing Corrosion

Preventing corrosion saves money and prevents catastrophic failures such as bridge collapses. Three main strategies are used:

| Prevention Method | How It Works | Examples |
| :--- | :--- | :--- |
| Barrier protection | Blocks the metal surface from contacting air and moisture | Covering with paint or chemicals such as bisphenol |
| Metallic surface coating | Covers the iron with another metal that is inert or reacts to protect it | Coating with tin ($\text{Sn}$) or zinc ($\text{Zn}$) |
| Sacrificial electrode (cathodic protection) | Connects iron to a more reactive metal that corrodes preferentially | Connecting a block of magnesium ($\text{Mg}$) or zinc ($\text{Zn}$) |

---

## Progressive Worked Examples

### Example 1: Energy Output from a Lead Storage Battery

During the discharge of a lead storage battery, the reaction is:

$$
\text{PbO}_2\text{(s)} + \text{Pb(s)} + 4\text{H}^+\text{(aq)} + 2\text{SO}_4^{2-}\text{(aq)} \longrightarrow 2\text{PbSO}_4\text{(s)} + 2\text{H}_2\text{O(l)} \quad (E^\circ = 2.01\text{ V})
$$

Calculate the electrical energy (in $\text{kJ}$) obtained when $0.014\text{ mol}$ of lead ($\text{Pb}$) is consumed, assuming a constant concentration of $10\text{ M}$ $\text{H}_2\text{SO}_4$. (Given: $\log 2 = 0.3$, $F = 96500\text{ C mol}^{-1}$.)

**Idea / Strategy:** First use the Nernst equation to find the operating cell potential $E$ at $10\text{ M}$ $\text{H}_2\text{SO}_4$, then compute the electrical energy delivered using $W = qE = n_{\text{mol}} \cdot n F E$.

**Step 1: Find ion concentrations from $10\text{ M}$ $\text{H}_2\text{SO}_4$.**
Each mole of $\text{H}_2\text{SO}_4$ provides $2\text{ mol}$ of $\text{H}^+$ and $1\text{ mol}$ of $\text{SO}_4^{2-}$:

$$
[\text{H}^+] = 20\text{ M}, \quad [\text{SO}_4^{2-}] = 10\text{ M}
$$

**Step 2: Apply the Nernst equation ($n = 2$ electrons transferred per mol of $\text{Pb}$).**

$$
E = E^\circ - \frac{0.059}{n} \log \frac{1}{[\text{H}^+]^4 [\text{SO}_4^{2-}]^2}
$$

$$
E = 2.01 - \frac{0.059}{2} \log \frac{1}{(20)^4 (10)^2}
$$

Since $(20)^4 (10)^2 = (2^4 \times 10^4) \times 10^2 = 2^4 \times 10^6$:

$$
\log \frac{1}{2^4 \times 10^6} = -(4 \log 2 + 6) = -(4 \times 0.3 + 6) = -7.2
$$

$$
E = 2.01 - \frac{0.059}{2}(-7.2) = 2.01 + 0.2124 \approx 2.22\text{ V}
$$

**Step 3: Calculate the total electrical energy ($qE$).**
For $0.014\text{ mol}$ of $\text{Pb}$ consumed ($2\text{ mol}$ of electrons per mole of $\text{Pb}$):

$$
\text{Energy} = qE = (2 \times 0.014 \times 96500\text{ C}) \times 2.22\text{ V} = 5998.44\text{ J} \approx 6000\text{ J} = 6\text{ kJ}
$$

### Example 2: Connecting a Silver Block to a Buried Iron Pipe

Consider the following standard reduction potentials:

$$
\text{Fe}^{2+} + 2\text{e}^- \longrightarrow \text{Fe} \quad (E^\circ = -0.41\text{ V})
$$

$$
\text{Ag}^+ + \text{e}^- \longrightarrow \text{Ag} \quad (E^\circ = +0.80\text{ V})
$$

$$
\text{O}_2 + 2\text{H}_2\text{O} + 4\text{e}^- \longrightarrow 4\text{OH}^- \quad (E^\circ = +0.40\text{ V})
$$

What happens if a block of silver ($\text{Ag}$) metal is connected to a buried iron ($\text{Fe}$) pipe via a wire?

**Idea / Strategy:** Compare the reduction potentials of all available species to identify which metal is oxidised (anode) and which species is actually present to be reduced (cathode). Remember that a sacrificial electrode only works if it is *more* easily oxidised (lower $E^\circ_{\text{red}}$) than iron.

**Step 1: Compare the tendency to oxidise between $\text{Fe}$ and $\text{Ag}$.**
Since $E^\circ_{\text{Fe}^{2+}/\text{Fe}} = -0.41\text{ V}$ is much lower than $E^\circ_{\text{Ag}^+/\text{Ag}} = +0.80\text{ V}$, iron has a far stronger tendency to lose electrons than silver. Therefore, **the iron pipe corrodes** (acts as the anode), not the silver block.

**Step 2: Identify the cathodic reduction reaction.**
Can $\text{Ag}^+$ ions be reduced? No the silver block is solid $\text{Ag}$ metal, so there are no $\text{Ag}^+$ ions in the soil water to be reduced. Instead, dissolved oxygen ($\text{O}_2$) in the moist soil is reduced at the surface of the iron pipe ($\text{O}_2 + 2\text{H}_2\text{O} + 4\text{e}^- \to 4\text{OH}^-$).

**Step 3: Check for electron flow in the wire.**
Because both oxidation of $\text{Fe}$ and reduction of $\text{O}_2$ occur directly on the surface of the iron pipe, **no current is produced in the wire** connecting the silver block to the pipe.

---

## Quick Formula Summary

| Quantity / Cell | Key Equation / Value | Meaning / Notes |
| :--- | :--- | :--- |
| Dry cell potential | $E_{\text{cell}} \approx 1.5\text{ V}$ | Drops over time as ion concentrations change |
| Mercury cell overall reaction | $\text{Zn(Hg)} + \text{HgO(s)} \longrightarrow \text{ZnO(s)} + \text{Hg(l)}$ | Constant $1.35\text{ V}$ (no ions in solution change concentration) |
| Lead storage discharge | $\text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \longrightarrow 2\text{PbSO}_4 + 2\text{H}_2\text{O}$ | $38\%$ $\text{H}_2\text{SO}_4$; reversed on charging |
| Ni-Cd discharge | $\text{Cd} + 2\text{Ni(OH)}_3 \longrightarrow \text{CdO} + 2\text{Ni(OH)}_2 + \text{H}_2\text{O}$ | Jelly-roll design with moist $\text{NaOH}$ or $\text{KOH}$ |
| $\text{H}_2\text{–O}_2$ fuel cell | $2\text{H}_2\text{(g)} + \text{O}_2\text{(g)} \longrightarrow 2\text{H}_2\text{O(l)}$ | $\sim 70\%$ efficiency; $\text{Pt/Pd}$ catalyst in conc. $\text{NaOH}$ |
| Iron rusting cell EMF | $E_{\text{cell}} = E^\circ_{\text{O}_2/\text{H}_2\text{O}} - E^\circ_{\text{Fe}^{2+}/\text{Fe}} = 1.67\text{ V}$ | Forms $\text{Fe}_2\text{O}_3 \cdot x\text{H}_2\text{O}$ in presence of air and water |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Thinking ammonia gas builds up and bursts a dry cell during normal operation.
   **Right:** Ammonia produced at the cathode reacts with $\text{Zn}^{2+}$ from the anode to form the complex ion $[\text{Zn(NH}_3)_4]^{2+}$, preventing gas liberation.
2. **Wrong:** Assuming any attached metal acts as a sacrificial anode to protect iron.
   **Right:** Only a metal with a *lower* standard reduction potential than iron (such as $\text{Mg}$ or $\text{Zn}$) sacrifices itself. A less reactive metal like $\text{Ag}$ cannot protect iron.
3. **Wrong:** Writing $\text{PbSO}_4$ only at one electrode in a lead storage battery.
   **Right:** During discharge, $\text{PbSO}_4\text{(s)}$ is formed at **both** the anode (from $\text{Pb}$) and the cathode (from $\text{PbO}_2$).
4. **Wrong:** Assuming the mercury cell voltage drops steadily like a dry cell.
   **Right:** The mercury cell maintains a constant $1.35\text{ V}$ because its overall reaction involves no ions in solution whose concentrations can change.

---

## Quick Check (Try It Yourself)

1. Why does a mercury cell maintain a constant voltage of $1.35\text{ V}$ throughout its lifetime, whereas a dry cell's voltage drops over time?

<details>
<summary>Show Answer & Explanation</summary>

In a mercury cell, the overall reaction is:

$$\text{Zn(Hg)} + \text{HgO(s)} \longrightarrow \text{ZnO(s)} + \text{Hg(l)}$$

Because no ions in solution are involved in the overall reaction, their concentrations do not change during the cell's lifetime, keeping the potential constant at $1.35\text{ V}$. In contrast, a dry cell's reaction involves $\text{NH}_4^+$ and $\text{Zn}^{2+}$ ions in the moist paste, whose concentrations change as the battery discharges.

</details>

2. Write the anode and cathode reactions that occur during the **charging** of a lead storage battery.

<details>
<summary>Show Answer & Explanation</summary>

During charging, the discharge reactions are reversed so that $\text{PbSO}_4\text{(s)}$ is converted back into $\text{Pb(s)}$ and $\text{PbO}_2\text{(s)}$:

At the electrode connected to the negative terminal (reduction):

$$\text{PbSO}_4\text{(s)} + 2\text{e}^- \longrightarrow \text{Pb(s)} + \text{SO}_4^{2-}\text{(aq)}$$

At the electrode connected to the positive terminal (oxidation):

$$\text{PbSO}_4\text{(s)} + 2\text{H}_2\text{O(l)} \longrightarrow \text{PbO}_2\text{(s)} + \text{SO}_4^{2-}\text{(aq)} + 4\text{H}^+\text{(aq)} + 2\text{e}^-$$

</details>

3. Which of the following metals $\text{Mg}$, $\text{Zn}$, or $\text{Ag}$ can be used as a sacrificial electrode to protect an iron pipeline from rusting, and why?

<details>
<summary>Show Answer & Explanation</summary>

$\text{Mg}$ and $\text{Zn}$ can be used as sacrificial electrodes because they are more reactive than iron (they have lower standard reduction potentials and oxidise more readily), so they corrode themselves while keeping the iron pipe intact. $\text{Ag}$ cannot protect iron because it is much less reactive ($E^\circ_{\text{Ag}^+/\text{Ag}} = +0.80\text{ V}$ vs. $E^\circ_{\text{Fe}^{2+}/\text{Fe}} = -0.44\text{ V}$).

</details>

