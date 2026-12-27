## Introduction

Imagine you want to lengthen a carbon chain by **two carbon atoms** and place a hydroxyl ($-\text{OH}$) group right at the end of the new chain. While reacting a Grignard reagent ($R\text{-MgX}$) with formaldehyde ($HCHO$) adds only one carbon atom to form a primary ($1^\circ$) alcohol ($R\text{-CH}_2\text{-OH}$), reacting a Grignard reagent with an **epoxide** such as **oxirane** (ethylene oxide) extends the chain by **two carbons** in a single synthetic sequence to yield $R\text{-CH}_2\text{-CH}_2\text{-OH}$.

Think of an epoxide as a tightly wound spring or a bent twig held under tension. Ordinary ethers are almost as unreactive as alkanes, sitting calmly in the presence of bases and many reagents. By contrast, the three-membered ring of an epoxide is under severe angle strain, so a strong carbon nucleophile like a Grignard reagent can snap the ring open easily.

Before starting this lesson, make sure you are comfortable with:
- The polar nature of the carbon-magnesium bond in a **Grignard reagent** ($R^{\delta-}\text{-Mg}^{\delta+}X$), where the $R$ group acts as a strong nucleophile and strong base.
- Basic **nucleophilic substitution** ($S_N2$-like) attack by an electron-rich species on an electrophilic carbon atom.
- The classification of **primary ($1^\circ$), secondary ($2^\circ$), and tertiary ($3^\circ$) alcohols**.

## Structure and Reactivity of Epoxides (Oxirane)

Ordinary acyclic ethers ($R\text{-O-}R'$) are stable toward dilute acids, bases, and most nucleophiles. However, **epoxides** (also called oxiranes) contain a three-membered cyclic ether ring with two carbons and one bridging oxygen atom.

![Chemical structure of ethylene oxide (oxirane) showing a three-membered ring with two carbons and one bridging oxygen](assets/ethylene-oxide.webp)
*Figure: Structure of oxirane (ethylene oxide), a strained three-membered cyclic ether.*

Because the three-membered ring forces the bond angles to be much smaller than the normal tetrahedral angle, the ring is **highly strained**. Relieving this ring strain provides a strong driving force, making epoxides much more reactive toward nucleophilic ring opening than ordinary ethers.

The simplest epoxide is **oxirane** (ethylene oxide), which has two $-\text{CH}_2-$ groups joined to a bridging oxygen atom:

$$
\text{Oxirane: } \text{H}_2\text{C}\text{ }\text{CH}_2 \text{ with bridging } \text{O}
$$

## Reaction of Grignard Reagent with Oxirane

When a Grignard reagent ($R\text{-MgX}$) reacts with oxirane, the reaction proceeds in two distinct stages: nucleophilic ring opening followed by hydrolysis.

![Reaction scheme showing a Grignard reagent reacting with an epoxide followed by hydrolysis to form an alcohol](assets/grignard-epoxide.webp)
*Figure: General synthesis of an alcohol from an epoxide using a Grignard reagent followed by hydrolysis.*

```mermaid
flowchart LR
    A["Grignard Reagent (R-MgX) + Oxirane"] -->|"Step 1: Nucleophilic ring opening"| B["Alkoxide Intermediate (R-CH2-CH2-OMgX)"]
    B -->|"Step 2: Hydrolysis with H2O"| C["Primary (1°) Alcohol (R-CH2-CH2-OH)"]
```

### Step 1: Nucleophilic Attack to Form the Alkoxide Intermediate

In $R\text{-MgX}$, the carbon atom of the $R$ group carries a partial negative charge and behaves as a strong nucleophile. It attacks one of the $-\text{CH}_2-$ carbons of oxirane, breaking the strained $\text{C O}$ bond of the ring and pushing the bonding electrons onto the oxygen atom.

$$
R\text{ MgX} + \text{H}_2\text{C}\underset{\text{O}}{\text{ }}\text{CH}_2 \longrightarrow R\text{ CH}_2\text{ CH}_2\text{ OMgX}
$$

Notice what has happened:
- A new $\text{C C}$ bond forms between the $R$ group and one $-\text{CH}_2-$ carbon of oxirane.
- The three-membered ring opens up, relieving ring strain.
- The oxygen atom becomes a negatively charged alkoxide oxygen paired with $-\text{MgX}$, forming the **alkoxide intermediate** $R\text{ CH}_2\text{ CH}_2\text{ OMgX}$.

### Step 2: Hydrolysis to Yield the Primary Alcohol

The alkoxide intermediate $R\text{ CH}_2\text{ CH}_2\text{ OMgX}$ is not yet the neutral alcohol. Adding water ($\text{H}_2\text{O}$) protonates the alkoxide oxygen in a rapid acid-base (hydrolysis) step to give the final **primary ($1^\circ$) alcohol**:

$$
R\text{ CH}_2\text{ CH}_2\text{ OMgX} \xrightarrow{\text{H}_2\text{O}} R\text{ CH}_2\text{ CH}_2\text{ OH}
$$

Because the $-\text{OH}$ group is attached to a $-\text{CH}_2-$ carbon that is bonded to only one other carbon chain ($R\text{ CH}_2-$), the product is always a **primary ($1^\circ$) alcohol** (unless $R = \text{H}$, which is not a standard alkyl Grignard).

| Synthetic Route | Reagent Pair | Carbon Chain Growth | Product Class |
| :--- | :--- | :--- | :--- |
| Grignard + Formaldehyde | $R\text{-MgX} + \text{HCHO}$ | $+1$ carbon | $1^\circ$ alcohol ($R\text{-CH}_2\text{-OH}$) |
| Grignard + Oxirane | $R\text{-MgX} + \text{oxirane}$ | $+2$ carbons | $1^\circ$ alcohol ($R\text{-CH}_2\text{-CH}_2\text{-OH}$) |

## Regioselectivity with Unsymmetrical Epoxides

What happens if the epoxide is **unsymmetrical** for example, if one carbon of the ring is $-\text{CH}_2-$ and the other carbon is $-\text{CH(CH}_3)-$?

Under basic or strongly nucleophilic conditions (such as alkoxide ions or Grignard reagents), ring opening follows steric control: **the nucleophile attacks primarily at the less substituted (less sterically hindered) carbon atom**.

- Attack at the less substituted $-\text{CH}_2-$ carbon opens the ring cleanly and places the $-\text{OH}$ group on the more substituted carbon.
- Therefore, an unsymmetrical epoxide typically yields a **secondary ($2^\circ$) or tertiary ($3^\circ$) alcohol**, whereas **oxirane** (the symmetrical, unsubstituted epoxide) specifically yields a **primary ($1^\circ$) alcohol**.

## Worked Examples

### Example 1: Reaction of Methylmagnesium Bromide with Oxirane

**Problem:** Predict the intermediate and final product when methylmagnesium bromide ($\text{CH}_3\text{-MgBr}$) reacts with oxirane, followed by hydrolysis with $\text{H}_2\text{O}$.

**Idea / Strategy:** Identify the $R$ group in $R\text{-MgX}$, attach it to the two-carbon $-\text{CH}_2\text{-CH}_2-$ unit from oxirane to form the alkoxide intermediate, and then protonate with $\text{H}_2\text{O}$.

1. Identify the nucleophile: $R = \text{CH}_3-$ from $\text{CH}_3\text{-MgBr}$.
2. Nucleophilic ring opening of oxirane forms the alkoxide intermediate:

$$
\text{CH}_3\text{ MgBr} + \text{H}_2\text{C}\underset{\text{O}}{\text{ }}\text{CH}_2 \longrightarrow \text{CH}_3\text{ CH}_2\text{ CH}_2\text{ OMgBr}
$$

3. Hydrolysis with $\text{H}_2\text{O}$ converts the alkoxide intermediate into the primary alcohol:

$$
\text{CH}_3\text{ CH}_2\text{ CH}_2\text{ OMgBr} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{ CH}_2\text{ CH}_2\text{ OH}
$$

**Answer:** The intermediate is $\text{CH}_3\text{CH}_2\text{CH}_2\text{OMgBr}$, and the final product is **1-propanol** ($\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$), a $1^\circ$ alcohol.

### Example 2: Synthesizing 1-Butanol from an Ethyl Grignard Reagent

**Problem:** Show how you can synthesize 1-butanol ($\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{OH}$) starting from ethylmagnesium bromide ($\text{CH}_3\text{CH}_2\text{-MgBr}$) and oxirane.

**Idea / Strategy:** Count the carbons in the target alcohol (4 carbons). Since oxirane supplies 2 carbons ($-\text{CH}_2\text{-CH}_2-$), the Grignard reagent must supply the remaining 2 carbons ($\text{CH}_3\text{CH}_2-$).

1. React ethylmagnesium bromide with oxirane to form the four-carbon alkoxide intermediate:

$$
\text{CH}_3\text{CH}_2\text{ MgBr} + \text{H}_2\text{C}\underset{\text{O}}{\text{ }}\text{CH}_2 \longrightarrow \text{CH}_3\text{CH}_2\text{ CH}_2\text{ CH}_2\text{ OMgBr}
$$

2. Hydrolyze the intermediate with $\text{H}_2\text{O}$:

$$
\text{CH}_3\text{CH}_2\text{ CH}_2\text{ CH}_2\text{ OMgBr} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{CH}_2\text{ CH}_2\text{ CH}_2\text{ OH}
$$

**Answer:** Reacting $\text{CH}_3\text{CH}_2\text{MgBr}$ with oxirane followed by $\text{H}_2\text{O}$ gives **1-butanol**.

### Example 3: Ring Opening of an Unsymmetrical Epoxide

**Problem:** Predict the major alcohol formed when $\text{CH}_3\text{-MgBr}$ reacts with 2-methyloxirane ($\text{H}_2\text{C}\text{ }\text{CH(CH}_3)$ with bridging $\text{O}$), followed by $\text{H}_2\text{O}$.

**Idea / Strategy:** Under basic/nucleophilic conditions, the Grignard nucleophile attacks the **less substituted** carbon of the unsymmetrical epoxide.

1. Compare the two ring carbons of 2-methyloxirane:
   - The $-\text{CH}_2-$ carbon is less substituted (less sterically hindered).
   - The $-\text{CH(CH}_3)-$ carbon is more substituted.
2. $\text{CH}_3-$ attacks the $-\text{CH}_2-$ carbon, opening the ring to form the secondary alkoxide intermediate:

$$
\text{CH}_3\text{ MgBr} + \text{H}_2\text{C}\underset{\text{O}}{\text{ }}\text{CH(CH}_3) \longrightarrow \text{CH}_3\text{ CH}_2\text{ CH(OMgBr) CH}_3
$$

3. Hydrolysis with $\text{H}_2\text{O}$ yields the alcohol:

$$
\text{CH}_3\text{ CH}_2\text{ CH(OMgBr) CH}_3 \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{ CH}_2\text{ CH(OH) CH}_3
$$

**Answer:** The major product is **2-butanol** ($\text{CH}_3\text{CH}_2\text{CH(OH)CH}_3$), a $2^\circ$ alcohol.

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Overall Oxirane Reaction | $R\text{-MgX} + \text{oxirane} \xrightarrow{\text{H}_2\text{O}} R\text{-CH}_2\text{-CH}_2\text{-OH}$ | Synthesizes a $1^\circ$ alcohol with $+2$ carbons |
| Alkoxide Intermediate | $R\text{-CH}_2\text{-CH}_2\text{-OMgX}$ | Magnesium alkoxide formed before hydrolysis |
| Hydrolysis Step | $R\text{-CH}_2\text{-CH}_2\text{-OMgX} + \text{H}_2\text{O} \rightarrow R\text{-CH}_2\text{-CH}_2\text{-OH}$ | Protonation to yield the neutral $1^\circ$ alcohol |
| Unsymmetrical Epoxide Rule | Nucleophile attacks less substituted carbon | Basic/nucleophilic ring-opening regioselectivity |

## Common Mistakes and JEE Traps

1. **Forgetting the Two-Carbon Extension:**
   - **Wrong:** Writing $R\text{-MgX} + \text{oxirane} \xrightarrow{\text{H}_2\text{O}} R\text{-CH}_2\text{-OH}$ (confusing oxirane with formaldehyde).
   - **Right:** Oxirane contributes **two** $-\text{CH}_2-$ units, giving $R\text{-CH}_2\text{-CH}_2\text{-OH}$.

2. **Confusing Ordinary Ethers with Epoxides:**
   - **Wrong:** Assuming diethyl ether ($\text{CH}_3\text{CH}_2\text{-O-CH}_2\text{CH}_3$) undergoes ring-opening with $R\text{-MgX}$ just like oxirane.
   - **Right:** Ordinary ethers are inert under these conditions; only the **highly strained three-membered ring** of an epoxide reacts readily with Grignard reagents.

3. **Attacking the Wrong Carbon in Unsymmetrical Epoxides:**
   - **Wrong:** Attacking the more substituted carbon with $R\text{-MgX}$ in a substituted epoxide.
   - **Right:** Under basic/nucleophilic conditions, attack occurs at the **less substituted** carbon atom.

## Quick Check (Try It Yourself)

1. What primary alcohol is formed when phenylmagnesium bromide ($\text{Ph-MgBr}$) reacts with oxirane followed by $\text{H}_2\text{O}$?

<details>
<summary>Show Answer & Explanation</summary>

The product is **2-phenylethanol** ($\text{Ph-CH}_2\text{-CH}_2\text{-OH}$).

Step 1: Nucleophilic attack by $\text{Ph-}$ on oxirane gives the alkoxide intermediate $\text{Ph-CH}_2\text{-CH}_2\text{-OMgBr}$.

Step 2: Hydrolysis with $\text{H}_2\text{O}$ protonates the alkoxide to yield $\text{Ph-CH}_2\text{-CH}_2\text{-OH}$, a primary ($1^\circ$) alcohol.

</details>

2. Which Grignard reagent and epoxide pair should you choose to prepare **1-pentanol** ($\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{CH}_2\text{OH}$)?

<details>
<summary>Show Answer & Explanation</summary>

Use **propylmagnesium bromide** ($\text{CH}_3\text{CH}_2\text{CH}_2\text{-MgBr}$) and **oxirane**, followed by hydrolysis with $\text{H}_2\text{O}$.

1-Pentanol has 5 carbons. Oxirane provides 2 carbons ($-\text{CH}_2\text{-CH}_2-$), so the Grignard reagent must provide the remaining 3 carbons ($\text{CH}_3\text{CH}_2\text{CH}_2-$):

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{-MgBr} + \text{oxirane} \longrightarrow \text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{CH}_2\text{-OMgBr} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{CH}_2\text{-OH}
$$

</details>

3. Why does oxirane react readily with $R\text{-MgX}$ whereas ordinary acyclic ethers do not?

<details>
<summary>Show Answer & Explanation</summary>

Oxirane is a **highly strained three-membered ring** molecule. Opening the ring relieves this severe ring strain, making epoxides much more reactive toward nucleophilic substitution than ordinary ethers, which are almost as inert as alkanes under ordinary conditions.

</details>

