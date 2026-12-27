## Introduction

High above the air we breathe, between $10\text{ km}$ and $50\text{ km}$ above sea level, lies the **stratosphere** home to a thin, vital shield of **ozone** ($\text{O}_3$). Even though ozone makes up only a tiny fraction of this layer (alongside dinitrogen, dioxygen, and very little water vapour), it absorbs roughly **$99.5\%$** of the Sun's harmful ultraviolet (UV) radiation around wavelength $\lambda = 255\text{ nm}$ before it can reach Earth's surface. Without this natural UV filter, intense solar radiation would strike the ground, causing severe biological damage such as **skin cancer (melanoma)** in humans.

Think of the stratospheric ozone layer like a **self-healing tinted sunroof** on a car. Sunlight naturally creates ozone from oxygen gas while ozone simultaneously breaks back down into oxygen, keeping the tint at a steady thickness. **Chlorofluorocarbons (CFCs)**, however, act like a relentless chemical scratcher: once carried up into the stratosphere, a single chlorine radical released from a CFC molecule can destroy thousands of ozone molecules in a repeating catalytic loop faster than sunlight can rebuild them.

### Prerequisites

To follow every reaction in this lesson comfortably, you should be familiar with:

- **Chemical equations and stoichiometry:** balancing atoms and tracking reactants vs. products.
- **Free radicals:** reactive species carrying an unpaired electron, written with a dot superscript such as $\text{Cl}^\bullet$ or $\text{CH}_3^\bullet$.
- **Photolysis ($h\nu$ or UV):** the breaking of a chemical bond when a molecule absorbs high-energy ultraviolet light.

---

## Formation and Dynamic Equilibrium of Ozone

Before looking at how pollutants destroy ozone, we need to understand how nature builds and maintains the ozone layer in the first place. Ozone in the upper stratosphere is not a static deposit; it is continuously produced and broken down in a **dynamic equilibrium**.

![Diagram illustrating how the stratospheric ozone layer blocks harmful solar UV radiation from reaching Earth's surface.](assets/ozone-altitude-uv-blocking.webp)
*Figure: Absorption of harmful solar ultraviolet radiation by stratospheric ozone across altitude.*

![Diagram of Earth's atmospheric layers showing the troposphere, stratosphere, ozone layer, and polar stratospheric clouds.](assets/earths-atmosphere-layers.webp)
*Figure: Vertical structure of Earth's atmosphere, showing the troposphere, the stratosphere containing the ozone layer, and polar stratospheric clouds.*

### Step 1: Splitting Dioxygen with UV Light

When high-energy UV radiation strikes ordinary dioxygen ($\text{O}_2$) molecules in the stratosphere, it breaks the $\text{O}=\text{O}$ bond to produce two free oxygen atoms ($\text{O}$):

$$
\text{O}_2(\text{g}) \xrightarrow{\text{UV}} \text{O}(\text{g}) + \text{O}(\text{g})
$$

### Step 2: Forming Ozone

Free oxygen atoms are highly reactive. In the presence of UV radiation, a free oxygen atom combines with an intact dioxygen molecule to form **ozone** ($\text{O}_3$):

$$
\text{O}(\text{g}) + \text{O}_2(\text{g}) \xrightarrow{\text{UV}} \text{O}_3(\text{g})
$$

### Step 3: Thermodynamic Decomposition and Balance

Ozone is **thermodynamically unstable** and naturally decomposes back into molecular oxygen ($\text{O}_2$). Under unpolluted conditions, the rate at which UV radiation creates ozone matches the rate at which ozone decomposes back to $\text{O}_2$. Because both forward (formation) and reverse (decomposition) processes occur continuously at equal rates, the concentration of stratospheric ozone remains steady in a **dynamic equilibrium**.

| Atmospheric Layer | Altitude Above Sea Level | Key Composition / Role |
| :--- | :--- | :--- |
| **Troposphere** | $0\text{ km}$ to $\sim 10\text{ km}$ | Lowest region where humans and other organisms live |
| **Stratosphere** | $10\text{ km}$ to $50\text{ km}$ | Contains $\text{N}_2$, $\text{O}_2$, $\text{O}_3$, and little water vapour; shields Earth from $\sim 99.5\%$ of harmful UV ($\lambda = 255\text{ nm}$) |

---

## Depletion by Chlorofluorocarbons (CFCs)

The primary cause of stratospheric ozone layer depletion is the release of **chlorofluorocarbon compounds (CFCs)**, commonly known as **freons**.

![Catalytic chlorine radical cycle showing Cl and ClO radicals destroying ozone and regenerating Cl.](assets/chlorine-ozone-destruction-cycle.webp)
*Figure: The catalytic chlorine radical cycle in the stratosphere: a chlorine radical reacts with ozone to form ClO, which reacts with atomic oxygen to regenerate Cl.*

### Why CFCs Reach the Stratosphere Intact

In the lower atmosphere (troposphere), CFCs are remarkably **nonreactive**, **non-flammable**, and **non-toxic** organic molecules. Because they do not react with rain, soil, or other tropospheric gases, they do not wash out or break down near the ground. Instead, they slowly drift upward into the stratosphere.

### Catalytic Chlorine Radical Chain Reaction

Once CFCs (such as dichlorodifluoromethane, $\text{CF}_2\text{Cl}_2$) reach the upper stratosphere, they encounter intense, unshielded UV radiation. This powerful UV light breaks a $\text{C}-\text{Cl}$ bond, releasing a **chlorine free radical** ($\text{Cl}^\bullet$):

$$
\text{CF}_2\text{Cl}_2(\text{g}) \xrightarrow{\text{UV}} \text{Cl}^\bullet(\text{g}) + \text{CF}_2\text{Cl}^\bullet(\text{g}) \quad \text{(i)}
$$

This single chlorine radical then triggers a two-step **catalytic chain reaction** that destroys ozone:

First, the chlorine radical reacts with an ozone molecule to form a **chlorine monoxide radical** ($\text{ClO}^\bullet$) and molecular oxygen:

$$
\text{Cl}^\bullet(\text{g}) + \text{O}_3(\text{g}) \rightarrow \text{ClO}^\bullet(\text{g}) + \text{O}_2(\text{g}) \quad \text{(ii)}
$$

Second, the chlorine monoxide radical reacts with a free atomic oxygen ($\text{O}$) present in the stratosphere, regenerating the chlorine radical and releasing another oxygen molecule:

$$
\text{ClO}^\bullet(\text{g}) + \text{O}(\text{g}) \rightarrow \text{Cl}^\bullet(\text{g}) + \text{O}_2(\text{g}) \quad \text{(iii)}
$$

Notice what happens when you add reactions (ii) and (iii) together: $\text{ClO}^\bullet$ cancels out as an intermediate, and $\text{Cl}^\bullet$ is **regenerated** unchanged at the end of step (iii):

$$
\text{O}_3(\text{g}) + \text{O}(\text{g}) \xrightarrow{\text{Cl}^\bullet\text{ (catalyst)}} 2\text{O}_2(\text{g})
$$

Because $\text{Cl}^\bullet$ is continuously regenerated rather than consumed, a small amount of CFCs can break down vast quantities of stratospheric ozone.

```mermaid
flowchart LR
    A["CF2Cl2 + UV"] -->|"(i) Photolysis"| B["Cl* Radical"]
    B -->|"(ii) + O3"| C["ClO* + O2"]
    C -->|"(iii) + O"| B
```

---

## The Ozone Hole: Seasonal Chemistry Over Antarctica

Ozone depletion does not happen uniformly all year round; it becomes dramatically severe over Antarctica during the **spring**, creating what is known as the **Ozone Hole**. This seasonal spike happens because chlorine shifts between inactive "storage" molecules (**chlorine sinks**) and active ozone-destroying radicals depending on temperature and sunlight.

### Summer: Formation of Chlorine Sinks

During the **summer season**, nitrogen dioxide ($\text{NO}_2$) and methane ($\text{CH}_4$) in the stratosphere react with $\text{ClO}^\bullet$ and $\text{Cl}^\bullet$, locking the reactive chlorine away into stable **chlorine sinks** chlorine nitrate ($\text{ClONO}_2$) and hydrogen chloride ($\text{HCl}$). This prevents much ozone depletion during summer:

$$
\text{ClO}^\bullet(\text{g}) + \text{NO}_2(\text{g}) \rightarrow \text{ClONO}_2(\text{g}) \quad \text{(iv)}
$$

$$
\text{Cl}^\bullet(\text{g}) + \text{CH}_4(\text{g}) \rightarrow \text{CH}_3^\bullet(\text{g}) + \text{HCl}(\text{g}) \quad \text{(v)}
$$

### Winter: Heterogeneous Reactions on Polar Stratospheric Clouds

During the bitter cold of the Antarctic **winter**, special clouds called **polar stratospheric clouds (PSCs)** form in the stratosphere. These clouds provide solid/liquid particle surfaces on which the two summer chlorine sinks react with water and with each other:

Chlorine nitrate hydrolyses on the cloud surface to form **hypochlorous acid** ($\text{HOCl}$) and nitric acid ($\text{HNO}_3$):

$$
\text{ClONO}_2(\text{g}) + \text{H}_2\text{O}(\text{g}) \rightarrow \text{HOCl}(\text{g}) + \text{HNO}_3(\text{g}) \quad \text{(vi)}
$$

Chlorine nitrate also reacts with hydrogen chloride (produced in reaction v) to form **molecular chlorine** ($\text{Cl}_2$) and nitric acid:

$$
\text{ClONO}_2(\text{g}) + \text{HCl}(\text{g}) \rightarrow \text{Cl}_2(\text{g}) + \text{HNO}_3(\text{g}) \quad \text{(vii)}
$$

Throughout the dark Antarctic winter, $\text{HOCl}$ and $\text{Cl}_2$ accumulate on and around the clouds, waiting for sunlight.

### Antarctic Spring: Sunlight Triggers Rapid Depletion

When sunlight returns to Antarctica in the **spring**, the Sun's warmth breaks up the polar stratospheric clouds and photolyses the accumulated $\text{HOCl}$ and $\text{Cl}_2$ molecules:

$$
\text{HOCl}(\text{g}) \xrightarrow{h\nu} \text{OH}^\bullet(\text{g}) + \text{Cl}^\bullet(\text{g}) \quad \text{(viii)}
$$

$$
\text{Cl}_2(\text{g}) \xrightarrow{h\nu} 2\text{Cl}^\bullet(\text{g}) \quad \text{(ix)}
$$

This sudden burst of chlorine radicals ($\text{Cl}^\bullet$) immediately restarts reactions (ii) and (iii), causing rapid, large-scale ozone destruction the **Ozone Hole**.

| Season | Key Condition | Dominant Chemical Process | Impact on Ozone ($\text{O}_3$) |
| :--- | :--- | :--- | :--- |
| **Summer** | Warm, sunlit | $\text{NO}_2$ and $\text{CH}_4$ trap $\text{ClO}^\bullet$ and $\text{Cl}^\bullet$ as $\text{ClONO}_2$ and $\text{HCl}$ | Minimal depletion (chlorine stored in sinks) |
| **Winter** | Extreme cold, dark | Polar stratospheric clouds convert $\text{ClONO}_2$ and $\text{HCl}$ into $\text{HOCl}$ and $\text{Cl}_2$ | Prepares reactive chlorine reservoirs |
| **Antarctic Spring** | Returning sunlight ($h\nu$) | Sunlight breaks up clouds and photolyses $\text{HOCl}$ and $\text{Cl}_2$ into $\text{Cl}^\bullet$ | Severe, rapid ozone depletion (Ozone Hole) |

---

## Progressive Worked Examples

### Example 1: Identifying the Catalyst and Intermediate in CFC-Driven Ozone Loss

**Idea / Strategy:** A **catalyst** is consumed in an early step and regenerated in a later step, whereas a **reaction intermediate** is produced in an early step and consumed in a later step. Write out the propagation steps (ii) and (iii) and track each chlorine-containing species.

1. Write reaction (ii):

$$
\text{Cl}^\bullet(\text{g}) + \text{O}_3(\text{g}) \rightarrow \text{ClO}^\bullet(\text{g}) + \text{O}_2(\text{g})
$$

2. Write reaction (iii):

$$
\text{ClO}^\bullet(\text{g}) + \text{O}(\text{g}) \rightarrow \text{Cl}^\bullet(\text{g}) + \text{O}_2(\text{g})
$$

3. Track $\text{Cl}^\bullet(\text{g})$: It is consumed in step (ii) and regenerated in step (iii). Therefore, $\text{Cl}^\bullet(\text{g})$ is the **catalyst**.
4. Track $\text{ClO}^\bullet(\text{g})$: It is produced in step (ii) and consumed in step (iii), so it does not appear in the overall net equation. Therefore, $\text{ClO}^\bullet(\text{g})$ is the **reaction intermediate**.
5. Add steps (ii) and (iii) to obtain the net reaction:

$$
\text{O}_3(\text{g}) + \text{O}(\text{g}) \rightarrow 2\text{O}_2(\text{g})
$$

### Example 2: Tracing a Chlorine Atom from Summer Sink to Spring Radical

**Idea / Strategy:** Follow one chlorine atom from its summer sink form ($\text{ClONO}_2$) through winter cloud chemistry and into Antarctic spring photolysis.

1. In **summer**, $\text{ClO}^\bullet$ is trapped by $\text{NO}_2$ as chlorine nitrate:

$$
\text{ClO}^\bullet(\text{g}) + \text{NO}_2(\text{g}) \rightarrow \text{ClONO}_2(\text{g})
$$

2. In **winter**, $\text{ClONO}_2$ reacts with $\text{HCl}$ (from the $\text{CH}_4$ sink) on polar stratospheric clouds to release $\text{Cl}_2$:

$$
\text{ClONO}_2(\text{g}) + \text{HCl}(\text{g}) \rightarrow \text{Cl}_2(\text{g}) + \text{HNO}_3(\text{g})
$$

3. In **Antarctic spring**, sunlight photolyses $\text{Cl}_2$ into **two** active chlorine radicals:

$$
\text{Cl}_2(\text{g}) \xrightarrow{h\nu} 2\text{Cl}^\bullet(\text{g})
$$

4. Notice how **both** summer sinks ($\text{ClONO}_2$ and $\text{HCl}$) combine in winter to double the spring output of $\text{Cl}^\bullet$ radicals per $\text{Cl}_2$ molecule, which then initiate the catalytic destruction of $\text{O}_3$.

### Example 3: Comparing Tropospheric vs. Stratospheric Behavior of CFCs

**Idea / Strategy:** Explain why CFCs are harmless to handle at ground level yet destructive at $10\text{--}50\text{ km}$ altitude by comparing bond stability against available solar radiation.

1. At sea level (troposphere, $0\text{--}10\text{ km}$), CFCs such as $\text{CF}_2\text{Cl}_2$ are **nonreactive**, **non-flammable**, and **non-toxic**, and the most energetic solar UV wavelengths are already absorbed by the ozone layer above.
2. Because they do not react in the troposphere, CFCs persist long enough to diffuse upward into the **stratosphere** ($10\text{--}50\text{ km}$).
3. In the upper stratosphere, CFCs are exposed to powerful UV radiation that is strong enough to cleave the $\text{C}-\text{Cl}$ bond in reaction (i), releasing $\text{Cl}^\bullet$ and $\text{CF}_2\text{Cl}^\bullet$ radicals that trigger ozone depletion.

---

## Quick Formula Summary

| Quantity / Process | Formula / Equation | Meaning / Units |
| :--- | :--- | :--- |
| **Stratosphere altitude** | $10\text{ km} \text{ to } 50\text{ km}$ | Layer above troposphere ($0\text{--}10\text{ km}$) containing the ozone shield |
| **UV radiation blocked** | $\sim 99.5\%$ at $\lambda = 255\text{ nm}$ | Harmful solar UV absorbed by stratospheric $\text{O}_3$ |
| **Ozone formation** | $\text{O}_2(\text{g}) \xrightarrow{\text{UV}} 2\text{O}(\text{g});\ \text{O}(\text{g}) + \text{O}_2(\text{g}) \xrightarrow{\text{UV}} \text{O}_3(\text{g})$ | UV-driven production in dynamic equilibrium with decomposition |
| **CFC photolysis** | $\text{CF}_2\text{Cl}_2(\text{g}) \xrightarrow{\text{UV}} \text{Cl}^\bullet(\text{g}) + \text{CF}_2\text{Cl}^\bullet(\text{g})$ | Initiation step releasing chlorine free radical |
| **Catalytic ozone loss** | $\text{Cl}^\bullet + \text{O}_3 \rightarrow \text{ClO}^\bullet + \text{O}_2;\ \text{ClO}^\bullet + \text{O} \rightarrow \text{Cl}^\bullet + \text{O}_2$ | Net: $\text{O}_3(\text{g}) + \text{O}(\text{g}) \rightarrow 2\text{O}_2(\text{g})$ |
| **Summer chlorine sinks** | $\text{ClO}^\bullet + \text{NO}_2 \rightarrow \text{ClONO}_2;\ \text{Cl}^\bullet + \text{CH}_4 \rightarrow \text{CH}_3^\bullet + \text{HCl}$ | Traps reactive chlorine in inactive reservoirs |
| **Winter PSC reactions** | $\text{ClONO}_2 + \text{H}_2\text{O} \rightarrow \text{HOCl} + \text{HNO}_3;\ \text{ClONO}_2 + \text{HCl} \rightarrow \text{Cl}_2 + \text{HNO}_3$ | Heterogeneous conversion on polar stratospheric clouds |
| **Spring photolysis** | $\text{HOCl} \xrightarrow{h\nu} \text{OH}^\bullet + \text{Cl}^\bullet;\ \text{Cl}_2 \xrightarrow{h\nu} 2\text{Cl}^\bullet$ | Regenerates $\text{Cl}^\bullet$ to start the Ozone Hole chain reaction |

---

## Common Mistakes and JEE Traps

1. **Trap: Thinking CFCs are toxic or reactive in the troposphere.**
   - **Wrong:** CFCs destroy ozone because they are highly toxic, flammable, and reactive gases at ground level.
   - **Right:** CFCs (freons) are **nonreactive, non-flammable, and non-toxic** in the lower atmosphere; that very stability allows them to reach the stratosphere, where intense UV breaks them down into $\text{Cl}^\bullet$ radicals.

2. **Trap: Mixing up the summer sinks for $\text{ClO}^\bullet$ and $\text{Cl}^\bullet$.**
   - **Wrong:** Writing $\text{Cl}^\bullet + \text{NO}_2 \rightarrow \text{ClONO}_2$ or $\text{ClO}^\bullet + \text{CH}_4 \rightarrow \text{HCl}$.
   - **Right:** $\text{NO}_2$ traps $\text{ClO}^\bullet$ to form $\text{ClONO}_2$, whereas $\text{CH}_4$ traps $\text{Cl}^\bullet$ to form $\text{CH}_3^\bullet$ and $\text{HCl}$.

3. **Trap: Confusing when polar stratospheric clouds (PSCs) form vs. when ozone is destroyed.**
   - **Wrong:** Thinking sunlight is needed for PSC reactions (vi) and (vii), or that the Ozone Hole forms in winter.
   - **Right:** PSCs form and host reactions (vi) and (vii) during **winter** (darkness, extreme cold), producing $\text{HOCl}$ and $\text{Cl}_2$. Rapid ozone depletion happens in **Antarctic spring**, when returning sunlight ($h\nu$) breaks up the clouds and photolyses $\text{HOCl}$ and $\text{Cl}_2$ into $\text{Cl}^\bullet$.

4. **Trap: Forgetting the byproduct of winter PSC reactions.**
   - **Wrong:** Assuming $\text{ClONO}_2 + \text{H}_2\text{O}$ or $\text{ClONO}_2 + \text{HCl}$ produces $\text{HClO}_3$ or $\text{NO}_2$.
   - **Right:** Both winter cloud reactions produce **nitric acid** ($\text{HNO}_3(\text{g})$) alongside $\text{HOCl}(\text{g})$ or $\text{Cl}_2(\text{g})$.

---

## Quick Check (Try It Yourself)

1. What wavelength of harmful solar UV radiation does the stratospheric ozone layer shield us from, and what human disease does this radiation cause?

<details>
<summary>Show Answer & Explanation</summary>

The stratospheric ozone layer shields Earth from roughly $99.5\%$ of harmful UV radiation around wavelength $\lambda = 255\text{ nm}$. Exposure to these radiations causes **skin cancer (melanoma)** in humans.

</details>

2. Write the two propagation reactions by which a chlorine radical ($\text{Cl}^\bullet$) catalytically destroys ozone, and identify the net chemical equation.

<details>
<summary>Show Answer & Explanation</summary>

The two propagation steps are:

$$
\text{Cl}^\bullet(\text{g}) + \text{O}_3(\text{g}) \rightarrow \text{ClO}^\bullet(\text{g}) + \text{O}_2(\text{g})
$$

$$
\text{ClO}^\bullet(\text{g}) + \text{O}(\text{g}) \rightarrow \text{Cl}^\bullet(\text{g}) + \text{O}_2(\text{g})
$$

Adding them cancels $\text{ClO}^\bullet(\text{g})$ and regenerates $\text{Cl}^\bullet(\text{g})$, giving the net reaction:

$$
\text{O}_3(\text{g}) + \text{O}(\text{g}) \rightarrow 2\text{O}_2(\text{g})
$$

</details>

3. During the Antarctic spring, which two molecules accumulated during winter are photolysed by returning sunlight ($h\nu$) to release $\text{Cl}^\bullet$ radicals? Write their balanced photolysis equations.

<details>
<summary>Show Answer & Explanation</summary>

Returning sunlight in Antarctic spring photolyses **hypochlorous acid** ($\text{HOCl}$) and **molecular chlorine** ($\text{Cl}_2$):

$$
\text{HOCl}(\text{g}) \xrightarrow{h\nu} \text{OH}^\bullet(\text{g}) + \text{Cl}^\bullet(\text{g})
$$

$$
\text{Cl}_2(\text{g}) \xrightarrow{h\nu} 2\text{Cl}^\bullet(\text{g})
$$

</details>

