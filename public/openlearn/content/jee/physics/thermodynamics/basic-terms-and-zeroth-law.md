# Basic Terms and Zeroth Law of Thermodynamics

## Introduction

Have you ever wondered why a hot cup of tea left on a desk eventually cools down to match the room's temperature, or how a thermometer can tell you whether you have a fever without you having to touch a reference ice bath? Both of these everyday experiences are governed by the foundational rules of **thermodynamics**.

Before we can analyze engines, refrigerators, or chemical reactions, we need a precise language to describe what a physical system is doing and when it has settled into balance. In this lesson, you will learn the core vocabulary of thermodynamics from **thermal equilibrium** and **state variables** to **cyclic** and **reversible processes** and see how the **Zeroth Law of Thermodynamics** gives us the very definition of temperature.

**Prerequisites:** Basic familiarity with pressure, volume, temperature, and the ideal gas equation ($PV = nRT$).

---

## What Is Thermodynamics?

At its heart, energy constantly changes its form burning fuel heats water into steam, and steam pushes a turbine to generate motion. **Thermodynamics** is the branch of science that deals with the transformation of heat energy into other forms of energy, or vice-versa.

To study these transformations without getting lost in tracking trillions of individual molecules, we focus on the big-picture properties of a **system** (the specific region or quantity of matter we are studying) and how it interacts with its surroundings.

---

## Thermal Equilibrium vs. Thermodynamical Equilibrium

When you leave a metal spoon in a bowl of hot soup, heat flows until both reach the same temperature and the flow stops. However, temperature balance is only one type of balance a system can have.

### Thermal Equilibrium

If two systems are at the **same temperature**, they are said to be in **thermal equilibrium** with each other. When two systems in thermal contact reach thermal equilibrium, there is no net heat flow between them because their temperatures have equalized.

![Two thermodynamic systems in thermal contact reaching thermal equilibrium](assets/thermal-equilibrium.webp)
*Figure: Two systems placed in thermal contact exchange heat until they reach thermal equilibrium at the same temperature.*

### Thermodynamical Equilibrium

For a single system to be completely settled with no internal changes happening anywhere temperature balance alone is not enough. A system is said to be in **thermodynamical equilibrium** when it is simultaneously in a state of:

1. **Thermal equilibrium:** The temperature is uniform throughout the system and equals that of its surroundings (no net heat transfer).
2. **Mechanical equilibrium:** There are no unbalanced forces or pressure differences within the system or between the system and its surroundings.
3. **Chemical equilibrium:** No net chemical reactions or spontaneous mass transfers are taking place inside the system.

```mermaid
flowchart TD
    A["Thermodynamical Equilibrium"] --> B["Thermal Equilibrium\n(Same temperature throughout)"]
    A --> C["Mechanical Equilibrium\n(No unbalanced forces or pressure gradients)"]
    A --> D["Chemical Equilibrium\n(No net chemical reactions)"]
```

| Type of Equilibrium | What Equalizes / Stops? | Everyday Picture |
| :--- | :--- | :--- |
| **Thermal Equilibrium** | Temperature equalizes; net heat flow stops | Tea cooling down to room temperature |
| **Mechanical Equilibrium** | Forces and pressures balance; motion stops | A piston resting motionless inside a cylinder |
| **Chemical Equilibrium** | Chemical composition stops changing | A sealed bottle of soda with no net fizzing |

---

## Thermodynamical Variables and Equation of State

To describe the condition (or **state**) of a thermodynamic system at any moment, we do not list the position and velocity of every molecule. Instead, we use **thermodynamical variables** macroscopic physical quantities like **pressure ($P$)**, **volume ($V$)**, and **temperature ($T$)**, among others, which describe the state of the system.

These variables are not independent of one another; changing one often forces another to change. The mathematical relation connecting these thermodynamical variables is called the **equation of state**.

For an ideal gas of $n$ moles, the equation of state is:

$$
PV = nRT
$$

where $P$ is the pressure, $V$ is the volume, $T$ is the absolute temperature, and $R$ is the universal gas constant.

---

## Thermodynamical Processes: General, Cyclic, and Reversible

Whenever a system interacts with its surroundings being heated, cooled, compressed, or expanded its macroscopic state shifts.

### Thermodynamical Process

If the state of a system changes in such a way that any of its thermodynamical variables ($P$, $V$, $T$, etc.) changes, the change is called a **thermodynamical process**.

### Cyclic Process

Imagine taking a gas in a cylinder, heating it, letting it expand, cooling it, and compressing it right back to where it started. If a system, after undergoing a series of changes, comes back to its **initial state**, the process is called a **cyclic process**.

Because the initial and final states are identical in a cyclic process:

$$
T_i = T_f
$$

$$
u_i = u_f
$$

where $u$ represents the internal energy per unit state. On a $P$-$V$ diagram, a cyclic process is always represented as a **closed loop**.

### Reversible Process

Can you un-burn a match or un-spill a cup of coffee? In real life, friction and heat loss make processes one-way. Yet physicists define an idealized benchmark called a **reversible process**.

A **reversible process** is one which can be reversed in such a way that all changes taking place in the direct process are exactly replaced in the inverse order and opposite sense, and **no changes are left behind** in either the system or the surroundings.

Consider the two-part schematic below:

- **Direct Process (Diagram A):** The system absorbs heat $Q_1$, performs work $W$, and rejects heat $Q_2$.
- **Reversed Process (Diagram B):** When run in reverse, work $W$ is supplied to the system, heat $Q_2$ is absorbed, and the exact same amount of heat $Q_1$ is returned restoring both the system and surroundings to their original states with zero net change left behind.

For a process to be reversible, it must satisfy two strict conditions:

1. **Quasi-static:** The process must be carried out infinitely slowly so that the system remains in almost thermodynamical equilibrium at every instant, allowing unique values of $P$, $V$, and $T$ to be assigned throughout.
2. **Non-dissipative:** No energy dissipation (such as friction, viscosity, or unrestrained heat loss) takes place during the process.

**Important:** Reversibility in physics is an **ideal concept** that cannot be realized in practice, because real systems cannot achieve exact thermodynamic equilibrium at every instant and dissipative forces are never completely absent.

---

## The Zeroth Law of Thermodynamics

Although the First and Second Laws of Thermodynamics were formulated earlier, scientists later realized they needed a more fundamental rule to justify how temperature is defined and measured. Because it sits logically before the First Law, it was named the **Zeroth Law of Thermodynamics**.

### Statement of the Zeroth Law

If systems $A$ and $B$ are each in thermal equilibrium with a third system $C$, then $A$ and $B$ are in thermal equilibrium with each other.

![Three systems A, B, and C illustrating the Zeroth Law of Thermodynamics](assets/zeroth-law-abc.webp)
*Figure: Illustration of the Zeroth Law: if systems A and B are each in thermal equilibrium with system C, then A and B are in thermal equilibrium with each other.*

```mermaid
flowchart LR
    A["System A"] <-->|"Thermal Equilibrium"| C["System C\n(e.g., Thermometer)"]
    C <-->|"Thermal Equilibrium"| B["System B"]
    A <-.->|"Therefore: Thermal Equilibrium"| B
```

### Implications of the Zeroth Law

The Zeroth Law is much more than a statement of transitivity it has two profound physical consequences:

### 1. Definition of Temperature

The Zeroth Law defines **temperature** as the property of a system that equals that of another system when the two systems are in thermal equilibrium. In practical terms, system $C$ acts as a **thermometer**: if a thermometer reads the same value when placed in contact with object $A$ and then object $B$, we know $A$ and $B$ are at the same temperature and will not exchange heat if brought into contact.

### 2. Two Gases in Thermal Contact

Suppose two gases in separate containers initially at **different pressures, temperatures, and volumes** are placed in **thermal contact** (separated by a heat-conducting wall, with fixed container volumes) for sufficient time to reach thermal equilibrium. What happens to their thermodynamical variables?

- Their **pressures** will, in general, **not** be equal ($P_1 \neq P_2$).
- Their **volumes** will, in general, **not** be equal ($V_1 \neq V_2$).
- Their **temperatures**, however, will **always be equal** in thermal equilibrium ($T_1 = T_2$).

---

## Progressive Worked Examples

### Example 1: Identifying Equilibrium Types

**Idea / Strategy:** Check each of the three conditions required for thermodynamical equilibrium thermal, mechanical, and chemical against the physical description of the system.

A rigid, thermally insulated cylinder contains a mixture of hydrogen and oxygen gases at room temperature. A spark triggers a slow combustion reaction inside, raising the temperature and pressure of the gas near the center of the cylinder compared to the walls. Is the system in (a) thermal equilibrium, (b) mechanical equilibrium, or (c) thermodynamical equilibrium?

**Solution:**

1. **Thermal equilibrium:** Because the center of the cylinder is hotter than the walls, the temperature is not uniform throughout the system. Therefore, it is **not** in thermal equilibrium.
2. **Mechanical equilibrium:** Because the pressure near the center is higher than near the walls, there are unbalanced pressure gradients inside the gas. Therefore, it is **not** in mechanical equilibrium.
3. **Chemical equilibrium:** Combustion is actively occurring, so the chemical composition is changing. Therefore, it is **not** in chemical equilibrium.

Since all three conditions fail, the system is **not in thermodynamical equilibrium**.

---

### Example 2: Two Gases in Thermal Contact

**Idea / Strategy:** Apply the implication of the Zeroth Law that thermal contact equalizes temperature ($T_1 = T_2$), while pressure and volume depend on the individual containers and equations of state ($PV = nRT$).

Container $1$ holds $n_1 = 2\text{ mol}$ of an ideal gas in a rigid volume $V_1 = 10\text{ L}$ at an initial temperature of $300\text{ K}$. Container $2$ holds $n_2 = 1\text{ mol}$ of an ideal gas in a rigid volume $V_2 = 20\text{ L}$ at an initial temperature of $450\text{ K}$. The two rigid containers are placed in thermal contact through a conducting wall until they reach thermal equilibrium at a common temperature $T = 350\text{ K}$. Find the ratio of their final pressures $\frac{P_1}{P_2}$.

**Solution:**

1. In thermal equilibrium, both gases reach the exact same temperature:

$$
T_1 = T_2 = T = 350\text{ K}
$$

2. Use the ideal gas equation of state $PV = nRT$ for each gas to express its final pressure:

$$
P_1 = \frac{n_1 R T}{V_1}
$$

$$
P_2 = \frac{n_2 R T}{V_2}
$$

3. Take the ratio $\frac{P_1}{P_2}$ (notice that $R$ and $T$ cancel out because $T_1 = T_2$):

$$
\frac{P_1}{P_2} = \frac{n_1 / V_1}{n_2 / V_2} = \frac{n_1 V_2}{n_2 V_1}
$$

4. Substitute the given values ($n_1 = 2\text{ mol}$, $n_2 = 1\text{ mol}$, $V_1 = 10\text{ L}$, $V_2 = 20\text{ L}$):

$$
\frac{P_1}{P_2} = \frac{2 \times 20}{1 \times 10} = \frac{40}{10} = 4
$$

Notice that even in thermal equilibrium, $P_1 = 4 P_2$ and $V_1 \neq V_2$ only the temperatures equalize!

---

### Example 3: Cyclic Process and State Variables

**Idea / Strategy:** Use the definition of a cyclic process the system returns to its initial state, so all state variables ($P$, $V$, $T$) return to their initial values and check whether a real process can be truly reversible.

An ideal gas starts at state $A$ with pressure $P_0$, volume $V_0$, and temperature $T_0$. It is heated at constant volume to pressure $2P_0$, then expanded at constant pressure to volume $2V_0$, then cooled at constant volume back to $P_0$, and finally compressed at constant pressure back to $V_0$.
(a) What is the final temperature $T_f$ of the gas?
(b) If friction exists between the piston and the cylinder walls during compression, is this cyclic process reversible?

**Solution:**

1. **(a) Final temperature:** After completing the four steps, the gas returns to its exact initial pressure $P_0$ and initial volume $V_0$. Because the system returns to its initial state, this is a **cyclic process**, so its final state variables match its initial state variables:

$$
T_f = T_i = T_0
$$

2. **(b) Reversibility:** For a process to be reversible, it must be both **quasi-static** and **non-dissipative**. Because friction is present between the piston and the cylinder walls, mechanical energy is dissipated as heat. Therefore, the process is **not reversible** (irreversible).

---

## Quick Formula Summary

| Quantity / Concept | Formula / Condition | Meaning / Units |
| :--- | :--- | :--- |
| **Equation of State (Ideal Gas)** | $PV = nRT$ | $P$ in $\text{Pa}$, $V$ in $\text{m}^3$, $n$ in $\text{mol}$, $T$ in $\text{K}$, $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ |
| **Thermal Equilibrium** | $T_A = T_B$ | Temperatures are equal; no net heat flow |
| **Cyclic Process** | $T_i = T_f,\; u_i = u_f$ | System returns to its initial state; closed loop on $P$-$V$ diagram |
| **Zeroth Law (Transitivity)** | $(A \leftrightarrow C)\text{ and }(B \leftrightarrow C) \implies A \leftrightarrow B$ | Defines temperature as the equalized property |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong Thinking) | Correction (Right Thinking) |
| :--- | :--- |
| **"Thermal equilibrium means the system is in complete thermodynamical equilibrium."** | **Wrong.** Thermal equilibrium only guarantees equal temperature ($T$). Complete thermodynamical equilibrium requires **thermal, mechanical, and chemical equilibrium** simultaneously. |
| **"When two gases reach thermal equilibrium in thermal contact, their pressures and volumes also equalize."** | **Wrong.** When two gases in separate containers reach thermal equilibrium, only their **temperatures** equalize ($T_1 = T_2$). Their pressures and volumes in general remain unequal. |
| **"Any cyclic process is automatically a reversible process."** | **Wrong.** A cyclic process simply returns the system to its initial state. To be **reversible**, a process must also be **quasi-static** and **non-dissipative** (leaving no changes in the surroundings either). |
| **"A very slow process with friction is reversible."** | **Wrong.** Slowness only satisfies the **quasi-static** condition. A reversible process must be **both** quasi-static **and** non-dissipative. |

---

## Quick Check (Try It Yourself)

1. System $X$ is in thermal equilibrium with a thermometer $Z$, and system $Y$ is also in thermal equilibrium with $Z$ at the same reading. If $X$ and $Y$ are brought into thermal contact, will heat flow between them?

<details>
<summary>Show Answer & Explanation</summary>

**No, there will be no net heat flow between $X$ and $Y$.**

By the **Zeroth Law of Thermodynamics**, since $X$ and $Y$ are each in thermal equilibrium with $Z$, $X$ and $Y$ are in thermal equilibrium with each other. Therefore, $T_X = T_Y$, and no net heat flows when they are placed in thermal contact.

</details>

2. Two rigid, insulated containers $A$ and $B$ hold different amounts of ideal gas at different pressures and volumes. They are connected by a thin copper rod (allowing heat flow, but no gas exchange) until equilibrium is reached. Which thermodynamical variable is guaranteed to be equal for both gases at the end?

<details>
<summary>Show Answer & Explanation</summary>

**Temperature ($T$).**

Because the copper rod places the two gases in thermal contact, they reach **thermal equilibrium**, meaning $T_A = T_B$. Because the containers are rigid and separate, their volumes ($V_A, V_B$) and pressures ($P_A, P_B$) will in general remain different.

</details>

3. State the two conditions required for a thermodynamical process to be reversible, and explain whether a truly reversible process can exist in nature.

<details>
<summary>Show Answer & Explanation</summary>

A process is reversible if it is:
1. **Quasi-static** (carried out infinitely slowly so the system remains in almost thermodynamic equilibrium at every instant).
2. **Non-dissipative** (no heat dissipation or friction occurs during the process).

A truly reversible process **cannot** be realized in practice; reversibility in physics is an **ideal concept**.

</details>

