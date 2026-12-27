## Introduction

Imagine someone opens a bottle of perfume in one corner of a quiet room. Within a few moments, you can smell it from the opposite corner even without a fan blowing the air. On a much smaller scale, think of a tiny pinhole in a helium balloon: the balloon shrinks noticeably overnight, whereas an air-filled balloon stays inflated much longer. Both of these everyday phenomena are governed by how fast gas molecules move and spread out.

Understanding **Graham's Law of Diffusion and Effusion** matters because it gives us a quantitative way to predict and compare how quickly different gases mix, escape through small openings, or even separate from one another including the industrial separation of isotopes.

Before diving in, make sure you are comfortable with:
- **Ideal Gas Equation** ($PV = nRT$) and the relationship between pressure, volume, moles, and temperature.
- **Molar Mass ($M$)**, **Density ($d$)**, and **Vapour Density ($\text{VD} = \frac{M}{2}$)**.
- **Partial Pressure** in a gas mixture (Dalton's Law).

---

## Diffusion vs. Effusion

Although people often use "diffusion" and "effusion" interchangeably in everyday speech, chemistry distinguishes them carefully based on *how* the gas molecules are moving.

![Diagram comparing effusion through a pinhole on the left and diffusion through a wider opening on the right](assets/effusion-vs-diffusion.webp)
*Figure: Comparison of effusion (left, gas molecules escaping through a tiny pinhole into a vacuum) and diffusion (right, gas molecules mixing through a larger opening).*

### Diffusion

**Diffusion** is the gradual mixing of molecules of one gas with molecules of another gas due to their continuous random molecular motion (kinetic energy). Diffusion always proceeds spontaneously from a region of **higher concentration** (or higher partial pressure) to a region of **lower concentration** (or lower partial pressure) until the partial pressures equalize everywhere.

For example, suppose two vessels containing $\text{O}_2$ at $3\text{ atm}$ and $\text{N}_2$ at $5\text{ atm}$ are connected by a stopcock. When the stopcock is opened, gas flows from both sides: $\text{N}_2$ moves to equalize its partial pressure in both vessels ($P_{\text{N}_2} = 2.5\text{ atm}$ in each), and $\text{O}_2$ moves to equalize its partial pressure ($P_{\text{O}_2} = 1.5\text{ atm}$ in each).

### Effusion

**Effusion** is the process of forcing a gas through a pinhole or tiny orifice from one compartment into another empty (vacuum) compartment. Because the molecules pass through a very small opening into a vacuum, they do not collide with other gas molecules on the other side as they escape.

| Feature | Diffusion | Effusion |
| :--- | :--- | :--- |
| **Mechanism** | Gradual mixing of one gas with another gas | Escape of gas through a pinhole or small orifice |
| **Destination** | Another gas-filled region (lower partial pressure) | An empty (vacuum) compartment |
| **Driving Force** | Concentration / partial pressure gradient | Pressure difference across the pinhole into vacuum |

---

## Graham's Law at Constant Pressure and Temperature

Intuitively, at the same temperature and pressure, lighter gas molecules zip around much faster than heavy ones, just as a light sports car accelerates faster than a heavy truck given the same energy. Thomas Graham observed this experimentally and formulated **Graham's Law**.

Under similar conditions of **pressure (or partial pressure) and temperature**, the rate of diffusion or effusion ($r$) of different gases is **inversely proportional to the square root of their density**:

$$
r \propto \frac{1}{\sqrt{d}}
$$

### Step-by-Step Derivation for Molar Mass and Vapour Density

At constant pressure $P$ and temperature $T$, the ideal gas law gives $PV = nRT = \frac{w}{M}RT$, which rearranges to show that gas density $d = \frac{w}{V} = \frac{PM}{RT}$. Therefore, at constant $P$ and $T$, density is directly proportional to molar mass:

$$
d \propto M
$$

Also, vapour density ($\text{VD}$) is defined as $\text{VD} = \frac{M}{2}$, so $\text{VD} \propto M$ as well.

Comparing two gases $1$ and $2$ under identical conditions of $P$ and $T$, we obtain the standard ratio form of Graham's Law:

$$
\frac{r_1}{r_2} = \sqrt{\frac{d_2}{d_1}} = \sqrt{\frac{M_2}{M_1}} = \sqrt{\frac{\text{VD}_2}{\text{VD}_1}}
$$

where:
- $r_1, r_2$ are the rates of diffusion or effusion of gases $1$ and $2$,
- $d_1, d_2$ are their densities,
- $M_1, M_2$ are their molar masses, and
- $\text{VD}_1, \text{VD}_2$ are their vapour densities.

---

## Graham's Law at Same Temperature and Different Pressures

What if two gases are at the **same temperature $T$**, but one gas is at a **higher pressure $P$** than the other? Think of two identical punctured tires: the tire pumped to higher pressure hisses and loses air faster because more molecules hit the pinhole per second.

Therefore, at constant temperature $T$ (with different pressures), the rate of effusion or diffusion is **directly proportional to pressure $P$** and **inversely proportional to the square root of molar mass $M$**:

$$
r \propto \frac{P}{\sqrt{M}}
$$

Comparing two gases $1$ and $2$ at the same temperature $T$ but different pressures $P_1$ and $P_2$:

$$
\frac{r_1}{r_2} = \frac{P_1}{P_2} \sqrt{\frac{M_2}{M_1}}
$$

### Gas Mixtures in the Same Container

Suppose both gases ($n_1$ moles of gas $1$ and $n_2$ moles of gas $2$) are present **in the same container at the same temperature $T$**, effusing together through the same pinhole.

Since both gases share the same volume $V$ and temperature $T$, the ideal gas law ($P = \frac{nRT}{V}$) tells us that the partial pressure of each gas is directly proportional to its number of moles:

$$
P \propto n
$$

Substituting $\frac{P_1}{P_2} = \frac{n_1}{n_2}$ into the pressure-dependent Graham's Law gives the mixture formula:

$$
\frac{r_1}{r_2} = \frac{n_1}{n_2} \sqrt{\frac{M_2}{M_1}}
$$

---

## How Rate of Diffusion or Effusion Is Expressed

In problems, "rate" ($r$) is not always given directly. Depending on what the experiment measures, rate of diffusion or effusion can be expressed in four equivalent ways:

1. **Volume diffused per unit time:**

$$
r = \frac{\text{Volume diffused } (V)}{\text{Time taken } (t)}
$$

2. **Moles diffused per unit time:**

$$
r = \frac{\text{Moles diffused } (n)}{\text{Time taken } (t)}
$$

3. **Pressure drop per unit time** (at constant $V$ and $T$):

$$
r = \frac{\text{Pressure dropped } (\Delta P)}{\text{Time taken } (t)}
$$

4. **Distance travelled in a horizontal tube of uniform cross-section per unit time:**

$$
r = \frac{\text{Distance travelled } (l)}{\text{Time taken } (t)}
$$

Notice why distance works: in a tube of uniform cross-sectional area $A$, the volume occupied is $V = A \times l$, so at constant cross-section, volume diffused is directly proportional to distance travelled.

---

## Why Do Heavier Gases Effuse Slower? (Kinetic Energy Explanation)

At first glance, it might seem surprising that heavier molecules escape more slowly after all, in a mixture, all gases are at the exact same temperature $T$.

According to the **Kinetic Theory of Gases**, the average translational kinetic energy of gas molecules depends **only on the absolute temperature $T$** (Maxwell's Generalisation):

$$
\text{Average K.E. per mole} = \frac{1}{2} M u_{\text{rms}}^2 = \frac{3}{2} RT
$$

and per molecule:

$$
\text{Average K.E. per molecule} = \frac{1}{2} m v^2 = \frac{3}{2} kT
$$

Because every gas in a mixture at temperature $T$ has the **same average kinetic energy**, a molecule with a **larger mass ($m$ or $M$)** must have a **smaller speed ($v$ or $u_{\text{rms}}$)** so that the product $\frac{1}{2}mv^2$ stays equal. Moving more slowly means heavier molecules strike the pinhole less frequently and therefore effuse at a slower rate.

---

## Isotopic Separation and Enrichment Factor

One of the most important real-world applications of Graham's Law is the **enrichment of isotopes** (such as separating gaseous isotopic mixtures).

![Schematic diagram of a multi-stage gaseous diffusion cascade for isotopic enrichment](assets/gaseous-diffusion-cascade.webp)
*Figure: Schematic of a multi-stage gaseous diffusion cascade used to enrich lighter isotopes step by step.*

Suppose a container holds a mixture of two gases $A$ and $B$ with molar masses $M_A$ and $M_B$, where $A$ is lighter than $B$ ($M_A > M_B$ is the convention when $B$ is lighter, or if $A$ is lighter then $M_B > M_A$). Let us follow the standard setup where gas $A$ is lighter ($M_B > M_A$) and $n_A, n_B$ are the initial moles in the first container:

1. **Step 1:** The mixture is allowed to effuse into a second container under similar conditions of $T$ and $V$ (with $n_B \gg n_A$ so the composition of the source remains nearly unchanged, or considering small fractions effused). Because $A$ has the lower molar mass, $A$ effuses faster, so the molar ratio $\frac{n'_A}{n'_B}$ in the second container is larger than $\frac{n_A}{n_B}$ by a factor of $\sqrt{\frac{M_B}{M_A}}$:

$$
\frac{n'_A}{n'_B} = \frac{n_A}{n_B} \sqrt{\frac{M_B}{M_A}}
$$

2. **Step 2 to Step $n$:** If this effused mixture is collected and allowed to effuse again into a third container, and the process is repeated for $n$ steps, each step multiplies the molar ratio by $\sqrt{\frac{M_B}{M_A}}$:

$$
\frac{n_A^n}{n_B^n} = \frac{n_A}{n_B} \left(\frac{M_B}{M_A}\right)^{n/2}
$$

The **enrichment factor ($f$)** is defined as the ratio of the final molar ratio in the mixture (after the $n^{\text{th}}$ step) to the initial molar ratio of the mixture:

$$
f = \frac{\left(\frac{n_A^n}{n_B^n}\right)}{\left(\frac{n_A}{n_B}\right)} = \left(\frac{M_B}{M_A}\right)^{n/2}
$$

After many steps, the final container becomes significantly enriched in the lighter gas.

```mermaid
flowchart LR
    C1["Container 1: n_A, n_B"] -->|"Step 1 (ratio x sqrt(M_B/M_A))"| C2["Container 2: n'_A, n'_B"]
    C2 -->|"Step 2 (ratio x sqrt(M_B/M_A))"| C3["Container 3: n''_A, n''_B"]
    C3 -->|"Repeated up to Step n"| Cn["Final Container: n_A^n, n_B^n"]
```

---

## Worked Examples

### Example 1: Comparing Effusion Volumes of $\text{He}$ and $\text{CH}_4$

$32\text{ mL}$ of $\text{He}$ effuses through a fine orifice in $1\text{ minute}$. What volume of $\text{CH}_4$ will diffuse in $1\text{ minute}$ under similar conditions?

**Idea / Strategy:** Both gases effuse under similar conditions of $P$ and $T$ for the same time ($t = 1\text{ min}$). Express rate as $r = \frac{V}{t}$ and apply $\frac{r_1}{r_2} = \sqrt{\frac{M_2}{M_1}}$.

**Step 1: Identify molar masses.**
- $M_{\text{He}} = 4\text{ g mol}^{-1}$
- $M_{\text{CH}_4} = 12 + 4(1) = 16\text{ g mol}^{-1}$

**Step 2: Apply Graham's Law for equal time.**
Since $r = \frac{V}{t}$ and $t$ is the same for both gases:

$$
\frac{V_{\text{CH}_4}}{V_{\text{He}}} = \sqrt{\frac{M_{\text{He}}}{M_{\text{CH}_4}}}
$$

**Step 3: Substitute values and solve.**

$$
\frac{V_{\text{CH}_4}}{32} = \sqrt{\frac{4}{16}} = \sqrt{\frac{1}{4}} = \frac{1}{2}
$$

$$
V_{\text{CH}_4} = \frac{1}{2} \times 32 = 16\text{ mL}
$$

**Answer:** $16\text{ mL}$ of $\text{CH}_4$ will diffuse in $1\text{ minute}$.

---

### Example 2: Diffusion of $\text{Ne}$ vs. $\text{SO}_3$ Over Different Times

$20\text{ dm}^3$ of $\text{Ne}$ diffuse through a porous partition in $60\text{ seconds}$. What volume of $\text{SO}_3$ will diffuse under similar conditions in $30\text{ seconds}$? (Atomic weights: $\text{Ne} = 20$, $\text{S} = 32$, $\text{O} = 16$)

**Idea / Strategy:** Here the times are different ($60\text{ s}$ vs. $30\text{ s}$), so we must write each rate explicitly as $r = \frac{V}{t}$ before applying Graham's Law.

**Step 1: Calculate molar masses.**
- $M_{\text{Ne}} = 20\text{ g mol}^{-1}$
- $M_{\text{SO}_3} = 32 + 3(16) = 80\text{ g mol}^{-1}$

**Step 2: Set up Graham's Law with $r = \frac{V}{t}$.**

$$
\frac{r_{\text{Ne}}}{r_{\text{SO}_3}} = \sqrt{\frac{M_{\text{SO}_3}}{M_{\text{Ne}}}}
$$

$$
\frac{V_{\text{Ne}} / t_{\text{Ne}}}{V_{\text{SO}_3} / t_{\text{SO}_3}} = \sqrt{\frac{M_{\text{SO}_3}}{M_{\text{Ne}}}}
$$

**Step 3: Solve for $V_{\text{SO}_3}$.**

$$
V_{\text{SO}_3} = \frac{V_{\text{Ne}} \times t_{\text{SO}_3}}{t_{\text{Ne}}} \times \sqrt{\frac{M_{\text{Ne}}}{M_{\text{SO}_3}}}
$$

$$
V_{\text{SO}_3} = \frac{20 \times 30}{60} \times \sqrt{\frac{20}{80}} = 10 \times \sqrt{\frac{1}{4}} = 10 \times \frac{1}{2} = 5\text{ dm}^3
$$

**Answer:** $5\text{ dm}^3$ of $\text{SO}_3$ will diffuse in $30\text{ seconds}$.

---

### Example 3: Degree of Dissociation of $\text{Cl}_2$ from Effusion Data

At $1200^\circ\text{C}$, a mixture of $\text{Cl}_2$ and $\text{Cl}$ atoms (both in the gaseous state) effuses $1.16$ times as fast as krypton ($\text{Kr}$) effuses under identical conditions. Calculate the fraction (and percentage) of chlorine molecules dissociated into atoms. ($M(\text{Kr}) = 83.8\text{ g mol}^{-1}$)

**Idea / Strategy:** First use the effusion rate ratio to find the average molar mass ($M_{\text{av}}$) of the partially dissociated $\text{Cl}_2 / \text{Cl}$ mixture. Then relate $M_{\text{av}}$ to the degree of dissociation $x$.

**Step 1: Find the average molar mass $M_{\text{av}}$ of the mixture.**

$$
\frac{r_{\text{mix}}}{r_{\text{Kr}}} = 1.16 = \sqrt{\frac{M(\text{Kr})}{M_{\text{av}}}} = \sqrt{\frac{83.8}{M_{\text{av}}}}
$$

Squaring both sides:

$$
M_{\text{av}} = \frac{83.8}{(1.16)^2} = \frac{83.8}{1.3456} \approx 62.28\text{ g mol}^{-1}
$$

**Step 2: Set up the dissociation stoichiometry for $1\text{ mol}$ of $\text{Cl}_2$.**

$$
\text{Cl}_2(g) \rightleftharpoons 2\text{Cl}(g)
$$

| Species | Initial Moles | Moles After Dissociation |
| :--- | :--- | :--- |
| $\text{Cl}_2$ | $1$ | $1 - x$ |
| $\text{Cl}$ | $0$ | $2x$ |

Total moles after dissociation $= (1 - x) + 2x = 1 + x$.

**Step 3: Express $M_{\text{av}}$ in terms of $x$ and solve.**
Using $M(\text{Cl}_2) = 71\text{ g mol}^{-1}$ and $M(\text{Cl}) = 35.5\text{ g mol}^{-1}$:

$$
M_{\text{av}} = \frac{(1 - x) \times 71 + 2x \times 35.5}{1 + x} = 62.28
$$

Notice that $(1 - x) \times 71 + 71x = 71$, so:

$$
\frac{71}{1 + x} = 62.28
$$

$$
1 + x = \frac{71}{62.28} \approx 1.14 \implies x = 0.14
$$

**Answer:** The fraction of $\text{Cl}_2$ dissociated is $0.14$ (or $14\%$).

---

### Example 4: Effusion of a $\text{D}_2$ and $\text{H}_2$ Mixture into an Evacuated Bulb

A mixture containing $2\text{ moles}$ of $\text{D}_2$ and $4\text{ moles}$ of $\text{H}_2$ is taken inside a container connected to another empty container through a nozzle. The nozzle is opened for a certain time and then closed. The second bulb is found to contain $4\text{ g}$ of $\text{D}_2$. Find the percentage by moles of the lighter gas in the second container.

**Idea / Strategy:** Both gases effuse from the same container at the same temperature, so we use the mixture form of Graham's Law: $\frac{r_{\text{H}_2}}{r_{\text{D}_2}} = \frac{n_{\text{H}_2}}{n_{\text{D}_2}}\sqrt{\frac{M_{\text{D}_2}}{M_{\text{H}_2}}}$. Since both effuse for the same time $t$, the ratio of rates equals the ratio of moles collected in the second bulb.

**Step 1: Identify molar masses and moles of $\text{D}_2$ collected.**
- $M_{\text{H}_2} = 2\text{ g mol}^{-1}$ (lighter gas)
- $M_{\text{D}_2} = 4\text{ g mol}^{-1}$
- Moles of $\text{D}_2$ in second bulb:

$$
n'_{\text{D}_2} = \frac{4\text{ g}}{4\text{ g mol}^{-1}} = 1\text{ mol}
$$

**Step 2: Apply Graham's Law for a gas mixture.**

$$
\frac{r_{\text{H}_2}}{r_{\text{D}_2}} = \frac{n_{\text{H}_2}}{n_{\text{D}_2}} \sqrt{\frac{M_{\text{D}_2}}{M_{\text{H}_2}}} = \frac{n'_{\text{H}_2} / t}{n'_{\text{D}_2} / t} = \frac{n'_{\text{H}_2}}{n'_{\text{D}_2}}
$$

**Step 3: Substitute values to find $n'_{\text{H}_2}$.**

$$
\frac{n'_{\text{H}_2}}{1} = \frac{4}{2} \sqrt{\frac{4}{2}} = 2\sqrt{2}
$$

$$
n'_{\text{H}_2} = 2\sqrt{2} \approx 2 \times 1.414 = 2.828\text{ mol}
$$

**Step 4: Calculate the mole percentage of $\text{H}_2$ in the second container.**

$$
(\%\text{ mole of }\text{H}_2)_{\text{II}} = \frac{n'_{\text{H}_2}}{n'_{\text{H}_2} + n'_{\text{D}_2}} \times 100 = \frac{2\sqrt{2}}{2\sqrt{2} + 1} \times 100 = \frac{2.828}{3.828} \times 100 \approx 73.87\%
$$

**Answer:** The lighter gas ($\text{H}_2$) makes up $73.87\%$ by moles in the second container.

---

### Example 5: Kinetic Energy Explanation for Slower Effusion of Heavier Gases

Why does a heavier gas in a gas mixture effuse at a slower rate than a lighter gas?

**Idea / Strategy:** Connect effusion rate to molecular speed via average translational kinetic energy at a given temperature.

**Step 1: Compare average kinetic energies.**
In a gas mixture, all components are at the same absolute temperature $T$. By Maxwell's Generalisation, the average translational kinetic energy per mole of each gas is identical:

$$
\frac{1}{2} M u^2 = \frac{3}{2} RT
$$

**Step 2: Relate mass to speed.**
Rearranging for speed gives $u \propto \frac{1}{\sqrt{M}}$. Because the heavier gas has a larger molar mass $M$, its molecules must move at a smaller average speed $u$ to maintain the same $\frac{3}{2}RT$ kinetic energy.

**Answer:** Since all gases in a mixture have the same average kinetic energy ($\frac{1}{2}mv^2 = \frac{3}{2}kT$ per molecule, or $\frac{3}{2}RT$ per mole), the heavier gas has a smaller molecular speed and therefore effuses more slowly.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Graham's Law (constant $P, T$) | $\frac{r_1}{r_2} = \sqrt{\frac{d_2}{d_1}} = \sqrt{\frac{M_2}{M_1}} = \sqrt{\frac{\text{VD}_2}{\text{VD}_1}}$ | $r$: rate; $d$: density; $M$: molar mass ($\text{g mol}^{-1}$); $\text{VD}$: vapour density |
| Graham's Law (same $T$, different $P$) | $\frac{r_1}{r_2} = \frac{P_1}{P_2}\sqrt{\frac{M_2}{M_1}}$ | $P_1, P_2$: pressures of gases $1$ and $2$ |
| Graham's Law (same container mixture) | $\frac{r_1}{r_2} = \frac{n_1}{n_2}\sqrt{\frac{M_2}{M_1}}$ | $n_1, n_2$: moles of gases $1$ and $2$ in the same container |
| Rate expressions | $r = \frac{V}{t} = \frac{n}{t} = \frac{\Delta P}{t} = \frac{l}{t}$ | $V$: volume; $n$: moles; $\Delta P$: pressure drop; $l$: tube distance; $t$: time |
| Enrichment factor ($n$ steps) | $f = \frac{n_A^n / n_B^n}{n_A / n_B} = \left(\frac{M_B}{M_A}\right)^{n/2}$ | $f$: enrichment factor after $n$ effusion steps ($M_B > M_A$) |

---

## Common Mistakes and JEE Traps

1. **Ignoring unequal pressures or mole ratios in a mixture:**
   - **Wrong:** Using $\frac{r_1}{r_2} = \sqrt{\frac{M_2}{M_1}}$ when two gases are at different pressures or have different numbers of moles in the same container.
   - **Right:** Always include the pressure factor $\frac{P_1}{P_2}$ (or mole factor $\frac{n_1}{n_2}$ for a mixture in the same container): $\frac{r_1}{r_2} = \frac{n_1}{n_2}\sqrt{\frac{M_2}{M_1}}$.

2. **Confusing rate ($r$) with time taken ($t$):**
   - **Wrong:** Writing $\frac{t_1}{t_2} = \sqrt{\frac{M_2}{M_1}}$ for equal volumes diffused.
   - **Right:** Rate is inversely proportional to time for a fixed volume ($r = \frac{V}{t}$), so $\frac{r_1}{r_2} = \frac{t_2}{t_1} = \sqrt{\frac{M_2}{M_1}}$, meaning the heavier gas takes **more** time: $\frac{t_1}{t_2} = \sqrt{\frac{M_1}{M_2}}$.

3. **Using mass ratio instead of mole ratio in rate expressions:**
   - **Wrong:** Setting $\frac{r_1}{r_2} = \frac{w_1 / t}{w_2 / t}$ when equating to $\sqrt{\frac{M_2}{M_1}}$.
   - **Right:** Rate in Graham's Law is measured in **moles** (or volume at constant $P, T$) per unit time, not mass per unit time. Always convert mass $w$ to moles $n = \frac{w}{M}$ first.

---

## Quick Check (Try It Yourself)

**Question 1:** Under identical conditions of temperature and pressure, how many times faster does $\text{H}_2$ ($M = 2\text{ g mol}^{-1}$) effuse compared to $\text{O}_2$ ($M = 32\text{ g mol}^{-1}$)?

<details>
<summary>Show Answer & Explanation</summary>

Using Graham's Law at constant $P$ and $T$:

$$\frac{r_{\text{H}_2}}{r_{\text{O}_2}} = \sqrt{\frac{M_{\text{O}_2}}{M_{\text{H}_2}}} = \sqrt{\frac{32}{2}} = \sqrt{16} = 4$$

Hydrogen effuses **$4$ times faster** than oxygen.

</details>

**Question 2:** A gas $X$ diffuses through a pinhole in $20\text{ s}$, whereas an equal volume of $\text{CH}_4$ ($M = 16\text{ g mol}^{-1}$) diffuses under identical conditions in $10\text{ s}$. What is the molar mass of gas $X$?

<details>
<summary>Show Answer & Explanation</summary>

For equal volumes diffused ($V_X = V_{\text{CH}_4}$):

$$\frac{r_{\text{CH}_4}}{r_X} = \frac{t_X}{t_{\text{CH}_4}} = \sqrt{\frac{M_X}{M_{\text{CH}_4}}}$$

Substitute the given values:

$$\frac{20}{10} = \sqrt{\frac{M_X}{16}} \implies 2 = \sqrt{\frac{M_X}{16}}$$

Squaring both sides gives $4 = \frac{M_X}{16}$, so $M_X = 64\text{ g mol}^{-1}$.

</details>

**Question 3:** A container holds an equimolar mixture ($n_1 = n_2$) of $\text{He}$ ($M = 4\text{ g mol}^{-1}$) and $\text{SO}_2$ ($M = 64\text{ g mol}^{-1}$). What is the molar ratio of $\text{He}$ to $\text{SO}_2$ in the gas that initially effuses out?

<details>
<summary>Show Answer & Explanation</summary>

For a mixture in the same container at the same temperature, $\frac{r_1}{r_2} = \frac{n_1}{n_2}\sqrt{\frac{M_2}{M_1}}$. Since $n_{\text{He}} = n_{\text{SO}_2}$:

$$\frac{n'_{\text{He}}}{n'_{\text{SO}_2}} = \frac{r_{\text{He}}}{r_{\text{SO}_2}} = 1 \times \sqrt{\frac{64}{4}} = \sqrt{16} = 4$$

The initial effusing mixture has a molar ratio of **$4 : 1$** ($\text{He} : \text{SO}_2$).

</details>

