## Introduction

Why do two molecules with the exact same molecular formula and the exact same atom-to-atom connectivity sometimes behave like completely different chemicals, with different boiling points, solubilities, and biological activities? The answer lies in how their atoms are arranged in three-dimensional space. **Geometrical isomerism (GI)** is one of the most fundamental ways molecules achieve distinct 3D shapes without changing a single bond connection.

Think of a pair of hinges versus a welded steel bar. If you connect two boards with a single hinge, they can swing freely around the pin; no matter how you turn them, it is still the same hinge assembly. However, if you weld two boards together at a fixed angle or lock them with two parallel bolts they cannot twist past each other without breaking the weld. In organic chemistry, single bonds usually allow free rotation like a hinge, whereas double bonds and ring structures lock atoms in place like a welded bar.

Before diving into geometrical isomerism, you should be comfortable with:
- Drawing basic Lewis and skeletal structures of organic molecules.
- Identifying $\sigma$ and $\pi$ bonds and understanding $sp^2$ and $sp$ hybridization.
- Recognizing common functional groups such as alkenes, aldehydes, ketones, and cycloalkanes.

## Classification of Stereoisomerism

When two or more compounds share the same molecular formula and the same structural formula (the same connectivity of atoms), but differ in the spatial arrangement of their atoms or groups, they are called **stereoisomers**.

![Flowchart classifying isomers into structural and stereoisomers, including configurational and conformational isomers](assets/isomerism-classification.webp)
*Figure: Classification of isomerism showing stereoisomers divided into configurational (geometrical and optical) and conformational isomers.*

Stereoisomers split into two broad families depending on whether they can freely interconvert at room temperature:

```mermaid
flowchart TD
    A[Stereoisomers] --> B[Configurational Isomers; Non-interconvertible, Resolvable]
    A --> C[Conformational Isomers; Interconvertible, Non-resolvable]
    B --> D[Geometrical Isomers]
    B --> E[Optical Isomers]
```

- **Configurational isomers** are **non-interconvertible** at room temperature because converting one into another requires breaking a chemical bond (such as a $\pi$ bond). Because they do not interconvert on their own, they can be separated from one another meaning they are **resolvable**. Configurational isomers are further divided into **geometrical isomers (G.I.)** and **optical isomers (O.I.)**.
- **Conformational isomers** are **interconvertible** by simple rotation around single ($\sigma$) bonds. Because they rapidly interconvert at room temperature, they cannot be separated into pure individual forms meaning they are **non-resolvable**.

Geometrical isomers are specifically those configurational stereoisomers that arise from different spatial orientations of atoms or groups around a site of **restricted rotation**.

## Conditions for Geometrical Isomerism

For a molecule to exhibit geometrical isomerism, **all three** of the following conditions must be satisfied simultaneously.

### Condition 1: Restricted Rotation

A molecule must contain a bond or structural feature where free rotation is prevented. In an alkane (like ethane or butane), a single $\sigma$ bond allows free rotation, so different spatial arrangements are merely conformers. In an alkene (like 2-butene, $\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3$), the $C=C$ double bond consists of one $\sigma$ bond and one $\pi$ bond formed by sideways overlap of $p$ orbitals on $sp^2$ hybridized carbons. Twisting one carbon relative to the other would break that sideways $\pi$ overlap. Therefore, interconverting *cis*-2-butene and *trans*-2-butene is only possible if the $\pi$ bond breaks.

### Condition 2: Different Groups at Each End ($a \neq b$)

Restricted rotation alone is not enough. If you swap the two groups attached to one end of a double bond and get the exact same molecule, there is no geometrical isomerism. Each end of the restricted bond must carry **two different atoms or groups** ($a \neq b$ on the left end, and $a \neq b$ or $d \neq e$ on the right end).

Let us check every general substitution pattern around a $C=C$ double bond:

| Substitution Pattern | Condition $a \neq b$ Satisfied at Both Ends? | Shows Geometrical Isomerism? |
| :--- | :--- | :--- |
| $Caa=Caa$ | No (neither end has different groups) | No |
| $Caa=Cbd$ | No (left end has identical groups $a, a$) | No |
| $Caa=Cbb$ | No (both ends have identical pairs) | No |
| $Cab=Cab$ | Yes (both ends have $a \neq b$) | Yes |
| $Cab=Cbd$ | Yes ($a \neq b$ and $b \neq d$) | Yes |
| $Cab=Cde$ | Yes ($a \neq b$ and $d \neq e$) | Yes |

Notice an important detail in $Cab=Cab$: the two ends do not need to have *completely* different sets of groups from each other the left carbon and right carbon can share the same pair ($a$ and $b$). What matters is that **within each individual carbon**, the two attached groups are different.

When assigning **cis–trans** names to simple systems like $Cab=Cab$:
- If similar groups lie on the **same side** of the restricted bond, the isomer is **cis**.
- If similar groups lie on **opposite sides** of the restricted bond, the isomer is **trans**.

### Condition 3: Terminal Valencies in the Same Plane

Even if rotation is restricted and both ends have different groups ($a \neq b$ and $d \neq e$), the molecule will only show geometrical isomerism if the terminal valencies (the bonds holding the substituent groups at both ends) lie in the **same plane**. If the two ends lie in perpendicular planes, the spatial distance between a group on the left and either group on the right becomes identical, so no *cis*/*trans* distinction exists. This condition becomes crucial when we examine **spiro compounds** and **cumulenes** below.

## Systems Exhibiting Geometrical Isomerism

Geometrical isomerism is not limited to simple alkenes. Any system that satisfies all three conditions restricted rotation, different groups at each end, and coplanar terminal valencies can exhibit GI.

### Alkenes ($C=C$) and Alkylidene Cycloalkanes

Simple alkenes with $C=C$ double bonds are the classic examples of GI whenever each $sp^2$ carbon holds two different groups:
- $\text{ClHC}=\text{CHCl}$ (1,2-dichloroethene) shows GI because each carbon has $-\text{Cl}$ and $-\text{H}$ ($\text{Cl} \neq \text{H}$).
- $\text{ClHC}=\text{C}(\text{Cl})\text{CH}_3$ shows GI because the left carbon has $-\text{Cl}, -\text{H}$ and the right carbon has $-\text{Cl}, -\text{CH}_3$.

**Alkylidene cycloalkanes** combine a ring with an exocyclic double bond (such as a cyclopropane ring double-bonded to $=C(\text{CH}_3)\text{H}$). Here, the ring itself acts as the restricted system alongside the $C=C$ bond. If the ring is unsymmetrically substituted (for example, carrying a $-\text{CH}_3$ group on one ring carbon so the two paths around the ring are non-identical) and the exocyclic carbon also carries two different groups ($-\text{CH}_3$ and $-\text{H}$), the system satisfies all three conditions and exhibits GI.

### $C=N$ Systems: Imines and Oximes

A carbon–nitrogen double bond ($C=N$) also restricts rotation. On the nitrogen atom, the two "groups" are the substituent attached to nitrogen and nitrogen's **lone pair** of electrons. Because a lone pair is always different from an atom or group (like $-\text{H}$ or $-\text{OH}$), the nitrogen end automatically satisfies Condition 2! Thus, whether a $C=N$ compound shows GI depends entirely on whether the **carbon** end has two different groups.

**Imines ($C=N-H$):**
Imines are formed when carbonyl compounds (aldehydes or ketones) react with ammonia ($\text{NH}_3$) with the elimination of water ($-\text{H}_2\text{O}$):

$$
R-\text{C}(=\text{O})-\text{H} + \text{H}_2\text{N}-\text{H} \xrightarrow{-\text{H}_2\text{O}} R-\text{CH}=\text{N}-\text{H}
$$

$$
R-\text{C}(=\text{O})-R' + \text{H}_2\text{N}-\text{H} \xrightarrow{-\text{H}_2\text{O}} R(R')\text{C}=\text{N}-\text{H}
$$

Imines prepared from **unsymmetrical aldehydes and ketones** ($R \neq \text{H}$ for aldehydes, $R \neq R'$ for ketones) always show geometrical isomerism.

**Oximes ($C=N-OH$):**
Oximes are prepared by reacting a carbonyl compound with **hydroxylamine** ($\text{NH}_2-\text{OH}$), again eliminating water ($-\text{H}_2\text{O}$):
- Reaction with an aldehyde produces an **aldoxime** ($R-\text{CH}=\text{N}-\text{OH}$).
- Reaction with a ketone produces a **ketoxime** ($R(R')\text{C}=\text{N}-\text{OH}$).

An **unsymmetrical ketone** ($R \neq R'$) forms two geometrical isomers (*syn* and *anti* oximes). A symmetrical ketone ($R = R'$, such as acetone) has two identical groups on carbon and therefore does **not** show GI.

### Azo Compounds ($-N=N-$)

Azo compounds contain a nitrogen–nitrogen double bond ($-N=N-$). Each nitrogen atom holds one substituent group and one lone pair, so both ends satisfy Condition 2 as long as each nitrogen carries a substituent.

![Structures of cis and trans azobenzene across the N=N double bond](assets/cis-trans-azobenzene.webp)
*Figure: Geometrical isomers of azobenzene showing the cis (syn) and trans (anti) arrangements around the $-N=N-$ double bond.*

Two classic examples are:
1. **Diazene** ($\text{H}-\text{N}=\text{N}-\text{H}$, or $\text{H}_2\text{N}_2$): exists in *syn* (both $-\text{H}$ atoms on the same side) and *anti* (both $-\text{H}$ atoms on opposite sides) forms.
2. **Azobenzene** ($\text{Ph}-\text{N}=\text{N}-\text{Ph}$, or $\text{Ph}_2\text{N}_2$): exists in *syn* (both phenyl rings on the same side of the $N=N$ bond) and *anti* (phenyl rings on opposite sides) forms.

### Cyclic Disubstituted Compounds

A saturated ring (such as cyclopropane, cyclobutane, or cyclohexane) does not contain a $\pi$ bond, yet it still has **restricted rotation** around its ring $\sigma$ bonds you cannot spin a ring carbon $180^\circ$ without breaking the ring.

Therefore, when at least **two** ring carbons each carry two different substituents (for instance, $-\text{CH}_3$ and $-\text{H}$), the molecule exhibits *cis* and *trans* geometrical isomers:
- **1,2-Dimethylcyclopropane**: *cis* (both $-\text{CH}_3$ groups on the same face of the ring) and *trans* (on opposite faces).
- **1,3-Dimethylcyclobutane**: *cis* and *trans*.
- **1,4-Dimethylcyclohexane**: *cis* and *trans*.

### Cycloalkenes Across the Double Bond

Can a cycloalkene show geometrical isomerism *across its $C=C$ double bond*? In a small ring like cyclohexene (6 carbons), the carbon chain connecting the two ends of the double bond is too short to loop around and connect to the opposite side of the double bond trying to form a *trans* double bond inside a 3-, 4-, 5-, 6-, or 7-membered ring creates extreme **ring strain**.

Consequently, in cycloalkenes, geometrical isomerism across the double bond exists only when the ring size is **equal to or greater than 8 carbon atoms** ($n \ge 8$, such as cyclooctene or 1,2-dimethylcyclodecene), where the ring is large and flexible enough to accommodate both *cis* and *trans* geometries without prohibitive ring strain.

### Spiro Compounds

Spiro compounds consist of rings joined at a single shared carbon atom (the spiro carbon). Each ring lies in a plane **perpendicular** to its adjacent ring. This directly tests **Condition 3** (terminal valencies in the same plane):

- **Even number of rings** (e.g., 2 rings sharing 1 spiro carbon): Because adjacent rings are perpendicular, the terminal substituent bonds at the far left and far right ends lie in **perpendicular planes**. Therefore, even if both ends have different groups ($a \neq b$ and $d \neq e$), they **do NOT show GI**.
- **Odd number of rings** (e.g., 3 rings sharing 2 spiro carbons): Going from ring 1 to ring 2 rotates the plane by $90^\circ$, and going from ring 2 to ring 3 rotates it another $90^\circ$ ($180^\circ$ total), bringing the terminal valencies back into the **same plane**. Therefore, with different groups at each end, spiro compounds with an odd number of rings **DO show GI**.

### Cumulenes

Cumulenes are molecules with consecutive (cumulated) carbon–carbon double bonds, such as $Cab=C=Cde$ or $Cab=C=C=Cde$. Just like spiro rings, each consecutive $\pi$ bond rotates the plane of the next $\pi$ bond by $90^\circ$:

![Diagram comparing planar and perpendicular terminal valencies in cumulenes](assets/cumulene-isomerism.webp)
*Figure: Spatial orientation of terminal valencies in cumulenes with even versus odd numbers of consecutive double bonds.*

- **Even number of $\pi$ bonds** (e.g., 2 consecutive double bonds, $Cab=C=Cde$): The terminal valencies lie in **perpendicular planes**. They **do NOT show GI**.
- **Odd number of $\pi$ bonds** (e.g., 3 consecutive double bonds, $Cab=C=C=Cde$): The terminal valencies lie in the **same plane**. Provided $a \neq b$ and $d \neq e$, they **DO show GI**.

## Progressive Worked Examples

### Example 1: Testing Basic Alkenes with Condition 2

Determine whether each of the following alkenes exhibits geometrical isomerism:
1. $1,1$-dichloroethene ($\text{Cl}_2\text{C}=\text{CH}_2$)
2. $1,2$-dichloroethene ($\text{ClHC}=\text{CHCl}$)
3. $2$-methylbut-$2$-ene ($(\text{CH}_3)_2\text{C}=\text{CH}(\text{CH}_3)$)

**Idea / Strategy:** Check all three conditions for GI: restricted rotation ($C=C$ is present in all three), coplanar terminal valencies (true for a single $C=C$ bond), and whether **each** $sp^2$ carbon carries two **different** groups ($a \neq b$).

1. For $\text{Cl}_2\text{C}=\text{CH}_2$: This has the pattern $Caa=Cbb$ ($-\text{Cl}, -\text{Cl}$ on the left; $-\text{H}, -\text{H}$ on the right). Both ends fail Condition 2. **No GI.**
2. For $\text{ClHC}=\text{CHCl}$: This has the pattern $Cab=Cab$ ($-\text{Cl} \neq -\text{H}$ on both carbons). Both ends satisfy Condition 2. **Shows GI** (*cis* and *trans* isomers).
3. For $(\text{CH}_3)_2\text{C}=\text{CH}(\text{CH}_3)$: This has the pattern $Caa=Cbd$ (two identical $-\text{CH}_3$ groups on the left carbon). Since one end has identical groups, it fails Condition 2. **No GI.**

### Example 2: Carbonyl Reactions Forming $C=N$ Systems

Which of the following reactions produces a product that exhibits geometrical isomerism?
1. Acetone ($\text{CH}_3-\text{CO}-\text{CH}_3$) + hydroxylamine ($\text{NH}_2\text{OH}$)
2. Acetophenone ($\text{Ph}-\text{CO}-\text{CH}_3$) + ammonia ($\text{NH}_3$)

**Idea / Strategy:** Both reactions eliminate $\text{H}_2\text{O}$ to form a $C=N$ double bond. The nitrogen atom always has a lone pair and a substituent ($-\text{OH}$ or $-\text{H}$), so nitrogen always has two different "groups." Check whether the carbonyl carbon carries two different groups.

1. Acetone + $\text{NH}_2\text{OH}$ forms the ketoxime $(\text{CH}_3)_2\text{C}=\text{N}-\text{OH}$. Because the carbon carries two identical $-\text{CH}_3$ groups, it fails Condition 2. **No GI.**
2. Acetophenone + $\text{NH}_3$ forms the imine $\text{Ph}(\text{CH}_3)\text{C}=\text{N}-\text{H}$. Because the carbon carries $-\text{Ph}$ and $-\text{CH}_3$ ($\text{Ph} \neq \text{CH}_3$), and nitrogen carries $-\text{H}$ and a lone pair, all three conditions are met. **Shows GI.**

### Example 3: Ring Size in Cycloalkenes vs. Substituted Cycloalkanes

Compare the following two compounds for geometrical isomerism:
1. Cyclohexene (6-membered ring with one $C=C$ bond)
2. *1,2*-dimethylcyclohexane (6-membered ring with $-\text{CH}_3$ at C1 and C2)

**Idea / Strategy:** Distinguish between GI *across a double bond inside a ring* (which is governed by ring strain) and GI *due to substituents on a saturated ring* (which only requires restricted rotation of the ring and two different groups on two ring carbons).

1. Cyclohexene has only 6 carbons in the ring. For GI to occur across the $C=C$ double bond, the ring size must be $\ge 8$ carbons so the *trans* isomer can exist without prohibitive ring strain. Since $6 < 8$, cyclohexene **does NOT show GI**.
2. *1,2*-dimethylcyclohexane has restricted rotation around the ring $\sigma$ bonds, and both C1 and C2 carry two different groups ($-\text{CH}_3$ and $-\text{H}$). Both methyl groups can be on the same face (*cis*) or on opposite faces (*trans*). Therefore, it **DOES show GI**.

### Example 4: Coplanarity in Cumulenes and Spiro Compounds

Predict whether the following two systems show geometrical isomerism (assume $a \neq b$ and $d \neq e$):
1. $Cab=C=C=Cde$
2. A spiro compound with 2 rings sharing 1 spiro carbon, with $a, b$ on one terminal carbon and $d, e$ on the other.

**Idea / Strategy:** Both systems have restricted rotation and different terminal groups ($a \neq b$, $d \neq e$). Apply Condition 3 by counting the number of consecutive $\pi$ bonds (for cumulenes) or the number of rings (for spiro compounds) to determine if the terminal valencies lie in the same plane.

1. $Cab=C=C=Cde$ has **3** consecutive $\pi$ bonds (an **odd** number). Because each $\pi$ bond rotates the plane by $90^\circ$, an odd number of $\pi$ bonds keeps the terminal valencies in the **same plane**. Therefore, it **DOES show GI**.
2. A 2-ring spiro compound has an **even** number of rings (2). The two rings lie in perpendicular planes, placing the terminal valencies in **perpendicular planes**. Therefore, it **does NOT show GI**.

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Stereoisomers | $\text{Configurational} + \text{Conformational}$ | Configurational are non-interconvertible and resolvable; Conformational are interconvertible and non-resolvable |
| End-group rule | $a \neq b$ at each restricted end | Both ends of the restricted bond must carry two different groups ($Cab=Cab$, $Cab=Cbd$, $Cab=Cde$) |
| Cycloalkene $C=C$ GI | $n \ge 8$ carbons | Minimum ring size needed for GI across a ring double bond due to ring strain |
| Cumulene GI | $\text{Odd } \pi\text{-bonds}$ | Odd number of consecutive $\pi$ bonds gives coplanar terminal valencies (even $\pi$ bonds: no GI) |
| Spiro compound GI | $\text{Odd number of rings}$ | Odd number of rings gives coplanar terminal valencies (even number of rings: no GI) |

## Common Mistakes and JEE Traps

- **Trap 1: Checking only one end of a $C=C$ bond.**
  - *Wrong:* Thinking $Caa=Cbd$ shows GI because the right carbon has two different groups ($b \neq d$).
  - *Right:* **Both** ends must have two different groups ($a \neq b$). $Caa=Cbd$ has identical groups ($a, a$) on the left, so it does **not** show GI.

- **Trap 2: Confusing symmetrical and unsymmetrical ketones in oximes/imines.**
  - *Wrong:* Assuming all oximes and imines show GI because of nitrogen's lone pair.
  - *Right:* While nitrogen always has a lone pair and a substituent ($-\text{OH}$ or $-\text{H}$), the **carbon** end must also have two different groups. Only **unsymmetrical** aldehydes/ketones produce imines or oximes that show GI.

- **Trap 3: Applying the $n \ge 8$ rule to saturated disubstituted rings.**
  - *Wrong:* Saying *1,2*-dimethylcyclopropane cannot show GI because the ring has fewer than 8 carbons.
  - *Right:* The $n \ge 8$ rule applies **only** to GI *across a double bond inside a cycloalkene* (due to ring strain of a *trans* double bond). Disubstituted cycloalkanes as small as cyclopropane ($n = 3$) readily show *cis*/*trans* GI.

- **Trap 4: Forgetting Condition 3 in allenes ($Cab=C=Cde$) and 2-ring spiro compounds.**
  - *Wrong:* Concluding $Cab=C=Cde$ shows GI because $a \neq b$ and $d \neq e$.
  - *Right:* $Cab=C=Cde$ has 2 consecutive $\pi$ bonds (even), so its terminal valencies lie in **perpendicular planes**. It violates Condition 3 and shows **no GI**.

## Quick Check (Try It Yourself)

1. Which of the following alkenes will show geometrical isomerism: $Caa=Caa$, $Caa=Cbd$, or $Cab=Cde$?

<details>
<summary>Show Answer & Explanation</summary>

Only **$Cab=Cde$** shows geometrical isomerism.

In $Caa=Caa$ and $Caa=Cbd$, at least one end of the $C=C$ double bond carries two identical groups ($a$ and $a$), violating Condition 2 ($a \neq b$ at each end). In $Cab=Cde$, both ends have two different groups ($a \neq b$ and $d \neq e$), and the terminal valencies lie in the same plane.

</details>

2. Does cyclooctene ($C_8H_{14}$) show geometrical isomerism across its double bond? Explain why or why not.

<details>
<summary>Show Answer & Explanation</summary>

**Yes**, cyclooctene shows geometrical isomerism across its double bond.

In cycloalkenes, geometrical isomerism across the double bond occurs when the ring size is **8 or more carbon atoms** ($n \ge 8$). Smaller rings cannot accommodate a *trans* double bond because of excessive ring strain, whereas an 8-membered ring is large enough for both *cis* and *trans* isomers to exist.

</details>

3. A cumulene has 4 consecutive $\pi$ bonds with different groups at each end ($Cab=C=C=C=Cde$, where $a \neq b$ and $d \neq e$). Will it exhibit geometrical isomerism?

<details>
<summary>Show Answer & Explanation</summary>

**No**, it will not exhibit geometrical isomerism.

Cumulenes with an **even** number of consecutive $\pi$ bonds (here, 4 $\pi$ bonds) have their terminal valencies in **perpendicular planes**, violating Condition 3. Only cumulenes with an **odd** number of consecutive $\pi$ bonds have coplanar terminal valencies and show geometrical isomerism.

</details>

