## Introduction

Every time you stir table sugar into tea, drink a glass of milk, eat a bowl of rice, or wear a cotton shirt, you are interacting with two major classes of carbohydrates: **disaccharides** and **polysaccharides**. Simple monosaccharides like glucose and fructose are single sugar units, much like individual LEGO bricks. When two bricks snap together, they form a **disaccharide**; when dozens or thousands of bricks link into long chains or branched trees, they form a **polysaccharide**.

Why does the way these bricks snap together matter so much? A single change in how two glucose units are linked determines whether a polymer is a digestible energy reserve in a potato or a rigid wood fibre in an oak tree.

**Prerequisites:** Before starting, you should be familiar with the cyclic (Haworth) structures of $\alpha$-D-glucose, $\beta$-D-glucose, $\beta$-D-fructose, and $\beta$-D-galactose, as well as the meaning of specific optical rotation ($[\alpha]$), reducing sugars (Fehling's, Tollen's, and Benedict's tests), and mutarotation.

```mermaid
flowchart TD
    A["Carbohydrates"] --> B["Sugars (Sweet, Crystalline, Water-Soluble)"]
    A --> C["Non-Sugars / Polysaccharides (Tasteless, Amorphous)"]
    B --> D["Monosaccharides (1 unit)"]
    B --> E["Oligosaccharides (2 to 10 units)"]
    E --> F["Disaccharides (2 units): Sucrose, Maltose, Lactose"]
    C --> G["Storage: Starch (Plants), Glycogen (Animals)"]
    C --> H["Structural: Cellulose (Plants)"]
```

---

## Disaccharides: Two Monosaccharides Linked Together

**Oligosaccharides** are sugars that yield $2$ to $10$ monosaccharide units upon hydrolysis. **Disaccharides** are the simplest oligosaccharides: they have the general molecular formula $\text{C}_{12}\text{H}_{22}\text{O}_{11}$ and yield two monosaccharide units (which may be identical or different) on hydrolysis.

How do two cyclic monosaccharides join? They react by losing a water molecule ($\text{H}_2\text{O}$) between two $-\text{OH}$ groups, forming an oxide ($\text{-O-}$) bridge called a **glycosidic linkage**. Whether a disaccharide acts as a **reducing sugar** depends entirely on whether at least one **hemiacetal group** (anomeric carbon with a free $-\text{OH}$) remains unlinked.

Before examining each disaccharide in detail, here is a side-by-side overview of the three key disaccharides:

| Disaccharide | Common Name | Monomeric Units & Linkage | Optical Nature | Reducing Behaviour |
| :--- | :--- | :--- | :--- | :--- |
| **Sucrose** | Cane sugar | $\alpha$-D-glucose ($\text{C}_1$) + $\beta$-D-fructose ($\text{C}_2$); $\alpha\text{-}1,\beta\text{-}2$ glycosidic linkage | Dextrorotatory ($[\alpha] = +66.5^\circ$ / $+66.6^\circ$) | Non-reducing; no mutarotation or osazone |
| **Maltose** | Malt sugar | $\alpha$-D-glucose ($\text{C}_1$) + $\alpha$-D-glucose ($\text{C}_4$); $\alpha\text{-}1,4$ glycosidic linkage | Dextrorotatory | Reducing; undergoes mutarotation, forms oxime & osazone |
| **Lactose** | Milk sugar | $\beta$-D-galactose ($\text{C}_1$) + $\beta$-D-glucose ($\text{C}_4$); $\beta\text{-}1,4$ glycosidic linkage | Dextrorotatory | Reducing |

---

### Sucrose (Cane Sugar)

Sucrose is a white crystalline solid that is soluble in water. When heated above its melting point, it forms a brown substance known as **caramel**.

![Haworth projection of sucrose showing alpha-D-glucose linked to beta-D-fructose](assets/sucrose-haworth.webp)
*Figure: Haworth projection of sucrose illustrating the alpha-1,beta-2 glycosidic linkage between alpha-D-glucose and beta-D-fructose.*

In sucrose, $\text{C}_1$ of $\alpha$-D-glucose is joined to $\text{C}_2$ of $\beta$-D-fructose through an $\alpha\text{-}1,\beta\text{-}2$ glycosidic linkage. Notice what happens to the reactive centres of both rings: $\text{C}_1$ is the anomeric carbon of glucose, and $\text{C}_2$ is the anomeric carbon of fructose. Because **both** reducing groups are locked up in the glycosidic bond, no free hemiacetal group remains in either ring. As a result, sucrose:

- Is a **non-reducing sugar** (it does not reduce Fehling's solution, Tollen's reagent, or Benedict's solution).
- Does **not** form an oxime or an osazone.
- Does **not** undergo mutarotation.

#### Inversion of Cane Sugar

Sucrose itself is dextrorotatory, with a specific rotation of $+66.5^\circ$ (also written as $+66.6^\circ$ in its hydrolysis equation). When sucrose is hydrolysed by boiling with dilute acid (such as dilute $\text{HCl}$ or $\text{H}_2\text{SO}_4$) or by the enzyme **invertase** (found in yeast), it yields an equimolecular mixture of $\text{D}(+)$-glucose and $\text{D}(-)$-fructose:

$$
\text{C}_{12}\text{H}_{22}\text{O}_{11} \text{ (Sucrose, } [\alpha] = +66.6^\circ\text{)} + \text{H}_2\text{O} \xrightarrow{\text{HCl or Invertase}} \text{C}_6\text{H}_{12}\text{O}_6 \text{ (D-glucose, } [\alpha] = +52.7^\circ\text{)} + \text{C}_6\text{H}_{12}\text{O}_6 \text{ (D-fructose, } [\alpha] = -92.2^\circ\text{)}
$$

Let's check the net optical rotation of this equimolecular ($1:1$) mixture. Because $\text{D}(-)$-fructose has a larger magnitude of specific rotation ($-92.2^\circ$) than $\text{D}(+)$-glucose ($+52.7^\circ$), the average specific rotation of the resulting mixture is:

$$
[\alpha]_{\text{mix}} = \frac{+52.7^\circ + (-92.2^\circ)}{2} = \frac{-39.5^\circ}{2} = -19.75^\circ
$$

The sign of optical rotation flips from dextrorotatory ($+$) to laevorotatory ($-$). Therefore, the hydrolysis of cane sugar is called the **inversion of cane sugar** (or **inversion of sucrose**), and the equimolecular mixture of $\text{D}$-glucose and $\text{D}$-fructose is called **invert sugar**.

---

### Maltose (Malt Sugar)

Maltose ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$) is produced by the action of malt which contains the enzyme **diastase** on starch:

![Haworth projection of maltose showing two alpha-D-glucose units in an alpha-1,4 linkage](assets/maltose-haworth.webp)
*Figure: Haworth projection of maltose showing the alpha-1,4-glycosidic linkage and the free hemiacetal group on the right glucose ring.*

$$
2(\text{C}_6\text{H}_{10}\text{O}_5)_n + n\text{H}_2\text{O} \xrightarrow{\text{Diastase}} n\text{C}_{12}\text{H}_{22}\text{O}_{11}
$$

Structurally, maltose consists of two $\alpha$-D-glucose units joined by an $\alpha\text{-}1,4$-glycosidic linkage between $\text{C}_1$ of the first $\alpha$-D-glucose unit (the non-reducing ring) and $\text{C}_4$ of the second $\alpha$-D-glucose unit (the reducing ring).

When maltose is hydrolysed with dilute acids or by the enzyme **maltase**, it yields two molecules of $\text{D}(+)$-glucose:

$$
\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O} \xrightarrow{\text{H}^+ \text{ or Maltase}} 2\,\text{C}_6\text{H}_{12}\text{O}_6 \text{ (}\alpha\text{-D-Glucose)}
$$

Unlike sucrose, the second glucose ring in maltose still has a **free hemiacetal group** at its $\text{C}_1$ carbon. Consequently, maltose:

- Is a **reducing sugar** (reduces Fehling's solution, Tollen's reagent, and Benedict's solution, giving a dark brown with brick-red solution in Benedict's test).
- Forms an oxime and an osazone.
- Undergoes **mutarotation**.

---

### Lactose (Milk Sugar)

Lactose occurs in the milk of all animals and is dextrorotatory. It is composed of one $\beta$-D-galactose unit and one $\beta$-D-glucose unit joined by a $\beta\text{-}1,4$-glycosidic linkage between $\text{C}_1$ of galactose and $\text{C}_4$ of glucose.

![Haworth projection of lactose showing beta-D-galactose linked to beta-D-glucose via a beta-1,4 linkage](assets/lactose-haworth.webp)
*Figure: Haworth projection of lactose showing the beta-1,4-glycosidic linkage between D-galactose and D-glucose.*

When hydrolysed by dilute acids or by the enzyme **lactase**, lactose yields an equimolecular mixture of $\text{D}(+)$-glucose and $\text{D}(+)$-galactose:

$$
\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O} \xrightarrow{\text{H}^+ \text{ or Lactase}} \text{C}_6\text{H}_{12}\text{O}_6 \text{ (D(+)-glucose)} + \text{C}_6\text{H}_{12}\text{O}_6 \text{ (D(+)-galactose)}
$$

Because the $\text{C}_1$ hemiacetal group of the glucose ring remains free (the galactose ring is the non-reducing ring and the glucose ring is the reducing ring), lactose is a **reducing sugar**.

---

## Polysaccharides: Giant Chains of Sugars

**Polysaccharides** are non-sugars tasteless, amorphous solids with the general formula $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ that yield a large number of monosaccharide units on hydrolysis:

$$
(\text{C}_6\text{H}_{10}\text{O}_5)_n + n\text{H}_2\text{O} \xrightarrow{\text{H}^+} n\,\text{C}_6\text{H}_{12}\text{O}_6
$$

In polysaccharides, monosaccharide units are joined together by glycosidic linkages (acetal bonds). Because their anomeric carbons are tied up in acetal linkages (with no significant free reducing groups), polysaccharides are **non-reducing** and do not give positive Benedict's, Fehling's, or Tollen's tests. In nature, they serve either as **food storage** or as **structural material**.

Here is a quick comparison of the three major polysaccharides before we look at each in detail:

| Polysaccharide | Role | Monomer Unit | Glycosidic Linkage & Branching | Key Identifying Feature / Derivative |
| :--- | :--- | :--- | :--- | :--- |
| **Starch** (Amylose, $15\text{–}20\%$) | Plant food storage | $\alpha$-D-glucose | Linear $\alpha\text{-}1,4$ ($60\text{–}300$ units) | Water-soluble; **blue** colour with iodine |
| **Starch** (Amylopectin, $80\text{–}85\%$) | Plant food storage | $\alpha$-D-glucose | Branched: $\alpha\text{-}1,4$ chains ($25\text{–}30$ units) + $\alpha\text{-}1,6$ branching | Water-insoluble; **violet** colour with iodine |
| **Glycogen** | Animal food storage | $\alpha$-D-glucose | Highly branched ($\alpha\text{-}1,4$ and $\alpha\text{-}1,6$ every $5\text{–}6$ units) | Similar to amylopectin, but more densely branched |
| **Cellulose** | Plant skeleton / structure | $\beta$-D-glucose | Linear $\beta\text{-}1,4$ | Rayon (artificial silk); gun-cotton ($12.2\text{–}13.2\%\text{ N}$) |

---

### Starch: Amylose and Amylopectin

**Starch**, $(\text{C}_6\text{H}_{10}\text{O}_5)_n$, is the main contributor of carbohydrates in our diet. It exists exclusively in plants, stored in seeds, roots, and fibres as a food reserve (for example, in rice and potato). When treated with aqueous triiodide ($\text{I}_3^-$), starch turns an intense deep blue colour (the **iodine test**).

![Chemical structure of amylopectin showing alpha-1,4 main chain and alpha-1,6 branch point](assets/amylopectin-structure.webp)
*Figure: Structure of amylopectin illustrating the alpha-1,4-linked glucose chain and an alpha-1,6 glycosidic branch point.*

Starch is not a single polymer it is a mixture of two structurally different polysaccharides made of D-glucose units, which can be separated by heating starch with hot water:

1. **Amylose ($15\text{–}20\%$):** This is the **water-soluble** fraction. It consists of $\alpha$-D-glucose units joined by $\alpha\text{-}1,4$-glycosidic linkages ($\text{C}_1$ of one glucose unit to $\text{C}_4$ of the next). The number of D-glucose units in amylose ranges from $60$ to $300$. An aqueous solution of $\alpha$-amylose gives a **blue** colour with iodine.
2. **Amylopectin ($80\text{–}85\%$):** This is the **water-insoluble** fraction (stable in contact with water). It has a branched-chain structure composed of chains of $25$ to $30$ D-glucose units joined by $\alpha\text{-}1,4$-glycosidic linkages, and these chains are connected to each other by $\alpha\text{-}1,6$-glycosidic linkages (branching at $1,6$). Amylopectin gives a **violet** colour with iodine.

---

### Glycogen

**Glycogen** is the **animal storage** polysaccharide. Like starch, it is a polymer of $\alpha$-D-glucose and has a branched structure similar to amylopectin, but it is **highly branched** branching takes place after every $5$ to $6$ glucose units.

---

### Cellulose

**Cellulose**, $(\text{C}_6\text{H}_{10}\text{O}_5)_n$, is a natural **linear polymer** of $\beta$-D-glucose units joined by $\beta\text{-}1,4$-glycosidic linkages. It serves as the **plant skeleton** the main structural material of trees and other plants. Wood is $50\%$ cellulose, while cotton wool is almost pure cellulose.

Two important industrial materials derived from cellulose are:

- **Artificial silk (Rayon):** The term *rayon* is used collectively to cover all synthetic or manufactured fibres made from cellulose.
- **Cellulose trinitrate (Gun-cotton):** Cellulose nitrates are prepared by reacting cellulose with a mixture of nitric acid and sulphuric acid, where the degree of nitration depends on the acid concentrations and reaction time. **Cellulose trinitrate**, containing $12.2\text{–}13.2\%\text{ N}$, is known as **gun-cotton** and is used in the manufacture of blasting explosives and smokeless powders.

---

## Progressive Worked Examples

### Example 1: Identifying Reducing Behaviour from Linkage Position

**Idea / Strategy:** A disaccharide is a reducing sugar if and only if at least one monosaccharide ring retains a free hemiacetal group (an unlinked anomeric carbon). Check which carbons form the glycosidic linkage in sucrose, maltose, and lactose.

1. **Sucrose:** Linked between $\text{C}_1$ of $\alpha$-D-glucose (anomeric carbon of an aldose) and $\text{C}_2$ of $\beta$-D-fructose (anomeric carbon of a ketose). Neither ring has a free hemiacetal or hemiketal group. Therefore, **sucrose is non-reducing** and does not undergo mutarotation or form an osazone.
2. **Maltose:** Linked between $\text{C}_1$ of one $\alpha$-D-glucose and $\text{C}_4$ of a second $\alpha$-D-glucose. The $\text{C}_1$ anomeric carbon of the second glucose ring is free. Therefore, **maltose is reducing** and undergoes mutarotation.
3. **Lactose:** Linked between $\text{C}_1$ of $\beta$-D-galactose and $\text{C}_4$ of $\beta$-D-glucose. The $\text{C}_1$ anomeric carbon of the glucose ring is free. Therefore, **lactose is reducing**.

---

### Example 2: Explaining the Inversion of Cane Sugar Quantitatively

**Idea / Strategy:** Compare the specific rotation before hydrolysis (pure sucrose) with the equimolecular average specific rotation of the products ($\text{D}(+)$-glucose and $\text{D}(-)$-fructose).

1. Before hydrolysis, aqueous sucrose has $[\alpha] = +66.5^\circ$ (or $+66.6^\circ$), which is **dextrorotatory** ($+$).
2. Hydrolysis with dilute $\text{HCl}$ or invertase produces $1\text{ mol}$ of $\text{D}(+)$-glucose ($[\alpha] = +52.7^\circ$) and $1\text{ mol}$ of $\text{D}(-)$-fructose ($[\alpha] = -92.2^\circ$) per mole of sucrose.
3. Because the mixture is equimolecular, the net specific rotation is the average:

$$
[\alpha]_{\text{net}} = \frac{(+52.7^\circ) + (-92.2^\circ)}{2} = -19.75^\circ
$$

4. Since $\text{D}(-)$-fructose has a greater magnitude of specific rotation than $\text{D}(+)$-glucose, the net sign becomes negative (**laevorotatory**). This reversal in sign is why the process is called **inversion of cane sugar** and the product mixture is called **invert sugar**.

---

### Example 3: Distinguishing Starch Fractions and Polysaccharide Branching

**Idea / Strategy:** Match each polysaccharide or fraction to its monomer stereochemistry ($\alpha$ vs. $\beta$), linkage type ($1,4$ vs. $1,6$), branching frequency, water solubility, and iodine colour.

Suppose you are given four unlabelled samples: **Amylose**, **Amylopectin**, **Glycogen**, and **Cellulose**.

1. **Test 1 (Monomer stereochemistry):** Only **Cellulose** is a linear polymer of $\beta$-D-glucose ($\beta\text{-}1,4$ linkage); the other three are polymers of $\alpha$-D-glucose.
2. **Test 2 (Hot water solubility and iodine colour):** Separating starch in hot water gives a water-soluble fraction (**Amylose**, $15\text{–}20\%$, linear $\alpha\text{-}1,4$ chains of $60\text{–}300$ units, **blue** with iodine) and a water-insoluble fraction (**Amylopectin**, $80\text{–}85\%$, chains of $25\text{–}30$ units with $\alpha\text{-}1,6$ branching, **violet** with iodine).
3. **Test 3 (Branching frequency):** **Glycogen** (animal storage) resembles amylopectin but branches much more frequently every $5\text{ to }6$ glucose units rather than every $25\text{–}30$ units.

---

## Quick Formula Summary

| Quantity | Formula / Reaction | Meaning / Units |
| :--- | :--- | :--- |
| **Disaccharide formula** | $\text{C}_{12}\text{H}_{22}\text{O}_{11}$ | General formula of sucrose, maltose, and lactose |
| **Inversion of sucrose** | $\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O} \xrightarrow{\text{HCl / Invertase}} \text{C}_6\text{H}_{12}\text{O}_6 + \text{C}_6\text{H}_{12}\text{O}_6$ | Yields equimolecular $\text{D}(+)$-glucose ($+52.7^\circ$) and $\text{D}(-)$-fructose ($-92.2^\circ$) |
| **Starch to maltose** | $2(\text{C}_6\text{H}_{10}\text{O}_5)_n + n\text{H}_2\text{O} \xrightarrow{\text{Diastase}} n\text{C}_{12}\text{H}_{22}\text{O}_{11}$ | Enzymatic conversion of starch by diastase (in malt) |
| **Polysaccharide formula** | $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ | General formula of starch, glycogen, and cellulose |
| **Polysaccharide hydrolysis** | $(\text{C}_6\text{H}_{10}\text{O}_5)_n + n\text{H}_2\text{O} \xrightarrow{\text{H}^+} n\,\text{C}_6\text{H}_{12}\text{O}_6$ | Complete hydrolysis yields $n$ monosaccharide units |

---

## Common Mistakes and JEE Traps

1. **Trap 1: Thinking sucrose is a reducing sugar because glucose and fructose are reducing sugars.**
   - **Wrong:** "Sucrose is made of glucose and fructose, so it must reduce Tollen's and Fehling's reagents."
   - **Right:** Both anomeric carbons ($\text{C}_1$ of $\alpha$-D-glucose and $\text{C}_2$ of $\beta$-D-fructose) are locked in the $\alpha\text{-}1,\beta\text{-}2$ glycosidic bond. No free hemiacetal group remains, so sucrose is **non-reducing** and shows **no mutarotation**.

2. **Trap 2: Confusing the linkage and colour of amylose vs. amylopectin.**
   - **Wrong:** "Amylose is branched and gives a violet colour with iodine, while amylopectin is water-soluble."
   - **Right:** **Amylose** ($15\text{–}20\%$) is **water-soluble**, linear ($\alpha\text{-}1,4$, $60\text{–}300$ units), and gives a **blue** colour with iodine. **Amylopectin** ($80\text{–}85\%$) is **water-insoluble**, branched ($\alpha\text{-}1,4$ chains of $25\text{–}30$ units + $\alpha\text{-}1,6$ branches), and gives a **violet** colour with iodine.

3. **Trap 3: Mixing up the enzymes for sucrose, maltose, lactose, and starch.**
   - **Wrong:** "Diastase converts sucrose to glucose and fructose, and invertase converts starch to maltose."
   - **Right:** **Invertase** converts sucrose $\rightarrow$ glucose + fructose; **diastase** converts starch $\rightarrow$ maltose; **maltase** converts maltose $\rightarrow$ glucose; **lactase** converts lactose $\rightarrow$ glucose + galactose.

4. **Trap 4: Confusing $\alpha$-D-glucose and $\beta$-D-glucose in polysaccharides.**
   - **Wrong:** "Cellulose is a linear polymer of $\alpha$-D-glucose, just like amylose."
   - **Right:** Starch (amylose and amylopectin) and glycogen are polymers of **$\alpha$-D-glucose**, whereas cellulose is a linear polymer of **$\beta$-D-glucose** with $\beta\text{-}1,4$-glycosidic linkages.

---

## Quick Check (Try It Yourself)

**Question 1:** Why does an aqueous solution of sucrose become laevorotatory after hydrolysis with dilute $\text{HCl}$, even though sucrose itself is dextrorotatory ($+66.5^\circ$)?

<details>
<summary>Show Answer & Explanation</summary>

Hydrolysis of sucrose produces an equimolecular mixture of $\text{D}(+)$-glucose ($[\alpha] = +52.7^\circ$) and $\text{D}(-)$-fructose ($[\alpha] = -92.2^\circ$). Because $\text{D}(-)$-fructose has a larger magnitude of specific rotation than $\text{D}(+)$-glucose, the resulting equimolecular mixture (invert sugar) has a net negative specific rotation ($-19.75^\circ$) and is therefore laevorotatory.

</details>

**Question 2:** Which of the two components of starch is soluble in hot water, what is its percentage in starch, and what colour does it give with iodine?

<details>
<summary>Show Answer & Explanation</summary>

**Amylose** is the water-soluble component of starch. It makes up $15\text{–}20\%$ of starch, consists of $60\text{–}300$ $\alpha$-D-glucose units joined by $\alpha\text{-}1,4$-glycosidic linkages, and gives a **blue** colour with iodine.

</details>

**Question 3:** How does the branching of glycogen compare with that of amylopectin, and what is the monomer unit in both?

<details>
<summary>Show Answer & Explanation</summary>

Both glycogen and amylopectin are branched polymers of **$\alpha$-D-glucose** (with $\alpha\text{-}1,4$ chains and $\alpha\text{-}1,6$ branch points). However, **glycogen** is much more **highly branched**, with branching occurring after every $5\text{ to }6$ glucose units (compared to chains of $25\text{ to }30$ glucose units in amylopectin).

</details>

