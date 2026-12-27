## Introduction

Have you ever wondered why salt is sprinkled on icy roads in winter, or why adding antifreeze keeps a car radiator from freezing on a cold morning? In both cases, dissolving a solute in water lowers the temperature at which the water freezes. Instead of turning into solid ice at $0.0\,^\circ\text{C}$, the mixture stays liquid at sub-zero temperatures.

Think of freezing as a molecular traffic jam: for a liquid to freeze, solvent molecules must slow down and lock into an orderly crystal lattice. When solute particles are mixed in, they get in the way of the solvent molecules, reducing the solvent's escaping tendency and making it harder to organize into a solid. You must cool the solution to a lower temperature before freezing can begin.

**Prerequisites:** Before starting this lesson, you should be comfortable with **molality ($m$)** (moles of solute per kilogram of solvent) and the concept of **saturated vapour pressure** of a pure liquid versus a solution containing a non-volatile solute.

---

## What Is Freezing Point and Depression in Freezing Point?

### Defining the Freezing Point

At the molecular level, freezing is a dynamic equilibrium between two phases.

The **freezing point** of a liquid is the temperature at which the liquid state and its solid state coexist in equilibrium with each other. Equivalently, it is the temperature at which the **liquid solvent** and the **solid solvent** have the **same vapour pressure**.

### Why Adding a Solute Lowers the Freezing Point

When a **non-volatile, non-electrolyte solute** is dissolved in a pure solvent, the vapour pressure of the liquid solvent decreases (as described by Raoult's law). Because the solution now has a lower vapour pressure than the pure liquid solvent at every temperature, its vapour pressure curve drops below that of the pure solvent. Consequently, the solution's vapour pressure matches the vapour pressure of the **solid solvent** at a **lower temperature**.

Let:
- $T_f^0$ = freezing point of the pure solvent
- $T_f$ = freezing point of the solution

Because the solution freezes at a lower temperature than the pure solvent:

$$
T_f < T_f^0
$$

The difference between the freezing point of the pure solvent and that of the solution is called the **depression in freezing point ($\Delta T_f$)**:

$$
\Delta T_f = T_f^0 - T_f
$$

---

## Vapour Pressure vs. Temperature Phase Diagram

To visualize why $T_f$ is lower than $T_f^0$, we plot **vapour pressure** on the vertical axis against **temperature (in K)** on the horizontal axis for three states:

![Diagram showing how lowering the chemical potential or vapour pressure of a solution shifts its intersection with the solid phase to a lower freezing temperature](assets/boiling-point-elevation.webp)
*Figure: Thermodynamic phase diagram illustrating how adding a solute lowers the liquid curve relative to the pure solvent, shifting the solid-liquid intersection to a lower freezing temperature.*

1. **Frozen solvent (solid curve):** A steeper curve at lower temperatures representing the vapour pressure of the pure solid solvent.
2. **Liquid solvent curve:** A gentler curve at higher temperatures representing the vapour pressure of the pure liquid solvent. It meets the frozen solvent curve at $T_f^0$.
3. **Solution curve:** Lies **below** the pure liquid solvent curve at all temperatures because the non-volatile solute lowers the vapour pressure.

Reading the intersections on this phase diagram gives the freezing points directly:
- The **pure liquid solvent** curve intersects the **frozen solvent** curve at $T_f^0$.
- The **solution** curve intersects the **frozen solvent** curve at a lower temperature, $T_f$.
- The horizontal distance between these two intersection temperatures is $\Delta T_f = T_f^0 - T_f$.

---

## Proportionality to Molality and the Cryoscopic Constant ($K_f$)

Experimentally, for dilute solutions, the depression in freezing point depends on the concentration of solute particles specifically, it is directly proportional to the **molality ($m$)** of the solution:

$$
\Delta T_f \propto m
$$

Introducing a proportionality constant gives the working equation of **cryoscopy** (freezing point depression):

$$
\Delta T_f = K_f \times m
$$

Here, $K_f$ is called the **molal depression constant**, **freezing point depression constant**, or **cryoscopic constant**.

If $m = 1\text{ mol kg}^{-1}$ (a $1\text{ molal}$ solution), then $\Delta T_f = K_f$. Thus, $K_f$ is defined as the depression in freezing point produced when $1\text{ mole}$ of a non-volatile solute is dissolved in $1\text{ kg}$ ($1000\text{ g}$) of a pure solvent. Its units are $\text{K kg mol}^{-1}$ (or $^\circ\text{C kg mol}^{-1}$, since a temperature difference of $1\text{ K}$ equals a difference of $1\,^\circ\text{C}$).

Expanding molality in terms of mass:

$$
m = \frac{w_{\text{solute}}}{M_{\text{solute}} \times W_{\text{solvent (kg)}}} = \frac{w_{\text{solute}} \times 1000}{M_{\text{solute}} \times W_{\text{solvent (g)}}}
$$

Substituting this into $\Delta T_f = K_f \times m$ gives a direct formula for finding the molar mass of an unknown solute:

$$
\Delta T_f = K_f \times \frac{w_{\text{solute}} \times 1000}{M_{\text{solute}} \times W_{\text{solvent (g)}}}
$$

$$
M_{\text{solute}} = \frac{K_f \times w_{\text{solute}} \times 1000}{\Delta T_f \times W_{\text{solvent (g)}}}
$$

---

## Thermodynamic Formula for $K_f$

Notice that $K_f$ does **not** depend on the nature of the solute it is a characteristic property of the **solvent** alone. From thermodynamics, $K_f$ can be calculated from the solvent's pure freezing point and its enthalpy of fusion:

$$
K_f = \frac{R \times (T_f^0)^2 \times M_{\text{solvent}}}{1000 \times \Delta H_{\text{fus}}} = \frac{R \times (T_f^0)^2}{1000 \times L_{\text{fus}}}
$$

Where:
- $R$ = universal gas constant ($2\text{ cal mol}^{-1}\text{ K}^{-1}$ or $8.314\text{ J mol}^{-1}\text{ K}^{-1}$)
- $T_f^0$ = freezing point of the pure solvent in **Kelvin** ($\text{K}$)
- $M_{\text{solvent}}$ = molar mass of the solvent ($\text{g mol}^{-1}$)
- $\Delta H_{\text{fus}}$ = molar enthalpy of fusion of the pure solvent ($\text{cal mol}^{-1}$ or $\text{J mol}^{-1}$)
- $L_{\text{fus}} = \frac{\Delta H_{\text{fus}}}{M_{\text{solvent}}}$ = latent heat of fusion of the pure solvent ($\text{cal g}^{-1}$ or $\text{J g}^{-1}$)

### Calculating $K_f$ for Water

For pure water:
- $T_f^0 = 273\text{ K}$
- $R \approx 2\text{ cal mol}^{-1}\text{ K}^{-1}$, so $\frac{R}{1000} = 0.002\text{ kcal mol}^{-1}\text{ K}^{-1}$
- $L_{\text{fus}} = 80\text{ cal g}^{-1}$

Substituting these values into the thermodynamic equation:

$$
K_f = \frac{0.002 \times (273)^2}{80} = 1.86\text{ K kg mol}^{-1}
$$

---

## Reference Table: Freezing Points and $K_f$ Values of Common Solvents

Different solvents have very different $K_f$ values depending on their freezing points and enthalpies of fusion. Notice how camphor has an unusually large $K_f$, making it very sensitive to small amounts of dissolved solute.

| Solvent | Freezing Point ($^\circ\text{C}$) | Molal Depression Constant, $K_f$ ($\text{K kg mol}^{-1}$) |
| :--- | :---: | :---: |
| Water | $0.0$ | $1.86$ |
| Ethyl alcohol | $-114.6$ | $1.99$ |
| Chloroform | $-63.5$ | $4.79$ |
| Carbon tetrachloride | $-22.8$ | $31.8$ |
| Benzene | $5.5$ | $5.12$ |
| Camphor | $179.0$ | $39.70$ |

---

## Worked Examples

### Example 1: Molar Mass Determination from Freezing Point

**Problem:** If the freezing point of a solution prepared from $1.25\text{ g}$ of a non-electrolyte and $20\text{ g}$ of water is $271.9\text{ K}$, calculate the molar mass of the solute. ($K_f$ of water $= 1.86\text{ K kg mol}^{-1}$)

**Idea / Strategy:** First find the freezing point depression $\Delta T_f$ using $T_f^0 = 273\text{ K}$ for pure water, then substitute all known masses into the cryoscopic molar mass formula.

**Step 1: Calculate $\Delta T_f$.**

$$
\Delta T_f = T_f^0 - T_f = 273\text{ K} - 271.9\text{ K} = 1.1\text{ K}
$$

**Step 2: Apply the freezing point depression equation.**

$$
\Delta T_f = \frac{w_{\text{solute}} \times 1000 \times K_f}{M_{\text{solute}} \times W_{\text{solvent}}}
$$

Rearranging for $M_{\text{solute}}$:

$$
M_{\text{solute}} = \frac{w_{\text{solute}} \times 1000 \times K_f}{\Delta T_f \times W_{\text{solvent}}}
$$

**Step 3: Substitute the given values.**
- $w_{\text{solute}} = 1.25\text{ g}$
- $W_{\text{solvent}} = 20\text{ g}$
- $K_f = 1.86\text{ K kg mol}^{-1}$
- $\Delta T_f = 1.1\text{ K}$

$$
M_{\text{solute}} = \frac{1.25 \times 1000 \times 1.86}{1.1 \times 20} = 105.68\text{ g mol}^{-1}
$$

**Answer:** The molar mass of the solute is **$105.68\text{ g mol}^{-1}$**.

---

### Example 2: Freezing Point of a Dilute Non-Electrolyte Solution

**Problem:** The molal depression constant for water is $1.86\text{ K kg mol}^{-1}$. What is the freezing point of a $0.05\text{ m}$ solution of a non-electrolyte in water?

**Idea / Strategy:** Compute $\Delta T_f$ directly from $\Delta T_f = K_f \times m$, then subtract it from the normal freezing point of water ($0\,^\circ\text{C}$).

**Step 1: Calculate $\Delta T_f$.**

$$
\Delta T_f = K_f \times m = 1.86 \times 0.05 = 0.093\,^\circ\text{C}
$$

**Step 2: Find the freezing point of the solution ($T_f$).**

$$
T_f = T_f^0 - \Delta T_f = 0\,^\circ\text{C} - 0.093\,^\circ\text{C} = -0.093\,^\circ\text{C}
$$

**Answer:** The freezing point of the $0.05\text{ m}$ solution is **$-0.093\,^\circ\text{C}$**.

---

### Example 3: Mass Percent of Water Separated as Ice on Cooling

**Problem:** A $2\text{ m}$ aqueous urea solution is cooled to $-7.44\,^\circ\text{C}$. Calculate the mass percent of water initially present in the solution that will separate as ice. ($K_f$ of water $= 1.86\text{ K kg mol}^{-1}$)

**Idea / Strategy:** When an aqueous solution is cooled below its freezing point, pure ice separates out while all the urea stays dissolved in the remaining liquid water. Use the target temperature $-7.44\,^\circ\text{C}$ to find the mass of liquid water remaining at equilibrium, then subtract from the initial mass of water to find how much froze.

**Step 1: Choose a convenient basis.**
Let the initial mass of water in the solution be $1\text{ kg}$.
Since the initial molality is $2\text{ m}$, the moles of urea present are:

$$
n_{\text{urea}} = 2\text{ mol}
$$

**Step 2: Find $\Delta T_f$ at $-7.44\,^\circ\text{C}$.**

$$
\Delta T_f = 0\,^\circ\text{C} - (-7.44\,^\circ\text{C}) = 7.44\text{ K}
$$

**Step 3: Calculate the mass of liquid water left in the solution.**
At $-7.44\,^\circ\text{C}$, the remaining liquid solution has a freezing point of $-7.44\,^\circ\text{C}$:

$$
\Delta T_f = K_f \times \frac{n_{\text{urea}}}{W_{\text{liquid water (kg)}}}
$$

$$
7.44 = 1.86 \times \frac{2}{W_{\text{liquid water (kg)}}}
$$

$$
W_{\text{liquid water (kg)}} = \frac{1.86 \times 2}{7.44} = 0.5\text{ kg}
$$

**Step 4: Find the mass percent of water separated as ice.**
Mass of water separated as ice $= 1\text{ kg} - 0.5\text{ kg} = 0.5\text{ kg}$.

$$
\text{Mass percent of water separated as ice} = \frac{0.5\text{ kg}}{1\text{ kg}} \times 100 = 50\%
$$

**Answer:** **$50\%$** of the water separates as ice.

---

### Example 4: Phase Equilibrium During Freezing Point Depression (JEE 2003)

**Problem:** During depression of freezing point in a solution, which of the following are in equilibrium?
(A) liquid solvent–solid solvent
(B) liquid solvent–solid solute
(C) liquid solute–solid solute
(D) liquid solute–solid solvent

**Idea / Strategy:** Recall the definition of the freezing point of a solution: only the solvent freezes out as a pure solid crystal lattice, while the solute remains dissolved in the liquid phase.

**Step 1: Identify the phases present at the freezing point.**
At the freezing point of a dilute solution, pure solid solvent begins to crystallize out of the liquid solution. The solute does not freeze with the solvent.

**Step 2: Identify the equilibrium.**
Dynamic equilibrium is established between the **liquid solvent** (in the solution) and the **solid solvent** (pure frozen crystals), where both have equal vapour pressure.

**Answer:** **(A) liquid solvent–solid solvent**

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Depression in freezing point | $\Delta T_f = T_f^0 - T_f$ | Freezing point difference ($\text{K}$ or $^\circ\text{C}$) |
| Cryoscopic relation | $\Delta T_f = K_f \times m$ | $K_f$ in $\text{K kg mol}^{-1}$; $m$ in $\text{mol kg}^{-1}$ |
| Molar mass of solute | $M_{\text{solute}} = \frac{K_f \times w_{\text{solute}} \times 1000}{\Delta T_f \times W_{\text{solvent (g)}}}$ | $w, W$ in $\text{g}$; $M_{\text{solute}}$ in $\text{g mol}^{-1}$ |
| Thermodynamic $K_f$ | $K_f = \frac{R (T_f^0)^2 M_{\text{solvent}}}{1000 \Delta H_{\text{fus}}} = \frac{R (T_f^0)^2}{1000 L_{\text{fus}}}$ | $T_f^0$ in $\text{K}$; $R$ & $\Delta H_{\text{fus}}$ in matching energy units |

---

## Common Mistakes and JEE Traps

- **Wrong:** Thinking $\Delta T_f$ is the freezing point of the solution itself (e.g., writing $T_f = +0.093\,^\circ\text{C}$ for water). **Right:** $\Delta T_f$ is the *drop* in freezing point. Always subtract it from the pure solvent's freezing point: $T_f = T_f^0 - \Delta T_f$.
- **Wrong:** Plugging $T_f^0$ in $^\circ\text{C}$ into the thermodynamic formula $K_f = \frac{R (T_f^0)^2}{1000 L_{\text{fus}}}$ (which gives $0$ for water!). **Right:** Because $(T_f^0)^2$ is an absolute temperature squared, $T_f^0$ **must** be in Kelvin (e.g., $273\text{ K}$ for water).
- **Wrong:** Assuming the solute freezes along with the solvent when a dilute solution is cooled below its freezing point. **Right:** Only the **pure solid solvent** separates out; the solute remains in the liquid phase, making the remaining liquid more concentrated.
- **Wrong:** Mixing up units of $R$ and $L_{\text{fus}}$ (e.g., using $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ with $L_{\text{fus}} = 80\text{ cal g}^{-1}$). **Right:** Ensure $R$ and $\Delta H_{\text{fus}}$ (or $L_{\text{fus}}$) use the same energy unit either both in calories ($R \approx 2\text{ cal mol}^{-1}\text{ K}^{-1}$) or both in Joules ($R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$).

---

## Quick Check (Try It Yourself)

**Question 1:** Calculate the freezing point of a $0.2\text{ m}$ aqueous solution of glucose (a non-electrolyte). ($K_f$ of water $= 1.86\text{ K kg mol}^{-1}$)

<details>
<summary>Show Answer & Explanation</summary>

First calculate the depression in freezing point:

$$
\Delta T_f = K_f \times m = 1.86 \times 0.2 = 0.372\,^\circ\text{C}
$$

Subtract from the freezing point of pure water ($0\,^\circ\text{C}$):

$$
T_f = 0\,^\circ\text{C} - 0.372\,^\circ\text{C} = -0.372\,^\circ\text{C}
$$

</details>

**Question 2:** Using the thermodynamic expression for $K_f$, explain why camphor ($K_f = 39.70\text{ K kg mol}^{-1}$) has a much larger cryoscopic constant than water ($K_f = 1.86\text{ K kg mol}^{-1}$).

<details>
<summary>Show Answer & Explanation</summary>

From the thermodynamic relation:

$$
K_f = \frac{R (T_f^0)^2 M_{\text{solvent}}}{1000 \Delta H_{\text{fus}}}
$$

Camphor has a much higher normal freezing point ($T_f^0 = 179.0\,^\circ\text{C} = 452\text{ K}$ compared to $273\text{ K}$ for water), a larger molar mass, and a relatively low molar enthalpy of fusion. Because $K_f$ scales with $(T_f^0)^2 M_{\text{solvent}}$, camphor's $K_f$ is over $20$ times larger than water's.

</details>

**Question 3:** A $1\text{ m}$ aqueous solution of a non-electrolyte is cooled to $-3.72\,^\circ\text{C}$. What mass percent of the water initially present separates out as ice? ($K_f$ of water $= 1.86\text{ K kg mol}^{-1}$)

<details>
<summary>Show Answer & Explanation</summary>

Take $1\text{ kg}$ of initial water, which contains $1\text{ mol}$ of solute. At $-3.72\,^\circ\text{C}$, $\Delta T_f = 3.72\text{ K}$:

$$
3.72 = 1.86 \times \frac{1}{W_{\text{liquid water (kg)}}}
$$

$$
W_{\text{liquid water (kg)}} = \frac{1.86}{3.72} = 0.5\text{ kg}
$$

Mass of water separated as ice $= 1\text{ kg} - 0.5\text{ kg} = 0.5\text{ kg}$, which is:

$$
\frac{0.5}{1} \times 100 = 50\%
$$

</details>

