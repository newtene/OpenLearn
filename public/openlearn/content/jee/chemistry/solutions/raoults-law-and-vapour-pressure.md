## Introduction

Have you ever noticed how quickly a drop of nail polish remover (acetone) or perfume evaporates compared to a drop of water, or how adding salt to water changes how readily it boils? Whenever a liquid sits in a closed container like a capped water bottle or a sealed fuel tank molecules constantly escape from the liquid surface into the gas phase (**evaporation**) while gas molecules bounce back and get trapped in the liquid (**condensation**). At constant temperature, the rate of evaporation remains constant while the rate of condensation increases until both rates become equal. At this dynamic equilibrium, the pressure exerted by the vapour is called the **vapour pressure** of the liquid.

Why do different liquids have different vapour pressures? It comes down to intermolecular attraction forces (I.M.A.F.). Stronger attractions hold molecules tightly in the liquid, making it harder to escape:

$$
\text{Vapour Pressure} \propto \frac{1}{\text{Intermolecular Attraction Force}}
$$

Understanding how mixing two liquids or dissolving a solid in a liquid changes this escaping tendency is the foundation of distillation, petroleum refining, and solution thermodynamics.

**Prerequisites:** Before diving in, make sure you are comfortable with **mole fraction** ($\chi_A = \frac{n_A}{n_A + n_B}$, $\chi_B = \frac{n_B}{n_A + n_B}$, with $\chi_A + \chi_B = 1$) and **Dalton's law of partial pressures** ($P_{\text{total}} = P_A + P_B$, where $P_A = Y_A P_{\text{total}}$).

---

## Raoult's Law for Liquid–Liquid Solutions

When two volatile, miscible liquids $A$ and $B$ are mixed to form an ideal solution, molecules of both $A$ and $B$ occupy the surface. Because $A$ molecules now cover only a fraction of the surface (proportional to their mole fraction $\chi_A$), their escaping rate drops proportionally.

**Raoult's Law Statement:** At a constant temperature, the partial vapour pressure of any volatile constituent of a solution at equilibrium is equal to the vapour pressure of the pure constituent multiplied by its mole fraction in the solution.

### Partial and Total Vapour Pressure Equations

Let $P^0_A$ and $P^0_B$ be the vapour pressures of pure liquids $A$ and $B$, respectively, and let $\chi_A$ and $\chi_B$ be their mole fractions in the liquid solution ($\chi_A = \frac{n_A}{n_A + n_B}$ and $\chi_B = \frac{n_B}{n_A + n_B}$).

By Raoult's law, the partial pressures $P_A$ and $P_B$ are:

$$
P_A = \chi_A P^0_A = \left(\frac{n_A}{n_A + n_B}\right) P^0_A
$$

$$
P_B = \chi_B P^0_B = \left(\frac{n_B}{n_A + n_B}\right) P^0_B
$$

The total vapour pressure of the solution, $P_S$, is the sum of the partial pressures:

$$
P_S = P_A + P_B = \chi_A P^0_A + \chi_B P^0_B
$$

Since $\chi_A + \chi_B = 1$, we can substitute $\chi_B = 1 - \chi_A$ to express $P_S$ in terms of a single variable $\chi_A$:

$$
P_S = \chi_A P^0_A + (1 - \chi_A) P^0_B = \chi_A (P^0_A - P^0_B) + P^0_B
$$

Alternatively, substituting $\chi_A = 1 - \chi_B$ gives:

$$
P_S = P^0_A + \chi_B (P^0_B - P^0_A)
$$

Notice that $P_S$ is a linear function of the liquid-phase mole fraction and always lies between $P^0_A$ and $P^0_B$.

---

## Combining Dalton's Law and Raoult's Law: Vapour Phase Composition

Knowing the composition of the liquid does not automatically mean the vapour above it has the same composition. The more volatile liquid escapes more easily, so the vapour has its own mole fractions, $Y_A$ and $Y_B$ (with $Y_A + Y_B = 1$). We can relate $Y_A$ and $Y_B$ to the liquid composition by combining Dalton's law of partial pressures with Raoult's law.

### Deriving Total Pressure in Terms of Vapour Composition

From Dalton's law and Raoult's law at equilibrium:

$$
P_A = Y_A P_S = \chi_A P^0_A
$$

$$
P_B = Y_B P_S = \chi_B P^0_B
$$

Rearranging these to isolate the liquid mole fractions $\chi_A$ and $\chi_B$:

$$
\chi_A = \frac{Y_A P_S}{P^0_A}, \qquad \chi_B = \frac{Y_B P_S}{P^0_B}
$$

Since $\chi_A + \chi_B = 1$, adding the two expressions gives:

$$
\frac{Y_A P_S}{P^0_A} + \frac{Y_B P_S}{P^0_B} = 1
$$

Dividing both sides by $P_S$ yields the key relationship for total vapour pressure from **vapour composition**:

$$
\frac{1}{P_S} = \frac{Y_A}{P^0_A} + \frac{Y_B}{P^0_B}
$$

Thus, at equilibrium, you have two complementary ways to find $P_S$:
- From **liquid composition**: $P_S = \chi_A P^0_A + \chi_B P^0_B$
- From **vapour composition**: $\frac{1}{P_S} = \frac{Y_A}{P^0_A} + \frac{Y_B}{P^0_B}$

---

## Comparing Liquid and Vapour Compositions

How does the vapour composition compare to the liquid composition? Taking the ratio of $Y_A$ to $Y_B$:

$$
\frac{Y_A}{Y_B} = \frac{P_A / P_S}{P_B / P_S} = \frac{P_A}{P_B} = \frac{\chi_A P^0_A}{\chi_B P^0_B}
$$

Suppose component $A$ is more volatile than component $B$, meaning $P^0_A > P^0_B$. Then $\frac{P^0_A}{P^0_B} > 1$, which immediately implies:

$$
\frac{Y_A}{Y_B} > \frac{\chi_A}{\chi_B}
$$

This is a fundamental rule of distillation: **in any ideal solution, the vapour phase is always richer in the more volatile component relative to the liquid phase.**

---

## Raoult's Law as a Special Case of Henry's Law

When a gas dissolves in a liquid, **Henry's law** states that the partial pressure of the gas above the solution is proportional to its mole fraction in the solution:

$$
P = K_H \chi
$$

where $K_H$ is Henry's constant. Compare this with Raoult's law for a volatile liquid component:

$$
P = P^0 \chi
$$

In both laws, the partial pressure of the volatile component is directly proportional to its mole fraction in the solution only the proportionality constant differs ($K_H$ versus $P^0$). Therefore, **Raoult's law becomes a special case of Henry's law when $K_H = P^0$.**

---

## Vapour Pressure of Solutions of Non-Volatile Solids in Liquids

What happens if we dissolve a non-volatile solid solute $A$ (such as sugar or urea) into a volatile liquid solvent $B$ (such as water or benzene)? Because the solid particles do not evaporate, $P^0_A = 0$. Furthermore, solid particles occupy part of the liquid surface, blocking solvent molecules and reducing their escaping tendency.

### Deriving Relative Lowering of Vapour Pressure

Applying Raoult's law with $P^0_A = 0$ and setting $P^0_B = P^0$ (the vapour pressure of the pure solvent):

$$
P_S = \chi_A (0) + \chi_B P^0 = \chi_B P^0 = \left(\frac{n_B}{n_A + n_B}\right) P^0
$$

This shows that $P_S \propto \chi_B$ (the vapour pressure of the solution is directly proportional to the mole fraction of the solvent) and is always lower than $P^0$.

Using $\chi_B = 1 - \chi_A$:

$$
P_S = (1 - \chi_A) P^0 = P^0 - \chi_A P^0
$$

Rearranging gives the **lowering of vapour pressure** ($\Delta P = P^0 - P_S$) and the **relative lowering of vapour pressure (RLVP)**:

$$
\frac{P^0 - P_S}{P^0} = \chi_A = \frac{n_A}{n_A + n_B}
$$

Notice that $n_A$ appears in both the numerator and denominator, which can be awkward when solving for the solute's molar mass. We can eliminate $n_A$ from the denominator by taking the reciprocal:

$$
\frac{P^0}{P^0 - P_S} = \frac{n_A + n_B}{n_A} = 1 + \frac{n_B}{n_A}
$$

Subtracting $1$ from both sides:

$$
\frac{P^0}{P^0 - P_S} - 1 = \frac{n_B}{n_A} \implies \frac{P_S}{P^0 - P_S} = \frac{n_B}{n_A}
$$

Inverting both sides gives the **exact** relation valid at all concentrations:

$$
\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B} = \frac{w_A m_B}{m_A w_B}
$$

where $w_A, m_A$ are the mass and molar mass of the solute, and $w_B, m_B$ are the mass and molar mass of the solvent.

For **very dilute solutions** ($n_A \ll n_B$), $P_S \approx P^0$ and $n_A + n_B \approx n_B$, so the formula simplifies to:

$$
\frac{P^0 - P_S}{P^0} \approx \frac{n_A}{n_B} = \frac{w_A m_B}{m_A w_B}
$$

---

## Graphs for Ideal Binary Solutions

Assume $A$ and $B$ form an ideal binary solution with $P^0_A < P^0_B$ (so $B$ is the more volatile component).

### Vapour Pressure vs. Liquid Composition

From $P_A = \chi_A P^0_A = (1 - \chi_B) P^0_A = P^0_A - \chi_B P^0_A$ and $P_B = \chi_B P^0_B$:
- $P_A$ is a straight line starting at $P^0_A$ (when $\chi_B = 0$) and dropping to $0$ (when $\chi_B = 1$), with slope $-P^0_A$.
- $P_B$ is a straight line starting at $0$ (when $\chi_B = 0$) and rising to $P^0_B$ (when $\chi_B = 1$), with slope $+P^0_B$.
- $P_T = P_A + P_B = P^0_A + \chi_B (P^0_B - P^0_A)$ is a straight line connecting $P^0_A$ and $P^0_B$, with slope $(P^0_B - P^0_A)$.

![Linear Raoult's law plot showing partial vapour pressures of components A and B and total vapour pressure versus liquid mole fraction.](assets/raoults-law-ideal.webp)
*Figure: Partial vapour pressures and total vapour pressure of an ideal binary mixture following Raoult's law across the full composition range.*

### Vapour Pressure vs. Vapour Composition

From $\frac{1}{P_T} = \frac{Y_A}{P^0_A} + \frac{Y_B}{P^0_B}$:

$$
\frac{1}{P_T} = \frac{1}{P^0_A} + Y_B \left(\frac{1}{P^0_B} - \frac{1}{P^0_A}\right)
$$

Because $\frac{1}{P_T}$ (not $P_T$ itself) is linear in $Y_B$, plotting $P_T$ against $Y_B$ produces a **downward-bowing curve**, not a straight line.

### Combined Vapour Pressure vs. Composition (Liquidus & Vaporous Curves)

When both $P_T$ vs. $\chi_B$ (the straight **liquidus curve**) and $P_T$ vs. $Y_B$ (the curved **vaporous curve**) are plotted on the same axes:
1. The vapour pressure of an ideal solution always lies between $P^0_A$ and $P^0_B$.
2. **Above the liquidus curve**, the system is $100\%$ liquid. **Below the vaporous curve**, the system is $100\%$ vapour. **Between the two curves**, both liquid and vapour coexist in equilibrium (the two-phase region).
3. At any fixed composition, the physical state of the system can be changed by changing the pressure.
4. At any fixed pressure between $P^0_A$ and $P^0_B$, the physical state can be changed by changing the composition.

### Boiling Point vs. Composition

The **boiling point** of a liquid is the temperature at which its vapour pressure equals atmospheric pressure. Since $P^0_A < P^0_B$ ($B$ is more volatile), pure $B$ boils at a lower temperature than pure $A$ ($T^0_B < T^0_A$).

![Binary boiling point versus composition diagram showing liquidus and vaporous curves with a tie-line connecting equilibrium liquid and vapour compositions.](assets/binary-boiling-point.webp)
*Figure: Boiling point versus composition diagram for an ideal binary mixture, illustrating the liquidus curve, vaporous curve, and two-phase region.*

In a Temperature vs. Composition ($T$ vs. mole fraction) diagram at constant pressure:
- The **lower curve** is the **liquidus curve** (boiling point vs. liquid composition $\chi_B$); **below** this curve, the system is $100\%$ liquid.
- The **upper curve** is the **vaporous curve** (condensation temperature vs. vapour composition $Y_B$); **above** this curve, the system is $100\%$ vapour.
- **Between the two curves** lies the two-phase region where liquid and vapour coexist.

---

## Multi-Step Condensation

Suppose we start with an ideal solution of $A$ and $B$ containing initial moles $n_{iA}$ and $n_{iB}$ at constant temperature. If we collect all the equilibrium vapour and condense it into a separate empty vessel (Step 1), the mole ratio in this first condensate equals the vapour mole ratio:

$$
\frac{n'_B}{n'_A} = \frac{Y_B}{Y_A} = \left(\frac{n_{iB}}{n_{iA}}\right) \left(\frac{P^0_B}{P^0_A}\right)
$$

If we reheat this condensate to the same temperature, collect all its equilibrium vapour, and condense it again (Step 2), the mole ratio multiplies by $\frac{P^0_B}{P^0_A}$ once more. Repeating this process for $n$ steps at constant temperature gives the **multi-step condensation formula**:

$$
\frac{n_{fB}}{n_{fA}} = \left(\frac{n_{iB}}{n_{iA}}\right) \left(\frac{P^0_B}{P^0_A}\right)^n
$$

where $n$ is the number of condensation steps.

---

## Progressive Worked Examples

### Example 1: Heptane–Octane Ideal Solution

**Problem:** $1\text{ mole}$ of heptane (vapour pressure $= 92\text{ mm Hg}$) is mixed with $4\text{ moles}$ of octane (vapour pressure $= 31\text{ mm Hg}$) to form an ideal solution. Find the vapour pressure of the solution.

**Idea / Strategy:** Calculate the liquid-phase mole fractions of heptane and octane, then apply Raoult's law directly to find $P_S$.

**Step 1:** Find the total moles and mole fractions.

$$
n_{\text{total}} = 1 + 4 = 5\text{ mol}
$$

$$
\chi_A \text{ (heptane)} = \frac{1}{5}, \qquad \chi_B \text{ (octane)} = \frac{4}{5}
$$

**Step 2:** Apply Raoult's law for total vapour pressure.

$$
P_S = \chi_A P^0_A + \chi_B P^0_B = \left(\frac{1}{5} \times 92\right) + \left(\frac{4}{5} \times 31\right) = 18.4 + 24.8 = 43.2\text{ mm Hg}
$$

---

### Example 2: Benzene–Toluene Mixture Boiling at $88^\circ\text{C}$

**Problem:** At $88^\circ\text{C}$, benzene has a vapour pressure of $900\text{ torr}$ and toluene has a vapour pressure of $360\text{ torr}$. What is the mole fraction of benzene in a mixture with toluene that will boil at $88^\circ\text{C}$ at $1\text{ atm}$ pressure, assuming ideal behaviour?

**Idea / Strategy:** A liquid boils when its total vapour pressure equals atmospheric pressure ($1\text{ atm} = 760\text{ torr}$). Set $P_S = 760\text{ torr}$ in Raoult's law and solve for $\chi_{\text{benzene}}$.

**Step 1:** Let $\chi$ be the mole fraction of benzene ($\text{C}_6\text{H}_6$), so the mole fraction of toluene is $(1 - \chi)$.

**Step 2:** Equate total vapour pressure to $760\text{ torr}$:

$$
760 = 900 \chi + 360 (1 - \chi)
$$

$$
760 = 360 + 540 \chi \implies 540 \chi = 400
$$

$$
\chi = \frac{400}{540} \approx 0.74
$$

---

### Example 3: Pure Vapour Pressure Determination from Two-Step Mole Addition

**Problem:** Two liquids $A$ and $B$ form an ideal solution. At $300\text{ K}$, the vapour pressure of a solution containing $1\text{ mole}$ of $A$ and $3\text{ moles}$ of $B$ is $550\text{ mm Hg}$. At the same temperature, if $1\text{ more mole}$ of $B$ is added to this solution, the vapour pressure increases by $10\text{ mm Hg}$. Determine the vapour pressures of pure $A$ and pure $B$.

**Idea / Strategy:** Write Raoult's law for both compositions to form two linear equations in $P^0_A$ and $P^0_B$, then solve them simultaneously.

**Step 1:** For the initial solution ($1\text{ mol } A + 3\text{ mol } B$, total $= 4\text{ mol}$):

$$
550 = \frac{1}{4} P^0_A + \frac{3}{4} P^0_B \implies P^0_A + 3 P^0_B = 2200 \qquad \text{(Equation 1)}
$$

**Step 2:** After adding $1\text{ mol}$ of $B$ ($1\text{ mol } A + 4\text{ mol } B$, total $= 5\text{ mol}$), the new vapour pressure is $550 + 10 = 560\text{ mm Hg}$:

$$
560 = \frac{1}{5} P^0_A + \frac{4}{5} P^0_B \implies P^0_A + 4 P^0_B = 2800 \qquad \text{(Equation 2)}
$$

**Step 3:** Subtract Equation 1 from Equation 2:

$$
(P^0_A + 4 P^0_B) - (P^0_A + 3 P^0_B) = 2800 - 2200 \implies P^0_B = 600\text{ mm Hg}
$$

**Step 4:** Substitute $P^0_B = 600\text{ mm Hg}$ into Equation 1:

$$
P^0_A + 3(600) = 2200 \implies P^0_A = 400\text{ mm Hg}
$$

---

### Example 4: Molecular Weight of a Non-Volatile Solute in Benzene

**Problem:** The vapour pressure of pure benzene at $90^\circ\text{C}$ is $1020\text{ torr}$. A solution of $5\text{ g}$ of a non-volatile solute in $58.5\text{ g}$ of benzene has a vapour pressure of $990\text{ torr}$. What is the molecular weight of the solute? (Molar mass of benzene, $\text{C}_6\text{H}_6 = 78\text{ g/mol}$)

**Idea / Strategy:** Use the exact relative lowering of vapour pressure formula $\frac{P^0 - P_S}{P_S} = \frac{w_A m_B}{m_A w_B}$ so no dilute-solution approximation error is introduced.

**Step 1:** Identify the given quantities:
- $P^0 = 1020\text{ torr}$, $P_S = 990\text{ torr}$
- $w_A = 5\text{ g}$, $w_B = 58.5\text{ g}$, $m_B = 78\text{ g/mol}$

**Step 2:** Substitute into the exact RLVP formula:

$$
\frac{1020 - 990}{990} = \frac{5 \times 78}{m_A \times 58.5}
$$

$$
\frac{30}{990} = \frac{390}{58.5 m_A} \implies \frac{1}{33} = \frac{390}{58.5 m_A}
$$

$$
m_A = \frac{390 \times 33}{58.5} = 220\text{ g/mol}
$$

---

### Example 5: Vapour–Liquid Equilibrium in a Cylinder–Piston System

**Problem:** Liquids $A$ and $B$ form an ideal solution with $P^0_A = 0.4\text{ atm}$ and $P^0_B = 0.6\text{ atm}$. In a cylinder–piston arrangement, $2\text{ moles}$ of vapour $A$ and $3\text{ moles}$ of vapour $B$ are taken at $0.3\text{ atm}$ and an initial volume of $10\text{ L}$. Answer the following:
1. Predict whether the vapours will condense at $0.3\text{ atm}$.
2. If compressed slowly and isothermally, at what pressure will the first drop of liquid form?
3. At what volume will the first drop of liquid form?
4. What is the composition of the first drop of liquid formed?
5. If compressed further, at what pressure will almost complete condensation occur?
6. What is the composition of the last traces of vapour remaining?
7. What is the composition of the system at $0.58\text{ atm}$?
8. What is the composition of the system and the moles of $A$ and $B$ in each phase at $0.51\text{ atm}$?
9. At what pressure will half of the total amount of vapours condense?

**Idea / Strategy:** Find the dew-point pressure (where condensation begins) using the vapour-composition formula $\frac{1}{P_T} = \frac{Y_A}{P^0_A} + \frac{Y_B}{P^0_B}$, and the bubble-point pressure (where condensation finishes) using the liquid-composition formula $P_T = \chi_A P^0_A + \chi_B P^0_B$ with the overall mole fractions. Any pressure in between has both phases coexisting!

**Part 1 (Condensation check at $0.3\text{ atm}$):**
The initial vapour mole fractions are $Y_A = \frac{2}{5} = 0.4$ and $Y_B = \frac{3}{5} = 0.6$. The dew-point pressure $P_T$ at which condensation begins is:

$$
\frac{1}{P_T} = \frac{2/5}{0.4} + \frac{3/5}{0.6} = 1 + 1 = 2 \implies P_T = 0.5\text{ atm}
$$

Since the current pressure ($0.3\text{ atm}$) is less than $0.5\text{ atm}$, the system is $100\%$ gas and **no condensation occurs**.

**Part 2 (Pressure for first drop):**
Condensation begins at the dew-point pressure: **$P = 0.5\text{ atm}$**.

**Part 3 (Volume for first drop):**
Up to $0.5\text{ atm}$, the system behaves as an ideal gas at constant temperature ($P_i V_i = P_f V_f$):

$$
V_f = \frac{0.3 \times 10}{0.5} = 6\text{ L}
$$

**Part 4 (Composition of first drop):**
At $0.5\text{ atm}$, the first drop of liquid is in equilibrium with the vapour, so:

$$
0.5 = \chi_A (0.4) + (1 - \chi_A)(0.6) \implies 0.2 \chi_A = 0.1 \implies \chi_A = 0.5, \quad \chi_B = 0.5
$$

**Part 5 (Pressure for almost complete condensation):**
When almost all vapour has condensed, the liquid composition equals the overall composition ($\chi_A = \frac{2}{5} = 0.4$, $\chi_B = \frac{3}{5} = 0.6$):

$$
P_T = (0.4 \times 0.4) + (0.6 \times 0.6) = 0.16 + 0.36 = 0.52\text{ atm}
$$

**Part 6 (Composition of last traces of vapour):**
At $0.52\text{ atm}$, the last traces of vapour are in equilibrium with the liquid of $\chi_A = 0.4$:

$$
Y_A = \frac{\chi_A P^0_A}{P_T} = \frac{0.4 \times 0.4}{0.52} = \frac{0.16}{0.52} = \frac{4}{13}, \qquad Y_B = 1 - \frac{4}{13} = \frac{9}{13}
$$

**Part 7 (System at $0.58\text{ atm}$):**
Since $0.58\text{ atm} > 0.52\text{ atm}$, the system is **$100\%$ liquid** with $2\text{ mol}$ of $A$ and $3\text{ mol}$ of $B$.

**Part 8 (System at $0.51\text{ atm}$):**
Since $0.50\text{ atm} < 0.51\text{ atm} < 0.52\text{ atm}$, both liquid and vapour coexist.
First, find the liquid and vapour compositions:

$$
0.51 = \chi_A (0.4) + (1 - \chi_A)(0.6) \implies 0.2 \chi_A = 0.09 \implies \chi_A = 0.45 = \frac{9}{20}
$$

$$
Y_A = \frac{\chi_A P^0_A}{P_T} = \frac{0.45 \times 0.4}{0.51} = \frac{0.18}{0.51} = \frac{18}{51} \approx 0.353
$$

Now let the liquid contain $x\text{ mol}$ of $A$ and $y\text{ mol}$ of $B$, so the vapour contains $(2 - x)\text{ mol}$ of $A$ and $(3 - y)\text{ mol}$ of $B$:

$$
\frac{x}{x + y} = \frac{9}{20}, \qquad \frac{2 - x}{(2 - x) + (3 - y)} = \frac{18}{51}
$$

Solving these two linear equations simultaneously gives $x \approx 1.09\text{ mol}$ of $A$ and $y \approx 1.33\text{ mol}$ of $B$ in the liquid phase, leaving $0.91\text{ mol}$ of $A$ and $1.67\text{ mol}$ of $B$ in the vapour phase.

**Part 9 (Pressure when half of the total vapours condense):**
Half of $5\text{ moles}$ is $2.5\text{ moles}$ in the liquid and $2.5\text{ moles}$ in the vapour. Let the liquid contain $z\text{ moles}$ of $A$ and $(2.5 - z)\text{ moles}$ of $B$, so the vapour contains $(2 - z)\text{ moles}$ of $A$.
The total pressure is:

$$
P_T = \left(\frac{z}{2.5}\right)(0.4) + \left(\frac{2.5 - z}{2.5}\right)(0.6) = 0.6 - 0.08z
$$

Using $Y_A = \frac{\chi_A P^0_A}{P_T}$:

$$
\frac{2 - z}{2.5} = \frac{z \times 0.4}{2.5 \times P_T} \implies (2 - z) P_T = 0.4z
$$

Substituting $P_T = 0.6 - 0.08z$:

$$
(2 - z)(0.6 - 0.08z) = 0.4z \implies 0.08z^2 - 1.16z + 1.2 = 0
$$

Solving the quadratic gives $z = 1.12\text{ mol}$ (discarding the unphysical root $z > 2$), so:

$$
P_T = 0.6 - 0.08(1.12) = 0.5104\text{ atm}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Partial vapour pressure (Raoult's law) | $P_A = \chi_A P^0_A$, $P_B = \chi_B P^0_B$ | $P^0_A, P^0_B$: pure vapour pressures; $\chi_A, \chi_B$: liquid mole fractions |
| Total vapour pressure (from liquid) | $P_S = \chi_A (P^0_A - P^0_B) + P^0_B$ | Linear in $\chi_A$; lies between $P^0_A$ and $P^0_B$ |
| Total vapour pressure (from vapour) | $\frac{1}{P_S} = \frac{Y_A}{P^0_A} + \frac{Y_B}{P^0_B}$ | $Y_A, Y_B$: vapour-phase mole fractions ($Y_A + Y_B = 1$) |
| Liquid vs. vapour composition | $\frac{Y_A}{Y_B} = \frac{\chi_A P^0_A}{\chi_B P^0_B}$ | Vapour is richer in the more volatile component |
| Raoult's as a special case of Henry's | $K_H = P^0$ | $K_H$: Henry's law constant (pressure units) |
| Solution with non-volatile solute | $P_S = \chi_B P^0_B = \frac{n_B}{n_A + n_B} P^0$ | $A$: non-volatile solute; $B$: volatile solvent |
| Relative lowering of vapour pressure | $\frac{P^0 - P_S}{P^0} = \chi_A = \frac{n_A}{n_A + n_B}$ | Exact at all concentrations |
| Exact RLVP for molar mass | $\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B} = \frac{w_A m_B}{m_A w_B}$ | $w$: mass (g); $m$: molar mass (g/mol) |
| Multi-step condensation ($n$ steps) | $\frac{n_{fB}}{n_{fA}} = \left(\frac{n_{iB}}{n_{iA}}\right) \left(\frac{P^0_B}{P^0_A}\right)^n$ | Constant temperature; $n$: number of steps |

---

## Common Mistakes and JEE Traps

1. **Confusing liquid mole fraction ($\chi_A$) with vapour mole fraction ($Y_A$)**
   - **Wrong:** Plugging $Y_A$ into $P_S = \chi_A P^0_A + \chi_B P^0_B$ directly.
   - **Right:** Use $P_S = \chi_A P^0_A + \chi_B P^0_B$ when given **liquid** composition, and $\frac{1}{P_S} = \frac{Y_A}{P^0_A} + \frac{Y_B}{P^0_B}$ when given **vapour** composition.

2. **Using the dilute-solution approximation for concentrated non-volatile solutions**
   - **Wrong:** Writing $\frac{P^0 - P_S}{P^0} = \frac{n_A}{n_B}$ when $n_A$ is not negligible compared to $n_B$.
   - **Right:** Always use $\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B}$ (with $P_S$ in the denominator) for exact calculations at any concentration.

3. **Assuming a binary mixture condenses at a single fixed pressure**
   - **Wrong:** Treating a liquid–liquid mixture like a pure liquid with one sharp condensation pressure.
   - **Right:** A binary solution condenses over a **pressure range** between the dew-point pressure (first drop) and the bubble-point pressure (complete condensation), where both liquid and vapour coexist.

---

## Quick Check (Try It Yourself)

**Question 1:** A mixture of volatile components $A$ and $B$ has a total vapour pressure (in torr) given by $P = 254 - 119 \chi_A$, where $\chi_A$ is the mole fraction of $A$ in the liquid mixture. Find $P^0_A$ and $P^0_B$.

<details>
<summary>Show Answer & Explanation</summary>

When $\chi_A = 0$ ($\chi_B = 1$, pure $B$), $P = P^0_B$:

$$
P^0_B = 254 - 119(0) = 254\text{ torr}
$$

When $\chi_A = 1$ ($\chi_B = 0$, pure $A$), $P = P^0_A$:

$$
P^0_A = 254 - 119(1) = 135\text{ torr}
$$

</details>

**Question 2:** Liquids $A$ and $B$ form an ideal solution with $P^0_A = 80\text{ cm Hg}$ and $P^0_B = 30\text{ cm Hg}$. Calculate the total vapour pressure of a solution having $40\text{ mole-percent}$ of $A$ in the **vapour** phase at equilibrium.

<details>
<summary>Show Answer & Explanation</summary>

Given $Y_A = 0.40$ and $Y_B = 0.60$, use the vapour-composition relation:

$$
\frac{1}{P_{\text{total}}} = \frac{Y_A}{P^0_A} + \frac{Y_B}{P^0_B} = \frac{0.4}{80} + \frac{0.6}{30} = 0.005 + 0.020 = 0.025 = \frac{1}{40}
$$

$$
P_{\text{total}} = 40\text{ cm Hg}
$$

</details>

**Question 3:** Liquids $A$ and $B$ form an ideal solution. At $80^\circ\text{C}$, $P^0_A = 0.4\text{ bar}$ and $P^0_B = 0.8\text{ bar}$. All the vapour above an equimolar liquid solution is collected and condensed in a second vessel. This condensate is heated to $80^\circ\text{C}$, and all its equilibrium vapour is collected and condensed in a third vessel. What is the mole fraction of $B$ in the new (second) condensate?

<details>
<summary>Show Answer & Explanation</summary>

Using the multi-step condensation formula with $n = 2$ steps and initial equimolar ratio $\frac{n_{iB}}{n_{iA}} = 1$:

$$
\frac{n_{fB}}{n_{fA}} = \left(\frac{n_{iB}}{n_{iA}}\right) \left(\frac{P^0_B}{P^0_A}\right)^2 = 1 \times \left(\frac{0.8}{0.4}\right)^2 = 4
$$

Therefore, the mole fraction of $B$ in the second condensate is:

$$
\chi''_B = \frac{4}{4 + 1} = \frac{4}{5} = 0.8
$$

</details>

