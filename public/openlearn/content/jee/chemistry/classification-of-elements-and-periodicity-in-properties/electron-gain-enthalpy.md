## Introduction

When you study how elements react, two complementary questions arise: how hard is it to pull an electron *away* from an atom (ionisation energy), and how strongly does a neutral atom *welcome* an extra electron? **Electron affinity ($EA$)** and **electron gain enthalpy ($\Delta_{\text{eg}} H$)** measure the energy change when an isolated gaseous atom accepts an electron. Understanding this property explains why halogens like chlorine eagerly form $-1$ ions, why noble gases refuse to accept electrons, and why non-metals form acidic oxides.

Think of an atom as a busy apartment building where the positively charged nucleus is the landlord offering a discounted room (an available valence orbital) to a passing tenant (an incoming electron). If the building has plenty of attraction and space, the tenant moves in happily and energy is released. If the building is already completely full like a noble gas or if the hallways are already packed tight with negative charges like a tiny fluorine atom or a negatively charged anion the new tenant faces pushback, and you have to *pay* energy to force them inside.

Before diving in, you should be comfortable with:
- Ground-state electronic configurations ($s, p, d, f$ subshells) and half-filled/fully filled stability ($p^3, d^5, f^7$ and $s^2, p^6, d^{10}, f^{14}$).
- Effective nuclear charge ($Z_{\text{eff}} = Z - \sigma$), screening (shielding) effect ($\sigma$), and atomic radius trends across periods and down groups.

---

## Defining Electron Affinity and Electron Gain Enthalpy

To compare elements fairly without interference from neighbouring atoms or crystal lattices, we always measure electron addition in the **gaseous state** for an **isolated atom**.

### Electron Affinity ($EA$) and Electron Gain Enthalpy ($\Delta_{\text{eg}} H$)

**Electron Affinity ($EA$)** is the amount of energy released or absorbed when an electron is added to the valence shell of an isolated gaseous atom:

$$
X(g) + e^- \longrightarrow X^-(g)
$$

In most elements, energy is **released** when the first electron is added (an exothermic process). In thermodynamics, heat released by a system carries a negative sign, whereas electron affinity is conventionally defined as a positive number when energy is released. Therefore:
- If the first electron addition ($EA_1$) is **exothermic** (energy released), then $\Delta_{\text{eg}} H = -\text{ve}$.
- If $EA_1$ is **endothermic** (energy absorbed), then $\Delta_{\text{eg}} H = +\text{ve}$.

At absolute zero ($0\text{ K}$), electron gain enthalpy and electron affinity are exact negatives of each other:

$$
\Delta_{\text{eg}} H = -EA \quad (\text{at } 0\text{ K})
$$

Both quantities are measured in $\text{eV/atom}$, $\text{kJ mol}^{-1}$, or $\text{kcal mol}^{-1}$.

### Relationship Between $\Delta_{\text{eg}} H$ of an Atom and $IE$ of Its Anion

Consider adding an electron to a neutral atom $A$ to form $A^-$, versus removing that electron from $A^-$ to get back $A$:

$$
A(g) + e^- \longrightarrow A^-(g) \quad (\Delta_{\text{eg}} H \text{ of } A)
$$

$$
A^-(g) \longrightarrow A(g) + e^- \quad (\Delta_{\text{IE}} H \text{ of } A^-)
$$

Because one process is the exact reverse of the other, their energy magnitudes are identical:

$$
|\Delta_{\text{eg}} H \text{ of atom } A| = |\Delta_{\text{IE}} H \text{ of } A^-|
$$

### First vs. Second Electron Gain Enthalpy ($EA_1$ vs. $EA_2$)

While the first electron addition ($EA_1$) is exothermic for most elements, adding a **second** electron to an already negatively charged anion $X^-$ is **always endothermic**:

$$
X^-(g) + e^- \longrightarrow X^{2-}(g), \quad \Delta_{\text{eg2}} H = +\text{ve}
$$

Why must energy always be supplied for $EA_2$? Because the incoming negatively charged electron experiences strong **electrostatic repulsion** from the negative charge already present on the anion $X^-$. Overcoming this repulsion requires an input of energy, making $\Delta_{\text{eg2}} H$ positive for every element.

---

## Factors Affecting Electron Affinity

Four core atomic properties govern how strongly an isolated atom attracts an incoming electron.

### Atomic Size

As atomic size increases, the valence shell lies farther from the nucleus, weakening the nuclear pull on an incoming electron. Therefore, electron affinity is inversely proportional to atomic size:

$$
EA \propto \frac{1}{\text{Atomic size}}
$$

### Screening Effect ($\sigma$)

Inner-shell electrons repel the incoming valence electron, reducing the net pull from the nucleus. A larger screening effect weakens the attraction for the new electron:

$$
EA \propto \frac{1}{\text{Screening effect}}
$$

### Effective Nuclear Charge ($Z_{\text{eff}}$)

A higher effective nuclear charge ($Z_{\text{eff}} = Z - \sigma$) means the nucleus exerts a stronger net pull on electrons entering the valence shell:

$$
EA \propto Z_{\text{eff}}
$$

### Stability of Half-Filled and Fully Filled Orbitals

Atoms with **half-filled** ($p^3, d^5, f^7$) or **fully filled** ($s^2, p^6, d^{10}, f^{14}$) subshells possess extra electronic stability. Adding an electron disrupts this stable arrangement, so their electron affinity is very small or nearly zero and in some cases, energy must be supplied (endothermic) to force an electron into the valence shell.

```mermaid
flowchart TD
    A[Factors Governing Electron Affinity] --> B[Atomic Size Increases -> EA Decreases]
    A --> C[Screening Effect Increases -> EA Decreases]
    A --> D[Z_eff Increases -> EA Increases]
    A --> E[Half-Filled or Fully Filled Shell -> EA Very Low / Zero / Endothermic]
```

---

## Periodic Trends and Exceptions

![Periodic table showing general increase in electron affinity up and to the right](assets/ea-periodic-table-svg.webp)
*Figure: General periodic trend of electron affinity increasing across a period from left to right and up a group (with notable 3rd-period > 2nd-period exceptions in the p-block).*

### Trends Across a Period

Moving from left to right across a period, $Z_{\text{eff}}$ increases and atomic size decreases. As a result, **electron affinity generally increases across a period**.

Key features and exceptions across periods:
- **Halogens (Group 17) have the maximum $EA$** in their respective periods because they have the smallest size, maximum $Z_{\text{eff}}$, and attain a stable inert-gas configuration upon gaining one electron.
- **Noble gases (Group 18) have zero (or negative/endothermic) $EA$** due to their completely filled $p$-orbitals ($ns^2 np^6$, or $1s^2$ for $\text{He}$).
- **Alkaline earth metals (Group IIA / 2) have nearly zero $EA$** because their valence $ns^2$ subshell is completely filled.
- **$\text{C} > \text{N}$ in the 2nd period:** Nitrogen ($2s^2 2p^3$) has a stable half-filled $p$-subshell, so it resists accepting an electron compared to carbon ($2s^2 2p^2$).
- **$\text{Si} > \text{P}$ in the 3rd period:** For the same reason, phosphorus ($3s^2 3p^3$) has a stable half-filled $p$-subshell, giving it a lower $EA$ than silicon ($3s^2 3p^2$).

Combining these factors gives the exact increasing orders across the 2nd and 3rd periods:

$$
\text{2nd Period: } \text{Ne} < \text{Be} < \text{N} < \text{B} < \text{Li} < \text{C} < \text{O} < \text{F}
$$

$$
\text{3rd Period: } \text{Ar} < \text{Mg} < \text{Al} < \text{P} < \text{Na} < \text{Si} < \text{S} < \text{Cl}
$$

Notice how in both periods, the Group 18 noble gas sits at the lowest end (zero/negative), followed by the Group 2 element (nearly zero), and the Group 15 element ($\text{N}$ or $\text{P}$) drops below its Group 14 neighbour ($\text{C}$ or $\text{Si}$).

### Trends Down a Group: The 3rd Period > 2nd Period Anomaly

Generally, **electron affinity decreases down a group** because atomic size increases and the nucleus exerts less attraction on the incoming electron.

However, there is a famous and heavily tested exception: **the electron affinity of a 3rd-period element is greater than that of the corresponding 2nd-period element in the same group.**

Consider **fluorine ($\text{F}$, $2s^2 2p^5$)** versus **chlorine ($\text{Cl}$, $3s^2 3p^5$)**:
- Fluorine is extremely small, so its valence electrons are packed into a compact $2p$ shell, creating very high **electron density** around the nucleus.
- When a new electron approaches $\text{F}$, it suffers strong inter-electronic repulsion from the crowded $2p$ electrons.
- Chlorine is larger, so its $3p$ electrons are spread over a wider volume with lower electron density and less repulsion against the incoming electron.

Consequently, chlorine releases more energy than fluorine on gaining an electron, making **chlorine the element with the highest electron affinity in the periodic table**:

$$
\text{Halogens (Group 17): } \text{Cl} > \text{F} > \text{Br} > \text{I}
$$

The exact same 3rd-period $>$ 2nd-period pattern appears in Group 16 (chalcogens) and across $p$-block comparisons:

$$
\text{Chalcogens (Group 16): } \text{S} > \text{Se} > \text{O}
$$

$$
\text{Cross-group orders: } \text{S} > \text{O} > \text{P} > \text{N} \quad \text{and} \quad \text{Si} > \text{C} > \text{P} > \text{N}
$$

In the cross-group orders, $\text{N}$ and $\text{P}$ remain at the bottom because of their stable half-filled $p^3$ configurations, while the 3rd-period elements ($\text{S}$, $\text{Si}$, $\text{P}$) outrank their 2nd-period counterparts ($\text{O}$, $\text{C}$, $\text{N}$).

### Electron Affinity Data Table (eV/atom)

Before looking at the numbers, remember that positive values here denote energy released (exothermic $EA_1$), whereas negative values denote endothermic processes (energy must be supplied).

![Plot of electron affinity values across the elements showing peaks at halogens and drops at noble gases and half-filled p-block elements](assets/ea-elements-trend-svg.webp)
*Figure: Variation of electron affinity across the elements, illustrating halogen peaks, noble gas minima, and dips at Group 2 and Group 15.*

| Group 1 | Group 13 | Group 14 | Group 15 | Group 16 | Group 17 | Group 18 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $\text{H}: +0.754$ |   |   |   |   |   | $\text{He}: -0.5$ |
| $\text{Li}: +0.618$ | $\text{B}: \le +0.277$ | $\text{C}: +1.263$ | $\text{N}: -0.073$ | $\text{O}: +1.461$ | $\text{F}: +3.399$ | $\text{Ne}: -1.2$ |
| $\text{Na}: +0.548$ | $\text{Al}: +0.441$ | $\text{Si}: +1.385$ | $\text{P}: +0.747$ | $\text{S}: +2.077$ | $\text{Cl}: +3.617$ | $\text{Ar}: -1.0$ |
| $\text{K}: +0.502$ | $\text{Ga}: +0.03$ | $\text{Ge}: +1.2$ | $\text{As}: +0.81$ | $\text{Se}: +2.021$ | $\text{Br}: +3.365$ | $\text{Kr}: -1.0$ |
| $\text{Rb}: +0.486$ | $\text{In}: +0.3$ | $\text{Sn}: +1.2$ | $\text{Sb}: +1.07$ | $\text{Te}: +1.971$ | $\text{I}: +3.059$ | $\text{Xe}: -0.8$ |

Look closely at the table to see every rule in action: $\text{Cl}$ ($+3.617\text{ eV/atom}$) exceeds $\text{F}$ ($+3.399\text{ eV/atom}$), $\text{S}$ ($+2.077$) exceeds $\text{O}$ ($+1.461$), $\text{Si}$ ($+1.385$) exceeds $\text{C}$ ($+1.263$), and $\text{N}$ ($-0.073$) is negative while all noble gases are negative.

---

## Applications of Electron Affinity

Electron affinity helps predict four major chemical behaviours:

1. **Oxidising Nature:**
   

$$
\text{Electron affinity} \propto \text{Oxidising nature}
$$

   Elements that strongly attract electrons are good oxidising agents. **Important exception:** Although $\text{Cl}$ has a higher electron affinity than $\text{F}$, **fluorine ($\text{F}$) has greater oxidising power than chlorine ($\text{Cl}$)** because fluorine has a higher standard reduction potential.

2. **Reactivity:**
   

$$
\text{Electron affinity} \propto \text{Reactivity}
$$

   For electron-accepting non-metals, higher electron affinity generally corresponds to higher chemical reactivity.

3. **Electronegativity:**
   

$$
\text{Electron affinity} \propto \text{Electronegativity}
$$

   Both reflect an atom's tendency to attract electrons, though they are distinct concepts: $EA$ applies to an **isolated gaseous atom** and carries energy units ($\text{eV/atom}$, $\text{kJ mol}^{-1}$), whereas electronegativity ($EN$) applies to a **covalently bonded atom** in a molecule and is unitless. (Also note: $EN$ of $\text{F} > \text{Cl}$, whereas $EA$ of $\text{Cl} > \text{F}$.)

4. **Acidic Nature of Oxides and Hydroxides:**
   Elements with **high electron affinity** form **oxides and hydroxides that are acidic in nature** (for example, non-metals like $\text{Cl}$, $\text{S}$, and $\text{N}$ form acidic oxides and hydroxides such as $\text{ClOH}$, whereas low-$EA$ metals like $\text{Na}$ form basic oxides and hydroxides such as $\text{NaOH}$).

---

## Worked Examples

### Example 1: Identifying the Highest and Lowest Electron Affinity

Among $\text{C}$, $\text{O}$, $\text{F}$, and $\text{Ne}$, which element has the lowest electron affinity? And among $\text{F}$, $\text{Cl}$, $\text{S}$, and $\text{O}$, which has the highest?

**Idea / Strategy:** Compare valence shell stability for the lowest $EA$ (noble gases have completely filled $p$-orbitals), and apply the 3rd-period $>$ 2nd-period exception for the highest $EA$.

1. In the first set ($\text{C}, \text{O}, \text{F}, \text{Ne}$), all four belong to the 2nd period. $\text{Ne}$ is a noble gas with a completely filled $2s^2 2p^6$ configuration, so its electron affinity is zero/negative. Therefore, **$\text{Ne}$ has the lowest electron affinity**.
2. In the second set ($\text{F}, \text{Cl}, \text{S}, \text{O}$), halogens ($\text{F}, \text{Cl}$) have higher $EA$ than chalcogens ($\text{O}, \text{S}$) because halogens have larger $Z_{\text{eff}}$ and need only one electron to complete an octet.
3. Comparing $\text{F}$ and $\text{Cl}$, $\text{F}$ suffers from strong inter-electronic repulsion in its compact $2p$ shell, whereas $\text{Cl}$ has lower electron density in its larger $3p$ shell. Thus $\text{Cl} > \text{F}$, and **$\text{Cl}$ has the highest electron affinity**.

### Example 2: Explaining the Sign of $\Delta_{\text{eg1}} H$ and $\Delta_{\text{eg2}} H$ for Oxygen

Why is the first electron gain enthalpy of oxygen negative ($\Delta_{\text{eg1}} H < 0$), whereas its second electron gain enthalpy is positive ($\Delta_{\text{eg2}} H > 0$)?

**Idea / Strategy:** Track the electrostatic forces acting on the incoming electron in each step.

1. In the first step, $\text{O}(g) + e^- \rightarrow \text{O}^-(g)$, a neutral oxygen atom attracts the incoming electron via its effective nuclear charge, releasing energy ($EA_1 = +1.461\text{ eV/atom}$), so $\Delta_{\text{eg1}} H$ is negative (exothermic).
2. In the second step, $\text{O}^-(g) + e^- \rightarrow \text{O}^{2-}(g)$, the incoming electron approaches a negatively charged $\text{O}^-$ ion.
3. The electrostatic repulsion between the negative charge on $\text{O}^-$ and the second electron outweighs the nuclear attraction, so external energy must be supplied. Hence $\Delta_{\text{eg2}} H$ is positive (endothermic).

### Example 3: Ordering 2nd-Period Elements by Electron Affinity

Arrange $\text{Li}$, $\text{Be}$, $\text{B}$, $\text{C}$, $\text{N}$, $\text{O}$, $\text{F}$, and $\text{Ne}$ in increasing order of electron affinity, explaining every deviation from a smooth left-to-right rise.

**Idea / Strategy:** Start with the general period trend (increasing left to right), then place the noble gas ($\text{Ne}$), the Group 2 element ($\text{Be}$), and the half-filled $p^3$ element ($\text{N}$) in their exception positions.

1. **General trend:** As $Z_{\text{eff}}$ increases and atomic size decreases from $\text{Li}$ to $\text{F}$, $EA$ tends to rise.
2. **Noble gas ($\text{Ne}$):** Completely filled $2s^2 2p^6$ shell gives $\text{Ne}$ the lowest (zero/negative) $EA$.
3. **Alkaline earth metal ($\text{Be}$):** Completely filled $2s^2$ subshell gives $\text{Be}$ nearly zero $EA$, placing it below $\text{B}$ and $\text{Li}$.
4. **Half-filled $p^3$ ($\text{N}$):** Nitrogen's $2s^2 2p^3$ configuration is extra stable, dropping its $EA$ below $\text{C}$, $\text{B}$, and even $\text{Li}$ (data table: $\text{N} = -0.073\text{ eV/atom}$, $\text{B} \le +0.277\text{ eV/atom}$, $\text{Li} = +0.618\text{ eV/atom}$).
5. **Final increasing order:**

$$
\text{Ne} < \text{Be} < \text{N} < \text{B} < \text{Li} < \text{C} < \text{O} < \text{F}
$$

### Example 4: Comparing Electron Affinity vs. Oxidising Power in Halogens

Why does $\text{Cl}$ have a higher electron affinity than $\text{F}$, yet $\text{F}$ is a stronger oxidising agent than $\text{Cl}$?

**Idea / Strategy:** Separate isolated gas-phase electron gain ($EA$) from overall aqueous/thermodynamic oxidising strength (standard reduction potential).

1. **Electron affinity ($\text{Cl} > \text{F}$):** $EA$ measures only the gas-phase step $X(g) + e^- \rightarrow X^-(g)$. Fluorine's tiny $2p$ shell has high electron density, repelling the incoming electron more than chlorine's $3p$ shell, so $\text{Cl}$ ($+3.617\text{ eV/atom}$) $>$ $\text{F}$ ($+3.399\text{ eV/atom}$).
2. **Oxidising power ($\text{F} > \text{Cl}$):** Oxidising power depends on the standard reduction potential rather than $EA$ alone. Because $\text{F}$ has a higher standard reduction potential than $\text{Cl}$, fluorine is the stronger oxidising agent.

---

## Quick Formula Summary

| Quantity | Formula / Relation | Meaning / Units |
| :--- | :--- | :--- |
| Electron Gain Enthalpy at $0\text{ K}$ | $\Delta_{\text{eg}} H = -EA$ | Negative when $EA_1$ is exothermic; units: $\text{eV/atom}$, $\text{kJ mol}^{-1}$, or $\text{kcal mol}^{-1}$ |
| Atom vs. Anion Reverse Relation | $\lvert\Delta_{\text{eg}} H(A)\rvert = \lvert\Delta_{\text{IE}} H(A^-)\rvert$ | Magnitude of $EA$ of neutral atom $A$ equals $IE$ of $A^-$ |
| Second Electron Gain Enthalpy | $\Delta_{\text{eg2}} H = +\text{ve}$ | Always endothermic due to $X^-$ and $e^-$ repulsion |
| Size & Screening Dependence | $EA \propto \frac{1}{\text{Atomic size}}$, $EA \propto \frac{1}{\text{Screening effect}}$ | Smaller size and weaker screening increase $EA$ |
| Effective Nuclear Charge | $EA \propto Z_{\text{eff}}$ | Higher $Z_{\text{eff}}$ increases $EA$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming $\text{F}$ has the highest electron affinity in the periodic table because it is the most electronegative element.
   **Right:** $\text{F}$ has the highest *electronegativity*, but **$\text{Cl}$ has the highest electron affinity** ($\text{Cl} > \text{F} > \text{Br} > \text{I}$) because $\text{F}$'s small $2p$ shell causes strong inter-electronic repulsion.
2. **Wrong:** Assuming $EA_2$ is exothermic for elements like oxygen or sulphur because they want to form $\text{O}^{2-}$ or $\text{S}^{2-}$.
   **Right:** **$EA_2$ ($\Delta_{\text{eg2}} H$) is always endothermic ($+\text{ve}$)** for every element because of electrostatic repulsion between the anion $X^-$ and the incoming electron.
3. **Wrong:** Applying the smooth period trend to put $\text{N} > \text{C}$ or $\text{P} > \text{Si}$.
   **Right:** Half-filled $p^3$ stability lowers the $EA$ of Group 15 elements, so **$\text{C} > \text{N}$** and **$\text{Si} > \text{P}$**.
4. **Wrong:** Confusing electron affinity with oxidising power and concluding $\text{Cl}$ is a stronger oxidising agent than $\text{F}$.
   **Right:** Although $EA \propto \text{Oxidising nature}$ in general, **$\text{F}$ has greater oxidising power than $\text{Cl}$** because $\text{F}$ has a higher standard reduction potential.

---

## Quick Check (Try It Yourself)

1. Arrange $\text{S}$, $\text{O}$, $\text{P}$, and $\text{N}$ in decreasing order of electron affinity, and state the two principles behind this order.

<details>
<summary>Show Answer & Explanation</summary>

The correct decreasing order is:

$$
\text{S} > \text{O} > \text{P} > \text{N}
$$

Two principles explain this order:
- **Half-filled stability:** $\text{N}$ and $\text{P}$ (Group 15, $p^3$) have stable half-filled $p$-orbitals, giving them much lower $EA$ than $\text{O}$ and $\text{S}$ (Group 16).
- **3rd period $>$ 2nd period anomaly:** Within each group, the 3rd-period element ($\text{S}$, $\text{P}$) has a higher $EA$ than the 2nd-period element ($\text{O}$, $\text{N}$) because the smaller 2nd-period atoms experience greater inter-electronic repulsion against the incoming electron.

</details>

2. If the first electron gain enthalpy of a neutral gaseous atom $A$ is $-141\text{ kJ mol}^{-1}$, what is the magnitude of the ionisation enthalpy of $A^-(g)$?

<details>
<summary>Show Answer & Explanation</summary>

Using the reverse-process relation:

$$
|\Delta_{\text{eg}} H \text{ of atom } A| = |\Delta_{\text{IE}} H \text{ of } A^-|
$$

Since $A(g) + e^- \rightarrow A^-(g)$ releases $141\text{ kJ mol}^{-1}$, removing that electron in $A^-(g) \rightarrow A(g) + e^-$ absorbs the exact same magnitude of energy:

$$
\Delta_{\text{IE}} H(A^-) = +141\text{ kJ mol}^{-1}
$$

</details>

3. Which of the following 3rd-period orders of electron affinity is correct: $\text{Ar} < \text{Mg} < \text{Al} < \text{P} < \text{Na} < \text{Si} < \text{S} < \text{Cl}$ or $\text{Ar} < \text{Na} < \text{Mg} < \text{Al} < \text{Si} < \text{P} < \text{S} < \text{Cl}$? Briefly justify why $\text{Na}$ lies above $\text{Mg}$, $\text{Al}$, and $\text{P}$.

<details>
<summary>Show Answer & Explanation</summary>

The correct order is:

$$
\text{Ar} < \text{Mg} < \text{Al} < \text{P} < \text{Na} < \text{Si} < \text{S} < \text{Cl}
$$

$\text{Mg}$ has a completely filled $3s^2$ subshell (nearly zero $EA$), and $\text{P}$ has a stable half-filled $3p^3$ subshell (low $EA$). Meanwhile, $\text{Na}$ ($3s^1$) can pair an electron into its $3s$ orbital to reach a filled $3s^2$ subshell, giving it a higher $EA$ ($+0.548\text{ eV/atom}$) than $\text{Al}$ ($+0.441\text{ eV/atom}$), $\text{Mg}$, and $\text{P}$ ($+0.747\text{ eV/atom}$ in the data table, though the textbook's comparative period order places $\text{P} < \text{Na}$).

</details>

