# Electrolytes, Degree of Dissociation, and Ostwald's Dilution Law

## Introduction

Have you ever wondered why pure distilled water barely conducts electricity, yet adding a pinch of table salt turns it into a conductor or why a weak acid like vinegar behaves very differently from a strong acid like hydrochloric acid when you dilute it with water?

Think of an electrolyte in water like a crowded room of paired dancers. In some rooms, every pair immediately splits up and moves freely across the floor; in others, most pairs stay together and only a small fraction breaks apart at any moment. **Ionic equilibrium** is the study of that balance between undissociated molecules and their free ions in solution.

Before diving in, you only need two basic ideas from earlier chemistry:
- **Molarity ($C$):** The number of moles of solute dissolved per litre of solution ($\text{mol L}^{-1}$ or $\text{M}$).
- **Law of Mass Action / Equilibrium Constant ($K$):** For a reversible reaction at a given temperature, the ratio of product concentrations to reactant concentrations at equilibrium is constant.

---

## Classification of Substances by Electrical Conductivity

To understand how solutions conduct electricity, we first classify all substances based on whether they allow electric current to pass through them.

```mermaid
flowchart TD
    A["Substances (by conductivity)"] --> B["Non-Conductors<br/>(No current flow)<br/>e.g., plastic, rubber, wood, non-metals<br/>Exception: Graphite"]
    A --> C["Conductors<br/>(Allow current flow)"]
    C --> D["Metallic / Electronic Conductors<br/>Motion of free electrons<br/>Resistance increases with T<br/>e.g., all metals, graphite"]
    C --> E["Ionic / Electrolytic Conductors<br/>Movement of free ions<br/>Resistance decreases with T"]
    E --> F["Strong Electrolytes<br/>Complete ionization (alpha = 1)"]
    E --> G["Weak Electrolytes<br/>Partial ionization (alpha < 1)"]
```

### Non-Conductors

**Non-conductors** are substances that do not allow the flow of electric current. Common examples include non-metals, plastic, rubber, and wood.

- **Important Exception   Graphite:** Even though graphite is a non-metal, it conducts electricity because it has free electrons that can move through its structure.

### Conductors: Metallic vs. Ionic

**Conductors** are substances that allow electric current to flow. Depending on *what* carries the charge, conductors fall into two categories:

![Diagram of an electrolytic cell with a battery connected to graphite pencil electrodes dipped in salt water, showing cathode and anode.](assets/electrolytic-conduction.webp)
*Figure: Electrolytic conduction setup: ions in an aqueous salt solution carry current between the cathode (negative electrode) and anode (positive electrode).*

1. **Metallic (Electronic) Conductors:** These conduct electricity through the motion of **free electrons**. Examples include all metals and graphite. As temperature increases, the resistance of a metallic conductor **increases**.
2. **Ionic (Electrolytic) Conductors (Electrolytes):** These conduct electricity through the movement of **free ions** present in solutions of ionic compounds. When an electric current passes through the solution:
   - Positively charged **cations** move toward the **cathode** (the negative electrode).
   - Negatively charged **anions** move toward the **anode** (the positive electrode).
   - As temperature increases, the resistance of an ionic conductor **decreases** (because ions move more freely and ionization increases).

| Feature | Metallic (Electronic) Conductors | Ionic (Electrolytic) Conductors |
| :--- | :--- | :--- |
| **Charge Carriers** | Free electrons | Free ions (cations and anions) |
| **Effect of Temperature on Resistance** | Resistance **increases** as temperature increases | Resistance **decreases** as temperature increases |
| **Examples** | All metals ($\text{Cu}$, $\text{Ag}$, $\text{Fe}$), Graphite | Aqueous solutions of acids, bases, and salts |

---

## Strong vs. Weak Electrolytes

Not all electrolytes break apart into ions to the same extent when dissolved in water. We classify ionic conductors by their **strength** that is, how completely they ionize in aqueous solution.

### Strong Electrolytes

**Strong electrolytes** are ionic conductors that are **completely ionized** in aqueous solution. Their degree of dissociation is $100\%$, meaning $\alpha = 1$.

- **Strong Acids:** $\text{H}_2\text{SO}_4$, $\text{HCl}$, $\text{HNO}_3$, $\text{HClO}_4$, $\text{H}_2\text{SO}_5$, $\text{HBr}$, $\text{HI}$, $\text{HBrO}_4$, $\text{HIO}_4$, $\text{RSO}_3\text{H}$
- **Strong Bases:** $\text{KOH}$, $\text{NaOH}$, $\text{Ba(OH)}_2$, $\text{CsOH}$, $\text{RbOH}$
- **All Soluble Salts:** $\text{NaCl}$, $\text{KCl}$, $\text{CuSO}_4$, etc.

### Weak Electrolytes

**Weak electrolytes** are electrolytes that are only **partially ionized** in aqueous solution. For weak electrolytes, the degree of dissociation is less than $1$ ($\alpha < 1$), and an equilibrium is established between the undissociated molecules and the ions.

- **Weak Acids:** $\text{HCN}$, $\text{CH}_3\text{COOH}$, $\text{HCOOH}$, $\text{H}_2\text{CO}_3$, $\text{H}_3\text{PO}_3$, $\text{H}_3\text{PO}_2$, etc.
- **Weak Bases:** $\text{NH}_4\text{OH}$, $\text{Cu(OH)}_2$, $\text{Zn(OH)}_2$, $\text{Fe(OH)}_3$, $\text{Al(OH)}_3$, etc.

---

## Degree of Dissociation ($\alpha$)

When an electrolyte is dissolved in a solvent such as water ($\text{H}_2\text{O}$), it spontaneously dissociates into ions either partially ($\alpha < 1$) or completely ($\alpha = 1$).

To measure *how much* of the electrolyte has broken apart, we define the **degree of dissociation ($\alpha$)** as the fraction of moles of the electrolyte that has dissociated under the given conditions:

$$
\alpha = \frac{\text{Number of moles dissociated}}{\text{Number of moles taken initially}}
$$

Percentage dissociation is simply $\alpha \times 100\%$. For example, if $2$ out of every $100$ molecules dissociate, $\alpha = 0.02$ (or $2\%$).

### Factors Affecting $\alpha$

Four main factors control the value of $\alpha$ for an electrolyte:

1. **Dilution:** Adding more solvent increases the volume $V$ containing $1\text{ mole}$ of electrolyte. Because $\alpha \propto \sqrt{V}$, **on dilution, $\alpha$ increases**.
2. **Temperature:** Increasing temperature increases ionization, so **$\alpha$ increases** with temperature.
3. **Nature of the Electrolyte:** Strong electrolytes have $\alpha = 1$ ($100\%$), whereas weak electrolytes have $\alpha \ll 1$ ($\alpha \ll 100\%$) at ordinary concentrations.
4. **Nature of the Solvent (Dielectric Constant $\mu$):** A solvent with a higher dielectric constant $\mu$ weakens the electrostatic attraction between cations and anions more effectively, so **as $\mu$ increases, $\alpha$ increases**.

| Solvent | Dielectric Constant ($\mu$) | Relative Ionizing Tendency |
| :--- | :--- | :--- |
| Water ($\text{H}_2\text{O}$) | $81$ | Very high |
| Heavy Water ($\text{D}_2\text{O}$) | $79$ | Very high |
| Benzene ($\text{C}_6\text{H}_6$) | $2.5$ | Very low |
| Carbon Tetrachloride ($\text{CCl}_4$) | $0$ | Non-ionizing |

---

## Mixing of Ions: Common Ion Effect vs. Odd Ion Effect

What happens to the degree of dissociation $\alpha$ of a weak electrolyte when we mix another electrolyte into its solution? Using Le Chatelier's principle on the weak base $\text{NH}_4\text{OH}$ ($\text{NH}_4\text{OH} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$), two opposite outcomes can occur:

| Effect | Common Ion Effect | Odd Ion Effect |
| :--- | :--- | :--- |
| **Equilibrium System** | $\text{NH}_4\text{OH} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$ | $\text{NH}_4\text{OH} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$ |
| **Added Strong Electrolyte** | $\text{NH}_4\text{Cl} \rightarrow \text{NH}_4^+ + \text{Cl}^-$ | $\text{HCl} \rightarrow \text{H}^+ + \text{Cl}^-$ |
| **What Changes in Solution** | Concentration of the common ion ($\text{NH}_4^+$) **increases** | Added $\text{H}^+$ ions react with $\text{OH}^-$ ions, so $[\text{OH}^-]$ **decreases** |
| **Direction of Shift** | Equilibrium shifts **backward** | Equilibrium shifts **forward** |
| **Effect on $\alpha$** | **$\alpha$ decreases** | **$\alpha$ increases** |

---

## Ostwald's Dilution Law

How does the degree of dissociation $\alpha$ of a weak electrolyte depend quantitatively on its concentration $C$ or dilution $V$? **Ostwald's Dilution Law** answers this by applying the law of mass action to the dissociation equilibrium of a weak electrolyte.

### Step-by-Step Derivation

Consider a weak electrolyte $AB$ ($A^+B^-$) dissolved in water at an initial molar concentration $C\text{ M}$. Let $\alpha$ be its degree of dissociation at equilibrium:

$$
AB \rightleftharpoons A^+ + B^-
$$

At the start ($t = 0$), none of $AB$ has dissociated:
- $[AB]_{\text{initial}} = C\text{ M}$
- $[A^+]_{\text{initial}} = 0$
- $[B^-]_{\text{initial}} = 0$

At equilibrium, a fraction $\alpha$ of $C$ has dissociated, so $C\alpha$ moles per litre of $A^+$ and $B^-$ are formed, leaving $C(1 - \alpha)$ moles per litre of undissociated $AB$:
- $[AB]_{\text{eq}} = C(1 - \alpha)\text{ M}$
- $[A^+]_{\text{eq}} = C\alpha\text{ M}$
- $[B^-]_{\text{eq}} = C\alpha\text{ M}$

Applying the law of mass action gives the **dissociation constant ($K_{\text{diss}}$)** of the weak electrolyte:

$$
K_{\text{diss}} = \frac{[A^+][B^-]}{[AB]} = \frac{(C\alpha)(C\alpha)}{C(1 - \alpha)} = \frac{C\alpha^2}{1 - \alpha}
$$

If $V = \frac{1}{C}$ is the **dilution** (the volume of solution in litres that contains $1\text{ mole}$ of electrolyte), substituting $C = \frac{1}{V}$ gives:

$$
K_{\text{diss}} = \frac{\alpha^2}{(1 - \alpha)V}
$$

### Approximation for $\alpha \ll 1$ and the Infinite Dilution Limit

For most weak electrolytes at moderate concentrations, $\alpha$ is very small compared to $1$ (typically $\alpha < 0.1$, or less than $10\%$). In that case, $1 - \alpha \approx 1$, and the expression simplifies to:

$$
K_{\text{diss}} \approx C\alpha^2
$$

Solving for $\alpha$ gives:

$$
\alpha = \sqrt{\frac{K_{\text{diss}}}{C}} = \sqrt{K_{\text{diss}} V}
$$

This yields two key takeaways:
- **Concentration dependence:** Since $K_{\text{diss}}$ is constant at a given temperature, $\alpha \propto \frac{1}{\sqrt{C}}$ (and $\alpha \propto \sqrt{V}$). As concentration increases, $\alpha$ decreases; as dilution increases, $\alpha$ increases.
- **Infinite dilution limit:** As the solution becomes extremely dilute ($C \rightarrow 0$, $V \rightarrow \infty$), the approximation $\alpha \ll 1$ breaks down and we must use the exact equation $\frac{C\alpha^2}{1 - \alpha} = K_{\text{diss}}$. At **infinite dilution**, $\alpha$ approaches its maximum possible value of unity ($\alpha \rightarrow 1$), meaning the weak electrolyte becomes almost $100\%$ dissociated and behaves like a strong electrolyte.

---

## Worked Examples

### Example 1: Finding $K_a$ from Concentration and Degree of Dissociation

**Problem:** The degree of dissociation of acetic acid ($\text{CH}_3\text{COOH}$) in a $0.1\text{ M}$ solution is $1.32 \times 10^{-2}$. Calculate the dissociation constant $K_a$ of the acid.

**Idea / Strategy:** Set up the equilibrium concentrations for $\text{CH}_3\text{COOH} \rightleftharpoons \text{CH}_3\text{COO}^- + \text{H}^+$ using $C = 0.1\text{ M}$ and $\alpha = 0.0132$, then substitute directly into Ostwald's exact formula $K_a = \frac{C\alpha^2}{1 - \alpha}$.

**Solution:**

Write the dissociation equilibrium and equilibrium concentrations:

$$
\text{CH}_3\text{COOH} \rightleftharpoons \text{CH}_3\text{COO}^- + \text{H}^+
$$

- Initial concentration: $0.1\text{ M}$ of $\text{CH}_3\text{COOH}$, $0$ of $\text{CH}_3\text{COO}^-$, $0$ of $\text{H}^+$
- Equilibrium concentration: $0.1(1 - 0.0132)\text{ M}$ of $\text{CH}_3\text{COOH}$, $0.1 \times 0.0132\text{ M}$ of $\text{CH}_3\text{COO}^-$, $0.1 \times 0.0132\text{ M}$ of $\text{H}^+$

Substitute into the $K_a$ expression:

$$
K_a = \frac{[\text{CH}_3\text{COO}^-][\text{H}^+]}{[\text{CH}_3\text{COOH}]} = \frac{(0.1 \times 0.0132)(0.1 \times 0.0132)}{0.1(1 - 0.0132)} = 1.76 \times 10^{-5}
$$

---

### Example 2: Checking When the $\alpha \ll 1$ Approximation Works vs. Fails

**Problem:** For acetic acid ($\text{CH}_3\text{COOH}$) with $K_a = 2 \times 10^{-5}$, calculate the degree of dissociation $\alpha$ at three concentrations: (a) $10^{-1}\text{ M}$, (b) $10^{-3}\text{ M}$, and (c) $10^{-6}\text{ M}$.

**Idea / Strategy:** Always test the approximation $\alpha = \sqrt{\frac{K_a}{C}}$ first. If $\alpha < 0.1$ ($10\%$), the approximation is valid. If $\alpha \ge 0.1$, solve the exact quadratic equation $K_a = \frac{C\alpha^2}{1 - \alpha}$.

**Solution:**

**(a) At $C = 10^{-1}\text{ M}$:**

$$
\alpha = \sqrt{\frac{K_a}{C}} = \sqrt{\frac{2 \times 10^{-5}}{10^{-1}}} = \sqrt{2 \times 10^{-4}} \approx 1.414 \times 10^{-2}
$$

Since $1.414 \times 10^{-2} \ll 0.1$, the approximation is valid, giving $\alpha \approx 1.41\%$.

**(b) At $C = 10^{-3}\text{ M}$:**

Using the approximation first:

$$
\alpha = \sqrt{\frac{2 \times 10^{-5}}{10^{-3}}} = \sqrt{2 \times 10^{-2}} \approx 0.1414
$$

Because $0.1414 > 0.1$ ($14.14\% > 10\%$), we must use the exact equation:

$$
2 \times 10^{-5} = \frac{10^{-3}\alpha^2}{1 - \alpha}
$$

Solving this quadratic equation gives $\alpha = 0.1314$, or $13.14\%$.

**(c) At $C = 10^{-6}\text{ M}$:**

If we try the approximation, $\alpha = \sqrt{\frac{2 \times 10^{-5}}{10^{-6}}} = \sqrt{20} > 1$, which is physically impossible because $\alpha$ can never exceed $1$. Using the exact equation:

$$
2 \times 10^{-5} = \frac{10^{-6}\alpha^2}{1 - \alpha}
$$

Solving this gives $\alpha \approx 0.95$, or $95\%$. Notice how close $\alpha$ gets to $1$ as the solution becomes very dilute!

---

### Example 3: Degree of Dissociation from $\text{pH}$ of a Weak Base

**Problem:** Determine the degree of dissociation of $0.05\text{ M}$ $\text{NH}_4\text{OH}$ at $25^\circ\text{C}$ in a solution of $\text{pH} = 10$.

**Idea / Strategy:** Use $\text{pH}$ to find $[\text{H}^+]$, use $K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}$ at $25^\circ\text{C}$ to find $[\text{OH}^-]$, and then use $[\text{OH}^-] = C\alpha$ to solve for $\alpha$.

**Solution:**

From $\text{pH} = 10$, we have $[\text{H}^+] = 10^{-10}\text{ M}$.

At $25^\circ\text{C}$, $[\text{H}^+][\text{OH}^-] = 1 \times 10^{-14}$, so:

$$
[\text{OH}^-] = \frac{1 \times 10^{-14}}{10^{-10}} = 10^{-4}\text{ M}
$$

For the weak base equilibrium $\text{NH}_4\text{OH} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$, the equilibrium concentration of $\text{OH}^-$ is $C\alpha$:

$$
\alpha = \frac{[\text{OH}^-]}{C} = \frac{10^{-4}}{0.05} = 2 \times 10^{-3} \text{ (or } 0.2\%)
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Degree of Dissociation** | $\alpha = \frac{\text{Moles dissociated}}{\text{Initial moles}}$ | Dimensionless fraction ($0 \le \alpha \le 1$) |
| **Dilution** | $V = \frac{1}{C}$ | Volume containing $1\text{ mol}$ of electrolyte ($\text{L mol}^{-1}$) |
| **Ostwald's Law (Exact)** | $K_{\text{diss}} = \frac{C\alpha^2}{1 - \alpha} = \frac{\alpha^2}{(1 - \alpha)V}$ | $K_{\text{diss}}$ in $\text{mol L}^{-1}$; $C$ in $\text{mol L}^{-1}$ |
| **Ostwald's Law ($\alpha \ll 1$)** | $\alpha = \sqrt{\frac{K_{\text{diss}}}{C}} = \sqrt{K_{\text{diss}} V}$ | Valid when $\alpha < 0.1$ ($10\%$) |
| **Concentration Scaling** | $\alpha \propto \frac{1}{\sqrt{C}}$ and $\alpha \propto \sqrt{V}$ | $\alpha$ increases on dilution ($\alpha \rightarrow 1$ as $V \rightarrow \infty$) |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming $\alpha = \sqrt{\frac{K_{\text{diss}}}{C}}$ works at all concentrations.
   **Right:** Check whether $\alpha < 0.1$ ($10\%$) first. At very low concentrations (like $10^{-6}\text{ M}$), $\sqrt{\frac{K_{\text{diss}}}{C}}$ can even exceed $1$, so you must solve the exact quadratic $K_{\text{diss}} = \frac{C\alpha^2}{1 - \alpha}$.

2. **Wrong:** Thinking resistance of an electrolytic solution increases with temperature just like a metal wire.
   **Right:** For metallic conductors, resistance increases with temperature; for ionic (electrolytic) conductors, resistance **decreases** as temperature increases.

3. **Wrong:** Confusing which ion goes to which electrode, or treating all non-metals as non-conductors.
   **Right:** **Cations** migrate to the **cathode** (negative electrode) and **anions** migrate to the **anode** (positive electrode). Also remember **graphite** is a non-metal that conducts electricity via free electrons.

4. **Wrong:** Assuming adding *any* strong electrolyte suppresses the dissociation of a weak electrolyte.
   **Right:** Adding a **common ion** ($\text{NH}_4\text{Cl}$ to $\text{NH}_4\text{OH}$) decreases $\alpha$, whereas adding an **odd ion** that reacts with a product ion ($\text{HCl}$ to $\text{NH}_4\text{OH}$) shifts equilibrium forward and **increases** $\alpha$.

---

## Quick Check (Try It Yourself)

1. How does increasing temperature affect the resistance of (a) a copper wire and (b) an aqueous $\text{NaCl}$ solution?

<details>
<summary>Show Answer & Explanation</summary>

(a) Resistance **increases** for a copper wire (a metallic/electronic conductor).
(b) Resistance **decreases** for an aqueous $\text{NaCl}$ solution (an ionic/electrolytic conductor).

</details>

2. What happens to the degree of dissociation $\alpha$ of $\text{NH}_4\text{OH}$ when (a) $\text{NH}_4\text{Cl}$ is added, and (b) $\text{HCl}$ is added?

<details>
<summary>Show Answer & Explanation</summary>

(a) **$\alpha$ decreases** (Common Ion Effect: $\text{NH}_4^+$ from $\text{NH}_4\text{Cl}$ increases $[\text{NH}_4^+]$, shifting $\text{NH}_4\text{OH} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$ backward).
(b) **$\alpha$ increases** (Odd Ion Effect: $\text{H}^+$ from $\text{HCl}$ reacts with $\text{OH}^-$, lowering $[\text{OH}^-]$ and shifting the equilibrium forward).

</details>

3. A $0.1\text{ M}$ aqueous solution of a weak monoprotic acid $\text{HA}$ is $2\%$ ionized. What is $[\text{H}^+]$ in the solution?

<details>
<summary>Show Answer & Explanation</summary>

Here $C = 0.1\text{ M} = 10^{-1}\text{ M}$ and $\alpha = 2\% = 2 \times 10^{-2}$.

$$
[\text{H}^+] = C\alpha = (10^{-1})(2 \times 10^{-2}) = 2 \times 10^{-3}\text{ M}
$$

</details>

