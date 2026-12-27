## Introduction

Every engine that powers a car, every refrigerator that keeps food cold, and every chemical reaction inside a battery obeys a single, unbreakable accounting rule for energy. Thermodynamics is the branch of science that studies how heat energy transforms into mechanical work and other forms of energy, and vice versa. At the center of this subject stands the **First Law of Thermodynamics**, which is simply the law of conservation of energy written in the language of heat, work, and internal energy.

Think of a sealed pressure cooker sitting on a stove. As the burner transfers **heat** into the pot, the water and steam inside gain microscopic thermal agitation their **internal energy** rises. When the pressure builds enough to lift the safety weight and push steam outward, the system performs mechanical **work** on its surroundings. The energy supplied by the stove does not vanish; it splits cleanly between raising the internal energy of the contents and doing work against the outside atmosphere.

Before diving in, you only need a basic familiarity with force, mechanical work ($W = F \cdot d$), pressure ($P = F/A$), temperature scales, and elementary integral calculus ($\int P\,dV$).

---

## Heat ($\Delta Q$)

When you place a hot metal spoon into a cup of cold water, energy flows spontaneously from the spoon to the water until both reach thermal equilibrium at the same temperature. **Heat ($\Delta Q$)** is defined as the energy transferred between a system and its environment solely because of a temperature difference between them.

### Heat Transfer in Solids and Liquids

For solids and liquids, supplying or removing heat produces one of two effects: either the temperature changes without a phase change, or the physical state changes at a constant temperature.

When there is a **change in temperature** $\Delta T = T_f - T_i$, the heat transferred is proportional to the mass $m$ and the specific heat capacity $C$ (or $S$) of the substance:

$$
\Delta Q = m C \Delta T
$$

When there is a **change of state** (such as melting or boiling) at constant temperature, the heat transferred depends on the mass $m$ and the latent heat $L$:

$$
\Delta Q = m L
$$

### Heat Transfer in Gases and Molar Heat Capacity

Gases are more convenient to measure in moles ($n$) than in kilograms, and their heat capacity depends strongly on how the gas is allowed to expand or stay confined while being heated. For $n$ moles of a gas undergoing a temperature change $\Delta T = T_f - T_i$:

![Comparison of heating a gas at constant pressure versus constant volume](assets/heating-cp-cv.webp)
*Figure: Heating a gas at constant volume versus constant pressure, showing why molar heat capacity and heat transfer depend on the process path.*

$$
Q = n C \Delta T
$$

In differential form, for an infinitesimal temperature change $dT$:

$$
dQ = n C\,dT
$$

Here, $C$ is the **molar heat capacity** of the gas. Always take $\Delta T = T_f - T_i$, where $T_f$ is the final temperature and $T_i$ is the initial temperature.

For an ideal gas undergoing a general polytropic process ($P V^x = \text{constant}$), the molar heat capacity $C$ combines the constant-volume contribution with a process-dependent term:

$$
C = \frac{R}{\gamma - 1} + \frac{R}{1 - x} = C_V + \frac{R}{1 - x}
$$

Two special cases appear constantly in thermodynamics:

- **Isochoric process (constant volume):** Here $x \to \infty$, so the second term vanishes and $C = C_V = \frac{R}{\gamma - 1}$.
- **Isobaric process (constant pressure):** Here $x = 0$, giving Mayer's relation $C = C_P = C_V + R$.

### Units and Path Dependence of Heat

The **SI unit** of heat is the **Joule** ($\text{J}$), while the **CGS unit** is the **calorie** ($\text{cal}$), related by:

$$
1\text{ cal} = 4.2\text{ J}
$$

Crucially, **heat is a path-dependent quantity**. The amount of heat required to raise the temperature of the same gas by the exact same $\Delta T$ is different if you heat it at constant volume versus heating it at constant pressure (where the gas also expands and does work). Because $Q$ depends on the thermodynamic path taken between two states, heat is not a property stored inside a body it is energy in transit.

---

## Work ($\Delta W$)

In mechanics, work is energy transferred by a force acting through a displacement. In thermodynamics, **work ($\Delta W$)** is the energy transferred between a system and its surroundings due to a macroscopic force acting across the boundary most commonly, a gas expanding or being compressed against a movable piston.

![Diagram of a fixed mass of gas confined inside a cylinder with a movable piston](assets/piston-work.webp)
*Figure: A fixed amount of gas confined in a cylinder with a movable piston, illustrating how gas pressure exerts force to produce volume change.*

### Derivation for a Gas Against a Movable Piston

Consider a gas confined inside a cylinder fitted with a frictionless, movable piston of cross-sectional area $A$. Suppose the gas exerts a uniform pressure $P$ on the inner face of the piston.

### Step 1: Force on the Piston

By definition of pressure, the outward force exerted by the gas on the piston face is:

$$
F = P A
$$

### Step 2: Infinitesimal Work for a Small Displacement

When the gas pushes the piston outward by an infinitesimal distance $dx$, the infinitesimal work $dW$ done by the gas is:

$$
dW = F\,dx = P A\,dx
$$

### Step 3: Converting Displacement to Volume Change

As the piston moves outward by $dx$, the volume of the gas increases by $dV = A\,dx$. Substituting this into the work expression gives:

$$
dW = P\,dV
$$

### Step 4: Total Work for a Finite Volume Change

For a finite expansion or compression from an initial volume $V_i$ to a final volume $V_f$, we sum (integrate) all infinitesimal contributions along the process path:

$$
W = \int dW = \int_{V_i}^{V_f} P\,dV
$$

### Path Dependence, Scalar Nature, and Cyclic $P$-$V$ Loops

Like heat, **work is a path-dependent, scalar physical quantity**. On a pressure-volume ($P$-$V$) diagram, the integral $\int_{V_i}^{V_f} P\,dV$ equals the **area under the process curve** projected onto the volume axis. Different curves connecting the same initial state $i$ and final state $f$ enclose different areas, so the work done depends on the path.

![Pressure-volume diagram showing a closed rectangular thermodynamic cycle](assets/pv-simple-cycle.webp)
*Figure: A closed cyclic process on a P-V diagram; the net work per cycle equals the enclosed loop area.*

When a gas undergoes a **cyclic process** returning to its exact initial state $(P_i, V_i)$ the net work done per cycle equals the **area enclosed by the closed loop** on the $P$-$V$ diagram:

- **Clockwise loop on a $P$-$V$ diagram:** Expansion occurs at a higher pressure than compression, so the net work done by the gas is **positive** ($W > 0$).
- **Anticlockwise loop on a $P$-$V$ diagram:** Compression occurs at a higher pressure than expansion, so the net work done by the gas is **negative** ($W < 0$).

(Watch the axes carefully: on a $V$-$P$ diagram where $V$ is vertical and $P$ is horizontal, these sign rules reverse.)

---

## Internal Energy ($\Delta U$)

If heat and work both depend on the path, is there an energy quantity that depends *only* on the state of the system? Yes internal energy.

**Internal energy ($U$)** of a system is the total microscopic energy possessed by the system due to **molecular motion** (kinetic energy of molecules) and **molecular configuration** (potential energy of intermolecular interactions). For an ideal gas, where intermolecular forces are negligible, internal energy depends purely on temperature.

### Formula for Change in Internal Energy

For $n$ moles of an ideal gas, an infinitesimal change in internal energy $dU$ is given by:

$$
dU = n C_V\,dT
$$

Integrating for a finite temperature change gives $\Delta U = n C_V \Delta T$ (for constant $C_V$). A vital feature of this equation is that **$\Delta U = n C_V\,dT$ applies to every thermodynamic process** whether isobaric, isothermal, adiabatic, or arbitrary not just constant-volume processes.

### Path Independence and Cyclic Processes

Unlike heat and work, **the change in internal energy ($\Delta U$) is path-independent**:

$$
\Delta U = U_f - U_i
$$

It depends solely on the initial and final equilibrium states of the system (for an ideal gas, solely on $T_i$ and $T_f$). Consequently, in any **cyclic process**, where the system returns to its starting state ($U_f = U_i$):

$$
\Delta U_{\text{cyclic}} = U_f - U_i = 0
$$

---

## The First Law of Thermodynamics

Suppose a system moves from an initial equilibrium state $i$ to a final equilibrium state $f$ along three different paths: Path 1, Path 2, and Path 3. Along each path, we measure the heat absorbed $Q$ and the work done $W$. Even though $Q_1 \neq Q_2 \neq Q_3$ and $W_1 \neq W_2 \neq W_3$, experiments show a remarkable invariance: the difference $Q - W$ is identical for every path connecting $i$ and $f$:

$$
Q_1 - W_1 = Q_2 - W_2 = Q_3 - W_3 = \Delta U
$$

Because $Q - W$ is independent of the path, there must exist a state function the internal energy $U$ whose change equals this difference. This is the **First Law of Thermodynamics**:

$$
\Delta U = U_f - U_i = Q - W
$$

### Integral and Differential Forms

Rearranging the equation gives the **integral form** most often used in problem-solving:

$$
Q = \Delta U + W
$$

For infinitesimal changes along a process, we use the **differential form**:

$$
dU = dQ - dW \quad \text{or} \quad dQ = dU + dW
$$

### Thermodynamic Sign Conventions

To apply $Q = \Delta U + W$ without sign errors, stick strictly to the physics sign convention for heat $Q$ and work $W$:

| Process | Sign Convention | Physical Meaning |
| :--- | :--- | :--- |
| Heat added to the system | $Q > 0$ | Thermal energy flows into the system |
| Heat removed from the system | $Q < 0$ | Thermal energy flows out of the system |
| Work done by the system | $W > 0$ | System expands against surroundings |
| Work done on the system | $W < 0$ | Surroundings compress the system |

### Applying the First Law to Solids, Liquids, and Gases

When solving problems, the way you compute work $W$ depends on the phase of the substance:

- **For solids and liquids:** The external pressure is assumed to remain constant at atmospheric pressure throughout the process, so the work done during a volume change $\Delta V$ is:

$$
\Delta W = P_{\text{atm}} \Delta V
$$

- **For gases:** Pressure and volume can both vary significantly, so you will repeatedly combine three core tools:

$$
\Delta W = \int P\,dV, \qquad PV = nRT, \qquad \text{and the process equation}
$$

---

## Progressive Worked Examples

### Example 1: Heating a Solid Cylinder Under Atmospheric Pressure

A solid cylinder of mass $m = 1\text{ kg}$ is initially kept at $20^\circ\text{C}$ under atmospheric pressure $P_{\text{atm}} = 10^5\text{ N/m}^2$. A heat of $\Delta Q = 20{,}000\text{ J}$ is supplied to the cylinder. Find:
1. The increase in temperature of the cylinder
2. The work done by the cylinder
3. The increase in its internal energy

Given: specific heat capacity $S = 400\text{ J/(kg K)}$, coefficient of volume expansion $\gamma = 9 \times 10^{-5}\ ^\circ\text{C}^{-1}$, and density $d = 9000\text{ kg/m}^3$.

**Idea / Strategy:** For a solid, heat supplied raises the temperature via $\Delta Q = m S \Delta\theta$. The slight thermal expansion $\Delta V = \gamma V \Delta\theta$ against constant atmospheric pressure gives $\Delta W = P_{\text{atm}} \Delta V$, and the First Law $\Delta U = \Delta Q - \Delta W$ yields the internal energy change.

**Step 1: Find the temperature rise ($\Delta\theta$).**

Using $\Delta Q = m S \Delta\theta$:

$$
\Delta\theta = \frac{\Delta Q}{m S} = \frac{20{,}000}{1 \times 400} = 50^\circ\text{C}
$$

So the final temperature of the cylinder is $20^\circ\text{C} + 50^\circ\text{C} = 70^\circ\text{C}$.

**Step 2: Find the work done by the cylinder ($\Delta W$).**

First, find the initial volume $V = \frac{m}{d} = \frac{1}{9000}\text{ m}^3$. The volume expansion is:

$$
\Delta V = \gamma V \Delta\theta = \left(9 \times 10^{-5}\right)\left(\frac{1}{9000}\right) \times 50 = 5 \times 10^{-7}\text{ m}^3
$$

Since the cylinder expands against constant atmospheric pressure:

$$
\Delta W = P_{\text{atm}} \Delta V = 10^5 \times 5 \times 10^{-7} = 5 \times 10^{-2}\text{ J} = 0.05\text{ J}
$$

**Step 3: Find the increase in internal energy ($\Delta U$).**

Applying the First Law of Thermodynamics $\Delta Q = \Delta U + \Delta W$:

$$
\Delta U = \Delta Q - \Delta W = 20{,}000 - 0.05 = 19{,}999.95\text{ J}
$$

Notice that for a solid, almost $100\%$ of the supplied heat goes into increasing internal energy, while work done against the atmosphere is tiny.

---

### Example 2: Converting Liquid Water into Steam

$1\text{ kg}$ of water initially at $10^\circ\text{C}$ is given heat and completely converted into steam at $100^\circ\text{C}$ under atmospheric pressure ($P_{\text{atm}} = 10^5\text{ N/m}^2$). Find the increase in its internal energy.

Given: specific heat of water $s = 4200\text{ J/(kg K)}$, latent heat of vaporization $L_V = 2.5 \times 10^6\text{ J/kg}$, and density of steam $\rho_{\text{steam}} = 0.5\text{ kg/m}^3$.

**Idea / Strategy:** Heating water from $10^\circ\text{C}$ to $100^\circ\text{C}$ and vaporizing it requires both sensible heat ($m s \Delta\theta$) and latent heat ($m L_V$). Because the liquid turns into steam, its volume increases dramatically, so we must calculate the expansion work $\Delta W = P_{\text{atm}} \Delta V$ before applying $\Delta U = \Delta Q - \Delta W$.

**Step 1: Calculate the total heat supplied ($\Delta Q$).**

The water warms by $\Delta\theta = 100^\circ\text{C} - 10^\circ\text{C} = 90^\circ\text{C}$ and then vaporizes at $100^\circ\text{C}$:

$$
\Delta Q = m s \Delta\theta + m L_V
$$

$$
\Delta Q = (1 \times 4200 \times 90) + \left(1 \times 2.5 \times 10^6\right) = 378{,}000 + 2{,}500{,}000 = 2.878 \times 10^6\text{ J}
$$

**Step 2: Calculate the work done during expansion ($\Delta W$).**

The volume of $1\text{ kg}$ of steam is:

$$
V_{\text{steam}} = \frac{m}{\rho_{\text{steam}}} = \frac{1}{0.5} = 2\text{ m}^3
$$

The initial volume of $1\text{ kg}$ of liquid water is $V_{\text{water}} = \frac{1}{1000} = 10^{-3}\text{ m}^3$, which is negligible compared to $2\text{ m}^3$ (so $\Delta V = V_{\text{steam}} - V_{\text{water}} \approx 2\text{ m}^3$). Under constant atmospheric pressure:

$$
\Delta W = P_{\text{atm}} \Delta V = 10^5 \times 2 = 2 \times 10^5\text{ J}
$$

**Step 3: Calculate the increase in internal energy ($\Delta U$).**

Using the First Law $\Delta U = \Delta Q - \Delta W$:

$$
\Delta U = 2.878 \times 10^6 - 0.2 \times 10^6 = 2.678 \times 10^6\text{ J}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Heat (solid/liquid, temp change) | $\Delta Q = m C \Delta T$ | $m$ in $\text{kg}$, $C$ in $\text{J/(kg K)}$, $\Delta Q$ in $\text{J}$ |
| Heat (solid/liquid, phase change) | $\Delta Q = m L$ | $L$: latent heat in $\text{J/kg}$ |
| Heat (ideal gas) | $Q = n C \Delta T$, $dQ = n C\,dT$ | $n$: moles, $C$: molar heat capacity in $\text{J/(mol K)}$ |
| Polytropic molar heat capacity | $C = C_V + \frac{R}{1 - x}$ | $x$: polytropic index ($PV^x = \text{const}$) |
| Heat unit conversion | $1\text{ cal} = 4.2\text{ J}$ | CGS (calorie) to SI (Joule) |
| Work done by gas | $W = \int_{V_i}^{V_f} P\,dV$ | Area under $P$-$V$ curve; $\text{J}$ |
| Work at constant pressure | $\Delta W = P_{\text{atm}} \Delta V$ | Used for solids/liquids and isobaric steps; $\text{J}$ |
| Internal energy change | $dU = n C_V\,dT$ | Applies to all ideal gas processes; $\text{J}$ |
| First Law (integral form) | $Q = \Delta U + W$ | $\Delta U = U_f - U_i$; energy conservation |
| First Law (differential form) | $dQ = dU + dW$ | Differential energy balance |

---

## Common Mistakes and JEE Traps

1. **Treating $\Delta U = n C_V \Delta T$ as valid only for constant-volume processes:**
   - **Wrong:** Thinking you can only use $\Delta U = n C_V \Delta T$ in an isochoric process.
   - **Right:** Because internal energy is a state function, $\Delta U = n C_V \Delta T$ holds for **all** processes of an ideal gas (isobaric, isothermal, adiabatic, or arbitrary).

2. **Confusing the sign of work $W$ in compression vs. expansion:**
   - **Wrong:** Plugging in $W > 0$ whenever work is mentioned, even if the gas is compressed.
   - **Right:** In $Q = \Delta U + W$, $W$ is work done **by** the system. Expansion gives $W > 0$; compression gives $W < 0$.

3. **Assuming $Q$ and $W$ are state functions:**
   - **Wrong:** Writing $\Delta Q = Q_f - Q_i$ or claiming $Q$ is the same along different paths between $i$ and $f$.
   - **Right:** Both $Q$ and $W$ are **path-dependent**. Only their difference $Q - W = \Delta U$ is path-independent.

4. **Using the wrong loop sign on a $V$-$P$ diagram:**
   - **Wrong:** Assuming a clockwise loop always means $W > 0$ regardless of which axis is $P$ and which is $V$.
   - **Right:** Clockwise means $W > 0$ on a **$P$-$V$ diagram** ($P$ vertical, $V$ horizontal). If the axes are swapped ($V$-$P$ diagram), the sign of work is reversed.

---

## Quick Check (Try It Yourself)

1. An ideal gas is taken from state $i$ to state $f$ along two different paths, Path 1 and Path 2. Along Path 1, the gas absorbs $500\text{ J}$ of heat and does $200\text{ J}$ of work. Along Path 2, the gas absorbs $400\text{ J}$ of heat. How much work is done by the gas along Path 2?

<details>
<summary>Show Answer & Explanation</summary>

By the First Law of Thermodynamics, $\Delta U = Q - W$ is path-independent and depends only on states $i$ and $f$.

For Path 1:

$$\Delta U = Q_1 - W_1 = 500 - 200 = 300\text{ J}$$

Since $\Delta U$ is the same for Path 2:

$$300 = Q_2 - W_2 = 400 - W_2 \implies W_2 = 100\text{ J}$$

</details>

2. A gas undergoes a cyclic process represented by a triangle on a $P$-$V$ diagram, traced in the anticlockwise direction. The area enclosed by the triangle is $350\text{ J}$. What are $\Delta U$, $W$, and $Q$ for one complete cycle?

<details>
<summary>Show Answer & Explanation</summary>

- Because the process is cyclic, the system returns to its initial state, so $\Delta U = U_f - U_i = 0$.
- On a $P$-$V$ diagram, an anticlockwise loop gives negative work: $W = -350\text{ J}$.
- By the First Law, $Q = \Delta U + W = 0 + (-350\text{ J}) = -350\text{ J}$ (meaning $350\text{ J}$ of heat is released by the gas per cycle).

</details>

3. What is the molar heat capacity $C$ of a monoatomic ideal gas ($\gamma = 5/3$) undergoing a polytropic process $PV^2 = \text{constant}$?

<details>
<summary>Show Answer & Explanation</summary>

Here the polytropic index is $x = 2$ and $\gamma = \frac{5}{3}$. Using the molar heat capacity formula:

$$
C = \frac{R}{\gamma - 1} + \frac{R}{1 - x} = \frac{R}{\frac{5}{3} - 1} + \frac{R}{1 - 2} = \frac{3}{2}R - R = \frac{R}{2}
$$

</details>

