## Introduction

Imagine trying to run a high-performance car with a full tank of petrol, a strong engine, and sturdy tires yet without a single drop of engine oil or spark-plug timing. The car has all the fuel and structural parts it needs, but it still will not run smoothly. In the human body, carbohydrates, proteins, and fats act like the fuel and building materials, while **vitamins** act like those tiny, indispensable regulators that keep metabolic processes running.

Vitamins are organic biomolecules required in very small quantities often just a few milligrams or even micrograms per day yet missing even one of them leads to a specific deficiency disease. Understanding vitamins connects everyday nutrition (why we cook some foods gently, why sunlight matters for bone strength, and why citrus fruits prevent bleeding gums) directly to organic chemistry and JEE-level biomolecule questions.

**Prerequisites:** Before starting this lesson, you should be familiar with basic organic functional groups (such as alcohols and acids), the concept of solubility ("like dissolves like" in water versus oils/fats), and temperature in Kelvin ($T(\text{K}) = T(^\circ\text{C}) + 273$).

---

## Definition and Sources of Vitamins

**Vitamins** are a group of biomolecules required in small amounts for normal metabolic processes and for the life, growth, and health of human beings and animal organisms.

### Sources of Vitamins

Unlike plants, which can synthesize almost all vitamins on their own, the human body cannot synthesize most vitamins. Therefore, most vitamins must be supplied through our diet. There are two notable exceptions where the body obtains vitamins without direct dietary intake of the finished molecule:

![Biological pathway diagram of Vitamin D synthesis and metabolism](assets/vitamin-d-synthesis.webp)
*Figure: Pathway diagram illustrating Vitamin D synthesis and metabolism in humans.*

1. **Intestinal Bacteria Synthesis:** Some members of the **vitamin B-complex** are synthesized by microorganisms present in the human intestinal tract.
2. **Skin Synthesis of Vitamin D:** Vitamin D can either be supplied in food or produced in the skin by the irradiation of **ergosterol** (a sterol present in the body) with **ultraviolet (UV) light**.

$$
\text{Ergosterol (in skin)} \xrightarrow{\text{UV light}} \text{Vitamin D}
$$

---

## Classification of Vitamins

Because the various vitamins share very little chemical similarity, they are designated by alphabet letters **A, B, C, D, E, and K** with several divided into subgroups such as $B_1, B_2, B_3, B_4, B_6, B_{12}, D_1, D_2$, and so on. About **25 vitamins** are known to date.

Intuitively, how a vitamin behaves inside the body depends on what it dissolves in. Just as polar molecules dissolve in water and nonpolar oily molecules dissolve in fats, vitamins split cleanly by solubility with one famous exception.

```mermaid
flowchart TD
    V["Vitamins (~25 known)"] --> W["Water-Soluble<br/>(B-complex, C)"]
    V --> F["Fat-Soluble<br/>(A, D, E, K)"]
    V --> H["Neither Water- nor Fat-Soluble<br/>(Biotin / Vitamin H)"]
    W --> W1["Must be supplied regularly in diet"]
    F --> F1["Stored in liver and adipose tissues"]
```

### Water-Soluble Vitamins (B-Complex and C)

**Vitamin B-complex** and **Vitamin C** are soluble in water. Because they dissolve readily in water rather than being stored in fatty tissues, they **must be supplied regularly in the diet**.

![Chemical structure of ascorbic acid (Vitamin C)](assets/ascorbic-acid-structure.webp)
*Figure: Chemical structure of Vitamin C (ascorbic acid), a water-soluble vitamin.*

### Fat-Soluble Vitamins (A, D, E, and K)

**Vitamins A, D, E, and K** are oily substances that are soluble in fats and oils. Because of their fat solubility, the body stores them in the **liver** and **adipose (fat-storing) tissues**.

![Chemical structure of retinol (Vitamin A)](assets/retinol-structure.webp)
*Figure: Chemical structure of Vitamin A (retinol), a fat-soluble vitamin.*

### Biotin (Vitamin H): The Solubility Exception

**Biotin (Vitamin H)** is a unique exception: it is **neither soluble in water nor in fats**.

---

## Complete Vitamin Reference Table

Lack of a particular vitamin causes a specific **deficiency disease**. Before memorizing the table below, notice the recurring patterns:
- **Heat & light sensitivity:** Water-soluble vitamins like $B_1$ (destroyed above $313\text{ K}$) and $C$ (destroyed by cooking) are fragile to heat, whereas fat-soluble vitamins ($A, D, E, K$) are generally stable to heat (though $K$ is sensitive to light and alkali, and $B_2$ is sensitive to light).
- **Daily dosage scale:** Requirements span four orders of magnitude, from $0.025\text{ mg}$ for Vitamin D to $75\text{ mg}$ for Vitamin C.

| S. No. | Vitamin (Chemical Name) | Solubility & Stability / Daily Dosage | Key Sources | Deficiency Disease(s) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Vitamin A** (Retinal) | Fat- and oil-soluble; stable to heat; promotes growth, vision, and resistance to diseases | Milk, butter, eggs, fish, liver oil, rice, kidney, green vegetables, mangoes, sweet potatoes, carrots, tomatoes | **Xerophthalmia** (hardening of eye), **night blindness**, and **xerosis** (drying of skin) |
| 2 | **Vitamin $B_1$** (Thiamine) | Water-soluble; **destroyed by heat above $313\text{ K}$** | Pulses, nuts, cereals (rice, wheat), rice polishings, yeast, egg yolk, milk, green vegetables, fruits | **Beriberi** (paralysis of legs and general weakness), **loss of appetite** |
| 3 | **Vitamin $B_2$** (Riboflavin / Lactoflavin) | Water-soluble; **sensitive to light**, stable to heat; daily dosage **$2\text{--}3\text{ mg}$** | Milk, yeast, green vegetables, meat, liver, kidney, egg white | Retards general growth, **darkened tongue** (inflammation of tongue), **dermatitis**, and **cheilosis** (cracking at corners of mouth and lips) |
| 4 | **Vitamin $B_6$** (Pyridoxine / Adermin) | Water-soluble | Rice, bran, yeast, molasses, meat, fish, egg yolk | Specific **dermatitis**, **anaemia** in humans, affects **central nervous system (CNS)** |
| 5 | **Vitamin $B_{12}$** (Cyanocobalamin) | Water-soluble; stable to heat | Milk, egg, liver of animals | **Anaemia** (RBC-deficient), **inflammation of tongue and mouth** |
| 6 | **Vitamin H** (Biotin) | **Neither water-soluble nor fat-soluble** | Yeast, liver, kidney, milk | **Dermatitis**, **loss of hair**, and **paralysis** |
| 7 | **Vitamin C** (Ascorbic acid) | Water-soluble; **destroyed by cooking**; daily dosage **$75\text{ mg}$** | Citrus fruits, amla, tomatoes, green leafy vegetables | **Scurvy** (bleeding of gums, pyorrhoea, bleeding of teeth) |
| 8 | **Vitamin D** (Ergocalciferol) | Fat- and oil-soluble; stable to heat, resistant to oxidation; controls **Ca and P metabolism**; daily dosage **$0.025\text{ mg}$** | Milk, butter, eggs, liver, meat (also formed in skin by UV irradiation of ergosterol) | **Rickets** (deformation of bones) and **osteomalacia** (soft bones and joint pain) |
| 9 | **Vitamin E** (Mixture of $\alpha, \beta, \gamma, \delta$ tocopherols) | Fat- and oil-soluble; stable to heat and oxidation; daily dosage **$5\text{ mg}$** | Vegetable oils (wheat germ oil, cottonseed oil, peanut oil, soybean), eggs, milk, fish | Loss of sexual power of reproduction (**sterility**), increased **muscular weakness** |
| 10 | **Vitamin K** (Phylloquinone; mixture of $K_1$ and $K_2$) | Fat- and oil-soluble; stable to heat, **sensitive to light and alkali** | $K_1$: alfalfa, leafy vegetables; $K_2$: mainly in bacteria | **Haemorrhage**; **lengthens blood clotting time** (excessive bleeding in injury) |

---

## Progressive Worked Examples

### Example 1: Solubility Classification and Storage

A student classifies a vitamin sample as "water-soluble" and claims that the body stores large reserves of it in adipose tissue, so it only needs to be consumed occasionally. Identify the two errors in this reasoning, and name the one vitamin that fits neither water-soluble nor fat-soluble categories.

**Idea / Strategy:** Compare the storage and dietary-supply rules for water-soluble versus fat-soluble vitamins, and recall the solubility exception.

1. **Check storage behavior:** Only **fat-soluble vitamins** ($A, D, E, K$) are stored in the **liver and adipose (fat-storing) tissues**. Water-soluble vitamins ($B$-complex and $C$) are not stored in adipose tissue.
2. **Check dietary frequency:** Because water-soluble vitamins are not stored in fat reserves, they **must be supplied regularly in the diet** rather than consumed occasionally.
3. **Identify the exception:** **Biotin (Vitamin H)** is neither soluble in water nor in fats.

---

### Example 2: Thermal Stability and Daily Dosage Ratios

Suppose a cereal dish containing Vitamin $B_1$ (Thiamine) is boiled in water at $100^\circ\text{C}$ ($373\text{ K}$).
(a) Will Vitamin $B_1$ survive the boiling process?
(b) Calculate the ratio of the daily dosage of Vitamin C to the daily dosage of Vitamin D.

**Idea / Strategy:** Compare the cooking temperature in Kelvin against the destruction threshold of Vitamin $B_1$ ($313\text{ K}$), then divide the two daily dosages in consistent units ($\text{mg}$).

1. **Evaluate thermal stability of Vitamin $B_1$:**
   Vitamin $B_1$ (Thiamine) is destroyed by heat above $313\text{ K}$ (which equals $313 - 273 = 40^\circ\text{C}$).
   Since boiling water is at $373\text{ K}$ ($100^\circ\text{C}$), and $373\text{ K} > 313\text{ K}$, **Vitamin $B_1$ will be destroyed** during boiling.
2. **Compute the daily dosage ratio:**
   From the reference table, the daily dosage of Vitamin C is $75\text{ mg}$ and the daily dosage of Vitamin D is $0.025\text{ mg}$.

$$
\text{Ratio} = \frac{\text{Daily dosage of Vitamin C}}{\text{Daily dosage of Vitamin D}} = \frac{75\text{ mg}}{0.025\text{ mg}} = \frac{75}{2.5 \times 10^{-2}} = 3000
$$

   Thus, the daily requirement of Vitamin C is **$3000$ times** that of Vitamin D.

---

### Example 3: Diagnosing Deficiencies from Clinical and Chemical Clues

Identify the missing vitamin in each of the following cases:
(a) A patient has soft bones and joint pain (osteomalacia), and their body fails to properly regulate calcium and phosphorus metabolism despite adequate dietary minerals.
(b) A patient suffers from excessive bleeding after a minor injury and shows lengthened blood clotting time; the missing vitamin is sensitive to light and alkali.
(c) A patient shows cracking at the corners of the mouth and lips (cheilosis) along with a darkened tongue.

**Idea / Strategy:** Match each pair of clinical symptoms and chemical/metabolic properties to the specific vitamin in the reference table.

1. **Case (a):** Calcium ($Ca$) and phosphorus ($P$) metabolism is controlled by **Vitamin D (Ergocalciferol)**, whose deficiency causes **rickets** (bone deformation) and **osteomalacia** (soft bones and joint pain).
2. **Case (b):** Lengthened blood clotting time and **haemorrhage** indicate a deficiency of **Vitamin K (Phylloquinone)**, which is fat-soluble, stable to heat, and **sensitive to light and alkali**.
3. **Case (c):** **Cheilosis** (cracking at the corners of the mouth and lips) and a **darkened tongue** are classic deficiency symptoms of **Vitamin $B_2$ (Riboflavin / Lactoflavin)**.

---

## Quick Formula Summary

| Quantity / Process | Expression / Value | Meaning / Units |
| :--- | :--- | :--- |
| Vitamin D Skin Synthesis | $\text{Ergosterol} \xrightarrow{\text{UV light}} \text{Vitamin D}$ | Ultraviolet irradiation of body sterol |
| Vitamin $B_1$ Destruction Threshold | $T > 313\text{ K}$ ($> 40^\circ\text{C}$) | Thiamine is destroyed above this temperature |
| Vitamin $B_2$ Daily Dosage | $2\text{--}3\text{ mg}$ | Daily requirement of Riboflavin |
| Vitamin C Daily Dosage | $75\text{ mg}$ | Daily requirement of Ascorbic acid |
| Vitamin D Daily Dosage | $0.025\text{ mg}$ | Daily requirement of Ergocalciferol |
| Vitamin E Daily Dosage | $5\text{ mg}$ | Daily requirement of Tocopherols |

---

## Common Mistakes and JEE Traps

- **Wrong:** Classifying Biotin (Vitamin H) as a water-soluble vitamin because it is part of the B-vitamin group in some contexts.
  **Right:** **Biotin (Vitamin H)** is **neither soluble in water nor in fats**.
- **Wrong:** Confusing the two anaemia-causing vitamins ($B_6$ and $B_{12}$) with Vitamin C's bleeding gums.
  **Right:** **Vitamin $B_{12}$** (Cyanocobalamin) causes **RBC-deficient anaemia** and tongue/mouth inflammation, while **Vitamin $B_6$** (Pyridoxine) causes dermatitis, anaemia, and **CNS effects**. **Vitamin C** causes **scurvy** (bleeding gums and teeth).
- **Wrong:** Thinking all fat-soluble vitamins are completely insensitive to light and alkali.
  **Right:** While fat-soluble vitamins are stable to heat, **Vitamin K (Phylloquinone)** is **sensitive to light and alkali** (and among water-soluble vitamins, **$B_2$** is sensitive to light).
- **Wrong:** Mixing up Vitamin A deficiency (night blindness, xerophthalmia, xerosis) with Vitamin E deficiency (sterility, muscular weakness).
  **Right:** **Vitamin A (Retinal)** is linked to **vision and skin/eye health**, whereas **Vitamin E (tocopherols)** is linked to **reproductive power and muscular strength**.

---

## Quick Check (Try It Yourself)

1. Which vitamin is synthesized in human skin when UV light irradiates ergosterol, and what two bone-related deficiency diseases result from its lack?

<details>
<summary>Show Answer & Explanation</summary>

**Vitamin D (Ergocalciferol)** is produced in the skin by the irradiation of ergosterol with ultraviolet (UV) light:

$$
\text{Ergosterol} \xrightarrow{\text{UV light}} \text{Vitamin D}
$$

Its deficiency causes **rickets** (deformation of bones) and **osteomalacia** (soft bones and joint pain), because Vitamin D controls calcium and phosphorus metabolism.

</details>

2. A vitamin is water-soluble, destroyed by heat above $313\text{ K}$, and its deficiency leads to beriberi and loss of appetite. Name the vitamin and its chemical name.

<details>
<summary>Show Answer & Explanation</summary>

The vitamin is **Vitamin $B_1$**, whose chemical name is **Thiamine**. It is water-soluble, destroyed above $313\text{ K}$, and its deficiency causes **beriberi** (paralysis of legs and general weakness) and **loss of appetite**.

</details>

3. Match each deficiency symptom to its vitamin: (i) bleeding gums (scurvy), (ii) cheilosis, (iii) xerophthalmia, (iv) haemorrhage.

<details>
<summary>Show Answer & Explanation</summary>

- (i) Bleeding gums (scurvy): **Vitamin C (Ascorbic acid)**
- (ii) Cheilosis (cracking at corners of mouth and lips): **Vitamin $B_2$ (Riboflavin / Lactoflavin)**
- (iii) Xerophthalmia (hardening of eye): **Vitamin A (Retinal)**
- (iv) Haemorrhage (lengthened blood clotting time): **Vitamin K (Phylloquinone)**

</details>

