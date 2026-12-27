## Introduction

When you receive an unknown inorganic salt in the laboratory, you cannot see the ions inside it with the naked eye. Qualitative analysis identifies these cations and anions through reactions that produce changes easily perceptible to our senses such as the formation of a precipitate, a change in colour, or the evolution of a gas.

Think of anion analysis like a multi-stage security screening at an airport. In **Step-I**, you treat the solid salt with dilute sulphuric acid ($\mathrm{H_2SO_4}$) to screen for anions that readily release gases such as carbonate ($\mathrm{CO_3^{2-}}$), sulphide ($\mathrm{S^{2-}}$), sulphite ($\mathrm{SO_3^{2-}}$), nitrite ($\mathrm{NO_2^-}$), and acetate ($\mathrm{CH_3COO^-}$). If nothing happens, you move to **Step-II**, warming the salt with concentrated sulphuric acid ($\mathrm{H_2SO_4}$) to check for anions like chloride ($\mathrm{Cl^-}$), bromide ($\mathrm{Br^-}$), iodide ($\mathrm{I^-}$), nitrate ($\mathrm{NO_3^-}$), and oxalate ($\mathrm{C_2O_4^{2-}}$).

What if both Step-I and Step-II produce no gas and no positive result? That does not mean the salt has no anion. It means you have reached **Step-III**, which tests specifically for **sulphate ($\mathrm{SO_4^{2-}}$)** and **phosphate ($\mathrm{PO_4^{3-}}$)** anions that do not evolve a characteristic gas with either dilute or concentrated $\mathrm{H_2SO_4}$.

**Prerequisites:** Before starting Step-III, you should know how to prepare a water extract (for water-soluble salts) or a sodium carbonate ($\mathrm{Na_2CO_3}$) extract (for water-insoluble salts), and you should have already ruled out Step-I and Step-II anions through preliminary dry and wet tests.

## Where Step-III Fits in Anion Analysis

Before jumping into reagents and precipitates, it helps to see the exact decision path that brings you to Step-III. Confirmatory wet tests for anions are always performed on an aqueous solution (water extract) if the salt dissolves in water, or on a sodium carbonate extract if the salt is insoluble in water.

To prepare a **sodium carbonate extract**, take $1\text{ g}$ of the salt in a porcelain dish or boiling tube, mix it with about $3\text{ g}$ of solid sodium carbonate ($\mathrm{Na_2CO_3}$), add $15\text{ mL}$ of distilled water, and stir and boil the contents for about $10\text{ minutes}$. Cool, filter, and collect the filtrate as the sodium carbonate extract.

```mermaid
flowchart TD
    A["Preliminary Anion Testing"] --> B["Step-I: Add dil. H2SO4 (cold, then warm)"]
    B -- "Gas evolved" --> C["Test for CO3^2-, S^2-, SO3^2-, NO2-, CH3COO-"]
    B -- "No gas / no positive result" --> D["Step-II: Add conc. H2SO4 (cold, then warm)"]
    D -- "Gas / vapours evolved" --> E["Test for Cl-, Br-, I-, NO3-, C2O4^2-"]
    D -- "No gas / no positive result" --> F["Step-III: Test Water / Na2CO3 Extract"]
    F --> G["Test for Sulphate (SO4^2-)"]
    F --> H["Test for Phosphate (PO4^3-)"]
```

## Summary of Step-III Confirmatory Tests (Table 5)

Once Steps I and II yield no positive result, you perform the wet confirmatory tests summarised in Table 5 of the laboratory manual. Notice how each test uses a specific acid to set up the right chemical environment before adding the precipitating reagent.

| Ion | Confirmatory Test |
| :--- | :--- |
| **Sulphate ($\mathrm{SO_4^{2-}}$)** | **(a)** Take $1\text{ mL}$ water extract of the salt in water or sodium carbonate extract, acidify with dilute hydrochloric acid ($\mathrm{HCl}$), and add $\mathrm{BaCl_2}$ solution. A white precipitate insoluble in conc. $\mathrm{HCl}$ or conc. $\mathrm{HNO_3}$ is obtained. |
| **Sulphate ($\mathrm{SO_4^{2-}}$)** | **(b)** Acidify the aqueous solution or sodium carbonate extract with acetic acid ($\mathrm{CH_3COOH}$) and add lead acetate solution. Appearance of a white precipitate confirms the presence of $\mathrm{SO_4^{2-}}$ ion. |
| **Phosphate ($\mathrm{PO_4^{3-}}$)** | **(a)** Acidify sodium carbonate extract or the aqueous solution of the salt with conc. $\mathrm{HNO_3}$, add ammonium molybdate solution, and heat to boiling. A canary yellow precipitate is formed. |

## Chemistry of Confirmatory Tests for Sulphate ($\mathrm{SO_4^{2-}}$)

### Confirmatory Tests for Sulphate ($\mathrm{SO_4^{2-}}$)

Why do we acidify the extract before adding barium chloride ($\mathrm{BaCl_2}$)? If you are using a sodium carbonate extract, it contains excess carbonate ions ($\mathrm{CO_3^{2-}}$), and other salts might contain ions like sulphite ($\mathrm{SO_3^{2-}}$) that also form white precipitates with $\mathrm{BaCl_2}$. Acidifying the extract with dilute $\mathrm{HCl}$ or acetic acid ($\mathrm{CH_3COOH}$) removes interfering carbonate ions, and testing the resulting white precipitate with concentrated mineral acids ($\mathrm{conc.\ HCl}$ or $\mathrm{conc.\ HNO_3}$) proves it is truly barium sulphate.

### Test (a): Barium Chloride ($\mathrm{BaCl_2}$) Test

When an aqueous solution or sodium carbonate extract of the salt is acidified with dilute $\mathrm{HCl}$ or acetic acid and treated with barium chloride ($\mathrm{BaCl_2}$) solution, a **white precipitate of barium sulphate ($\mathrm{BaSO_4}$)** forms immediately:

$$
\mathrm{Na_2SO_4 + BaCl_2 \longrightarrow BaSO_4 \downarrow + 2NaCl}
$$

Here, $\mathrm{BaSO_4}$ is the white precipitate. Crucially, this precipitate is **insoluble in concentrated $\mathrm{HCl}$ or concentrated $\mathrm{HNO_3}$**. By contrast, if sulphite ($\mathrm{SO_3^{2-}}$) were present, the white precipitate of barium sulphite ($\mathrm{BaSO_3}$) formed with $\mathrm{BaCl_2}$ would dissolve in dilute $\mathrm{HCl}$ with the evolution of $\mathrm{SO_2}$ gas.

### Test (b): Lead Acetate Test

A second independent confirmation uses lead(II) ions. When the aqueous solution or sodium carbonate extract is neutralised with acetic acid ($\mathrm{CH_3COOH}$) and treated with lead acetate solution, $\mathrm{(CH_3COO)_2Pb}$, a **white precipitate of lead sulphate ($\mathrm{PbSO_4}$)** is formed:

$$
\mathrm{Na_2SO_4 + (CH_3COO)_2Pb \longrightarrow PbSO_4 \downarrow + 2CH_3COONa}
$$

Both tests confirm the presence of $\mathrm{SO_4^{2-}}$ ions through the formation of insoluble white sulphate salts.

## Chemistry of the Confirmatory Test for Phosphate ($\mathrm{PO_4^{3-}}$)

### Confirmatory Test for Phosphate ($\mathrm{PO_4^{3-}}$)

Unlike sulphate, phosphate does not have a simple white-precipitate test in Step-III that stands out cleanly on its own. Instead, it relies on forming a striking **canary yellow precipitate** with a molybdenum-containing reagent under strongly acidic, boiling conditions.

### Chemistry of the Ammonium Phosphomolybdate Test

When concentrated nitric acid ($\mathrm{conc.\ HNO_3}$) and ammonium molybdate solution, $\mathrm{(NH_4)_2MoO_4}$, are added to the test solution (aqueous solution or sodium carbonate extract) containing phosphate ions and the mixture is heated to boiling, a yellow colouration in solution or a **canary yellow precipitate of ammonium phosphomolybdate**, $\mathrm{(NH_4)_3[P(Mo_3O_{10})_4]}$, is formed.

Structurally, in this complex anion, **each of the four oxygen atoms of the phosphate group has been replaced by a $\mathrm{Mo_3O_{10}}$ group**. Starting from disodium hydrogen phosphate ($\mathrm{Na_2HPO_4}$), the balanced chemical equation is:

$$
\mathrm{Na_2HPO_4 + 12(NH_4)_2MoO_4 + 23HNO_3 \longrightarrow (NH_4)_3[P(Mo_3O_{10})_4] \downarrow + 2NaNO_3 + 21NH_4NO_3 + 12H_2O}
$$

Notice the exact stoichiometry required for this reaction: $1\text{ mole}$ of $\mathrm{Na_2HPO_4}$ reacts with $12\text{ moles}$ of ammonium molybdate and $23\text{ moles}$ of nitric acid to produce $1\text{ mole}$ of the canary yellow precipitate, along with $2\text{ moles}$ of $\mathrm{NaNO_3}$, $21\text{ moles}$ of $\mathrm{NH_4NO_3}$, and $12\text{ moles}$ of $\mathrm{H_2O}$.

## Progressive Worked Examples

### Example 1: Identifying the Step-III Anion from Lab Observations

A white inorganic salt is dissolved in water to form a clear solution. Preliminary treatment with dilute $\mathrm{H_2SO_4}$ gives no effervescence or vapours, and heating with concentrated $\mathrm{H_2SO_4}$ evolves no gas. Next, two tests are performed on the aqueous solution:
1. Acidifying $1\text{ mL}$ of the solution with $\mathrm{conc.\ HNO_3}$, warming, and adding 4–5 drops of ammonium molybdate solution produces no yellow precipitate.
2. Acidifying the water extract with dilute $\mathrm{HCl}$ and adding $2\text{ mL}$ of $\mathrm{BaCl_2}$ solution yields a white precipitate that remains insoluble in both $\mathrm{conc.\ HNO_3}$ and $\mathrm{conc.\ HCl}$.

Identify the anion present and write the balanced equation for the positive confirmatory test.

**Idea / Strategy:** Use the negative results in Steps I and II to narrow the search to Step-III anions ($\mathrm{SO_4^{2-}}$ and $\mathrm{PO_4^{3-}}$), then interpret each Step-III observation using Table 5.

1. **Interpret Step-I and Step-II:** No effervescence or gas with dilute $\mathrm{H_2SO_4}$ rules out $\mathrm{CO_3^{2-}}$, $\mathrm{SO_3^{2-}}$, $\mathrm{S^{2-}}$, $\mathrm{NO_2^-}$, and $\mathrm{CH_3COO^-}$. No gas with concentrated $\mathrm{H_2SO_4}$ rules out $\mathrm{Cl^-}$, $\mathrm{Br^-}$, $\mathrm{I^-}$, $\mathrm{NO_3^-}$, and $\mathrm{C_2O_4^{2-}}$. Therefore, we must perform Step-III.
2. **Interpret Test 1 (Ammonium molybdate test):** The absence of a canary yellow precipitate after acidifying with $\mathrm{conc.\ HNO_3}$, warming, and adding ammonium molybdate confirms that phosphate ($\mathrm{PO_4^{3-}}$) is absent.
3. **Interpret Test 2 (Barium chloride test):** A white precipitate with $\mathrm{BaCl_2}$ in dilute $\mathrm{HCl}$ that is insoluble in $\mathrm{conc.\ HNO_3}$ and $\mathrm{conc.\ HCl}$ confirms the presence of **sulphate ($\mathrm{SO_4^{2-}}$)**.
4. **Balanced Equation:** Representing the soluble sulphate salt in extract form as $\mathrm{Na_2SO_4}$:

$$
\mathrm{Na_2SO_4 + BaCl_2 \longrightarrow BaSO_4 \downarrow + 2NaCl}
$$

### Example 2: Distinguishing Sulphate from Sulphite Using Acid Solubility

A student adds $\mathrm{BaCl_2}$ solution to an acidified water extract and observes a white precipitate. How can the student be sure the anion is sulphate ($\mathrm{SO_4^{2-}}$) rather than sulphite ($\mathrm{SO_3^{2-}}$), and what happens if lead acetate is used instead on a neutralised extract?

**Idea / Strategy:** Compare the acid-solubility behaviour of $\mathrm{BaSO_4}$ (Table 5) with that of $\mathrm{BaSO_3}$ (Table 2), and apply the second confirmatory test for sulphate.

1. **Test the white precipitate with acid:**
   - If the white precipitate is $\mathrm{BaSO_3}$ (from $\mathrm{SO_3^{2-}}$), it dissolves in dilute $\mathrm{HCl}$ and evolves $\mathrm{SO_2}$ gas (which has a pungent smell of burning sulphur and turns acidified $\mathrm{K_2Cr_2O_7}$ green or discharges acidified $\mathrm{KMnO_4}$ colour).
   - If the white precipitate is $\mathrm{BaSO_4}$ (from $\mathrm{SO_4^{2-}}$), it remains **insoluble** in dilute $\mathrm{HCl}$, $\mathrm{conc.\ HCl}$, and $\mathrm{conc.\ HNO_3}$.
2. **Confirm with lead acetate:** Neutralising the aqueous or sodium carbonate extract with acetic acid and adding lead acetate, $\mathrm{(CH_3COO)_2Pb}$, produces a white precipitate of lead sulphate ($\mathrm{PbSO_4}$):

$$
\mathrm{Na_2SO_4 + (CH_3COO)_2Pb \longrightarrow PbSO_4 \downarrow + 2CH_3COONa}
$$

### Example 3: Stoichiometry and Composition of the Phosphate Confirmatory Test

Suppose $0.05\text{ mol}$ of $\mathrm{Na_2HPO_4}$ in an aqueous extract is treated with excess ammonium molybdate and concentrated $\mathrm{HNO_3}$ and boiled to completion. How many moles of ammonium molybdate and nitric acid are consumed, how many moles of canary yellow precipitate are formed, and how many $\mathrm{Mo}$ atoms are present per formula unit of the precipitate?

**Idea / Strategy:** Use the balanced ammonium phosphomolybdate equation and inspect the coordination formula $(\mathrm{NH_4})_3[\mathrm{P(Mo_3O_{10})_4}]$.

1. **Write the balanced reaction:**

$$
\mathrm{Na_2HPO_4 + 12(NH_4)_2MoO_4 + 23HNO_3 \longrightarrow (NH_4)_3[P(Mo_3O_{10})_4] + 2NaNO_3 + 21NH_4NO_3 + 12H_2O}
$$

2. **Calculate moles of reactants and product for $0.05\text{ mol}$ of $\mathrm{Na_2HPO_4}$:**
   - Moles of $(\mathrm{NH_4})_2\mathrm{MoO_4}$ consumed: $12 \times 0.05 = 0.60\text{ mol}$.
   - Moles of $\mathrm{HNO_3}$ consumed: $23 \times 0.05 = 1.15\text{ mol}$.
   - Moles of $(\mathrm{NH_4})_3[\mathrm{P(Mo_3O_{10})_4}]$ formed: $1 \times 0.05 = 0.05\text{ mol}$.
3. **Count the $\mathrm{Mo}$ atoms per formula unit:** Each of the 4 oxygen atoms of phosphate is replaced by a $\mathrm{Mo_3O_{10}}$ group, giving $4 \times 3 = 12$ molybdenum atoms per formula unit of $(\mathrm{NH_4})_3[\mathrm{P(Mo_3O_{10})_4}]$.

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Barium chloride test ($\mathrm{SO_4^{2-}}$) | $\mathrm{Na_2SO_4 + BaCl_2 \rightarrow BaSO_4 + 2NaCl}$ | Forms white $\mathrm{BaSO_4}$ ppt insoluble in conc. $\mathrm{HCl}$ / conc. $\mathrm{HNO_3}$ |
| Lead acetate test ($\mathrm{SO_4^{2-}}$) | $\mathrm{Na_2SO_4 + (CH_3COO)_2Pb \rightarrow PbSO_4 + 2CH_3COONa}$ | Forms white $\mathrm{PbSO_4}$ ppt in acetic-acid-neutralised extract |
| Ammonium molybdate test ($\mathrm{PO_4^{3-}}$) | $\mathrm{Na_2HPO_4 + 12(NH_4)_2MoO_4 + 23HNO_3 \rightarrow (NH_4)_3[P(Mo_3O_{10})_4] + 2NaNO_3 + 21NH_4NO_3 + 12H_2O}$ | Forms canary yellow ppt of ammonium phosphomolybdate on boiling |
| Precipitate composition ($\mathrm{PO_4^{3-}}$) | $\mathrm{(NH_4)_3[P(Mo_3O_{10})_4]}$ | $1\text{ P}$ atom, $12\text{ Mo}$ atoms ($4\ \mathrm{Mo_3O_{10}}$ groups), $3\ \mathrm{NH_4^+}$ ions per unit |

## Common Mistakes and JEE Traps

1. **Skipping acidification before adding $\mathrm{BaCl_2}$:**
   - **Wrong:** Adding $\mathrm{BaCl_2}$ directly to an unacidified sodium carbonate extract and concluding $\mathrm{SO_4^{2-}}$ is present from a white precipitate.
   - **Right:** Always acidify the water or $\mathrm{Na_2CO_3}$ extract with dilute $\mathrm{HCl}$ (or acetic acid) first, and verify that the white $\mathrm{BaSO_4}$ precipitate is insoluble in $\mathrm{conc.\ HCl}$ or $\mathrm{conc.\ HNO_3}$.

2. **Confusing $\mathrm{BaSO_4}$ with $\mathrm{BaSO_3}$:**
   - **Wrong:** Assuming any white precipitate with $\mathrm{BaCl_2}$ must be $\mathrm{BaSO_4}$.
   - **Right:** Sulphite ($\mathrm{SO_3^{2-}}$) also gives a white precipitate ($\mathrm{BaSO_3}$) with $\mathrm{BaCl_2}$, but $\mathrm{BaSO_3}$ dissolves in dilute $\mathrm{HCl}$ with evolution of $\mathrm{SO_2}$ gas, whereas $\mathrm{BaSO_4}$ is insoluble even in concentrated $\mathrm{HCl}$ or $\mathrm{HNO_3}$.

3. **Using the wrong acid or skipping boiling in the phosphate test:**
   - **Wrong:** Acidifying the phosphate test solution with dilute $\mathrm{HCl}$ or testing in the cold without heating.
   - **Right:** Acidify the aqueous or $\mathrm{Na_2CO_3}$ extract with **concentrated $\mathrm{HNO_3}$**, add ammonium molybdate solution, and **heat to boiling** to obtain the canary yellow precipitate of $(\mathrm{NH_4})_3[\mathrm{P(Mo_3O_{10})_4}]$.

4. **Misremembering the formula of ammonium phosphomolybdate:**
   - **Wrong:** Writing $(\mathrm{NH_4})_3\mathrm{PO_4}\cdot 12\mathrm{MoO_3}$ with the wrong $\mathrm{Mo}$ count or forgetting that $4$ $\mathrm{Mo_3O_{10}}$ groups replace the $4$ oxygens of phosphate.
   - **Right:** Write $(\mathrm{NH_4})_3[\mathrm{P(Mo_3O_{10})_4}]$, which contains $12$ molybdenum atoms and requires $23\text{ moles}$ of $\mathrm{HNO_3}$ per mole of $\mathrm{Na_2HPO_4}$.

## Quick Check (Try It Yourself)

1. A student performs Step-I (dilute $\mathrm{H_2SO_4}$) and Step-II (concentrated $\mathrm{H_2SO_4}$) on an unknown salt and observes no gas evolution in either step. Which two anions should the student test for in Step-III, and what extract is used if the salt is insoluble in water?

<details>
<summary>Show Answer & Explanation</summary>

The student should test for **sulphate ($\mathrm{SO_4^{2-}}$)** and **phosphate ($\mathrm{PO_4^{3-}}$)** in Step-III. If the salt is insoluble in water, the student must prepare and use a **sodium carbonate ($\mathrm{Na_2CO_3}$) extract** (made by boiling $1\text{ g}$ of salt with $3\text{ g}$ of solid $\mathrm{Na_2CO_3}$ and $15\text{ mL}$ of distilled water for about $10\text{ minutes}$, cooling, and filtering).

</details>

2. Write the balanced chemical equation for the confirmatory test of sulphate using lead acetate, and state the acid used to neutralise the extract before adding the reagent.

<details>
<summary>Show Answer & Explanation</summary>

The extract is neutralised with **acetic acid ($\mathrm{CH_3COOH}$)** before adding lead acetate solution, $\mathrm{(CH_3COO)_2Pb}$. A white precipitate of lead sulphate ($\mathrm{PbSO_4}$) confirms $\mathrm{SO_4^{2-}}$:

$$\mathrm{Na_2SO_4 + (CH_3COO)_2Pb \longrightarrow PbSO_4 \downarrow + 2CH_3COONa}$$

</details>

3. In the confirmatory test for phosphate using $\mathrm{Na_2HPO_4}$, ammonium molybdate, and concentrated $\mathrm{HNO_3}$, what is the colour and chemical formula of the precipitate formed upon boiling, and how many moles of $\mathrm{NH_4NO_3}$ are formed per mole of $\mathrm{Na_2HPO_4}$?

<details>
<summary>Show Answer & Explanation</summary>

A **canary yellow precipitate** of **ammonium phosphomolybdate**, $(\mathrm{NH_4})_3[\mathrm{P(Mo_3O_{10})_4}]$, is formed, and **$21\text{ moles}$ of $\mathrm{NH_4NO_3}$** are produced per mole of $\mathrm{Na_2HPO_4}$:

$$
\mathrm{Na_2HPO_4 + 12(NH_4)_2MoO_4 + 23HNO_3 \longrightarrow (NH_4)_3[P(Mo_3O_{10})_4] \downarrow + 2NaNO_3 + 21NH_4NO_3 + 12H_2O}
$$

</details>

