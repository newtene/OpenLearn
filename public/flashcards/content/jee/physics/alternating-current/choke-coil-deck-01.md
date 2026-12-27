---
deckId: "jee-physics-alternating-current-choke-coil-deck-01"
lessonId: "jee-physics-alternating-current-choke-coil"
title: "Choke Coil and AC Current Control Deck 1"
subject: "Physics"
chapter: "Alternating Current"
description: "Core principles, construction, impedance, and power loss in choke coils."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [choke-coil, basics, ac-fundamentals]
- **Source:** choke-coil.md

**Front:** What is a choke coil and what is its primary purpose in AC circuits?
**Hint:** Think about how to reduce current without wasting energy as heat.
**Solution:**
**Answer:** A choke coil is an inductor with high inductance and very low resistance used in AC circuits to limit current efficiently with minimal power loss.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [choke-coil, dc-circuits, resistance]
- **Source:** choke-coil.md

**Front:** Why is a simple ohmic resistor inefficient for controlling current in large AC appliances?
**Hint:** Consider Joule heating ($I^2 R$).
**Solution:**
**Answer:** A resistor continuously dissipates electrical energy as heat at a rate of $I^2 R$, making it highly inefficient when only current reduction without thermal loss is needed.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [choke-coil, construction, soft-iron]
- **Source:** choke-coil.md
- **Asset:** assets/laminated-core-eddy-currents.webp

**Front:** What role does the soft iron core play in the construction of a choke coil?
**Hint:** It affects magnetic permeability and inductance.
**Solution:**
**Answer:** The soft iron core has high magnetic permeability, which significantly boosts the self-inductance $L$ and therefore the inductive reactance of the coil.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [impedance, rl-circuit, reactance]
- **Source:** choke-coil.md

**Front:** Write the formula for the impedance $Z$ of a practical choke coil having internal resistance $r$ and inductance $L$ connected to an external load resistance $R$.
**Hint:** Combine resistive and inductive parts in quadrature.
**Solution:**
**Answer:** $$Z = \sqrt{(R + r)^2 + (\omega L)^2}$$ where $\omega = 2\pi f$ is the angular frequency of the AC source.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rms-current, ohm-law, impedance]
- **Source:** choke-coil.md

**Front:** State the formula for the rms current $I$ in a series $L\text{-}R$ circuit connected to an AC source of rms voltage $E$.
**Hint:** Analogous to Ohm's law with impedance replacing resistance.
**Solution:**
**Answer:** $$I = \frac{E}{Z} = \frac{E}{\sqrt{(R + r)^2 + (\omega L)^2}}$$

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [power-factor, average-power, choke-coil]
- **Source:** choke-coil.md

**Front:** Derive the expression for the power factor $\cos\phi$ of a choke coil having resistance $r$ and inductance $L$.
**Hint:** Use the ratio of resistance to impedance of the coil itself.
**Solution:**
**Answer:** 
1. The impedance of the coil alone is $Z_{\text{coil}} = \sqrt{r^2 + (\omega L)^2}$.
2. The power factor is defined as $\cos\phi = \frac{r}{Z_{\text{coil}}}$.
3. Hence, $\cos\phi = \frac{r}{\sqrt{r^2 + \omega^2 L^2}}$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [power-loss, ideal-choke, zero-dissipation]
- **Source:** choke-coil.md

**Front:** Show why the average power loss in an ideal choke coil ($r = 0$) approaches zero.
**Hint:** Substitute $\cos\phi$ into the average power formula $P_{\text{av}} = V_{\text{rms}} I_{\text{rms}} \cos\phi$.
**Solution:**
**Answer:** 
1. For an ideal choke coil, resistance $r = 0$, so $\cos\phi = \frac{0}{\omega L} = 0$.
2. The phase angle $\phi = \frac{\pi}{2}$ (voltage leads current by $90^\circ$).
3. Average power $P_{\text{av}} = V_{\text{rms}} I_{\text{rms}} \cos(90^\circ) = 0$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [fluorescent-tube, ballast, circuit-components]
- **Source:** choke-coil.md
- **Asset:** assets/fluorescent-tube-light-circuit.webp

**Front:** What are the functions of the choke coil (ballast) in a fluorescent tube light circuit?
**Hint:** Think about both startup and steady-state operation.
**Solution:**
**Answer:** 
1. Provides a high voltage kick at startup to ionize the gas.
2. Limits the steady-state operating current with minimal power dissipation.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [fluorescent-tube, starter, parallel-circuit]
- **Source:** choke-coil.md

**Front:** Where is the starter connected in a fluorescent tube light circuit, and what is its role?
**Hint:** Connected across the tube filaments in parallel.
**Solution:**
**Answer:** The starter is connected in parallel across the tube light rod; its bi-metallic switch preheats the filaments and helps trigger the initial discharge arc.

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [choke-coil, capacitor, power-factor]
- **Source:** choke-coil.md
- **Asset:** assets/vi-phase-capacitor-inductor.webp

**Front:** Compare a choke coil and an ideal capacitor regarding average power consumption in AC circuits.
**Hint:** Both have a phase angle of $90^\circ$.
**Solution:**
**Answer:** Both an ideal choke coil and an ideal capacitor have a phase angle $\phi = \pm 90^\circ$, yielding a power factor $\cos\phi = 0$ and zero average power dissipation.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [choke-coil, capacitor, cost-efficiency]
- **Source:** choke-coil.md

**Front:** Why is a choke coil preferred over a capacitor for AC current control in practice?
**Hint:** Consider manufacturing and economic factors.
**Solution:**
**Answer:** The cost of a capacitor capable of providing the same reactance as an inductor is much higher than the cost of a choke coil.

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [phasor-addition, voltage-drop, common-mistake]
- **Source:** choke-coil.md

**Front:** Why is the algebraic sum of potential differences across a series resistor and choke coil greater than the total applied AC voltage?
**Hint:** Think about phase differences between $V_R$ and $V_L$.
**Solution:**
**Answer:** 
1. Voltages in a series $L\text{-}R$ circuit are $90^\circ$ out of phase.
2. They add vectorially: $V = \sqrt{V_R^2 + V_L^2}$, not algebraically $V_R + V_L$.
3. Thus, $V_R + V_L$ can exceed $V$.

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [eddy-currents, laminated-core, hysteresis]
- **Source:** choke-coil.md

**Front:** What would happen if a solid iron core were used in a choke coil instead of a laminated soft iron core?
**Hint:** Think about circulating currents induced by changing magnetic flux.
**Solution:**
**Answer:** Large eddy currents would circulate in the solid iron core, causing excessive thermal energy loss and overheating the choke coil.

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [laminated-core, eddy-currents, construction]
- **Source:** choke-coil.md
- **Asset:** assets/laminated-core-eddy-currents.webp

**Front:** Explain how laminating the iron core of a choke coil reduces energy loss.
**Hint:** Insulating coatings restrict the area of current loops.
**Solution:**
**Answer:** Thin insulated laminations restrict eddy currents to narrow individual loops, significantly increasing electrical resistance against eddy currents and reducing heat dissipation.

## Card 15
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [problem-solving, phasor-voltage, l-r-circuit]
- **Source:** choke-coil.md

**Front:** A choke coil and resistor in series receive $130\text{ V}$ AC. If the resistor voltage is $50\text{ V}$, calculate the choke coil voltage.
**Hint:** Use $V_L = \sqrt{V^2 - V_R^2}$.
**Solution:**
**Answer:** 
1. $V_L = \sqrt{130^2 - 50^2}$
2. $V_L = \sqrt{16900 - 2500} = \sqrt{14400}$
3. $V_L = 120\text{ V}$.

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [design-problem, inductance, lamp-circuit]
- **Source:** choke-coil.md

**Front:** An electric lamp rated $80\text{ V}$, $10\text{ A}$ runs on a $100\text{ V}$, $50\text{ Hz}$ AC source using a choke coil. Find the required inductance $L$.
**Hint:** Find lamp resistance $R$, total impedance $Z$, then use $Z^2 = R^2 + (\omega L)^2$.
**Solution:**
**Answer:** 
1. $R = \frac{80}{10} = 8\ \Omega$; $Z = \frac{100}{10} = 10\ \Omega$.
2. $\omega L = \sqrt{10^2 - 8^2} = 6\ \Omega$.
3. $L = \frac{6}{2\pi \times 50} \approx 0.02\text{ H}$.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [design-problem, series-resistor, lamp-circuit]
- **Source:** choke-coil.md

**Front:** A lamp rated $(60\text{ V}, 10\text{ W})$ is operated from a $100\text{ V}$, $50\text{ Hz}$ AC source. Find the series resistance $R$ needed if a resistor is used instead of a choke.
**Hint:** With a pure resistor, voltages add algebraically.
**Solution:**
**Answer:** 
1. Rated current $I = \frac{10}{60} = \frac{1}{6}\text{ A}$.
2. Voltage across resistor $V_R = 100 - 60 = 40\text{ V}$.
3. $R = \frac{V_R}{I} = \frac{40}{1/6} = 240\ \Omega$.

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [design-problem, inductance, lamp-circuit]
- **Source:** choke-coil.md

**Front:** For the same $(60\text{ V}, 10\text{ W})$ lamp operated on a $100\text{ V}$, $50\text{ Hz}$ AC source, calculate the required inductance $L$ of a choke coil.
**Hint:** Use $V_{\text{lamp}}^2 + V_L^2 = V^2$ to find $V_L$, then find $X_L$ and $L$.
**Solution:**
**Answer:** 
1. $V_L = \sqrt{100^2 - 60^2} = 80\text{ V}$.
2. Current $I = \frac{1}{6}\text{ A} \implies X_L = \frac{80}{1/6} = 480\ \Omega$.
3. $L = \frac{480}{100\pi} \approx 1.5\text{ H}$.

## Card 19
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [power-factor, approximation, coil-parameters]
- **Source:** choke-coil.md

**Front:** Under what condition is the power factor $\cos\phi$ of a choke coil approximated as $\frac{r}{\omega L}$?
**Hint:** Compare internal resistance $r$ with inductive reactance $\omega L$.
**Solution:**
**Answer:** When the internal resistance $r$ is much smaller than the inductive reactance $\omega L$ ($r \ll \omega L$).

## Card 20
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [impedance, angular-frequency, rl-circuit]
- **Source:** choke-coil.md

**Front:** What does the term $\omega L$ represent in the impedance formula of a choke coil circuit?
**Hint:** It is also known as inductive reactance.
**Solution:**
**Answer:** Inductive reactance ($X_L = \omega L = 2\pi f L$), representing the opposition offered by the inductance to alternating current.
