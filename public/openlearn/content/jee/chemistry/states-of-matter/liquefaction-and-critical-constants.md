## Introduction

Have you ever shaken a disposable lighter or a canister of cooking gas and heard liquid sloshing inside, even though the fuel comes out as a gas when you press the valve? Inside that container, a substance that is normally a gas at room temperature and atmospheric pressure has been squeezed into a liquid. Understanding how and when a gas can be turned into a liquid and why some gases refuse to liquefy no matter how hard you compress them is central to both chemical engineering and the behaviour of real gases.

Think of gas molecules like energetic dancers in a crowded hall. At high temperatures, they move too fast to pay attention to one another; at low temperatures or when pushed close together, their mutual attractions take over and they condense into a liquid. In this lesson, you will learn the physical conditions required for liquefaction, explore Thomas Andrews's landmark experiments on carbon dioxide, and derive the **critical constants** ($T_C$, $P_C$, and $V_C$) directly from the van der Waals equation.

**Prerequisites:** Before starting, you should be comfortable with the ideal gas equation ($PV = nRT$), pressure–volume isotherms, the van der Waals equation for real gases, and the compressibility factor ($Z$).

---

## Liquefaction of Gases: Pressure, Temperature, and Intermolecular Forces

**Liquefaction** is the phenomenon of converting a gas into a liquid. For a gas to become a liquid, the **intermolecular forces of attraction** between its molecules must become strong enough to hold them together in the liquid state.

Before looking at experiments, notice what two levers we can pull to help attractive forces win over thermal motion:

1. **Increasing pressure:** Pushing the gas into a smaller volume decreases the average distance between molecules, bringing them close enough for attractive forces to become significant.
2. **Decreasing temperature:** Cooling the gas lowers the average kinetic energy of the molecules, so they move more slowly and are more easily captured by intermolecular attractions.

### Why Ideal Gases Cannot Be Liquefied

In the kinetic theory of gases, an **ideal gas** is assumed to have **zero intermolecular forces of attraction** (and negligible molecular volume). Because there are no attractive forces to pull the molecules together no matter how high the pressure or how low the temperature **ideal gases can never be liquefied**.

Real gases, by contrast, do experience intermolecular attractions, measured by the van der Waals constant $a$. A gas with a **higher value of $a$** experiences stronger attractions and **can be liquefied more easily**. Gases with very small $a$ values, such as $\text{H}_2$ and $\text{He}$, are much harder to liquefy.

---

## Andrews Isotherms for Carbon Dioxide

In 1869, Thomas Andrews discovered the essential conditions for liquefying gases by studying the $P$–$V$–$T$ relationship of carbon dioxide ($\text{CO}_2$). He plotted pressure ($P$) against volume ($V$) at several constant temperatures called **isotherms** specifically at $13.1^\circ\text{C}$, $21.5^\circ\text{C}$, $31.1^\circ\text{C}$, $35.5^\circ\text{C}$, and $48^\circ\text{C}$.

![Pressure versus volume isotherms of carbon dioxide showing the two-phase coexistence dome and critical isotherm](assets/co2-andrews-isotherms-svg.webp)
*Figure: Pressure-volume isotherms of carbon dioxide showing horizontal condensation plateaus below the critical temperature and the two-phase coexistence region.*

### Step-by-Step Analysis of the $13.1^\circ\text{C}$ Isotherm ($ABCF$)

Imagine starting with gaseous $\text{CO}_2$ at low pressure (point $A$) and slowly compressing it at a constant temperature of $13.1^\circ\text{C}$:

- **Region $AB$ (Gaseous state):** As pressure increases from $A$ to $B$, the volume of the gas decreases smoothly. Throughout $AB$, $\text{CO}_2$ exists entirely as a gas.
- **Point $B$ (Onset of liquefaction):** At point $B$, liquefaction begins.
- **Region $BC$ (Liquid–vapour equilibrium):** From $B$ to $C$, the volume drops rapidly at **constant pressure**. This happens because the gas is converting into a much denser liquid. Both liquid and vapour coexist in equilibrium along $BC$, and the constant pressure corresponding to the horizontal line $BC$ is the **vapour pressure** of the liquid at $13.1^\circ\text{C}$.
- **Point $C$ (Complete liquefaction):** At point $C$, the last trace of vapour has condensed, and liquefaction is complete.
- **Region $CF$ (Liquid state):** Beyond $C$, the curve $CF$ rises almost vertically. This steepness shows that a very large increase in pressure produces only a tiny decrease in volume confirming that liquids are nearly incompressible.

### How the Isotherms Change with Temperature

As we repeat this compression at higher temperatures, the behaviour changes dramatically:

- **At $21.5^\circ\text{C}$:** A similar curve (with horizontal segment $DE$) is obtained, but the horizontal liquid–vapour region is **shorter** than $BC$, and it occurs at a **higher pressure** (since vapour pressure increases with temperature).
- **At $31.1^\circ\text{C}$ (Critical isotherm):** The horizontal portion shrinks all the way down to a **single point $O$**. This special isotherm at $31.1^\circ\text{C}$ is called the **critical isotherm**.
- **At $35.5^\circ\text{C}$ and $48^\circ\text{C}$:** Above $31.1^\circ\text{C}$, there is no horizontal plateau at all. At $48^\circ\text{C}$, the isotherm looks just like an ideal-gas hyperbola. **The gas does not liquefy, even at very high pressures.**

### Critical Point and Point of Inflection

At point $O$ on the critical isotherm ($31.1^\circ\text{C}$ for $\text{CO}_2$), the curve flattens out instantaneously without forming a horizontal plateau. Mathematically, the slope of the $P$–$V$ curve is zero at $O$:

![Real gas pressure-volume isotherms highlighting the critical isotherm and critical point](assets/real-gas-isotherms-svg.webp)
*Figure: Real gas isotherms illustrating the critical point where the liquid-vapour plateau shrinks to an inflection point.*

$$
\frac{dP}{dV} = 0
$$

Point $O$ is called the **point of inflection** (the critical point).

---

## Definitions of Critical Constants ($T_C$, $P_C$, $V_C$)

Andrews's isotherms naturally lead to three characteristic parameters known as **critical parameters** or **critical constants** for every real gas:

1. **Critical Temperature ($T_C$):** The temperature above which a gas **can never be liquefied** by the application of pressure alone that is, the temperature above which a liquid state cannot exist. (For $\text{CO}_2$, $T_C = 31.1^\circ\text{C} = 304.2\text{ K}$.)
2. **Critical Pressure ($P_C$):** The **minimum pressure** required to liquefy the gas at its critical temperature $T_C$.
3. **Critical Volume ($V_C$):** The **volume occupied by one mole** of the gas at its critical temperature $T_C$ and critical pressure $P_C$.

---

## Derivation of Critical Constants from the van der Waals Equation

Can the van der Waals equation predict $T_C$, $P_C$, and $V_C$ in terms of the gas constants $a$ and $b$? Yes! The intuition comes from algebra: for 1 mole of gas, the van der Waals equation is a **cubic equation in molar volume $V_m$**. Below $T_C$, a cubic equation can have three real roots for $V_m$ at a given pressure (corresponding to the liquid, unstable, and vapour volumes). As $T$ approaches $T_C$, those three roots move closer together until, right at the critical point, **all three roots become identical** and equal to $V_C$.

### Step 1: Write the van der Waals Equation as a Cubic in $V_m$

Start with the van der Waals equation for $1\text{ mol}$ of a real gas:

$$
\left(P + \frac{a}{V_m^2}\right)(V_m - b) = RT
$$

Multiply both sides by $V_m^2$:

$$
(P V_m^2 + a)(V_m - b) = R T V_m^2
$$

Expand the left-hand side:

$$
P V_m^3 - P b V_m^2 + a V_m - ab = R T V_m^2
$$

Divide throughout by $P$ and collect powers of $V_m$:

$$
V_m^3 - \left(b + \frac{RT}{P}\right) V_m^2 + \frac{a}{P} V_m - \frac{ab}{P} = 0 \qquad \text{(1)}
$$

### Step 2: Use the Identical-Roots Condition at the Critical Point

At the critical point ($P = P_C$ and $T = T_C$), all three roots $V'$, $V''$, and $V'''$ of equation (1) coalesce to $V_C$:

$$
(V_m - V_C)^3 = 0
$$

Expanding $(V_m - V_C)^3$:

$$
V_m^3 - 3 V_C V_m^2 + 3 V_C^2 V_m - V_C^3 = 0 \qquad \text{(2)}
$$

### Step 3: Equate Coefficients of Equations (1) and (2)

Comparing the coefficients of $V_m^2$, $V_m$, and the constant term between equations (1) (at $P = P_C, T = T_C$) and (2):

1. Coefficient of $V_m^2$:

$$
3 V_C = b + \frac{R T_C}{P_C} \qquad \text{(i)}
$$

2. Coefficient of $V_m$:

$$
3 V_C^2 = \frac{a}{P_C} \qquad \text{(ii)}
$$

3. Constant term:

$$
V_C^3 = \frac{ab}{P_C} \qquad \text{(iii)}
$$

### Step 4: Solve for $V_C$, $P_C$, and $T_C$

First, divide equation (iii) by equation (ii) to find $V_C$:

$$
\frac{V_C^3}{3 V_C^2} = \frac{ab / P_C}{a / P_C} \implies \frac{V_C}{3} = b \implies V_C = 3b
$$

Next, substitute $V_C = 3b$ into equation (ii) to find $P_C$:

$$
3 (3b)^2 = \frac{a}{P_C} \implies 27 b^2 = \frac{a}{P_C} \implies P_C = \frac{a}{27 b^2}
$$

Finally, substitute $V_C = 3b$ and $P_C = \frac{a}{27 b^2}$ into equation (i) to find $T_C$:

$$
3(3b) = b + \frac{R T_C}{a / (27 b^2)}
$$

$$
9b - b = \frac{27 b^2 R T_C}{a} \implies 8b = \frac{27 b^2 R T_C}{a} \implies T_C = \frac{8a}{27 R b}
$$

### Step 5: Critical Compressibility Factor ($Z_C$)

The compressibility factor at the critical point, $Z_C$, is defined as:

$$
Z_C = \frac{P_C V_C}{R T_C}
$$

Substitute the expressions for $P_C$, $V_C$, and $T_C$:

$$
Z_C = \frac{\left(\frac{a}{27 b^2}\right)(3b)}{R \left(\frac{8a}{27 R b}\right)} = \frac{\frac{a}{9b}}{\frac{8a}{27b}} = \frac{27}{72} = \frac{3}{8} = 0.375
$$

Notice that the van der Waals model predicts a **universal value** $Z_C = 0.375$ for every gas, independent of $a$ and $b$. However, when compared with experimental values of $\frac{P_C V_C}{R T_C}$, the agreement is **very poor** because the simple van der Waals equation is only an approximation near the critical point.

---

## Experimental Critical Constants of Common Gases

The table below lists experimentally measured critical constants for twelve common gases. Notice how gases with strong intermolecular forces like water ($\text{H}_2\text{O}$) and ammonia ($\text{NH}_3$) have very high $T_C$ and $P_C$ values, whereas helium ($\text{He}$) and hydrogen ($\text{H}_2$) have extremely low $T_C$ values.

| Gas | $P_C$ ($\text{atm}$) | $V_{m,c}$ ($\text{cm}^3\text{ mol}^{-1}$) | $T_C$ ($\text{K}$) |
| :--- | :---: | :---: | :---: |
| $\text{He}$ | $2.26$ | $57.9$ | $5.2$ |
| $\text{Ne}$ | $26.9$ | $41.7$ | $44.4$ |
| $\text{Ar}$ | $48.1$ | $75.2$ | $150.7$ |
| $\text{Xe}$ | $58.0$ | $119.0$ | $289.7$ |
| $\text{H}_2$ | $12.8$ | $65.5$ | $33.3$ |
| $\text{O}_2$ | $50.1$ | $78.2$ | $154.8$ |
| $\text{N}_2$ | $33.5$ | $90.1$ | $126.2$ |
| $\text{CO}_2$ | $72.8$ | $94.0$ | $304.2$ |
| $\text{H}_2\text{O}$ | $218.0$ | $55.6$ | $647.3$ |
| $\text{NH}_3$ | $111.5$ | $72.5$ | $405.0$ |
| $\text{CH}_4$ | $45.6$ | $98.7$ | $190.6$ |
| $\text{C}_2\text{H}_6$ | $48.2$ | $148.0$ | $305.4$ |

---

## Progressive Worked Examples

### Example 1: Finding $T_C$, $P_C$, and $V_C$ from van der Waals Constants

Calculate the critical volume ($V_C$), critical pressure ($P_C$), and critical temperature ($T_C$) of a gas whose van der Waals constants are $a = 3.59\text{ atm L}^2\text{ mol}^{-2}$ and $b = 0.0427\text{ L mol}^{-1}$. (Take $R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$.)

**Idea / Strategy:** Substitute $a$ and $b$ directly into the three critical-constant formulas $V_C = 3b$, $P_C = \frac{a}{27 b^2}$, and $T_C = \frac{8a}{27 R b}$.

**Step 1: Calculate $V_C$**

$$
V_C = 3b = 3 \times 0.0427\text{ L mol}^{-1} = 0.1281\text{ L mol}^{-1} = 128.1\text{ cm}^3\text{ mol}^{-1}
$$

**Step 2: Calculate $P_C$**

$$
P_C = \frac{a}{27 b^2} = \frac{3.59}{27 \times (0.0427)^2} = \frac{3.59}{27 \times 0.001823} = \frac{3.59}{0.04923} \approx 72.9\text{ atm}
$$

**Step 3: Calculate $T_C$**

$$
T_C = \frac{8a}{27 R b} = \frac{8 \times 3.59}{27 \times 0.0821 \times 0.0427} = \frac{28.72}{0.09465} \approx 303.4\text{ K}
$$

---

### Example 2: Comparing Liquefaction Ease Using Critical Temperature

At $300\text{ K}$, which of the following gases can be liquefied by applying pressure alone: $\text{N}_2$ ($T_C = 126.2\text{ K}$), $\text{CH}_4$ ($T_C = 190.6\text{ K}$), $\text{CO}_2$ ($T_C = 304.2\text{ K}$), or $\text{NH}_3$ ($T_C = 405.0\text{ K}$)?

**Idea / Strategy:** A gas can be liquefied by pressure alone if and only if its temperature $T$ is at or below its critical temperature ($T \le T_C$).

- For $\text{N}_2$: $300\text{ K} > 126.2\text{ K}$ ($T > T_C$) $\rightarrow$ cannot be liquefied.
- For $\text{CH}_4$: $300\text{ K} > 190.6\text{ K}$ ($T > T_C$) $\rightarrow$ cannot be liquefied.
- For $\text{CO}_2$: $300\text{ K} < 304.2\text{ K}$ ($T < T_C$) $\rightarrow$ can be liquefied.
- For $\text{NH}_3$: $300\text{ K} < 405.0\text{ K}$ ($T < T_C$) $\rightarrow$ can be liquefied.

Therefore, only **$\text{CO}_2$** and **$\text{NH}_3$** can be liquefied by pressure alone at $300\text{ K}$.

---

### Example 3: Calculating the Molecular Radius of $\text{CO}_2$ from $T_C$ and $P_C$

The critical temperature and critical pressure of $\text{CO}_2$ gas are $304.2\text{ K}$ and $72.9\text{ atm}$, respectively. What is the radius of a $\text{CO}_2$ molecule assuming it behaves as a van der Waals gas? (Take $R = 0.082\text{ L atm K}^{-1}\text{ mol}^{-1}$ and $N_A = 6.022 \times 10^{23}\text{ mol}^{-1}$.)

**Idea / Strategy:** Dividing $T_C$ by $P_C$ cancels the constant $a$, letting us solve directly for the excluded volume $b$. Then use $b = 4 N_A \left(\frac{4}{3}\pi r^3\right)$ to find the molecular radius $r$.

**Step 1: Relate $b$ to $\frac{T_C}{P_C}$**

We know:

$$
T_C = \frac{8a}{27 R b}, \qquad P_C = \frac{a}{27 b^2}
$$

Take the ratio $\frac{T_C}{P_C}$:

$$
\frac{T_C}{P_C} = \frac{8a / (27 R b)}{a / (27 b^2)} = \frac{8a}{27 R b} \times \frac{27 b^2}{a} = \frac{8b}{R}
$$

Solving for $b$:

$$
b = \frac{R T_C}{8 P_C}
$$

**Step 2: Calculate $b$ numerically**

$$
b = \frac{0.082 \times 304.2}{8 \times 72.9} = 0.04277\text{ L mol}^{-1} = 42.77\text{ cm}^3\text{ mol}^{-1}
$$

**Step 3: Solve for the molecular radius $r$**

The excluded volume per mole is four times the actual volume of $N_A$ spherical molecules:

$$
b = 4 N_A \times \frac{4}{3} \pi r^3 = \frac{16}{3} \pi N_A r^3 = 42.77\text{ cm}^3
$$

Rearranging for $r^3$:

$$
r^3 = \frac{3 \times 42.77}{16 \pi \times 6.022 \times 10^{23}} \approx 4.24 \times 10^{-24}\text{ cm}^3
$$

Taking the cube root:

$$
r = (4.24)^{1/3} \times 10^{-8}\text{ cm} = 1.62 \times 10^{-8}\text{ cm} = 1.62\text{ \AA}
$$

Thus, the radius of a $\text{CO}_2$ molecule is **$1.62\text{ \AA}$**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Critical volume | $V_C = 3b$ | Molar volume at critical point ($\text{L mol}^{-1}$ or $\text{cm}^3\text{ mol}^{-1}$) |
| Critical pressure | $P_C = \frac{a}{27 b^2}$ | Minimum pressure to liquefy at $T_C$ ($\text{atm}$ or $\text{Pa}$) |
| Critical temperature | $T_C = \frac{8a}{27 R b}$ | Maximum temperature for liquefaction ($\text{K}$) |
| Critical compressibility factor | $Z_C = \frac{P_C V_C}{R T_C} = \frac{3}{8} = 0.375$ | Dimensionless ratio predicted by van der Waals equation |
| Excluded volume from $T_C, P_C$ | $b = \frac{R T_C}{8 P_C}$ | Co-volume per mole ($\text{L mol}^{-1}$ or $\text{cm}^3\text{ mol}^{-1}$) |
| Excluded volume & radius | $b = 4 N_A \left(\frac{4}{3} \pi r^3\right) = \frac{16}{3} \pi r^3 N_A$ | Relates molar co-volume $b$ to molecular radius $r$ |

---

## Common Mistakes and JEE Traps

1. **Confusing $V_C = b$ with $V_C = 3b$**
   - **Wrong:** Assuming the critical volume equals the excluded volume $b$.
   - **Right:** $V_C = 3b$. At the critical point, the molar volume is three times the co-volume $b$.

2. **Thinking any gas can be liquefied at any temperature if pressure is high enough**
   - **Wrong:** "If we apply $1000\text{ atm}$ to $\text{CO}_2$ at $48^\circ\text{C}$, it will turn into a liquid."
   - **Right:** Above $T_C$ ($31.1^\circ\text{C}$ for $\text{CO}_2$), **no amount of pressure** can liquefy the gas. You must cool the gas below $T_C$ first.

3. **Forgetting the factor of $4$ in $b = 4 N_A \left(\frac{4}{3}\pi r^3\right)$**
   - **Wrong:** Setting $b = N_A \left(\frac{4}{3}\pi r^3\right)$ (the actual volume of one mole of molecules).
   - **Right:** Excluded volume $b$ is **four times** the actual volume of the molecules: $b = \frac{16}{3} \pi r^3 N_A$.

4. **Assuming $Z_C = 0.375$ matches all experimental data**
   - **Wrong:** Treating $Z_C = 0.375$ as an exact experimental law for all real gases.
   - **Right:** $Z_C = \frac{3}{8} = 0.375$ is a theoretical prediction of the van der Waals equation; agreement with experimental $\frac{P_C V_C}{R T_C}$ values is poor.

---

## Quick Check (Try It Yourself)

**Question 1.** On Andrews's $13.1^\circ\text{C}$ isotherm ($ABCF$) for $\text{CO}_2$, what physical state(s) does the horizontal segment $BC$ represent, and what is the pressure corresponding to $BC$ called?

<details>
<summary>Show Answer & Explanation</summary>

The horizontal segment $BC$ represents **liquid and vapour in equilibrium** (liquefaction occurs at constant pressure from $B$ to $C$). The pressure corresponding to line $BC$ is the **vapour pressure** of the liquid at $13.1^\circ\text{C}$.

</details>

**Question 2.** For a van der Waals gas, if $b = 0.032\text{ L mol}^{-1}$, what is its critical molar volume $V_C$ in $\text{cm}^3\text{ mol}^{-1}$?

<details>
<summary>Show Answer & Explanation</summary>

Using $V_C = 3b$:

$$V_C = 3 \times 0.032\text{ L mol}^{-1} = 0.096\text{ L mol}^{-1} = 96\text{ cm}^3\text{ mol}^{-1}$$

</details>

**Question 3.** Two gases $X$ and $Y$ have the same value of $b$, but $a_X > a_Y$. Which gas has the higher critical temperature $T_C$, and which is easier to liquefy?

<details>
<summary>Show Answer & Explanation</summary>

Since $T_C = \frac{8a}{27 R b}$ and $b$ is the same for both gases, $T_C \propto a$. Therefore, gas **$X$** has the higher critical temperature ($T_{C,X} > T_{C,Y}$) and is **easier to liquefy** because it has stronger intermolecular forces of attraction.

</details>

