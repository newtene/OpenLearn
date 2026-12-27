## Introduction

Imagine trying to measure the top speed of a sprinter who refuses to run alone, or trying to find out how much salt dissolves in a swimming pool when only a few grains actually dissolve. In electrochemistry, **weak electrolytes** (like acetic acid) and **sparingly soluble salts** (like $\text{AgCl}$ or $\text{BaSO}_4$) behave just like that: you cannot simply dilute them and extrapolate their conductance to infinite dilution, because weak electrolytes ionize sharply only near zero concentration and sparingly soluble salts barely dissolve at all.

**Kohlrausch's law of independent migration of ions** solves this problem. Think of a busy relay race where each runner has a fixed, personal top speed regardless of who else is on the team. Similarly, at infinite dilution when ions are so far apart that they no longer pull on one another every ion contributes a fixed, characteristic amount to the total conductance of the solution, completely independent of its partner ion.

Before diving in, make sure you are comfortable with **specific conductance ($\kappa$)**, **molar conductance ($\Lambda_m = \frac{\kappa \times 1000}{M}$)**, **equivalent conductance ($\Lambda_{\text{eq}} = \frac{\kappa \times 1000}{N}$)**, and the difference between **strong electrolytes** (completely dissociated, $\alpha = 1$) and **weak electrolytes** (partially dissociated, $\alpha \ll 1$).

---

## Kohlrausch's Law of Independent Migration of Ions

When an electrolyte is diluted, interionic separation increases, reducing hindrance and allowing ions to move more freely. At **infinite dilution** (denoted by the superscript $\infty$ or $^{\circ}$, used interchangeably), dissociation is complete and each ion migrates independently.

First observed by **Friedrich Kohlrausch (1879, 1885)**, the law states:

> At infinite dilution, when dissociation is complete, each ion makes a definite contribution towards the equivalent conductance of the electrolyte irrespective of the nature of the ion with which it is associated, and the value of equivalent conductance at infinite dilution for any electrolyte is the sum of the contributions of its constituent ions.

### Mathematical Statement and Charge Conversion

In words, you add the individual ionic conductances weighting by stoichiometric coefficients when working with **molar conductance ($\Lambda_m^{\infty}$)**, or dividing by ionic charge when working with **equivalent conductance ($\Lambda_{\text{eq}}^{\infty}$)**.

For a general electrolyte such as $\text{MgCl}_2$:

$$
\Lambda_{\text{eq}}^{\infty}(\text{MgCl}_2) = \lambda_{\text{eq}}^{\infty}(\text{Mg}^{2+}) + \lambda_{\text{eq}}^{\infty}(\text{Cl}^{-})
$$

$$
\Lambda_m^{\infty}(\text{MgCl}_2) = \lambda_m^{\infty}(\text{Mg}^{2+}) + 2\lambda_m^{\infty}(\text{Cl}^{-})
$$

Because equivalent conductance normalizes per unit charge, the individual ionic equivalent conductances relate to ionic molar conductances by:

$$
\lambda_{\text{eq}}^{\circ}(\text{cation}) = \frac{\lambda_m^{\circ}(\text{cation})}{\text{charge on the cation}}, \qquad \lambda_{\text{eq}}^{\circ}(\text{anion}) = \frac{\lambda_m^{\circ}(\text{anion})}{\text{charge on the anion}}
$$

For example, $\lambda_{\text{eq}}^{\circ}(\text{Al}^{3+}) = \frac{\lambda_m^{\circ}(\text{Al}^{3+})}{3}$, and for $\text{MgCl}_2$:

$$
\Lambda_{\text{eq}}^{\infty}(\text{MgCl}_2) = \frac{\lambda_m^{\infty}(\text{Mg}^{2+})}{2} + \frac{\lambda_m^{\infty}(\text{Cl}^{-})}{1}
$$

In general, for an entire electrolyte:

$$
\Lambda_{\text{eq, electrolyte}}^{\circ} = \frac{\Lambda_{m,\text{ electrolyte}}^{\circ}}{\text{total positive charge on cations (or total negative charge on anions)}}
$$

For instance, $\Lambda_{\text{eq}}^{\circ}[\text{Al}_2(\text{SO}_4)_3] = \frac{\Lambda_m^{\circ}[\text{Al}_2(\text{SO}_4)_3]}{6}$.

### Experimental Evidence: The Constant Difference

To see why Kohlrausch concluded that ions migrate independently, compare the equivalent conductances at infinite dilution ($\Lambda^{\circ}$) of pairs of potassium and sodium salts sharing the same anion. Each potassium salt is consistently $21.1\text{ }\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$ higher than the corresponding sodium salt, regardless of whether the anion is $\text{Cl}^{-}$, $\text{NO}_3^{-}$, or $\text{SO}_4^{2-}$:

| Potassium Salt | $\Lambda^{\circ}$ ($\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$) | Sodium Salt | $\Lambda^{\circ}$ ($\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$) | Difference ($\Lambda_{\text{K}^+}^{\circ} - \Lambda_{\text{Na}^+}^{\circ}$) |
| :--- | :---: | :--- | :---: | :---: |
| $\text{KCl}$ | $130.0$ | $\text{NaCl}$ | $108.9$ | $21.1$ |
| $\text{KNO}_3$ | $126.3$ | $\text{NaNO}_3$ | $105.2$ | $21.1$ |
| $\text{K}_2\text{SO}_4$ | $133.0$ | $\text{Na}_2\text{SO}_4$ | $111.9$ | $21.1$ |

This constant difference proves that the ionic conductance of $\text{K}^{+}$ or $\text{Na}^{+}$ is a definite constant in a given solvent, depending only on temperature.

---

## Applications of Kohlrausch's Law

Because strong electrolytes give straight-line plots of $\Lambda_m$ vs. $\sqrt{C}$ that can be extrapolated to $C = 0$, we can measure their $\Lambda^{\circ}$ accurately and then combine them algebraically to unlock properties of weak electrolytes and sparingly soluble salts.

### 1. Calculating $\Lambda^{\circ}$ of Weak Electrolytes and Sparingly Soluble Salts

For weak electrolytes, $\Lambda$ rises too sharply near zero concentration for reliable graphical extrapolation. For sparingly soluble salts, so little dissolves that measurements across concentrations are very limited. Kohlrausch's law bypasses both limits in two ways:

**Method A (Summing ionic conductances):** At $25^\circ\text{C}$, the equivalent conductance of acetic acid at infinite dilution is the sum of the $\text{H}^{+}$ and $\text{CH}_3\text{COO}^{-}$ contributions:

$$
\Lambda^{\circ}(\text{CH}_3\text{COOH}) = \lambda_{\text{H}^+}^{\circ} + \lambda_{\text{CH}_3\text{COO}^-}^{\circ} = 349.8 + 40.9 = 390.7\text{ }\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}
$$

**Method B (Combining strong electrolytes):** For any weak electrolyte $\text{MA}$, we can combine three strong electrolytes ($\text{MCl}$, $\text{NaA}$, and $\text{NaCl}$) so that the unwanted $\text{Na}^{+}$ and $\text{Cl}^{-}$ terms cancel out:

$$
\Lambda^{\circ}(\text{MA}) = \Lambda^{\circ}(\text{MCl}) + \Lambda^{\circ}(\text{NaA}) - \Lambda^{\circ}(\text{NaCl})
$$

Setting $\text{M}^+ = \text{H}^+$ and $\text{A}^- = \text{CH}_3\text{COO}^-$ at $25^\circ\text{C}$:

$$
\Lambda^{\circ}(\text{CH}_3\text{COOH}) = \Lambda^{\circ}(\text{HCl}) + \Lambda^{\circ}(\text{CH}_3\text{COONa}) - \Lambda^{\circ}(\text{NaCl})
$$

$$
\Lambda^{\circ}(\text{CH}_3\text{COOH}) = 426.16 + 91.0 - 126.45 = 390.71\text{ }\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}
$$

The exact same algebraic cancellation works for sparingly soluble salts such as $\text{BaSO}_4$ using molar conductances:

$$
\Lambda_m^{\circ}[\text{BaSO}_4] = \Lambda_m^{\circ}[\text{BaCl}_2] + \Lambda_m^{\circ}[\text{Na}_2\text{SO}_4] - 2\Lambda_m^{\circ}[\text{NaCl}]
$$

### 2. Degree of Dissociation ($\alpha$) of Weak Electrolytes

At a finite concentration $C$, only a fraction $\alpha$ of a weak electrolyte is ionized, so its conductance is lower than at infinite dilution. The ratio of conductance at concentration $C$ to conductance at infinite dilution gives the **degree of dissociation** (also called the conductivity ratio):

$$
\alpha = \frac{\Lambda_m^c}{\Lambda_m^{\infty}} = \frac{\Lambda_{\text{eq}}^c}{\Lambda_{\text{eq}}^{\infty}}
$$

### 3. Dissociation Constant ($K_c$) of Weak Electrolytes

Once $\alpha$ is known from conductance measurements, Ostwald's dilution law gives the equilibrium dissociation constant $K_c$ at concentration $C$:

$$
K_c = \frac{C\alpha^2}{1 - \alpha} = \frac{C\left(\frac{\Lambda_m^c}{\Lambda_m^{\infty}}\right)^2}{1 - \frac{\Lambda_m^c}{\Lambda_m^{\infty}}}
$$

### 4. Solubility ($s$) and Solubility Product ($K_{\text{sp}}$) of Sparingly Soluble Salts

A saturated solution of a sparingly soluble salt (such as $\text{AgCl}$ or $\text{BaSO}_4$) has a very small molarity $s \to 0$. Because the solution is already extremely dilute, its molar conductance equals its limiting molar conductance at infinite dilution ($\Lambda_m \approx \Lambda_m^{\circ}$):

$$
\Lambda_m^{\circ} = \frac{\kappa \times 1000}{s} \implies s = \frac{\kappa \times 1000}{\Lambda_m^{\circ}}
$$

Here, $\kappa$ is the specific conductance due to the dissolved salt (in $\Omega^{-1}\text{ cm}^{-1}$ or $\text{S cm}^{-1}$) and $s$ is the solubility in $\text{mol L}^{-1}$. For a $1:1$ salt like $\text{AgCl}$, $K_{\text{sp}} = s^2$.

---

## Abnormal Ionic Conductance of $\text{H}^+$ and $\text{OH}^-$

If you look at ionic conductance or mobility tables in water, $\text{H}^+$ ($\text{H}_3\text{O}^+$) and $\text{OH}^-$ stand out dramatically they conduct electricity far faster than any other ions of comparable size.

Why? In water, a hydrogen ion exists as the hydronium ion, $\text{H}_3\text{O}^+$, with three hydrogen atoms attached to a central oxygen atom. Under an applied potential gradient, $\text{H}_3\text{O}^+$ ions do drift through water like ordinary ions, **but they also use a much faster second mechanism**: a rapid **proton-transfer mechanism**. A proton ($\text{H}^+$) jumps from an $\text{H}_3\text{O}^+$ ion to an adjacent $\text{H}_2\text{O}$ molecule:

$$
\text{H}_3\text{O}^+ + \text{H}_2\text{O} \longrightarrow \text{H}_2\text{O} + \text{H}_3\text{O}^+
$$

The newly formed $\text{H}_3\text{O}^+$ ion immediately transfers a proton to the next water molecule in the chain. In this way, positive charge is relayed over a considerable distance in a very short time without a single oxygen atom having to travel the entire path, making the conductance of $\text{H}^+$ (and similarly $\text{OH}^-$) abnormally high.

---

## Ionic Mobility

How fast does an ion actually move when a voltage is applied? **Ionic mobility ($u$)** is defined as the speed of an ion under a unit potential gradient applied across the solution:

$$
u = \frac{\text{speed of ion }(s)}{\text{potential gradient }\left(\frac{dV}{dx}\right)} = \frac{\Lambda}{ZF}
$$

Its units are $\text{cm}^2\text{ V}^{-1}\text{ s}^{-1}$ (or in SI units, $\text{m}^2\text{ s}^{-1}\text{ V}^{-1}$).

### Ionic Mobilities in $\text{H}_2\text{O}$ at $298\text{ K}$

Notice how $\text{H}^+$ ($36.23$) and $\text{OH}^-$ ($20.64$) dwarf all other cations and anions:

| Cation | $u$ ($10^{-8}\text{ m}^2\text{ s}^{-1}\text{ V}^{-1}$) | Anion | $u$ ($10^{-8}\text{ m}^2\text{ s}^{-1}\text{ V}^{-1}$) |
| :--- | :---: | :--- | :---: |
| $\text{Li}^+$ | $4.01$ | $\text{F}^-$ | $5.74$ |
| $\text{Na}^+$ | $5.19$ | $\text{NO}_3^-$ | $7.40$ |
| $\text{Cu}^{2+}$ | $5.47$ | $\text{CO}_3^{2-}$ | $7.46$ |
| $\text{Ca}^{2+}$ | $6.17$ | $\text{Cl}^-$ | $7.91$ |
| $\text{Ag}^+$ | $6.24$ | $\text{I}^-$ | $7.96$ |
| $\text{NH}_4^+$ | $7.62$ | $\text{SO}_4^{2-}$ | $8.29$ |
| $\text{K}^+$ | $7.62$ | $\text{OH}^-$ | $20.64$ |
| $\text{Rb}^+$ | $7.92$ | | |
| $\text{H}^+$ | $36.23$ | | |

### Chain-Length Trend in Fatty Acid Anions

As an organic ion grows bulkier, it experiences greater drag as it moves through water. The equivalent conductance ($\lambda^{\circ}$) of fatty acid anions at $25^\circ\text{C}$ illustrates this clearly:

| Anion | Formula | $\lambda^{\circ}$ at $25^\circ\text{C}$ ($\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$) |
| :--- | :--- | :---: |
| Formate | $\text{HCO}_2^-$ | $\sim 52$ |
| Acetate | $\text{CH}_3\text{CO}_2^-$ | $40.9$ |
| Propionate | $\text{CH}_3\text{CH}_2\text{CO}_2^-$ | $35.8$ |
| Butyrate | $\text{CH}_3(\text{CH}_2)_2\text{CO}_2^-$ | $32.6$ |
| Valerianate | $\text{CH}_3(\text{CH}_2)_3\text{CO}_2^-$ | $\sim 29$ |
| Caproate | $\text{CH}_3(\text{CH}_2)_4\text{CO}_2^-$ | $\sim 28$ |

With increasing carbon chain length, the bulk of the anion increases, which decreases its **ionic mobility** and therefore lowers its equivalent conductance $\lambda^{\circ}$ (and molar conductance $\lambda_m$, since the $-1$ charge is identical across the series).

---

## Conductometric Titrations

In a **conductometric titration**, we track the equivalence point by measuring how the electrical conductance of a solution changes as a titrant is added. The principle is simple: during the reaction, one ion is replaced by another ion that has a **different ionic conductivity**, causing the total conductance to rise or fall linearly before and after the equivalence point. Plotting conductance against the volume of titrant added gives two intersecting lines whose intersection marks the equivalence point.

### Rules for a Sharp (Acute) Curve Angle

To minimize graphical error at the intersection, the angle between the two branches of the titration curve should be as **acute (small)** as possible. If the angle is very obtuse, a tiny error in conductance readings causes a large shift in the apparent equivalence volume. Follow these rules:

1. **Choose a replacing ion with low conductivity:** The smaller the conductivity of the ion that replaces the reacting ion, the more accurate the result. For example, titrate a silver salt with $\text{LiCl}$ rather than $\text{HCl}$. Generally, cations should be titrated with **lithium salts** and anions with **acetates**, because $\text{Li}^+$ and $\text{CH}_3\text{COO}^-$ have low conductivities.
2. **Choose a counter-ion with high conductivity:** The larger the conductivity of the reagent's counter-ion that reacts with the analyte (or vice versa), the more acute the angle.
3. **Use strong electrolytes:** Both the salt in the cell and the added titrant should be virtually completely dissociated. A slightly ionized salt causes conductivity to increase continuously from the start, blurring the break.

### Key Advantages

Conductometric titrations work even when **color indicators** or **potentiometric methods** fail. They are especially valuable for:
- **Very dilute solutions**
- **Coloured or turbid solutions** (where indicator color changes cannot be seen)
- **Relatively incomplete reactions**, such as the neutralization of **phenol** ($K_a \approx 10^{-10}$), where neither potentiometry nor visual indicators give a usable endpoint.

### Limiting Molar Conductances of Common Ions ($\lambda_m^{\infty}$)

Use this reference table to predict whether replacing one ion with another will make the solution's conductance rise or fall:

| Cation | $\lambda_m^{\infty}$ ($\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$) | Anion | $\lambda_m^{\infty}$ ($\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$) |
| :--- | :---: | :--- | :---: |
| $\text{H}_3\text{O}^+$ | $350.0$ | $\text{OH}^-$ | $199.2$ |
| $\text{NH}_4^+$ | $73.5$ | $\text{Br}^-$ | $78.1$ |
| $\text{K}^+$ | $73.5$ | $\text{Cl}^-$ | $76.5$ |
| $\text{Na}^+$ | $50.1$ | $\text{NO}_3^-$ | $71.4$ |
| $\text{Ag}^+$ | $62.1$ | $\text{CH}_3\text{COO}^-$ | $40.0$ |
| $\text{Ca}^{2+}$ | $118.0$ | $\text{SO}_4^{2-}$ | $159.6$ |
| $\text{Mg}^{2+}$ | $106.1$ | | |

### Typical Conductometric Titration Curves

### Curve 1: Strong Acid vs. Strong Base (e.g., $\text{HCl}$ with $\text{NaOH}$)

Before $\text{NaOH}$ is added, conductance is very high because of fast-moving $\text{H}^+$ ($\text{H}_3\text{O}^+$) ions ($\lambda_m^{\infty} = 350.0$). As $\text{NaOH}$ is added, $\text{H}^+$ reacts with $\text{OH}^-$ to form undissociated water and is replaced by slower $\text{Na}^+$ ions ($\lambda_m^{\infty} = 50.1$), so conductance drops steadily until the equivalence point (where only $\text{NaCl}$ is present). Beyond the equivalence point, excess $\text{OH}^-$ ($\lambda_m^{\infty} = 199.2$) causes conductance to rise sharply, forming a clean V-shaped curve.

![Conductometric titration curve of HCl with NaOH showing V-shaped conductance profile](assets/conductometry-hcl-naoh-svg.webp)
*Figure: Conductometric titration of a strong acid (HCl) with a strong base (NaOH), showing the linear drop to the equivalence point and sharp rise thereafter.*

### Curve 2: Weak Acid vs. Strong Base (e.g., $\text{CH}_3\text{COOH}$ with $\text{NaOH}$)

Initially, conductance is low due to the feeble ionization of acetic acid. Adding a small amount of $\text{NaOH}$ causes a slight initial dip because $\text{H}^+$ is replaced by $\text{Na}^+$ and the newly formed $\text{CH}_3\text{COO}^-$ suppresses acetic acid dissociation via the common-ion effect. Soon, however, $\text{NaOH}$ neutralizes undissociated $\text{CH}_3\text{COOH}$ into the strong electrolyte $\text{CH}_3\text{COONa}$, so conductance rises steadily up to the equivalence point (with slight curvature near the equivalence point due to salt hydrolysis). Beyond the equivalence point, excess $\text{OH}^-$ makes conductance rise much more steeply.

![Conductometric titration curve of acetic acid with NaOH showing ion contributions](assets/conductometry-hac-naoh-svg.webp)
*Figure: Conductometric titration of a weak acid (acetic acid) with a strong base (NaOH), illustrating the gradual rise as acetate salt forms and the steeper rise beyond equivalence.*

### Curve 3: Strong Acid vs. Weak Base (e.g., $\text{H}_2\text{SO}_4$ with dilute $\text{NH}_3$)

Initially, conductance is high due to $\text{H}^+$, and it decreases linearly as $\text{H}^+$ is replaced by $\text{NH}_4^+$. Once the equivalence point is reached, the curve becomes **almost horizontal**, because excess aqueous $\text{NH}_3$ is a weak base whose ionization is further suppressed by the $(\text{NH}_4)_2\text{SO}_4$ present in solution.

### Curve 4: Weak Acid vs. Weak Base (e.g., $\text{CH}_3\text{COOH}$ with $\text{NH}_3$)

Before the equivalence point, the curve behaves just like a weak acid titrated with a strong base (low initial conductance, slight dip, then steady rise as the strong-electrolyte salt forms). After the equivalence point, conductance remains **virtually constant** (flat), because the excess weak base is feebly ionized and contributes very little to conduction.

### Curve 5: Precipitation and Complex Formation Titration ($\text{AgNO}_3(\text{aq})$ vs. $\text{NaCl}$)

Initially, conductance comes from $\text{Ag}^+$ and $\text{NO}_3^-$ ions. As $\text{NaCl}$ is added, $\text{Ag}^+$ ($\lambda_m^{\infty} = 62.1$) is replaced by $\text{Na}^+$ ($\lambda_m^{\infty} = 50.1$) while $\text{AgCl}$ precipitates out (contributing negligibly to conductance). Because $\text{Ag}^+$ and $\text{Na}^+$ have similar conductivities, conductance changes very little (stays nearly flat) up to the equivalence point. After the equivalence point, further addition of $\text{NaCl}$ increases the ion count and conductance rises steadily.

![Conductometric precipitation titration curve showing nearly flat region before equivalence and linear rise after](assets/conductometry-nacl-agno3-svg.webp)
*Figure: Conductometric precipitation titration curve showing nearly constant conductance before the equivalence point followed by a linear increase from excess reagent.*

---

## Worked Examples

### Example 1: Percentage Dissociation of Weak Acid $\text{HA}$

**Problem:** The molar conductance of a $1\text{ M}$ solution of a weak acid $\text{HA}$ is $20\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$. Find the percentage dissociation of $\text{HA}$, given $\Lambda_m^{\circ}(\text{H}^+) = 350\text{ S cm}^2\text{ mol}^{-1}$ and $\Lambda_m^{\circ}(\text{A}^-) = 50\text{ S cm}^2\text{ mol}^{-1}$.

**Idea / Strategy:** Use Kohlrausch's law to find $\Lambda_m^{\circ}(\text{HA})$ from the ionic conductances, then compute $\% \text{ dissociation} = \frac{\Lambda_m^c}{\Lambda_m^{\circ}} \times 100$.

**Step 1: Calculate $\Lambda_m^{\circ}(\text{HA})$.**

$$
\Lambda_m^{\circ}(\text{HA}) = \Lambda_m^{\circ}(\text{H}^+) + \Lambda_m^{\circ}(\text{A}^-) = 350 + 50 = 400\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}
$$

**Step 2: Calculate percentage dissociation.**

$$
\%\text{ dissociation} = \frac{\Lambda_m^c}{\Lambda_m^{\circ}} \times 100 = \frac{20}{400} \times 100 = 5\%
$$

---

### Example 2: Finding $K_a$ and $\text{p}K_a$ of a Weak Monoprotic Acid $\text{HX}$

**Problem:** The conductivity of an aqueous solution of $0.1\text{ M}$ $\text{HX}$ (a weak monoprotic acid) is $5 \times 10^{-4}\text{ S m}^{-1}$. Find $\text{p}K_a$ of $\text{HX}$, given $\Lambda_m^{\infty}(\text{H}^+) = 0.04\text{ S m}^2\text{ mol}^{-1}$ and $\Lambda_m^{\infty}(\text{X}^-) = 0.01\text{ S m}^2\text{ mol}^{-1}$.

**Idea / Strategy:** Convert all units consistently (either SI or CGS), find $\Lambda_m^c$ and $\Lambda_m^{\infty}$, compute $\alpha = \frac{\Lambda_m^c}{\Lambda_m^{\infty}}$, and then apply Ostwald's dilution law $K_a = C\alpha^2$ (since $\alpha \ll 1$).

**Step 1: Convert conductivity to $\text{S cm}^{-1}$ and find $\Lambda_m^c$.**

Since $100\text{ S m}^{-1} = 1\text{ }\Omega^{-1}\text{ cm}^{-1}$, we have $\kappa = 5 \times 10^{-4}\text{ S m}^{-1} = 5 \times 10^{-6}\text{ }\Omega^{-1}\text{ cm}^{-1}$.

$$
\Lambda_m^c = \frac{\kappa \times 1000}{C} = \frac{5 \times 10^{-6} \times 1000}{0.1} = 0.05\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}
$$

**Step 2: Find $\Lambda_m^{\infty}(\text{HX})$ in $\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$.**

$$
\Lambda_m^{\infty}(\text{HX}) = 0.04 + 0.01 = 0.05\text{ S m}^2\text{ mol}^{-1} = 500\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}
$$

**Step 3: Calculate $\alpha$, $K_a$, and $\text{p}K_a$.**

$$
\alpha = \frac{\Lambda_m^c}{\Lambda_m^{\infty}} = \frac{0.05}{500} = 10^{-4}
$$

Since $\alpha = 10^{-4} \ll 1$:

$$
K_a = C\alpha^2 = 0.1 \times (10^{-4})^2 = 10^{-9}
$$

$$
\text{p}K_a = -\log(10^{-9}) = 9
$$

---

### Example 3: Solubility of $\text{AgCl}$ Correcting for Water Conductivity

**Problem:** The specific conductance of a saturated $\text{AgCl}$ solution is $2.12 \times 10^{-6}\text{ S cm}^{-1}$ and that of pure water is $6 \times 10^{-8}\text{ S cm}^{-1}$. Calculate the solubility of $\text{AgCl}$ if $\Lambda_{\text{eq}}^{\infty}(\text{AgCl}) = 103\text{ S cm}^2\text{ eq}^{-1}$.

**Idea / Strategy:** Subtract the background conductivity of water from the total solution conductivity to isolate $\kappa_{\text{AgCl}}$, then use $s = \frac{\kappa_{\text{AgCl}} \times 1000}{\Lambda_{\text{eq}}^{\circ}}$.

**Step 1: Correct for water conductivity.**

$$
\kappa_{\text{AgCl}} = \kappa_{\text{solution}} - \kappa_{\text{H}_2\text{O}} = 212 \times 10^{-8} - 6 \times 10^{-8} = 206 \times 10^{-8}\text{ S cm}^{-1}
$$

**Step 2: Calculate solubility $s$.**

$$
s = \frac{\kappa_{\text{AgCl}} \times 1000}{\Lambda_{\text{eq}}^{\circ}(\text{AgCl})} = \frac{206 \times 10^{-8} \times 1000}{103} = 2 \times 10^{-5}\text{ M}
$$

---

### Example 4: Finding $\Lambda^{\infty}$ for $\text{NH}_4\text{OH}$ from Strong Electrolytes

**Problem:** The values of $\Lambda^{\infty}$ for $\text{NH}_4\text{Cl}$, $\text{NaOH}$, and $\text{NaCl}$ are $129.8$, $248.1$, and $126.4\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$, respectively. Calculate $\Lambda^{\infty}$ for $\text{NH}_4\text{OH}$ solution.

**Idea / Strategy:** Combine the three strong electrolytes so that $\text{Na}^+$ and $\text{Cl}^-$ cancel, leaving $\lambda^{\infty}(\text{NH}_4^+) + \lambda^{\infty}(\text{OH}^-)$.

**Step 1: Set up the Kohlrausch combination.**

$$
\Lambda^{\infty}(\text{NH}_4\text{OH}) = \Lambda^{\infty}(\text{NH}_4\text{Cl}) + \Lambda^{\infty}(\text{NaOH}) - \Lambda^{\infty}(\text{NaCl})
$$

**Step 2: Substitute values and compute.**

$$
\Lambda^{\infty}(\text{NH}_4\text{OH}) = 129.8 + 248.1 - 126.4 = 251.5\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}
$$

---

### Example 5: Degree of Dissociation of Acetic Acid at $0.1\text{ M}$ and $0.001\text{ M}$

**Problem:** The equivalent conductivities of acetic acid at $298\text{ K}$ at concentrations of $0.1\text{ M}$ and $0.001\text{ M}$ are $5.20$ and $49.2\text{ S cm}^2\text{ eq}^{-1}$, respectively. Calculate the degree of dissociation of acetic acid at these concentrations, given $\lambda^{\infty}(\text{H}^+) = 349.8$ and $\lambda^{\infty}(\text{CH}_3\text{COO}^-) = 40.9\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$.

**Idea / Strategy:** First find $\Lambda_{\text{eq}}^{\infty}(\text{CH}_3\text{COOH})$ using Kohlrausch's law, then evaluate $\alpha = \frac{\Lambda_{\text{eq}}^c}{\Lambda_{\text{eq}}^{\infty}}$ at each concentration.

**Step 1: Evaluate $\Lambda_{\text{eq}}^{\infty}(\text{CH}_3\text{COOH})$.**

$$
\Lambda_{\text{eq}}^{\infty}(\text{CH}_3\text{COOH}) = \lambda^{\infty}(\text{H}^+) + \lambda^{\infty}(\text{CH}_3\text{COO}^-) = 349.8 + 40.9 = 390.7\text{ }\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}
$$

**Step 2: Evaluate $\alpha$ at $C = 0.1\text{ M}$.**

$$
\alpha = \frac{5.20}{390.7} = 0.013 \quad (1.3\%)
$$

**Step 3: Evaluate $\alpha$ at $C = 0.001\text{ M}$.**

$$
\alpha = \frac{49.2}{390.7} = 0.126 \quad (12.6\%)
$$

Notice how diluting the solution $100$-fold increases the degree of dissociation nearly tenfold, consistent with Ostwald's dilution law.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Kohlrausch's Law (Molar) | $\Lambda_m^{\infty}(\text{A}_x\text{B}_y) = x\lambda_m^{\infty}(\text{A}^{y+}) + y\lambda_m^{\infty}(\text{B}^{x-})$ | $\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$ or $\text{S m}^2\text{ mol}^{-1}$ |
| Kohlrausch's Law (Equivalent) | $\Lambda_{\text{eq}}^{\infty} = \lambda_{\text{eq}}^{\infty}(\text{cation}) + \lambda_{\text{eq}}^{\infty}(\text{anion})$ | $\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$ |
| Equivalent–Molar Relation | $\lambda_{\text{eq}}^{\circ} = \frac{\lambda_m^{\circ}}{\text{ion charge}}$; $\Lambda_{\text{eq}}^{\circ} = \frac{\Lambda_m^{\circ}}{n\text{-factor}}$ | $n$-factor = total cationic or anionic charge |
| Degree of Dissociation | $\alpha = \frac{\Lambda_m^c}{\Lambda_m^{\infty}} = \frac{\Lambda_{\text{eq}}^c}{\Lambda_{\text{eq}}^{\infty}}$ | Dimensionless (or $\times 100$ for $\%$) |
| Dissociation Constant | $K_c = \frac{C\alpha^2}{1 - \alpha}$ | $\text{mol L}^{-1}$ (for concentration $C$ in $\text{M}$) |
| Solubility (Sparingly Soluble Salt) | $s = \frac{\kappa \times 1000}{\Lambda_m^{\circ}}$ | $\kappa$ in $\text{S cm}^{-1}$, $\Lambda_m^{\circ}$ in $\text{S cm}^2\text{ mol}^{-1}$, $s$ in $\text{M}$ |
| Ionic Mobility | $u = \frac{\text{speed}}{dV/dx} = \frac{\Lambda}{ZF}$ | $\text{cm}^2\text{ V}^{-1}\text{ s}^{-1}$ or $\text{m}^2\text{ s}^{-1}\text{ V}^{-1}$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting stoichiometric coefficients in molar vs. equivalent equations:**
   - **Wrong:** $\Lambda_m^{\circ}(\text{BaSO}_4) = \Lambda_m^{\circ}(\text{BaCl}_2) + \Lambda_m^{\circ}(\text{Na}_2\text{SO}_4) - \Lambda_m^{\circ}(\text{NaCl})$
   - **Right:** $\Lambda_m^{\circ}(\text{BaSO}_4) = \Lambda_m^{\circ}(\text{BaCl}_2) + \Lambda_m^{\circ}(\text{Na}_2\text{SO}_4) - 2\Lambda_m^{\circ}(\text{NaCl})$ (you must subtract $2\text{NaCl}$ to cancel both $\text{Na}^+$ and both $\text{Cl}^-$ ions).

2. **Mixing $\Lambda_m^{\circ}$ and $\Lambda_{\text{eq}}^{\circ}$ for multivalent ions:**
   - **Wrong:** Writing $\Lambda_{\text{eq}}^{\circ}[\text{Al}_2(\text{SO}_4)_3] = \lambda_m^{\circ}(\text{Al}^{3+}) + \lambda_m^{\circ}(\text{SO}_4^{2-})$.
   - **Right:** Divide each ionic molar conductance by its charge: $\Lambda_{\text{eq}}^{\circ}[\text{Al}_2(\text{SO}_4)_3] = \frac{1}{3}\lambda_m^{\circ}(\text{Al}^{3+}) + \frac{1}{2}\lambda_m^{\circ}(\text{SO}_4^{2-})$.

3. **Forgetting to subtract $\kappa_{\text{H}_2\text{O}}$ in sparingly soluble salt problems:**
   - **Wrong:** Plugging $\kappa_{\text{solution}}$ directly into $s = \frac{\kappa \times 1000}{\Lambda_m^{\circ}}$ when the conductivity of pure water is given.
   - **Right:** Always use $\kappa_{\text{salt}} = \kappa_{\text{solution}} - \kappa_{\text{H}_2\text{O}}$ because the water itself contributes appreciably when the salt's solubility is tiny.

4. **Confusing SI ($\text{S m}^{-1}$, $\text{S m}^2\text{ mol}^{-1}$) and CGS ($\text{S cm}^{-1}$, $\text{S cm}^2\text{ mol}^{-1}$) units:**
   - **Wrong:** Using $\Lambda_m = \frac{\kappa \times 1000}{M}$ directly when $\kappa$ is in $\text{S m}^{-1}$.
   - **Right:** First convert $1\text{ S cm}^{-1} = 100\text{ S m}^{-1}$ (and $1\text{ S m}^2\text{ mol}^{-1} = 10^4\text{ S cm}^2\text{ mol}^{-1}$), or use $\Lambda_m = \frac{\kappa}{1000 \times M}$ in SI units.

---

## Quick Check (Try It Yourself)

**Question 1:** At infinite dilution, the molar conductances of $\text{Al}^{3+}$ and $\text{SO}_4^{2-}$ ions are $189\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$ and $160\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$, respectively. Calculate both the equivalent conductivity ($\Lambda_{\text{eq}}^{\infty}$) and the molar conductivity ($\Lambda_m^{\infty}$) of $\text{Al}_2(\text{SO}_4)_3$ at infinite dilution.

<details>
<summary>Show Answer & Explanation</summary>

First, divide each ionic molar conductance by its charge to get the equivalent conductivity:

$$\Lambda_{\text{eq}}^{\infty}[\text{Al}_2(\text{SO}_4)_3] = \frac{1}{3}\lambda_m^{\infty}(\text{Al}^{3+}) + \frac{1}{2}\lambda_m^{\infty}(\text{SO}_4^{2-}) = \frac{189}{3} + \frac{160}{2} = 63 + 80 = 143\text{ }\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$$

Next, multiply by the $n$-factor (total positive or negative charge per formula unit, which is $2 \times 3 = 6$) to get the molar conductivity:

$$\Lambda_m^{\infty}[\text{Al}_2(\text{SO}_4)_3] = \Lambda_{\text{eq}}^{\infty} \times 6 = 143 \times 6 = 858\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$$

</details>

**Question 2:** In a conductometric titration of $\text{AgNO}_3(\text{aq})$ against $\text{NaCl}(\text{aq})$, why does the conductance remain nearly constant up to the equivalence point and then increase?

<details>
<summary>Show Answer & Explanation</summary>

Before the equivalence point, each $\text{Ag}^+$ ion ($\lambda_m^{\infty} = 62.1\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$) is replaced by a $\text{Na}^+$ ion ($\lambda_m^{\infty} = 50.1\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$), while $\text{AgCl}$ precipitates out and contributes negligibly to conductance. Because $\text{Ag}^+$ and $\text{Na}^+$ have similar ionic conductivities, the total conductance barely changes. After the equivalence point, excess $\text{Na}^+$ and $\text{Cl}^-$ ions accumulate in solution, causing conductance to rise steadily.

</details>

**Question 3:** Why is the equivalent conductance of caproate ($\text{CH}_3(\text{CH}_2)_4\text{CO}_2^-$, $\sim 28\text{ }\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$) significantly lower than that of formate ($\text{HCO}_2^-$, $\sim 52\text{ }\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$) at $25^\circ\text{C}$?

<details>
<summary>Show Answer & Explanation</summary>

Both anions carry the same $-1$ charge, but as the hydrocarbon chain lengthens from formate to caproate, the bulk (size) of the ion increases. Greater bulk lowers the **ionic mobility ($u$)** in water, which directly decreases both $\lambda_{\text{eq}}^{\circ}$ and $\lambda_m^{\circ}$.

</details>

