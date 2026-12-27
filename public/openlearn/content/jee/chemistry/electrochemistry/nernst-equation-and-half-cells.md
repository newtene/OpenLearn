## Introduction

Standard electrode potentials ($E^\circ$) tell us the voltage of an electrochemical cell only under a very strict set of laboratory conditions: $1\text{ M}$ ion concentrations, $1\text{ bar}$ gas pressures, and usually $298\text{ K}$. In real-world chemistry from a discharging pacemaker battery to measuring the pH of a lake or plating metals from an industrial bath concentrations and pressures are rarely equal to $1$. As a cell operates, reactant ions are consumed and product ions build up, causing the cell voltage to change continuously until the reaction reaches equilibrium.

Think of a water tank connected by a pipe to a second tank. The initial height difference between the water levels drives the flow, just as $E^\circ$ reflects the standard driving force. As water flows from the higher tank to the lower tank, the levels shift and the pressure difference drops until both levels match and flow stops. The **Nernst equation** is the exact mathematical tool that tracks how electrode potentials and cell EMF change with concentration, pressure, and temperature.

Before diving in, make sure you are comfortable with:
- Balancing redox half-reactions and identifying the number of electrons transferred ($n$).
- Writing the reaction quotient $Q$ for a chemical reaction (excluding pure solids and pure liquids).
- Basic logarithms ($\log_{10}$) and the relationship $\text{pH} = -\log_{10}[\text{H}^+]$.
- The standard cell EMF relation: $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$ (using standard reduction potentials).

---

## Types of Half-Cells (Electrodes)

A galvanic cell is built by pairing two half-cells an anode (where oxidation occurs) and a cathode (where reduction occurs). Depending on the physical states of the species involved in the redox couple, half-cells fall into distinct categories.

### 1. Metal–Metal Ion Electrode

In the simplest half-cell, a solid metal strip $\text{M}(\text{s})$ is dipped directly into an aqueous solution containing its own cations $\text{M}^{n+}(\text{aq})$. An electrical double layer forms at the metal–solution interface, creating an electrode potential.

![Diagram of a zinc-copper galvanic cell with a salt bridge](assets/galvanic-cell.webp)
*Figure: A galvanic (Daniell) cell pairing two metal–metal ion half-cells connected by a salt bridge.*

When written as a cathode (reduction half-cell), the representation and half-reaction are:

$$
\text{M}^{n+}(\text{aq}) \mid \text{M}(\text{s})
$$

$$
\text{M}^{n+}(\text{aq}) + n\text{e}^- \longrightarrow \text{M}(\text{s})
$$

Since the concentration of a pure solid $\text{M}(\text{s})$ is taken as unity, the reaction quotient for the reduction reaction is $Q = \frac{1}{[\text{M}^{n+}]}$. Applying the Nernst equation at $298\text{ K}$ gives:

$$
E_{\text{M}^{n+}/\text{M}} = E^\circ_{\text{M}^{n+}/\text{M}} - \frac{0.059}{n} \log \frac{1}{[\text{M}^{n+}]}
$$

Notice that increasing $[\text{M}^{n+}]$ makes $\log \frac{1}{[\text{M}^{n+}]}$ more negative, which increases the reduction potential $E_{\text{M}^{n+}/\text{M}}$ exactly what Le Chatelier's principle predicts when more reactant ions push reduction forward.

### 2. Gas–Gas Ion Electrode

A gas cannot act as a solid conducting wire on its own, so an inert metal such as platinum ($\text{Pt}$) is used to adsorb the gas and conduct electrons. In a hydrogen gas electrode, $\text{H}_2$ gas at pressure $P\text{ atm}$ is bubbled over a platinum electrode immersed in an acidic solution of $\text{H}^+$ ions of molarity $c\text{ M}$.

![Diagram of a Standard Hydrogen Electrode showing H2 gas bubbling over a platinum electrode in acidic solution](assets/she-electrode.webp)
*Figure: Schematic of a Standard Hydrogen Electrode (SHE), a gas–gas ion half-cell using a platinum electrode.*

- **Anode representation:** $\text{Pt}(\text{s}) \mid \text{H}_2(P\text{ atm}) \mid \text{H}^+(c\text{ M})$
- **Cathode representation:** $\text{H}^+(c\text{ M}) \mid \text{H}_2(P\text{ atm}) \mid \text{Pt}(\text{s})$

For the cathodic (reduction) reaction involving $1\text{ mol}$ of $\text{H}^+$:

$$
\text{H}^+(\text{aq}) + \text{e}^- \longrightarrow \frac{1}{2}\text{H}_2(P\text{ atm})
$$

Here $n = 1$, and the reaction quotient includes the partial pressure of hydrogen gas raised to its stoichiometric coefficient $\frac{1}{2}$:

$$
E = E^\circ - 0.0591 \log \frac{P_{\text{H}_2}^{1/2}}{[\text{H}^+]}
$$

By IUPAC convention, the standard reduction potential of the Standard Hydrogen Electrode (SHE) is $E^\circ_{\text{H}^+/\text{H}_2} = 0\text{ V}$ at all temperatures. When $p_{\text{H}_2} = 1\text{ bar}$ (or $1\text{ atm}$), the expression simplifies directly to a linear function of pH:

$$
E = 0 - 0.0591 \log \frac{1}{[\text{H}^+]} = -0.0591\,\text{pH}
$$

### 3. Oxidation–Reduction (Redox) Electrode

Some half-cells contain the same element in two different oxidation states dissolved together in the same aqueous solution, with an inert platinum wire dipping into the mixture to transfer electrons.

- **Anode representation:** $\text{Pt}(\text{s}) \mid \text{Fe}^{2+}(\text{aq}), \text{Fe}^{3+}(\text{aq})$
- **Cathode representation:** $\text{Fe}^{3+}(\text{aq}), \text{Fe}^{2+}(\text{aq}) \mid \text{Pt}(\text{s})$

For the reduction half-reaction:

$$
\text{Fe}^{3+}(\text{aq}) + \text{e}^- \longrightarrow \text{Fe}^{2+}(\text{aq})
$$

Here $n = 1$, and both species are aqueous ions, so both appear in the reaction quotient:

$$
E = E^\circ - 0.0591 \log \frac{[\text{Fe}^{2+}]}{[\text{Fe}^{3+}]}
$$

Other common redox electrodes include dichromate–chromium(III) and permanganate–manganese(II) electrodes in acidic medium:
- $\text{Cr}_2\text{O}_7^{2-}(\text{aq}), \text{Cr}^{3+}(\text{aq}), \text{H}^+ \mid \text{Pt}$
- $\text{Pt} \mid \text{Mn}^{2+}(\text{aq}), \text{MnO}_4^-(\text{aq}), \text{H}^+$

| Electrode Type | Cathode Representation | Balanced Reduction Reaction | Nernst Equation ($298\text{ K}$) |
| :--- | :--- | :--- | :--- |
| **Metal–metal ion** | $\text{M}^{n+}(\text{aq}) \mid \text{M}(\text{s})$ | $\text{M}^{n+} + n\text{e}^- \rightarrow \text{M}(\text{s})$ | $E = E^\circ - \frac{0.059}{n}\log\frac{1}{[\text{M}^{n+}]}$ |
| **Gas–gas ion** | $\text{H}^+(c\text{ M}) \mid \text{H}_2(P\text{ atm}) \mid \text{Pt}(\text{s})$ | $\text{H}^+ + \text{e}^- \rightarrow \frac{1}{2}\text{H}_2$ | $E = -0.0591\,\text{pH}$ (at $p_{\text{H}_2} = 1\text{ bar}$) |
| **Oxidation–reduction** | $\text{Fe}^{3+}(\text{aq}), \text{Fe}^{2+}(\text{aq}) \mid \text{Pt}(\text{s})$ | $\text{Fe}^{3+} + \text{e}^- \rightarrow \text{Fe}^{2+}$ | $E = E^\circ - 0.0591\log\frac{[\text{Fe}^{2+}]}{[\text{Fe}^{3+}]}$ |

*(Note: Another specialized type, the **metal–metal insoluble salt–salt anion electrode** such as the calomel electrode $\text{Cl}^-(c\text{ M}) \mid \text{Hg}_2\text{Cl}_2(\text{s}) \mid \text{Hg}(\text{l}) \mid \text{Pt}(\text{s})$, is frequently used as a secondary reference electrode, as we will see in Example 5.)*

---

## Derivation of the Nernst Equation

Why does concentration affect voltage? The bridge between chemical concentrations and electrical potential is **Gibbs free energy** ($\Delta G$). During a spontaneous electrochemical process, the decrease in Gibbs free energy equals the maximum useful electrical work done by the cell:

$$
\Delta G = -nFE_{\text{cell}} \quad \text{and} \quad \Delta G^\circ = -nFE^\circ_{\text{cell}}
$$

From chemical thermodynamics, for any general reversible reaction

$$
a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}
$$

the Gibbs free energy change under non-standard conditions is related to the standard Gibbs free energy change by:

$$
\Delta G = \Delta G^\circ + RT \ln Q
$$

where $Q$ is the reaction quotient. Substituting $\Delta G = -nFE$ and $\Delta G^\circ = -nFE^\circ$ into this relation gives:

$$
-nFE = -nFE^\circ + RT \ln Q
$$

Dividing every term by $-nF$:

$$
E_{\text{cell}} = E^\circ - \frac{RT}{nF} \ln Q
$$

Converting the natural logarithm ($\ln$) to base-10 logarithm ($\log_{10}$) using $\ln x = 2.303 \log x$:

$$
E_{\text{cell}} = E^\circ - \frac{2.303 RT}{nF} \log Q
$$

where:
- $E^\circ$ = standard electrode or cell potential ($\text{V}$)
- $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ (universal gas constant)
- $T$ = absolute temperature ($\text{K}$)
- $F = 96500\text{ C mol}^{-1}$ (Faraday constant, the charge of $1\text{ mol}$ of electrons)
- $n$ = number of moles of electrons gained or lost in the balanced equation
- $Q$ = reaction quotient

At $T = 298\text{ K}$ ($25^\circ\text{C}$), the pre-factor $\frac{2.303RT}{F}$ evaluates to a handy constant:

$$
\frac{2.303 \times 8.314 \times 298}{96500} \approx 0.059\text{ V} \quad (\text{also written as } 0.0591\text{ V})
$$

Thus, at $298\text{ K}$:

$$
E_{\text{cell}} = E^\circ - \frac{0.059}{n} \log Q
$$

---

## Rules for Applying the Nernst Equation

To avoid sign errors and wrong exponents, follow these rules every time you set up the Nernst equation:

1. **Write the balanced cell reaction first:** Always balance the atoms and electrons before writing $Q$ or plugging in $n$. Changing how a reaction is scaled changes both $n$ and the powers in $Q$, though $E$ itself remains unchanged.
2. **Valid for both half-cells and complete Galvanic cells:** You can apply the Nernst equation to a single electrode (writing either its reduction or oxidation half-reaction) or to the overall balanced redox reaction of a complete Galvanic cell.
3. **Exclude pure solids and liquids from $Q$:** Only aqueous ion concentrations (in $\text{mol L}^{-1}$) and gas partial pressures (in $\text{atm}$ or $\text{bar}$) appear in $Q$.

```mermaid
flowchart TD
    A[Identify the half-cell or full Galvanic cell] --> B[Write the balanced reaction and find n]
    B --> C[Determine E° from standard reduction potentials]
    C --> D[Write reaction quotient Q using aqueous ions and gases]
    D --> E["Apply E = E° - (0.059 / n) log Q at 298 K"]
```

---

## Combining Half-Cell Potentials: Why $\Delta G^\circ$ Is Additive, Not $E^\circ$

Suppose you know the standard reduction potentials for $\text{MnO}_4^- \mid \text{Mn}^{2+}$ and $\text{MnO}_2 \mid \text{Mn}^{2+}$, and you want the standard reduction potential for $\text{MnO}_4^- \mid \text{MnO}_2$. A very common mistake is to simply subtract the two $E^\circ$ values.

Why is that wrong? **Electrode potential ($E^\circ$) is an intensive property** it does not depend on how many moles of electrons are transferred, so $E^\circ$ values are **non-additive** when combining two half-reactions to form a third half-reaction with a different $n$.

In contrast, **Gibbs free energy ($\Delta G^\circ = -nFE^\circ$) is an extensive property** and is strictly **additive**. When you add or subtract two half-reactions to obtain a third half-reaction:

$$
\Delta G^\circ_3 = \Delta G^\circ_1 \pm \Delta G^\circ_2
$$

Substituting $\Delta G^\circ = -nFE^\circ$ and cancelling $-F$ from every term yields:

$$
n_3 E^\circ_3 = n_1 E^\circ_1 \pm n_2 E^\circ_2 \implies E^\circ_3 = \frac{n_1 E^\circ_1 \pm n_2 E^\circ_2}{n_3}
$$

*(Note: When combining an anode and a cathode to build a complete cell where the electrons cancel completely, $n_1 = n_2 = n_{\text{cell}}$, which is why $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$ works without explicitly writing $n$.)*

---

## Progressive Worked Examples

### Example 1: Calculating $E^\circ_{\text{cell}}$ from Non-Standard $E_{\text{cell}}$

The measured EMF at $25^\circ\text{C}$ for the cell reaction

$$
\text{Zn}(\text{s}) + \text{Cu}^{2+}(1.0\text{ M}) \longrightarrow \text{Cu}(\text{s}) + \text{Zn}^{2+}(0.1\text{ M})
$$

is $1.3\text{ V}$. Calculate $E^\circ_{\text{cell}}$ for the cell reaction.

**Idea / Strategy:** The balanced cell reaction is already given, so identify $n$ and $Q$, substitute the measured $E_{\text{cell}}$ into the Nernst equation at $298\text{ K}$, and solve for $E^\circ_{\text{cell}}$.

**Step 1: Identify $n$ and write $Q$.**
Zinc is oxidized from $0$ to $+2$, and copper is reduced from $+2$ to $0$, so $n = 2$. Excluding pure solids $\text{Zn}(\text{s})$ and $\text{Cu}(\text{s})$:

$$
Q = \frac{[\text{Zn}^{2+}(\text{aq})]}{[\text{Cu}^{2+}(\text{aq})]} = \frac{0.1}{1.0} = 0.1
$$

**Step 2: Apply the Nernst equation at $298\text{ K}$.**

$$
E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.059}{2} \log \frac{[\text{Zn}^{2+}(\text{aq})]}{[\text{Cu}^{2+}(\text{aq})]}
$$

$$
1.3 = E^\circ_{\text{cell}} - \frac{0.059}{2} \log(0.1)
$$

**Step 3: Solve for $E^\circ_{\text{cell}}$.**
Since $\log(0.1) = -1$:

$$
1.3 = E^\circ_{\text{cell}} - 0.0295(-1) = E^\circ_{\text{cell}} + 0.0295
$$

$$
E^\circ_{\text{cell}} = 1.3 - 0.0295 \approx 1.27\text{ V}
$$

---

### Example 2: Determining the pH of a Hydrogen Electrode

The EMF of a cell corresponding to the reaction

$$
\text{Zn}(\text{s}) + 2\text{H}^+(\text{aq}) \longrightarrow \text{Zn}^{2+}(0.1\text{ M}) + \text{H}_2(\text{g}, 1\text{ atm})
$$

is $0.28\text{ V}$ at $25^\circ\text{C}$. Calculate the pH of the solution at the hydrogen electrode, given $E^\circ_{\text{Zn}^{2+}|\text{Zn}} = -0.76\text{ V}$ and $E^\circ_{\text{H}^+|\text{H}_2} = 0\text{ V}$.

**Idea / Strategy:** First compute $E^\circ_{\text{cell}}$ from the standard reduction potentials, then write the Nernst equation with $P_{\text{H}_2}$ and $[\text{H}^+]$ in $Q$ to extract $-\log[\text{H}^+] = \text{pH}$.

**Step 1: Calculate $E^\circ_{\text{cell}}$.**
Here $\text{Zn}$ is oxidized (anode) and $\text{H}^+$ is reduced (cathode):

$$
E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = 0 - (-0.76) = 0.76\text{ V}
$$

**Step 2: Write the Nernst equation for $n = 2$.**

$$
E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{2} \log \frac{[\text{Zn}^{2+}] P_{\text{H}_2}}{[\text{H}^+]^2}
$$

Substitute $E_{\text{cell}} = 0.28\text{ V}$, $E^\circ_{\text{cell}} = 0.76\text{ V}$, $[\text{Zn}^{2+}] = 0.1\text{ M}$, and $P_{\text{H}_2} = 1\text{ atm}$:

$$
0.28 = 0.76 - \frac{0.0591}{2} \log \frac{0.1 \times 1}{[\text{H}^+]^2}
$$

**Step 3: Solve for $\text{pH}$.**

$$
\frac{0.0591}{2} \log \frac{0.1}{[\text{H}^+]^2} = 0.76 - 0.28 = 0.48
$$

$$
\log(0.1) - 2\log[\text{H}^+] = \frac{0.48 \times 2}{0.0591} \approx 16.244
$$

Since $\log(0.1) = -1$ and $-\log[\text{H}^+] = \text{pH}$:

$$
-1 + 2\,\text{pH} = 16.244 \implies 2\,\text{pH} = 17.244 \implies \text{pH} = 8.62
$$

---

### Example 3: Finding $n$ from Oxidation Potential Data

The half-cell oxidation potentials of a redox half-cell $\text{A}^{x+}, \text{A}^{(x+n)+} \mid \text{Pt}$ were measured as follows:

| $\%$ of reduced form ($\text{A}^{x+}$) | Cell potential ($\text{V}$) |
| :---: | :---: |
| $24.4$ | $0.101$ |
| $48.8$ | $0.115$ |

Determine the value of $n$. (Take $\frac{2.303RT}{F} = 0.06\text{ V}$, $\log_{10} 24.4 = 1.387$, $\log_{10} 75.6 = 1.878$, $\log_{10} 48.8 = 1.688$, $\log_{10} 51.2 = 1.709$.)

**Idea / Strategy:** Write the Nernst equation for the oxidation half-reaction in terms of the ratio of oxidized to reduced form, set up two equations for the two measurements, and subtract them to eliminate $E^\circ$.

**Step 1: Write the oxidation half-reaction and its Nernst equation.**

$$
\text{A}^{x+} \longrightarrow \text{A}^{(x+n)+} + n\text{e}^-
$$

$$
E = E^\circ - \frac{2.303RT}{nF} \log \frac{[\text{A}^{(x+n)+}]}{[\text{A}^{x+}]} = E^\circ - \left(\frac{0.06\text{ V}}{n}\right) \log \left(\frac{\text{oxidized form}}{\text{reduced form}}\right)
$$

**Step 2: Substitute both data points.**
- When reduced form is $24.4\%$, oxidized form is $100 - 24.4 = 75.6\%$:

$$
0.101 = E^\circ - \left(\frac{0.06}{n}\right) \log \frac{75.6}{24.4} = E^\circ - \left(\frac{0.06}{n}\right)(1.878 - 1.387) = E^\circ - \left(\frac{0.06}{n}\right)(0.491) \quad \text{--- (i)}
$$

- When reduced form is $48.8\%$, oxidized form is $100 - 48.8 = 51.2\%$:

$$
0.115 = E^\circ - \left(\frac{0.06}{n}\right) \log \frac{51.2}{48.8} = E^\circ - \left(\frac{0.06}{n}\right)(1.709 - 1.688) = E^\circ - \left(\frac{0.06}{n}\right)(0.021) \quad \text{--- (ii)}
$$

**Step 3: Subtract equation (i) from equation (ii) to eliminate $E^\circ$.**

$$
0.115 - 0.101 = \left(\frac{0.06}{n}\right)(0.491 - 0.021)
$$

$$
0.014 = \frac{0.06 \times 0.470}{n} = \frac{0.0282}{n} \implies n = \frac{0.0282}{0.014} \approx 2
$$

---

### Example 4: Combining Half-Cell Potentials via $\Delta G^\circ$ ($\text{MnO}_4^- \mid \text{MnO}_2$)

Calculate the standard electrode potential $E^\circ$ for the electrode $\text{MnO}_4^- \mid \text{MnO}_2$ in solution, given $E^\circ_{\text{MnO}_4^-|\text{Mn}^{2+}} = 1.51\text{ V}$ and $E^\circ_{\text{MnO}_2|\text{Mn}^{2+}} = 1.23\text{ V}$.

**Idea / Strategy:** Because $E^\circ$ is intensive and non-additive, convert each half-reaction into $\Delta G^\circ = -nFE^\circ$, combine the reactions algebraically, and convert back to $E^\circ$.

**Step 1: Write the balanced half-reactions and their $n$ values.**
1. $\text{MnO}_4^- + 8\text{H}^+ + 5\text{e}^- \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}$, with $n_1 = 5$, $E^\circ_1 = 1.51\text{ V}$
2. $\text{MnO}_2 + 4\text{H}^+ + 2\text{e}^- \longrightarrow \text{Mn}^{2+} + 2\text{H}_2\text{O}$, with $n_2 = 2$, $E^\circ_2 = 1.23\text{ V}$

Subtracting reaction (2) from reaction (1) gives the target reduction reaction:

$$
\text{MnO}_4^- + 4\text{H}^+ + 3\text{e}^- \longrightarrow \text{MnO}_2 + 2\text{H}_2\text{O}, \quad n_3 = 3
$$

**Step 2: Apply additivity of $\Delta G^\circ$.**

$$
\Delta G^\circ_3 = \Delta G^\circ_1 - \Delta G^\circ_2
$$

$$
-n_3 F E^\circ_3 = -n_1 F E^\circ_1 - (-n_2 F E^\circ_2)
$$

Dividing through by $-F$:

$$
3 E^\circ_3 = 5(1.51) - 2(1.23)
$$

**Step 3: Solve for $E^\circ_3$.**

$$
E^\circ = \frac{5 \times 1.51 - 2 \times 1.23}{3} = \frac{7.55 - 2.46}{3} = \frac{5.09}{3} \approx 1.70\text{ V}
$$

---

### Example 5: Finding pH Using a Normal Calomel Electrode

The cell

![Diagram of a calomel reference electrode containing mercury, calomel paste, and KCl solution](assets/calomel-electrode.webp)
*Figure: Structure of a calomel reference electrode (Hg | Hg2Cl2 | Cl-).*

$$
\text{Pt} \mid \text{H}_2(\text{g}, 1\text{ atm}) \mid \text{H}^+(\text{pH} = x) \parallel \text{Normal calomel electrode}
$$

has an EMF of $0.64\text{ V}$ at $25^\circ\text{C}$. The standard reduction potential of the normal calomel electrode is $0.28\text{ V}$. What is the pH of the solution in the anodic compartment? (Take $\frac{2.303RT}{F} = 0.06\text{ V}$ at $298\text{ K}$.)

**Idea / Strategy:** Express the reduction potential of the hydrogen electrode in terms of pH, then use $E_{\text{cell}} = E_{\text{cathode}} - E_{\text{anode}}$ to solve for pH.

**Step 1: Write the potential of the hydrogen electrode.**
At $P_{\text{H}_2} = 1\text{ atm}$ and $E^\circ_{\text{H}^+/\text{H}_2} = 0\text{ V}$:

$$
E_{\text{H}^+/\text{H}_2} = -0.06 \log \frac{1}{[\text{H}^+]} = -0.06\,\text{pH}
$$

**Step 2: Apply the cell EMF relation.**
In the cell notation, the hydrogen electrode is on the left (anode) and the normal calomel electrode is on the right (cathode, $E_{\text{cathode}} = 0.28\text{ V}$):

$$
E_{\text{cell}} = E_{\text{cathode}} - E_{\text{anode}}
$$

$$
0.64 = 0.28 - (-0.06\,\text{pH})
$$

**Step 3: Solve for pH.**

$$
0.06\,\text{pH} = 0.64 - 0.28 = 0.36 \implies \text{pH} = \frac{0.36}{0.06} = 6
$$

---

### Example 6: Pacemaker Galvanic Cell $[\text{Zn}^{2+}]$ Calculation

A disposable galvanic cell $\text{Zn} \mid \text{Zn}^{2+} \parallel \text{Sn}^{2+} \mid \text{Sn}$ is produced using $1.0\text{ mL}$ of $0.5\text{ M}$ $\text{Zn(NO}_3)_2$ and $1.0\text{ mL}$ of $0.50\text{ M}$ $\text{Sn(NO}_3)_2$. It powers a pacemaker drawing a constant current of $10^{-6}\text{ A}$ and requires at least $0.50\text{ V}$ to function. Calculate $[\text{Zn}^{2+}]$ when the cell reaches $0.5\text{ V}$ at $298\text{ K}$, given $E^\circ_{\text{Zn}^{2+}|\text{Zn}} = -0.76\text{ V}$ and $E^\circ_{\text{Sn}^{2+}|\text{Sn}} = -0.14\text{ V}$.

**Idea / Strategy:** Let $x\text{ M}$ be the change in concentration as the cell discharges. Express the concentrations at $E = 0.5\text{ V}$ in terms of $x$, plug them into the Nernst equation, and solve for $x$.

**Step 1: Write the balanced cell reaction and $E^\circ_{\text{cell}}$.**

$$
\text{Zn}(\text{s}) + \text{Sn}^{2+}(\text{aq}) \longrightarrow \text{Sn}(\text{s}) + \text{Zn}^{2+}(\text{aq}), \quad n = 2
$$

$$
E^\circ_{\text{cell}} = E^\circ_{\text{Sn}^{2+}|\text{Sn}} - E^\circ_{\text{Zn}^{2+}|\text{Zn}} = -0.14 - (-0.76) = 0.62\text{ V}
$$

**Step 2: Set up concentrations at $E = 0.5\text{ V}$.**
Both compartments have equal volumes ($1.0\text{ mL}$), so if $x\text{ M}$ of $\text{Sn}^{2+}$ is reduced, $x\text{ M}$ of $\text{Zn}^{2+}$ is formed:
- $[\text{Sn}^{2+}] = 0.5 - x$
- $[\text{Zn}^{2+}] = 0.5 + x$

**Step 3: Apply the Nernst equation and solve.**

$$
E = 0.5\text{ V} = 0.62 - \frac{0.059}{2} \log \frac{0.5 + x}{0.5 - x}
$$

$$
\log \frac{0.5 + x}{0.5 - x} = \frac{0.12 \times 2}{0.059} \approx 4
$$

$$
\frac{0.5 + x}{0.5 - x} = 10^4 \implies x \approx 0.5\text{ M}
$$

Therefore, the concentration of zinc ions is:

$$
[\text{Zn}^{2+}] = 0.5 + x \approx 1.0\text{ M}
$$

---

### Example 7: Simultaneous Deposition of $\text{A}^+$ and $\text{B}^+$

A solution contains $\text{A}^+$ and $\text{B}^+$ in such concentrations that both deposit simultaneously. If a current of $9.65\text{ A}$ was passed through $100\text{ mL}$ of the solution for $55\text{ s}$, find the final concentration of $\text{A}^+$ ions if the initial concentration of $\text{B}^+$ is $0.1\text{ M}$.
Given:
- $\text{A}^+ + \text{e}^- \longrightarrow \text{A}$, $E^\circ = -0.5\text{ V}$
- $\text{B}^+ + \text{e}^- \longrightarrow \text{B}$, $E^\circ = -0.56\text{ V}$
- $\frac{2.303RT}{F} = 0.06\text{ V}$

**Idea / Strategy:** Simultaneous deposition occurs when the reduction potentials of both cations are equal ($E_{\text{A}^+/\text{A}} = E_{\text{B}^+/\text{B}}$). Use this condition to find the constant concentration ratio $[\text{B}^+]/[\text{A}^+]$, determine the initial $[\text{A}^+]$, subtract the total moles deposited by the current, and maintain the ratio to find $[\text{A}^+]_{\text{final}}$.

**Step 1: Equate the reduction potentials to find the concentration ratio.**

$$E_{\text{A}^+/\text{A}} = E_{\text{B}^+/\text{B}}$$

$$-0.5 - \frac{0.06}{1} \log \frac{1}{[\text{A}^+]} = -0.56 - \frac{0.06}{1} \log \frac{1}{[\text{B}^+]}$$

Rearranging terms:

$$0.06 = 0.06 \log \frac{[\text{B}^+]}{[\text{A}^+]} \implies \log \frac{[\text{B}^+]}{[\text{A}^+]} = 1 \implies \frac{[\text{B}^+]}{[\text{A}^+]} = 10$$

With $[\text{B}^+]_{\text{initial}} = 0.1\text{ M}$, the initial concentration of $\text{A}^+$ is:

$$[\text{A}^+]_{\text{initial}} = \frac{0.1}{10} = 0.01\text{ M}$$

**Step 2: Calculate the total moles of electrons (and cations) deposited.**
Using Faraday's first law, the moles of electrons passed is:

$$n_e = \frac{I \times t}{F} = \frac{9.65 \times 55}{96500} = 5.5 \times 10^{-3}\text{ mol} = 5.5\text{ mmol}$$

Since both $\text{A}^+$ and $\text{B}^+$ require $1\text{ mol}$ of electrons per mole of metal deposited, a total of $5.5\text{ mmol}$ of cations ($\text{A}^+ + \text{B}^+$) are deposited.

**Step 3: Find the remaining moles and final $[\text{A}^+]$.**
In $100\text{ mL}$ ($0.1\text{ L}$):
- Initial moles of $\text{A}^+ = 0.01\text{ M} \times 0.1\text{ L} = 1.0\text{ mmol}$
- Initial moles of $\text{B}^+ = 0.1\text{ M} \times 0.1\text{ L} = 10.0\text{ mmol}$
- Total initial moles $= 1.0 + 10.0 = 11.0\text{ mmol}$

Remaining total moles of $(\text{A}^+ + \text{B}^+) = 11.0 - 5.5 = 5.5\text{ mmol}$ in $0.1\text{ L}$, giving a total remaining concentration of $0.055\text{ M}$. Since simultaneous deposition keeps $\frac{[\text{B}^+]_{\text{final}}}{[\text{A}^+]_{\text{final}}} = 10$:

$$[\text{A}^+]_{\text{final}} + 10[\text{A}^+]_{\text{final}} = 0.055\text{ M} \implies 11[\text{A}^+]_{\text{final}} = 0.055\text{ M} \implies [\text{A}^+]_{\text{final}} = 0.005\text{ M}$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Gibbs free energy & EMF** | $\Delta G = -nFE_{\text{cell}}$ | Links free energy change ($\text{J}$) to cell potential ($\text{V}$); $F = 96500\text{ C mol}^{-1}$ |
| **General Nernst equation** | $E_{\text{cell}} = E^\circ - \frac{2.303RT}{nF} \log Q$ | Non-standard potential ($\text{V}$) at temperature $T$ ($\text{K}$), $n$ electrons transferred |
| **Nernst equation at $298\text{ K}$** | $E_{\text{cell}} = E^\circ - \frac{0.059}{n} \log Q$ | Simplified form at $25^\circ\text{C}$ ($\frac{2.303RT}{F} \approx 0.059\text{ V}$) |
| **Metal–metal ion half-cell** | $E_{\text{M}^{n+}/\text{M}} = E^\circ - \frac{0.059}{n}\log\frac{1}{[\text{M}^{n+}]}$ | Reduction potential ($\text{V}$) of $\text{M}^{n+} \mid \text{M}$ at $298\text{ K}$ |
| **Hydrogen electrode (at $1\text{ bar}$)** | $E_{\text{H}^+/\text{H}_2} = -0.0591\,\text{pH}$ | Reduction potential ($\text{V}$) at $298\text{ K}$ when $p_{\text{H}_2} = 1\text{ bar}$ |
| **Redox electrode ($\text{Fe}^{3+}/\text{Fe}^{2+}$)** | $E = E^\circ - 0.0591\log\frac{[\text{Fe}^{2+}]}{[\text{Fe}^{3+}]}$ | Reduction potential ($\text{V}$) for soluble oxidized/reduced pair at $298\text{ K}$ |
| **Combining half-cell $E^\circ$** | $E^\circ_3 = \frac{n_1 E^\circ_1 \pm n_2 E^\circ_2}{n_3}$ | Derived from additivity of $\Delta G^\circ = -nFE^\circ$ |

---

## Common Mistakes and JEE Traps

1. **Adding or subtracting $E^\circ$ values directly when $n$ changes**
   - **Wrong:** Calculating $E^\circ_{\text{MnO}_4^-|\text{MnO}_2}$ as $1.51 - 1.23 = 0.28\text{ V}$.
   - **Right:** $E^\circ$ is intensive and non-additive. Always convert to $\Delta G^\circ = -nFE^\circ$ first: $E^\circ = \frac{5(1.51) - 2(1.23)}{3} = 1.70\text{ V}$.

2. **Forgetting stoichiometric coefficients in $Q$ or $n$**
   - **Wrong:** Writing $Q = \frac{[\text{Zn}^{2+}]P_{\text{H}_2}}{[\text{H}^+]}$ for $\text{Zn} + 2\text{H}^+ \rightarrow \text{Zn}^{2+} + \text{H}_2$.
   - **Right:** Write the balanced reaction first so every species has its exact stoichiometric power: $Q = \frac{[\text{Zn}^{2+}]P_{\text{H}_2}}{[\text{H}^+]^2}$ and $n = 2$.

3. **Including pure solids or liquids in $Q$**
   - **Wrong:** Including $[\text{Cu}(\text{s})]$ or $[\text{Zn}(\text{s})]$ in the reaction quotient of a Daniell cell.
   - **Right:** Pure solids and pure liquids have unit activity ($1$) and are omitted from $Q$.

4. **Mixing up oxidation and reduction signs in the Nernst equation**
   - **Wrong:** Using the reduction reaction's $Q$ while plugging in the oxidation potential $E^\circ_{\text{ox}}$, or vice versa.
   - **Right:** Match $E^\circ$ and $Q$ to the exact reaction written: if you write a reduction half-reaction, use $E^\circ_{\text{red}}$ and $Q = \frac{[\text{reduced}]}{[\text{oxidized}]}$; if you write an oxidation half-reaction, use $E^\circ_{\text{ox}}$ and $Q = \frac{[\text{oxidized}]}{[\text{reduced}]}$.

---

## Quick Check (Try It Yourself)

1. Write the Nernst equation at $298\text{ K}$ for the reduction half-cell $\text{Cr}_2\text{O}_7^{2-}(\text{aq}), \text{Cr}^{3+}(\text{aq}), \text{H}^+(\text{aq}) \mid \text{Pt}(\text{s})$, where the balanced reduction reaction is $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6\text{e}^- \rightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$.

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 6$, and $\text{H}_2\text{O}(\text{l})$ is a pure liquid so it is omitted from $Q$.

$$E = E^\circ - \frac{0.059}{6} \log \frac{[\text{Cr}^{3+}]^2}{[\text{Cr}_2\text{O}_7^{2-}][\text{H}^+]^{14}}$$

</details>

2. A hydrogen electrode has $p_{\text{H}_2} = 1\text{ bar}$ and is dipped in a solution of $\text{pH} = 4$ at $298\text{ K}$. What is its reduction potential $E_{\text{H}^+/\text{H}_2}$?

<details>
<summary>Show Answer & Explanation</summary>

For a hydrogen electrode at $p_{\text{H}_2} = 1\text{ bar}$ and $298\text{ K}$:

$$E_{\text{H}^+/\text{H}_2} = -0.0591\,\text{pH} = -0.0591 \times 4 = -0.2364\text{ V}$$

</details>

3. Given $E^\circ_{\text{Fe}^{3+}|\text{Fe}} = -0.036\text{ V}$ ($n = 3$) and $E^\circ_{\text{Fe}^{2+}|\text{Fe}} = -0.44\text{ V}$ ($n = 2$), calculate $E^\circ_{\text{Fe}^{3+}|\text{Fe}^{2+}}$ ($n = 1$).

<details>
<summary>Show Answer & Explanation</summary>

Subtract $\text{Fe}^{2+} + 2\text{e}^- \rightarrow \text{Fe}$ from $\text{Fe}^{3+} + 3\text{e}^- \rightarrow \text{Fe}$ to get $\text{Fe}^{3+} + \text{e}^- \rightarrow \text{Fe}^{2+}$ ($n_3 = 1$). Using $\Delta G^\circ_3 = \Delta G^\circ_1 - \Delta G^\circ_2$:

$$E^\circ_{\text{Fe}^{3+}|\text{Fe}^{2+}} = \frac{3(-0.036) - 2(-0.44)}{1} = -0.108 + 0.88 = +0.772\text{ V}$$

</details>

