## Introduction

Atoms and molecules are far too small to place on a laboratory balance. Even the tiniest speck of dust visible to the unaided eye contains around $1 \times 10^{16}$ atoms. Because we cannot weigh a single atom directly, chemists compare the mass of one atom against a standard reference atom, much like comparing the weights of different fruits against a standard $1\text{ kg}$ iron block on a balance scale.

In this lesson, you will learn how chemists measure mass at two levels: the microscopic scale (single atoms and molecules in atomic mass units) and the macroscopic laboratory scale (moles of atoms and molecules in grams). You will also learn how to compute weighted averages for elements with multiple isotopes and for mixtures of gases.

**Prerequisites:** You should be comfortable with basic atomic structure (protons, neutrons, and isotopes), percentages, and simple weighted averages.

## Relative Atomic Mass and the Atomic Mass Unit

Before weighing anything, you need a unit and a reference point. Historically, hydrogen being the lightest atom was arbitrarily assigned a mass of $1$ (without units), and all other elements were assigned masses relative to hydrogen. However, in 1961, scientists agreed on a universal standard based on the carbon-12 isotope ($^{12}\text{C}$).

### The 1961 Carbon-12 Standard

In the modern system adopted in 1961, one atom of carbon-12 ($^{12}\text{C}$) is assigned a mass of **exactly $12$ atomic mass units ($\text{a.m.u.}$)**. The masses of all other atoms are expressed relative to $\frac{1}{12}\text{th}$ of the mass of a single $^{12}\text{C}$ atom.

![Carbon-12 isotope symbol showing mass number 12 and atomic number 6](assets/carbon-12-standard.webp)
*Figure: Representation of the carbon-12 isotope used as the 1961 reference standard for relative atomic mass.*

**Relative Atomic Mass (R.A.M.)** is the dimensionless number that tells us how many times heavier one atom of an element is compared to $\frac{1}{12}\text{th}$ of the mass of one $^{12}\text{C}$ atom:

$$
\text{Relative atomic mass} = \frac{\text{Mass of one atom of the element}}{\frac{1}{12} \times (\text{Mass of one } ^{12}\text{C atom})} = \frac{\text{Mass of one atom of the element}}{1\text{ a.m.u.}}
$$

### Atomic Mass Unit ($\text{a.m.u.}$ or $u$)

One **atomic mass unit ($\text{a.m.u.}$)** nowadays replaced by the symbol **$u$** (called **unified mass**) is defined as $\frac{1}{12}\text{th}$ of the mass of one atom of the $^{12}\text{C}$ isotope.

Because the experimentally measured mass of one $^{12}\text{C}$ atom is $1.9924 \times 10^{-23}\text{ g}$, we can derive the exact value of $1\text{ a.m.u.}$ in grams step by step:

$$
1\text{ a.m.u.} = \frac{1}{12} \times 1.9924 \times 10^{-23}\text{ g} = 1.67 \times 10^{-24}\text{ g}
$$

Notice that $\frac{1}{6.022 \times 10^{23}}\text{ g}$ is also equal to $1.66 \times 10^{-24}\text{ g}$ (often written as $1.67 \times 10^{-24}\text{ g}$):

$$
1\text{ a.m.u.} = \frac{1}{N_A}\text{ g} = \frac{1}{6.022 \times 10^{23}}\text{ g} \approx 1.67 \times 10^{-24}\text{ g}
$$

On this scale, the atomic mass of hydrogen is $1.008\text{ a.m.u.}$ and the atomic mass of oxygen is $15.9994\text{ a.m.u.}$ (commonly taken as $16\text{ a.m.u.}$). Remember that these values are relative atomic masses expressed in $\text{a.m.u.}$, not macroscopic gram weights.

## Gram Atomic Mass (GAM)

While $\text{a.m.u.}$ is convenient for single atoms, laboratory balances measure in **grams**. To bridge the gap from one atom to a weighable sample, we scale up from $1$ atom to $1\text{ mole}$ ($N_A = 6.022 \times 10^{23}$ atoms).

![Diagram illustrating 1 mole of carbon-12 atoms equal to 12 grams](assets/mole-c12.webp)
*Figure: Relationship between 1 mole of carbon-12 atoms (Avogadro's number) and its gram atomic mass of 12 grams.*

When the numerical value of an element's atomic mass is expressed in grams instead of $\text{a.m.u.}$, it is called the **Gram Atomic Mass (GAM)**, or the mass of $1\text{ gram atom}$.

$$
\text{Gram Atomic Mass (GAM)} = \text{Mass of } 1\text{ gram atom} = \text{Mass of } 1\text{ mole of atoms} = \text{Mass of } N_A\text{ atoms}
$$

Let us see why the numerical value stays identical when switching from $\text{a.m.u.}$ (for $1$ atom) to grams (for $N_A$ atoms). For oxygen, one atom has a mass of $16\text{ a.m.u.} = 16 \times \frac{1}{N_A}\text{ g}$ (or $16 \times 1.67 \times 10^{-24}\text{ g}$). Multiplying by $N_A = 6.022 \times 10^{23}$ gives:

$$
\text{GAM of oxygen} = \left(\frac{16}{N_A}\text{ g}\right) \times N_A = 16\text{ g}
$$

Equivalently, using numerical values:

$$
\text{Mass of } N_A\text{ atoms of oxygen} = 16 \times 1.67 \times 10^{-24}\text{ g} \times 6.022 \times 10^{23} = 16\text{ g}
$$

The table below compares Relative Atomic Mass, Atomic Mass, and Gram Atomic Mass for nitrogen, helium, and carbon:

| Element | R.A.M. (Relative Atomic Mass) | Atomic Mass (Mass of One Atom) | Gram Atomic Mass (Mass of $N_A$ Atoms) |
| :--- | :--- | :--- | :--- |
| $\text{N}$ | $14$ | $14\text{ a.m.u.}$ | $14\text{ g}$ |
| $\text{He}$ | $4$ | $4\text{ a.m.u.}$ | $4\text{ g}$ |
| $\text{C}$ | $12$ | $12\text{ a.m.u.}$ | $12\text{ g}$ |

## Average Atomic Mass

Most elements in nature do not consist of identical atoms; instead, they exist as a mixture of **isotopes** (atoms with the same atomic number but different mass numbers). For example, natural chlorine is a mixture of $^{35}\text{Cl}$ and $^{37}\text{Cl}$. Because a macroscopic sample contains billions of atoms in their natural proportions, the atomic mass listed on the periodic table is a **weighted average** based on each isotope's percentage abundance.

If an element exists in different isotopic forms (or allotropic forms) having percentage relative abundances $X_1\%, X_2\%, \dots, X_n\%$ with respective relative atomic masses $M_1, M_2, \dots, M_n$, then:

$$
\text{Average Atomic Mass} = \frac{X_1}{100}(M_1) + \frac{X_2}{100}(M_2) + \dots + \frac{X_n}{100}(M_n) = \sum_{i=1}^{n} \frac{X_i}{100} M_i
$$

Note that since $\sum_{i=1}^{n} X_i = 100$, this is identical to writing $\frac{\sum M_i X_i}{\sum X_i}$.

## Relative Molecular Mass and Gram Molecular Mass (GMM)

Just as we measure atoms relative to $\frac{1}{12}\text{th}$ of a $^{12}\text{C}$ atom, we measure molecules the exact same way.

### Relative Molecular Mass

**Relative Molecular Mass** is the number that indicates how many times heavier one molecule of a substance is compared to $\frac{1}{12}\text{th}$ of the mass of one $^{12}\text{C}$ atom. Equivalently, the molecular mass of a substance is the **sum of the atomic masses** of all the atoms present in one molecule:

- Molecular mass of oxygen ($\text{O}_2$) $= 2 \times 16 = 32\text{ a.m.u.}$
- Molecular mass of ozone ($\text{O}_3$) $= 3 \times 16 = 48\text{ a.m.u.}$
- Molecular mass of $\text{HCl} = 1 + 35.5 = 36.5\text{ a.m.u.}$
- Molecular mass of $\text{H}_2\text{SO}_4 = 2(1) + 32 + 4(16) = 98\text{ a.m.u.}$
- Molecular mass of $\text{N}_2 = 2 \times 14 = 28\text{ a.m.u.}$

### Gram Molecular Mass (GMM)

When the numerical value of the molecular mass of a substance is expressed in grams, it becomes the **Gram Molecular Mass (GMM)**, or the mass of $1\text{ gram molecule}$:

$$
\text{Gram Molecular Mass (GMM)} = \text{Mass of } 1\text{ gram molecule} = \text{Mass of } 1\text{ mole of molecules} = \text{Mass of } N_A\text{ molecules}
$$

For example, the GMM of $\text{H}_2\text{SO}_4$ is:

$$
\text{GMM of } \text{H}_2\text{SO}_4 = \left(\frac{98}{N_A}\text{ g}\right) \times N_A = 98\text{ g}
$$

Similarly, for nitrogen gas ($\text{N}_2$), one molecule has a mass of $28\text{ a.m.u.} = 28 \times 1.67 \times 10^{-24}\text{ g}$. Multiplying by $N_A = 6.022 \times 10^{23}$ gives the mass of $1\text{ mole}$ of $\text{N}_2$ molecules:

$$
\text{Mass of } N_A\text{ molecules of } \text{N}_2 = 28 \times 1.67 \times 10^{-24}\text{ g} \times 6.022 \times 10^{23} = 28\text{ g}
$$

Thus, Gram Molecular Mass can be thought of as the absolute mass in grams of $6.022 \times 10^{23}$ molecules of a substance.

## Average Molecular Mass of a Gas Mixture

When multiple non-reacting gases are mixed in a container (such as air, which contains $\text{N}_2$, $\text{O}_2$, and other gases), the mixture behaves as if it had an effective **average molecular mass ($M_{\text{avg}}$)**.

Just as average atomic mass weights each isotope by its abundance, the average molecular mass of a gas mixture divides the **total mass** of all gases by the **total number of moles**:

$$
M_{\text{avg}} = \frac{\text{Total mass of mixture of gases}}{\text{Total moles}} = \frac{M_A n_A + M_B n_B + M_C n_C}{n_A + n_B + n_C} = \frac{\sum M_i n_i}{\sum n_i}
$$

where $n_A, n_B, n_C$ are the moles of gases $A, B, C$ and $M_A, M_B, M_C$ are their respective molar masses.

If we define the **mole fraction** of the $i\text{th}$ gas as $X_i = \frac{n_i}{n_A + n_B + n_C}$, the formula simplifies to:

$$
M_{\text{avg}} = M_A X_A + M_B X_B + M_C X_C = \sum M_i X_i
$$

## Progressive Worked Examples

### Example 1: Average Atomic Mass of Chlorine

Calculate the average atomic mass of chlorine using the following data:

| Isotope | % Natural Abundance | Molar Mass |
| :--- | :--- | :--- |
| $^{35}\text{Cl}$ | $75.77\%$ | $34.9689$ |
| $^{37}\text{Cl}$ | $24.23\%$ | $36.9659$ |

**Idea / Strategy:** Multiply each isotope's mass by its percentage abundance, add the contributions together, and divide by $100$.

**Step 1:** Write the weighted average formula for two isotopes:

$$
(\text{At. wt.})_{\text{avg}} = \frac{M_1 x_1 + M_2 x_2}{x_1 + x_2}
$$

**Step 2:** Substitute the given values ($x_1 + x_2 = 75.77 + 24.23 = 100$):

$$
(\text{At. wt.})_{\text{avg}} = \frac{34.9689 \times 75.77 + 36.9659 \times 24.23}{100} = 35.45
$$

### Example 2: Molar Mass of Naturally Occurring Argon Isotopes

Use the data given in the table below to calculate the molar mass of naturally occurring argon:

| Isotope | Isotopic Molar Mass | Abundance |
| :--- | :--- | :--- |
| $^{36}\text{Ar}$ | $35.96755\text{ g mol}^{-1}$ | $0.337\%$ |
| $^{38}\text{Ar}$ | $37.96272\text{ g mol}^{-1}$ | $0.063\%$ |
| $^{40}\text{Ar}$ | $39.9624\text{ g mol}^{-1}$ | $99.600\%$ |

**Idea / Strategy:** Apply the three-isotope weighted average formula. Because $^{40}\text{Ar}$ makes up $99.600\%$ of natural argon, the final answer should lie very close to $39.96\text{ g mol}^{-1}$.

**Step 1:** Set up the formula for three isotopes:

$$
(\text{At. wt.})_{\text{avg}} = \frac{M_1 x_1 + M_2 x_2 + M_3 x_3}{x_1 + x_2 + x_3}
$$

**Step 2:** Substitute the isotopic molar masses and abundances ($0.337 + 0.063 + 99.600 = 100$):

$$
(\text{At. wt.})_{\text{avg}} = \frac{35.96755 \times 0.337 + 37.96272 \times 0.063 + 39.9624 \times 99.600}{100} = 39.94\text{ g mol}^{-1}
$$

### Example 3: Average Atomic Mass of Oxygen

Oxygen exists as three isotopes: $^{16}_{8}\text{O}$, $^{17}_{8}\text{O}$, and $^{18}_{8}\text{O}$ with relative abundances $90\%$, $7\%$, and $3\%$ respectively. What is the average atomic mass of oxygen?

**Idea / Strategy:** Convert each percentage abundance into a fraction ($x_i = \frac{X_i}{100}$) and compute $M_{\text{avg}} = \sum x_i M_i$.

**Step 1:** Convert percentages to decimal fractions: $0.90$, $0.07$, and $0.03$.

**Step 2:** Multiply by each isotope's mass number and sum:

$$
M_{\text{avg}} = 0.90 \times 16 + 0.07 \times 17 + 0.03 \times 18 = 14.4 + 1.19 + 0.54 = 16.13\text{ a.m.u.} \text{ (or } 16.13\text{ g/mol)}
$$

### Example 4: Finding Natural Abundances from Average Atomic Mass

An element $\text{M}$ has an average atomic mass $M_{\text{avg}} = 51.7$. Find the relative abundances of its two isotopes, $^{50}\text{M}$ and $^{52}\text{M}$, in nature (assuming $\text{M}$ exists in only these two forms).

**Idea / Strategy:** Let the percentage abundance of one isotope be $x\%$ and the other be $(100 - x)\%$, then solve the weighted average equation for $x$.

**Step 1:** Let $^{50}\text{M}$ be $x\%$ and $^{52}\text{M}$ be $(100 - x)\%$.

**Step 2:** Substitute into the average atomic mass formula:

$$
51.7 = \frac{x}{100}(50) + \frac{100 - x}{100}(52)
$$

**Step 3:** Multiply both sides by $100$ and solve for $x$:

$$
5170 = 50x + 5200 - 52x
$$

$$
2x = 30 \implies x = 15
$$

Therefore, natural $\text{M}$ consists of **$15\%$ $^{50}\text{M}$** and **$85\%$ $^{52}\text{M}$**.

### Example 5: Average Molecular Mass of a Gas Mixture

A gaseous mixture of $\text{H}_2$ and $\text{NH}_3$ contains $68\%$ by mass of $\text{NH}_3$. Find the average molecular mass of the mixture.

**Idea / Strategy:** Assume a convenient total mass of $100\text{ g}$ so that mass percentages convert directly into grams, find the moles of each gas, and divide total mass by total moles.

**Step 1:** In $100\text{ g}$ of the mixture, mass of $\text{NH}_3 = 68\text{ g}$ and mass of $\text{H}_2 = 100 - 68 = 32\text{ g}$.

**Step 2:** Calculate moles of each gas ($M_{\text{NH}_3} = 17\text{ g/mol}$, $M_{\text{H}_2} = 2\text{ g/mol}$):

$$
n_{\text{NH}_3} = \frac{68}{17} = 4\text{ mol}, \quad n_{\text{H}_2} = \frac{32}{2} = 16\text{ mol}
$$

**Step 3:** Compute the average molecular mass:

$$
M_{\text{avg}} = \frac{\text{Total mass}}{\text{Total moles}} = \frac{100}{4 + 16} = \frac{100}{20} = 5\text{ g/mol}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Relative Atomic Mass (R.A.M.) | $\frac{\text{Mass of } 1\text{ atom}}{\frac{1}{12} \times \text{Mass of } 1\text{ } ^{12}\text{C atom}}$ | Dimensionless ratio |
| Atomic Mass Unit ($1\text{ a.m.u.}$ or $1\text{ u}$) | $\frac{1}{12} \times 1.9924 \times 10^{-23}\text{ g} = \frac{1}{N_A}\text{ g}$ | $\approx 1.67 \times 10^{-24}\text{ g}$ |
| Gram Atomic Mass (GAM) | $\text{Mass of } N_A\text{ atoms}$ | Grams ($\text{g}$ or $\text{g mol}^{-1}$) |
| Average Atomic Mass | $\sum_{i=1}^{n} \frac{X_i}{100} M_i$ | $X_i = \%$ abundance, $M_i =$ isotopic mass |
| Gram Molecular Mass (GMM) | $\text{Mass of } N_A\text{ molecules}$ | Grams ($\text{g}$ or $\text{g mol}^{-1}$) |
| Average Molecular Mass ($M_{\text{avg}}$) | $\frac{\sum M_i n_i}{\sum n_i} = \sum M_i X_i$ | $n_i =$ moles, $X_i =$ mole fraction |

## Common Mistakes and JEE Traps

1. **Confusing $1\text{ a.m.u.}$ with $1\text{ g}$ (or $52\text{ u}$ with $52\text{ g}$):**
   - *Wrong:* Thinking $52\text{ u}$ of $\text{He}$ contains $13 N_A$ atoms.
   - *Right:* $52\text{ u}$ is a microscopic mass! Since $1\text{ He}$ atom weighs $4\text{ u}$, $52\text{ u}$ of $\text{He}$ is just $\frac{52}{4} = 13\text{ atoms}$ (whereas $52\text{ g}$ of $\text{He}$ is $13\text{ moles} = 13 N_A\text{ atoms}$).

2. **Averaging isotopic masses directly without weighting by abundance:**
   - *Wrong:* Taking $\frac{35 + 37}{2} = 36$ for chlorine.
   - *Right:* Always weight by natural abundance ($75.77\%$ and $24.23\%$), which pulls the average closer to the more abundant isotope ($35.45$).

3. **Using mass fraction instead of mole fraction in $M_{\text{avg}} = \sum M_i X_i$:**
   - *Wrong:* Plugging mass percentages directly into $\sum M_i X_i$ for a gas mixture.
   - *Right:* $X_i$ in $M_{\text{avg}} = \sum M_i X_i$ is the **mole fraction** $\frac{n_i}{\sum n_i}$. If mass percentages are given, first convert masses to moles, then compute $\frac{\text{Total mass}}{\text{Total moles}}$.

## Quick Check (Try It Yourself)

1. What is the mass of $200$ atoms of $^{16}_{8}\text{O}$ in $\text{a.m.u.}$?

<details>
<summary>Show Answer & Explanation</summary>

Mass of $1$ atom of $^{16}_{8}\text{O} = 16\text{ a.m.u.}$

$$
\text{Mass of } 200\text{ atoms} = 200 \times 16\text{ a.m.u.} = 3200\text{ a.m.u.}
$$

</details>

2. What is the mass of one $^{12}\text{C}$ atom in grams?

<details>
<summary>Show Answer & Explanation</summary>

Since $1\text{ a.m.u.} = 1.66 \times 10^{-24}\text{ g}$ (or $1.67 \times 10^{-24}\text{ g}$) and the atomic mass of $^{12}\text{C}$ is $12\text{ a.m.u.}$:

$$
\text{Mass of } 1\text{ atom of } ^{12}\text{C} = 12 \times 1.66 \times 10^{-24}\text{ g} = 1.992 \times 10^{-23}\text{ g}
$$

</details>

3. A gas mixture contains $2\text{ mol}$ of $\text{He}$ ($M = 4\text{ g/mol}$) and $3\text{ mol}$ of $\text{CH}_4$ ($M = 16\text{ g/mol}$). Find the average molecular mass ($M_{\text{avg}}$) of the mixture.

<details>
<summary>Show Answer & Explanation</summary>

Using $M_{\text{avg}} = \frac{M_1 n_1 + M_2 n_2}{n_1 + n_2}$:

$$
M_{\text{avg}} = \frac{(4 \times 2) + (16 \times 3)}{2 + 3} = \frac{8 + 48}{5} = \frac{56}{5} = 11.2\text{ g/mol}
$$

</details>

