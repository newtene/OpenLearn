# Coagulation and Protection of Colloids

## Introduction

Why does muddy river water suddenly turn clear and drop its silt to the riverbed where it meets the salty ocean? Why can cow's milk curdle more easily than human milk, and how do superior pen inks flow smoothly without clogging the nib? Both phenomena come down to a tug-of-war between **colloidal stability** and **coagulation**.

Think of colloidal particles in a sol like identical tiny magnets carrying the same electric charge. Because like charges repel, the particles push one another away and stay suspended indefinitely instead of clumping together and settling under gravity. If you strip away or neutralise that protective charge or strip away the surrounding water shell in a solvent-loving sol the particles finally collide, stick together, and drop out of the liquid. Conversely, if you wrap fragile particles in a protective "coat" of a solvent-loving colloid, they can survive conditions that would otherwise destroy them.

Before diving in, make sure you are comfortable with two basic ideas from earlier in this chapter:
- **Lyophobic vs. lyophilic sols**: Lyophobic (solvent-hating) sols have little affinity for the dispersion medium and are unstable, whereas lyophilic (solvent-loving) sols are heavily hydrated and much more stable.
- **Charge on colloidal particles**: Sol particles carry a characteristic positive or negative surface charge (for example, $\text{Fe(OH)}_3$ sol is positively charged, while $\text{As}_2\text{S}_3$ and gold sols are negatively charged) surrounded by a Helmholtz electric double layer.

---

## What Is Coagulation (Flocculation)?

Colloidal sols remain stable because electric charges on the colloidal particles create mutual electrostatic repulsion, preventing the particles from coming close to one another and coalescing. If this charge is removed by any means, the particles aggregate immediately and precipitate out of the dispersion medium.

![Diagram showing the electric double layer, slipping plane, and zeta potential around a charged colloidal particle in a dispersion medium](assets/zeta-potential-double-layer.webp)
*Figure: Electric double layer and zeta potential around a charged colloidal particle; neutralising this charge removes repulsion and causes coagulation.*

- **Coagulation (or flocculation)** is the process by which the particles of the dispersed phase in a sol are precipitated.
- **Coagulum** is the precipitate formed after the sol has been coagulated.

```mermaid
flowchart LR
    A["Stable Sol (Like-charged particles repel)"] --> B["Charge Removed or Neutralised"]
    B --> C["Particles Aggregate and Coalesce"]
    C --> D["Precipitate Settles (Coagulum)"]
```

---

## Methods for Coagulating a Sol

There are four main ways to break the stability of a colloidal sol and cause coagulation.

### 1. Addition of Electrolytes (Hardy-Schulze Rule)

When an excess of an electrolyte is added to a lyophobic sol, the colloidal particles take up ions carrying a charge **opposite** to the charge present on the particles themselves. This neutralises the surface charge, eliminates the electrostatic repulsion, and causes the particles to aggregate and precipitate.

- The ion responsible for neutralising the charge on the colloidal particles is called the **flocculating ion** (or coagulating ion).

**Intuition before the rule:** Imagine trying to neutralise negatively charged particles suspended in water. A triply charged cation ($\text{Al}^{3+}$) delivers three times the positive charge per ion compared to a singly charged cation ($\text{Na}^+$), so far fewer $\text{Al}^{3+}$ ions are needed to collapse the electric double layer and trigger coagulation.

This observation is summarised by the **Hardy-Schulze Rule**:
1. Only the ions carrying a charge **opposite** to that of the sol particles are effective in causing coagulation of the sol.
2. The **coagulating power** of an electrolyte increases steeply with the valency ($z$) of the flocculating ion specifically, it is directly proportional to the fourth power of the valency of the ion causing coagulation:

$$
\text{Coagulating power} \propto z^4
$$

From this rule, we get two standard orders of flocculating power:
- **For a negatively charged sol** (such as $\text{As}_2\text{S}_3$ sol), cations are the flocculating ions:

$$
\text{Al}^{3+} > \text{Ba}^{2+} > \text{Na}^+
$$

- **For a positively charged sol** (such as $\text{Fe(OH)}_3$ sol), anions are the flocculating ions:

$$
[\text{Fe(CN)}_6]^{4-} > \text{PO}_4^{3-} > \text{SO}_4^{2-} > \text{Cl}^-
$$

#### Flocculation Value (Coagulation Value)

To compare electrolytes quantitatively, chemists measure how little of an electrolyte is needed to precipitate a sol under standard conditions.

- **Flocculation value** is the minimum concentration of an electrolyte, expressed in **millimoles per litre ($\text{mmol/L}$)**, required to cause precipitation of a sol in **$2\text{ hours}$**.
- Because a more powerful coagulating ion needs a *smaller* concentration to do the job, **flocculation value is inversely related to coagulating power**:

$$
\text{Coagulating power} \propto \frac{1}{\text{Flocculation value}}
$$

**Intuition before the table:** Notice how dramatically the required concentration drops as the charge on the active ion increases from $1$ to $2$ to $3$ or $4$. Even a tiny fraction of a millimole per litre of $\text{AlCl}_3$ or $\text{K}_4[\text{Fe(CN)}_6]$ accomplishes what tens or hundreds of millimoles per litre of $\text{NaCl}$ or $\text{KCl}$ are needed for.

| S.No. | Arsenious Sulphide Sol ($\text{As}_2\text{S}_3$, Negative Sol)   Electrolyte | Coagulation Value ($\text{mmol/L}$) | Ferric Hydroxide Sol ($\text{Fe(OH)}_3$, Positive Sol)   Electrolyte | Coagulation Value ($\text{mmol/L}$) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | $\text{NaCl}$ | $52$ | $\text{KCl}$ | $132$ |
| 2 | $\text{KCl}$ | $51$ | $\text{K}_2\text{CrO}_3$ | $0.225$ |
| 3 | $\text{BaCl}_2$ | $0.69$ | $\text{K}_2\text{SO}_4$ | $0.21$ |
| 4 | $\text{MgSO}_4$ | $0.22$ | $\text{K}_3[\text{Fe(CN)}_6]$ | $0.096$ |
| 5 | $\text{AlCl}_3$ | $0.093$ | $\text{K}_4[\text{Fe(CN)}_6]$ | $0.085$ |

### 2. Physical Methods

Some sols can be coagulated without adding any electrolyte at all, using physical treatments:
- **Mechanical treatment**
- **Heating or cooling** (for example, heating increases particle collisions and can desorb stabilising ions)
- **Irradiation**
- **Vigorous shaking**
- **Treatment with electric current** (as in **electrophoresis**, where charged sol particles migrate to the oppositely charged electrode, lose their charge, aggregate, and precipitate out at the bottom)

### 3. Continuous Dialysis

A colloidal system requires trace amounts of electrolytes for its stability those ions form the electric double layer that keeps particles apart. If a sol is subjected to **continuous dialysis**, even these essential trace electrolytes diffuse out through the semipermeable membrane, leaving the colloidal system unstable and causing it to coagulate.

![Diagram showing small solute ions diffusing across a semipermeable membrane while larger colloidal particles are retained](assets/dialysis-membrane.webp)
*Figure: Diffusion of dissolved electrolyte ions across a semipermeable membrane during dialysis; continuous dialysis removes trace stabilising electrolytes and leads to coagulation.*

### 4. Salting Out (Coagulation of Lyophilic Sols)

Lyophilic (hydrophilic) sols are much more stable than lyophobic sols because, in addition to any surface charge, each particle is surrounded by an **envelope of solvent (hydration layer)**.

Adding a small amount of electrolyte does not coagulate a lyophilic sol. However, coagulation of a lyophilic sol can be achieved by adding **sufficiently high concentrations of certain ions** a process called **salting out**.

- **Mechanism**: Salting out occurs because the added ions have a strong tendency to become **solvated** (hydrated), which pulls away and removes the adsorbed water layer from the dispersed colloidal particles. (In general, coagulating a hydrophilic sol requires a dehydrating agent in addition to an electrolyte.)

---

## Protection of Colloids

What if we want to *prevent* a fragile hydrophobic sol from coagulating when electrolytes are added? We can borrow the stability of a hydrophilic colloid.

When certain hydrophilic colloids such as **gum, gelatin, or agar-agar** are added to a hydrophobic colloid, the stability of the hydrophobic colloid increases markedly. The addition of small amounts of electrolytes no longer causes precipitation.

- **Protection** is the action of a hydrophilic colloid in preventing the precipitation of a hydrophobic colloid by electrolytes.
- The hydrophilic colloid added for this purpose is called a **protective colloid**.
- **Conversion from irreversible to reversible**: A protective colloid not only increases stability against electrolytes, but also allows the protected hydrophobic colloid to be evaporated to dryness and then **peptised back into the colloidal state simply by shaking with water**. Thus, protection converts an irreversible (hydrophobic) colloid into a reversible colloid.

### How Protection Works (Mutual Adsorption)

The particles of the protective colloid get adsorbed onto the surface of the hydrophobic colloid particles, forming a **protective layer** around them. This physical barrier prevents the precipitating electrolyte ions from reaching and neutralising the hydrophobic particles.

According to the modern view, the increased stability arises from **mutual adsorption** of the hydrophilic and hydrophobic colloids. It does not matter which colloid is adsorbed on which in fact, whichever particles are **smaller** (whether of the protective colloid or of the hydrophobic colloid) are adsorbed onto the surface of the **bigger** particles.

### Everyday and Practical Examples of Protection

1. **Blood**: Sparingly soluble substances such as $\text{Ca}_3(\text{PO}_4)_2$ are held in the colloidal state in blood due to the protective action of blood proteins.
2. **Pen inks**: Superior pen inks contain protective colloids to prevent the ink particles from coagulating and clogging the pen.
3. **Human milk vs. cow's milk**: Casein (a milk protein) is better protected in human milk than in cow's milk; as a result, cow's milk is more easily coagulated.
4. **Medicinal silver powders**: **Protargol** and **Argyrol** powders are protected forms of colloidal silver.

---

## Measuring Protective Power: Gold Number and Congo-Rubin Number

Different hydrophilic colloids differ widely in how effectively they protect a hydrophobic sol. Two quantitative scales are used to compare them.

### Zsigmondy's Gold Number

**Intuition before the definition:** To test how strong a protective colloid is, you add a measured amount of it to a standard red gold sol and then try to precipitate the gold sol with salt ($\text{NaCl}$). A *strong* protector needs only a tiny mass to save the gold sol, whereas a *weak* protector needs a much larger mass.

According to **Zsigmondy**, the **gold number** is defined as:
> The number of **milligrams ($\text{mg}$)** of the protective colloid which must be added to **$10\text{ cc}$ ($10\text{ mL}$)** of a given gold sol so as to just prevent its precipitation by the addition of **$1\text{ cc}$ ($1\text{ mL}$)** of **$10\%$ $\text{NaCl}$ solution**.

- **Inverse relationship**: **Smaller the gold number, higher the protective power** of the colloid:

$$
\text{Protective power} \propto \frac{1}{\text{Gold number}}
$$

**Intuition before the table:** Look at the range of values below. Gelatin needs less than a hundredth of a milligram to protect the gold sol, making it thousands of times more effective as a protective colloid than ordinary starch.

| S.No. | Protective Colloid | Gold Number ($\text{mg}$) |
| :--- | :--- | :--- |
| 1 | Gelatin | $0.005 - 0.01$ |
| 2 | Hemoglobin | $0.03$ |
| 3 | Egg albumin | $0.08 - 0.10$ |
| 4 | Gum arabic | $0.15$ |
| 5 | Sodium oleate | $0.4$ |
| 6 | Gum tragacanth | $2$ |
| 7 | Potato starch | $25$ |
| 8 | Starch | $25 - 50$ |

### Ostwald's Congo-Rubin Number

Protective power was also measured by **Ostwald** using a dye indicator instead of a gold sol:

- **Congo-Rubin number** is the amount of a protective colloid in **milligrams ($\text{mg}$)** that prevents a colour change in **$100\text{ mL}$** of **$0.01\%$ Congo-Rubin dye solution** to which **$0.16\text{ g equivalent}$ of $\text{KCl}$** is added, when observed after **$10 - 15\text{ minutes}$**.

Just like the gold number, a smaller Congo-Rubin number corresponds to greater protective power.

---

## Progressive Worked Examples

### Example 1: Coagulating a Ferric Hydroxide Sol (Qualitative)

Suppose you have a freshly prepared red sol of ferric hydroxide, $\text{Fe(OH)}_3$, made by adding $\text{FeCl}_3$ to excess hot water. Which of the following electrolytes will coagulate it most effectively at the same molar concentration: $\text{KCl}$, $\text{K}_2\text{SO}_4$, $\text{K}_3[\text{Fe(CN)}_6]$, or $\text{K}_4[\text{Fe(CN)}_6]$?

**Idea / Strategy:** Identify the charge on the $\text{Fe(OH)}_3$ sol, pick the oppositely charged ion (the flocculating ion) from each electrolyte, and apply the Hardy-Schulze rule ($\text{coagulating power} \propto z^4$).

1. **Determine the charge on the sol:** $\text{Fe(OH)}_3$ sol prepared by hydrolysing $\text{FeCl}_3$ in hot water adsorbs $\text{Fe}^{3+}$ ions and is **positively charged**.
2. **Identify the flocculating ion for each electrolyte:** Because the sol is positive, the **anions** are responsible for coagulation:
   - From $\text{KCl}$: $\text{Cl}^-$ ($z = 1$)
   - From $\text{K}_2\text{SO}_4$: $\text{SO}_4^{2-}$ ($z = 2$)
   - From $\text{K}_3[\text{Fe(CN)}_6]$: $[\text{Fe(CN)}_6]^{3-}$ ($z = 3$)
   - From $\text{K}_4[\text{Fe(CN)}_6]$: $[\text{Fe(CN)}_6]^{4-}$ ($z = 4$)
3. **Compare coagulating powers:** By the Hardy-Schulze rule, coagulating power increases rapidly with the magnitude of the anion's charge:

$$
[\text{Fe(CN)}_6]^{4-} > [\text{Fe(CN)}_6]^{3-} > \text{SO}_4^{2-} > \text{Cl}^-
$$

Therefore, **$\text{K}_4[\text{Fe(CN)}_6]$** will coagulate the ferric hydroxide sol most effectively (which matches its lowest coagulation value of $0.085\text{ mmol/L}$ in the data table).

---

### Example 2: Comparing Minimum Mass or Volume Using Flocculation Values

Using the coagulation value table, suppose you want to coagulate $1\text{ L}$ of ferric hydroxide sol using either $\text{KCl}$ (coagulation value $= 132\text{ mmol/L}$) or $\text{K}_2\text{SO}_4$ (coagulation value $= 0.21\text{ mmol/L}$). How many millimoles of each electrolyte are required, and what is the ratio of their coagulating powers?

**Idea / Strategy:** Use the definition of flocculation value (minimum $\text{mmol/L}$ needed in $2\text{ hours}$) and the inverse relation between coagulating power and flocculation value.

1. **Millimoles needed for $1\text{ L}$ of $\text{Fe(OH)}_3$ sol:**
   - For $\text{KCl}$: $132\text{ mmol/L} \times 1\text{ L} = 132\text{ mmol}$
   - For $\text{K}_2\text{SO}_4$: $0.21\text{ mmol/L} \times 1\text{ L} = 0.21\text{ mmol}$
2. **Ratio of coagulating powers:** Since $\text{coagulating power} \propto \frac{1}{\text{flocculation value}}$,

$$
\frac{\text{Coagulating power of }\text{K}_2\text{SO}_4}{\text{Coagulating power of }\text{KCl}} = \frac{132}{0.21} \approx 628.6
$$

So $\text{K}_2\text{SO}_4$ (with divalent $\text{SO}_4^{2-}$) is over $600$ times more effective than $\text{KCl}$ (with monovalent $\text{Cl}^-$) at coagulating $\text{Fe(OH)}_3$ sol.

---

### Example 3: Interpreting Gold Numbers

You are given $100\text{ mL}$ of a gold sol and want to protect it against precipitation by $10\text{ mL}$ of $10\%$ $\text{NaCl}$ solution using **gelatin** (gold number $= 0.005 - 0.01\text{ mg}$) instead of **potato starch** (gold number $= 25\text{ mg}$). What is the minimum mass of gelatin required to guarantee protection, and how does it compare with potato starch?

**Idea / Strategy:** Scale the Zsigmondy definition ($10\text{ mL}$ gold sol + $1\text{ mL}$ of $10\%$ $\text{NaCl}$) by the volume ratio ($100\text{ mL} / 10\text{ mL} = 10$).

1. **Check the test scale:** Both the gold sol volume ($100\text{ mL}$ vs. $10\text{ mL}$) and the $10\%$ $\text{NaCl}$ volume ($10\text{ mL}$ vs. $1\text{ mL}$) are $10$ times the standard Zsigmondy quantities.
2. **Calculate the required mass of gelatin:** Taking the upper bound of gelatin's gold number ($0.01\text{ mg}$ per $10\text{ mL}$) to ensure protection:

$$
\text{Mass of gelatin} = 0.01\text{ mg} \times 10 = 0.1\text{ mg}
$$

   (Even at the lower bound of $0.005\text{ mg}$ per $10\text{ mL}$, it is $0.05\text{ mg}$.)
3. **Compare with potato starch:** For $100\text{ mL}$ of gold sol, potato starch would require:

$$
\text{Mass of potato starch} = 25\text{ mg} \times 10 = 250\text{ mg}
$$

Because gelatin's gold number is $2500$ to $5000$ times smaller than potato starch's, gelatin has far higher protective power.

---

## Quick Formula Summary

| Quantity | Formula / Relation | Meaning / Units |
| :--- | :--- | :--- |
| Coagulating power (Hardy-Schulze) | $\text{Coagulating power} \propto z^4$ | $z$ is the valency of the oppositely charged flocculating ion |
| Flocculation value | $\text{Coagulating power} \propto \frac{1}{\text{Flocculation value}}$ | Minimum electrolyte concentration ($\text{mmol/L}$) to precipitate a sol in $2\text{ hours}$ |
| Protective power (Gold number) | $\text{Protective power} \propto \frac{1}{\text{Gold number}}$ | $\text{mg}$ of protective colloid in $10\text{ cc}$ gold sol preventing precipitation by $1\text{ cc}$ of $10\%$ $\text{NaCl}$ |
| Congo-Rubin number | $\text{Protective power} \propto \frac{1}{\text{Congo-Rubin number}}$ | $\text{mg}$ preventing colour change in $100\text{ mL}$ of $0.01\%$ Congo-Rubin dye with $0.16\text{ g eq}$ $\text{KCl}$ in $10 - 15\text{ min}$ |

---

## Common Mistakes and JEE Traps

1. **Picking the ion with the SAME charge as the sol**
   - **Wrong:** Thinking $\text{AlCl}_3$ coagulates a positive $\text{Fe(OH)}_3$ sol strongly because $\text{Al}^{3+}$ has a $+3$ charge.
   - **Right:** By the Hardy-Schulze rule, only the **oppositely charged** ion acts as the flocculating ion. For positive $\text{Fe(OH)}_3$ sol, $\text{AlCl}_3$ only supplies monovalent $\text{Cl}^-$, so it is weak compared to $\text{K}_2\text{SO}_4$ ($\text{SO}_4^{2-}$) or $\text{K}_4[\text{Fe(CN)}_6]$ ($[\text{Fe(CN)}_6]^{4-}$).

2. **Confusing "larger gold number" with "better protection"**
   - **Wrong:** Assuming starch (gold number $25 - 50$) is a stronger protective colloid than gelatin (gold number $0.005 - 0.01$).
   - **Right:** Gold number is the *minimum mass needed* to protect the sol, so a **smaller** gold number means **higher** protective power.

3. **Assuming lyophilic sols coagulate just like lyophobic sols with a trace of electrolyte**
   - **Wrong:** Expecting a small amount of $\text{NaCl}$ to coagulate gelatin or starch sol.
   - **Right:** Lyophilic sols are stabilised by both charge and a hydration envelope, so they require **salting out** using high concentrations of strongly solvating ions (or a dehydrating agent plus electrolyte).

---

## Quick Check (Try It Yourself)

1. Arrange the following electrolytes in **increasing order of their flocculation values** for a negatively charged $\text{As}_2\text{S}_3$ sol: $\text{AlCl}_3$, $\text{NaCl}$, $\text{BaCl}_2$.

<details>
<summary>Show Answer & Explanation</summary>

Because $\text{As}_2\text{S}_3$ is a negatively charged sol, the cations ($\text{Al}^{3+}$, $\text{Ba}^{2+}$, $\text{Na}^+$) are the flocculating ions. By the Hardy-Schulze rule, coagulating power follows $\text{Al}^{3+} > \text{Ba}^{2+} > \text{Na}^+$. Since flocculation value is inversely proportional to coagulating power, the **increasing order of flocculation values** is:

$$
\text{AlCl}_3 < \text{BaCl}_2 < \text{NaCl}
$$

(From the table: $0.093 < 0.69 < 52\text{ mmol/L}$.)

</details>

2. Three protective colloids $X$, $Y$, and $Z$ have gold numbers $0.03$, $2$, and $0.15$, respectively. Rank them from **lowest to highest protective power**, and identify which one matches hemoglobin in the data table.

<details>
<summary>Show Answer & Explanation</summary>

Protective power is inversely proportional to gold number. Ranking from lowest to highest protective power (largest to smallest gold number):

$$
Y\,(2) < Z\,(0.15) < X\,(0.03)
$$

Colloid $X$ (gold number $0.03$) matches **hemoglobin** ($Z$ matches gum arabic, and $Y$ matches gum tragacanth).

</details>

3. Why does continuous dialysis eventually cause a colloidal sol to coagulate, even though dialysis is normally used to purify a sol?

<details>
<summary>Show Answer & Explanation</summary>

A colloidal sol requires trace amounts of electrolytes to maintain the surface charge (electric double layer) that keeps particles repelling one another. While normal dialysis removes excess electrolyte impurities, **continuous dialysis** removes even those essential trace electrolytes, making the sol unstable and causing it to coagulate.

</details>

