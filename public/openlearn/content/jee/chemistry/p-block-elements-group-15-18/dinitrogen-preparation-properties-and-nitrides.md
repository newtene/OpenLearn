# Dinitrogen Preparation Properties and Nitrides

## Introduction

Every breath you take is nearly four-fifths dinitrogen ($\text{N}_2$), yet your lungs send almost all of it right back out untouched. At room temperature, $\text{N}_2$ behaves like an aloof bystander so unreactive that chemists pump it into steel furnaces and food packages simply to keep oxygen away. Yet the very same element forms the backbone of fertilizers, explosives, and ultra-hard industrial ceramics once you give it enough energy to break its grip.

Think of a $\text{N}_2$ molecule like two people locked in a triple handshake: one firm grip straight down the middle and two extra grips above and below. Pulling them apart at room temperature is nearly impossible, which is why nitrogen gas stays quiet in the air around us. Turn up the temperature, add a metal or a catalyst, or cool air down until it turns liquid, and suddenly you can separate, capture, and transform nitrogen into ammonia, fertilizers, and metal nitrides.

Before diving in, it helps to be comfortable with basic chemical equations, oxidation states, and the idea of covalent bond enthalpy (the energy required to break a bond).

---

## How Dinitrogen Is Prepared

Chemists and engineers prepare dinitrogen in different ways depending on how much gas they need and how pure it must be. A factory needs tonnes of $\text{N}_2$ per day, a school lab needs a single jar, and a research experiment may need gas with zero impurities.

```mermaid
flowchart TD
    A[Dinitrogen Preparation] --> B[Commercial Scale]
    A --> C[Laboratory Scale]
    A --> D[Ultra-Pure N2]
    A --> E[Other Chemical Routes]
    B --> B1[Liquefaction and fractional distillation of air]
    C --> C1[NH4Cl + NaNO2 with K2Cr2O7 in H2SO4 scrubber]
    C --> C2[Thermal decomposition of ammonium dichromate]
    D --> D1[Thermal decomposition of BaN32 or NaN3]
    E --> E1[Oxidation of NH3 by NaOCl, CaOCl2, Br2, Cl2]
    E --> E2[Reduction of NO over red-hot Cu]
```

### Commercial Preparation: Fractional Distillation of Liquid Air

On an industrial scale, the cheapest source of nitrogen is the atmosphere itself. Because air is a physical mixture of gases mainly nitrogen and oxygen we can separate them without any chemical reaction by cooling air until it liquefies and then gently warming it up.

The key physical difference is their boiling points. Liquid dinitrogen boils at $77.2\text{ K}$, whereas liquid dioxygen boils at $90\text{ K}$. When liquid air is warmed in a fractionating column, the lower-boiling liquid dinitrogen ($77.2\text{ K}$) vaporizes and distils out first, leaving liquid dioxygen ($90\text{ K}$) behind.

### Laboratory Preparations

In the laboratory, two classic reactions produce steady streams of dinitrogen gas.

The first method warms an aqueous solution of ammonium chloride ($\text{NH}_4\text{Cl}$) with sodium nitrite ($\text{NaNO}_2$). Notice how the ammonium nitrogen (oxidation state $-3$) and the nitrite nitrogen (oxidation state $+3$) meet in the middle to form elemental $\text{N}_2$ (oxidation state $0$):

$$
\text{NH}_4\text{Cl(aq)} + \text{NaNO}_2\text{(aq)} \rightarrow \text{N}_2\text{(g)} + 2\text{H}_2\text{O(l)} + \text{NaCl(aq)}
$$

In practice, small amounts of nitric oxide ($\text{NO}$) and nitric acid ($\text{HNO}_3$) form as unwanted side products. To clean the gas, it is bubbled through aqueous sulphuric acid ($\text{H}_2\text{SO}_4$) containing potassium dichromate ($\text{K}_2\text{Cr}_2\text{O}_7$), which removes these $\text{NO}$ and $\text{HNO}_3$ impurities.

The second laboratory method is the thermal decomposition of orange ammonium dichromate crystals, $(\text{NH}_4)_2\text{Cr}_2\text{O}_7$. Heating triggers a dramatic self-sustaining reaction that leaves behind green chromium(III) oxide ($\text{Cr}_2\text{O}_3$), steam, and dinitrogen gas:

$$
(\text{NH}_4)_2\text{Cr}_2\text{O}_7 \xrightarrow{\text{Heat}} \text{N}_2 + 4\text{H}_2\text{O} + \text{Cr}_2\text{O}_3
$$

### Ultra-Pure Dinitrogen from Azides

When even trace impurities from aqueous solutions cannot be tolerated, chemists turn to solid metal azides. Heating barium azide, $\text{Ba}(\text{N}_3)_2$, or sodium azide, $\text{NaN}_3$ (at $300\,^\circ\text{C}$), breaks the azide ion cleanly into the pure metal and very pure dinitrogen gas:

$$
\text{Ba}(\text{N}_3)_2 \xrightarrow{\Delta} \text{Ba} + 3\text{N}_2
$$

$$
2\text{NaN}_3 \xrightarrow{300\,^\circ\text{C}} 2\text{Na} + 3\text{N}_2
$$

Because the metal stays behind as a non-volatile solid/liquid residue, the escaping $\text{N}_2$ gas is exceptionally pure.

### Other Chemical Preparations

Several oxidizing agents strip hydrogen from ammonia ($\text{NH}_3$) to release dinitrogen, and hot copper can strip oxygen from nitric oxide ($\text{NO}$). Before looking at the equations, notice the common pattern: ammonia acts as a reducing agent (nitrogen goes from $-3$ to $0$), while hypohalites or halogens act as oxidizers.

1. **With sodium hypochlorite ($\text{NaOCl}$):**

$$
2\text{NH}_3 + 3\text{NaOCl} \rightarrow \text{N}_2 + 3\text{NaCl} + 3\text{H}_2\text{O}
$$

2. **With calcium hypochlorite / bleaching powder ($\text{Ca}(\text{OCl})_2$):**

$$
2\text{NH}_3 + 3\text{Ca}(\text{OCl})_2 \rightarrow 2\text{N}_2 + 3\text{CaCl}_2 + 6\text{H}_2\text{O}
$$

3. **With bromine ($\text{Br}_2$):**

$$
8\text{NH}_3 + 3\text{Br}_2 \rightarrow \text{N}_2 + 6\text{NH}_4\text{Br}
$$

4. **Passing chlorine ($\text{Cl}_2$) into liquid ammonia:**
When $\text{Cl}_2$ is bubbled into excess liquid $\text{NH}_3$, the reaction proceeds in two steps first forming $\text{N}_2$ and $\text{HCl}$, and then excess $\text{NH}_3$ neutralizes the $\text{HCl}$ to form $\text{NH}_4\text{Cl}$:

$$
3\text{Cl}_2 + 2\text{NH}_3\text{(l)} \rightarrow \text{N}_2 + 6\text{HCl}
$$

$$
6\text{NH}_3 + 6\text{HCl} \rightarrow 6\text{NH}_4\text{Cl}
$$

Adding these two steps gives the overall balanced equation:

$$
3\text{Cl}_2 + 8\text{NH}_3 \rightarrow \text{N}_2 + 6\text{NH}_4\text{Cl}
$$

There is a critical safety condition here: the concentration of $\text{NH}_3$ must never drop below a particular limit. If $\text{NH}_3$ runs low (so $\text{Cl}_2$ is in excess), chlorine reacts instead to form nitrogen trichloride ($\text{NCl}_3$), which is tremendously explosive:

$$
3\text{Cl}_2 + \text{NH}_3 \rightarrow \text{NCl}_3 + 3\text{HCl}
$$

5. **Passing nitric oxide ($\text{NO}$) over red, overheated copper:**
Hot metallic copper reduces $\text{NO}$ to $\text{N}_2$, turning from red copper into black copper(II) oxide ($\text{CuO}$):

$$
2\text{NO} + 2\text{Cu} \rightarrow 2\text{CuO} + \text{N}_2
$$

| Method | Reactants / Source | Key Condition or Impurity Control | Main By-products |
| :--- | :--- | :--- | :--- |
| Commercial | Liquid air | Fractional distillation; $\text{N}_2$ b.p. $77.2\text{ K}$ distils before $\text{O}_2$ b.p. $90\text{ K}$ | Liquid $\text{O}_2$ |
| Laboratory (1) | $\text{NH}_4\text{Cl(aq)} + \text{NaNO}_2\text{(aq)}$ | Scrub $\text{NO}$ and $\text{HNO}_3$ using aq. $\text{H}_2\text{SO}_4$ + $\text{K}_2\text{Cr}_2\text{O}_7$ | $\text{NaCl}$, $\text{H}_2\text{O}$ |
| Laboratory (2) | $(\text{NH}_4)_2\text{Cr}_2\text{O}_7$ | Thermal decomposition (heating) | $\text{Cr}_2\text{O}_3$, $\text{H}_2\text{O}$ |
| Ultra-pure | $\text{Ba}(\text{N}_3)_2$ or $\text{NaN}_3$ | Thermal decomposition ($\text{NaN}_3$ at $300\,^\circ\text{C}$) | $\text{Ba}$ or $\text{Na}$ |
| $\text{NH}_3$ + $\text{Cl}_2$ | $\text{Cl}_2$ into liquid $\text{NH}_3$ | Keep $\text{NH}_3$ concentration high to avoid explosive $\text{NCl}_3$ | $\text{NH}_4\text{Cl}$ |

---

## Physical Properties and Why Dinitrogen Is Inert

Dinitrogen is a colourless, odourless, tasteless, and non-toxic gas. Because $\text{N}_2$ molecules are nonpolar and have weak intermolecular forces, dinitrogen has low freezing and boiling points (boiling point $77.2\text{ K}$). Nitrogen has two stable isotopes: $^{14}\text{N}$ and $^{15}\text{N}$.

![Lewis structure of the dinitrogen molecule showing a nitrogen-nitrogen triple bond and one lone pair on each nitrogen atom](assets/dinitrogen-triple-bond.webp)
*Figure: Lewis structure of dinitrogen (N2), illustrating the strong triple bond and lone pairs responsible for its room-temperature inertness.*

In water, dinitrogen has very low solubility: only $23.2\text{ cm}^3$ of $\text{N}_2$ dissolves per litre of water at $273\text{ K}$ and $1\text{ bar}$ pressure.

### Example 1: Why Dinitrogen Is Inert at Room Temperature

**Idea / Strategy:** Chemical reactivity depends on how easily existing bonds in the reactant molecules can be broken. Examine the bonding and bond enthalpy inside a single $\text{N}_2$ molecule.

Each nitrogen atom has $5$ valence electrons. To complete their octets, two nitrogen atoms share three pairs of electrons, forming a triple covalent bond ($\text{N}\equiv\text{N}$) made of one $\sigma$ bond and two $\pi$ bonds, with one lone pair on each atom.

The bond dissociation enthalpy of the $\text{N}\equiv\text{N}$ triple bond is extremely high:

$$
\Delta_{\text{diss}}H^\circ(\text{N}\equiv\text{N}) = 941.4\text{ kJ mol}^{-1}
$$

At room temperature (around $298\text{ K}$), thermal collisions between molecules do not supply anywhere near $941.4\text{ kJ mol}^{-1}$ of energy to break or weaken this triple bond. Therefore, dinitrogen is chemically inert at room temperature. When the temperature is raised significantly, molecular collisions become much more energetic, so reactivity increases rapidly.

---

## Chemical Reactions of Dinitrogen

Once you supply enough thermal energy or use a suitable catalyst, dinitrogen reacts with active metals, hydrogen, dioxygen, and calcium carbide.

### Reaction with Metals

At higher temperatures, dinitrogen combines directly with electropositive metals to form predominantly ionic nitrides (where nitrogen is in the $-3$ oxidation state as the nitride ion $\text{N}^{3-}$). With lithium and magnesium:

$$
6\text{Li} + \text{N}_2 \xrightarrow{\text{Heat}} 2\text{Li}_3\text{N}
$$

$$
3\text{Mg} + \text{N}_2 \xrightarrow{\text{Heat}} \text{Mg}_3\text{N}_2
$$

### Reaction with Hydrogen (Haber's Process)

Dinitrogen combines with dihydrogen at about $773\text{ K}$ (and roughly $200\text{ atm}$, or $200 \times 10^5\text{ Pa}$) in the presence of a catalyst iron oxide mixed with small amounts of $\text{K}_2\text{O}$ and $\text{Al}_2\text{O}_3$ to manufacture ammonia:

![Process flow diagram of the Haber-Bosch process for synthesizing ammonia from dinitrogen and hydrogen](assets/haber-process.webp)
*Figure: Flow diagram of the Haber-Bosch process converting dinitrogen and hydrogen into ammonia over an iron-based catalyst.*

$$
\text{N}_2\text{(g)} + 3\text{H}_2\text{(g)} \xrightarrow{773\text{ K},\text{ catalyst}} 2\text{NH}_3\text{(g)}, \quad \Delta_f H^\circ = -46.1\text{ kJ mol}^{-1}
$$

### Reaction with Dioxygen

Oxygen and nitrogen coexist peacefully in the air at room temperature, and even in a normal flame. Dinitrogen combines with dioxygen only at very high temperatures (around $2000\text{ K}$) to form nitric oxide ($\text{NO}$):

$$
\text{N}_2\text{(g)} + \text{O}_2\text{(g)} \xrightarrow{\text{Heat } (\sim 2000\text{ K})} 2\text{NO(g)}
$$

### Absorption on Calcium Carbide (Nitrolim Formation and Hydrolysis)

When dinitrogen is passed over heated calcium carbide ($\text{CaC}_2$) at around $1000\text{--}1100\,^\circ\text{C}$, it is absorbed to form a grey-black mixture of calcium cyanamide ($\text{CaNCN}$) and carbon ($\text{C}$), commercially called **nitrolim**:

$$
\text{CaC}_2 + \text{N}_2 \xrightarrow{1100\,^\circ\text{C}} \text{CaNCN} + \text{C}
$$

Inside $\text{CaNCN}$, the cyanamide ion ($\text{NCN}^{2-}$) is stabilized by resonance between two structures:

$$
[\text{N}-\text{C}\equiv\text{N}]^{2-} \longleftrightarrow [\text{N}=\text{C}=\text{N}]^{2-}
$$

Nitrolim is a very good slow-release nitrogenous fertilizer. In moist soil, it slowly hydrolyzes with water passing through **urea** ($\text{NH}_2\text{--CO--NH}_2$) as an intermediate to ultimately yield calcium carbonate and ammonia:

$$
(\text{CaNCN} + \text{C}) + 3\text{H}_2\text{O} \rightarrow \text{CaCO}_3 + 2\text{NH}_3 + \text{C}
$$

### Example 2: Avoiding Explosive $\text{NCl}_3$ in the Ammonia–Chlorine Reaction

**Idea / Strategy:** Compare the stoichiometric $\text{NH}_3 : \text{Cl}_2$ mole ratio in the safe reaction versus the explosive side reaction to see why excess ammonia is mandatory.

In the desired reaction with excess liquid ammonia, $3\text{ moles}$ of $\text{Cl}_2$ require $8\text{ moles}$ of $\text{NH}_3$:

$$
3\text{Cl}_2 + 8\text{NH}_3 \rightarrow \text{N}_2 + 6\text{NH}_4\text{Cl}
$$

That is a mole ratio of:

$$
\frac{n(\text{NH}_3)}{n(\text{Cl}_2)} = \frac{8}{3} \approx 2.67
$$

If the concentration of $\text{NH}_3$ drops too low so that $\text{Cl}_2$ is in excess, the mole ratio flips to $1 : 3$ ($\frac{n(\text{NH}_3)}{n(\text{Cl}_2)} = \frac{1}{3} \approx 0.33$), and chlorine substitutes all three hydrogens on ammonia to form tremendously explosive $\text{NCl}_3$:

$$
3\text{Cl}_2 + \text{NH}_3 \rightarrow \text{NCl}_3 + 3\text{HCl}
$$

Therefore, keeping $\text{NH}_3$ in large excess ensures that any $\text{HCl}$ formed is immediately neutralized to $\text{NH}_4\text{Cl}$ and prevents $\text{Cl}_2$ from attacking $\text{NH}_3$ to form $\text{NCl}_3$.

---

## Types of Nitrides

When nitrogen combines with other elements, the resulting binary compounds are called **nitrides**. Depending on the electronegativity and atomic size of the partner element, nitrides fall into three distinct classes: ionic (salt-like), covalent, and interstitial.

| Type of Nitride | Bonding Nature | Typical Partner Elements | Examples |
| :--- | :--- | :--- | :--- |
| Salt-like / Ionic | Electrostatic attraction between metal cations and $\text{N}^{3-}$ | Alkali metals ($\text{Li}$, $\text{Na}$, $\text{K}$) and alkaline earth metals ($\text{Be}$, $\text{Mg}$, $\text{Ca}$) | $\text{Li}_3\text{N}$, $\text{Na}_3\text{N}$, $\text{K}_3\text{N}$, $\text{Ca}_3\text{N}_2$, $\text{Mg}_3\text{N}_2$, $\text{Be}_3\text{N}_2$ |
| Covalent | Shared electron-pair covalent networks | Group 13 and Group 14 non-metals / metalloids | $\text{AlN}$, $\text{BN}$, $\text{Si}_3\text{N}_4$, $\text{Ge}_3\text{N}_4$, $\text{Sn}_3\text{N}_4$ |
| Interstitial | Small $\text{N}$ atoms trapped in metal lattice voids | Early transition metals / lanthanum ($\text{Sc}$, $\text{Ti}$, $\text{Zr}$, $\text{Hf}$, $\text{La}$) | $\text{MN}$ ($\text{ScN}$, $\text{TiN}$, $\text{ZrN}$, $\text{HfN}$, $\text{LaN}$) |

### Example 3: Deriving the Formula $\text{MN}$ of an Interstitial Nitride

**Idea / Strategy:** Count the number of metal atoms ($\text{M}$) and octahedral voids per unit cell in a close-packed metal lattice (HCP or FCC).

In interstitial nitrides such as $\text{TiN}$ or $\text{ZrN}$, the metal atoms $\text{M}$ ($\text{Sc}, \text{Ti}, \text{Zr}, \text{Hf}, \text{La}$) pack together in a hexagonal close-packed (HCP) or face-centred cubic (FCC) crystal lattice.

1. Let $Z$ be the number of metal atoms ($\text{M}$) per unit cell.
2. In both HCP and FCC close-packed lattices, the number of octahedral voids per unit cell is exactly equal to the number of metal atoms per unit cell:

$$
\text{Number of octahedral voids per unit cell} = Z
$$

3. In these interstitial nitrides, all the octahedral voids are occupied by nitrogen atoms ($\text{N}$). Therefore, the number of nitrogen atoms per unit cell is also $Z$.
4. Taking the ratio of metal atoms to nitrogen atoms in the unit cell gives:

$$
\text{M} : \text{N} = Z : Z = 1 : 1
$$

Hence, the empirical formula of the interstitial nitride is $\text{MN}$.

---

## Uses of Dinitrogen

Dinitrogen's dual personality inert at low temperatures, reactive at high temperatures makes it indispensable in both industry and medicine:

1. **Chemical manufacturing:** Its main use is in the manufacture of ammonia (Haber's process) and other industrial nitrogen-containing chemicals such as calcium cyanamide ($\text{CaNCN}$).
2. **Inert atmosphere:** It is used wherever an oxygen-free, non-reactive atmosphere is required for example, in the iron and steel industry and as an inert diluent for reactive chemicals.
3. **Refrigerant and cryosurgery:** Because liquid dinitrogen boils at $77.2\text{ K}$, it is used as a refrigerant to preserve biological materials and food items, and in cryosurgery (using extreme cold to destroy abnormal tissue).

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Boiling point of liquid $\text{N}_2$ | $T_b(\text{N}_2) = 77.2\text{ K}$ | Distils before liquid $\text{O}_2$ ($90\text{ K}$) in fractional distillation of air |
| Solubility of $\text{N}_2$ in water | $23.2\text{ cm}^3\text{ L}^{-1}$ | Volume of $\text{N}_2$ dissolved per litre of water at $273\text{ K}$ and $1\text{ bar}$ |
| $\text{N}\equiv\text{N}$ bond enthalpy | $\Delta_{\text{diss}}H^\circ = 941.4\text{ kJ mol}^{-1}$ | High triple-bond energy causing inertness at room temperature |
| Enthalpy of formation of $\text{NH}_3$ | $\Delta_f H^\circ = -46.1\text{ kJ mol}^{-1}$ | Heat released per mole of $\text{NH}_3$ formed in Haber's process ($773\text{ K}$) |
| Interstitial nitride stoichiometry | $\text{M} : \text{N} = Z : Z \Rightarrow \text{MN}$ | $Z$ metal atoms and $Z$ occupied octahedral voids per HCP/FCC unit cell |

---

## Common Mistakes and JEE Traps

1. **Confusing laboratory $\text{N}_2$ with ultra-pure $\text{N}_2$:**
   - **Wrong:** Heating $\text{NH}_4\text{Cl}$ and $\text{NaNO}_2$ gives ultra-pure $\text{N}_2$ directly.
   - **Right:** $\text{NH}_4\text{Cl} + \text{NaNO}_2$ produces $\text{NO}$ and $\text{HNO}_3$ impurities that must be scrubbed with aqueous $\text{H}_2\text{SO}_4$ containing $\text{K}_2\text{Cr}_2\text{O}_7$; ultra-pure $\text{N}_2$ comes from the thermal decomposition of $\text{Ba}(\text{N}_3)_2$ or $\text{NaN}_3$.

2. **Forgetting the $\text{NH}_3$ concentration rule with $\text{Cl}_2$:**
   - **Wrong:** Passing $\text{Cl}_2$ into any aqueous or dilute $\text{NH}_3$ always gives $\text{N}_2$ and $\text{NH}_4\text{Cl}$.
   - **Right:** If $\text{NH}_3$ concentration drops too low ($\text{Cl}_2$ in excess), the reaction forms tremendously explosive $\text{NCl}_3$ instead of $\text{N}_2$.

3. **Mixing up boiling points during fractional distillation of air:**
   - **Wrong:** Liquid $\text{O}_2$ distils out first because $\text{O}_2$ is heavier.
   - **Right:** Liquid $\text{N}_2$ has the lower boiling point ($77.2\text{ K}$) compared to liquid $\text{O}_2$ ($90\text{ K}$), so $\text{N}_2$ distils out first.

4. **Misidentifying nitrolim's composition:**
   - **Wrong:** Nitrolim is pure $\text{CaNCN}$.
   - **Right:** Nitrolim is the mixture $\text{CaNCN} + \text{C}$ formed when $\text{N}_2$ reacts with $\text{CaC}_2$ at $1000\text{--}1100\,^\circ\text{C}$.

---

## Quick Check (Try It Yourself)

**Question 1:** When dinitrogen is prepared in the laboratory by warming $\text{NH}_4\text{Cl(aq)}$ with $\text{NaNO}_2\text{(aq)}$, which impurities are formed and how are they removed?

<details>
<summary>Show Answer & Explanation</summary>

Small amounts of $\text{NO}$ and $\text{HNO}_3$ are formed as impurities alongside $\text{N}_2$. They are removed by passing the gas through aqueous sulphuric acid ($\text{H}_2\text{SO}_4$) containing potassium dichromate ($\text{K}_2\text{Cr}_2\text{O}_7$).

</details>

**Question 2:** Write the balanced chemical equations for:
(a) Thermal decomposition of sodium azide at $300\,^\circ\text{C}$, and
(b) Reaction of calcium carbide with dinitrogen at $1100\,^\circ\text{C}$.

<details>
<summary>Show Answer & Explanation</summary>

(a) Thermal decomposition of sodium azide yields ultra-pure dinitrogen:

$$2\text{NaN}_3 \xrightarrow{300\,^\circ\text{C}} 2\text{Na} + 3\text{N}_2$$

(b) Calcium carbide absorbs dinitrogen to form nitrolim ($\text{CaNCN} + \text{C}$):

$$\text{CaC}_2 + \text{N}_2 \xrightarrow{1100\,^\circ\text{C}} \text{CaNCN} + \text{C}$$

</details>

**Question 3:** Classify the following nitrides as ionic, covalent, or interstitial: $\text{Be}_3\text{N}_2$, $\text{Si}_3\text{N}_4$, and $\text{TiN}$.

<details>
<summary>Show Answer & Explanation</summary>

- $\text{Be}_3\text{N}_2$ is an **ionic (salt-like)** nitride.
- $\text{Si}_3\text{N}_4$ is a **covalent** nitride.
- $\text{TiN}$ is an **interstitial** nitride (where $\text{N}$ atoms occupy all octahedral voids in the close-packed $\text{Ti}$ lattice).

</details>

