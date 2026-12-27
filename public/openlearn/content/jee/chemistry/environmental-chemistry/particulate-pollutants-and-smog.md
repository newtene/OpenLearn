## Introduction

Have you ever looked out over a busy city on a bright, sunny afternoon and noticed a brownish haze hanging over the skyline, or walked near heavy traffic and felt your eyes sting and your throat turn dry? What looks like ordinary mist or dust is actually a complex mixture of microscopic particles and reactive gases suspended in the lower atmosphere the **troposphere**.

Think of the air around us like a giant, open-air reaction flask. Ordinarily, invisible gases like nitrogen and oxygen stay calm and unreactive. When we add exhaust from vehicles, smoke from fires, and ash from factories, and then shine intense sunlight onto that mixture, the flask heats up chemically. Tiny solid particles float alongside newly formed toxic gases, turning clear air into **smog**.

Before diving in, it helps to know two basic ideas from earlier chemistry:
- **Oxidation and reduction:** Oxidation involves gaining oxygen or losing electrons (an **oxidising agent** causes oxidation in other substances), whereas reduction involves losing oxygen or gaining electrons (a **reducing agent** causes reduction).
- **Photochemical reactions:** Chemical reactions triggered when molecules absorb light energy ($h\nu$), such as sunlight breaking a chemical bond.

In this lesson, you will learn what particulate pollutants are, how **classical smog** differs from **photochemical smog**, the exact step-by-step chemical mechanism that builds up brown haze and toxic irritants under sunlight, and how these pollutants affect human health.

---

## Particulate Pollutants

**Particulate pollutants** are minute solid particles or liquid droplets suspended in the air. They enter the troposphere from several everyday and industrial sources:
- **Vehicle emissions**
- **Smoke particles from fires**
- **Dust particles**
- **Ash from industries**

Beyond acting as pollutants on their own, suspended particulate matter in polluted air can also speed up other harmful reactions. For example, particulate matter catalyses the otherwise slow oxidation of sulphur dioxide ($\text{SO}_2$) to sulphur trioxide ($\text{SO}_3$).

### Non-Viable Particulates

Particulates that are non-living (**non-viable particulates**) are classified into four main types based on how they form and their physical state:

![Chart comparing the size distribution of airborne particulate contaminants, dust, and gaseous contaminants in micrometres](assets/particulate-size-chart.webp)
*Figure: Size distribution of airborne particulate contaminants, dust, and other suspended matter.*

| Type of Non-Viable Particulate | Description & Common Origin |
| :--- | :--- |
| **Smoke** | Minute solid particles (often carbon-rich) formed from fires and incomplete combustion of fuel |
| **Dust** | Fine solid particles dispersed into the air from earth, crushing, grinding, or wind |
| **Mists** | Fine liquid droplets suspended in the air (such as sprays or condensed vapours) |
| **Fumes** | Very fine solid particles formed by condensation of vapours during industrial or chemical processes |

### Lead as a Historical Vehicular Pollutant

Among metallic particulates, **lead** used to be a major air pollutant emitted by vehicles. Phasing out leaded fuels has greatly reduced this direct vehicular source, though understanding particulate emissions remains essential for controlling urban air quality.

---

## Smog: Classical vs. Photochemical

The word **smog** is a blend of **smoke** and **fog**. Depending on the climate, the pollutants present, and the role of sunlight, smog takes two very different chemical forms.

Imagine comparing two cities: one is cold, damp, and burning coal in winter; the other is warm, sunny, and packed with automobile traffic. Even though both experience hazy air, the chemistry happening in each city is opposite in character.

### Classical Smog (Reducing Smog)

**Classical smog** is a mixture of **smoke**, **fog**, and **sulphur dioxide** ($\text{SO}_2$). Because $\text{SO}_2$ and smoke components behave chemically as a reducing mixture, classical smog is also called **reducing smog**.

### Photochemical Smog (Oxidising Smog)

**Photochemical smog** forms when **sunlight** acts on **unsaturated hydrocarbons** and **nitrogen oxides** ($\text{NO}$ and $\text{NO}_2$) produced by automobiles and factories. Because this mixture builds up a high concentration of strong **oxidising agents** (such as $\text{O}_3$ and $\text{NO}_2$), it is called **oxidising smog**.

| Feature | Classical Smog | Photochemical Smog |
| :--- | :--- | :--- |
| **Alternative name** | Reducing smog | Oxidising smog |
| **Key components** | Smoke, fog, and $\text{SO}_2$ | Sunlight, unsaturated hydrocarbons, and nitrogen oxides |
| **Primary sources** | Burning of sulphur-containing fuels (smoke + fog) | Automobiles and factories (unburnt hydrocarbons + $\text{NO}_x$) |
| **Chemical nature** | Chemically reducing | High concentration of oxidising agents |

---

## Formation Mechanism of Photochemical Smog

How does clear morning exhaust turn into a brown, eye-stinging afternoon haze? The process begins when two primary pollutants **unburnt hydrocarbons** (from unburnt fuels) and **nitric oxide** ($\text{NO}$) build up to sufficiently high levels in polluted air. Under sunlight, a chain reaction converts $\text{NO}$ into nitrogen dioxide ($\text{NO}_2$), kicking off a self-sustaining cycle.

![Diagram showing the formation of photochemical smog from vehicle emissions, nitrogen oxides, hydrocarbons, and sunlight](assets/photochemical-smog-formation.webp)
*Figure: Overview of photochemical smog formation driven by sunlight acting on nitrogen oxides and hydrocarbons.*

```mermaid
flowchart TD
    A["Unburnt hydrocarbons + NO build up"] -->|"Sunlight converts NO"| B["NO2(g) formed"]
    B -->|"Absorbs sunlight (hv): Step (i)"| C["NO(g) + O(g)"]
    C -->|"O(g) + O2(g): Step (ii)"| D["Ozone, O3(g)"]
    D -->|"Reacts rapidly with NO(g): Step (iii)"| E["Regenerates NO2(g) (brown haze) + O2(g)"]
    D -->|"Oxidises unburnt hydrocarbons"| F["Formaldehyde, Acrolein, PAN"]
    B -->|"Oxidises unburnt hydrocarbons"| F
```

Let us trace each chemical step in order.

### Step (i): Photodissociation of Nitrogen Dioxide

Once $\text{NO}_2$ forms, it absorbs energy ($h\nu$) from sunlight and breaks apart into nitric oxide ($\text{NO}$) and a highly reactive free oxygen atom ($\text{O}$):

$$
\text{NO}_2(g) \xrightarrow{h\nu} \text{NO}(g) + \text{O}(g)
$$

### Step (ii): Formation of Ground-Level Ozone

The free oxygen atoms produced in Step (i) are extremely reactive. They immediately combine with molecular oxygen ($\text{O}_2$) in the surrounding air to produce **ozone** ($\text{O}_3$):

$$
\text{O}(g) + \text{O}_2(g) \longrightarrow \text{O}_3(g)
$$

### Step (iii): Regeneration of Brown $\text{NO}_2$ Haze

The ozone formed in Step (ii) reacts rapidly with the nitric oxide ($\text{NO}$) produced in Step (i), regenerating $\text{NO}_2$ and $\text{O}_2$:

$$
\text{NO}(g) + \text{O}_3(g) \longrightarrow \text{NO}_2(g) + \text{O}_2(g)
$$

Because $\text{NO}_2$ is a **brown gas**, when its concentration reaches sufficiently high levels through this cycle, it gives photochemical smog its characteristic brownish haze.

### Reactions with Unburnt Hydrocarbons: Secondary Irritants

**Ozone** ($\text{O}_3$) is a toxic gas, and both $\text{NO}_2$ and $\text{O}_3$ are **strong oxidising agents**. In polluted air, they react with unburnt hydrocarbons to produce harmful secondary organic pollutants: **formaldehyde**, **acrolein**, and **peroxyacetyl nitrate (PAN)**.

For example, ozone oxidises methane ($\text{CH}_4$) to form **formaldehyde** ($\text{CH}_2=\text{O}$):

$$
3\text{CH}_4 + 2\text{O}_3 \longrightarrow 3\text{CH}_2=\text{O} + 3\text{H}_2\text{O}
$$

The three key organic irritants formed in photochemical smog are:

| Pollutant | Chemical Formula | Key Role in Photochemical Smog |
| :--- | :--- | :--- |
| **Formaldehyde** | $\text{CH}_2=\text{O}$ | Formed by oxidation of unburnt hydrocarbons (such as $\text{CH}_4$ with $\text{O}_3$) |
| **Acrolein** | $\text{CH}_2=\text{CHCH}=\text{O}$ | Unsaturated aldehyde irritant formed from unburnt hydrocarbons |
| **Peroxyacetyl nitrate (PAN)** | $\text{CH}_3\text{COONO}_2$ | Powerful eye irritant formed by reactions of $\text{NO}_2$ and $\text{O}_3$ with hydrocarbons |

---

## Health Effects of Photochemical Smog

The reactive gases and organic oxidants built up during photochemical smog directly attack sensitive human tissues especially the eyes and the respiratory tract:

- **Eye irritation:** Both **ozone** ($\text{O}_3$) and **peroxyacetyl nitrate (PAN)** act as powerful **eye irritants**.
- **Respiratory and systemic symptoms:** **Ozone** ($\text{O}_3$) and **nitric oxide** ($\text{NO}$) irritate the **nose and throat**. At high concentrations, they cause **headache**, **chest pain**, **dryness of the throat**, **cough**, and **difficulty in breathing**.

---

## Worked Examples

### Example 1: Classifying Particulates and Smog Types

An industrial city experiences a thick winter haze containing coal smoke, fog, and $\text{SO}_2$. Meanwhile, a sunny coastal metropolis with heavy automobile traffic develops a brown afternoon haze rich in $\text{O}_3$ and PAN. Classify each city's smog by its name and chemical nature, and identify which category of non-viable particulate describes solid carbon particles from burning coal.

**Idea / Strategy:** Match the observed ingredients (smoke + fog + $\text{SO}_2$ vs. sunlight + hydrocarbons + $\text{NO}_x$) to classical and photochemical smog, then classify solid fire/combustion particles using the four non-viable particulate categories.

1. **Winter industrial city:** The haze is a mixture of smoke, fog, and $\text{SO}_2$. This is **classical smog**. Chemically, it is a reducing mixture, so it is called **reducing smog**.
2. **Sunny coastal metropolis:** The brown haze forms when sunlight acts on automobile exhaust (unburnt hydrocarbons and nitrogen oxides), producing oxidising agents such as $\text{O}_3$ and PAN. This is **photochemical smog**, also called **oxidising smog**.
3. **Non-viable particulate classification:** Solid particles produced from fires and combustion are classified as **smoke** (one of the four non-viable particulate types alongside dust, mists, and fumes).

---

### Example 2: Tracing the Photochemical Smog Cycle and Stoichiometry

Suppose $4.0\text{ mol}$ of ozone ($\text{O}_3$) reacts completely with excess methane ($\text{CH}_4$) in polluted air to form formaldehyde ($\text{CH}_2=\text{O}$) and water. How many moles of formaldehyde are produced, and which step in the photochemical smog mechanism originally generated that $\text{O}_3$?

**Idea / Strategy:** Use the balanced chemical equation for the oxidation of methane by ozone, apply mole-to-mole stoichiometry, and trace $\text{O}_3$ back to Steps (i) and (ii) of the photochemical smog mechanism.

1. **Write the balanced reaction:**

$$
3\text{CH}_4 + 2\text{O}_3 \longrightarrow 3\text{CH}_2=\text{O} + 3\text{H}_2\text{O}
$$

2. **Find the mole ratio:** From the balanced equation, $2\text{ mol}$ of $\text{O}_3$ produces $3\text{ mol}$ of $\text{CH}_2=\text{O}$.
3. **Calculate moles of formaldehyde formed from $4.0\text{ mol}$ of $\text{O}_3$:**

$$
\text{Moles of }\text{CH}_2=\text{O} = 4.0\text{ mol O}_3 \times \frac{3\text{ mol CH}_2=\text{O}}{2\text{ mol O}_3} = 6.0\text{ mol}
$$

4. **Identify the origin of $\text{O}_3$:** Sunlight first dissociates $\text{NO}_2(g)$ into $\text{NO}(g) + \text{O}(g)$ in Step (i), and then the reactive oxygen atom combines with $\text{O}_2(g)$ in Step (ii) to form $\text{O}_3(g)$.

---

### Example 3: Explaining Brown Haze Regeneration and Health Symptoms

During rush hour in a sunny city, a resident reports a brown haze, stinging eyes, a dry throat, and coughing. Using the photochemical smog mechanism, explain why the brown colour persists even though $\text{NO}_2$ is broken down by sunlight, and identify which specific pollutants cause the resident's eye and throat symptoms.

**Idea / Strategy:** Combine Steps (i), (ii), and (iii) to show that $\text{NO}_2$ is regenerated rather than permanently consumed, then map the reported symptoms to the specific pollutants responsible.

1. **Persistence of the brown haze:**
   - In Step (i), sunlight breaks down brown $\text{NO}_2(g)$ into $\text{NO}(g)$ and $\text{O}(g)$.
   - In Step (ii), $\text{O}(g)$ combines with $\text{O}_2(g)$ to form $\text{O}_3(g)$.
   - In Step (iii), $\text{O}_3(g)$ reacts rapidly with the $\text{NO}(g)$ formed in Step (i) to **regenerate** $\text{NO}_2(g)$:

$$
\text{NO}(g) + \text{O}_3(g) \longrightarrow \text{NO}_2(g) + \text{O}_2(g)
$$

   Because $\text{NO}_2$ is a brown gas and is continuously regenerated in Step (iii), high levels of $\text{NO}_2$ maintain the brown haze.
2. **Mapping the health symptoms:**
   - **Stinging eyes:** Caused by **ozone** ($\text{O}_3$) and **peroxyacetyl nitrate (PAN)**, which are powerful eye irritants.
   - **Dry throat and coughing:** Caused by **ozone** ($\text{O}_3$) and **nitric oxide** ($\text{NO}$), which irritate the nose and throat and can also lead to headache, chest pain, and difficulty in breathing at high concentrations.

---

## Quick Formula Summary

| Species / Process | Formula / Equation | Meaning / Role |
| :--- | :--- | :--- |
| **Step (i): $\text{NO}_2$ photolysis** | $\text{NO}_2(g) \xrightarrow{h\nu} \text{NO}(g) + \text{O}(g)$ | Sunlight splits $\text{NO}_2$ into $\text{NO}$ and reactive atomic oxygen |
| **Step (ii): Ozone formation** | $\text{O}(g) + \text{O}_2(g) \longrightarrow \text{O}_3(g)$ | Reactive oxygen atom combines with $\text{O}_2$ to form ozone |
| **Step (iii): $\text{NO}_2$ regeneration** | $\text{NO}(g) + \text{O}_3(g) \longrightarrow \text{NO}_2(g) + \text{O}_2(g)$ | Rapidly regenerates brown $\text{NO}_2$ gas, contributing to haze |
| **Formaldehyde formation** | $3\text{CH}_4 + 2\text{O}_3 \longrightarrow 3\text{CH}_2=\text{O} + 3\text{H}_2\text{O}$ | Oxidation of unburnt methane by ozone |
| **Acrolein** | $\text{CH}_2=\text{CHCH}=\text{O}$ | Secondary aldehyde formed from unburnt hydrocarbons |
| **Peroxyacetyl nitrate (PAN)** | $\text{CH}_3\text{COONO}_2$ | Secondary oxidant and powerful eye irritant |

---

## Common Mistakes and JEE Traps

1. **Swapping "reducing" and "oxidising" smog**
   - **Wrong:** Thinking classical smog is oxidising because it contains $\text{SO}_2$ with oxygen atoms.
   - **Right:** **Classical smog** (smoke + fog + $\text{SO}_2$) is **reducing smog**, whereas **photochemical smog** (rich in $\text{O}_3$ and $\text{NO}_2$) is **oxidising smog**.

2. **Thinking sunlight directly creates ozone from $\text{O}_2$ in the troposphere**
   - **Wrong:** Writing $\text{O}_2(g) \xrightarrow{h\nu} 2\text{O}(g)$ as the source of oxygen atoms in photochemical smog.
   - **Right:** In tropospheric photochemical smog, the free oxygen atom $\text{O}(g)$ comes from the photolysis of $\text{NO}_2(g)$: $\text{NO}_2(g) \xrightarrow{h\nu} \text{NO}(g) + \text{O}(g)$.

3. **Confusing which pollutants irritate the eyes vs. nose and throat**
   - **Wrong:** Attributing eye irritation solely to $\text{NO}$ and $\text{SO}_2$ in photochemical smog.
   - **Right:** **$\text{O}_3$ and PAN** are the powerful **eye irritants**, while **$\text{O}_3$ and $\text{NO}$** irritate the **nose and throat** (causing headache, chest pain, throat dryness, cough, and breathing difficulty).

4. **Forgetting that lead was a major vehicular particulate pollutant**
   - **Wrong:** Assuming vehicular emissions only contribute gaseous pollutants like $\text{NO}$ and hydrocarbons.
   - **Right:** Vehicle emissions also release minute solid particulate pollutants, and **lead** used to be a major air pollutant emitted by vehicles.

---

## Quick Check (Try It Yourself)

1. List the four classes of non-viable particulates and identify which metallic pollutant used to be a major air pollutant emitted by vehicles.

<details>
<summary>Show Answer & Explanation</summary>

The four classes of non-viable particulates are **smoke**, **dust**, **mists**, and **fumes**. **Lead** used to be a major air pollutant emitted by vehicles.

</details>

2. Write the three core chemical equations (Steps i, ii, and iii) that explain how $\text{NO}_2$, $\text{O}_3$, and brown haze are linked in photochemical smog.

<details>
<summary>Show Answer & Explanation</summary>

Step (i): Sunlight dissociates $\text{NO}_2(g)$ into $\text{NO}(g)$ and a free oxygen atom:

$$
\text{NO}_2(g) \xrightarrow{h\nu} \text{NO}(g) + \text{O}(g)
$$

Step (ii): The reactive oxygen atom combines with $\text{O}_2(g)$ to form ozone:

$$
\text{O}(g) + \text{O}_2(g) \longrightarrow \text{O}_3(g)
$$

Step (iii): Ozone reacts rapidly with $\text{NO}(g)$ to regenerate brown $\text{NO}_2(g)$:

$$
\text{NO}(g) + \text{O}_3(g) \longrightarrow \text{NO}_2(g) + \text{O}_2(g)
$$

</details>

3. Name the three organic chemicals produced when $\text{NO}_2$ and $\text{O}_3$ react with unburnt hydrocarbons in polluted air, and state which two pollutants in photochemical smog act as powerful eye irritants.

<details>
<summary>Show Answer & Explanation</summary>

The three organic chemicals produced are **formaldehyde** ($\text{CH}_2=\text{O}$), **acrolein** ($\text{CH}_2=\text{CHCH}=\text{O}$), and **peroxyacetyl nitrate (PAN)** ($\text{CH}_3\text{COONO}_2$).

The two powerful eye irritants in photochemical smog are **ozone** ($\text{O}_3$) and **peroxyacetyl nitrate (PAN)**.

</details>

