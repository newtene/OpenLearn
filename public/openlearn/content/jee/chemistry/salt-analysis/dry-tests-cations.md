## Introduction

Imagine you are a detective arriving at a scene with only a flashlight and a magnifying glass before any lab reports come back. In **10–15 minutes**, simple physical clues like footprints, colour, or odour narrow down your list of suspects dramatically. In inorganic salt analysis, **dry preliminary tests** play that exact detective role. Before dissolving a salt in water or acids for lengthy wet confirmatory tests, chemists examine the dry solid's colour, behaviour on heating, and interactions with a flame, borax, or charcoal.

Although dry tests are **not conclusive** on their own, they give powerful, rapid clues about which cations (positive metal ions) might be present and which ones can be ruled out immediately.

### Prerequisites

Before starting this lesson, you should be comfortable with:
- Basic chemical formulas, valencies, and oxidation states of common metal ions (such as $\text{Cu}^{2+}$, $\text{Fe}^{2+}$, $\text{Fe}^{3+}$, $\text{Zn}^{2+}$, $\text{Pb}^{2+}$, and $\text{Al}^{3+}$).
- Balancing simple chemical equations involving thermal decomposition and redox reactions.
- The basic parts of a Bunsen burner flame: the **non-luminous (oxidising) flame**, where combustion is complete, and the **luminous (reducing) flame**, where incomplete combustion leaves unburnt carbon particles that can remove oxygen from metal oxides.

### How the Six Dry Tests Fit Together

Not every salt needs every test. A quick visual check tells you which dry tests are worth running:

```mermaid
flowchart TD
    A["Start: Observe Salt Colour (Colour Test)"] --> B{"Is the salt coloured?"}
    B -- "Yes (e.g., blue, green, pink)" --> C["Run Dry Heating Test & Borax Bead Test"]
    B -- "No (white salt)" --> D["Skip Borax Bead Test"]
    C --> E["Run Flame Test (with conc. HCl paste)"]
    D --> E
    E --> F["Run Charcoal Cavity Test (salt + anhydrous Na2CO3)"]
    F --> G{"Is the charcoal cavity residue white?"}
    G -- "Yes" --> H["Run Cobalt Nitrate Test"]
    G -- "No (coloured residue or metallic bead)" --> I["Identify clue from residue colour / odour"]
```

---

## 1. Colour Test

The simplest clue is the appearance of the solid salt at room temperature. Many transition metal ions absorb specific wavelengths of visible light, giving their salts characteristic colours. If a salt is purely white, transition metal cations such as $\text{Cu}^{2+}$, $\text{Fe}^{2+}$, $\text{Ni}^{2+}$, $\text{Co}^{2+}$, and $\text{Mn}^{2+}$ are likely absent.

### Characteristic Salt Colours (Table 6)

| Colour of the Salt | Possible Cation |
| :--- | :--- |
| Light green | $\text{Fe}^{2+}$ |
| Yellow or brown | $\text{Fe}^{3+}$ |
| Blue | $\text{Cu}^{2+}$ |
| Bright green | $\text{Ni}^{2+}$ |
| Blue, red-violet, or pink | $\text{Co}^{2+}$ |
| Light pink | $\text{Mn}^{2+}$ |

Notice how $\text{Co}^{2+}$ can appear pink, red-violet, or blue depending on its degree of hydration a property that becomes even clearer when we heat the salt.

---

## 2. Dry Heating Test

Heating a dry salt drives off water of crystallisation and can decompose the salt into its metal oxide. Because both hydration state and temperature affect how a crystal lattice absorbs light, the colour of the residue **while hot** often differs from its colour **when cold**.

### Procedure
1. Take about $0.1\text{ g}$ of the dry salt in a clean, dry test tube.
2. Heat the test tube strongly for about one minute.
3. Observe the colour of the residue **while it is hot** and again **after it cools down** to room temperature.

### Cold vs. Hot Residue Colours (Table 7)

| Colour When Cold | Colour When Hot | Possible Cation |
| :--- | :--- | :--- |
| Blue | White | $\text{Cu}^{2+}$ |
| Green | Dirty white or yellow | $\text{Fe}^{2+}$ |
| White | Yellow | $\text{Zn}^{2+}$ |
| Pink | Blue | $\text{Co}^{2+}$ |

Why do these shifts happen?
- **Hydrated vs. anhydrous salts:** Hydrated $\text{Cu}^{2+}$ salts are blue, but losing water on heating leaves a white anhydrous residue. Similarly, hydrated $\text{Co}^{2+}$ salts are pink (for example, $\text{CoCl}_2.6\text{H}_2\text{O}$ is pink, losing water stepwise through blue $\text{CoCl}_2.4\text{H}_2\text{O}$ and red-violet $\text{CoCl}_2.2\text{H}_2\text{O}$ to form blue anhydrous $\text{CoCl}_2$).
- **Reversible thermochromism in $\text{ZnO}$:** Zinc salts decompose on heating to form zinc oxide ($\text{ZnO}$), which is yellow when hot and turns white again when cold.

---

## 3. Flame Test

When certain metal chlorides are heated in a hot, non-luminous flame, they volatilise easily. Thermal energy excites their electrons to higher energy levels, and as those electrons fall back, they emit light of characteristic wavelengths giving the flame a distinct colour. Concentrated hydrochloric acid ($\text{HCl}$) is used to convert the salt into its **volatile metal chloride**.

![Bunsen burner producing a hot non-luminous blue flame](assets/bunsen-burner-blue.webp)
*Figure: A Bunsen burner with a non-luminous blue (oxidising) flame, used to clean the platinum wire loop and perform the flame test.*

### Step-by-Step Procedure
1. Make a tiny loop at one end of a platinum wire.
2. **Clean the wire:** Dip the loop into concentrated $\text{HCl}$ and hold it in a non-luminous flame. Repeat until the wire imparts **no colour** to the flame.
3. **Prepare the paste:** Place 2–3 drops of concentrated $\text{HCl}$ on a clean watch glass and mix a small quantity of the salt into a paste.
4. **Heat in the flame:** Dip the clean platinum loop into the paste and introduce it into the **non-luminous (oxidising) flame**.
5. **Observe twice:** Note the flame colour first with the **naked eye**, and then through a **blue glass** (which filters out interfering yellow light, such as from trace sodium, and shifts how certain colours appear).

### Flame Test Colours (Table 8)

| Colour Observed by Naked Eye | Colour Observed Through Blue Glass | Possible Cation |
| :--- | :--- | :--- |
| Green flame with blue centre | Same colour as observed without glass | $\text{Cu}^{2+}$ |
| Crimson red | Purple | $\text{Sr}^{2+}$ |
| Apple green | Bluish green | $\text{Ba}^{2+}$ |
| Brick red | Green | $\text{Ca}^{2+}$ |

---

## 4. Borax Bead Test

What if your salt is coloured, and you want a sharper clue than the flame test gives? The **borax bead test** is employed **only for coloured salts**. When borax ($\text{Na}_2\text{B}_4\text{O}_7.10\text{H}_2\text{O}$) is fused on a platinum loop, it forms a clear, glassy bead containing boric anhydride ($\text{B}_2\text{O}_3$). This acidic oxide reacts with coloured metal salts to form **metal metaborates** or free **metals**, each with a signature colour in oxidising and reducing flames.

![Comparison of Bunsen burner flame types from luminous yellow to non-luminous blue](assets/bunsen-flame-types.webp)
*Figure: Bunsen burner flame types showing the transition from a luminous (reducing) flame to a non-luminous (oxidising) flame used in the borax bead test.*

### Step-by-Step Procedure
1. Make a tiny loop at the end of a platinum wire and heat it in a flame until red hot.
2. Dip the hot loop into borax powder and heat again until the borax swells and melts into a **colourless, transparent bead**. (If the bead is coloured, the platinum wire is not clean clean the wire and make a fresh bead.)
3. Dip the transparent bead into a small quantity of the dry salt and hold it in the flame.
4. Observe the colour of the bead in both the **non-luminous (oxidising) flame** and the **luminous (reducing) flame**, both **while hot** and **when cold**.
5. To remove the used bead, heat it to redness and tap the platinum wire gently with your finger.

### Chemistry of the Borax Bead Test

First, heating borax drives off its water of crystallisation and decomposes it into sodium metaborate and boric anhydride:

$$
\text{Na}_2\text{B}_4\text{O}_7.10\text{H}_2\text{O} \xrightarrow{\text{Heat}} \text{Na}_2\text{B}_4\text{O}_7 + 10\text{H}_2\text{O}
$$

$$
\text{Na}_2\text{B}_4\text{O}_7 \xrightarrow{\text{Heat}} 2\text{NaBO}_2 + \text{B}_2\text{O}_3
$$

Next, $\text{B}_2\text{O}_3$ reacts with the metal salt. Taking copper(II) sulphate ($\text{CuSO}_4$) as an example:

### Copper(II) Sulphate in the Oxidising Flame

In the non-luminous oxidising flame, $\text{B}_2\text{O}_3$ reacts with $\text{CuSO}_4$ to form **cupric metaborate**, which is blue-green (green when hot, blue when cold):

$$
\text{CuSO}_4 + \text{B}_2\text{O}_3 \xrightarrow{\text{Non-luminous flame}} \text{Cu(BO}_2)_2 + \text{SO}_3
$$

### Copper(II) Sulphate in the Reducing Flame

In the luminous reducing flame, carbon ($\text{C}$) from incomplete combustion reduces cupric metaborate in one of two ways:

1. Reduction to **colourless cuprous metaborate** ($\text{CuBO}_2$, seen when hot):

$$
2\text{Cu(BO}_2)_2 + 2\text{NaBO}_2 + \text{C} \xrightarrow{\text{Luminous flame}} 2\text{CuBO}_2 + \text{Na}_2\text{B}_4\text{O}_7 + \text{CO}
$$

2. Further reduction to **metallic copper** ($\text{Cu}$), making the bead appear **red and opaque** (seen when cold):

$$
2\text{Cu(BO}_2)_2 + 4\text{NaBO}_2 + 2\text{C} \xrightarrow{\text{Luminous flame}} 2\text{Cu} + 2\text{Na}_2\text{B}_4\text{O}_7 + 2\text{CO}
$$

### Borax Bead Colours (Table 9)

| Oxidising Flame (Cold) | Oxidising Flame (Hot) | Reducing Flame (Cold) | Reducing Flame (Hot) | Possible Cation |
| :--- | :--- | :--- | :--- | :--- |
| Blue | Green | Red opaque | Colourless | $\text{Cu}^{2+}$ |
| Reddish brown | Violet | Grey | Grey | $\text{Ni}^{2+}$ |
| Light violet | Light violet | Colourless | Colourless | $\text{Mn}^{2+}$ |
| Yellow | Yellowish brown | Green | Green | $\text{Fe}^{3+}$ |

---

## 5. Charcoal Cavity Test

The **charcoal cavity test** uses a block of charcoal both as a miniature crucible and as a chemical reducing agent. When a salt is mixed with anhydrous sodium carbonate ($\text{Na}_2\text{CO}_3$) and heated in a charcoal cavity using a blowpipe, double decomposition converts the salt into a metallic carbonate. Heating decomposes the carbonate into its **metal oxide**, which leaves a characteristic coloured residue. In some cases, the hot carbon of the charcoal reduces the oxide further to the **free metal**.

### Step-by-Step Procedure
1. Bore a small cavity in a charcoal block using a charcoal borer.
2. Fill the cavity with about $0.2\text{ g}$ of the salt and about $0.5\text{ g}$ of anhydrous $\text{Na}_2\text{CO}_3$.
3. **Moisten** the mixture with 1–2 drops of water so that the powder does not blow away when you use the blowpipe.
4. Use a **blowpipe** to direct a luminous (reducing) flame onto the mixture, and observe the colour of the oxide residue or metallic bead formed in the cavity both **when hot** and **when cold**.
5. Always bore a fresh cavity for testing a new salt.

### Chemistry of the Charcoal Cavity Test

### Reaction with $\text{CuSO}_4$

Double decomposition forms $\text{CuCO}_3$, which decomposes to black $\text{CuO}$, and carbon reduces $\text{CuO}$ to **red metallic copper**:

$$
\text{CuSO}_4 + \text{Na}_2\text{CO}_3 \xrightarrow{\text{Heat}} \text{CuCO}_3 + \text{Na}_2\text{SO}_4
$$

$$
\text{CuCO}_3 \xrightarrow{\text{Heat}} \text{CuO} + \text{CO}_2
$$

$$
\text{CuO} + \text{C} \xrightarrow{\text{Heat}} \text{Cu (Red colour)} + \text{CO}
$$

### Reaction with $\text{ZnSO}_4$

Zinc carbonate decomposes to zinc oxide ($\text{ZnO}$), which is **yellow when hot** and **white when cold** (it is not reduced to metallic zinc here):

$$
\text{ZnSO}_4 + \text{Na}_2\text{CO}_3 \xrightarrow{\text{Heat}} \text{ZnCO}_3 + \text{Na}_2\text{SO}_4
$$

$$
\text{ZnCO}_3 \xrightarrow{\text{Heat}} \text{ZnO} + \text{CO}_2
$$

### Charcoal Cavity Observations (Table 10)

| Observation in Charcoal Cavity | Possible Cation |
| :--- | :--- |
| Yellow residue when hot and grey metal when cold | $\text{Pb}^{2+}$ |
| White residue with the odour of garlic | $\text{As}^{3+}$ |
| Brown residue | $\text{Cd}^{2+}$ |
| Yellow residue when hot and white when cold | $\text{Zn}^{2+}$ |

---

## 6. Cobalt Nitrate Test

What if the residue left in the charcoal cavity after cooling is **white**? A plain white residue could belong to $\text{Zn}^{2+}$, $\text{Mg}^{2+}$, or $\text{Al}^{3+}$. To tell them apart, we perform the **cobalt nitrate test** directly on that white residue.

### Step-by-Step Procedure
1. Add 2–3 drops of cobalt nitrate ($\text{Co(NO}_3)_2$) solution to the white residue in the charcoal cavity.
2. Heat it strongly in a **non-luminous flame** using a blowpipe.
3. Observe the colour of the resulting mass.

### Chemistry and Characteristic Colours

On heating, cobalt nitrate decomposes into black cobalt(II) oxide ($\text{CoO}$):

$$
2\text{Co(NO}_3)_2 \xrightarrow{\text{Heat}} 2\text{CoO} + 4\text{NO}_2 + \text{O}_2
$$

$\text{CoO}$ then combines with the white metal oxide ($\text{ZnO}$, $\text{MgO}$, or $\text{Al}_2\text{O}_3$) to form a distinctively coloured double oxide:

$$
\text{CoO} + \text{ZnO} \rightarrow \text{CoO.ZnO} \quad \text{(Green)}
$$

$$
\text{CoO} + \text{MgO} \rightarrow \text{CoO.MgO} \quad \text{(Pink)}
$$

$$
\text{CoO} + \text{Al}_2\text{O}_3 \rightarrow \text{CoO.Al}_2\text{O}_3 \quad \text{(Blue)}
$$

---

## Worked Examples

### Example 1: Interpreting Colour and Dry Heating Clues

A student is given a blue crystalline salt. On heating $0.1\text{ g}$ of the dry salt in a test tube for one minute, the residue turns white. Which cation is indicated, and why does the colour change?

**Idea / Strategy:** Match the initial solid colour against Table 6, then compare the hot and cold colours against Table 7.

1. **Colour test (Table 6):** A blue salt indicates $\text{Cu}^{2+}$ (though $\text{Co}^{2+}$ can also be blue when anhydrous).
2. **Dry heating test (Table 7):** A residue that is **blue when cold** and **white when hot** specifically indicates $\text{Cu}^{2+}$. (By contrast, $\text{Co}^{2+}$ is pink when cold and blue when hot.)
3. **Reason:** Heating drives off the water of crystallisation from the hydrated $\text{Cu}^{2+}$ salt, leaving a white anhydrous residue.

### Example 2: Combining Flame Test and Borax Bead Observations

An unknown salt is bright green. When a paste of the salt in concentrated $\text{HCl}$ is tested in a non-luminous flame, no distinct flame colour is seen. However, in the borax bead test, the bead appears violet when hot and reddish brown when cold in the oxidising flame, and grey in both hot and cold reducing flames. Identify the cation and explain why the borax bead test was appropriate.

**Idea / Strategy:** Use the salt colour (Table 6), check why the flame test gave no result (Table 8), and match the borax bead colours (Table 9).

1. **Colour test (Table 6):** A bright green salt points to $\text{Ni}^{2+}$.
2. **Borax bead eligibility:** Because the salt is coloured, the borax bead test is appropriate (it is employed only for coloured salts).
3. **Flame test (Table 8):** Only $\text{Cu}^{2+}$, $\text{Sr}^{2+}$, $\text{Ba}^{2+}$, and $\text{Ca}^{2+}$ are listed with characteristic flame colours in Table 8, so $\text{Ni}^{2+}$ does not give one of those colours.
4. **Borax bead test (Table 9):** A bead that is **violet (hot) / reddish brown (cold)** in the oxidising flame and **grey (hot and cold)** in the reducing flame confirms the clue for $\text{Ni}^{2+}$.

### Example 3: Sequential Charcoal Cavity and Cobalt Nitrate Analysis

A white salt is mixed with anhydrous $\text{Na}_2\text{CO}_3$, moistened, and heated in a charcoal cavity using a blowpipe. The residue appears yellow while hot and turns white upon cooling. When 2–3 drops of $\text{Co(NO}_3)_2$ solution are added to this white residue and heated strongly in a non-luminous flame, a green mass is obtained. Write the chemical equations for all steps and identify the cation.

**Idea / Strategy:** Use Table 10 for the charcoal cavity observation, verify with the cobalt nitrate test, and write the step-by-step decomposition and double-oxide reactions.

1. **Charcoal cavity test (Table 10):** A residue that is **yellow when hot and white when cold** indicates $\text{Zn}^{2+}$ (due to $\text{ZnO}$).
2. **Charcoal cavity reactions:** Assuming a sulphate salt like $\text{ZnSO}_4$:

$$
\text{ZnSO}_4 + \text{Na}_2\text{CO}_3 \xrightarrow{\text{Heat}} \text{ZnCO}_3 + \text{Na}_2\text{SO}_4
$$

$$
\text{ZnCO}_3 \xrightarrow{\text{Heat}} \text{ZnO} + \text{CO}_2
$$

3. **Cobalt nitrate test:** Because the cold residue ($\text{ZnO}$) is white, adding $\text{Co(NO}_3)_2$ and heating decomposes $\text{Co(NO}_3)_2$ to $\text{CoO}$, which reacts with $\text{ZnO}$ to form a green residue:

$$
2\text{Co(NO}_3)_2 \xrightarrow{\text{Heat}} 2\text{CoO} + 4\text{NO}_2 + \text{O}_2
$$

$$
\text{CoO} + \text{ZnO} \rightarrow \text{CoO.ZnO} \quad \text{(Green)}
$$

4. **Conclusion:** The cation indicated is $\text{Zn}^{2+}$.

---

## Quick Formula Summary

| Test / Reaction Step | Key Equation / Reagent | Meaning / Observation |
| :--- | :--- | :--- |
| Borax dehydration | $\text{Na}_2\text{B}_4\text{O}_7.10\text{H}_2\text{O} \rightarrow \text{Na}_2\text{B}_4\text{O}_7 + 10\text{H}_2\text{O}$ | Loss of water of crystallisation on heating |
| Borax bead formation | $\text{Na}_2\text{B}_4\text{O}_7 \rightarrow 2\text{NaBO}_2 + \text{B}_2\text{O}_3$ | Forms transparent bead containing $\text{B}_2\text{O}_3$ |
| $\text{Cu}^{2+}$ oxidising bead | $\text{CuSO}_4 + \text{B}_2\text{O}_3 \rightarrow \text{Cu(BO}_2)_2 + \text{SO}_3$ | Blue-green cupric metaborate bead |
| $\text{Cu}^{2+}$ reducing bead (hot) | $2\text{Cu(BO}_2)_2 + 2\text{NaBO}_2 + \text{C} \rightarrow 2\text{CuBO}_2 + \text{Na}_2\text{B}_4\text{O}_7 + \text{CO}$ | Colourless cuprous metaborate |
| $\text{Cu}^{2+}$ reducing bead (cold) | $2\text{Cu(BO}_2)_2 + 4\text{NaBO}_2 + 2\text{C} \rightarrow 2\text{Cu} + 2\text{Na}_2\text{B}_4\text{O}_7 + 2\text{CO}$ | Red opaque metallic copper |
| Charcoal cavity ($\text{Cu}^{2+}$) | $\text{CuO} + \text{C} \rightarrow \text{Cu} + \text{CO}$ | Red metallic copper residue |
| Charcoal cavity ($\text{Zn}^{2+}$) | $\text{ZnCO}_3 \xrightarrow{\text{Heat}} \text{ZnO} + \text{CO}_2$ | Yellow when hot, white when cold |
| Cobalt nitrate decomposition | $2\text{Co(NO}_3)_2 \xrightarrow{\text{Heat}} 2\text{CoO} + 4\text{NO}_2 + \text{O}_2$ | Produces $\text{CoO}$ to react with white oxides |
| Cobalt nitrate double oxides | $\text{CoO.ZnO}$ (green), $\text{CoO.MgO}$ (pink), $\text{CoO.Al}_2\text{O}_3$ (blue) | Distinguishes white residues in charcoal cavity |

---

## Common Mistakes and JEE Traps

1. **Running the borax bead test on a white salt**
   - **Wrong:** Performing the borax bead test on any unknown salt, including white salts like $\text{ZnSO}_4$ or $\text{MgSO}_4$.
   - **Right:** The borax bead test is employed **only for coloured salts**, because it relies on forming coloured metal metaborates or coloured free metals.

2. **Confusing hot and cold colours in the borax bead test for $\text{Cu}^{2+}$**
   - **Wrong:** Assuming the $\text{Cu}^{2+}$ borax bead is blue in both hot and cold oxidising flames, or red in both hot and cold reducing flames.
   - **Right:** In the **oxidising** flame, $\text{Cu}^{2+}$ is **green when hot** and **blue when cold**. In the **reducing** flame, it is **colourless when hot** ($\text{CuBO}_2$) and **red opaque when cold** ($\text{Cu}$).

3. **Forgetting to moisten the charcoal cavity mixture**
   - **Wrong:** Heating dry salt + $\text{Na}_2\text{CO}_3$ directly with a blowpipe.
   - **Right:** Always moisten the $0.2\text{ g}$ salt + $0.5\text{ g}$ anhydrous $\text{Na}_2\text{CO}_3$ mixture with 1–2 drops of water; otherwise, the blowpipe air stream will blow the powder out of the cavity.

4. **Treating dry preliminary tests as conclusive proof**
   - **Wrong:** Concluding a cation is 100% confirmed solely from a flame colour or dry heating colour change.
   - **Right:** Preliminary dry tests take 10–15 minutes and give important clues, but they are **not conclusive** they must always be followed by systematic wet confirmatory tests.

---

## Quick Check (Try It Yourself)

1. In the flame test, why is the salt made into a paste with concentrated $\text{HCl}$ before introducing it into the non-luminous flame, and what colours does $\text{Sr}^{2+}$ show to the naked eye versus through blue glass?

<details>
<summary>Show Answer & Explanation</summary>

Concentrated $\text{HCl}$ converts the metal salt into its **metal chloride**, and chlorides of several metals are **volatile in a non-luminous flame**, allowing them to impart a characteristic colour. For $\text{Sr}^{2+}$, the flame appears **crimson red** to the naked eye and **purple** when observed through a blue glass.

</details>

2. A coloured salt gives a **yellow** borax bead when cold and **yellowish brown** when hot in the oxidising flame. In the reducing flame, the bead turns **green** both when hot and when cold. Which cation is indicated, and what colour would the original solid salt likely have?

<details>
<summary>Show Answer & Explanation</summary>

From Table 9, a bead that is yellow (cold) / yellowish brown (hot) in the oxidising flame and green (hot and cold) in the reducing flame indicates **$\text{Fe}^{3+}$**. From Table 6, solid salts of $\text{Fe}^{3+}$ are **yellow or brown**.

</details>

3. A white residue in the charcoal cavity test gives a **blue** mass when heated with 2–3 drops of cobalt nitrate solution in a non-luminous flame. Identify the cation and write the two chemical equations involved in the cobalt nitrate test.

<details>
<summary>Show Answer & Explanation</summary>

A blue mass in the cobalt nitrate test indicates **$\text{Al}^{3+}$** (present as white $\text{Al}_2\text{O}_3$ in the cavity). First, cobalt nitrate decomposes on heating:

$$
2\text{Co(NO}_3)_2 \xrightarrow{\text{Heat}} 2\text{CoO} + 4\text{NO}_2 + \text{O}_2
$$

Then $\text{CoO}$ reacts with $\text{Al}_2\text{O}_3$ to form the blue double oxide:

$$
\text{CoO} + \text{Al}_2\text{O}_3 \rightarrow \text{CoO.Al}_2\text{O}_3 \quad \text{(Blue)}
$$

</details>

