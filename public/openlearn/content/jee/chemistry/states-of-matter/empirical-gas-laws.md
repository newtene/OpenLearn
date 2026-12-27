# Empirical Gas Laws

## Introduction

Have you ever wondered why a sealed bag of chips puffs up during an airplane flight, or why a car tire's pressure gauge reads higher after a long highway drive on a hot afternoon? Both everyday observations are governed by the **empirical gas laws** simple, experimentally discovered rules that connect the four measurable properties of any gas: **pressure ($P$)**, **volume ($V$)**, **temperature ($T$)**, and **amount of gas ($n$)**.

Think of a gas as a crowd of tiny, fast-moving particles bouncing around inside a room. If you shrink the room (decrease $V$), the particles hit the walls more often, raising the pressure ($P$). If you heat the room (increase $T$), the particles move faster and push harder on the walls, either expanding a flexible container (increasing $V$) or raising the pressure inside a rigid one (increasing $P$).

### Prerequisites

Before diving into the laws, make sure you are comfortable with the four measurable gas variables and their standard unit conversions:

- **Amount of gas ($n$):** Related to mass ($m$) and molar mass ($M$) by $n = \frac{m}{M}$.
- **Volume ($V$):** Measured in $\text{L}$, $\text{mL}$, $\text{cm}^3$, or $\text{m}^3$, where $1\text{ L} = 1\text{ dm}^3 = 1000\text{ mL} = 10^{-3}\text{ m}^3$ and $1\text{ m}^3 = 10^3\text{ dm}^3 = 10^6\text{ cm}^3$.
- **Temperature ($T$):** Measured in degrees Celsius ($^\circ\text{C}$) or Kelvin ($\text{K}$), where the SI unit is Kelvin: $T(\text{K}) = t(^\circ\text{C}) + 273$ (more precisely, $+ 273.15$).
- **Pressure ($P$):** Force per unit area ($P = \frac{F}{A}$), commonly expressed in $\text{atm}$, $\text{bar}$, $\text{Pa}$, or $\text{mm Hg}$ ($1\text{ bar} = 10^5\text{ Pa}$).

Historically, the first reliable quantitative measurements on gases were made by Anglo-Irish scientist **Robert Boyle** in 1662. Later, attempts to fly in hot-air balloons motivated **Jacques Charles** and **Joseph Louis Gay-Lussac** to discover how gases respond to temperature changes, and **Amedeo Avogadro** connected gas volume to the number of molecules.

---

## Boyle's Law (Pressure–Volume Relationship)

### The Core Intuition

Imagine pressing down on the plunger of a sealed syringe. As you push the plunger in and cut the trapped air's volume in half, the air inside pushes back twice as hard. When temperature and the number of gas moles are held constant, **squeezing a gas into a smaller space increases its pressure proportionally**.

### Mathematical Form

**Statement:** For a fixed amount of gas ($n$ constant) at constant temperature ($T$ constant), the volume occupied by the gas is inversely proportional to the pressure applied on the gas (or the pressure of the gas):

$$
V \propto \frac{1}{P} \quad (\text{at constant } T \text{ and } n)
$$

Introducing a proportionality constant $K$ (which depends on $T$, $n$, and the units used):

$$
PV = K \quad (\text{constant})
$$

For a gas changing from an initial state $(P_1, V_1)$ to a final state $(P_2, V_2)$ at constant $T$ and $n$:

$$
P_1 V_1 = P_2 V_2
$$

### Graphical Representation of Boyle's Law

Because $PV = K$ at constant $T$ and $n$, plotting different pairs of variables produces distinct, recognizable shapes. A curve plotted at constant temperature is called an **isotherm**. Increasing either the temperature ($T$) or the number of moles ($n$) increases the constant $K$, which shifts the curves upward or outward.

![Pressure versus volume curve illustrating Boyle's law](assets/boyles-law-graph.webp)
*Figure: Inverse relationship between gas pressure and volume at constant temperature (Boyle's law).*

| Graph | Shape of Curve | Effect of Increasing $T$ or $n$ |
| :--- | :--- | :--- |
| $P$ vs $V$ | Rectangular hyperbola ($P \propto \frac{1}{V}$) | Curve shifts away from the origin (upward/rightward) |
| $PV$ vs $V$ | Horizontal straight line parallel to the $V$-axis | Line shifts upward to a higher constant value |
| $PV$ vs $P$ | Horizontal straight line parallel to the $P$-axis | Line shifts upward to a higher constant value |
| $P$ vs $\frac{1}{V}$ | Straight line passing through the origin ($P = K \cdot \frac{1}{V}$) | Slope ($K$) increases, making the line steeper |

---

## Charles's Law (Volume–Temperature Relationship)

### The Core Intuition

Think about a hot-air balloon. When the burner heats the air inside the balloon at constant atmospheric pressure, the air expands and takes up more space. When pressure and the amount of gas are fixed, **heating a gas makes its volume grow linearly with temperature**.

### Mathematical Form and the Centigrade Scale

Originally, Charles's Law was studied on the centigrade ($^\circ\text{C}$) scale, where volume was found to be a linear function of temperature $t$ (in $^\circ\text{C}$):

$$
V = V_0 + bt
$$

Here, $V_0$ is the volume of the gas at $0^\circ\text{C}$, $t$ is the temperature in $^\circ\text{C}$, and $b$ is a constant.

When the straight-line $V$ vs $t(^\circ\text{C})$ plot is extrapolated backward to the point where volume theoretically becomes zero, every gas line intersects the temperature axis at **$-273.15^\circ\text{C}$**.

### Absolute Zero and the Kelvin Scale

By taking $-273.15^\circ\text{C}$ as the lowest approachable temperature limit, Lord Kelvin developed the **absolute temperature scale** (Kelvin scale):

$$
0\text{ K} = -273.15^\circ\text{C}
$$

- Theoretically, the volume of an ideal gas should become zero at $0\text{ K}$ (**absolute zero**).
- Practically, **no substance exists as a gas near absolute zero** (it liquefies or solidifies first), and **absolute zero can be approached but never attained**. Still, the straight-line plots can be extrapolated to zero volume at $-273.15^\circ\text{C}$.

Using the absolute temperature $T$ (in $\text{K}$), **Charles's Law** takes its simplest form:

**Statement:** For a fixed amount of gas ($n$ constant) at constant pressure ($P$ constant), the volume occupied by the gas is directly proportional to its temperature on the absolute (Kelvin) scale:

$$
V \propto T \quad (\text{at constant } P \text{ and } n)
$$

$$
V = KT \quad \text{or} \quad \frac{V}{T} = \text{constant } (K)
$$

(Also written as $V = b'T$, where $b'$ is a constant.) Comparing two states at constant $P$ and $n$:

$$
\frac{V_1}{T_1} = \frac{V_2}{T_2}
$$

### Graphical Representation of Charles's Law and Isobars

- **$V$ vs $t(^\circ\text{C})$:** A straight line with a positive $y$-intercept equal to $V_0$ at $t = 0^\circ\text{C}$, which extrapolates (shown as a dashed line) to $-273.15^\circ\text{C}$ on the horizontal axis.
- **$V$ vs $T(\text{K})$:** A straight line passing directly through the origin $(0, 0)$.

![Volume versus temperature linear graph extrapolating to absolute zero](assets/charles-law-graph.webp)
*Figure: Linear relationship between gas volume and temperature at constant pressure, extrapolating to absolute zero.*

A graph plotted at constant pressure is called an **isobar** (specifically, a $V$–$T$ isobar). If you plot three isobars for the same amount of gas at different pressures $P_1 > P_2 > P_3$:

- At any fixed temperature $T$, Boyle's Law tells us that a **higher pressure** forces the gas into a **smaller volume**.
- Therefore, the slope of the $V$ vs $T$ line is smaller at higher pressure, meaning the $P_1$ line lies lowest and the $P_3$ line lies highest ($P_1 > P_2 > P_3$ from bottom to top).

---

## Gay-Lussac's Law (Pressure–Temperature Relationship)

### The Core Intuition

Picture a rigid steel cooking-gas cylinder. Its volume cannot expand. If a fire heats the cylinder, the trapped gas molecules move faster and slam into the rigid walls with greater force, causing the internal pressure to climb steadily until the cylinder risks bursting.

### Mathematical Form and the Centigrade Scale

**Statement:** For a fixed amount of gas ($n$ constant) at constant volume ($V$ constant), the pressure of the gas is directly proportional to its temperature on the absolute (Kelvin) scale:

$$
P \propto T \quad (\text{at constant } V \text{ and } n)
$$

$$
\frac{P}{T} = \text{constant } (K) \quad \text{and} \quad \frac{P_1}{T_1} = \frac{P_2}{T_2}
$$

Just like Charles's Law, Gay-Lussac's Law was originally developed on the centigrade scale, where pressure is a linear function of temperature $t$ (in $^\circ\text{C}$):

$$
P = P_0 + bt
$$

Here, $P_0$ is the pressure at $0^\circ\text{C}$ and $b$ is a constant. On the Kelvin scale, this simplifies to:

$$
P = b''T \quad (\text{where } T \text{ is in K})
$$

### Graphical Representation and Isochores

- **$P$ vs $t(^\circ\text{C})$:** A straight line with a $y$-intercept of $P_0$ at $0^\circ\text{C}$, which extrapolates backward to **$-273^\circ\text{C}$** (or $-273.15^\circ\text{C}$) on the temperature axis.
- **$P$ vs $T(\text{K})$:** A straight line passing through the origin $(0, 0)$.

A graph plotted at constant volume is called an **isochore** (specifically, a $P$–$T$ isochore). If you plot three isochores for volumes $V_3 > V_2 > V_1$:

- At any fixed temperature $T$, a **larger volume** means molecules hit the walls less often, giving a **lower pressure**.
- Therefore, the slope of the $P$ vs $T$ line decreases as volume increases, meaning the $V_1$ line is the steepest (top) and the $V_3$ line is the least steep (bottom) for $V_3 > V_2 > V_1$.

---

## Avogadro's Law (Volume–Amount Relationship)

### The Core Intuition

Imagine blowing air into a balloon at constant room temperature and atmospheric pressure. The more air molecules you blow in, the larger the balloon grows and remarkably, at the same $T$ and $P$, the size of the balloon depends only on **how many** gas molecules you put in, not on what kind of gas they are.

### Mathematical Form

**Statement:** Equal volumes of all gases under similar conditions of temperature and pressure contain equal numbers of **molecules** or **moles of molecules** (not atoms).

$$
V \propto N \quad \text{and} \quad V \propto n \quad (\text{at constant } T \text{ and } P)
$$

Here, $N$ is the number of molecules and $n$ is the number of moles of molecules. Comparing two gas samples at the same $T$ and $P$:

$$
\frac{V_1}{N_1} = \frac{V_2}{N_2} \quad \text{and} \quad \frac{V_1}{n_1} = \frac{V_2}{n_2}
$$

### STP Definition and Molar Volume

Because volume is directly proportional to the number of moles, **one mole of any ideal gas at Standard Temperature and Pressure (STP) occupies the exact same volume**.

- **STP Conditions:** $T = 273.15\text{ K}$ ($0^\circ\text{C}$) and $P = 1\text{ bar}$ (exactly $10^5\text{ Pa}$).
- **STP Molar Volume of an Ideal Gas:** $22.71098\text{ L mol}^{-1}$ (commonly rounded to $22.7\text{ L mol}^{-1}$).

Real gases come very close to this ideal value at STP, as shown below:

| Gas | Molar Volume at STP ($273.15\text{ K}$, $1\text{ bar}$) in $\text{L mol}^{-1}$ |
| :--- | :--- |
| Argon | $22.37$ |
| Carbon dioxide | $22.54$ |
| Dinitrogen | $22.69$ |
| Dioxygen | $22.69$ |
| Dihydrogen | $22.72$ |
| Ideal gas | $22.71$ |

---

## Progressive Worked Examples

### Example 1: Compression at Constant Temperature (Boyle's Law)

A sample of gas occupies $100\text{ dm}^3$ at $1\text{ bar}$ pressure and $T^\circ\text{C}$. If the volume of the gas is reduced to $5\text{ dm}^3$ at the same temperature, what **additional pressure** must be applied?

**Idea / Strategy:** Temperature and amount of gas are constant, so apply Boyle's Law ($P_1 V_1 = P_2 V_2$) to find the final pressure $P_2$, then subtract the initial pressure $P_1$ to get the *additional* pressure.

**Step 1: List the given data.**
$P_1 = 1\text{ bar}$, $V_1 = 100\text{ dm}^3$, $V_2 = 5\text{ dm}^3$.

**Step 2: Apply Boyle's Law.**

$$
P_1 V_1 = P_2 V_2 \implies P_2 = \frac{P_1 V_1}{V_2}
$$

$$
P_2 = \frac{(1\text{ bar})(100\text{ dm}^3)}{5\text{ dm}^3} = 20\text{ bar}
$$

**Step 3: Calculate the additional pressure applied.**

$$
\Delta P = P_2 - P_1 = 20\text{ bar} - 1\text{ bar} = 19\text{ bar}
$$

---

### Example 2: Gas Leaking from a Rigid Bulb (Boyle's Law)

A glass bulb of $2\text{ L}$ capacity is filled with helium gas at $10\text{ atm}$ pressure. Due to a leakage, the gas leaks out until the final pressure inside the container is $1\text{ atm}$ (at constant temperature). What is the volume of gas leaked (measured at $1\text{ atm}$)?

**Idea / Strategy:** Imagine the gas expanding isothermally from the $2\text{ L}$ bulb into a total volume $V$ at $1\text{ atm}$. Since $2\text{ L}$ remains inside the bulb, the leaked volume is $V' = V - 2\text{ L}$.

**Step 1: Find the total expanded volume $V$ at $1\text{ atm}$ using Boyle's Law.**

$$
P_1 V_1 = P_2 V
$$

$$
10\text{ atm} \times 2\text{ L} = 1\text{ atm} \times V \implies V = 20\text{ L}
$$

**Step 2: Subtract the container's capacity to find the leaked volume.**

$$
V = V' + 2\text{ L} \implies V' = 20\text{ L} - 2\text{ L} = 18\text{ L}
$$

---

### Example 3: Expanding Balloon (Charles's Law)

A balloon is inflated to $\frac{7}{8}$ of its maximum volume at $27^\circ\text{C}$. Assuming constant external pressure, calculate the minimum temperature above which the balloon will burst.

**Idea / Strategy:** In a flexible container like a balloon, internal pressure equals external atmospheric pressure, so $P$ and $n$ are constant. Convert Celsius to Kelvin first, then apply Charles's Law ($\frac{V_1}{T_1} = \frac{V_2}{T_2}$).

**Step 1: Convert initial temperature to Kelvin and set up volumes.**
Let maximum volume be $V$. Then $V_1 = \frac{7}{8}V$, $V_2 = V$, and $T_1 = 27 + 273 = 300\text{ K}$.

**Step 2: Apply Charles's Law.**

$$
\frac{V_1}{T_1} = \frac{V_2}{T_2}
$$

$$
\frac{7V}{8 \times 300\text{ K}} = \frac{V}{T_2}
$$

$$
T_2 = \frac{8 \times 300\text{ K}}{7} = 342.86\text{ K}
$$

Above $342.86\text{ K}$ (about $69.86^\circ\text{C}$), the balloon will exceed its maximum volume and burst.

---

### Example 4: Heating a Rigid Cylinder (Gay-Lussac's Law)

A rigid cooking-gas cylinder can withstand a maximum pressure of $18\text{ atm}$. Its pressure gauge indicates $12\text{ atm}$ at $27^\circ\text{C}$. Due to a sudden fire, the temperature starts rising. At what temperature will the cylinder explode?

**Idea / Strategy:** A rigid cylinder has constant volume $V$ and fixed gas moles $n$, so apply Gay-Lussac's Law ($\frac{P_1}{T_1} = \frac{P_2}{T_2}$) using Kelvin temperatures.

**Step 1: Convert temperature to Kelvin.**
$P_1 = 12\text{ atm}$, $T_1 = 27 + 273 = 300\text{ K}$, $P_2 = 18\text{ atm}$.

**Step 2: Apply Gay-Lussac's Law.**

$$
\frac{P_1}{T_1} = \frac{P_2}{T_2}
$$

$$
\frac{12\text{ atm}}{300\text{ K}} = \frac{18\text{ atm}}{T_2}
$$

$$
T_2 = \frac{18 \times 300\text{ K}}{12} = 450\text{ K}
$$

The cylinder will explode at $450\text{ K}$ (or $177^\circ\text{C}$).

---

## Quick Formula Summary

| Quantity / Law | Formula | Meaning / Units & Conditions |
| :--- | :--- | :--- |
| Kelvin Temperature | $T(\text{K}) = t(^\circ\text{C}) + 273.15$ | Absolute temperature scale; $0\text{ K} = -273.15^\circ\text{C}$ |
| Boyle's Law | $P_1 V_1 = P_2 V_2$ | Constant $T$ and $n$; $PV = K$ |
| Charles's Law (Kelvin) | $\frac{V_1}{T_1} = \frac{V_2}{T_2}$ | Constant $P$ and $n$; $T$ must be in $\text{K}$ |
| Charles's Law (Centigrade) | $V = V_0 + bt$ | $V_0$ = volume at $0^\circ\text{C}$, $t$ in $^\circ\text{C}$ |
| Gay-Lussac's Law (Kelvin) | $\frac{P_1}{T_1} = \frac{P_2}{T_2}$ | Constant $V$ and $n$; $T$ must be in $\text{K}$ |
| Gay-Lussac's Law (Centigrade) | $P = P_0 + bt$ | $P_0$ = pressure at $0^\circ\text{C}$, $t$ in $^\circ\text{C}$ |
| Avogadro's Law | $\frac{V_1}{n_1} = \frac{V_2}{n_2}$ or $\frac{V_1}{N_1} = \frac{V_2}{N_2}$ | Constant $T$ and $P$; $n$ = moles, $N$ = molecules |
| STP Molar Volume | $V_m = 22.71098\text{ L mol}^{-1} \approx 22.7\text{ L mol}^{-1}$ | At $273.15\text{ K}$ ($0^\circ\text{C}$) and $1\text{ bar}$ ($10^5\text{ Pa}$) |

![Diagram connecting Boyle's, Charles's, Gay-Lussac's, and Avogadro's laws](content/jee/chemistry/some-basic-concepts-of-chemistry/assets/ideal-gas-laws.webp)
*Figure: Overview of how Boyle's, Charles's, Gay-Lussac's, and Avogadro's laws relate the gas variables.*

---

## Common Mistakes and JEE Traps

1. **Plugging Celsius into $\frac{V_1}{T_1} = \frac{V_2}{T_2}$ or $\frac{P_1}{T_1} = \frac{P_2}{T_2}$:**
   - *Wrong:* Doubling the temperature from $20^\circ\text{C}$ to $40^\circ\text{C}$ doubles the volume.
   - *Right:* Volume and pressure are proportional to **absolute (Kelvin)** temperature, not Celsius. Always convert $t(^\circ\text{C})$ to $T(\text{K}) = t + 273.15$ (or $+273$) before taking ratios.

2. **Reversing the order of Isobars ($P_1 > P_2 > P_3$) or Isochores ($V_3 > V_2 > V_1$):**
   - *Wrong:* Assuming the top line on a $V$ vs $T$ graph has the highest pressure $P_1$.
   - *Right:* At a fixed $T$, higher pressure means *smaller* volume ($V \propto \frac{1}{P}$), so $P_1$ is the **lowest** line on a $V$–$T$ isobar. Similarly, at a fixed $T$, larger volume means *lower* pressure ($P \propto \frac{1}{V}$), so $V_3$ is the **lowest** line on a $P$–$T$ isochore.

3. **Confusing molecules with atoms in Avogadro's Law:**
   - *Wrong:* Equal volumes of $\text{O}_2$ and $\text{O}_3$ at the same $T$ and $P$ contain equal numbers of oxygen atoms.
   - *Right:* Avogadro's Law states that equal volumes at the same $T$ and $P$ contain equal numbers of **molecules** (or moles of molecules), not atoms.

4. **Using old STP values instead of the modern $1\text{ bar}$ STP definition:**
   - *Wrong:* Taking STP molar volume as $22.4\text{ L mol}^{-1}$ at $1\text{ bar}$.
   - *Right:* At STP ($273.15\text{ K}$ and $1\text{ bar} = 10^5\text{ Pa}$), the molar volume of an ideal gas is **$22.71098\text{ L mol}^{-1}$** (or $22.7\text{ L mol}^{-1}$).

---

## Quick Check (Try It Yourself)

1. A gas at $27^\circ\text{C}$ and $1\text{ bar}$ pressure occupies a volume of $25\text{ m}^3$. If the pressure is kept constant and the temperature is raised to $77^\circ\text{C}$, what will be the new volume of the gas?

<details>
<summary>Show Answer & Explanation</summary>

Since pressure and the amount of gas are constant, apply Charles's Law:

$$T_1 = 27 + 273 = 300\text{ K}, \quad T_2 = 77 + 273 = 350\text{ K}$$

$$\frac{V_1}{T_1} = \frac{V_2}{T_2} \implies V_2 = \frac{V_1 \times T_2}{T_1} = \frac{25\text{ m}^3 \times 350\text{ K}}{300\text{ K}} = 29.17\text{ m}^3$$

</details>

2. On a $P$ vs $\frac{1}{V}$ graph for a fixed mass of gas, two straight lines are plotted at temperatures $T_1$ and $T_2$. If the line for $T_2$ has a steeper slope than the line for $T_1$, how do $T_1$ and $T_2$ compare?

<details>
<summary>Show Answer & Explanation</summary>

From Boyle's Law, $P = K \left(\frac{1}{V}\right)$, where the slope of the $P$ vs $\frac{1}{V}$ line is $K$. Since $K$ increases as temperature $T$ increases (for fixed $n$), a steeper slope means a higher temperature. Therefore, **$T_2 > T_1$**.

</details>

3. What happens to the $V$ vs $t(^\circ\text{C})$ straight line of an ideal gas at constant pressure when it is extrapolated to $V = 0$?

<details>
<summary>Show Answer & Explanation</summary>

When extrapolated backward, the straight line intersects the temperature axis at **$-273.15^\circ\text{C}$**, which corresponds to **$0\text{ K}$ (absolute zero)**. Practically, no substance remains a gas near this temperature, and absolute zero can be approached but never attained.

</details>

