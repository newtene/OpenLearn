# Electrolytic Conductance, Dilution, and Debye-Huckel-Onsager Equation

## Introduction

When you dissolve table salt or an acid in water, the solution suddenly becomes capable of carrying an electric current. Measuring how well a solution conducts electricity is one of the fastest, most reliable ways chemists probe what is happening inside a beaker whether a substance has broken apart completely into ions, how concentrated a solution is, or how freely those ions can move.

Think of ions in a solution like commuters walking down a hallway. If the hallway is longer, it takes more effort to get from one end to the other (higher resistance); if the hallway is wider, more commuters can walk side by side at once (lower resistance). And if the hallway is crowded, commuters bump into each other and slow down just as ions in a concentrated solution hinder each other's motion until you dilute the solution and give them room to move.

Before diving in, it helps to be comfortable with basic electrical terms from physics voltage ($V$), current ($I$), and resistance ($R$) as well as solution concentration units such as **molarity ($M$)** and **normality ($N$)**.

---

## Electrolytic Resistance, Conductance, and Cell Constant

### Ohm's Law and Factors Affecting Electrolytic Resistance

Both metallic wires and electrolytic solutions obey **Ohm's law**, which states that the resistance ($R$) of a conductor is the ratio of the applied potential difference ($V$) to the electric current ($I$) flowing through it:

$$
R = \frac{V}{I}
$$

Resistance $R$ is expressed in **ohms ($\Omega$)**.

In an electrolytic solution placed between two parallel electrodes, the resistance offered by the solution depends on the geometry of the cell:

1. **Distance between the electrodes ($l$):** Resistance is directly proportional to the distance separating the two electrodes ($R \propto l$).
2. **Area of cross-section of the electrodes ($A$):** Resistance is inversely proportional to the cross-sectional area of the electrodes ($R \propto \frac{1}{A}$).

Combining both geometric factors gives:

$$
R \propto \frac{l}{A}
$$

### Conductance ($G$)

Instead of measuring how strongly a solution *opposes* current, it is often more natural in chemistry to measure how easily it *allows* current to pass. **Conductance ($G$)** is defined as the reciprocal of resistance:

$$
G = \frac{1}{R}
$$

Conductance is expressed in **mho**, **$\Omega^{-1}$** ($\text{ohm}^{-1}$), or **Siemens ($\text{S}$)**, where $1\text{ S} = 1\ \Omega^{-1}$ is the SI unit.

### Specific Resistance (Resistivity, $\rho$)

Introducing a proportionality constant into the geometric relation $R \propto \frac{l}{A}$ gives:

$$
R = \rho \frac{l}{A}
$$

Here, $\rho$ (rho) is a constant for a given substance at a given temperature, called **specific resistance** or **resistivity**.

If we take a conductor of unit length ($l = 1\text{ cm}$) and unit cross-sectional area ($A = 1\text{ cm}^2$), then $R = \rho$. Thus, **specific resistance** is the resistance of a conductor of unit length and unit area of cross-section. Its unit is **$\Omega\text{ cm}$** (or $\text{ohm cm}$).

### Specific Conductance (Conductivity) and the Cell Constant

Just as conductance is the reciprocal of resistance, **specific conductance** or **conductivity ($\kappa$)** (kappa) is defined as the reciprocal of specific resistance:

![Schematic diagram of a conductometric measuring cell showing two parallel electrodes separated by distance l with cross-sectional area A](assets/conductometry-cell.webp)
*Figure: Schematic of a conductivity cell illustrating the electrode separation and cross-sectional area that define the cell constant.*

$$
\kappa = \frac{1}{\rho}
$$

Let us connect $\kappa$ directly to the measured conductance $G$ of a cell. Since $R = \rho \frac{l}{a}$ (using $a$ or $A$ for electrode cross-sectional area), taking reciprocals gives:

$$
\frac{1}{R} = \frac{1}{\rho} \cdot \frac{a}{l} \implies G = \kappa \cdot \frac{a}{l}
$$

Rearranging for $\kappa$:

$$
\kappa = G \cdot \frac{l}{a}
$$

The geometric ratio $\frac{l}{a}$ is a fixed quantity for a particular conductivity cell and is called the **cell constant ($G^*$):**

$$
G^* = \frac{l}{a}
$$

Therefore, conductivity is related to conductance and the cell constant by:

$$
G = \frac{\kappa}{G^*} \qquad \text{or} \qquad \kappa = G \times G^* = \frac{1}{R} \times \frac{l}{a}
$$

If $l = 1\text{ cm}$ and $a = 1\text{ cm}^2$, then $\kappa = G$. Hence, **conductivity ($\kappa$) of a solution is defined as the conductance of one cubic centimetre ($1\text{ cm}^3$) volume of the electrolyte solution.**

- **Common unit of $\kappa$:** $\Omega^{-1}\text{ cm}^{-1}$ (or $\text{ohm}^{-1}\text{ cm}^{-1}$).
- **SI unit of $\kappa$:** $\text{S m}^{-1}$.
- **Conversion:**

$$
100\text{ S m}^{-1} = 1\ \Omega^{-1}\text{ cm}^{-1}
$$

---

## Molar Conductance and Equivalent Conductance

Specific conductance ($\kappa$) only tells us the conductance of $1\text{ cm}^3$ of solution. If we want to compare the conducting power of *one mole* or *one equivalent* of different electrolytes, we need **molar conductance** and **equivalent conductance**.

### Molar Conductance ($\Lambda_m$)

**Molar conductance ($\Lambda_m$ or $\lambda_m$)** is defined as the product of specific conductance ($\kappa$) and the volume ($V$ in $\text{mL}$) of solution that contains **one mole** of the electrolyte:

$$
\Lambda_m = \kappa \times V
$$

Physically, it can also be understood as the conductance of $1\text{ mole}$ of electrolyte completely dissolved between two parallel plates separated by unit distance.

Since $M$ moles are present in $1000\text{ mL}$ of solution, the volume containing $1\text{ mole}$ is $V = \frac{1000}{M}\text{ mL}$. Substituting this into the definition gives:

$$
\Lambda_m = \frac{\kappa \times 1000}{M}
$$

- **Common unit:** $\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$ (or $\text{ohm}^{-1}\text{ cm}^2\text{ mol}^{-1}$)
- **SI unit:** $\text{S m}^2\text{ mol}^{-1}$

### Equivalent Conductance ($\Lambda_{eq}$)

**Equivalent conductance ($\Lambda_{eq}$ or $\lambda_{eq}$)** is defined as the product of specific conductance ($\kappa$) and the volume ($V$ in $\text{mL}$) of solution that contains **one gram-equivalent** of the electrolyte:

$$
\Lambda_{eq} = \kappa \times V
$$

Equivalently, it is the conductance of $1\text{ equivalent}$ of electrolyte completely dissolved between two parallel plates separated by unit distance.

Since $N$ equivalents are present in $1000\text{ mL}$ of solution, $V = \frac{1000}{N}\text{ mL}$, which gives:

$$
\Lambda_{eq} = \frac{\kappa \times 1000}{N}
$$

- **Common unit:** $\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$ (or $\text{ohm}^{-1}\text{ cm}^2\text{ eq}^{-1}$)
- **SI unit:** $\text{S m}^2\text{ eq}^{-1}$

### Relation Between $\Lambda_{eq}$ and $\Lambda_m$

We know that **Normality ($N$)** and **Molarity ($M$)** are related through the **$n$-factor** (total cationic or anionic charge of the salt):

$$
N = n \times M
$$

Substituting $N = n \times M$ into the expression for $\Lambda_{eq}$:

$$
\Lambda_{eq} = \frac{\kappa \times 1000}{N} = \frac{\kappa \times 1000}{n \times M} = \frac{1}{n}\left(\frac{\kappa \times 1000}{M}\right)
$$

This yields the direct relation:

$$
\Lambda_{eq} = \frac{\Lambda_m}{n\text{-factor}}
$$

| Electrolyte | Dissociation Ions | Total Cationic / Anionic Charge ($n$-factor) | Relation between $\Lambda_{eq}$ and $\Lambda_m$ |
| :--- | :--- | :--- | :--- |
| $\text{NaCl}$ | $\text{Na}^+ + \text{Cl}^-$ | $n = 1$ | $\Lambda_{eq}[\text{NaCl}] = \frac{\Lambda_m[\text{NaCl}]}{1}$ |
| $\text{CaCl}_2$ | $\text{Ca}^{2+} + 2\text{Cl}^-$ | $n = 2$ | $\Lambda_{eq}[\text{CaCl}_2] = \frac{\Lambda_m[\text{CaCl}_2]}{2}$ |
| $\text{Al}_2(\text{SO}_4)_3$ | $2\text{Al}^{3+} + 3\text{SO}_4^{2-}$ | $n = 6$ | $\Lambda_{eq}[\text{Al}_2(\text{SO}_4)_3] = \frac{\Lambda_m[\text{Al}_2(\text{SO}_4)_3]}{6}$ |

---

## Effect of Dilution and Infinite Dilution

What happens when you add more water (dilute the solution)? Different conductance quantities behave in opposite ways because one tracks a fixed *volume* ($1\text{ cm}^3$) while the others track a fixed *amount* of solute ($1\text{ mol}$ or $1\text{ eq}$).

### Degree of Ionisation

- For **strong electrolytes** (salts, strong acids, strong bases), the electrolyte is already completely ionised in aqueous solution ($\alpha = 1$ always).
- For **weak electrolytes** (such as $\text{CH}_3\text{COOH}$ or $\text{HCN}$, where $\alpha \ll 1$), the **degree of ionisation ($\alpha$) increases with dilution** (Ostwald's dilution law), increasing the total number of ions produced from a given amount of solute.

### Specific Conductance ($\kappa$) Decreases on Dilution

**Specific conductance ($\kappa$) always decreases with increasing dilution** (decreasing concentration), for both strong and weak electrolytes. Why? Because $\kappa$ is the conductance of $1\text{ cm}^3$ of solution, and on dilution, the **number of ions per $1\text{ cm}^3$ of solution decreases**.

### Molar and Equivalent Conductance ($\Lambda_m$, $\Lambda_{eq}$) Increase on Dilution

Both $\Lambda_m$ and $\Lambda_{eq}$ **increase with dilution**, because the volume $V$ containing $1\text{ mole}$ or $1\text{ equivalent}$ of electrolyte increases, and the ions can conduct more effectively:

- **For strong electrolytes:** $\Lambda_m$ and $\Lambda_{eq}$ increase **very slowly** on dilution. Since strong electrolytes are already completely ionised, dilution simply increases the interionic separation, causing freer movement and less interionic hindrance.
- **For weak electrolytes:** $\Lambda_m$ and $\Lambda_{eq}$ increase **sharply** on dilution, because dilution increases the degree of dissociation and produces more ions from the same amount of electrolyte.

### Infinite Dilution and Conductivity Ratio (Degree of Dissociation)

When the whole of the electrolyte has ionised, further addition of water produces only a negligible change in the value of equivalent or molar conductance. This limiting stage is called **infinite dilution**, and the limiting values are denoted $\Lambda_{eq}^\infty$ (or $\Lambda_{eq}^\circ$) and $\Lambda_m^\infty$ (or $\Lambda_m^\circ$).

The ratio of equivalent (or molar) conductivity at a given concentration $C$ to that at infinite dilution is called the **conductivity ratio** or **degree of dissociation ($\alpha$)**:

$$
\alpha = \frac{\Lambda_{eq}}{\Lambda_{eq}^\infty} = \frac{\Lambda_m}{\Lambda_m^\infty}
$$

---

## Variation of Molar Conductivity with Concentration

```mermaid
flowchart TD
    A["Dilution of Electrolyte Solution"] --> B{"Type of Electrolyte?"}
    B -->|"Strong Electrolyte (alpha = 1)"| C["Interionic separation increases"]
    C --> D["Less hindrance -> Lambda increases slowly (linear in sqrt(C))"]
    B -->|"Weak Electrolyte (alpha << 1)"| E["Degree of dissociation alpha increases"]
    E --> F["More ions produced -> Lambda increases sharply near C -> 0"]
```

### Strong Electrolytes: The Debye-Huckel-Onsager Equation

For strong electrolytes, molar conductivity increases slowly with dilution and follows the **Debye-Huckel-Onsager equation**:

$$
\Lambda = \Lambda^\circ - B\sqrt{C}
$$

where:
- $\Lambda$ (or $\Lambda_m$) is the molar conductance at concentration $C$,
- $\Lambda^\circ$ (or $\Lambda_m^\circ$) is the molar conductance at infinite dilution,
- $B$ is a constant.

If we plot $\Lambda_m$ against $\sqrt{C}$, we obtain a **straight line** with:
- **$y$-intercept** $= \Lambda_m^\circ$
- **Slope** $= -B$ (magnitude $B$)

Thus, for strong electrolytes, $\Lambda_m^\circ$ (or $\Lambda^\infty$) can be determined graphically by extrapolating the straight line to $\sqrt{C} = 0$ (the $y$-intercept).

For a given solvent and temperature, the constant $B$ depends on the **type of electrolyte** specifically, the charges on the cation and anion produced upon dissociation. All electrolytes of a particular charge type share the same value of $B$:

| Electrolyte Type | Cation Charge : Anion Charge | Example |
| :--- | :--- | :--- |
| $1\text{–}1$ electrolyte | $+1 : -1$ | $\text{NaCl}$ |
| $2\text{–}1$ electrolyte | $+2 : -1$ | $\text{CaCl}_2$ |
| $2\text{–}2$ electrolyte | $+2 : -2$ | $\text{MgSO}_4$ |

### Weak Electrolytes vs. Strong Electrolytes

Weak electrolytes such as acetic acid ($\text{CH}_3\text{COOH}$) have a very low degree of dissociation at higher concentrations. When diluted, $\Lambda$ changes primarily because the **number of ions increases** in the solution containing a fixed amount of electrolyte.

When equivalent conductance is plotted against $\sqrt{\text{Concentration}}$:
- **$\text{KCl}$ (strong electrolyte):** Shows high conductance values that decrease gently and linearly as $\sqrt{C}$ increases, allowing easy extrapolation to the $y$-axis to find $\Lambda^\circ$.
- **$\text{NiSO}_4$ (moderate electrolyte):** Shows an intermediate curve that rises more noticeably at low concentrations.
- **$\text{CH}_3\text{COOH}$ (weak electrolyte):** Has very low conductance at moderate concentrations, then **shoots up sharply** as $\sqrt{C} \to 0$. Because the curve becomes nearly vertical near the $y$-axis, $\Lambda^\circ$ for a weak electrolyte cannot be reliably found by graphical extrapolation (and is instead determined using Kohlrausch's law).

---

## Worked Examples

### Example 1: Comparing Molar Conductivity of Two Solutions

Which of the following has a greater molar conductivity?
1. A $0.08\text{ M}$ solution with specific conductivity $\kappa = 2 \times 10^{-2}\ \Omega^{-1}\text{ cm}^{-1}$.
2. A $0.1\text{ M}$ solution with resistivity $\rho = 50\ \Omega\text{ cm}$.

**Idea / Strategy:** Convert resistivity $\rho$ to specific conductivity $\kappa = 1/\rho$ for the second solution, then compute $\Lambda_m = \frac{\kappa \times 1000}{M}$ for both solutions and compare.

**Step 1:** Calculate $\Lambda_m$ for the $0.08\text{ M}$ solution:

$$
\Lambda_m = \frac{\kappa \times 1000}{M} = \frac{2 \times 10^{-2} \times 1000}{0.08} = 250\ \Omega^{-1}\text{ cm}^2\text{ mol}^{-1}
$$

**Step 2:** Find $\kappa$ and then $\Lambda_m$ for the $0.1\text{ M}$ solution:

$$
\kappa = \frac{1}{\rho} = \frac{1}{50}\ \Omega^{-1}\text{ cm}^{-1}
$$

$$
\Lambda_m = \frac{\kappa \times 1000}{M} = \frac{1}{50} \times \frac{1000}{0.1} = 200\ \Omega^{-1}\text{ cm}^2\text{ mol}^{-1}
$$

**Conclusion:** The **$0.08\text{ M}$ solution** ($250\ \Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$) has a greater molar conductivity than the $0.1\text{ M}$ solution ($200\ \Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$).

---

### Example 2: Degree of Dissociation of $\text{H}_2\text{SO}_4$ from Specific Resistance

The equivalent conductivity of $\text{H}_2\text{SO}_4$ at infinite dilution is $384\ \Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$. If $49\text{ g}$ of $\text{H}_2\text{SO}_4$ per litre is present in solution and its specific resistance is $18.4\ \Omega\text{ cm}$, calculate the degree of dissociation.

**Idea / Strategy:** First find the normality $N$ from the mass per litre and equivalent weight of $\text{H}_2\text{SO}_4$ ($49\text{ g eq}^{-1}$). Next find $\kappa = 1/\rho$, compute $\Lambda_{eq}$, and take the ratio $\alpha = \Lambda_{eq}/\Lambda_{eq}^\infty$.

**Step 1:** Calculate the normality $N$ of the $\text{H}_2\text{SO}_4$ solution (equivalent weight of $\text{H}_2\text{SO}_4 = 98/2 = 49\text{ g eq}^{-1}$):

$$
N = \frac{49}{49} = 1\text{ N}
$$

**Step 2:** Calculate the specific conductance $\kappa$:

$$
\kappa = \frac{1}{\rho} = \frac{1}{18.4}\ \Omega^{-1}\text{ cm}^{-1}
$$

**Step 3:** Calculate the equivalent conductance $\Lambda_{eq}$:

$$
\Lambda_{eq} = \frac{1000 \times \kappa}{N} = \frac{1000}{18.4 \times 1} \approx 54.35\ \Omega^{-1}\text{ cm}^2\text{ eq}^{-1}
$$

*(Note: Rounding $1000/18.4$ to $55\ \Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$ also gives the same two-significant-figure result below.)*

**Step 4:** Calculate the degree of dissociation ($\alpha$):

$$
\alpha = \frac{\Lambda_{eq}^C}{\Lambda_{eq}^\infty} = \frac{54.35}{384} \approx 0.14 \quad (\text{or } 14\%)
$$

---

### Example 3: Specific and Equivalent Conductance of a $0.01\text{ N}$ Solution

The resistance of a $0.01\text{ N}$ solution of an electrolyte was found to be $210\ \Omega$ at $298\text{ K}$ using a conductivity cell with a cell constant of $0.88\text{ cm}^{-1}$. Calculate the specific conductance and equivalent conductance of the solution.

**Idea / Strategy:** Use $\kappa = \frac{1}{R} \times \frac{l}{a}$ to find specific conductance, then substitute $\kappa$ and $N$ into $\Lambda_{eq} = \frac{\kappa \times 1000}{N}$.

**Step 1:** Identify the given values:
- $R = 210\ \Omega$
- Cell constant $\frac{l}{a} = 0.88\text{ cm}^{-1}$
- Normality $N = 0.01\text{ N}$

**Step 2:** Calculate the specific conductance ($\kappa$):

$$
\kappa = \frac{1}{R} \times \frac{l}{a} = \frac{1}{210} \times 0.88 = 4.19 \times 10^{-3}\text{ mho cm}^{-1}
$$

**Step 3:** Calculate the equivalent conductance ($\Lambda_{eq}$):

$$
\Lambda_{eq} = \frac{\kappa \times 1000}{N} = \frac{4.19 \times 10^{-3} \times 1000}{0.01} = 419\text{ mho cm}^2\text{ eq}^{-1}
$$

---

### Example 4: Resistance and Current of Pure Water in a Conductivity Cell

The conductivity of pure water in a conductivity cell with electrodes of cross-sectional area $4\text{ cm}^2$ placed at a distance $2\text{ cm}$ apart is $8 \times 10^{-7}\text{ S cm}^{-1}$. Calculate:
1. The resistance of water.
2. The current that would flow through the cell under an applied potential difference of $1\text{ volt}$.

**Idea / Strategy:** Compute the cell constant $l/a$ first, rearrange $\kappa = \frac{1}{R}\cdot\frac{l}{a}$ to solve for $R$, and then apply Ohm's law $I = V/R$.

**Step 1:** Calculate the cell constant:

$$
\frac{l}{a} = \frac{2\text{ cm}}{4\text{ cm}^2} = \frac{1}{2}\text{ cm}^{-1} = 0.5\text{ cm}^{-1}
$$

**Step 2:** Calculate the resistance $R$ of water:

$$
\kappa = \frac{1}{R} \times \frac{l}{a} \implies R = \frac{1}{\kappa} \times \frac{l}{a} = \frac{1}{8 \times 10^{-7}} \times \frac{1}{2} = 6.25 \times 10^{5}\ \Omega
$$

**Step 3:** Apply Ohm's law ($V/I = R$) to find the current $I$ when $V = 1\text{ V}$:

$$
I = \frac{V}{R} = \frac{1}{6.25 \times 10^{5}} = 1.6 \times 10^{-6}\text{ A}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Resistance ($R$) | $R = \frac{V}{I} = \rho \frac{l}{A}$ | Opposition to current flow; $\Omega$ (ohm) |
| Conductance ($G$) | $G = \frac{1}{R}$ | Ease of current flow; $\text{mho}$, $\Omega^{-1}$, or $\text{S}$ ($1\text{ S} = 1\ \Omega^{-1}$) |
| Cell constant ($G^*$) | $G^* = \frac{l}{a}$ | Geometry factor of cell; $\text{cm}^{-1}$ or $\text{m}^{-1}$ |
| Specific conductance ($\kappa$) | $\kappa = \frac{1}{\rho} = G \cdot G^* = \frac{1}{R}\frac{l}{a}$ | Conductance of $1\text{ cm}^3$ solution; $\Omega^{-1}\text{ cm}^{-1}$ or $\text{S m}^{-1}$ ($100\text{ S m}^{-1} = 1\ \Omega^{-1}\text{ cm}^{-1}$) |
| Molar conductance ($\Lambda_m$) | $\Lambda_m = \kappa \times V = \frac{\kappa \times 1000}{M}$ | Conductance of $1\text{ mol}$ electrolyte; $\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$ or $\text{S m}^2\text{ mol}^{-1}$ |
| Equivalent conductance ($\Lambda_{eq}$) | $\Lambda_{eq} = \kappa \times V = \frac{\kappa \times 1000}{N}$ | Conductance of $1\text{ eq}$ electrolyte; $\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$ or $\text{S m}^2\text{ eq}^{-1}$ |
| $\Lambda_{eq}$ vs $\Lambda_m$ | $\Lambda_{eq} = \frac{\Lambda_m}{n\text{-factor}}$ | $n$-factor = total cationic or anionic charge of salt |
| Degree of dissociation ($\alpha$) | $\alpha = \frac{\Lambda_{eq}}{\Lambda_{eq}^\infty} = \frac{\Lambda_m}{\Lambda_m^\infty}$ | Conductivity ratio; dimensionless |
| Debye-Huckel-Onsager eq. | $\Lambda = \Lambda^\circ - B\sqrt{C}$ | Strong electrolytes; intercept $= \Lambda^\circ$, slope $= -B$ |

---

## Common Mistakes and JEE Traps

1. **Confusing the dilution trend of $\kappa$ with $\Lambda_m$ and $\Lambda_{eq}$**
   - **Wrong:** Assuming that since dilution increases molar conductivity, specific conductance ($\kappa$) also increases.
   - **Right:** Specific conductance ($\kappa$) **decreases** on dilution because the number of ions per $1\text{ cm}^3$ decreases, whereas $\Lambda_m$ and $\Lambda_{eq}$ **increase** on dilution.

2. **Forgetting the $n$-factor in $\Lambda_{eq}$ vs $\Lambda_m$**
   - **Wrong:** Taking $\Lambda_{eq} = \Lambda_m$ for multivalent salts like $\text{Al}_2(\text{SO}_4)_3$ or $\text{CaCl}_2$.
   - **Right:** Always divide $\Lambda_m$ by the total cationic (or anionic) charge: $\Lambda_{eq} = \frac{\Lambda_m}{n}$. For $\text{Al}_2(\text{SO}_4)_3$, $n = 6$; for $\text{CaCl}_2$, $n = 2$.

3. **Mixing up $\text{S m}^{-1}$ and $\Omega^{-1}\text{ cm}^{-1}$ unit conversions**
   - **Wrong:** Writing $1\text{ S m}^{-1} = 100\ \Omega^{-1}\text{ cm}^{-1}$ (inverted factor).
   - **Right:** $100\text{ S m}^{-1} = 1\ \Omega^{-1}\text{ cm}^{-1}$, so to convert from $\Omega^{-1}\text{ cm}^{-1}$ to $\text{S m}^{-1}$, multiply by $100$.

4. **Trying to extrapolate $\Lambda^\circ$ from a $\Lambda$ vs $\sqrt{C}$ plot for a weak electrolyte**
   - **Wrong:** Treating a weak electrolyte like $\text{CH}_3\text{COOH}$ as linear in $\sqrt{C}$ and reading the $y$-intercept directly.
   - **Right:** Only **strong electrolytes** follow $\Lambda = \Lambda^\circ - B\sqrt{C}$ linearly; weak electrolytes curve sharply upward as $\sqrt{C} \to 0$, making graphical extrapolation unreliable.

---

## Quick Check (Try It Yourself)

1. A $0.05\text{ M}$ solution of an electrolyte has a specific conductance of $1.5 \times 10^{-2}\ \Omega^{-1}\text{ cm}^{-1}$. Calculate its molar conductance ($\Lambda_m$) in $\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\Lambda_m = \frac{\kappa \times 1000}{M}$:

$$\Lambda_m = \frac{1.5 \times 10^{-2} \times 1000}{0.05} = \frac{15}{0.05} = 300\ \Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$$

</details>

2. If the molar conductance of $\text{Al}_2(\text{SO}_4)_3$ at infinite dilution is $858\ \Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$, what is its equivalent conductance ($\Lambda_{eq}^\infty$)?

<details>
<summary>Show Answer & Explanation</summary>

For $\text{Al}_2(\text{SO}_4)_3$, the total cationic (or anionic) charge is $2 \times 3 = 6$, so the $n$-factor is $6$.

$$\Lambda_{eq}^\infty = \frac{\Lambda_m^\infty}{n} = \frac{858}{6} = 143\ \Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$$

</details>

3. A strong electrolyte $AB_2$ has $\Lambda_m = 160\ \Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$ at $C = 0.25\text{ M}$ and $\Lambda_m = 150\ \Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$ at $C = 1\text{ M}$. Using the Debye-Huckel-Onsager equation $\Lambda_m = \Lambda_m^\circ - B\sqrt{C}$, find $\Lambda_m^\circ$.

<details>
<summary>Show Answer & Explanation</summary>

Substitute the two concentration-conductance pairs into $\Lambda_m = \Lambda_m^\circ - B\sqrt{C}$:

At $C = 0.25\text{ M}$ ($\sqrt{C} = 0.5$):

$$160 = \Lambda_m^\circ - 0.5 B$$

At $C = 1\text{ M}$ ($\sqrt{C} = 1$):

$$150 = \Lambda_m^\circ - B$$

Subtracting the second equation from the first gives $10 = 0.5 B \implies B = 20$. Substituting $B = 20$ into the second equation:

$$\Lambda_m^\circ = 150 + 20 = 170\ \Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$$

</details>

