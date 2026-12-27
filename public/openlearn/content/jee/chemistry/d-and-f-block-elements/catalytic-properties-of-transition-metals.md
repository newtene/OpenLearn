# Catalytic Properties and Industrial Catalysts of Transition Elements

## Introduction

Have you ever wondered how modern industry produces millions of tonnes of fertilisers, plastics, and acids every year without waiting centuries for slow chemical reactions to finish? The secret lies in **transition metal catalysts**. Without catalysts like finely divided iron or vanadium(V) oxide, reactions such as ammonia synthesis or sulphuric acid production would be far too slow to sustain modern agriculture and manufacturing.

Think of a catalyst like a mountain tunnel. A hiker (the reactant molecules) trying to cross a tall mountain range (the activation energy barrier) needs a huge amount of energy to climb over the peak. A tunnel carved through the mountain provides an easier, lower-energy path from one side to the other. The starting altitude and the final destination do not change, but the journey becomes dramatically faster.

Before diving in, make sure you are comfortable with:
- Electronic configurations of $3d$ transition metals (involving $3d$ and $4s$ orbitals).
- Basic oxidation states and redox reactions (oxidation as loss of electrons, reduction as gain of electrons).
- The concept of activation energy ($E_a$) in chemical kinetics.

---

## Why Transition Metals Are Exceptional Catalysts

Transition metals and their compounds are widely known for their catalytic activity. This remarkable ability comes from two fundamental atomic features:

1. **Ability to adopt multiple oxidation states:** Because the $(n-1)d$ and $ns$ orbitals are close in energy, transition metals can easily gain or lose electrons, switching between different oxidation states during a reaction.
2. **Ability to form complexes:** Transition metal ions have comparatively small sizes, high ionic charges, and vacant $d$ orbitals available for bond formation, allowing them to bind temporarily with reactant molecules or ions to form intermediate complexes.

### How Solid-Surface Catalysts Work

Many industrial catalysts are **solids** that speed up reactions between gases or liquids a process known as heterogeneous catalysis. When reactant molecules approach the solid surface of a transition metal catalyst, they do not just bounce off. Instead, atoms on the catalyst surface form temporary chemical bonds with the reactant molecules.

![Schematic diagram of reactant molecules adsorbing onto a solid metal catalyst surface, weakening bonds, and forming product](assets/surface-catalysis-hydrogenation.webp)
*Figure: Reactant molecules adsorb onto the solid transition metal surface, weakening their internal bonds before reacting.*

In first-row ($3d$) transition metals, the surface atoms utilise both their **$3d$ and $4s$ electrons** to form these surface bonds. This surface bonding produces two critical effects:
- **Higher local concentration:** Reactant molecules are drawn onto and held at the catalyst surface, increasing their effective concentration right where the reaction happens.
- **Weakened reactant bonds:** Forming new bonds to the metal surface pulls electron density away from the internal bonds of the reactant molecules, weakening those bonds so they break more easily.

### Lowering the Activation Energy Barrier

Because the bonds inside the adsorbed reactant molecules are weakened and the molecules are held close together, far less energy is needed to rearrange them into products. In other words, the catalyst **lowers the activation energy** ($E_a$) of the reaction without altering the overall enthalpy change ($\Delta H$) between reactants and products. Classic industrial examples include vanadium(V) oxide ($\text{V}_2\text{O}_5$) in the Contact process, finely divided iron ($\text{Fe}$) in the Haber-Bosch process, and nickel ($\text{Ni}$) in catalytic hydrogenation.

![Potential energy diagram comparing uncatalysed and catalysed reaction pathways](content/jee/chemistry/chemical-kinetics/assets/catalyst-activation-energy.webp)
*Figure: A catalyst lowers the activation energy barrier while leaving the overall enthalpy change between reactants and products unchanged.*

---

## Homogeneous Catalysis via Variable Oxidation States

Transition metal ions dissolved in solution can also act as catalysts by cycling between two oxidation states. A classic textbook example is the reaction between iodide ions ($\text{I}^-$) and peroxydisulphate (persulphate) ions ($\text{S}_2\text{O}_8^{2-}$):

$$
2\text{I}^- + \text{S}_2\text{O}_8^{2-} \rightarrow \text{I}_2 + 2\text{SO}_4^{2-}
$$

Why is this reaction slow on its own? Both $\text{I}^-$ and $\text{S}_2\text{O}_8^{2-}$ carry negative charges, so they naturally repel each other in solution. Adding a small amount of iron(III) ions ($\text{Fe}^{3+}$) dramatically speeds up the reaction because the positively charged $\text{Fe}^{3+}$ attracts the negatively charged reactants and acts as an electron shuttle via $\text{Fe}^{3+}/\text{Fe}^{2+}$ redox cycling.

### Step-by-Step Mechanism of $\text{Fe}^{3+}$ Catalysis

Let us trace the two redox steps in detail:

### Step 1: Reduction of $\text{Fe}^{3+}$ by Iodide

First, $\text{Fe}^{3+}$ oxidises iodide ions ($\text{I}^-$) to iodine ($\text{I}_2$), while $\text{Fe}^{3+}$ itself is reduced to $\text{Fe}^{2+}$:

$$
2\text{Fe}^{3+} + 2\text{I}^- \rightarrow 2\text{Fe}^{2+} + \text{I}_2
$$

### Step 2: Regeneration of $\text{Fe}^{3+}$ by Persulphate

Next, the $\text{Fe}^{2+}$ formed in Step 1 reacts with peroxydisulphate ($\text{S}_2\text{O}_8^{2-}$), reducing it to sulphate ions ($\text{SO}_4^{2-}$) and regenerating $\text{Fe}^{3+}$:

$$
2\text{Fe}^{2+} + \text{S}_2\text{O}_8^{2-} \rightarrow 2\text{Fe}^{3+} + 2\text{SO}_4^{2-}
$$

Notice that when you add Step 1 and Step 2 together, $2\text{Fe}^{3+}$ and $2\text{Fe}^{2+}$ cancel out completely, leaving the exact overall equation while the $\text{Fe}^{3+}$ catalyst is ready to start another cycle.

```mermaid
flowchart LR
    A["Fe3+ (Catalyst)"] -->|"Oxidises 2I- to I2"| B["Fe2+ (Intermediate)"]
    B -->|"Reduces S2O8^2- to 2SO4^2-"| A
```

---

## Industrial Catalysts and Their Applications

### Industrial Catalysts in Action

Across chemical manufacturing, specific transition metals and their compounds are tailored to drive key industrial syntheses. The table below summarises the **14 essential catalysts** and their specific reactions and uses.

![Process flow diagram of the Haber-Bosch process for ammonia synthesis](content/jee/chemistry/p-block-elements-group-15-18/assets/haber-process.webp)
*Figure: Process flow diagram of the Haber-Bosch process, which uses promoted iron (Fe) as a catalyst to manufacture ammonia.*

| Catalyst | Process / Reaction | Industrial Use / Product |
| :--- | :--- | :--- |
| $\text{TiCl}_3$ | Ziegler-Natta catalysis | Production of polythene |
| $\text{V}_2\text{O}_5$ | Contact process: $\text{SO}_2 \rightarrow \text{SO}_3$ | Manufacture of $\text{H}_2\text{SO}_4$ |
| $\text{MnO}_2$ | Catalytic decomposition of $\text{KClO}_3$ | Preparation of $\text{O}_2$ gas |
| $\text{Fe}$ (promoted iron) | Haber-Bosch process: $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$ | Manufacture of $\text{NH}_3$ |
| $\text{FeCl}_3$ | Reaction of $\text{CS}_2$ and $\text{Cl}_2$ | Production of $\text{CCl}_4$ |
| $\text{PdCl}_2$ | Wacker process: $\text{C}_2\text{H}_4 + \text{H}_2\text{O} + \text{PdCl}_2 \rightarrow \text{CH}_3\text{CHO} + 2\text{HCl} + \text{Pd}$ | Production of acetaldehyde ($\text{CH}_3\text{CHO}$) |
| $\text{Pd}$ | Catalytic hydrogenation (e.g., phenol to cyclohexanone) | Hydrogenation of organic compounds |
| $\text{Pt}/\text{PtO}$ | Adams catalyst | Reduction reactions |
| $\text{Pt}/\text{Rh}$ | Ostwald process: oxidation of $\text{NH}_3$ to $\text{NO}$ | Manufacture of $\text{HNO}_3$ |
| $\text{Cu}$ | Direct process | Manufacture of $(\text{CH}_3)_2\text{SiCl}_2$ to make silicones |
| $\text{Cu}/\text{V}$ | Oxidation of cyclohexanol/cyclohexanone mixture | Production of adipic acid (used to make nylon-66) |
| $\text{CuCl}_2$ | Deacon process: oxidation of $\text{HCl}$ | Manufacture of $\text{Cl}_2$ from $\text{HCl}$ |
| $\text{Ni}$ (Raney nickel) | Reduction of nitriles, $\text{NH}_3$ decomposition, anthraquinone reduction | Manufacture of hexamethylenediamine, production of $\text{H}_2$ from $\text{NH}_3$, reducing anthraquinone to anthraquinol for $\text{H}_2\text{O}_2$ |
| $\text{FeSO}_4 + \text{H}_2\text{O}_2$ | Fenton's reagent | Oxidising alcohols to aldehydes |

---

## Worked Examples

### Example 1: Identifying the Electrons Used in Solid-Surface Catalysis

Which orbitals provide the electrons used by first-row transition metals when forming bonds with reactant molecules on a solid catalyst surface, and what two effects does this produce?

**Idea / Strategy:** Connect the electronic structure of $3d$ transition metals to the mechanism of heterogeneous (solid-surface) catalysis.

1. First-row transition metals have partially filled $3d$ orbitals and an outer $4s$ orbital of very similar energy.
2. Atoms on the solid catalyst surface use both **$3d$ and $4s$ electrons** to form temporary bonds with adsorbed reactant molecules.
3. This surface bonding causes:
   - An **increase in the concentration** of reactants at the catalyst surface.
   - A **weakening of the internal bonds** within the reacting molecules, which **lowers the activation energy**.

### Example 2: Tracing the $\text{Fe}^{3+}$ Catalytic Cycle

Write the two elementary steps showing how $\text{Fe}^{3+}$ catalyses the reaction $2\text{I}^- + \text{S}_2\text{O}_8^{2-} \rightarrow \text{I}_2 + 2\text{SO}_4^{2-}$, and identify which species is oxidised and which is reduced in each step.

**Idea / Strategy:** Use the variable oxidation states of iron ($\text{Fe}^{3+}$ and $\text{Fe}^{2+}$) to split the overall redox reaction into two steps where the catalyst is consumed in Step 1 and regenerated in Step 2.

1. **Step 1:** $\text{Fe}^{3+}$ reacts with $\text{I}^-$:
   

$$
2\text{Fe}^{3+} + 2\text{I}^- \rightarrow 2\text{Fe}^{2+} + \text{I}_2
$$

   Here, $\text{I}^-$ (oxidation state $-1$) is **oxidised** to $\text{I}_2$ ($0$), while $\text{Fe}^{3+}$ ($+3$) is **reduced** to $\text{Fe}^{2+}$ ($+2$).

2. **Step 2:** $\text{Fe}^{2+}$ reacts with $\text{S}_2\text{O}_8^{2-}$:
   

$$
2\text{Fe}^{2+} + \text{S}_2\text{O}_8^{2-} \rightarrow 2\text{Fe}^{3+} + 2\text{SO}_4^{2-}
$$

   Here, $\text{Fe}^{2+}$ ($+2$) is **oxidised** back to $\text{Fe}^{3+}$ ($+3$), while $\text{S}_2\text{O}_8^{2-}$ is **reduced** to $\text{SO}_4^{2-}$.

3. Adding Step 1 and Step 2 cancels $2\text{Fe}^{3+}$ and $2\text{Fe}^{2+}$, confirming that $\text{Fe}^{3+}$ acts as a true catalyst.

### Example 3: Matching Industrial Processes to Transition Metal Catalysts

A chemical plant manufactures nylon-66, silicones, and sulphuric acid. Identify the specific transition metal catalyst used in the key step for each product and state the reaction it catalyses.

**Idea / Strategy:** Map each polymer or bulk chemical to its corresponding precursor reaction in the industrial catalysts table.

1. **Nylon-66:** Requires adipic acid, which is produced by the oxidation of a cyclohexanol/cyclohexanone mixture using a **$\text{Cu}/\text{V}$** catalyst.
2. **Silicones:** Require $(\text{CH}_3)_2\text{SiCl}_2$, which is manufactured via the direct process using a **$\text{Cu}$** catalyst.
3. **Sulphuric acid ($\text{H}_2\text{SO}_4$):** Made via the Contact process, where **$\text{V}_2\text{O}_5$** catalyses the conversion of $\text{SO}_2$ to $\text{SO}_3$.

---

## Quick Formula Summary

| Quantity / Concept | Formula / Equation | Meaning / Role |
| :--- | :--- | :--- |
| Overall iodide–persulphate reaction | $2\text{I}^- + \text{S}_2\text{O}_8^{2-} \rightarrow \text{I}_2 + 2\text{SO}_4^{2-}$ | Slow uncatalysed redox reaction between two anions |
| $\text{Fe}^{3+}$ catalysis   Step 1 | $2\text{Fe}^{3+} + 2\text{I}^- \rightarrow 2\text{Fe}^{2+} + \text{I}_2$ | $\text{Fe}^{3+}$ oxidises iodide and is reduced to $\text{Fe}^{2+}$ |
| $\text{Fe}^{3+}$ catalysis   Step 2 | $2\text{Fe}^{2+} + \text{S}_2\text{O}_8^{2-} \rightarrow 2\text{Fe}^{3+} + 2\text{SO}_4^{2-}$ | $\text{Fe}^{2+}$ reduces persulphate and regenerates $\text{Fe}^{3+}$ |
| Wacker process equation | $\text{C}_2\text{H}_4 + \text{H}_2\text{O} + \text{PdCl}_2 \rightarrow \text{CH}_3\text{CHO} + 2\text{HCl} + \text{Pd}$ | Conversion of ethene to acetaldehyde using $\text{PdCl}_2$ |

---

## Common Mistakes and JEE Traps

1. **Confusing $\text{V}_2\text{O}_5$, $\text{Fe}$, and $\text{Pt}/\text{Rh}$ industrial processes:**
   - **Wrong:** Thinking finely divided $\text{Fe}$ is used in the Contact process or Ostwald process.
   - **Right:** Promoted **$\text{Fe}$** is used in the **Haber-Bosch process** ($\text{NH}_3$), **$\text{V}_2\text{O}_5$** is used in the **Contact process** ($\text{H}_2\text{SO}_4$), and **$\text{Pt}/\text{Rh}$** is used in the **Ostwald process** ($\text{HNO}_3$).

2. **Mixing up Copper-based catalysts ($\text{Cu}$, $\text{Cu}/\text{V}$, $\text{CuCl}_2$):**
   - **Wrong:** Assigning $\text{CuCl}_2$ to silicone manufacture or $\text{Cu}$ to the Deacon process.
   - **Right:** **$\text{Cu}$** is for the direct process making $(\text{CH}_3)_2\text{SiCl}_2$ (silicones), **$\text{CuCl}_2$** is for the **Deacon process** ($\text{Cl}_2$ from $\text{HCl}$), and **$\text{Cu}/\text{V}$** is for oxidising cyclohexanol/cyclohexanone to **adipic acid** (nylon-66).

3. **Reversing the oxidation states in the $\text{Fe}^{3+}$–iodide–persulphate mechanism:**
   - **Wrong:** Writing that $\text{Fe}^{3+}$ first reacts with $\text{S}_2\text{O}_8^{2-}$ to form $\text{Fe}^{4+}$.
   - **Right:** $\text{Fe}^{3+}$ first oxidises $\text{I}^-$ to $\text{I}_2$ (forming $\text{Fe}^{2+}$), and then $\text{Fe}^{2+}$ reduces $\text{S}_2\text{O}_8^{2-}$ to $\text{SO}_4^{2-}$ (regenerating $\text{Fe}^{3+}$).

4. **Thinking a catalyst changes $\Delta H$ or equilibrium yield:**
   - **Wrong:** Believing surface bonding increases the thermodynamic yield of products.
   - **Right:** Surface bonding increases reactant concentration at the surface and weakens reactant bonds, which **lowers the activation energy** and speeds up the reaction without changing $\Delta H$.

---

## Quick Check (Try It Yourself)

1. Why does the addition of $\text{Fe}^{3+}$ speed up the reaction between $\text{I}^-$ and $\text{S}_2\text{O}_8^{2-}$? Write the two balanced equations involved.

<details>
<summary>Show Answer & Explanation</summary>

Transition metal ions like $\text{Fe}^{3+}$ can change their oxidation states, allowing them to cycle between $+3$ and $+2$ and provide an alternative pathway:

$$
2\text{Fe}^{3+} + 2\text{I}^- \rightarrow 2\text{Fe}^{2+} + \text{I}_2
$$

$$
2\text{Fe}^{2+} + \text{S}_2\text{O}_8^{2-} \rightarrow 2\text{Fe}^{3+} + 2\text{SO}_4^{2-}
$$

</details>

2. Name the catalyst used in each of the following: (a) Ziegler-Natta polymerisation of polythene, (b) Wacker process, and (c) Fenton's reagent for oxidising alcohols to aldehydes.

<details>
<summary>Show Answer & Explanation</summary>

- (a) **$\text{TiCl}_3$** is used as the Ziegler-Natta catalyst in the production of polythene.
- (b) **$\text{PdCl}_2$** is used in the Wacker process ($\text{C}_2\text{H}_4 + \text{H}_2\text{O} + \text{PdCl}_2 \rightarrow \text{CH}_3\text{CHO} + 2\text{HCl} + \text{Pd}$).
- (c) **$\text{FeSO}_4 + \text{H}_2\text{O}_2$** is used as Fenton's reagent for oxidising alcohols to aldehydes.

</details>

3. Which catalyst is used to convert anthraquinone to anthraquinol in the production of $\text{H}_2\text{O}_2$, and what is its common name?

<details>
<summary>Show Answer & Explanation</summary>

**Nickel ($\text{Ni}$)**, commonly known as **Raney nickel**, is used to reduce anthraquinone to anthraquinol in the production of $\text{H}_2\text{O}_2$ (as well as in the manufacture of hexamethylenediamine and production of $\text{H}_2$ from $\text{NH}_3$).

</details>

