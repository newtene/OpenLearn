---
deckId: "jee-physics-thermal-properties-of-matter-calorimetry-and-phase-change-deck-01"
lessonId: "jee-physics-thermal-properties-of-matter-calorimetry-and-phase-change"
title: "Calorimetry and Phase Change Deck 1"
subject: "Physics"
chapter: "Thermal Properties of Matter"
description: "Covers calorimetry fundamentals, law of mixtures, water equivalent, latent heats, and heating curves."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** calorimetry, thermal-equilibrium, heat
- **Source:** lesson notes Introduction and Law of Mixture

**Front:** What is calorimetry and what is the fundamental principle governing heat exchange in an isolated system?
**Hint:** Think about energy conservation between bodies at different temperatures.
**Solution:**
**Answer:** Calorimetry is the science of measuring heat exchange between substances. In an isolated system, the fundamental principle is energy conservation: heat gained by colder substances equals heat lost by hotter substances ($Q_{\text{gained}} = Q_{\text{lost}}$) until thermal equilibrium is reached at a common temperature $T_m$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** specific-heat, sensible-heat, formula
- **Source:** lesson notes Introduction

**Front:** What is the mathematical expression for sensible heat transfer when a substance undergoes a temperature change without phase transition?
**Hint:** It depends on mass, specific heat capacity, and temperature difference.
**Solution:**
**Answer:** The sensible heat formula is:
$$\Delta Q = m s \Delta T$$
where $m$ is mass, $s$ is specific heat capacity, and $\Delta T = T_{\text{final}} - T_{\text{initial}}$ is the temperature change.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** calorimeter, construction, thermal-insulation
- **Source:** lesson notes Calorimeter Construction

**Front:** What are the primary structural components of a standard laboratory calorimeter and what purpose does the outer wooden jacket serve?
**Hint:** Consider minimizing heat exchange with the surrounding environment.
**Solution:**
**Answer:** A calorimeter consists of a metallic vessel with a stirrer, an outer wooden jacket lined with heat-insulating material (like glass wool), and a thermometer opening. The outer jacket acts as a heat shield to minimize heat loss or gain from the surroundings.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** water-equivalent, calorimeter, heat-capacity
- **Source:** lesson notes Water Equivalent of a Calorimeter

**Front:** Define the water equivalent ($W$) of a calorimeter and give its formula in terms of the vessel's mass $m$ and specific heat $s$.
**Hint:** It represents the mass of water that absorbs the exact same heat for a temperature rise $\Delta T$.
**Solution:**
**Answer:** The water equivalent $W$ is the mass of water requiring the same heat for a given temperature rise as the calorimeter vessel. Its formula is:
$$W = \frac{m s}{s_W}$$
In CGS units where $s_W = 1\text{ cal/(g }^\circ\text{C)}$, this simplifies to $W = m s$.

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** law-of-mixture, heat-exchange, derivation
- **Source:** lesson notes The Law of Mixture and Thermal Equilibrium

**Front:** Derive the equilibrium temperature $T_m$ when two masses $m_1$ and $m_2$ with specific heats $s_1$ and $s_2$ at initial temperatures $T_1$ and $T_2$ ($T_1 > T_2$) are mixed without phase change.
**Hint:** Set heat lost by the hotter substance equal to heat gained by the colder substance.
**Solution:**
**Answer:** 
1. Heat lost by hotter substance: $Q_{\text{lost}} = m_1 s_1 (T_1 - T_m)$
2. Heat gained by colder substance: $Q_{\text{gained}} = m_2 s_2 (T_m - T_2)$
3. Equating $Q_{\text{lost}} = Q_{\text{gained}}$:
$$m_1 s_1 (T_1 - T_m) = m_2 s_2 (T_m - T_2)$$
4. Expanding and solving for $T_m$:
$$T_m = \frac{m_1 s_1 T_1 + m_2 s_2 T_2}{m_1 s_1 + m_2 s_2}$$

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** water-equivalent, calorimeter, numerical
- **Source:** lesson notes Quick Check 2

**Front:** What is the water equivalent (in grams) of a copper calorimeter of mass $100\text{ g}$ and specific heat $0.1\text{ cal/(g }^\circ\text{C)}$?
**Hint:** Multiply mass by specific heat in CGS units.
**Solution:**
**Answer:** 
1. Use the CGS formula for water equivalent: $W = m s$.
2. Substitute the given values: $W = 100\text{ g} \times 0.1\text{ cal/(g }^\circ\text{C)} = 10\text{ g}$.
3. The water equivalent is **$10\text{ g}$**.

## Card 7
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** sensible-heat, latent-heat, phase-change
- **Source:** lesson notes Phase Change and Latent Heat

**Front:** How does sensible heat differ from latent heat regarding temperature behavior and molecular state?
**Hint:** Think about whether temperature changes and what the added energy does to molecules.
**Solution:**
**Answer:** 
1. **Sensible heat** ($\Delta Q = ms\Delta T$) changes the temperature of a substance by altering molecular kinetic energy.
2. **Latent heat** ($Q = mL$) changes the phase of a substance at constant temperature ($\Delta T = 0$) by breaking intermolecular bonds rather than altering kinetic energy.

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** latent-heat, fusion, vaporization
- **Source:** lesson notes Latent Heat of Fusion and Vaporization

**Front:** What formula relates the heat $Q$ added during a phase change to mass $m$ and latent heat $L$? What is the specific heat capacity during this isothermal phase change?
**Hint:** Consider temperature change $\Delta T$ during melting or boiling.
**Solution:**
**Answer:** 
1. The heat formula is $Q = mL$, where $L$ is the latent heat of fusion or vaporization.
2. Since $\Delta T = 0$ while $Q > 0$, the effective specific heat $s = \frac{Q}{m\Delta T}$ is **infinite** ($s = \infty$).

## Card 9
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** asset, calorimeter, diagram
- **Source:** lesson notes Calorimeter Construction and Water Equivalent

**Front:** What are the key features illustrated in the cross-sectional diagram of a laboratory calorimeter (`assets/calorimeter.webp`)?
**Asset:** assets/calorimeter.webp
**Hint:** Look at the inner vessel, stirring mechanism, and outer thermal shield.
**Solution:**
**Answer:** The diagram (`assets/calorimeter.webp`) illustrates the inner metallic vessel and stirrer (typically copper/aluminium for uniform temperature), the outer wooden jacket lined with glass wool acting as a thermal insulation shield, and the top thermometer opening for temperature measurement.

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, ice-water-mixture, phase-change
- **Source:** lesson notes Common Mistakes and JEE Traps 1

**Front:** Why can you not blindly write a single thermal equilibrium equation $m_1 s_1 (T_1 - T_f) = m_2 L_f + m_2 s_2 (T_f - 0)$ when mixing ice at $0^\circ\text{C}$ with warm water?
**Hint:** Check whether the warm water has enough energy to melt all the ice.
**Solution:**
**Answer:** 
1. If the warm water's maximum heat release ($Q_{\text{max}} = m_w s_w (T_w - 0)$) is less than the heat required to melt all the ice ($Q_{\text{melt}} = m_{\text{ice}} L_f$), not all ice will melt.
2. Assuming complete melting leads to a physically impossible negative final temperature.
3. Always test $Q_{\text{max}}$ versus $Q_{\text{melt}}$ first; if $Q_{\text{max}} < Q_{\text{melt}}$, the final temperature is strictly $0^\circ\text{C}$ with partial melting.

## Card 11
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** calorimeter, insulation, shielding
- **Source:** lesson notes Quick Check 1 and quiz item cal-1

**Front:** In a calorimetry experiment, why is the inner metallic vessel placed inside a wooden jacket containing glass wool?
**Hint:** Think about preventing thermal energy transfer with the outer laboratory environment.
**Solution:**
**Answer:** 
1. **Answer:** B
2. The outer wooden jacket with glass wool acts as a thermal heat shield, minimizing heat exchange between the inner calorimeter vessel and the surrounding laboratory environment to ensure accurate heat measurements.

## Card 12
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** latent-heat, specific-heat, phase-change
- **Source:** lesson notes Phase Change and Latent Heat and quiz item cal-2

**Front:** During an isothermal phase change such as melting or boiling, what is the effective specific heat capacity of the substance?
**Hint:** Recall $s = \frac{Q}{m\Delta T}$ where temperature is constant.
**Solution:**
**Answer:** 
1. **Answer:** C
2. Since temperature remains constant ($\Delta T = 0$) while heat $Q$ is absorbed during melting or boiling, the specific heat $s = \frac{Q}{m(0)}$ evaluates to **infinity** ($\infty$).

## Card 13
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** heating-curve, latent-heat, boiling
- **Source:** lesson notes Heating Curve and quiz item cal-3

**Front:** On a temperature-time heating curve at constant power $P$, if the boiling plateau length is longer than the melting plateau length for an equal mass, what does this indicate about the latent heats?
**Hint:** Plate length $\Delta t$ is proportional to latent heat $L$ at constant power.
**Solution:**
**Answer:** 
1. **Answer:** A
2. At constant power $P$, the heat supplied during a plateau is $Q = P \Delta t = m L$, implying $L \propto \Delta t$. A longer boiling plateau means the latent heat of vaporization $L_v$ exceeds the latent heat of fusion $L_f$.

## Card 14
- **Type:** definition
- **Difficulty:** medium
- **Tags:** heating-curve, slope, thermal-capacity
- **Source:** lesson notes Heating Curve (Temperature vs. Time at Constant Power)

**Front:** How is the slope of a slanted single-phase segment on a temperature-time heating curve related to the substance's specific heat $s$ and heating power $P$?
**Hint:** Use $dQ = P dt = ms dT$.
**Solution:**
**Answer:** 
1. Equating heat supplied $P dt$ to sensible heat $ms dT$ gives $\frac{dT}{dt} = \frac{P}{ms}$.
2. Therefore, the slope is proportional to $\frac{1}{ms}$, meaning the specific heat is inversely proportional to the segment slope ($s \propto \frac{1}{\text{Slope}}$).

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** heating-curve, latent-heat, specific-heat, ratio
- **Source:** lesson notes Progressive Worked Examples 2

**Front:** Derive the ratio $\frac{L_{\text{fusion}}}{s_{\text{water}}}$ when ice at $0^\circ\text{C}$ is heated at constant power $P$, taking $t_m$ time to melt and causing water temperature to rise at rate $\frac{\Delta T}{\Delta t}$.
**Hint:** Express constant power $P$ during melting and during water heating, then equate them.
**Solution:**
**Answer:** 
1. Power during melting time $t_m$: $P t_m = m L_{\text{fusion}} \implies P = \frac{m L_{\text{fusion}}}{t_m}$.
2. Power during water heating: $P = m s_{\text{water}} \frac{\Delta T}{\Delta t}$.
3. Equating both expressions for $P$ and dividing by $m$:
$$\frac{L_{\text{fusion}}}{t_m} = s_{\text{water}} \frac{\Delta T}{\Delta t} \implies \frac{L_{\text{fusion}}}{s_{\text{water}}} = \left(\frac{\Delta T}{\Delta t}\right) t_m$$

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** numerical, phase-change, ice-steam
- **Source:** lesson notes Progressive Worked Examples 5

**Front:** Calculate the total heat required (in calories) to convert $10\text{ g}$ of ice at $-5^\circ\text{C}$ to steam at $100^\circ\text{C}$ using CGS constants ($s_{\text{ice}} = 0.5$, $s_{\text{water}} = 1.0$, $L_f = 80$, $L_v = 540$).
**Hint:** Sum the heat for four distinct stages: warming ice, melting ice, warming water, and boiling water.
**Solution:**
**Answer:** 
1. Warming ice ($-5^\circ\text{C} \to 0^\circ\text{C}$): $Q_1 = 10 \times 0.5 \times 5 = 25\text{ cal}$.
2. Melting ice ($0^\circ\text{C}$): $Q_2 = 10 \times 80 = 800\text{ cal}$.
3. Warming water ($0^\circ\text{C} \to 100^\circ\text{C}$): $Q_3 = 10 \times 1.0 \times 100 = 1000\text{ cal}$.
4. Boiling water ($100^\circ\text{C}$): $Q_4 = 10 \times 540 = 5400\text{ cal}$.
5. Total heat $Q = 25 + 800 + 1000 + 5400 = \mathbf{7225\text{ cal}}$.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** asset, heating-curve, diagram
- **Source:** lesson notes Heating Curve (Temperature vs. Time at Constant Power)

**Front:** What do the horizontal plateaus and slanted lines represent on the heating curve of water (`assets/heating-curve.webp`)?
**Asset:** assets/heating-curve.webp
**Hint:** Examine regions $OA$, $AB$, $BC$, $CD$, and $DE$.
**Solution:**
**Answer:** The heating curve (`assets/heating-curve.webp`) shows slanted lines ($OA, BC, DE$) where sensible heat raises single-phase temperatures ($\Delta T > 0$), and horizontal plateaus ($AB, CD$) where latent heat drives phase transitions (melting and boiling) at constant temperature ($\Delta T = 0$).

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** latent-heat, fusion, vaporization, water
- **Source:** lesson notes Phase Change and Latent Heat table

**Front:** Compare the latent heat of fusion of ice ($L_f$) and the latent heat of vaporization of water ($L_v$) in CGS units. Why is $L_v$ significantly larger than $L_f$?
**Hint:** Think about how far apart molecules are pulled when going from liquid to gas versus solid to liquid.
**Solution:**
**Answer:** 
1. For water, $L_f = 80\text{ cal/g}$ while $L_v = 540\text{ cal/g}$.
2. $L_v$ is much larger because melting (solid to liquid) only slightly increases intermolecular separation, whereas vaporization (liquid to gas) requires tearing molecules completely apart against strong cohesive forces and doing large external work against atmospheric pressure.

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, steam, sensible-heat, latent-heat
- **Source:** lesson notes Common Mistakes and JEE Traps 2

**Front:** What common mistake occurs when calculating heat lost by $m$ grams of steam at $100^\circ\text{C}$ condensing and cooling to an intermediate liquid temperature like $80^\circ\text{C}$?
**Hint:** Remember that condensed steam is still hot liquid water that cools down.
**Solution:**
**Answer:** 
1. **Wrong:** Assuming heat lost is only $m L_v$.
2. **Right:** Steam first releases latent heat to condense into water at $100^\circ\text{C}$ ($m L_v$), and then the resulting liquid water releases sensible heat as it cools from $100^\circ\text{C}$ down to $80^\circ\text{C}$ ($m s_{\text{water}} \Delta T$). Total heat is $m L_v + m s_{\text{water}}(100 - 80)$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** ice-water-mixture, partial-melting, quiz
- **Source:** lesson notes Progressive Worked Examples 7 and Quick Check 3

**Front:** When $50\text{ g}$ of ice at $0^\circ\text{C}$ is mixed with $100\text{ g}$ of water at $20^\circ\text{C}$, what is the final equilibrium state of the mixture? (Given $L_f = 80\text{ cal/g}$, $s_W = 1\text{ cal/(g }^\circ\text{C)}$).
**Hint:** Calculate $Q_{\text{melt}}$ for all ice and compare with $Q_{\text{max}}$ available from the warm water.
**Solution:**
**Answer:** 
1. **Answer:** B
2. Melting all $50\text{ g}$ of ice requires $50 \times 80 = 4000\text{ cal}$, but $100\text{ g}$ of water cooling to $0^\circ\text{C}$ releases at most $100 \times 1 \times 20 = 2000\text{ cal}$. Since $2000 < 4000$, only $25\text{ g}$ of ice melts. The final state is $25\text{ g}$ ice and $125\text{ g}$ water at $0^\circ\text{C}$.
