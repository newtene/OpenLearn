## Introduction

When a gas comes into contact with a solid surface, gas molecules accumulate at the interface rather than penetrating uniformly into the solid's interior. This surface phenomenon **adsorption** drives many critical processes in chemistry and industry, including heterogeneous catalysis (such as the hydrogenation of oils on finely divided nickel), gas masks in coal mines that trap poisonous gases on activated charcoal, humidity control using silica and aluminium gels, and the creation of high vacua.

![Comparison diagram showing absorption into the bulk versus adsorption onto the surface](assets/absorption-vs-adsorption.webp)
*Figure: Adsorption concentrates molecules at the solid surface, whereas absorption distributes them throughout the bulk.*

To picture the difference between the two main ways a gas can stick to a solid, think of a sticky note versus superglue. A sticky note clings to a desk through gentle surface attraction: you can peel it right off without changing the note or the desk, and you can even stack several notes on top of one another. Superglue, by contrast, forms strong chemical bonds with the surface: once it sets, it locks in a single tight layer that cannot simply be peeled back.

Before diving into this lesson, you should be familiar with:
- The distinction between **adsorbate** (the molecular species that accumulates at the surface) and **adsorbent** (the solid material whose surface hosts the adsorption).
- Why adsorption is spontaneous and **exothermic** ($\Delta G = \Delta H - T\Delta S$, where both $\Delta G$ and $\Delta S$ decrease, requiring $\Delta H < 0$).
- Basic intermolecular forces (**van der Waals forces**) versus **covalent and ionic chemical bonds**, and the concept of a gas's **critical temperature** ($T_c$).

---

## Two Main Types of Gas Adsorption on Solids

Depending on the nature of the forces holding the gas molecules (adsorbate) to the solid surface (adsorbent), adsorption of gases on solids is classified into two main types: **physical adsorption (physisorption)** and **chemical adsorption (chemisorption)**.

### Physical Adsorption (Physisorption)

When the accumulation of a gas on the surface of a solid occurs due to **weak van der Waals forces**, the process is called **physical adsorption** or **physisorption**. Because van der Waals forces are universal and weak, no chemical bond is formed between the gas and the solid, and the enthalpy released is small ($20\text{--}40\text{ kJ mol}^{-1}$).

### Chemical Adsorption (Chemisorption)

When gas molecules or atoms are held to the solid surface by **chemical bonds** which may be **covalent** or **ionic** in nature the process is called **chemical adsorption** or **chemisorption**. Because forming chemical bonds requires overcoming an energy barrier, chemisorption has a **high energy of activation** and is therefore often referred to as **activated adsorption**.

![Diagram illustrating chemisorption with chemical bond formation on a solid surface](assets/chemisorption-diagram.webp)
*Figure: In chemisorption, adsorbate species form chemical bonds with atoms on the solid adsorbent surface.*

In practice, physisorption and chemisorption can sometimes occur simultaneously on the same surface, making it difficult to ascertain which type of adsorption is dominant at a given moment.

---

### Transition from Physisorption to Chemisorption

A physical adsorption occurring at low temperature may pass into chemisorption as the temperature is increased. A classic example is the adsorption of hydrogen gas ($\text{H}_2$) on a nickel ($\text{Ni}$) surface:

1. **At low temperature:** $\text{H}_2$ molecules are first physically adsorbed onto the nickel surface by weak van der Waals forces.
2. **As temperature increases:** The supplied thermal energy helps overcome the activation energy barrier; $\text{H}_2$ molecules dissociate into individual hydrogen atoms ($\text{H}$), which are then held tightly on the nickel surface by chemical bonds (**chemisorption**).

```mermaid
flowchart LR
    A["H2 gas + Ni surface at low T"] -->|"Weak van der Waals forces"| B["Physisorbed H2 molecules on Ni"]
    B -->|"Increase temperature (supplies activation energy)"| C["H2 dissociates into H atoms"]
    C -->|"Covalent / chemical bond formation"| D["Chemisorbed H atoms on Ni"]
```

---

## Comparison of Physisorption and Chemisorption

Before reading the table below, keep the core physical contrast in mind: physisorption is governed by **weak, non-specific van der Waals attractions**, whereas chemisorption is governed by **strong, specific chemical bond formation**. Every difference in reversibility, enthalpy, layer thickness, and temperature dependence follows directly from this contrast.

| S. No. | Property | Physical Adsorption (Physisorption) | Chemical Adsorption (Chemisorption) |
| :--- | :--- | :--- | :--- |
| 1 | **Forces involved** | Caused by weak van der Waals forces. | Caused by chemical bond formation (covalent or ionic). |
| 2 | **Specificity** | Not specific in nature. | Highly specific (chemical bond formation is necessary). |
| 3 | **Reversibility** | Reversible. | Irreversible. |
| 4 | **Nature of gas** | Depends on the nature of the gas; more easily liquefiable gases are adsorbed readily. | Depends on the nature of the gas; gases that form compounds with the adsorbent exhibit chemisorption. |
| 5 | **Enthalpy of adsorption** | Low ($20\text{--}40\text{ kJ mol}^{-1}$). | High ($80\text{--}240\text{ kJ mol}^{-1}$). |
| 6 | **Effect of temperature** | Low temperature is favourable; extent decreases with increase of temperature. | High temperature is favourable; extent increases with increase in temperature up to a certain limit. |
| 7 | **Activation energy** | No appreciable activation energy is involved. | High activation energy is involved. |
| 8 | **Effect of pressure & desorption** | High pressure is favourable; decrease of pressure causes desorption. | High pressure is favourable; decrease of pressure does not cause desorption. |
| 9 | **Number of layers** | Forms multilayers on the adsorbent surface under high pressure. | Forms a unimolecular layer (monolayer). |

---

## Factors Affecting Adsorption of Gases on Solids

The extent of adsorption of a gas on a solid is commonly expressed as $\frac{x}{m}$, where $x$ is the mass of the gas adsorbed and $m$ is the mass of the solid adsorbent. Five primary factors govern $\frac{x}{m}$.

### 1. Nature of the Gas (Adsorbate)

In physical adsorption, **easily liquefiable gases** those with **higher critical temperatures** ($T_c$) have stronger intermolecular van der Waals attractions and therefore get adsorbed to a greater extent. For example, gases like $\text{SO}_2$ and $\text{NH}_3$ (which have relatively high $T_c$) are adsorbed much more readily than permanent gases like $\text{H}_2$ or $\text{He}$.

### 2. Nature of the Adsorbent

Different solids adsorb gases to different extents depending on their surface structure and porosity. Good adsorbents include **charcoal**, **silica gel** (prepared by mixing sodium silicate with $10\%$ hydrochloric acid at $50^\circ\text{C}$), **alumina gel**, and **colloids** (which possess a high surface area per unit mass due to their very small particle size).

### 3. Surface Area of the Adsorbent

Because adsorption is a surface phenomenon, increasing the surface area of the adsorbent provides more residual attractive forces and active sites. Therefore, the extent of adsorption **increases on increasing the surface area** of the adsorbent (for example, finely divided metals or porous charcoal adsorb far more gas than a smooth solid block of the same mass).

### 4. Pressure (Adsorption Isotherms)

When a gas is adsorbed on a solid surface, the gas moves from the free gaseous state to a condensed surface film, causing a **decrease in the volume of the system**. Consequently, increasing the pressure pushes more gas onto the surface, so the extent of adsorption $\frac{x}{m}$ **increases with increasing pressure**.

An **adsorption isotherm** is a plot of $\frac{x}{m}$ versus pressure $P$ at a constant temperature $T$. For physisorption plotted at three constant temperatures $T_1 < T_2 < T_3$:
- At any fixed pressure $P$, $\frac{x}{m}$ increases with $P$ and tends to level off at high pressure.
- Because physisorption is exothermic and favoured at low temperatures, the curve at the **lowest temperature** ($T_1$) lies **highest**, and the curve at the **highest temperature** ($T_3$) lies **lowest** ($T_1 < T_2 < T_3$).

### 5. Temperature (Adsorption Isobars)

An **adsorption isobar** is a plot of $\frac{x}{m}$ versus temperature $T$ at a constant pressure $P$. The two types of adsorption behave differently as temperature increases:
- **Physisorption decreases** continuously with increasing temperature ($T \uparrow \implies \text{Physisorption} \downarrow$), because higher thermal energy overcomes the weak van der Waals forces and promotes desorption.
- **Chemisorption increases** with increasing temperature **up to a certain limit** ($T \uparrow \implies \text{Chemisorption} \uparrow$), because higher temperature supplies the high activation energy needed to form chemical bonds (beyond that limit, it begins to decrease).

When physisorption isobars are plotted at three constant pressures $P_1 < P_2 < P_3$:
- Each curve shows $\frac{x}{m}$ decreasing smoothly as $T$ increases.
- Because higher pressure increases adsorption, the curve at the **highest pressure** ($P_3$) lies **highest**, and the curve at the **lowest pressure** ($P_1$) lies **lowest** ($P_1 < P_2 < P_3$).

---

## Progressive Worked Examples

### Example 1: Enthalpy Range of Physisorption

The heat of physisorption lies in the range of:
- (A) $1\text{--}10\text{ kJ mol}^{-1}$
- (B) $20\text{--}40\text{ kJ mol}^{-1}$
- (C) $40\text{--}200\text{ kJ mol}^{-1}$
- (D) $200\text{--}400\text{ kJ mol}^{-1}$

**Idea / Strategy:** Physisorption involves only weak van der Waals attractions without chemical bond formation, so its enthalpy of adsorption is small and comparable to the enthalpy of liquefaction.

**Step 1:** Recall the characteristic enthalpy values for the two types of adsorption.

$$
\Delta H_{\text{physisorption}} = 20\text{--}40\text{ kJ mol}^{-1}
$$

$$
\Delta H_{\text{chemisorption}} = 80\text{--}240\text{ kJ mol}^{-1}
$$

**Step 2:** Match the physisorption range to the given options. Option (B) matches $20\text{--}40\text{ kJ mol}^{-1}$.

**Answer:** (B) $20\text{--}40\text{ kJ mol}^{-1}$.

---

### Example 2: Bonding Forces and Characteristic Statements

**(a)** What is the nature of bonding forces in chemisorption?
- (A) Purely physical such as van der Waals forces
- (B) Purely chemical
- (C) Both chemical and physical simultaneously
- (D) None of these

**(b)** Which of the following statements is/are correct?
- (A) Physical adsorption is multilayer, non-directional, and non-specific.
- (B) Chemical adsorption is generally monolayer and specific in nature.
- (C) Chemical adsorption is due to free valence electrons of atoms.
- (D) Chemical adsorption is stronger than physical adsorption.

**Idea / Strategy:** Separate the defining mechanism of chemisorption (chemical bond formation) from physisorption (van der Waals forces), and check each property against the 9-point comparison.

**Step 1 (Part a):** In chemisorption, the adsorbate and adsorbent are linked through **pure chemical bonds** (covalent or ionic), not van der Waals forces. Thus, the correct option is **(B)**.

**Step 2 (Part b):** Evaluate each statement individually:
- Statement (A): Physisorption forms multilayers under high pressure and is non-specific (and non-directional, as it relies on weak van der Waals forces). **Correct.**
- Statement (B): Chemisorption forms a unimolecular layer (monolayer) and is highly specific because a chemical bond must form between adsorbate and adsorbent. **Correct.**
- Statement (C): Chemisorption is due to chemical bond formation (covalent or ionic) arising from residual forces/free valencies at the surface, rather than "free valence electrons of atoms" in general. **Incorrect.**
- Statement (D): Chemisorption involves chemical bonds ($80\text{--}240\text{ kJ mol}^{-1}$), making it much stronger than physical adsorption ($20\text{--}40\text{ kJ mol}^{-1}$). **Correct.**

**Answer:** **(a)** (B); **(b)** (A), (B), and (D).

---

### Example 3: Critical Temperature and Extent of Adsorption

Which gas will be adsorbed on a solid to a greater extent?
- (A) A gas having a non-polar molecule
- (B) A gas having the highest critical temperature ($T_c$)
- (C) A gas having the lowest critical temperature
- (D) A gas having the highest critical pressure

**Idea / Strategy:** Relate the ease of liquefaction of a gas to its intermolecular attractions and critical temperature ($T_c$).

**Step 1:** Physical adsorption is driven by weak van der Waals forces the same intermolecular attractions responsible for liquefying a gas.

**Step 2:** A gas with a **higher critical temperature** ($T_c$) is more easily liquefiable because its intermolecular attractions are stronger.

**Step 3:** Stronger attractions between gas molecules and the solid surface lead to a greater extent of adsorption ($\frac{x}{m}$).

**Answer:** (B) A gas having the highest critical temperature ($T_c$).

---

## Quick Formula Summary

| Quantity | Formula / Relation | Meaning / Units |
| :--- | :--- | :--- |
| Extent of adsorption | $\frac{x}{m}$ | Mass of gas adsorbed ($x$) per unit mass of adsorbent ($m$); dimensionless (or $\text{g g}^{-1}$) |
| Gibbs free energy of adsorption | $\Delta G = \Delta H - T\Delta S$ | Spontaneous adsorption has $\Delta G < 0$, $\Delta S < 0$, and $\Delta H < 0$ (exothermic) |
| Enthalpy of physisorption | $\Delta H_{\text{phys}} \approx 20\text{--}40\text{ kJ mol}^{-1}$ | Low heat released due to weak van der Waals forces |
| Enthalpy of chemisorption | $\Delta H_{\text{chem}} \approx 80\text{--}240\text{ kJ mol}^{-1}$ | High heat released due to covalent or ionic bond formation |
| Adsorption isotherm ordering | $T_1 < T_2 < T_3 \implies \left(\frac{x}{m}\right)_{T_1} > \left(\frac{x}{m}\right)_{T_2} > \left(\frac{x}{m}\right)_{T_3}$ | At constant $P$, physisorption decreases as temperature rises |
| Adsorption isobar ordering | $P_1 < P_2 < P_3 \implies \left(\frac{x}{m}\right)_{P_3} > \left(\frac{x}{m}\right)_{P_2} > \left(\frac{x}{m}\right)_{P_1}$ | At constant $T$, extent of adsorption increases as pressure rises |

---

## Common Mistakes and JEE Traps

1. **Trap: Thinking physisorption and chemisorption are always mutually exclusive.**
   - *Wrong:* Assuming a gas-solid system can only undergo one type of adsorption.
   - *Right:* Both processes can occur simultaneously, and physisorption at low temperature can transition into chemisorption as temperature increases (for example, $\text{H}_2$ adsorbed on $\text{Ni}$ by van der Waals forces dissociates into chemisorbed $\text{H}$ atoms upon heating).

2. **Trap: Assuming all adsorption decreases with increasing temperature.**
   - *Wrong:* Saying $\frac{x}{m}$ always drops when $T$ increases because adsorption is exothermic.
   - *Right:* Physisorption decreases with increasing $T$, whereas chemisorption **increases** with increasing $T$ up to a certain limit because thermal energy is needed to overcome its high activation energy barrier.

3. **Trap: Confusing critical temperature ($T_c$) with critical pressure ($P_c$).**
   - *Wrong:* Choosing the gas with the lowest $T_c$ or highest $P_c$ as the most strongly adsorbed gas.
   - *Right:* Easily liquefiable gases have the **highest critical temperature** ($T_c$) and are adsorbed to the greatest extent.

4. **Trap: Thinking lowering pressure reverses chemisorption.**
   - *Wrong:* Expecting desorption in chemisorption when pressure is reduced.
   - *Right:* Decreasing pressure causes desorption in **physisorption** (which is reversible), whereas **chemisorption** is irreversible and lowering pressure does not cause desorption.

---

## Quick Check (Try It Yourself)

1. Why is chemisorption often called **activated adsorption**, and how does this explain its behaviour when temperature is raised from a low value?

<details>
<summary>Show Answer & Explanation</summary>

Chemisorption involves the formation of chemical bonds (covalent or ionic) between the adsorbate and the adsorbent, which requires overcoming a **high activation energy** barrier hence it is called **activated adsorption**. Because of this energy barrier, raising the temperature supplies molecules with the energy needed to cross the barrier, so the extent of chemisorption increases with temperature up to a certain limit.

</details>

2. Two gases, Gas X ($T_c = 126\text{ K}$) and Gas Y ($T_c = 430\text{ K}$), are exposed to the same mass of activated charcoal at the same pressure and temperature. Which gas will show a higher $\frac{x}{m}$ value under physisorption, and why?

<details>
<summary>Show Answer & Explanation</summary>

**Gas Y** will show a higher $\frac{x}{m}$ value. In physical adsorption, easily liquefiable gases those with a **higher critical temperature** ($T_c$) are adsorbed to a greater extent because they experience stronger van der Waals forces. Since $430\text{ K} > 126\text{ K}$, Gas Y is more easily liquefiable and is adsorbed more strongly.

</details>

3. On an adsorption isotherm plot ($\frac{x}{m}$ vs. $P$) for physical adsorption, three curves are drawn at temperatures $T_1$, $T_2$, and $T_3$, with the $T_1$ curve at the top and the $T_3$ curve at the bottom. What is the correct order of temperatures, and what happens if the pressure is suddenly lowered on the $T_1$ curve?

<details>
<summary>Show Answer & Explanation</summary>

The correct order is **$T_1 < T_2 < T_3$**. Because physical adsorption is exothermic and favoured at low temperatures, the highest $\frac{x}{m}$ curve corresponds to the lowest temperature ($T_1$). If the pressure is suddenly lowered, **desorption** occurs and $\frac{x}{m}$ decreases, because physical adsorption is reversible.

</details>

