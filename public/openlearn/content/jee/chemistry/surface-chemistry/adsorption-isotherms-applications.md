## Introduction

Imagine a crowded parking lot outside a concert venue. As more cars arrive (higher pressure), empty spots fill up quickly at first. Eventually, however, almost every spot is taken, and even a huge line of waiting cars cannot squeeze more vehicles into a single-layer lot.

This everyday scene captures the essence of **adsorption isotherms** mathematical relationships that describe how much gas or dissolved substance (the **adsorbate**) sticks to the surface of a solid (the **adsorbent**) as pressure or concentration changes at a constant temperature. Understanding these curves is essential because adsorption drives real-world processes ranging from purifying drinking water and removing toxic gases in coal mines to accelerating industrial chemical reactions.

**Prerequisites:** Before diving in, you should be comfortable with:
- The difference between **adsorption** (surface accumulation) and **absorption** (bulk penetration).
- Basic logarithms ($\log_{10}$) and the equation of a straight line ($y = mx + c$).
- The concept of dynamic chemical equilibrium (when forward and reverse rates become equal).

---

## Freundlich Adsorption Isotherm (1909)

When we keep the temperature constant and gradually increase the pressure $P$ of a gas over a solid adsorbent of mass $m$, the mass of gas adsorbed ($x$) increases. Plotting the **extent of adsorption** ($x/m$) against pressure $P$ at constant temperature gives an **adsorption isotherm**.

![Freundlich adsorption isotherm curve showing extent of adsorption increasing with pressure at a decreasing rate](assets/freundlich-isotherm.webp)
*Figure: Shape of a Freundlich adsorption isotherm showing how adsorption rises rapidly at low pressure and slows down as pressure increases.*

To describe this curve mathematically, Herbert Freundlich proposed an empirical relationship in 1909. Rather than deriving it from molecular theory, he noticed that $x/m$ grows with a fractional power of pressure:

$$
\frac{x}{m} = k P^{1/n} \quad (n > 1)
$$

Here:
- $x$ is the mass of gas adsorbed.
- $m$ is the mass of the solid adsorbent.
- $P$ is the equilibrium pressure of the gas.
- $k$ and $n$ are constants that depend on the nature of the gas, the nature of the solid adsorbent, and the temperature.

Because $n > 1$, the exponent $1/n$ lies between $0$ and $1$. This means adsorption increases rapidly at low pressures and then slows down as the surface gets more crowded.

### Graphical Determination of $k$ and $n$

A curved graph is hard to read accurately, so chemists convert the Freundlich equation into a straight line by taking the base-10 logarithm of both sides:

$$
\log\left(\frac{x}{m}\right) = \log k + \frac{1}{n} \log P
$$

Compare this to the standard straight-line equation $y = c + m_{\text{slope}} x$:
- $y = \log(x/m)$
- $x_{\text{axis}} = \log P$
- **Slope** $= \tan\theta = \frac{1}{n}$ (where $\theta$ is the angle the line makes with the horizontal $\log P$ axis)
- **$y$-intercept** $= \log k$

By plotting $\log(x/m)$ on the vertical axis against $\log P$ on the horizontal axis, you obtain a straight line. Measuring its angle $\theta$ gives $1/n$ (and thus $n$), while reading where the line crosses the vertical axis gives $\log k$ (and thus $k$).

### Failure at High Pressure

Although the Freundlich isotherm works well at low and moderate pressures, **it fails at high pressure**. Experimentally, once the adsorbent surface becomes saturated with gas molecules, $x/m$ levels off and becomes independent of pressure. However, the equation $x/m = k P^{1/n}$ predicts that $x/m$ will keep increasing indefinitely as $P$ grows, which does not match reality.

---

## Langmuir Adsorption Isotherm

To overcome the empirical limitations of the Freundlich model and explain why adsorption saturates at high pressure, Irving Langmuir derived an isotherm theoretically using kinetic equilibrium.

### Assumptions of the Langmuir Model

Langmuir's derivation rests on three key assumptions:
1. **Monolayer adsorption:** The adsorbed gas forms a layer only one molecule thick on the solid surface. Once a site is occupied, no further molecules can adsorb on top of it.
2. **Uniform solid surface:** All adsorption sites on the solid surface are energetically identical and uniform.
3. **No lateral interactions:** Adsorbate particles sitting on the surface do not attract or repel neighbouring adsorbate particles.

### Step-by-Step Derivation

Consider a gas $\text{X(g)}$ adsorbing onto a solid surface $\text{M(s)}$ to form an adsorbed surface complex $\text{M–X(s)}$. This sets up a dynamic equilibrium between **adsorption** (forward process) and **desorption** (reverse process):

$$
\text{M(s)} + \text{X(g)} \rightleftharpoons \text{M–X(s)}
$$

Let $\theta$ be the **fraction of the total surface area already occupied** by adsorbate particles at any instant. Then $(1 - \theta)$ is the fraction of the surface that remains bare and available for adsorption.

### Step 1: Rate of Adsorption ($r_a$)

For a gas molecule to adsorb, it must collide with an unoccupied site. Therefore, the rate of adsorption is proportional to both the gas pressure $P$ (which controls how often molecules hit the surface) and the fraction of bare surface $(1 - \theta)$:

$$
r_a \propto P \quad \text{and} \quad r_a \propto (1 - \theta)
$$

Introducing the adsorption rate constant $K_a$:

$$
r_a = K_a P (1 - \theta)
$$

### Step 2: Rate of Desorption ($r_d$)

For a molecule to leave the surface, it must already be adsorbed there. Thus, the rate of desorption is directly proportional to the occupied fraction $\theta$:

$$
r_d \propto \theta \implies r_d = K_d \theta
$$

where $K_d$ is the desorption rate constant.

### Step 3: Applying Dynamic Equilibrium

At equilibrium, the rate of adsorption equals the rate of desorption ($r_a = r_d$):

$$
K_a P (1 - \theta) = K_d \theta
$$

Expand the left-hand side and group all terms containing $\theta$:

$$
K_a P - K_a P \theta = K_d \theta
$$

$$
K_a P = (K_d + K_a P)\theta
$$

Solve for $\theta$:

$$
\theta = \frac{K_a P}{K_d + K_a P}
$$

Divide both numerator and denominator by $K_d$, and define the equilibrium constant $K_{\text{eq}} = \frac{K_a}{K_d}$:

$$
\theta = \frac{(K_a / K_d) P}{1 + (K_a / K_d) P} = \frac{K_{\text{eq}} P}{1 + K_{\text{eq}} P}
$$

### Step 4: Expressing in Terms of Extent of Adsorption ($x/m$)

Because the mass of gas adsorbed per unit mass of adsorbent ($x/m$) is directly proportional to the fraction of surface covered ($\theta$), we can write $\frac{x}{m} = K \theta$ (where $K$ is a proportionality constant representing maximum monolayer capacity):

$$
\frac{x}{m} = K \left( \frac{K_{\text{eq}} P}{1 + K_{\text{eq}} P} \right) = \frac{a P}{1 + b P}
$$

where $a = K K_{\text{eq}}$ and $b = K_{\text{eq}}$ are constants at a given temperature.

### Limiting Cases of the Langmuir Isotherm

The Langmuir equation naturally explains how adsorption behaves across the entire pressure range:

| Pressure Regime | Approximation | Resulting Equation | Effective Order in $P$ | Physical Meaning |
| :--- | :--- | :--- | :--- | :--- |
| **Low pressure** | $bP \ll 1$, so $1 + bP \approx 1$ | $\frac{x}{m} \approx aP$ | **First order** | Most surface sites are empty; adsorption rises linearly with $P$. |
| **High pressure** | $bP \gg 1$, so $1 + bP \approx bP$ | $\frac{x}{m} \approx \frac{aP}{bP} = \frac{a}{b}$ | **Zero order** | Surface is saturated ($\theta \to 1$); adsorption becomes constant. |

---

## Adsorption from Solution Phase

Solids do not only adsorb gases they can also adsorb **solutes from solutions**. For example:
- When an aqueous solution of acetic acid is shaken with charcoal, part of the acid is adsorbed by the charcoal, decreasing the acid concentration in the solution.
- When a litmus solution is shaken with charcoal, the charcoal adsorbs the dye and the solution becomes colourless.

### Factors Affecting Adsorption from Solution

Experimental observations show that the extent of adsorption from solution depends on four main factors:
1. **Temperature:** The extent of adsorption **decreases** with an increase in temperature.
2. **Surface area of adsorbent:** The extent of adsorption **increases** with an increase in the surface area of the adsorbent.
3. **Solute concentration:** The extent of adsorption depends on the concentration of the solute in the solution.
4. **Nature of adsorbent and adsorbate:** Different solid-solute pairs interact with different strengths.

### Freundlich Equation for Solutions

Although the exact mechanism of adsorption from solution is complex, the Freundlich equation describes it approximately if we replace gas pressure $P$ with the **equilibrium concentration** $C$ of the solute (the concentration remaining once adsorption is complete):

$$
\frac{x}{m} = k C^{1/n}
$$

Taking logarithms gives the same linear form, $\log(x/m) = \log k + \frac{1}{n}\log C$, which allows graphical determination of $k$ and $n$ just as in gas-solid adsorption.

---

## Progressive Worked Examples

### Example 1: Calculating Mass of $\text{NH}_3$ Adsorbed from a $\log(x/m)$ vs. $\log P$ Graph

**Problem:** A graph between $\log(x/m)$ and $\log P$ is provided for the adsorption of $\text{NH}_3$ gas on a metal surface. The straight line makes an angle $\theta = 45^\circ$ with the horizontal axis and has a $y$-intercept of $0.3$. Calculate the weight of $\text{NH}_3$ gas adsorbed by $50\text{ g}$ of the metal surface at $2\text{ atm}$ pressure.

**Idea / Strategy:** Compare the given linear graph with the logarithmic Freundlich equation $\log(x/m) = \frac{1}{n}\log P + \log k$ to extract $n$ from the slope ($\tan\theta$) and $k$ from the intercept ($\log k$). Then substitute $m = 50\text{ g}$ and $P = 2\text{ atm}$ into $x/m = k P^{1/n}$ to solve for $x$.

**Step 1:** Write the logarithmic form of Freundlich's adsorption isotherm:

$$
\log\left(\frac{x}{m}\right) = \frac{1}{n}\log P + \log k
$$

**Step 2:** Find $n$ from the slope of the line:

$$
\text{Slope} = \tan 45^\circ = 1
$$

Since $\text{Slope} = \frac{1}{n}$:

$$
\frac{1}{n} = 1 \implies n = 1
$$

**Step 3:** Find $k$ from the $y$-intercept:

$$
\text{Intercept} = \log k = 0.3
$$

Using $\log_{10} 2 \approx 0.3$:

$$
\log k = \log 2 \implies k = 2
$$

**Step 4:** Write the specific isotherm equation and substitute $m = 50\text{ g}$ and $P = 2\text{ atm}$:

$$
\frac{x}{m} = 2 P^1
$$

$$
\frac{x}{50\text{ g}} = 2 \times 2 = 4
$$

$$
x = 4 \times 50\text{ g} = 200\text{ g}
$$

Thus, the mass of $\text{NH}_3$ gas adsorbed on $50\text{ g}$ of the metal surface is **$200\text{ g}$**.

---

### Example 2: Fractional Surface Coverage and Limiting Behaviour in the Langmuir Isotherm

**Problem:** For a gas adsorbing onto a uniform metal surface according to the Langmuir isotherm, the equilibrium constant is $K_{\text{eq}} = 0.5\text{ atm}^{-1}$.
(a) Calculate the fraction of surface covered ($\theta$) at $P = 2\text{ atm}$.
(b) What happens to $\theta$ and $x/m$ if the pressure is increased to a very high value ($K_{\text{eq}} P \gg 1$)?

**Idea / Strategy:** Substitute $K_{\text{eq}}$ and $P$ directly into the Langmuir coverage equation $\theta = \frac{K_{\text{eq}} P}{1 + K_{\text{eq}} P}$ for part (a), and apply the high-pressure limit $1 + K_{\text{eq}} P \approx K_{\text{eq}} P$ for part (b).

**Step 1:** Substitute $K_{\text{eq}} = 0.5\text{ atm}^{-1}$ and $P = 2\text{ atm}$ into the Langmuir equation:

$$
\theta = \frac{K_{\text{eq}} P}{1 + K_{\text{eq}} P} = \frac{0.5 \times 2}{1 + (0.5 \times 2)} = \frac{1}{1 + 1} = 0.5
$$

At $2\text{ atm}$, exactly **$50\%$** ($\theta = 0.5$) of the surface sites are occupied.

**Step 2:** Evaluate the high-pressure limit ($K_{\text{eq}} P \gg 1$):

$$
\theta \approx \frac{K_{\text{eq}} P}{K_{\text{eq}} P} = 1
$$

Since $\frac{x}{m} = K\theta$, at very high pressure $\frac{x}{m} \to K$ (a constant). Adsorption becomes **zero order** with respect to pressure because the monolayer is completely full.

---

## Ten Applications of Adsorption

Because adsorption concentrates molecules at interfaces selectively and efficiently, it is used across laboratories, medicine, and heavy industry:

1. **Production of high vacuum:** After a vessel is evacuated using a vacuum pump, the remaining traces of air can be adsorbed by charcoal to achieve a very high vacuum.
2. **Gas masks:** A gas mask contains activated charcoal (or a mixture of adsorbents) and is used for breathing in coal mines because it selectively adsorbs poisonous gases while letting air pass through.
3. **Control of humidity:** Silica gel and aluminium gel act as strong adsorbents for water vapour and are used to remove moisture and control humidity.
4. **Removal of colouring matter from solutions:** Animal charcoal removes unwanted colours from solutions by adsorbing coloured impurities (such as in the decolourisation of sugar solution).
5. **Heterogeneous catalysis:** Solid catalysts adsorb gaseous reactants onto their surfaces, increasing the reaction rate. Industrial examples include:
   - Manufacture of ammonia ($\text{NH}_3$) using **iron ($\text{Fe}$)** as a catalyst.
   - Manufacture of sulfuric acid ($\text{H}_2\text{SO}_4$) by the **Contact process**.
   - Hydrogenation of oils using **finely divided nickel ($\text{Ni}$)**.
6. **Separation of inert gases:** Because different noble gases are adsorbed to different extents by charcoal, a mixture of inert gases can be separated by adsorption on **coconut charcoal** at different temperatures.
7. **In curing diseases:** Several drugs work by getting adsorbed onto germs and killing them.
8. **Froth floatation process:** Low-grade sulphide ores are concentrated and separated from silica and other earthy matter using **pine oil** and a **frothing agent**, where ore particles preferentially adsorb oil and float with the froth.
9. **Adsorption indicators:** Surfaces of certain precipitates, such as **silver halides**, adsorb specific dyes like **eosin** and **fluorescein**, producing a characteristic colour change at the end point of a titration.
10. **Chromatographic analysis:** Chromatography relies on selective adsorption of components on a stationary surface and is widely used for separation and analysis in analytical and industrial fields.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Freundlich isotherm (gas)** | $\frac{x}{m} = k P^{1/n}$ | $x/m$: mass adsorbed per unit mass of adsorbent; $P$: pressure; $k, n$: empirical constants ($n > 1$) |
| **Freundlich logarithmic form** | $\log\left(\frac{x}{m}\right) = \log k + \frac{1}{n}\log P$ | Straight line with slope $\tan\theta = 1/n$ and $y$-intercept $= \log k$ |
| **Rate of adsorption (Langmuir)** | $r_a = K_a P (1 - \theta)$ | $\theta$: occupied surface fraction; $(1 - \theta)$: bare surface fraction |
| **Rate of desorption (Langmuir)** | $r_d = K_d \theta$ | $K_d$: desorption rate constant |
| **Langmuir surface coverage** | $\theta = \frac{K_{\text{eq}} P}{1 + K_{\text{eq}} P}$ | $K_{\text{eq}} = K_a / K_d$ (equilibrium constant) |
| **Langmuir isotherm ($x/m$)** | $\frac{x}{m} = \frac{a P}{1 + b P}$ | $a, b$: constants; reduces to $aP$ (low $P$) and $a/b$ (high $P$) |
| **Freundlich isotherm (solution)** | $\frac{x}{m} = k C^{1/n}$ | $C$: equilibrium concentration of solute in solution |

---

## Common Mistakes and JEE Traps

| Trap / Wrong Approach | Why It Fails | Correct Approach |
| :--- | :--- | :--- |
| **Assuming the Freundlich isotherm holds at all pressures** | $x/m = k P^{1/n}$ predicts infinite adsorption as $P \to \infty$, which violates monolayer saturation. | Use Freundlich only at low/moderate pressures; at high pressure, use the **Langmuir** saturation limit ($x/m \to a/b$, zero order). |
| **Setting slope $= n$ in $\log(x/m)$ vs. $\log P$** | Comparing $\log(x/m) = \frac{1}{n}\log P + \log k$ to $y = mx + c$ shows the slope is $1/n$, not $n$. | Always set $\text{slope} = \tan\theta = \frac{1}{n}$, then invert to find $n$. |
| **Forgetting to multiply $x/m$ by $m$** | Calculating $x/m$ gives mass adsorbed *per gram* of adsorbent, not the total mass $x$ adsorbed. | Multiply the value of $x/m$ by the given adsorbent mass $m$ to get total mass $x$. |
| **Confusing absorption with adsorption in humidity control** | Anhydrous $\text{CaCl}_2$ *absorbs* water vapour into its bulk, whereas silica gel *adsorbs* it on its surface. | Remember: **silica gel** and **aluminium gel** control humidity via **adsorption**. |

---

## Quick Check (Try It Yourself)

1. In a Freundlich adsorption isotherm plot of $\log(x/m)$ vs. $\log P$, the slope is $0.5$ and the $y$-intercept is $1.0$. What is the value of $x/m$ at $P = 4\text{ atm}$?

<details>
<summary>Show Answer & Explanation</summary>

From the logarithmic equation $\log(x/m) = \frac{1}{n}\log P + \log k$:
- $\frac{1}{n} = \text{slope} = 0.5$
- $\log k = \text{intercept} = 1.0 \implies k = 10^{1.0} = 10$

Substituting into $\frac{x}{m} = k P^{1/n}$ at $P = 4\text{ atm}$:

$$
\frac{x}{m} = 10 \times 4^{0.5} = 10 \times 2 = 20
$$

</details>

2. According to the Langmuir adsorption isotherm, what is the order of adsorption with respect to pressure $P$ at (a) very low pressure and (b) very high pressure?

<details>
<summary>Show Answer & Explanation</summary>

Starting from $\frac{x}{m} = \frac{aP}{1 + bP}$:
- **(a) At very low pressure:** $bP \ll 1$, so $1 + bP \approx 1$. Thus $\frac{x}{m} \approx aP$, which is **first order** in $P$.
- **(b) At very high pressure:** $bP \gg 1$, so $1 + bP \approx bP$. Thus $\frac{x}{m} \approx \frac{aP}{bP} = \frac{a}{b}$ (constant), which is **zero order** in $P$.

</details>

3. Which adsorbent is used to separate a mixture of inert (noble) gases, and which dyes act as adsorption indicators on silver halide precipitates?

<details>
<summary>Show Answer & Explanation</summary>

- **Separation of inert gases:** **Coconut charcoal** at different temperatures (because different noble gases are adsorbed to different degrees).
- **Adsorption indicators:** **Eosin** and **fluorescein** adsorb onto silver halide precipitates and produce a characteristic colour at the end point.

</details>

