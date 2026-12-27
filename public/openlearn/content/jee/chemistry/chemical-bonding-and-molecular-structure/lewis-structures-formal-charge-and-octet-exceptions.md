## Introduction

Imagine you are building a LEGO house. You do not weld the plastic bricks together from their solid cores; you snap them together using only the studs on their outer surfaces. Atoms behave in much the same way when they form molecules. The deep, inner-shell electrons stay tucked away near the nucleus, while only the outermost electrons the **valence electrons** participate in chemical bonding.

Understanding how these valence electrons are arranged is the foundation of molecular chemistry. It lets us predict whether a molecule will be stable, which atom carries a slight charge, and why certain reactive species like nitrogen dioxide ($\text{NO}_2$) in brown smog pair up when cooled.

**Prerequisites:** Before starting this lesson, you should be familiar with atomic numbers, basic electronic configurations ($1s^2 2s^2 2p^6 \dots$), and the concept of covalent and coordinate (dative) bonds.

---

## Lewis Symbols and Lewis Dot Structures

Before drawing full molecules, we need a simple shorthand to keep track of an atom's outer electrons. According to Lewis, only the outermost shell electrons take part in chemical combination, and these are called **valence electrons**. The inner-shell electrons are well protected and are generally not involved in the bonding process.

![Lewis dot symbols for the second-period elements Li through Ne showing valence electrons](assets/lewis-symbols-period2.webp)
*Figure: Lewis symbols for second-period elements (Li to Ne), where dots represent outer-shell valence electrons.*

To represent these valence electrons cleanly, Lewis introduced **Lewis symbols** (or **Lewis dot structures**): the element's chemical symbol represents the nucleus and protected inner-shell electrons, while dots placed around the symbol represent the valence electrons. The number of dots around the symbol equals the number of valence electrons.

| Element (Period 2) | Valence Shell Configuration | Number of Valence Electrons | Lewis Representation |
| :--- | :--- | :--- | :--- |
| Lithium ($\text{Li}$) | $2s^1$ | $1$ | $\text{Li}$ with $1$ dot |
| Beryllium ($\text{Be}$) | $2s^2$ | $2$ | $\text{Be}$ with $2$ dots |
| Boron ($\text{B}$) | $2s^2 2p^1$ | $3$ | $\text{B}$ with $3$ dots |
| Carbon ($\text{C}$) | $2s^2 2p^2$ | $4$ | $\text{C}$ with $4$ dots |
| Nitrogen ($\text{N}$) | $2s^2 2p^3$ | $5$ | $\text{N}$ with $5$ dots |
| Oxygen ($\text{O}$) | $2s^2 2p^4$ | $6$ | $\text{O}$ with $6$ dots |
| Fluorine ($\text{F}$) | $2s^2 2p^5$ | $7$ | $\text{F}$ with $7$ dots |
| Neon ($\text{Ne}$) | $2s^2 2p^6$ | $8$ | $\text{Ne}$ with $8$ dots |

For monoatomic anions, extra dots are added to match the negative charge for example, $\text{F}^-$ has $8$ valence dots (complete octet) and $\text{O}^{2-}$ has $8$ valence dots.

### Step-by-Step Method to Draw Lewis Structures

When atoms share electrons to form covalent bonds, each shared pair of electrons forms a single bond (or two pairs for a double bond, three pairs for a triple bond). To draw the Lewis electron dot or bond-line structure of inorganic covalent compounds systematically, follow this sequence:

```mermaid
flowchart TD
    A["1. Identify the central atom (least electronegative, never H, or fewer in number)"] --> B["2. Place surrounding atoms around it and draw single bonds"]
    B --> C["3. Complete the octet of all surrounding atoms (add double/triple bonds if needed)"]
    C --> D["4. Place remaining electrons as lone pairs on surrounding and central atoms"]
    D --> E{"5. Is central atom in Period 2?"}
    E -- "Yes" --> F["Must have at most 8 electrons (at most 4 bonds)"]
    E -- "No (Period 3 or lower)" --> G["Can have 8 or more electrons"]
```

Let us unpack the key rules behind this workflow:

1. **Identify the central atom:** The central atom is usually the least electronegative atom in the species. Hydrogen can never be a central atom because its covalency is $1$. Sometimes the central atom is the one present in fewer numbers (for example, $\text{O}$ in $\text{OCl}_2$ or $\text{OBr}_2$, even though oxygen is more electronegative). If neither rule decides it, the atom appearing in the central position of the written formula is the central atom (such as $\text{C}$ in $\text{SCN}^-$).
2. **Connect with single bonds first:** Arrange the surrounding atoms around the central atom and form a single bond between each surrounding atom and the central atom.
3. **Complete surrounding octets:** Make sure the octet of every surrounding atom is complete. If single bonds are not enough, form double or triple bonds between the central atom and surrounding atoms (as in $\text{O}=\text{C}=\text{O}$).
4. **Assign lone pairs:** After forming bonds, show all remaining non-bonding electrons as lone pairs on both the central atom and surrounding atoms.
5. **Check period limits and covalency:** If the central atom belongs to the second period (like $\text{C}$, $\text{N}$, $\text{O}$), it can have at most $8$ electrons (at most $4$ bonds) and can never exceed $8$ electrons. For example, in $\text{NO}_3^-$, nitrogen cannot form five covalent bonds; instead, it forms one double bond, one single bond to $\text{O}^-$, and one coordinate bond to $\text{O}$. If the central atom belongs to the third or lower period, it can accommodate $8$ or more electrons.
6. **Lewis structures of ions:** Distribute negative charge onto surrounding atoms so that none of the surrounding atoms has a complete octet before bonding to the central atom. However, if a surrounding atom's octet is already complete without a negative charge (especially halogens with $7$ valence electrons), it attaches to the central atom through a coordinate covalent bond.

---

## Formal Charge

Lewis dot structures do not show the actual three-dimensional shape of a molecule. Moreover, in a polyatomic ion, the net charge belongs to the ion as a whole rather than sitting on one specific atom. Still, chemists find it very useful to assign a **formal charge** to each individual atom in a Lewis structure a bookkeeping number that compares the valence electrons an atom owns in the molecule with the valence electrons it has as a free, isolated atom.

### The Formal Charge Formula

To find the formal charge $Q_F$ on any atom in a Lewis structure, we subtract all of its unshared (lone pair) electrons and half of its shared (bonding) electrons from its free-atom valence electrons:

$$
Q_F = N_A - N_{L.P.} - \frac{1}{2} N_{B.P.}
$$

Here:
- $N_A$ is the total number of valence electrons in the free atom.
- $N_{L.P.}$ is the total number of non-bonding (lone pair) electrons on that atom.
- $N_{B.P.}$ is the total number of bonding (shared) electrons around that atom.

### Worked Table for $\text{O}_3$, $\text{CO}$, and $\text{NH}_4^+$

Let us apply $Q_F = N_A - N_{L.P.} - \frac{1}{2} N_{B.P.}$ to three classic species: ozone ($\text{O}_3$), carbon monoxide ($\text{CO}$), and the ammonium ion ($\text{NH}_4^+$).

![Lewis resonance structures of ozone (O3) showing lone pairs and formal charges +1, 0, and -1](assets/ozone-lewis-formal-charge.webp)
*Figure: Lewis resonance structures of ozone (O3) illustrating formal charges of +1 on the central oxygen and 0 and -1 on the terminal oxygens.*

| Species | Atom & Bonding Environment | $N_A$ | $N_{L.P.}$ | $N_{B.P.}$ | Calculation of $Q_F$ | Formal Charge |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $\text{O}_3$ | Central $\text{O}(1)$ (one double bond, one single bond, $1$ lone pair) | $6$ | $2$ | $6$ | $6 - 2 - \frac{1}{2}(6)$ | $+1$ |
| $\text{O}_3$ | Terminal $\text{O}(2)$ (double-bonded, $2$ lone pairs) | $6$ | $4$ | $4$ | $6 - 4 - \frac{1}{2}(4)$ | $0$ |
| $\text{O}_3$ | Terminal $\text{O}(3)$ (single-bonded, $3$ lone pairs) | $6$ | $6$ | $2$ | $6 - 6 - \frac{1}{2}(2)$ | $-1$ |
| $\text{CO}$ | Carbon $\text{C}$ (triple bond to $\text{O}$, $1$ lone pair) | $4$ | $2$ | $6$ | $4 - 2 - \frac{1}{2}(6)$ | $-1$ |
| $\text{CO}$ | Oxygen $\text{O}$ (triple bond to $\text{C}$, $1$ lone pair) | $6$ | $2$ | $6$ | $6 - 2 - \frac{1}{2}(6)$ | $+1$ |
| $\text{NH}_4^+$ | Central $\text{N}$ ($4$ single bonds, $0$ lone pairs) | $5$ | $0$ | $8$ | $5 - 0 - \frac{1}{2}(8)$ | $+1$ |
| $\text{NH}_4^+$ | Each $\text{H}$ ($1$ single bond, $0$ lone pairs) | $1$ | $0$ | $2$ | $1 - 0 - \frac{1}{2}(2)$ | $0$ |

Notice that in every case, the sum of all formal charges equals the overall charge of the species: $+1 + 0 + (-1) = 0$ for $\text{O}_3$, $-1 + (+1) = 0$ for $\text{CO}$, and $+1 + 4(0) = +1$ for $\text{NH}_4^+$.

### Using Formal Charges to Select the Lowest-Energy Structure

When more than one valid Lewis structure can be drawn for a molecule or ion, **formal charges help select the lowest-energy (most stable) structure**. Specifically:
- Structures with smaller formal charges (closest to zero) are lower in energy.
- Negative formal charge should reside on the more electronegative element, and positive formal charge on the less electronegative element.
- Like charges should not reside on adjacent atoms. For example, in $\text{N}_2\text{O}$, a structure placing a $+1$ formal charge on oxygen and adjacent positive charges on nitrogen ($\text{N}-\text{N}\equiv\text{O}$ with formal charges $-2, +1, +1$) is not feasible compared to structures where the negative charge sits on oxygen ($\text{N}\equiv\text{N}^+-\text{O}^-$) or on the terminal nitrogen ($\text{N}^-=\text{N}^+=\text{O}$).

---

## Exceptions to the Octet Rule

While the octet rule explains many simple molecules, it fails to account for a large number of stable compounds and reactive intermediates. These failures fall into four distinct categories.

### 1. Incomplete Octet (Hypovalent / Electron-Deficient Molecules)

In these compounds, the octet is **not complete** in the outermost orbit of the central atom meaning the central atom has fewer than $8$ valence electrons after bonding. They are called **hypovalent** or **electron-deficient** molecules.

Common examples include halides and hydrides of Group IIIA ($13\text{th}$ group) elements, as well as several Group 2 and Group 12 halides:
- **$\text{BCl}_3$, $\text{BF}_3$, $\text{AlCl}_3$, $\text{Ga(CH}_3)_3$:** Each central atom ($\text{B}$, $\text{Al}$, $\text{Ga}$) forms $3$ single covalent bonds and has only $6$ valence electrons around it. Because $\text{BF}_3$ has a vacant orbital on boron, it readily acts as a Lewis acid (electron-pair acceptor), for example accepting a lone pair from $\text{NH}_3$ to form the adduct $\text{NH}_3 \rightarrow \text{BF}_3$.
- **$\text{BeCl}_2$ and $\text{HgCl}_2$:** Each central atom ($\text{Be}$, $\text{Hg}$) forms $2$ single covalent bonds and has only $4$ valence electrons in its outermost shell.

### 2. Expansion of Octet (Hypervalent / Electron-Efficient Molecules)

In these compounds, the central atom has **more than $8$ electrons** in its outermost orbit. They are called **hypervalent** or **electron-efficient** molecules.

Elements of the $3\text{rd}$, $4\text{th}$, $5\text{th}$, and $6\text{th}$ periods can expand their octet because they possess **vacant $d$-orbitals** in their valence shell, allowing lone-pair electrons to be promoted (excited) into higher subshells of the same shell in the presence of highly electronegative elements such as $\text{F}$, $\text{O}$, or $\text{Cl}$.

- **$\text{PCl}_5$:** Phosphorus forms $5$ covalent bonds, giving it $10$ valence electrons.
- **$\text{SF}_6$:** Sulfur forms $6$ covalent bonds, giving it $12$ valence electrons.
- **$\text{IF}_7$:** Iodine forms $7$ covalent bonds, giving it $14$ valence electrons.

By contrast, second-period elements like nitrogen and oxygen have no vacant $2d$-orbitals, so molecules like $\text{NF}_5$, $\text{OF}_4$, and $\text{OF}_6$ do not exist.

### 3. Pseudo Inert Gas Configuration Cations ($18$ Outer Electrons)

Unlike noble-gas cations (such as $\text{Na}^+$ with $2, 8$ electrons, or $ns^2 np^6$), certain cations achieve stability with **$18$ electrons** in their outermost orbit ($ns^2 np^6 nd^{10}$). This arrangement is called a **pseudo inert gas configuration**.

Examples include: $\text{Ga}^{3+}$, $\text{Cu}^+$, $\text{Ag}^+$, $\text{Zn}^{2+}$, $\text{Cd}^{2+}$, $\text{Sn}^{4+}$, and $\text{Pb}^{4+}$.

Take gallium ($\text{Ga}$) as an example:
- Neutral $\text{Ga}$: $1s^2, 2s^2 2p^6, 3s^2 3p^6 3d^{10}, 4s^2 4p^1$
- After losing $3$ outer electrons to form $\text{Ga}^{3+}$: $1s^2, 2s^2 2p^6, 3s^2 3p^6 3d^{10}$

The outermost $n = 3$ shell of $\text{Ga}^{3+}$ contains $2 + 6 + 10 = 18$ electrons. Because $d$-electrons shield the nuclear charge poorly, cations with a pseudo inert gas configuration ($ns^2 p^6 d^{10}$) have a higher effective nuclear charge ($Z_{\text{eff}}$) and greater polarising power than inert-gas cations ($ns^2 p^6$) of the same charge for instance, $\text{Cu}^+$ ($2, 8, 18$) makes $\text{CuCl}$ covalent (M.P. $442^\circ\text{C}$), whereas $\text{Na}^+$ ($2, 8$) makes $\text{NaCl}$ ionic (M.P. $800^\circ\text{C}$).

### 4. Odd-Electron Molecules

In **odd-electron molecules**, the central atom has an **unpaired electron** an odd total number of electrons (such as $7\text{ e}^-$ or $11\text{ e}^-$) in its outermost shell. Because of the unpaired electron, these species are paramagnetic and often reactive.

![Lewis resonance structures of the odd-electron molecule nitrogen dioxide (NO2)](assets/no2-lewis-resonance.webp)
*Figure: Lewis resonance structures of nitrogen dioxide (NO2), an odd-electron molecule with an unpaired electron on nitrogen.*

| Odd-Electron Species | Hybridisation of Central Atom | Shape | Bond Angle | Where Unpaired Electron Resides | Dimerisation Behaviour |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $\text{NO}$ |   | Linear |   | Unpaired electron on molecule | Odd-electron oxide |
| $\text{NO}_2$ | $sp^2$ | Bent (angular) |   | One $sp^2$ hybrid orbital | Dimerises when cooled to $-11^\circ\text{C}$ to form $\text{N}_2\text{O}_4$ |
| $\text{ClO}_2$ | Approx. $sp^2$ ($3$ hybrid orbitals) | Bent (angular) | $117^\circ$ | Delocalised over the molecule | Does **not** form a dimer |
| $\text{ClO}_3$ | $sp^3$ | Pyramidal | $119^\circ$ | On $\text{Cl}$ | Readily dimerises: $2\text{ClO}_3 \rightarrow \text{Cl}_2\text{O}_6$ |
| $\text{CH}_3^\bullet$ radical | $sp^2$ | Planar | $120^\circ$ | Unhybridised $p$-orbital | Dimerises: $2\text{CH}_3^\bullet \rightarrow \text{C}_2\text{H}_6$ |
| $\text{CF}_3^\bullet$ radical | $sp^3$ | Pyramidal | $109^\circ 28'$ | One $sp^3$ hybrid orbital |   |

Key structural and reactivity insights for these odd-electron species:
- **$\text{NO}_2$ and $\text{N}_2\text{O}_4$:** In $\text{NO}_2$, the $\text{N}-\text{O}$ bond length lies between a single bond and a double bond due to resonance, and the unpaired electron sits in one $sp^2$ hybrid orbital. $\text{NO}_2$ is a **paramagnetic, brown-coloured gas**. When cooled to $-11^\circ\text{C}$, two $\text{NO}_2$ molecules pair up their unpaired electrons to form **$\text{N}_2\text{O}_4$**, which is a **diamagnetic, white-coloured solid** with no unpaired electrons.
- **$\text{ClO}_2$ vs $\text{ClO}_3$:** In $\text{ClO}_2$ (bond angle $117^\circ$, approx. $sp^2$), the unpaired electron is delocalised, so $\text{ClO}_2$ is stabilised and **does not dimerise**. In contrast, $\text{ClO}_3$ (bond angle $119^\circ$, $sp^3$, pyramidal) has a localised odd electron and **readily dimerises** to $\text{Cl}_2\text{O}_6$.
- **$\text{CH}_3^\bullet$ vs $\text{CF}_3^\bullet$:** In the methyl radical ($\text{CH}_3^\bullet$), carbon is $sp^2$ hybridised (planar, $120^\circ$) with the free electron in an unhybridised $p$-orbital, and two $\text{CH}_3^\bullet$ radicals dimerise to ethane ($\text{C}_2\text{H}_6$). In the trifluoromethyl radical ($\text{CF}_3^\bullet$), fluorine is much more electronegative than hydrogen; it increases the $p$-character in the $\text{C}-\text{F}$ orbitals, pushing carbon into $sp^3$ hybridisation (pyramidal, $109^\circ 28'$) with the free electron in one $sp^3$ hybrid orbital.

---

## Worked Examples

### Example 1: Calculating Formal Charges in Ozone ($\text{O}_3$)

**Idea / Strategy:** Identify the free-atom valence electrons ($N_A$), lone-pair electrons ($N_{L.P.}$), and bonding electrons ($N_{B.P.}$) for each of the three oxygen atoms in the Lewis structure of $\text{O}_3$, then apply $Q_F = N_A - N_{L.P.} - \frac{1}{2} N_{B.P.}$.

In one canonical Lewis structure of ozone, the central oxygen $\text{O}(1)$ has a double bond to $\text{O}(2)$, a single bond to $\text{O}(3)$, and $1$ lone pair.
- Each oxygen atom in its free state has $N_A = 6$ valence electrons.
- For central $\text{O}(1)$: $N_{L.P.} = 2$ (one lone pair) and $N_{B.P.} = 6$ (one double bond $= 4$, one single bond $= 2$).

$$
Q_F(\text{O}_1) = 6 - 2 - \frac{1}{2}(6) = 6 - 2 - 3 = +1
$$

- For double-bonded terminal $\text{O}(2)$: $N_{L.P.} = 4$ (two lone pairs) and $N_{B.P.} = 4$ (one double bond).

$$
Q_F(\text{O}_2) = 6 - 4 - \frac{1}{2}(4) = 6 - 4 - 2 = 0
$$

- For single-bonded terminal $\text{O}(3)$: $N_{L.P.} = 6$ (three lone pairs) and $N_{B.P.} = 2$ (one single bond).

$$
Q_F(\text{O}_3) = 6 - 6 - \frac{1}{2}(2) = 6 - 6 - 1 = -1
$$

The formal charges are $+1$ on the central oxygen, $0$ on the double-bonded terminal oxygen, and $-1$ on the single-bonded terminal oxygen, summing to $0$.

### Example 2: Comparing Formal Charges in $\text{CO}$ and $\text{NH}_4^+$

**Idea / Strategy:** Apply $Q_F = N_A - N_{L.P.} - \frac{1}{2} N_{B.P.}$ to each atom in $\text{CO}$ (triple bond with one lone pair on each atom) and $\text{NH}_4^+$ (four single $\text{N}-\text{H}$ bonds).

1. **For $\text{CO}$** ($:\text{C}\equiv\text{O}:$):
   - Carbon ($N_A = 4$): $N_{L.P.} = 2$, $N_{B.P.} = 6$.

$$
Q_F(\text{C}) = 4 - 2 - \frac{1}{2}(6) = -1
$$

   - Oxygen ($N_A = 6$): $N_{L.P.} = 2$, $N_{B.P.} = 6$.

$$
Q_F(\text{O}) = 6 - 2 - \frac{1}{2}(6) = +1
$$

2. **For $\text{NH}_4^+$**:
   - Nitrogen ($N_A = 5$): $N_{L.P.} = 0$, $N_{B.P.} = 8$ ($4$ single bonds).

$$
Q_F(\text{N}) = 5 - 0 - \frac{1}{2}(8) = +1
$$

   - Each Hydrogen ($N_A = 1$): $N_{L.P.} = 0$, $N_{B.P.} = 2$ ($1$ single bond).

$$
Q_F(\text{H}) = 1 - 0 - \frac{1}{2}(2) = 0
$$

### Example 3: Classifying Octet Exceptions

**Idea / Strategy:** Count the valence electrons around the central atom (for covalent molecules) or in the outermost shell (for cations), and check whether the total is less than $8$, equal to $8$, greater than $8$, $18$, or an odd number.

Classify each species as hypovalent, hypervalent, pseudo inert gas cation, or odd-electron molecule: $\text{BeCl}_2$, $\text{IF}_7$, $\text{Zn}^{2+}$, $\text{ClO}_2$, $\text{Ga(CH}_3)_3$.

- **$\text{BeCl}_2$:** $\text{Be}$ has $2$ single bonds ($4\text{ e}^-$) $\rightarrow$ **incomplete octet (hypovalent / electron-deficient)**.
- **$\text{IF}_7$:** $\text{I}$ has $7$ single bonds ($14\text{ e}^-$) $\rightarrow$ **expanded octet (hypervalent / electron-efficient)**.
- **$\text{Zn}^{2+}$:** Losing $4s^2$ electrons leaves $1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10}$ ($18\text{ e}^-$ in $n = 3$) $\rightarrow$ **pseudo inert gas configuration cation**.
- **$\text{ClO}_2$:** Contains an unpaired electron $\rightarrow$ **odd-electron molecule** (approx. $sp^2$, $117^\circ$, does not dimerise).
- **$\text{Ga(CH}_3)_3$:** $\text{Ga}$ has $3$ single bonds ($6\text{ e}^-$) $\rightarrow$ **incomplete octet (hypovalent / electron-deficient)**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Formal Charge | $Q_F = N_A - N_{L.P.} - \frac{1}{2} N_{B.P.}$ | Electron-bookkeeping charge on an atom in a Lewis structure (dimensionless, in units of elementary charge $e$) |
| Steric Number (for hybridisation) | $\text{S.N.} = \text{Number of }\sigma\text{-bonds} + \text{Number of lone pairs}$ | Determines hybridisation of central atom ($2 \rightarrow sp$, $3 \rightarrow sp^2$, $4 \rightarrow sp^3$, $5 \rightarrow sp^3 d$, $6 \rightarrow sp^3 d^2$, $7 \rightarrow sp^3 d^3$) |

---

## Common Mistakes and JEE Traps

1. **Expanding the octet of Period 2 elements:**
   - *Wrong:* Drawing $\text{NO}_3^-$ with five covalent bonds around nitrogen ($10$ valence electrons).
   - *Right:* Period 2 central atoms ($\text{C}, \text{N}, \text{O}$) have no vacant $2d$-orbitals and can never exceed $8$ electrons (at most $4$ bonds).

2. **Confusing single-bond count with bond multiplicity:**
   - *Wrong:* Saying $\text{NH}_3$ has a "triple bond" because nitrogen forms three bonds.
   - *Right:* $\text{NH}_3$ has **three single bonds**, whereas $\text{N}_2$ ($\text{N}\equiv\text{N}$) has one **triple bond**.

3. **Assuming all odd-electron molecules dimerise:**
   - *Wrong:* Expecting $\text{ClO}_2$ to dimerise into $\text{Cl}_2\text{O}_4$ just like $\text{NO}_2$ dimerises to $\text{N}_2\text{O}_4$ and $\text{ClO}_3$ to $\text{Cl}_2\text{O}_6$.
   - *Right:* In $\text{ClO}_2$, the unpaired electron is delocalised, so $\text{ClO}_2$ does **not** form a dimer.

4. **Assigning the same hybridisation to $\text{CH}_3^\bullet$ and $\text{CF}_3^\bullet$:**
   - *Wrong:* Assuming both radicals are $sp^2$ planar with a $120^\circ$ angle.
   - *Right:* $\text{CH}_3^\bullet$ is $sp^2$ planar ($120^\circ$, free electron in a $p$-orbital), whereas $\text{CF}_3^\bullet$ is $sp^3$ pyramidal ($109^\circ 28'$, free electron in an $sp^3$ orbital) because highly electronegative fluorine increases the $p$-character of the $\text{C}-\text{F}$ orbitals.

---

## Quick Check (Try It Yourself)

1. Calculate the formal charge on the central nitrogen atom and on each hydrogen atom in $\text{NH}_4^+$.

<details>
<summary>Show Answer & Explanation</summary>

Nitrogen has $N_A = 5$ valence electrons, $N_{L.P.} = 0$ lone-pair electrons, and $N_{B.P.} = 8$ bonding electrons ($4$ single bonds).

$$Q_F(\text{N}) = 5 - 0 - \frac{1}{2}(8) = +1$$

Each hydrogen atom has $N_A = 1$, $N_{L.P.} = 0$, and $N_{B.P.} = 2$.

$$Q_F(\text{H}) = 1 - 0 - \frac{1}{2}(2) = 0$$

</details>

2. Explain why $\text{SF}_6$ exists as a stable hypervalent molecule ($12$ valence electrons on sulfur), whereas $\text{OF}_6$ does not exist.

<details>
<summary>Show Answer & Explanation</summary>

Sulfur belongs to the $3\text{rd}$ period and has vacant $3d$-orbitals in its valence shell, allowing it to promote electrons and expand its octet to $12$ electrons in $\text{SF}_6$. Oxygen belongs to the $2\text{nd}$ period and has no vacant $2d$-orbitals, so it cannot expand its octet beyond $8$ electrons and $\text{OF}_6$ does not exist.

</details>

3. Compare the hybridisation, shape, and dimerisation behaviour of $\text{NO}_2$ and $\text{ClO}_2$.

<details>
<summary>Show Answer & Explanation</summary>

- $\text{NO}_2$ has $sp^2$ hybridisation with its unpaired electron in one $sp^2$ hybrid orbital; it is a paramagnetic brown gas that dimerises when cooled to $-11^\circ\text{C}$ to form diamagnetic white solid $\text{N}_2\text{O}_4$.
- $\text{ClO}_2$ has approximately $sp^2$ hybridisation ($3$ hybrid orbitals) and a bond angle of $117^\circ$; its unpaired electron is delocalised, so $\text{ClO}_2$ does not form a dimer.

</details>

