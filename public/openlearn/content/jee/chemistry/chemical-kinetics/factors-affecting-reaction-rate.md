# Factors Affecting Rate of Reaction

## Introduction

Why does food spoil much faster on a warm kitchen counter than inside a refrigerator, and why does powdered sugar dissolve almost instantly in water compared to a solid sugar cube? Both everyday observations come down to **chemical kinetics** specifically, how external conditions and the properties of the reacting substances control the **rate of reaction**.

Think of a chemical reaction like cars crossing a mountain pass between two valleys. To get from the reactant valley to the product valley, molecules must collide with enough energy to climb over an energy barrier. Changing the number of cars on the road (concentration or pressure), giving them more speed (temperature), or building a lower tunnel through the mountain (a catalyst) directly changes how many cars make it across each second.

**Prerequisites:** Before diving into these factors, you should be familiar with:
- The basic definition of **rate of reaction** (change in concentration or pressure per unit time per unit stoichiometric coefficient).
- The concept of **rate law** ($r = k[\text{A}]^x[\text{B}]^y$) and **order of reaction**.
- The basic idea of **collision theory** and **activation energy** ($E_a$).

---

## 1. Concentration Dependence

Intuitively, if you pack more reactant molecules into the same container, they bump into each other more often, leading to more reaction events per second.

For most chemical reactions, the rate depends directly on the concentration of the reactants:

$$
\text{Rate of reaction} \propto \text{Concentration of reactant} \quad (\text{except for zero-order reactions})
$$

In general, using the experimental rate law:

$$
\text{Rate} = k\,(\text{concentration})^n
$$

where $k$ is the **rate constant** (which depends only on temperature and the presence of a catalyst, not on reactant concentration) and $n$ is the **order of reaction**.

- **Why rate decreases with time:** As a reaction proceeds, reactants are consumed and their concentration drops. Because the rate is proportional to reactant concentration (for $n > 0$), the **rate of reaction decreases with the passage of time**.
- **The zero-order exception:** For a zero-order reaction ($n = 0$), $\text{Rate} = k[\text{A}]^0 = k$, so the rate remains constant and independent of reactant concentration until the reactant is exhausted.

---

## 2. Temperature Dependence

Raising the temperature almost always speeds up a chemical reaction and importantly, **the rate of reaction increases on increasing temperature whether the reaction is exothermic or endothermic**.

![Maxwell-Boltzmann speed distribution curves at different temperatures](assets/maxwell-boltzmann-temp.webp)
*Figure: Increasing temperature shifts the molecular energy/speed distribution toward higher values, increasing the fraction of molecules able to overcome the activation energy barrier.*

Here is the step-by-step physical picture of why this happens:
1. When temperature increases, the average **kinetic energy (K.E.)** of the reactant molecules increases.
2. Because molecules move faster and carry more energy, the **number of activated molecules** (molecules having kinetic energy greater than or equal to the activation energy $E_a$) increases.
3. Consequently, the **number of effective collisions** increases, and the rate of reaction increases.

### Temperature Coefficient ($\text{T.C.}$)

Historically, the effect of temperature was expressed using the **temperature coefficient**, defined as the ratio of the rate of reaction (or rate constant) at two temperatures differing by $10^\circ\text{C}$ (usually $25^\circ\text{C}$ and $35^\circ\text{C}$):

$$
\text{T.C.} = \frac{R_{T+10}}{R_T} = \frac{k_{T+10}}{k_T} \approx 2 \text{ to } 3 \quad (\text{for most reactions})
$$

For any temperature change $\Delta T = T_2 - T_1$ (assuming $\text{T.C.}$ remains constant), the ratio of rate constants is:

$$
\frac{k_2}{k_1} = (\text{T.C.})^{\Delta T / 10}
$$

### Arrhenius Equation

A more exact explanation comes from the **Arrhenius equation**, which shows that the dependence of reaction rate on temperature is due to the dependence of the rate constant $k$ on temperature:

$$
k = A\,e^{-E_a / (RT)}
$$

where:
- $A$ is the **pre-exponential factor** (or frequency factor), representing collisions taking place with proper orientation.
- $E_a$ is the **activation energy** (the minimum energy barrier reactants must overcome).
- $R$ is the universal gas constant, and $T$ is the absolute temperature in Kelvin.
- The term $e^{-E_a / (RT)}$ represents the **fraction of molecules** having kinetic energy greater than or equal to $E_a$.

As $T$ increases, $-E_a / (RT)$ becomes less negative, so $e^{-E_a / (RT)}$ increases, increasing $k$ and the reaction rate.

---

## 3. Nature of Reactants and Products

Even under identical temperature and concentration, different reactions proceed at vastly different speeds because of the physical and chemical nature of the substances involved.

### Physical State of Reactants

For the same or comparable reactions, the rate of reaction increases in the order:

$$
\text{Solid} < \text{Liquid} < \text{Gas}
$$

As we move from solid to liquid to gas, **intermolecular attractive forces decrease**, which gives molecules greater freedom to move and collide effectively.

### Physical Size in Heterogeneous Reactions

In **heterogeneous reactions** (where reactants are in different phases, such as a solid reacting with a liquid or gas), the reaction can only occur at the boundary where the phases meet. Grinding a solid into a finer powder decreases the particle size and exposes much more surface area.

![Diagram showing how dividing a solid into smaller pieces increases total surface area](assets/surface-area-particle-size.webp)
*Figure: Breaking a solid into smaller particles exposes more surface area, increasing the rate of heterogeneous reactions.*

$$
\text{Rate of reaction} \propto \frac{1}{\text{Physical size}} \propto \text{Surface area}
$$

### Chemical Nature of Reactants

Chemical reactions involve breaking existing bonds in reactants and forming new bonds in products. Two key factors slow down a reaction:
- **Number of bonds to break:** If **more bonds** are to be broken in the reactants, the rate of reaction will be **slower**.
- **Bond strength:** If the **bond strength** in the reactants is **higher**, more energy is needed to break them, so the rate of reaction will be **slower**.

---

## 4. Effect of Catalyst and Inhibitor

A **catalyst** (or **positive catalyst**) is a substance that increases the rate of a reaction without itself being consumed at the end of the reaction.

![Potential energy diagram comparing uncatalyzed and catalyzed reaction pathways](assets/catalyst-activation-energy.webp)
*Figure: A positive catalyst lowers the activation energy barrier without changing the overall enthalpy change between reactants and products.*

- **How a positive catalyst works:** It drives the reaction through an alternative pathway with a **lower activation energy** ($E_a' < E_a$), which increases the rate of reaction.
- **How an inhibitor works:** An **inhibitor** (or **negative catalyst**) **increases the activation energy** and therefore **decreases the rate of reaction**.

### Quantifying the Catalytic Speed-Up

If $k$ and $k_{\text{cat}}$ are the rate constants at temperature $T$ in the absence and presence of a catalyst (with activation energies $E_a$ and $E_a'$ respectively):

$$
\frac{k_{\text{cat}}}{k} = \frac{A\,e^{-E_a' / (RT)}}{A\,e^{-E_a / (RT)}} = e^{(E_a - E_a') / (RT)}
$$

Since $E_a - E_a' > 0$, we have $k_{\text{cat}} > k$.

### Key Characteristics of a Catalyst
1. A catalyst does not normally initiate a reaction; it simply speeds it up.
2. Only a small amount of catalyst is needed to catalyze a reaction.
3. A catalyst **does not alter the position of equilibrium** (or the magnitude of the equilibrium constant $K_{\text{eq}}$); it simply **lowers the time needed to attain equilibrium**.
4. Sometimes a product of the reaction itself acts as a catalyst this is called an **autocatalyst** (for example, $\text{MnSO}_4$ formed during the permanganate titration of oxalic acid, which speeds up the reaction as it proceeds).

---

## 5. Medium, Light, Pressure, and External Fields

### Effect of pH of the Solution

The acidity or basicity of the solution can strongly control whether certain reactions proceed. For example, the oxidation/conversion:

$$
[\text{Fe(CN)}_6]^{4-} \longrightarrow [\text{Fe(CN)}_6]^{3-}
$$

takes place with an **appreciable rate in acidic medium**, but **does not take place in basic medium**.

### Dielectric Constant of the Medium

For **ionic reactions** in solution, the polarity of the solvent matters. **Higher the dielectric constant** of the medium, **greater will be the rate** of ionic reactions.

### Effect of Radiations or Light

Certain reactions require light or electromagnetic radiation to proceed; **radiations are useful for photochemical reactions**.

### Effect of Pressure

Pressure is an important factor specifically for **gaseous reactions**:
- **Solids and liquids:** The effect of pressure on the rate of reaction is **negligible** when reactants are solids or liquids (since they are nearly incompressible).
- **Gases:** When reactants are in the gaseous state, **increasing pressure increases the rate of reaction** because gas molecules are packed closer together, increasing the **number of effective collisions**. From the ideal gas law, $P = CRT$ or $C = \frac{P}{RT}$, so increasing partial pressure directly increases molar concentration at constant temperature.

### Effect of Electrical and Magnetic Fields

**Electric and magnetic fields** act as rate-determining factors when a reaction involves **polar species**.

### Summary of All Nine Factors

| Factor | Effect on Reaction Rate | Key Reason |
| :--- | :--- | :--- |
| **Concentration** | Increases with concentration (except zero order); decreases with time | More reactant molecules per unit volume lead to more collisions |
| **Temperature** | Increases for both exothermic and endothermic reactions | Higher K.E., more activated molecules, more effective collisions |
| **Physical state** | $\text{Solid} < \text{Liquid} < \text{Gas}$ | Decreasing intermolecular forces give greater freedom for collisions |
| **Particle size** | Decreases as size increases ($\text{Rate} \propto \text{Surface area}$) | Smaller particles expose more surface area in heterogeneous reactions |
| **Chemical nature** | Slower if more bonds break or bond strength is higher | Harder and slower to break more or stronger reactant bonds |
| **Catalyst / Inhibitor** | Positive catalyst increases rate; inhibitor decreases rate | Positive catalyst lowers $E_a$; inhibitor raises $E_a$ |
| **pH of solution** | Controls pH-sensitive reactions | e.g., $[\text{Fe(CN)}_6]^{4-} \to [\text{Fe(CN)}_6]^{3-}$ is appreciable in acidic, not basic medium |
| **Dielectric constant** | Higher dielectric constant increases ionic reaction rate | Greater stabilization and separation of ionic species in the medium |
| **Radiations / Light** | Enables or accelerates photochemical reactions | Radiation supplies energy for photochemical activation |
| **Pressure** | Negligible for solids/liquids; increases rate for gases | Higher gas pressure increases effective collisions |
| **Electric / Magnetic field** | Affects reactions involving polar species | Fields interact with polar reactants or transition states |

---

## Worked Examples

### Example 1: Effect of Concentration and Volume on Reaction Rate

For the gaseous reaction $\text{A}(g) + 2\text{B}(g) \rightarrow \text{C}(g)$, the experimental rate law is $r = k[\text{A}][\text{B}]^2$. Find the new rate $r'$ if:
1. The concentrations of both $\text{A}$ and $\text{B}$ are tripled.
2. The partial pressure of only $\text{B}$ is halved (at constant temperature).
3. The volume of the container is reduced to $\frac{1}{4}$ of the initial volume.

**Idea / Strategy:** Substitute the factor by which each concentration changes into the rate law $r = k[\text{A}][\text{B}]^2$. Remember that at constant temperature, $C = \frac{P}{RT} \propto P$ and $C = \frac{n}{V} \propto \frac{1}{V}$.

1. **Both $[\text{A}]$ and $[\text{B}]$ tripled:**
   New concentrations are $3[\text{A}]$ and $3[\text{B}]$.

$$
r' = k(3[\text{A}])(3[\text{B}])^2 = k(3)(9)[\text{A}][\text{B}]^2 = 27r
$$

2. **Pressure of $\text{B}$ halved:**
   Since $C = \frac{P}{RT}$ at constant $T$, halving the pressure of $\text{B}$ halves $[\text{B}]$ while $[\text{A}]$ stays unchanged.

$$
r' = k[\text{A}]\left(\frac{[\text{B}]}{2}\right)^2 = \frac{1}{4}k[\text{A}][\text{B}]^2 = \frac{r}{4}
$$

3. **Volume reduced to $\frac{1}{4}$ of initial volume:**
   Reducing the container volume to $\frac{1}{4}$ increases the concentration of **both** gaseous reactants $\text{A}$ and $\text{B}$ by a factor of $4$.

$$
r' = k(4[\text{A}])(4[\text{B}])^2 = (4)(16)k[\text{A}][\text{B}]^2 = 64r
$$

---

### Example 2: Using the Temperature Coefficient

For a certain reaction, the temperature coefficient is $\text{T.C.} = 2$. Calculate the ratio of rate constants $\frac{k_{40^\circ\text{C}}}{k_{25^\circ\text{C}}}$, assuming $\text{T.C.}$ remains constant.

**Idea / Strategy:** Use the temperature coefficient relation $\frac{k_2}{k_1} = (\text{T.C.})^{\Delta T / 10}$, where $\Delta T$ is the temperature difference in $^\circ\text{C}$ (or $\text{K}$).

1. Find $\Delta T$:

$$
\Delta T = 40^\circ\text{C} - 25^\circ\text{C} = 15^\circ\text{C}
$$

2. Substitute $\Delta T = 15$ and $\text{T.C.} = 2$ into the formula:

$$
\frac{k_{40^\circ\text{C}}}{k_{25^\circ\text{C}}} = (2)^{15 / 10} = 2^{3/2} = 2\sqrt{2} \approx 2.83
$$

Wait note that in some quick approximations $2^{3/2}$ is written as $\sqrt{8}$, which is approximately $2.83$.

---

### Example 3: Comparing a Catalyst with a Temperature Increase

A reaction has activation energy $E_a$ in the absence of a catalyst and $E_a'$ in the presence of a catalyst at temperature $T_1$. If we want the uncatalyzed reaction to reach the same rate as the catalyzed reaction at $T_1$ by raising the temperature to $T_2$, what is the relationship between $E_a, E_a', T_1,$ and $T_2$?

**Idea / Strategy:** Set the Arrhenius exponential factors $e^{-E_a' / (RT_1)}$ (catalyzed at $T_1$) and $e^{-E_a / (RT_2)}$ (uncatalyzed at $T_2$) equal to each other, assuming $A$ is unchanged.

1. Equate the rate constants:

$$
A\,e^{-E_a' / (RT_1)} = A\,e^{-E_a / (RT_2)}
$$

2. Cancel $A$ and equate the exponents:

$$
-\frac{E_a'}{RT_1} = -\frac{E_a}{RT_2}
$$

3. Cancel $-R$ from both sides:

$$
\frac{E_a'}{T_1} = \frac{E_a}{T_2}
$$

Because $E_a' < E_a$, we must have $T_2 > T_1$: without a catalyst, a higher temperature is required to achieve the same fraction of activated molecules.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **General Rate Law** | $\text{Rate} = k\,(\text{conc})^n$ | $n$ = order of reaction; units of $k$ = $(\text{conc})^{1-n}\text{ time}^{-1}$ |
| **Gas Concentration–Pressure** | $C = \frac{P}{RT}$ | Connects partial pressure $P$ to molar concentration $C$ at constant $T$ |
| **Temperature Coefficient** | $\frac{k_2}{k_1} = (\text{T.C.})^{(T_2 - T_1)/10}$ | $\text{T.C.} \approx 2\text{ to }3$ per $10^\circ\text{C}$ rise (dimensionless ratio) |
| **Arrhenius Equation** | $k = A\,e^{-E_a / (RT)}$ | $A$ = frequency factor; $E_a$ = activation energy ($\text{J mol}^{-1}$ or $\text{cal mol}^{-1}$) |
| **Catalyzed vs. Uncatalyzed** | $\frac{k_{\text{cat}}}{k} = e^{(E_a - E_a') / (RT)}$ | Ratio of catalyzed to uncatalyzed rate constant at temperature $T$ |
| **Equal-Rate Temperature** | $\frac{E_a'}{T_1} = \frac{E_a}{T_2}$ | Temperature $T_2$ needed for uncatalyzed rate to match catalyzed rate at $T_1$ |

---

## Common Mistakes and JEE Traps

1. **Trap: Thinking temperature only speeds up endothermic reactions.**
   - **Wrong:** "Increasing temperature increases the rate of endothermic reactions but decreases the rate of exothermic reactions."
   - **Right:** Increasing temperature increases the rate of **both** exothermic and endothermic reactions because kinetic energy, the number of activated molecules, and effective collisions all increase. (Do not confuse *rate* with *equilibrium shift*!)

2. **Trap: Thinking a catalyst changes the equilibrium position or yield.**
   - **Wrong:** "Adding a positive catalyst increases the final percentage of products at equilibrium."
   - **Right:** A catalyst **does not alter the position of equilibrium** or the equilibrium constant; it only **reduces the time needed to reach equilibrium** by lowering $E_a$ for both forward and backward pathways.

3. **Trap: Assuming pressure affects all reactions equally.**
   - **Wrong:** "Increasing pressure always increases the rate of reaction."
   - **Right:** The effect of pressure on reaction rate is **negligible for solids and liquids**; it significantly increases the rate only for **gaseous reactions**.

4. **Trap: Assuming concentration always increases the rate.**
   - **Wrong:** "Doubling reactant concentration always doubles or increases the rate."
   - **Right:** For a **zero-order reaction**, the rate is independent of reactant concentration ($\text{Rate} = k$).

---

## Quick Check (Try It Yourself)

**Question 1:** For a gaseous reaction $2\text{X}(g) + \text{Y}(g) \rightarrow \text{Products}$ with rate law $r = k[\text{X}]^2[\text{Y}]$, what happens to the rate if the volume of the reaction vessel is doubled at constant temperature?

<details>
<summary>Show Answer & Explanation</summary>

Doubling the volume halves the concentration of both $\text{X}$ and $\text{Y}$:

$$
r' = k\left(\frac{[\text{X}]}{2}\right)^2\left(\frac{[\text{Y}]}{2}\right) = \frac{1}{8}k[\text{X}]^2[\text{Y}] = \frac{r}{8}
$$

The rate decreases to $\frac{1}{8}$ of its original value.

</details>

**Question 2:** Why does powdered zinc react much faster with dilute $\text{HCl}$ than a single large lump of zinc of the same mass?

<details>
<summary>Show Answer & Explanation</summary>

This is a heterogeneous reaction. Decreasing the particle size increases the **surface area** of the solid reactant, and since $\text{Rate} \propto \text{Surface area} \propto \frac{1}{\text{Physical size}}$, the reaction proceeds much faster.

</details>

**Question 3:** A reversible reaction reaches $75\%$ completion at equilibrium in $20\text{ minutes}$ without a catalyst. If a suitable positive catalyst is added at the same temperature, how do the equilibrium percentage completion and the time to reach equilibrium change?

<details>
<summary>Show Answer & Explanation</summary>

The equilibrium percentage completion remains **$75\%$** (a catalyst does not alter the position of equilibrium), while the time required to reach equilibrium becomes **less than $20\text{ minutes}$**.

</details>

