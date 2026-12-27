# Natural Rubber, Vulcanization, and Synthetic Rubbers

## Introduction

Think about the difference between a stretchy rubber band, the tough tread of a car tyre, and a chemical-resistant fuel hose. At first glance, they all feel like "rubber," yet raw natural rubber straight from a tree is soft, sticky when warm, and brittle when cold. Turning that raw sap into everyday materials or engineering synthetic rubbers that survive hot engine oil comes down to polymer architecture and chemical cross-linking.

Imagine a bowl of cooked spaghetti strands. If you pull one strand, the chains slide past each other easily, and the mass deforms permanently. Now imagine tying tiny knots between the strands at regular intervals: you can still stretch the bundle, but when you let go, the knots pull everything back into shape. That is the core idea behind elastomers and vulcanization.

Before diving in, you should be comfortable with:
- Basic alkene and diene structures, especially conjugated dienes like $1,3$-butadiene ($\text{CH}_2=\text{CH}-\text{CH}=\text{CH}_2$).
- Addition (chain-growth) polymerization and copolymerization (joining two different monomers into one polymer chain).
- Geometric isomerism (*cis* vs *trans* around a $\text{C}=\text{C}$ double bond).

```mermaid
flowchart TD
    A[Elastomers: Weak Intermolecular Forces] --> B[Natural Rubber]
    A --> C[Synthetic Rubbers]
    B --> D[cis-1,4-polyisoprene: Elastic, Isotactic]
    B --> E[Gutta-percha: trans-1,4-polyisoprene]
    D -->|Mix with Sulphur + Heat| F[Vulcanized Rubber]
    F -->|1-3% S| G[Rubber Bands]
    F -->|5% S| H[Tyre Rubber]
    C --> I[Neoprene: Homopolymer of Chloroprene]
    C --> J[Buna-N: Butadiene + Acrylonitrile]
    C --> K[Buna-S / SBR: Butadiene + Styrene 3:1]
```

---

## Natural Rubber and Its Stereochemistry

Natural rubber is a **natural polymer** and an **elastomer** a rubber-like solid with elastic properties in which polymer chains are held together by the weakest intermolecular forces.

### Source and Manufacture from Latex

Natural rubber is manufactured from **rubber latex**, which is a **colloidal dispersion of rubber in water**. This latex is obtained from the bark of the rubber tree, which grows in **India, Sri Lanka, Indonesia, Malaysia, and South America**.

### Polymerization of Isoprene ($1,4$-Addition)

Intuitively, to build a long, flexible chain that can coil and stretch, nature links a five-carbon conjugated diene called **isoprene** ($2$-methyl-$1,3$-butadiene) end-to-end. Because the monomer has two double bonds at carbons $1$ and $3$, polymerization proceeds via **$1,4$-addition**: the new bonds form at carbons $1$ and $4$, while the remaining double bond shifts to the middle between carbons $2$ and $3$.

![Chemical structure of cis-1,4-polyisoprene, the main constituent of natural rubber](assets/cis-polyisoprene.webp)
*Figure: Repeating unit of cis-1,4-polyisoprene showing the cis arrangement of the carbon chain around the double bond.*

$$
n\,\text{CH}_2=\text{C}(\text{CH}_3)-\text{CH}=\text{CH}_2 \xrightarrow{1,4\text{-addition}} -\left[\text{CH}_2-\text{C}(\text{CH}_3)=\text{CH}-\text{CH}_2\right]_n-
$$

In natural rubber, every repeating unit has the **cis** configuration around the $\text{C}=\text{C}$ double bond (meaning the two $-\text{CH}_2-$ chain attachments lie on the same side of the double bond). Therefore, natural rubber is a linear polymer of isoprene called **cis-$1,4$-polyisoprene** (or **cis-poly-$2$-methylbutadiene**).

Natural rubber is also an **isotactic polymer**, meaning it has the same configuration at all stereocentres along the chain.

### Gutta-percha: The *trans* Isomer

What happens if the exact same isoprene monomer polymerizes in the **trans** form instead of the *cis* form? You get **Gutta-percha** (also written *Gutta parcha*). Because its $-\text{CH}_2-$ groups lie on opposite sides of each $\text{C}=\text{C}$ double bond, the chains pack differently and behave as a harder, less elastic material. Dentists use Gutta-percha for **filling teeth**.

| Property | Natural Rubber | Gutta-percha |
| :--- | :--- | :--- |
| **Monomer** | Isoprene ($2$-methyl-$1,3$-butadiene) | Isoprene ($2$-methyl-$1,3$-butadiene) |
| **Addition Mode** | $1,4$-addition | $1,4$-addition |
| **Double-Bond Geometry** | *cis* (*cis*-$1,4$-polyisoprene) | *trans* (*trans*-form) |
| **Key Feature / Use** | Elastomer, isotactic polymer | Used by dentists for filling teeth |

---

## Vulcanization of Rubber

Raw natural rubber does not possess the strength, toughness, or stable elasticity we associate with everyday rubber products. Without modification, its linear chains can slip past one another under stress.

### How Sulphur Cross-Linking Works

To give raw rubber **strength and elasticity**, it undergoes **vulcanization**. In the vulcanization process, raw rubber is mixed with a **small amount of sulphur** and **heated**.

![Diagram of sulfur cross-links bridging polyisoprene chains during vulcanization](assets/vulcanization-sulfur-crosslinks.webp)
*Figure: Schematic representation of sulphur bridges cross-linking polyisoprene chains to increase strength and toughness.*

Intuitively, sulphur atoms act as molecular staples. They attack the reactive sites near the $\text{C}=\text{C}$ double bonds of adjacent polyisoprene chains and form **sulphur cross-links** (bridges such as $-\text{S}-\text{S}-$ between chains). Increasing the amount of external sulphur increases the **cross-linking** and **toughness** of the rubber:

- **$1\text{--}3\%$ sulphur ($\text{S}$)** is used for soft, stretchy **rubber bands**.
- **$5\%$ sulphur ($\text{S}$)** is used for tough, heavy-duty **tyre rubber**.

| Sulphur Content | Degree of Cross-Linking | Resulting Property & Application |
| :--- | :--- | :--- |
| **$1\text{--}3\%$ S** | Moderate cross-linking | Flexible and elastic; used in **rubber bands** |
| **$5\%$ S** | Higher cross-linking | Greater toughness and strength; used in **tyre rubber** |

---

## Synthetic Rubbers

Natural rubber is vulnerable to oils and organic solvents, and global demand far exceeds what rubber trees alone can supply. Chemists solved this by designing **synthetic rubbers** man-made elastomers tailored for specific chemical resistance and mechanical jobs.

### Neoprene (Polychloroprene)

Intuitively, if you replace the methyl group ($-\text{CH}_3$) on isoprene with an electronegative chlorine atom ($-\text{Cl}$), you get **chloroprene** ($2$-chloro-$1,3$-butadiene). Polymerizing chloroprene produces **Neoprene**, a homopolymer elastomer.

![Chemical structure of polychloroprene (Neoprene) repeating unit](assets/polychloroprene-neoprene.webp)
*Figure: Repeating structural unit of polychloroprene (Neoprene), formed by polymerizing chloroprene.*

$$
n\,\text{CH}_2=\text{C}(\text{Cl})-\text{CH}=\text{CH}_2 \xrightarrow{\text{Polymerization}} -\left[\text{CH}_2-\text{C}(\text{Cl})=\text{CH}-\text{CH}_2\right]_n-
$$

Because of the chlorine substituent, Neoprene has **superior resistance to vegetable and mineral oils**. It is used for manufacturing **conveyor belts, gaskets, and hoses**.

### Buna-N (Nitrile Rubber / NBR)

To make a rubber that resists lubricating oils and organic solvents even better, chemists copolymerize two different monomers: **$1,3$-butadiene** and **acrylonitrile** ($\text{CH}_2=\text{CH}-\text{CN}$). The polar cyano group ($-\text{CN}$) makes the polymer chains resist non-polar oils and solvents.

![Structural formula of nitrile-butadiene rubber (Buna-N) copolymer](assets/buna-n-structure.webp)
*Figure: Copolymer structure of Buna-N (NBR) formed from 1,3-butadiene and acrylonitrile.*

$$
n\,\text{CH}_2=\text{CH}-\text{CH}=\text{CH}_2 + n\,\text{CH}_2=\text{CH}-\text{CN} \xrightarrow{\text{Copolymerization}} -\left[\text{CH}_2-\text{CH}=\text{CH}-\text{CH}_2-\text{CH}_2-\text{CH}(\text{CN})\right]_n-
$$

**Buna-N** is resistant to **lubricating oil and organic solvents**, so it is used in making **oil seals** and **tank lining**.

### Buna-S (Styrene-Butadiene Rubber / SBR)

**Buna-S**, also known as **styrene-butadiene rubber (SBR)**, is obtained by the copolymerization of **$1,3$-butadiene** and **styrene** in a **$3:1$ ratio** in the presence of **sodium** with **heat**. (The name "Buna" comes from **Bu**tadiene and **Na** for sodium, while "S" stands for styrene.)

$$
3n\,\text{CH}_2=\text{CH}-\text{CH}=\text{CH}_2 + n\,\text{CH}_2=\text{CH}(\text{C}_6\text{H}_5) \xrightarrow{\text{Na, Heat}} -\left[\text{CH}_2-\text{CH}=\text{CH}-\text{CH}_2-\text{CH}(\text{C}_6\text{H}_5)-\text{CH}_2\right]_n-
$$

**Buna-S** is tough and abrasion-resistant, making it ideal for **autotyres, floor tiles, footwear components, and cable insulation**.

### Comparison of Natural and Synthetic Rubbers

| Polymer | Monomer(s) | Key Feature / Resistance | Major Uses |
| :--- | :--- | :--- | :--- |
| **Natural Rubber** | Isoprene ($2$-methyl-$1,3$-butadiene) | *cis*-$1,4$-polyisoprene; isotactic elastomer | Rubber bands ($1\text{--}3\%$ S), tyre rubber ($5\%$ S) after vulcanization |
| **Gutta-percha** | Isoprene ($2$-methyl-$1,3$-butadiene) | *trans*-$1,4$-polyisoprene | Filling teeth (dentistry) |
| **Neoprene** | Chloroprene | Superior resistance to vegetable and mineral oils | Conveyor belts, gaskets, hoses |
| **Buna-N (NBR)** | $1,3$-Butadiene + Acrylonitrile | Resistant to lubricating oil and organic solvents | Oil seals, tank lining |
| **Buna-S (SBR)** | $1,3$-Butadiene + Styrene ($3:1$, Na, heat) | Tough synthetic rubber copolymer | Autotyres, floor tiles, footwear components, cable insulation |

---

## Worked Examples

### Example 1: Identifying Monomers and Stereochemistry in Natural Polymers

A student examines two natural polymers derived from the same five-carbon monomer: Polymer $X$ is an elastic solid obtained from rubber tree latex, while Polymer $Y$ is a stiffer material used by dentists to fill teeth. Identify the monomer, the IUPAC name of the monomer, and the geometric configuration of Polymer $X$ and Polymer $Y$.

**Idea / Strategy:** Both natural rubber and gutta-percha are $1,4$-addition polymers of isoprene; they differ only in their *cis* vs *trans* double-bond geometry.

1. **Identify the common monomer:** Both polymers are formed by the $1,4$-addition polymerization of **isoprene**.
2. **Write the IUPAC name of isoprene:** Isoprene is **$2$-methyl-$1,3$-butadiene** ($\text{CH}_2=\text{C}(\text{CH}_3)-\text{CH}=\text{CH}_2$).
3. **Assign Polymer $X$:** Polymer $X$ is **natural rubber**, which is **cis-$1,4$-polyisoprene** (also called *cis*-poly-$2$-methylbutadiene) and is an isotactic elastomer.
4. **Assign Polymer $Y$:** Polymer $Y$ is **Gutta-percha**, which has isoprene units in the **trans-form** and is used by dentists for filling teeth.

---

### Example 2: Controlling Toughness via Vulcanization

Two samples of raw natural rubber are heated with different amounts of external sulphur: Sample $A$ receives $2\%$ sulphur, while Sample $B$ receives $5\%$ sulphur. Which sample is tougher, and which everyday product corresponds to each sample?

**Idea / Strategy:** In vulcanization, external sulphur forms cross-links between polyisoprene chains; higher sulphur percentage means more cross-links and greater toughness.

1. **Compare cross-linking:** Heating raw rubber with sulphur introduces sulphur bridges between adjacent polymer chains. Because Sample $B$ ($5\%$ S) has more sulphur than Sample $A$ ($2\%$ S), Sample $B$ forms more cross-links.
2. **Determine toughness:** Increasing cross-linking increases toughness, so **Sample $B$ is tougher** than Sample $A$.
3. **Match to applications:**
   - **Sample $A$ ($2\%$ S)** falls in the $1\text{--}3\%$ S range used for **rubber bands**.
   - **Sample $B$ ($5\%$ S)** matches the $5\%$ S composition used for **tyre rubber**.

---

### Example 3: Selecting the Right Synthetic Rubber for Industrial Applications

Match each industrial requirement to the correct synthetic rubber (**Neoprene**, **Buna-N**, or **Buna-S**) and state its monomer(s) and reaction condition where applicable:
1. Lining a storage tank that holds organic solvents and lubricating oil.
2. Manufacturing autotyres and floor tiles.
3. Making gaskets and hoses exposed to vegetable and mineral oils.

**Idea / Strategy:** Distinguish the three synthetic rubbers by their monomers (chloroprene vs acrylonitrile/butadiene vs styrene/butadiene) and their specific chemical resistances or uses.

1. **Requirement 1 (Lubricating oil and organic solvents):** **Buna-N** (NBR) is resistant to lubricating oil and organic solvents and is used for oil seals and **tank lining**. Its monomers are **$1,3$-butadiene** and **acrylonitrile**.
2. **Requirement 2 (Autotyres and floor tiles):** **Buna-S** (SBR) is used for **autotyres, floor tiles, footwear components, and cable insulation**. It is made by polymerizing **$1,3$-butadiene** and **styrene** in a **$3:1$ ratio** in the presence of **sodium (Na)** with **heat**.
3. **Requirement 3 (Vegetable and mineral oils):** **Neoprene** has superior resistance to vegetable and mineral oils and is used for conveyor belts, **gaskets, and hoses**. It is made by polymerizing **chloroprene**.

---

## Quick Formula Summary

| Quantity / Polymer | Formula / Reaction | Meaning / Key Details |
| :--- | :--- | :--- |
| **Natural Rubber** | $n\,\text{CH}_2=\text{C}(\text{CH}_3)-\text{CH}=\text{CH}_2 \longrightarrow -[\text{CH}_2-\text{C}(\text{CH}_3)=\text{CH}-\text{CH}_2]_n-$ | *cis*-$1,4$-polyisoprene from isoprene; isotactic elastomer |
| **Neoprene** | $n\,\text{CH}_2=\text{C}(\text{Cl})-\text{CH}=\text{CH}_2 \longrightarrow -[\text{CH}_2-\text{C}(\text{Cl})=\text{CH}-\text{CH}_2]_n-$ | Homopolymer of chloroprene; oil-resistant |
| **Buna-N (NBR)** | $n\,\text{CH}_2=\text{CH}-\text{CH}=\text{CH}_2 + n\,\text{CH}_2=\text{CH}-\text{CN} \longrightarrow -[\text{CH}_2-\text{CH}=\text{CH}-\text{CH}_2-\text{CH}_2-\text{CH}(\text{CN})]_n-$ | Copolymer of $1,3$-butadiene and acrylonitrile |
| **Buna-S (SBR)** | $3n\,\text{CH}_2=\text{CH}-\text{CH}=\text{CH}_2 + n\,\text{CH}_2=\text{CH}(\text{C}_6\text{H}_5) \xrightarrow{\text{Na, }\Delta} -[\text{CH}_2-\text{CH}=\text{CH}-\text{CH}_2-\text{CH}(\text{C}_6\text{H}_5)-\text{CH}_2]_n-$ | Copolymer of $1,3$-butadiene and styrene in $3:1$ ratio |
| **Vulcanization S %** | $1\text{--}3\%\text{ S}$ (rubber bands), $5\%\text{ S}$ (tyre rubber) | External sulphur cross-links chains to increase toughness |

---

## Common Mistakes and JEE Traps

1. **Confusing *cis* and *trans* polyisoprene**
   - **Wrong:** Thinking natural rubber is *trans*-$1,4$-polyisoprene and Gutta-percha is *cis*-$1,4$-polyisoprene.
   - **Right:** **Natural rubber** is **cis-$1,4$-polyisoprene** (elastomer), while **Gutta-percha** has isoprene units in the **trans-form** (used by dentists for filling teeth).

2. **Mixing up Buna-N and Buna-S monomers and uses**
   - **Wrong:** Assuming Buna-S is used for oil seals and tank linings because it resists lubricating oil.
   - **Right:** **Buna-N** (with **acrylonitrile**, $-\text{CN}$) is resistant to lubricating oil and organic solvents (used for oil seals, tank lining). **Buna-S** (with **styrene** in a $3:1$ butadiene-to-styrene ratio) is used for autotyres, floor tiles, footwear components, and cable insulation.

3. **Thinking Neoprene is a copolymer**
   - **Wrong:** Treating Neoprene as a copolymer of two different monomers like Buna-N or Buna-S.
   - **Right:** **Neoprene** is formed by polymerizing a **single monomer**, **chloroprene** ($2$-chloro-$1,3$-butadiene).

4. **Swapping sulphur percentages in vulcanization**
   - **Wrong:** Thinking $1\text{--}3\%$ S makes tougher tyre rubber and $5\%$ S makes soft rubber bands.
   - **Right:** More external sulphur means more cross-linking and greater toughness: **$1\text{--}3\%$ S** is used in **rubber bands**, and **$5\%$ S** is used in **tyre rubber**.

---

## Quick Check (Try It Yourself)

1. What is the monomer of natural rubber, what is its IUPAC name, and why is natural rubber called an isotactic polymer?

<details>
<summary>Show Answer & Explanation</summary>

The monomer of natural rubber is **isoprene**, whose IUPAC name is **$2$-methyl-$1,3$-butadiene** ($\text{CH}_2=\text{C}(\text{CH}_3)-\text{CH}=\text{CH}_2$). Natural rubber is formed by $1,4$-addition to give *cis*-$1,4$-polyisoprene. It is called an **isotactic polymer** because it has the same configuration at all stereocentres along the polymer chain.

</details>

2. Why is raw rubber heated with sulphur during vulcanization, and what sulphur percentage is used for tyre rubber versus rubber bands?

<details>
<summary>Show Answer & Explanation</summary>

Raw rubber is mixed with a small amount of sulphur and heated to impart **strength and elasticity**. Adding external sulphur increases **cross-linking** (via sulphur bridges between polymer chains) and **toughness**. **$1\text{--}3\%$ S** is used in **rubber bands**, whereas **$5\%$ S** is used in **tyre rubber**.

</details>

3. Write the monomers and reaction condition for Buna-S (SBR), and name two of its uses.

<details>
<summary>Show Answer & Explanation</summary>

Buna-S (styrene-butadiene rubber, SBR) is obtained by the polymerization of **$1,3$-butadiene** and **styrene** in a **$3:1$ ratio** in the presence of **sodium (Na)** with **heat**:

$$
3n\,\text{CH}_2=\text{CH}-\text{CH}=\text{CH}_2 + n\,\text{CH}_2=\text{CH}(\text{C}_6\text{H}_5) \xrightarrow{\text{Na, Heat}} -\left[\text{CH}_2-\text{CH}=\text{CH}-\text{CH}_2-\text{CH}(\text{C}_6\text{H}_5)-\text{CH}_2\right]_n-
$$

It is used for manufacturing **autotyres, floor tiles, footwear components, and cable insulation**.

</details>

