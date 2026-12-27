## Introduction

Imagine you are an analytical chemist titrating a sample of iron ore with potassium permanganate, or a chemical engineer designing a water-treatment process using chlorine. In every redox reaction, electrons are transferred from a reducing agent to an oxidizing agent. If your chemical equation does not account for every single atom and every single electron transferred, your stoichiometric calculations how much reagent to add, how much product forms, or how much pollutant remains will be completely wrong.

Think of balancing a redox equation like balancing a double-entry financial ledger. Every dollar spent by one account must appear in another account (charge balance), and every physical item in the inventory must be accounted for before and after the transaction (atom balance). A redox equation is only valid when both ledgers close to zero discrepancy.

**Prerequisites:** Before starting this lesson, you should be comfortable assigning oxidation numbers (oxidation states) to atoms in molecules and polyatomic ions, and identifying which species undergoes oxidation (increase in oxidation number / loss of electrons) and which undergoes reduction (decrease in oxidation number / gain of electrons).

---

## Two Fundamental Criteria for Balanced Redox Equations

Before learning *how* to balance a redox equation, we must know what a finished, valid equation looks like. Every balanced redox equation must satisfy two strict criteria simultaneously.

| Criterion | Meaning | How to Verify |
| :--- | :--- | :--- |
| **Atom Balance (Mass Balance)** | There must be the same number of atoms of each element on the reactant side and the product side. | Count every element ($H$, $O$, $Mn$, $Fe$, etc.) on both sides and confirm equality. |
| **Charge Balance** | The sum of actual net charges on the reactant side must equal the sum of actual net charges on the product side. | Add the ionic charges (multiplied by stoichiometric coefficients) on the left and right sides and confirm equality. |

Why does charge balance matter so much? Because electrons cannot appear out of thin air or vanish into nothingness in a complete chemical equation. If the net charge on the left does not equal the net charge on the right, electrons have been silently created or destroyed!

To satisfy both criteria systematically, chemists use two standard methods:

```mermaid
flowchart TD
    A["Unbalanced Redox Equation"] --> B{"Choose Balancing Method"}
    B --> C["Oxidation Number Change Method (Jonson)"]
    B --> D["Ion-Electron / Half-Cell Method"]
    C --> C1["Equate total O.N. increase & decrease"]
    C1 --> C2["Balance changing atoms, then O (H2O) and H (H+)"]
    D --> D1{"Reaction Medium?"}
    D1 --> E["Acidic Medium (use H2O and H+)"]
    D1 --> F["Basic Medium (use H2O and OH-)"]
```

---

## Method 1: Oxidation Number Change Method

This method was given by **Jonson**. Its core principle is simple: in any balanced redox reaction, the **total increase in oxidation number** across all oxidized atoms must equal the **total decrease in oxidation number** across all reduced atoms. That equivalence guarantees that the electrons lost by the reducing agent equal the electrons gained by the oxidizing agent.

### Step-by-Step Procedure

### Step 1: Identify the Reduction Half (Gain of Electrons)

Select the atom in the oxidizing agent whose oxidation number decreases, and determine the number of electrons gained per atom (or per formula unit).

### Step 2: Identify the Oxidation Half (Loss of Electrons)

Select the atom in the reducing agent whose oxidation number increases, and determine the number of electrons lost per atom (or per formula unit).

### Step 3: Cross-Multiply to Equalize Electron Transfer

Multiply the oxidizing agent by the number of electrons lost by the reducing agent, and multiply the reducing agent by the number of electrons gained by the oxidizing agent.

### Step 4: Balance the Changing Atoms

Balance the number of atoms on both sides whose oxidation numbers actually change during the reaction.

### Step 5: Balance Oxygen and Hydrogen Atoms

To balance oxygen atoms, add $\text{H}_2\text{O}$ molecules to the side deficient in oxygen. Then balance hydrogen atoms by adding $\text{H}^+$ ions to the side deficient in hydrogen (in acidic medium).

---

### Example 1: Nitrate Ions Oxidizing Magnesium in Acidic Medium

**Idea / Strategy:** Assign oxidation numbers to find which element is oxidized ($\text{Mg}$) and which is reduced ($\text{N}$ in $\text{NO}_3^-$). Equalize the number of changing $\text{N}$ atoms first because $\text{N}_2\text{O}$ has two nitrogen atoms, then cross-multiply to match total O.N. increase and decrease, and finally balance $\text{O}$ with $\text{H}_2\text{O}$ and $\text{H}$ with $\text{H}^+$.

**Problem:** Write the skeleton equation and balance the reaction in which nitrate ions in acidic medium oxidize magnesium to $\text{Mg}^{2+}$ ions and themselves get reduced to nitrous oxide ($\text{N}_2\text{O}$).

**Solution:**

Write the skeleton equation:

$$
\text{Mg} + \text{NO}_3^- \rightarrow \text{Mg}^{2+} + \text{N}_2\text{O} + \text{H}_2\text{O}
$$

**Step 1 (Assign oxidation numbers and equalize $\text{N}$ atoms):**
Assign oxidation numbers to each atom: $\text{Mg}$ goes from $0$ to $+2$, and $\text{N}$ goes from $+5$ in $\text{NO}_3^-$ to $+1$ in $\text{N}_2\text{O}$. Since $\text{N}_2\text{O}$ contains $2$ nitrogen atoms, multiply $\text{NO}_3^-$ by $2$ to equalize $\text{N}$ atoms:

$$
\text{Mg} + 2\text{NO}_3^- \rightarrow \text{Mg}^{2+} + \text{N}_2\text{O} + \text{H}_2\text{O}
$$

**Step 2 (Calculate O.N. change):**
For $\text{Mg}$, the oxidation number increases from $0$ to $+2$, which is an increase of $2$ per $\text{Mg}$ atom.
For $\text{N}$, the oxidation number decreases from $+5$ to $+1$, which is a decrease of $4$ per $\text{N}$ atom. Since there are $2$ nitrogen atoms in $2\text{NO}_3^-$, the total decrease is $2 \times 4 = 8$.

**Step 3 (Equalize increase and decrease in O.N.):**
To make the total increase equal to $8$, multiply $\text{Mg}$ by $4$ (since $4 \times 2 = 8$) and keep $2\text{NO}_3^-$ multiplied by $1$:

$$
4\text{Mg} + 2\text{NO}_3^- \rightarrow \text{Mg}^{2+} + \text{N}_2\text{O} + \text{H}_2\text{O}
$$

**Step 4 (Balance atoms other than $\text{O}$ and $\text{H}$):**
Balance $\text{Mg}$ on the product side by placing a coefficient of $4$ before $\text{Mg}^{2+}$:

$$
4\text{Mg} + 2\text{NO}_3^- \rightarrow 4\text{Mg}^{2+} + \text{N}_2\text{O} + \text{H}_2\text{O}
$$

**Step 5 (Balance $\text{O}$ atoms):**
The left side has $2 \times 3 = 6$ oxygen atoms, while the right side currently has $1 + 1 = 2$ oxygen atoms. Add $4$ more $\text{H}_2\text{O}$ molecules to the right side (making $5\text{H}_2\text{O}$ in total):

$$
4\text{Mg} + 2\text{NO}_3^- \rightarrow 4\text{Mg}^{2+} + \text{N}_2\text{O} + 5\text{H}_2\text{O}
$$

**Step 6 (Balance $\text{H}$ atoms in acidic medium):**
The right side now has $5 \times 2 = 10$ hydrogen atoms, while the left side has none. Add $10\text{H}^+$ ions to the left side:

$$
4\text{Mg} + 2\text{NO}_3^- + 10\text{H}^+ \rightarrow 4\text{Mg}^{2+} + \text{N}_2\text{O} + 5\text{H}_2\text{O}
$$

**Check:**
- Atoms: $4\,\text{Mg}$, $2\,\text{N}$, $6\,\text{O}$, $10\,\text{H}$ on both sides.
- Charge: Left $= 0 + 2(-1) + 10(+1) = +8$; Right $= 4(+2) + 0 + 0 = +8$. Both criteria are satisfied.

---

## Method 2: Ion-Electron Method (Half-Cell Method)

The ion-electron method (also called the half-cell method) splits the overall redox reaction into two separate half-reactions one for oxidation and one for reduction balances each half-reaction individually for mass and charge, and then recombines them. Because $\text{H}^+$ ions are available in acidic solutions and $\text{OH}^-$ ions are available in basic solutions, the procedure differs slightly depending on the medium.

### Balancing in Acidic Medium (9-Step Procedure)

Follow these nine steps when balancing a reaction in acidic medium (especially when converting a full molecular equation):

### Step 1: Assign Oxidation Numbers

Assign the oxidation number to every element present in the reaction.

### Step 2: Convert to Ionic Form

Eliminate spectator elements or ions species that undergo neither oxidation nor reduction to write the net ionic skeleton.

### Step 3: Identify Oxidation and Reduction

Identify which species experiences an increase in oxidation number (oxidation) and which experiences a decrease in oxidation number (reduction).

### Step 4: Split into Two Half-Reactions

Separate the ionic equation into an oxidation half-reaction and a reduction half-reaction.

### Step 5: Balance Atoms Other Than O and H

In each half-reaction, balance all atoms except oxygen and hydrogen.

### Step 6: Balance O and H Atoms

For each excess oxygen atom on one side, add one $\text{H}_2\text{O}$ molecule to the opposite side and two $\text{H}^+$ ions to the same side (equivalently, balance $\text{O}$ using $\text{H}_2\text{O}$ and then balance $\text{H}$ using $\text{H}^+$).

### Step 7: Balance Charge Using Electrons

Balance the electrical charge in each half-reaction by adding electrons ($\text{e}^-$) to the electrically more positive side.

### Step 8: Equalize Electrons and Add Half-Reactions

Multiply each half-reaction by a suitable integer so that the number of electrons lost equals the number of electrons gained, then add the two half-reactions together to cancel $\text{e}^-$.

### Step 9: Convert Back to Molecular Form

If the original problem was given as a molecular equation, re-introduce the spectator species removed in Step 2 to obtain the final balanced molecular equation.

---

### Example 2: Permanganate Oxidizing Oxalate in Acidic Medium

**Idea / Strategy:** Because the problem is already given in terms of ions ($\text{MnO}_4^-$ and $\text{C}_2\text{O}_4^{2-}$), we start directly with the ionic form, split into oxidation and reduction half-reactions, balance $\text{C}$ and $\text{Mn}$ first, then $\text{O}$ with $\text{H}_2\text{O}$, $\text{H}$ with $\text{H}^+$, and charge with $\text{e}^-$.

**Problem:** Balance the reaction in which permanganate ion ($\text{MnO}_4^-$) oxidizes oxalate ions ($\text{C}_2\text{O}_4^{2-}$) in acidic medium to carbon dioxide ($\text{CO}_2$) and is reduced to $\text{Mn}^{2+}$ ions.

**Solution:**

The skeleton equation is:

$$
\text{MnO}_4^- + \text{C}_2\text{O}_4^{2-} + \text{H}^+ \rightarrow \text{Mn}^{2+} + \text{CO}_2 + \text{H}_2\text{O}
$$

**Step 1 (Indicate oxidation numbers):**
$\text{Mn}$ is $+7$ in $\text{MnO}_4^-$ and $+2$ in $\text{Mn}^{2+}$.
$\text{C}$ is $+3$ in $\text{C}_2\text{O}_4^{2-}$ and $+4$ in $\text{CO}_2$.

**Step 2 (Split into half-reactions and balance non-O/H atoms):**
In the oxidation half-reaction, balance $\text{C}$ by placing $2$ before $\text{CO}_2$:

$$
\text{C}_2\text{O}_4^{2-} \rightarrow 2\text{CO}_2 \quad (\text{Oxidation half})
$$

$$
\text{MnO}_4^- \rightarrow \text{Mn}^{2+} \quad (\text{Reduction half})
$$

**Step 3 (Balance O atoms with $\text{H}_2\text{O}$):**
In the oxidation half, $\text{O}$ is already balanced ($4$ on each side). In the reduction half, add $4\text{H}_2\text{O}$ to the right side:

$$
\text{C}_2\text{O}_4^{2-} \rightarrow 2\text{CO}_2
$$

$$
\text{MnO}_4^- \rightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}
$$

**Step 4 (Balance H atoms with $\text{H}^+$):**
Add $8\text{H}^+$ to the left side of the reduction half-reaction:

$$
\text{C}_2\text{O}_4^{2-} \rightarrow 2\text{CO}_2
$$

$$
\text{MnO}_4^- + 8\text{H}^+ \rightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}
$$

**Step 5 (Balance charge with electrons):**
For the oxidation half, charge is $-2$ on the left and $0$ on the right, so add $2\text{e}^-$ to the right. For the reduction half, charge is $-1 + 8 = +7$ on the left and $+2$ on the right, so add $5\text{e}^-$ to the left:

$$
\text{C}_2\text{O}_4^{2-} \rightarrow 2\text{CO}_2 + 2\text{e}^-
$$

$$
\text{MnO}_4^- + 5\text{e}^- + 8\text{H}^+ \rightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}
$$

**Step 6 (Equalize electrons and add):**
Multiply the oxidation half-reaction by $5$ and the reduction half-reaction by $2$ so both involve $10\text{e}^-$:

$$
5\text{C}_2\text{O}_4^{2-} \rightarrow 10\text{CO}_2 + 10\text{e}^-
$$

$$
2\text{MnO}_4^- + 10\text{e}^- + 16\text{H}^+ \rightarrow 2\text{Mn}^{2+} + 8\text{H}_2\text{O}
$$

Adding the two equations cancels $10\text{e}^-$:

$$
2\text{MnO}_4^- + 5\text{C}_2\text{O}_4^{2-} + 16\text{H}^+ \rightarrow 10\text{CO}_2 + 2\text{Mn}^{2+} + 8\text{H}_2\text{O}
$$

**Check:**
- Atoms: $2\,\text{Mn}$, $10\,\text{C}$, $28\,\text{O}$, $16\,\text{H}$ on both sides.
- Charge: Left $= 2(-1) + 5(-2) + 16(+1) = +4$; Right $= 0 + 2(+2) + 0 = +4$.

---

### Example 3: Full Molecular Equation in Acidic Medium ($\text{FeSO}_4 + \text{KMnO}_4 + \text{H}_2\text{SO}_4$)

**Idea / Strategy:** Strip away the spectator ions ($\text{K}^+$ and $\text{SO}_4^{2-}$) to balance the core redox reaction in ionic form first, and then reassemble the molecular formulas cleanly at the end.

**Problem:** Balance the following redox reaction using the ion-electron method:

$$
\text{FeSO}_4 + \text{KMnO}_4 + \text{H}_2\text{SO}_4 \rightarrow \text{Fe}_2(\text{SO}_4)_3 + \text{MnSO}_4 + \text{K}_2\text{SO}_4 + \text{H}_2\text{O}
$$

**Solution:**

**Step 1 (Assign oxidation numbers):**
In $\text{FeSO}_4$, $\text{Fe}$ is $+2$; in $\text{Fe}_2(\text{SO}_4)_3$, $\text{Fe}$ is $+3$.
In $\text{KMnO}_4$, $\text{Mn}$ is $+7$; in $\text{MnSO}_4$, $\text{Mn}$ is $+2$.
$\text{K}$ ($+1$), $\text{H}$ ($+1$), $\text{S}$ ($+6$), and $\text{O}$ ($-2$) do not change their oxidation numbers.

**Step 2 (Convert to ionic form by removing spectator species):**

$$
\text{Fe}^{2+} + \text{MnO}_4^- \rightarrow \text{Fe}^{3+} + \text{Mn}^{2+}
$$

**Step 3 & Step 4 (Identify and split into half-reactions):**
- Oxidation: $\text{Fe}^{2+} \rightarrow \text{Fe}^{3+}$ ($\text{Fe}$ goes from $+2$ to $+3$)
- Reduction: $\text{MnO}_4^- \rightarrow \text{Mn}^{2+}$ ($\text{Mn}$ goes from $+7$ to $+2$)

**Step 5 (Balance atoms other than O and H):**
$\text{Fe}$ and $\text{Mn}$ are already balanced ($1$ on each side).

**Step 6 (Balance O and H atoms):**
The oxidation half has no $\text{O}$ or $\text{H}$. In the reduction half, add $4\text{H}_2\text{O}$ to the right and $8\text{H}^+$ to the left:

$$
\text{Fe}^{2+} \rightarrow \text{Fe}^{3+}
$$

$$
8\text{H}^+ + \text{MnO}_4^- \rightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}
$$

**Step 7 (Balance charge with electrons):**

$$
\text{Fe}^{2+} \rightarrow \text{Fe}^{3+} + \text{e}^-
$$

$$
5\text{e}^- + 8\text{H}^+ + \text{MnO}_4^- \rightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}
$$

**Step 8 (Equalize electrons and add):**
Multiply the oxidation half by $5$ and the reduction half by $1$, then add:

$$
5\text{Fe}^{2+} + 8\text{H}^+ + \text{MnO}_4^- \rightarrow 5\text{Fe}^{3+} + \text{Mn}^{2+} + 4\text{H}_2\text{O}
$$

This is the balanced redox equation in ionic form.

**Step 9 (Convert back to molecular form):**
Re-introduce $\text{K}^+$ and $\text{SO}_4^{2-}$. Notice that $5\text{Fe}^{3+}$ would form $\frac{5}{2}\text{Fe}_2(\text{SO}_4)_3$, and $1\text{KMnO}_4$ would form $\frac{1}{2}\text{K}_2\text{SO}_4$:

$$
5\text{FeSO}_4 + \text{KMnO}_4 + 4\text{H}_2\text{SO}_4 \rightarrow \frac{5}{2}\text{Fe}_2(\text{SO}_4)_3 + \text{MnSO}_4 + \frac{1}{2}\text{K}_2\text{SO}_4 + 4\text{H}_2\text{O}
$$

Multiply the entire equation by $2$ to obtain whole-number coefficients:

$$
10\text{FeSO}_4 + 2\text{KMnO}_4 + 8\text{H}_2\text{SO}_4 \rightarrow 5\text{Fe}_2(\text{SO}_4)_3 + 2\text{MnSO}_4 + 8\text{H}_2\text{O} + \text{K}_2\text{SO}_4
$$

---

### Balancing in Basic Medium (6-Step Procedure)

In basic medium, free $\text{H}^+$ ions are scarce, whereas $\text{OH}^-$ ions and $\text{H}_2\text{O}$ molecules are abundant. We use a 6-step procedure where hydrogen is balanced without ever introducing $\text{H}^+$:

### Step 1: Write the Skeleton Equation and Assign Oxidation Numbers

Identify the oxidation numbers of all atoms to determine what is oxidized and what is reduced.

### Step 2: Split into Two Half-Reactions

Write the oxidation half-reaction and reduction half-reaction separately, balancing all atoms other than $\text{O}$ and $\text{H}$.

### Step 3: Balance Oxygen Atoms Using $\text{H}_2\text{O}$

Add $\text{H}_2\text{O}$ molecules to the side deficient in oxygen.

### Step 4: Balance Hydrogen Atoms Using $\text{H}_2\text{O}$ and $\text{OH}^-$

Add $\text{H}_2\text{O}$ molecules to the side deficient in hydrogen, and add an **equal number** of $\text{OH}^-$ ions to the **opposite** side. (Since $\text{H}_2\text{O}$ has one more $\text{H}$ than $\text{OH}^-$, each pair of $\text{H}_2\text{O}$ on one side and $\text{OH}^-$ on the other adds $1$ net $\text{H}$ atom while keeping $\text{O}$ balanced!)

### Step 5: Balance Charge Using Electrons

Add electrons ($\text{e}^-$) to the more positive side of each half-reaction.

### Step 6: Equalize Electrons and Add

Multiply the half-reactions by suitable integers to equalize electrons lost and gained, add them together, and cancel any common $\text{H}_2\text{O}$ or $\text{OH}^-$ species.

---

### Example 4: Disproportionation of Chlorine ($\text{Cl}_2$) in Basic Medium

**Idea / Strategy:** Chlorine ($\text{Cl}_2$, oxidation state $0$) is both oxidized to $\text{ClO}_3^-$ ($+5$) and reduced to $\text{Cl}^-$ ($-1$) in a disproportionation reaction. Use $\text{Cl}_2$ as the reactant in *both* half-reactions, balance $\text{Cl}$ atoms first, and apply the basic-medium $\text{H}_2\text{O}/\text{OH}^-$ rule.

**Problem:** Balance the reaction in which chlorine reacts with base to form chlorate ion ($\text{ClO}_3^-$), chloride ion ($\text{Cl}^-$), and water:

$$
\text{Cl}_2 + \text{OH}^- \rightarrow \text{Cl}^- + \text{ClO}_3^- + \text{H}_2\text{O}
$$

**Solution:**

**Step 1 (Assign oxidation numbers):**
$\text{Cl}$ in $\text{Cl}_2$ is $0$; in $\text{Cl}^-$ it is $-1$; in $\text{ClO}_3^-$ it is $+5$. Thus, chlorine is the only element undergoing a change in oxidation number.

**Step 2 (Write half-reactions and balance $\text{Cl}$ atoms):**

$$
\text{Cl}_2 \rightarrow 2\text{ClO}_3^- \quad (\text{Oxidation half})
$$

$$
\text{Cl}_2 \rightarrow 2\text{Cl}^- \quad (\text{Reduction half})
$$

**Step 3 (Balance O atoms with $\text{H}_2\text{O}$):**
The oxidation half needs $6$ oxygen atoms on the left; the reduction half has no oxygen:

$$
\text{Cl}_2 + 6\text{H}_2\text{O} \rightarrow 2\text{ClO}_3^-
$$

$$
\text{Cl}_2 \rightarrow 2\text{Cl}^-
$$

**Step 4 (Balance H atoms in basic medium):**
In the oxidation half, the left side has $12\,\text{H}$ atoms and the right side has $0$. Add $12\text{H}_2\text{O}$ to the right (H-deficient) side and $12\text{OH}^-$ to the left (opposite) side:

$$
\text{Cl}_2 + 6\text{H}_2\text{O} + 12\text{OH}^- \rightarrow 2\text{ClO}_3^- + 12\text{H}_2\text{O}
$$

Simplifying $\text{H}_2\text{O}$ gives:

$$
\text{Cl}_2 + 12\text{OH}^- \rightarrow 2\text{ClO}_3^- + 6\text{H}_2\text{O}
$$

**Step 5 (Balance charge with electrons):**
For the oxidation half, left charge is $-12$ and right charge is $-2$, so add $10\text{e}^-$ to the right. For the reduction half, left charge is $0$ and right charge is $-2$, so add $2\text{e}^-$ to the left:

$$
\text{Cl}_2 + 12\text{OH}^- \rightarrow 2\text{ClO}_3^- + 6\text{H}_2\text{O} + 10\text{e}^-
$$

$$
\text{Cl}_2 + 2\text{e}^- \rightarrow 2\text{Cl}^-
$$

**Step 6 (Equalize electrons and add):**
Multiply the reduction half-reaction by $5$ so both involve $10\text{e}^-$, then add:

$$
\text{Cl}_2 + 12\text{OH}^- \rightarrow 2\text{ClO}_3^- + 6\text{H}_2\text{O} + 10\text{e}^-
$$

$$
5\text{Cl}_2 + 10\text{e}^- \rightarrow 10\text{Cl}^-
$$

Adding gives:

$$
6\text{Cl}_2 + 12\text{OH}^- \rightarrow 2\text{ClO}_3^- + 10\text{Cl}^- + 6\text{H}_2\text{O}
$$

Dividing throughout by $2$ yields the simplest whole-number balanced equation:

$$
3\text{Cl}_2 + 6\text{OH}^- \rightarrow \text{ClO}_3^- + 5\text{Cl}^- + 3\text{H}_2\text{O}
$$

---

### Example 5: Balancing $\text{Cr(OH)}_3 + \text{IO}_3^-$ in Basic Medium

**Idea / Strategy:** Neither $\text{H}_2\text{O}$ nor $\text{OH}^-$ is shown in the skeleton equation, so we let the basic-medium balancing rules generate them automatically in each half-reaction and then cancel duplicates at the end.

**Problem:** Balance the following redox reaction in basic medium:

$$
\text{Cr(OH)}_3 + \text{IO}_3^- \xrightarrow{\text{OH}^-} \text{I}^- + \text{CrO}_4^{2-}
$$

**Solution:**

**Step 1 & Step 2 (Split into half-reactions):**
$\text{Cr}$ is oxidized from $+3$ in $\text{Cr(OH)}_3$ to $+6$ in $\text{CrO}_4^{2-}$, while $\text{I}$ is reduced from $+5$ in $\text{IO}_3^-$ to $-1$ in $\text{I}^-$:

$$
\text{Cr(OH)}_3 \rightarrow \text{CrO}_4^{2-} \quad (\text{Oxidation half})
$$

$$
\text{IO}_3^- \rightarrow \text{I}^- \quad (\text{Reduction half})
$$

**Step 3 (Balance O atoms with $\text{H}_2\text{O}$):**
$\text{Cr(OH)}_3$ has $3\,\text{O}$ and $\text{CrO}_4^{2-}$ has $4\,\text{O}$, so add $1\text{H}_2\text{O}$ to the left. $\text{IO}_3^-$ has $3\,\text{O}$ and $\text{I}^-$ has $0$, so add $3\text{H}_2\text{O}$ to the right:

$$
\text{H}_2\text{O} + \text{Cr(OH)}_3 \rightarrow \text{CrO}_4^{2-}
$$

$$
\text{IO}_3^- \rightarrow \text{I}^- + 3\text{H}_2\text{O}
$$

**Step 4 (Balance H atoms in basic medium):**
- Oxidation half: Left has $2 + 3 = 5\,\text{H}$; right has $0\,\text{H}$. Add $5\text{H}_2\text{O}$ to the right and $5\text{OH}^-$ to the left:

$$
5\text{OH}^- + \text{H}_2\text{O} + \text{Cr(OH)}_3 \rightarrow \text{CrO}_4^{2-} + 5\text{H}_2\text{O}
$$

Canceling $1\text{H}_2\text{O}$ from both sides gives:

$$
5\text{OH}^- + \text{Cr(OH)}_3 \rightarrow \text{CrO}_4^{2-} + 4\text{H}_2\text{O}
$$

- Reduction half: Left has $0\,\text{H}$; right has $6\,\text{H}$. Add $6\text{H}_2\text{O}$ to the left and $6\text{OH}^-$ to the right:

$$
\text{IO}_3^- + 6\text{H}_2\text{O} \rightarrow \text{I}^- + 3\text{H}_2\text{O} + 6\text{OH}^-
$$

Canceling $3\text{H}_2\text{O}$ from both sides gives:

$$
\text{IO}_3^- + 3\text{H}_2\text{O} \rightarrow \text{I}^- + 6\text{OH}^-
$$

**Step 5 (Balance charge with electrons):**

$$
5\text{OH}^- + \text{Cr(OH)}_3 \rightarrow \text{CrO}_4^{2-} + 4\text{H}_2\text{O} + 3\text{e}^-
$$

$$
\text{IO}_3^- + 3\text{H}_2\text{O} + 6\text{e}^- \rightarrow \text{I}^- + 6\text{OH}^-
$$

**Step 6 (Equalize electrons and add):**
Multiply the oxidation half-reaction by $2$ so both involve $6\text{e}^-$:

$$
10\text{OH}^- + 2\text{Cr(OH)}_3 \rightarrow 2\text{CrO}_4^{2-} + 8\text{H}_2\text{O} + 6\text{e}^-
$$

$$
\text{IO}_3^- + 3\text{H}_2\text{O} + 6\text{e}^- \rightarrow \text{I}^- + 6\text{OH}^-
$$

Adding the two half-reactions and canceling $6\text{e}^-$, $6\text{OH}^-$, and $3\text{H}_2\text{O}$ from both sides gives:

$$
4\text{OH}^- + 2\text{Cr(OH)}_3 + \text{IO}_3^- \rightarrow 5\text{H}_2\text{O} + 2\text{CrO}_4^{2-} + \text{I}^-
$$

**Check:**
- Atoms: $2\,\text{Cr}$, $1\,\text{I}$, $13\,\text{O}$, $10\,\text{H}$ on both sides.
- Charge: Left $= 4(-1) + 0 + (-1) = -5$; Right $= 0 + 2(-2) + (-1) = -5$.

---

## Quick Formula Summary

| Quantity / Rule | Formula / Operation | Meaning / Condition |
| :--- | :--- | :--- |
| **Atom Balance** | $\sum \text{Atoms}_{\text{reactants}} = \sum \text{Atoms}_{\text{products}}$ | Required for every element in all balanced equations |
| **Charge Balance** | $\sum q_{\text{reactants}} = \sum q_{\text{products}}$ | Net ionic charge must be equal on both sides |
| **O.N. Change Equivalence** | $\text{Total O.N. Increase} = \text{Total O.N. Decrease}$ | Basis of Jonson's oxidation number change method |
| **Balancing O (Any Medium)** | Add $1\,\text{H}_2\text{O}$ per missing $\text{O}$ | Placed on the oxygen-deficient side |
| **Balancing H (Acidic Medium)** | Add $1\,\text{H}^+$ per missing $\text{H}$ | Placed on the hydrogen-deficient side |
| **Balancing H (Basic Medium)** | Add $1\,\text{H}_2\text{O}$ (H-deficient side) $+ 1\,\text{OH}^-$ (opposite side) | Per missing $\text{H}$ atom; keeps $\text{O}$ balanced |

---

## Common Mistakes and JEE Traps

1. **Forgetting to balance changing atoms before cross-multiplying:**
   - *Wrong:* In $\text{Mg} + \text{NO}_3^- \rightarrow \text{Mg}^{2+} + \text{N}_2\text{O}$, seeing $\Delta\text{O.N.}$ for $\text{N}$ is $4$ and multiplying $\text{Mg}$ by $2$ instead of $4$.
   - *Right:* Balance the changing $\text{N}$ atoms first ($2\text{NO}_3^- \rightarrow \text{N}_2\text{O}$) so the total decrease is $2 \times 4 = 8$, requiring $4\text{Mg}$.

2. **Using $\text{H}^+$ in basic medium:**
   - *Wrong:* Leaving $\text{H}^+$ ions in the final equation when the reaction explicitly takes place in basic ($\text{OH}^-$) medium.
   - *Right:* In basic medium, balance $\text{H}$ by adding $\text{H}_2\text{O}$ to the $\text{H}$-deficient side and an equal number of $\text{OH}^-$ ions to the opposite side.

3. **Splitting disproportionation reactions without duplicating the reactant:**
   - *Wrong:* Trying to write $\text{Cl}_2 \rightarrow \text{ClO}_3^- + \text{Cl}^-$ in a single half-reaction.
   - *Right:* Write the disproportionating species ($\text{Cl}_2$) as the reactant in *both* the oxidation half-reaction ($\text{Cl}_2 \rightarrow 2\text{ClO}_3^-$) and the reduction half-reaction ($\text{Cl}_2 \rightarrow 2\text{Cl}^-$), then add them at the end.

4. **Checking only atom balance and skipping charge balance:**
   - *Wrong:* Stopping once all elements appear equal in count without summing the ionic charges.
   - *Right:* Always verify that net charge on the left equals net charge on the right a mismatch immediately catches a missing or miscounted electron.

---

## Quick Check (Try It Yourself)

1. In the oxidation number change method for balancing $\text{Mg} + \text{NO}_3^- \rightarrow \text{Mg}^{2+} + \text{N}_2\text{O}$ in acidic medium, why must $\text{NO}_3^-$ be multiplied by $2$ before calculating the total decrease in oxidation number?

<details>
<summary>Show Answer & Explanation</summary>

Each $\text{N}_2\text{O}$ molecule contains $2$ nitrogen atoms, whereas each $\text{NO}_3^-$ ion contains only $1$ nitrogen atom. Multiplying $\text{NO}_3^-$ by $2$ balances the changing $\text{N}$ atoms first, showing that the total decrease in oxidation number per $\text{N}_2\text{O}$ formed is $2 \times (+5 - 1) = 8$, which requires $4\text{Mg}$ atoms ($4 \times 2 = 8$) for an equal total increase.

</details>

2. When balancing a half-reaction in **basic medium**, how do you balance hydrogen atoms without using $\text{H}^+$ ions?

<details>
<summary>Show Answer & Explanation</summary>

For each missing hydrogen atom, add one $\text{H}_2\text{O}$ molecule to the hydrogen-deficient side and an equal number of $\text{OH}^-$ ions to the opposite side. Because $\text{H}_2\text{O}$ contains one more $\text{H}$ than $\text{OH}^-$ while both contain one $\text{O}$, this adds net $\text{H}$ atoms to the deficient side without disturbing the oxygen balance.

</details>

3. In the balanced equation for the reaction of $\text{FeSO}_4$ with $\text{KMnO}_4$ and $\text{H}_2\text{SO}_4$, what is the stoichiometric ratio of $\text{FeSO}_4$ to $\text{KMnO}_4$?

<details>
<summary>Show Answer & Explanation</summary>

The stoichiometric ratio of $\text{FeSO}_4$ to $\text{KMnO}_4$ is $5 : 1$ (or $10 : 2$ in the whole-number molecular equation):

$$10\text{FeSO}_4 + 2\text{KMnO}_4 + 8\text{H}_2\text{SO}_4 \rightarrow 5\text{Fe}_2(\text{SO}_4)_3 + 2\text{MnSO}_4 + 8\text{H}_2\text{O} + \text{K}_2\text{SO}_4$$

Each $\text{Fe}^{2+}$ loses $1\text{e}^-$ to form $\text{Fe}^{3+}$, while each $\text{MnO}_4^-$ gains $5\text{e}^-$ to form $\text{Mn}^{2+}$.

</details>

