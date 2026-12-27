---
deckId: "jee-physics-capacitance-dielectric-insertion-and-force-deck-02"
lessonId: "jee-physics-capacitance-dielectric-insertion-and-force"
title: "Dielectric Insertion Cases and Force on Dielectric Deck 2"
subject: "Physics"
chapter: "Capacitance"
description: "Advanced derivations, partial insertion mechanics, equivalent circuit models, force calculations, spring equilibrium, and comprehensive numerical problem-solving."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [equivalent-circuit, partial-insertion]
- **Source:** "Force on a Dielectric Slab in a Charged Capacitor"

**Front:** When a dielectric slab is partially inserted into a parallel-plate capacitor, how can the system be modeled as an equivalent circuit of two capacitors?

**Hint:** Consider how the portion filled with dielectric and the portion filled with air share the common metal plates and potential difference.

**Asset:** assets/partial-dielectric-equivalent-circuit.webp
**Solution:**
**Answer:** The two regions (dielectric-filled and air-filled) act as two capacitors connected in **parallel** because they share the exact same two metal plates and thus the same potential difference $V$.

---

## Card 2
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [capacitance-function, partial-insertion]
- **Source:** "Force on a Dielectric Slab in a Charged Capacitor"

**Front:** Write the total capacitance $C(x)$ as a function of insertion distance $x$ for a capacitor of plate length $\ell$, width $b$, separation $d$, and dielectric constant $K$.

**Hint:** Sum the capacitances of the dielectric-filled region and the air-filled region in parallel.

**Solution:**
**Answer:** $C(x) = \frac{\varepsilon_0 b}{d}[Kx + \ell - x]$ (assuming $x$ is length filled with dielectric).

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [rate-of-change, capacitance]
- **Source:** "Force on a Dielectric Slab in a Charged Capacitor"

**Front:** Derive the rate of change of capacitance with respect to insertion depth $x$, i.e., $\frac{dC}{dx}$, for a slab of width $b$, separation $d$, and dielectric constant $K$.

**Hint:** Differentiate $C(x) = \frac{\varepsilon_0 b}{d}[(K - 1)x + \ell]$ with respect to $x$.

**Solution:**
**Answer:** 
1. Write $C(x) = \frac{\varepsilon_0 b}{d} [(K - 1)x + \ell]$.
2. Take the derivative with respect to $x$: $\frac{dC}{dx} = \frac{\varepsilon_0 b}{d}(K - 1)$.

---

## Card 4
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [force, constant-charge]
- **Source:** "Force Under Case II: Constant Charge ($Q$ constant)"

**Front:** What is the formula for the pulling force $F$ on a partially inserted dielectric slab when the capacitor is isolated (constant charge $Q$)?

**Hint:** Use $F = \frac{Q^2}{2C^2}\frac{dC}{dx}$ and substitute $\frac{dC}{dx} = \frac{\varepsilon_0 b}{d}(k - 1)$.

**Solution:**
**Answer:** $F = \frac{\varepsilon_0 b (k - 1) Q^2}{2d C^2}$, where $C = C(x)$ is the total position-dependent capacitance.

---

## Card 5
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [force-comparison, constant-v-vs-q]
- **Source:** "Force on a Dielectric Slab in a Charged Capacitor"

**Front:** Why does the electrostatic pulling force $F$ depend on the insertion depth $x$ under constant charge ($Q$ constant), whereas it is independent of $x$ under constant voltage ($V$ constant)?

**Hint:** Look at the denominators in $F = \frac{V^2}{2}\frac{dC}{dx}$ versus $F = \frac{Q^2}{2C^2}\frac{dC}{dx}$.

**Solution:**
**Answer:** In constant $V$, $F$ depends only on $\frac{dC}{dx}$ which is constant. In constant $Q$, the force expression contains $C^2$ in the denominator, and since total capacitance $C(x)$ varies with $x$, the force $F$ varies with $x$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical, permittivity]
- **Source:** "Progressive Worked Examples"

**Front:** A parallel-plate capacitor ($A = 0.2\text{ m}^2$, $d = 10^{-2}\text{ m}$) has an initial voltage of $3000\text{ V}$ which drops to $1000\text{ V}$ upon full dielectric insertion (isolated). Find the original capacitance $C_0$ and charge $Q$.

**Hint:** Use $C_0 = \frac{\varepsilon_0 A}{d}$ with $\varepsilon_0 = 9 \times 10^{-12}\text{ S.I. units}$ and $Q = C_0 V_0$.

**Solution:**
**Answer:** 
1. $C_0 = \frac{(9 \times 10^{-12})(0.2)}{10^{-2}} = 180\text{ pF}$.
2. $Q = C_0 V_0 = (180 \times 10^{-12})(3000) = 5.4 \times 10^{-7}\text{ C}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical, dielectric-constant]
- **Source:** "Progressive Worked Examples"

**Front:** Continuing from the previous problem ($C_0 = 180\text{ pF}$, isolated capacitor, $V_0 = 3000\text{ V}$ dropping to $V_1 = 1000\text{ V}$), calculate the new capacitance $C_1$ and dielectric constant $K$.

**Hint:** Use $C_1 = \frac{Q}{V_1}$ and $K = \frac{C_1}{C_0}$.

**Solution:**
**Answer:** 
1. $C_1 = \frac{5.4 \times 10^{-7}\text{ C}}{1000\text{ V}} = 540\text{ pF}$.
2. $K = \frac{540\text{ pF}}{180\text{ pF}} = 3$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical, electric-field]
- **Source:** "Progressive Worked Examples"

**Front:** Continuing from the previous problem ($d = 10^{-2}\text{ m}$, $V_0 = 3000\text{ V}$ dropping to $V_1 = 1000\text{ V}$, $K=3$), find the initial electric field $E_0$ and final electric field $E$.

**Hint:** Use $E = \frac{V}{d}$.

**Solution:**
**Answer:** 
1. $E_0 = \frac{3000}{10^{-2}} = 3 \times 10^5\text{ V/m}$.
2. $E = \frac{1000}{10^{-2}} = 1 \times 10^5\text{ V/m}$ (which equals $E_0 / K$).

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [spring-equilibrium, force-balance]
- **Source:** "Progressive Worked Examples"

**Front:** Derive the equilibrium extension $x$ for a dielectric slab of constant $K$, width $b$, separation $d$, connected to a constant voltage source $V$ and restrained by a spring of constant $K_s$.

**Hint:** Equate the electrostatic pulling force $F = \frac{\varepsilon_0 b V^2 (K - 1)}{2d}$ to the spring restoring force $K_s x$.

**Solution:**
**Answer:** 
1. Electrostatic pull: $F = \frac{\varepsilon_0 b V^2 (K - 1)}{2d}$.
2. Spring restoring force: $F_s = K_s x$.
3. At equilibrium, $K_s x = F \implies x = \frac{\varepsilon_0 b V^2 (K - 1)}{2 d K_s}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [energy-work, battery]
- **Source:** "Quick Check (Try It Yourself)"

**Front:** A capacitor $C$ is connected to a battery $V$. A dielectric slab of constant $K = 3$ is slowly inserted to fill the entire space. Assuming negligible resistance, what is the work done by the battery $W_{\text{batt}}$?

**Hint:** Use $W_{\text{batt}} = CV^2(K - 1)$ with $K = 3$.

**Solution:**
**Answer:** $W_{\text{batt}} = CV^2(3 - 1) = 2CV^2$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [external-work, energy-balance]
- **Source:** "Quick Check (Try It Yourself)"

**Front:** Continuing from the previous problem ($C$ connected to battery $V$, $K = 3$, slow insertion), what is the work done by the external agent $W_{\text{ext}}$?

**Hint:** Use $W_{\text{ext}} = \Delta U - W_{\text{batt}}$ where $\Delta U = \frac{1}{2}CV^2(K-1)$.

**Solution:**
**Answer:** 
1. $\Delta U = \frac{1}{2}CV^2(3 - 1) = CV^2$.
2. $W_{\text{ext}} = CV^2 - 2CV^2 = -CV^2$ (negative sign indicates the capacitor pulls the slab in).

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [force-dependence, common-mistakes]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** Why is it incorrect to state that the electrostatic force on a partially inserted dielectric slab is independent of insertion depth $x$ in all experimental setups?

**Hint:** Compare constant-voltage versus constant-charge force equations.

**Solution:**
**Answer:** While $F$ is independent of $x$ under constant voltage ($V$ constant), $F = \frac{\varepsilon_0 b (k - 1) Q^2}{2d C^2}$ depends on $x$ under constant charge ($Q$ constant) because total capacitance $C(x)$ varies with $x$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [force-comparison, insertion-depth]
- **Source:** "Quick Check (Try It Yourself)"

**Front:** A dielectric slab is being pulled into a capacitor connected to a constant voltage source $V$. How does the magnitude of the force at $25\%$ insertion compare to $75\%$ insertion and $100\%$ insertion?

**Hint:** Recall how force depends on $x$ in Case 1 (constant $V$) and what happens when fully inside.

**Solution:**
**Answer:** 
1. At $25\%$ and $75\%$ insertion, the force has the **exact same magnitude** because $F$ is constant and independent of $x$ under constant $V$.
2. At $100\%$ insertion, the force drops to **zero**.

---

## Card 14
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [equivalent-circuit, diagram]
- **Source:** "Force on a Dielectric Slab in a Charged Capacitor"

**Front:** What circuit diagram representation helps analyze a parallel-plate capacitor partially filled with a dielectric slab of thickness $d$?

**Hint:** Think about two capacitors connected between the same two metal plates.

**Asset:** assets/partial-dielectric-equivalent-circuit.webp
**Solution:**
**Answer:** Two capacitors ($C_1$ and $C_2$) connected in parallel, representing the dielectric-filled region and the air-filled region sharing the same plates.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [polarization-charge, surface-density]
- **Source:** "Case 1: Constant Potential Difference (Battery Connected)"

**Front:** When a dielectric of constant $K$ is inserted while the battery remains connected, how does the free surface charge density $\sigma'$ on the plates relate to the original density $\sigma$?

**Hint:** Use $Q' = KQ$ and $\sigma = \frac{Q}{A}$.

**Solution:**
**Answer:** $\sigma' = K\sigma$, meaning the free surface charge density increases by a factor of $K$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [permittivity, dielectric-constant]
- **Source:** "Progressive Worked Examples"

**Front:** If a dielectric material has a dielectric constant (relative permittivity) $K = 3$ and vacuum permittivity is $\varepsilon_0 = 9 \times 10^{-12}\text{ C}^2\text{N}^{-1}\text{m}^{-2}$, what is the absolute permittivity $\varepsilon$ of the dielectric?

**Hint:** Multiply $K$ by $\varepsilon_0$.

**Solution:**
**Answer:** $\varepsilon = K\varepsilon_0 = 3 \times 9 \times 10^{-12} = 27 \times 10^{-12}\text{ C}^2\text{N}^{-1}\text{m}^{-2}$.

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [energy-change, constant-voltage]
- **Source:** "Case 1: Constant Potential Difference (Battery Connected)"

**Front:** Derive the change in electrostatic potential energy $\Delta U$ when a dielectric of constant $K$ fills a capacitor at constant voltage $V$.

**Hint:** Subtract initial energy $\frac{1}{2}CV^2$ from final energy $\frac{1}{2}C'V^2$ where $C' = KC$.

**Solution:**
**Answer:** 
1. Initial energy $U = \frac{1}{2}CV^2$.
2. Final energy $U' = \frac{1}{2}KCV^2$.
3. $\Delta U = U' - U = \frac{1}{2}CV^2(K - 1)$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [surface-charge-density, constant-charge]
- **Source:** "Side-by-Side Comparison of Parameters"

**Front:** Does the free surface charge density $\sigma'$ change when a dielectric is inserted into an isolated capacitor (constant charge $Q$)?

**Hint:** Check whether free charge $Q$ or plate area $A$ changes when the battery is disconnected.

**Solution:**
**Answer:** No, $\sigma' = \sigma$ remains unchanged because both the free charge $Q' = Q$ and plate area $A$ stay constant (though bound polarization charges appear on the dielectric surfaces).

---

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [capacitance, dimensions]
- **Source:** "Introduction"

**Front:** What is the standard formula for the capacitance $C$ of an air-filled parallel-plate capacitor with plate area $A$ and separation $d$?

**Hint:** Fundamental parallel-plate capacitor formula involving permittivity of free space $\varepsilon_0$.

**Solution:**
**Answer:** $C = \frac{\varepsilon_0 A}{d}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-review, force]
- **Source:** "Quick Check (Try It Yourself)"

**Front:** A capacitor of plate width $b$, separation $d$, and constant voltage $V$ pulls a dielectric slab of constant $K = 3$ into the plates. What is the magnitude of the pulling force $F$?

**Hint:** Use the constant-voltage force formula $F = \frac{\varepsilon_0 b (K - 1) V^2}{2d}$.

**Solution:**
**Answer:** $F = \frac{\varepsilon_0 b (3 - 1) V^2}{2d} = \frac{\varepsilon_0 b V^2}{d}$.
