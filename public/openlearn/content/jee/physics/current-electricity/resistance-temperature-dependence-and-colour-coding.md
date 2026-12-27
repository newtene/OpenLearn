## Introduction

Every electrical device from a smartphone charger to an industrial heater relies on controlling how easily electric charge flows through its components. Sometimes we want charge to glide effortlessly through thick copper cables; other times we want to restrict current using compact carbon resistors or generate heat inside a nichrome coil. Understanding **electrical resistance** tells us how a conductor's size, shape, material, and temperature govern the flow of current.

Think of electric current like water flowing through a pipe packed with pebbles. A longer pipe forces the water to push past more obstacles, increasing opposition, while a wider pipe gives the water more room to spread out, reducing opposition. If the pebbles start vibrating faster (just like atoms in a hot metal), the water bumps into them more often, making flow even harder.

Before diving in, make sure you are comfortable with basic algebra, ratios and percentages, and the ideas of electric current ($I$), potential difference ($V$), and drift velocity ($v_d$).

---

## Electrical Resistance and Its Microscopic Origin

When a potential difference $V$ is applied across a uniform conductor of length $\ell$ and cross-sectional area $A$, an electric field $E = \frac{V}{\ell}$ drives free electrons through the lattice of positive ions. Because electrons collide with ions after an average **relaxation time** $\tau$, they settle into a steady drift velocity $v_d = \frac{e E}{m}\tau$, where $m$ is the electron mass, $e$ is the magnitude of electron charge, and $n$ is the number of free electrons per unit volume.

### Deriving Resistance from Drift Velocity

We start with the relation between current $I$ and drift velocity $v_d$:

$$
I = n e A v_d
$$

Substituting $v_d = \frac{e E}{m}\tau$ gives the current density $J = \frac{I}{A}$:

$$
J = n e \left(\frac{e E}{m}\tau\right) = \left(\frac{n e^2 \tau}{m}\right) E = \sigma E
$$

Here, $\sigma = \frac{n e^2 \tau}{m}$ is the **conductivity** of the material. Replacing $J = \frac{I}{A}$ and $E = \frac{V}{\ell}$, we get:

$$
\frac{I}{A} = \frac{n e^2 \tau}{m} \frac{V}{\ell}
$$

Rearranging for the potential difference $V$:

$$
V = \left(\frac{m \ell}{n A e^2 \tau}\right) I = I R
$$

This is **Ohm's law** ($V = I R$), where the proportionality constant $R$ is the **electrical resistance** of the conductor:

$$
R = \frac{m \ell}{n A e^2 \tau} = \rho \frac{\ell}{A}
$$

The SI unit of resistance is the **ohm** ($\Omega$).

### Factors Affecting Electrical Resistance

Electrical resistance is the property by which a substance opposes the flow of electric current through it. From the formula $R = \rho \frac{\ell}{A} = \frac{m}{n e^2 \tau} \frac{\ell}{A}$, resistance depends on:

![Diagram of a cylindrical conductor showing length l, cross-sectional area A, and resistivity rho](assets/resistivity-geometry.webp)
*Figure: Uniform conductor geometry illustrating how electrical resistance depends on length l, cross-sectional area A, and material resistivity rho.*

1. **Length ($\ell$):** $R \propto \ell$. Doubling the length doubles the resistance because electrons must travel twice as far through the lattice.
2. **Cross-sectional area ($A$):** $R \propto \frac{1}{A}$. A thicker conductor offers a wider path, lowering resistance.
3. **Geometry (direction of current flow):** For a non-cubical block, $\ell$ is always the dimension *parallel* to the current, and $A$ is the face area *perpendicular* to the current.
4. **Nature of the material:** Different materials have different free-electron densities $n$ and relaxation times $\tau$, captured by $\rho$.
5. **Temperature:** Raising temperature changes the relaxation time $\tau$ (and in semiconductors, $n$), which alters $\rho$ and hence $R$.

---

## Resistivity and Conductivity

Resistance depends on both the material and the dimensions of a wire. To compare materials fairly independent of shape or size we define **resistivity** (also called **specific resistance**), $\rho$.

### Resistivity ($\rho$)

If we take a conductor of unit length ($\ell = 1\text{ m}$) and unit cross-sectional area ($A = 1\text{ m}^2$), its resistance equals its resistivity:

$$
\rho = \frac{R A}{\ell}
$$

The SI unit of resistivity is **ohm-metre** ($\Omega\text{-m}$). Microscopically:

$$
\rho = \frac{m}{n e^2 \tau}
$$

Resistivity depends **only** on:
1. The **nature of the material**
2. The **temperature** of the material

It does **not** depend on the size or shape of the conductor. Across material classes, resistivities follow the order:

$$
\rho_{\text{alloy}} > \rho_{\text{semiconductor}} > \rho_{\text{conductor}}
$$

### Conductivity ($\sigma$)

**Conductivity** measures the ease with which electric charge can pass through a material. It is the reciprocal of resistivity:

$$
\sigma = \frac{1}{\rho} = \frac{n e^2 \tau}{m}
$$

The SI unit of conductivity is **siemens per metre** ($\text{S/m}$), which is equivalent to $\Omega^{-1}\text{-m}^{-1}$. Like resistivity, $\sigma$ depends only on the material and its temperature.

---

## Stretching of a Wire at Constant Volume

Suppose you pull a metal wire so that it becomes longer. Because no metal is added or removed, the **volume** $V_{\text{vol}} = A \ell$ stays constant so as the length increases, the wire must become thinner. Both effects (longer $\ell$ and smaller $A$) push the resistance up!

### Exact Ratio Formulas

Let the initial length, area, radius, and resistance be $\ell_1$, $A_1$, $r_1$, and $R_1$, and the final values be $\ell_2$, $A_2$, $r_2$, and $R_2$. Since volume is conserved:

$$
A_1 \ell_1 = A_2 \ell_2 \implies \frac{A_1}{A_2} = \frac{\ell_2}{\ell_1}
$$

Taking the ratio of resistances (with $\rho$ unchanged):

$$
\frac{R_1}{R_2} = \frac{\rho \ell_1 / A_1}{\rho \ell_2 / A_2} = \left(\frac{\ell_1}{\ell_2}\right)\left(\frac{A_2}{A_1}\right) = \left(\frac{\ell_1}{\ell_2}\right)^2
$$

If we express the cross-sectional area in terms of radius ($A = \pi r^2$), then $r_1^2 \ell_1 = r_2^2 \ell_2 \implies \frac{\ell_1}{\ell_2} = \left(\frac{r_2}{r_1}\right)^2$. Substituting this into the length ratio gives:

$$
\frac{R_1}{R_2} = \left(\frac{r_2}{r_1}\right)^4
$$

### Small Percentage Change Approximation ($x < 5\%$)

When a wire's length is increased by $x\%$, the new length is $\ell_2 = \ell_1 \left(1 + \frac{x}{100}\right)$. Using $R \propto \ell^2$:

$$
\frac{R_2}{R_1} = \left(1 + \frac{x}{100}\right)^2
$$

The percentage change in resistance is:

$$
\frac{R_2 - R_1}{R_1} \times 100 = \left[\left(1 + \frac{x}{100}\right)^2 - 1\right] \times 100
$$

When $x$ is small (say $x < 5\%$), $\left(\frac{x}{100}\right)^2$ is tiny and can be neglected, giving:

$$
\frac{\Delta R}{R} \times 100 \cong 2x\%
$$

We can also see this using differentials: from $R = \rho \frac{\ell}{A}$, taking small fractional changes gives $\frac{\Delta R}{R} = \frac{\Delta \rho}{\rho} + \frac{\Delta \ell}{\ell} - \frac{\Delta A}{A}$. Since $A \ell$ is constant, $\frac{\Delta A}{A} = -\frac{\Delta \ell}{\ell}$, and $\Delta \rho = 0$, so $\frac{\Delta R}{R} = 2\frac{\Delta \ell}{\ell}$.

---

## Temperature Dependence of Resistivity and Resistance

As temperature rises, atoms in a metallic lattice vibrate more vigorously, causing free electrons to collide more often. As a result, the relaxation time $\tau$ decreases and resistivity $\rho$ increases. Over a limited range of temperatures (not too large), resistivity varies approximately linearly with temperature:

$$
\rho_T = \rho_0 \left[1 + \alpha (T - T_0)\right]
$$

Here, $\rho_T$ is the resistivity at temperature $T$, $\rho_0$ is the resistivity at a reference temperature $T_0$, and $\alpha$ is the **temperature coefficient of resistivity** (unit: ${}^\circ\text{C}^{-1}$ or $\text{K}^{-1}$).

Similarly, the resistance $R_t$ at temperature $t^\circ\text{C}$ in terms of the resistance $R_0$ at $0^\circ\text{C}$ and temperature difference $\Delta T$ is:

$$
R_t = R_0 (1 + \alpha \Delta T)
$$

### Behaviour of Metals, Alloys, and Semiconductors

The sign and magnitude of $\alpha$ tell us how different materials respond to heating:

![Graph of electrical resistivity of pure copper versus absolute temperature T in kelvin](assets/copper-resistivity-vs-temperature.webp)
*Figure: Electrical resistivity of pure copper plotted on the vertical axis against absolute temperature T in kelvin on the horizontal axis, showing a gentle low-temperature rise followed by a nearly linear increase.*

| Material Type | Sign of $\alpha$ | Resistivity vs. Temperature Behaviour |
| :--- | :--- | :--- |
| **Metals (e.g., Copper)** | Positive ($\alpha > 0$) | Resistivity increases with temperature; in **Figure 1** (Copper, $\rho$ in $10^{-8}\ \Omega\text{-cm}$ vs. $T$ in $\text{K}$), $\rho_T$ rises gently at very low $T$ and then increases linearly with $T$. |
| **Alloys (e.g., Nichrome)** | Positive ($\alpha > 0$, very small) | Resistivity is already high at $T = 0\text{ K}$ and increases linearly with a very gentle slope (**Figure 2**, Nichrome, $\rho$ in $\mu\Omega\text{-cm}$ vs. $T$ in $\text{K}$). |
| **Semiconductors & Insulators** | Negative ($\alpha < 0$) | Resistivity decreases rapidly as temperature increases (**Figure 3**) because heating frees many more charge carriers ($n$ increases sharply). |

### Critical Temperature and Superconductivity

For certain conductors, as the temperature decreases linearly (as in Figure 1), the resistance drops and suddenly becomes **zero** at a specific temperature called the **critical temperature**. Below this critical temperature, the conductor becomes a **superconductor**, offering zero opposition to steady electric current.

![Graph of resistivity and specific heat versus reduced temperature for a superconductor](assets/superconductor-critical-temperature.webp)
*Figure: Resistivity and specific heat plotted against reduced temperature T/Tc for a typical superconductor, showing electrical resistivity dropping abruptly to zero at the critical temperature.*

---

## Colour Coding of Carbon Resistors

Carbon resistors are compact, inexpensive, and widely used in electronic circuits because they can be made in high resistance ranges. Since they are too small to print numbers on clearly, their resistance values and tolerances are indicated by **four co-axial coloured bands**:

![Diagram of a 4-band carbon resistor showing the four coloured bands](assets/four-band-resistor.webp)
*Figure: Four-band carbon resistor showing the two significant-digit bands, the decimal multiplier band, and the tolerance band along the resistor body.*

```mermaid
flowchart LR
    B1["Band 1: 1st Significant Digit"] --> B2["Band 2: 2nd Significant Digit"]
    B2 --> B3["Band 3: Decimal Multiplier (10^n)"]
    B3 --> B4["Band 4: Tolerance (%)"]
```

To remember the digit sequence from $0$ to $9$, use the mnemonic:
**B**B **R**OY of **G**reat **B**ritain had a **V**ery **G**ood **W**ife.

| Colour | 1st Band (Digit) | 2nd Band (Digit) | 3rd Band (Multiplier) | 4th Band (Tolerance) |
| :--- | :---: | :---: | :---: | :---: |
| **Black** | $0$ | $0$ | $10^0$ |   |
| **Brown** | $1$ | $1$ | $10^1$ |   |
| **Red** | $2$ | $2$ | $10^2$ |   |
| **Orange** | $3$ | $3$ | $10^3$ |   |
| **Yellow** | $4$ | $4$ | $10^4$ |   |
| **Green** | $5$ | $5$ | $10^5$ |   |
| **Blue** | $6$ | $6$ | $10^6$ |   |
| **Violet** | $7$ | $7$ | $10^7$ |   |
| **Grey** | $8$ | $8$ | $10^8$ |   |
| **White** | $9$ | $9$ | $10^9$ |   |
| **Gold** |   |   | $10^{-1}$ | $5\%$ |
| **Silver** |   |   | $10^{-2}$ | $10\%$ |
| **No Colour** |   |   |   | $20\%$ |

If the fourth band is absent (No Colour), the tolerance is automatically $\pm 20\%$.

---

## Progressive Worked Examples

### Example 1: Resistance of a Cuboid Across Different Faces

A rectangular cuboid conductor of specific resistance $\rho$ has edge lengths $a$, $b$, and $c$. Terminals $A$ and $B$ are connected across the faces separated by distance $c$ (so each face has dimensions $a \times b$). Terminals $C$ and $D$ are connected across faces separated by distance $b$ (face dimensions $a \times c$). Terminals $E$ and $F$ are connected across faces separated by distance $a$ (face dimensions $b \times c$). Find the resistance $R_{AB}$, $R_{CD}$, and $R_{EF}$.

**Idea / Strategy:** Identify the length $\ell$ along the current path and the cross-sectional area $A$ perpendicular to the current for each pair of terminals, then apply $R = \rho \frac{\ell}{A}$.

1. **Across $AB$:** The current travels a distance $\ell = c$ through a cross-sectional area $A = ab$:

$$
R_{AB} = \frac{\rho c}{ab}
$$

2. **Across $CD$:** The current travels a distance $\ell = b$ through a cross-sectional area $A = ac$:

$$
R_{CD} = \frac{\rho b}{ac}
$$

3. **Across $EF$:** The current travels a distance $\ell = a$ through a cross-sectional area $A = bc$:

$$
R_{EF} = \frac{\rho a}{bc}
$$

---

### Example 2: Stretching a Wire to $2\times$ and $3\times$ Its Length

(a) A wire of resistance $R$ is stretched to double its original length. Find its new resistance.
(b) A wire of resistance $20\ \Omega$ is stretched to three times its original length. Find its new resistance.

**Idea / Strategy:** When a wire is stretched, its volume $A\ell$ remains constant. Express the new area $A'$ in terms of the original area $A$, then substitute into $R' = \rho \frac{\ell'}{A'}$.

**Part (a):**
Let the original length and area be $\ell$ and $A$, with $R = \rho \frac{\ell}{A}$. The new length is $\ell' = 2\ell$.
By volume conservation:

$$
A' \ell' = A \ell \implies A' (2\ell) = A \ell \implies A' = \frac{A}{2}
$$

Therefore, the new resistance is:

$$
R' = \rho \frac{\ell'}{A'} = \rho \frac{2\ell}{A/2} = 4 \rho \frac{\ell}{A} = 4R
$$

**Part (b):**
Here $R_1 = 20\ \Omega$ and $\ell_2 = 3\ell_1$. By volume conservation:

$$
A_1 \ell_1 = A_2 \ell_2 \implies A_2 = \frac{A_1}{3}
$$

Using the resistance ratio:

$$
\frac{R_1}{R_2} = \frac{\ell_1}{\ell_2} \times \frac{A_2}{A_1} = \frac{\ell_1}{3\ell_1} \times \frac{1}{3} = \frac{1}{9}
$$

$$
\frac{20}{R_2} = \frac{1}{9} \implies R_2 = 180\ \Omega
$$

---

### Example 3: Small Percentage Stretch of a Wire

A wire is stretched to increase its length by $1\%$. Find the percentage change in its resistance.

**Idea / Strategy:** Because the percentage change ($1\%$) is small ($< 5\%$), use the differential relation $\frac{\Delta R}{R} = \frac{\Delta \rho}{\rho} + \frac{\Delta \ell}{\ell} - \frac{\Delta A}{A}$ together with constant volume ($A\ell = \text{constant}$).

1. From $R = \rho \frac{\ell}{A}$, taking small fractional changes:

$$
\frac{\Delta R}{R} = \frac{\Delta \rho}{\rho} + \frac{\Delta \ell}{\ell} - \frac{\Delta A}{A}
$$

2. Since the material is unchanged, $\frac{\Delta \rho}{\rho} = 0$.
3. Since volume $A \ell$ is constant, $\frac{\Delta \ell}{\ell} + \frac{\Delta A}{A} = 0 \implies -\frac{\Delta A}{A} = \frac{\Delta \ell}{\ell}$.
4. Substituting $\frac{\Delta \ell}{\ell} = 1\%$:

$$
\frac{\Delta R}{R} = 0 + 1\% + 1\% = 2\%
$$

Hence, the resistance increases by $2\%$.

---

### Example 4: Comparing Temperatures from an $I$-$V$ Graph

The current-voltage ($I$-$V$) graphs for a given metallic wire at two different temperatures $T_1$ and $T_2$ are straight lines passing through the origin, where the line for $T_1$ is steeper than the line for $T_2$. Which temperature is higher, $T_1$ or $T_2$?

![Iv curves resistance slope](assets/iv-curves-resistance-slope.webp)
*Figure: Iv curves resistance slope*

**Idea / Strategy:** Identify what the slope of an $I$-$V$ graph represents, then connect resistance to temperature for a metallic conductor.

1. By Ohm's law, $I = \left(\frac{1}{R}\right) V$, so the slope of the $I$-$V$ curve equals $\frac{1}{R}$.
2. Since the line at $T_1$ is steeper than the line at $T_2$:

$$
\text{Slope at } T_1 > \text{Slope at } T_2 \implies \frac{1}{R_1} > \frac{1}{R_2} \implies R_2 > R_1
$$

3. For a metallic wire, resistance increases with temperature ($\alpha > 0$). Therefore:

$$
T_2 > T_1
$$

---

### Example 5: Finding Bath Temperature Using a Silver Wire

The resistance of a thin silver wire is $1.0\ \Omega$ at $20^\circ\text{C}$. The wire is placed in a liquid bath and its resistance rises to $1.2\ \Omega$. What is the temperature of the bath? (Given $\alpha = 10^{-2}\ {}^\circ\text{C}^{-1}$.)

**Idea / Strategy:** Since the change in resistance is small, apply the linear temperature-resistance relation $R = R_0 (1 + \alpha \Delta \theta)$ using $20^\circ\text{C}$ as the reference temperature.

1. Substitute $R_0 = 1.0\ \Omega$, $R = 1.2\ \Omega$, and $\alpha = 10^{-2}\ {}^\circ\text{C}^{-1}$:

$$
1.2 = 1.0 \left(1 + 10^{-2} \Delta \theta\right)
$$

2. Solve for $\Delta \theta$:

$$
0.2 = 10^{-2} \Delta \theta \implies \Delta \theta = 20^\circ\text{C}
$$

3. Find the bath temperature $\theta$:

$$
\theta - 20^\circ\text{C} = 20^\circ\text{C} \implies \theta = 40^\circ\text{C}
$$

---

### Example 6: Determining Colour Code from Resistance

Write the colour code for a $42\text{ k}\Omega \pm 10\%$ carbon resistor.

**Idea / Strategy:** Rewrite the resistance in the form $AB \times 10^C\ \Omega \pm \text{tolerance}$, then match each digit, the multiplier power, and the tolerance to the colour table.

1. Express $42\text{ k}\Omega$ in ohms: $42 \times 10^3\ \Omega \pm 10\%$.
2. First significant digit is $4$ $\rightarrow$ **Yellow**.
3. Second significant digit is $2$ $\rightarrow$ **Red**.
4. Multiplier is $10^3$ $\rightarrow$ **Orange**.
5. Tolerance is $\pm 10\%$ $\rightarrow$ **Silver**.

So the colour code is **Yellow, Red, Orange, Silver**.

---

### Example 7: Reading Resistance from Colour Bands

A carbon resistor has bands in the order **Yellow, Violet, Brown, Gold**. Find its resistance.

**Idea / Strategy:** Read the first two bands as digits, the third band as the power-of-$10$ multiplier, and the fourth band as the percentage tolerance.

1. First band (**Yellow**): digit $4$.
2. Second band (**Violet**): digit $7$.
3. Third band (**Brown**): multiplier $10^1$.
4. Fourth band (**Gold**): tolerance $\pm 5\%$.

Combining these gives:

$$
R = 47 \times 10^1\ \Omega \pm 5\% = 470\ \Omega \pm 5\%
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Electrical Resistance** | $R = \rho \frac{\ell}{A} = \frac{m \ell}{n A e^2 \tau}$ | Opposition to current flow; SI unit: ohm ($\Omega$) |
| **Resistivity** | $\rho = \frac{R A}{\ell} = \frac{m}{n e^2 \tau}$ | Material property; SI unit: $\Omega\text{-m}$ |
| **Conductivity** | $\sigma = \frac{1}{\rho} = \frac{n e^2 \tau}{m}$ | Ease of charge flow; SI unit: $\text{S/m}$ ($\Omega^{-1}\text{-m}^{-1}$) |
| **Wire Stretching (Constant Volume)** | $\frac{R_1}{R_2} = \left(\frac{\ell_1}{\ell_2}\right)^2 = \left(\frac{r_2}{r_1}\right)^4$ | Exact resistance ratio when volume $A\ell$ is conserved |
| **Small Stretch Approximation** | $\frac{\Delta R}{R} \times 100 \cong 2x\%$ | Valid for small length increase $x < 5\%$ |
| **Temperature Dependence of $\rho$** | $\rho_T = \rho_0 [1 + \alpha(T - T_0)]$ | $\alpha$ in ${}^\circ\text{C}^{-1}$ ($\alpha > 0$ metals, $\alpha < 0$ semiconductors) |
| **Temperature Dependence of $R$** | $R_t = R_0 (1 + \alpha \Delta T)$ | Linear resistance change for small $\Delta T$ |

---

## Common Mistakes and JEE Traps

- **Confusing $I$-$V$ slope with $V$-$I$ slope:**
  - *Wrong:* Assuming a steeper $I$-$V$ line means higher resistance.
  - *Right:* On an $I$-$V$ graph ($I$ on vertical axis, $V$ on horizontal axis), $\text{slope} = \frac{I}{V} = \frac{1}{R}$. A steeper line means *smaller* resistance (and lower temperature for a metal).
- **Forgetting area shrinks when a wire is stretched:**
  - *Wrong:* Saying $R$ doubles when a wire is stretched to $2\ell$.
  - *Right:* Because volume $A\ell$ is constant, stretching to $2\ell$ halves the area ($A/2$), so $R$ becomes $4R$, not $2R$.
- **Applying $\Delta R / R \cong 2x\%$ to large stretches:**
  - *Wrong:* Using $2x\%$ when a wire's length increases by $50\%$ or $100\%$.
  - *Right:* The $2x\%$ shortcut only holds for small changes ($x < 5\%$). For large stretches, always use $\frac{R_2}{R_1} = \left(\frac{\ell_2}{\ell_1}\right)^2$.
- **Mixing up $\alpha$ signs for metals vs. semiconductors:**
  - *Wrong:* Assuming all materials increase in resistance when heated.
  - *Right:* Metals and alloys have $\alpha > 0$ (resistance increases with $T$), whereas semiconductors and insulators have $\alpha < 0$ (resistance decreases with $T$).

---

## Quick Check (Try It Yourself)

1. A copper wire of resistance $10\ \Omega$ is stretched so that its radius becomes half of its original radius. What is its new resistance?

<details>
<summary>Show Answer & Explanation</summary>

Using the constant-volume radius relation:

$$\frac{R_1}{R_2} = \left(\frac{r_2}{r_1}\right)^4$$

With $r_2 = \frac{r_1}{2}$ and $R_1 = 10\ \Omega$:

$$\frac{10}{R_2} = \left(\frac{1}{2}\right)^4 = \frac{1}{16} \implies R_2 = 160\ \Omega$$

</details>

2. A wire is stretched to increase its length by $2\%$. Estimate the percentage increase in its resistance.

<details>
<summary>Show Answer & Explanation</summary>

Since $x = 2\% < 5\%$, we can apply the small-percentage approximation:

$$\frac{\Delta R}{R} \times 100 \cong 2x\% = 2(2\%) = 4\%$$

</details>

3. A carbon resistor has colour bands **Green, Blue, Violet, Silver**. What is its resistance?

<details>
<summary>Show Answer & Explanation</summary>

From the colour code table:
- **Green** $\rightarrow 5$
- **Blue** $\rightarrow 6$
- **Violet** $\rightarrow 10^7$
- **Silver** $\rightarrow \pm 10\%$

So the resistance is:

$$R = 56 \times 10^7\ \Omega \pm 10\%$$

</details>

