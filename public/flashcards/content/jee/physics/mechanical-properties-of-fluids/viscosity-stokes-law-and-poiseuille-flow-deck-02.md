---
deckId: "jee-physics-mechanical-properties-of-fluids-viscosity-stokes-law-and-poiseuille-flow-deck-02"
lessonId: "jee-physics-mechanical-properties-of-fluids-viscosity-stokes-law-and-poiseuille-flow"
title: "Viscosity Stokes Law and Poiseuille Flow Deck 2"
subject: "Physics"
chapter: "Mechanical Properties of Fluids"
description: "Covers Stokes' law, terminal velocity derivation, velocity-time evolution, Reynolds number, flow regimes, Poiseuille's formula, and liquid resistance."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** stokes-law, viscous-drag, spherical-body
- **Source:** stokes-law-and-terminal-velocity

**Front:** State Stokes' law formula for the viscous drag force acting on a sphere of radius $r$ moving at velocity $V$ in a fluid of viscosity $\eta$.

**Hint:** The formula includes $6\pi$, radius, viscosity, and velocity.

**Solution:**
**Answer:** Stokes' law states that the viscous drag force is $F_{\text{vis}} = 6\pi \eta r V$ (acting in the direction opposite to velocity).

---

## Card 2
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** terminal-velocity, stokes-law, buoyant-force
- **Source:** derivation-of-terminal-velocity-vt

**Front:** Derive the terminal velocity $V_T$ of a solid sphere of density $\rho_b$ and radius $r$ falling through a fluid of density $\rho_f$ and viscosity $\eta$.

**Hint:** Equate downward gravitational force to the sum of upward buoyant force and Stokes' viscous drag at zero net acceleration.

**Solution:**
**Answer:**
1. Net force at terminal velocity: $mg - F_b - 6\pi \eta r V_T = 0$.
2. Substitute volume $V = \frac{4}{3}\pi r^3$: $(\rho_b - \rho_f)\frac{4}{3}\pi r^3 g = 6\pi \eta r V_T$.
3. Solve for $V_T$: $V_T = \frac{2(\rho_b - \rho_f)r^2 g}{9\eta}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** terminal-velocity, special-cases, air-bubble
- **Source:** special-cases-of-terminal-velocity

**Front:** How does the terminal velocity formula simplify for a solid object falling in air where $\rho_b \gg \rho_{\text{air}}$?

**Hint:** Neglect the density of air ($\rho_f \approx 0$).

**Solution:**
**Answer:** When fluid density is negligible compared to the object density, $V_T \approx \frac{2\rho_b r^2 g}{9\eta}$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** air-bubble, rising-bubble, buoyancy
- **Source:** special-cases-of-terminal-velocity

**Front:** Why does an air bubble rising in water have a negative terminal velocity sign in standard derivations, and what does it signify?

**Hint:** The density of air is much less than the density of water ($\rho_{\text{air}} \ll \rho_w$).

**Solution:**
**Answer:**
1. For an air bubble, $\rho_b \ll \rho_f$, making $(\rho_b - \rho_f)$ negative.
2. The negative sign signifies that terminal velocity is directed upward (opposite to gravity) because buoyancy exceeds weight.

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** velocity-time, differential-equation, terminal-velocity
- **Source:** velocity-as-a-function-of-time-vt

**Front:** Starting from Newton's second law for a sphere released from rest, outline the differential equation yielding velocity $v(t)$ as it approaches terminal velocity $V_T$.

**Hint:** Set up $\frac{dV}{dt} = \frac{mg - F_b}{m} - \frac{6\pi \eta r}{m}V$ and integrate.

**Solution:**
**Answer:**
1. Equation of motion: $\frac{dV}{dt} = K - CV$ where $K = \frac{mg - F_b}{m}$ and $C = \frac{6\pi \eta r}{m}$.
2. Integrating with $V(0) = 0$ gives $v(t) = \frac{K}{C}(1 - e^{-Ct}) = V_T(1 - e^{-Ct})$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** heat-dissipation, viscous-power, radius-dependence
- **Source:** example-5

**Front:** At terminal velocity, how does the rate of heat loss (dissipated viscous power) of a falling sphere depend on its radius $r$?

**Hint:** Rate of heat loss equals $F_{\text{vis}} \times V_T$, where $F_{\text{vis}} \propto r V_T$ and $V_T \propto r^2$.

**Solution:**
**Answer:**
1. Power dissipated: $P = F_{\text{vis}} V_T = (6\pi \eta r V_T) V_T = 6\pi \eta r V_T^2$.
2. Since $V_T \propto r^2$, substituting gives $P \propto r \cdot (r^2)^2 = r^5$.

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** reynolds-number, flow-regimes, dimensionless
- **Source:** reynolds-number-and-flow-regimes

**Front:** What dimensionless quantity determines whether a fluid flow regime is laminar, transitional, or turbulent?

**Hint:** Named after Osborne Reynolds, combining density, speed, characteristic length, and viscosity.

**Solution:**
**Answer:** The Reynolds number ($Re = \frac{\rho v d}{\eta}$) determines the flow regime.

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** reynolds-number, thresholds, laminar-turbulent
- **Source:** reynolds-number-and-flow-regimes

**Front:** What are the standard threshold values of the Reynolds number ($Re$) separating laminar flow from turbulent flow?

**Hint:** Laminar is below $1000$; turbulent is above $2000$.

**Solution:**
**Answer:**
1. $Re < 1000$: Laminar flow.
2. $1000 \le Re \le 2000$: Transitional (may be laminar or turbulent).
3. $Re > 2000$: Turbulent flow.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** poiseuille-formula, volume-flow-rate, capillary-tube
- **Source:** poiseuilles-formula-and-liquid-resistance

**Front:** State Poiseuille's formula for the volume flow rate $V$ of a liquid through a capillary tube of radius $r$, length $l$, viscosity $\eta$, under pressure difference $P$.

**Hint:** Flow rate is proportional to pressure difference and $r^4$, inversely proportional to viscosity and length.

**Solution:**
**Answer:** Poiseuille's formula is $V = \frac{\pi P r^4}{8\eta l}$.

---

## Card 10
- **Type:** definition
- **Difficulty:** medium
- **Tags:** liquid-resistance, ohm-law-analogy
- **Source:** liquid-resistance

**Front:** By analogy with Ohm's law ($I = \frac{\Delta V}{R}$), how is **liquid resistance** $R$ defined from Poiseuille's formula, and what is its mathematical expression?

**Hint:** Rewrite Poiseuille's equation in the form $V = \frac{P}{R}$.

**Solution:**
**Answer:**
1. Rewriting Poiseuille's formula as $V = \frac{P}{8\eta l / (\pi r^4)}$ gives $R = \frac{8\eta l}{\pi r^4}$.
2. Liquid resistance is $R = \frac{8\eta l}{\pi r^4}$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** series-combination, liquid-resistance, capillary-tubes
- **Source:** series-combination-of-tubes

**Front:** How do the effective liquid resistance $R_{\text{eff}}$, total pressure difference $P$, and flow rate $V$ combine when two capillary tubes are connected in **series**?

**Hint:** Analogue to electrical resistors in series.

**Solution:**
**Answer:**
1. Total pressure is sum of drops: $P = P_1 + P_2$.
2. Flow rate is identical: $V = V_1 = V_2$.
3. Effective resistance: $R_{\text{eff}} = R_1 + R_2$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** parallel-combination, liquid-resistance, capillary-tubes
- **Source:** parallel-combination-of-tubes

**Front:** How do effective liquid resistance $R_{\text{eff}}$, total pressure difference $P$, and flow rate $V$ combine when two capillary tubes are connected in **parallel**?

**Hint:** Analogue to electrical resistors in parallel.

**Solution:**
**Answer:**
1. Pressure difference across each tube is equal: $P = P_1 = P_2$.
2. Total flow rate is sum of flows: $V = V_1 + V_2$.
3. Effective resistance: $\frac{1}{R_{\text{eff}}} = \frac{1}{R_1} + \frac{1}{R_2}$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** poiseuille-trap, radius-dependence, common-mistakes
- **Source:** common-mistakes

**Front:** Why is assuming that doubling a pipe's radius doubles the volume flow rate a severe trap in fluid dynamics questions?

**Hint:** Check the power of $r$ in Poiseuille's formula $V = \frac{\pi P r^4}{8\eta l}$.

**Solution:**
**Answer:**
1. Volume flow rate depends on the **fourth power** of radius ($r^4$).
2. Doubling the radius increases flow rate by $2^4 = 16$ times, not $2$ times.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** buoyant-force, terminal-velocity, common-mistakes
- **Source:** common-mistakes

**Front:** What is the error in omitting the fluid density term $\rho_f$ when calculating terminal velocity for a heavy metal ball falling in water?

**Hint:** Water has significant density compared to air.

**Solution:**
**Answer:**
1. In water, buoyant force is non-negligible.
2. Omitting $\rho_f$ uses $\rho_b$ instead of $(\rho_b - \rho_f)$, leading to an overestimation of the terminal velocity.

---

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** velocity-distribution, pipe-flow, laminar-turbulent
- **Source:** reynolds-number-and-flow-regimes

**Front:** What is the characteristic shape of the velocity distribution profile across a circular pipe for steady laminar flow versus turbulent flow?

**Hint:** Laminar is parabolic; turbulent is much flatter across the center.

**Solution:**
**Answer:**
1. Laminar flow exhibits a parabolic velocity profile (maximum velocity at the center, zero at walls).
2. Turbulent flow exhibits a much blunter (flattened) velocity profile due to rapid fluid mixing.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** millikan-oil-drop, stokes-law, electronics
- **Source:** applications-of-stokes-law

**Front:** How is Stokes' law utilized experimentally in Millikan's oil-drop experiment to determine the radius of tiny falling oil droplets?

**Hint:** By measuring terminal velocity $V_T$ under gravity.

**Solution:**
**Answer:** By measuring the terminal fall velocity $V_T$ of microscopic oil droplets in air and applying Stokes' law, the droplet radius $r$ is accurately computed as $r = \sqrt{\frac{9\eta V_T}{2\rho_b g}}$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** series-parallel, liquid-resistance, flow-rate-ratio
- **Source:** series-combination-of-tubes

**Front:** Two identical capillary tubes of resistance $R$ are connected first in series, then in parallel across the same pressure difference $P$. What is the ratio of flow rates $V_{\text{parallel}} / V_{\text{series}}$?

**Hint:** $R_{\text{series}} = 2R$ and $R_{\text{parallel}} = R/2$.

**Solution:**
**Answer:**
1. $V_{\text{series}} = \frac{P}{2R}$ and $V_{\text{parallel}} = \frac{P}{R/2} = \frac{2P}{R}$.
2. Ratio $\frac{V_{\text{parallel}}}{V_{\text{series}}} = \frac{2P/R}{P/(2R)} = 4$.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** terminal-velocity, radius-squared, proportionality
- **Source:** stokes-law-and-terminal-velocity

**Front:** If the radius of a falling spherical raindrop is doubled, by what factor does its terminal velocity increase?

**Hint:** $V_T \propto r^2$.

**Solution:**
**Answer:**
1. Since $V_T = \frac{2(\rho_b - \rho_f)r^2 g}{9\eta}$, terminal velocity is proportional to $r^2$.
2. Doubling the radius increases $V_T$ by a factor of $2^2 = 4$.

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** critical-speed, laminar-to-turbulent, flow-transition
- **Source:** reynolds-number-and-flow-regimes

**Front:** What term describes the threshold flow speed above which laminar flow transitions into turbulent flow in a pipe?

**Hint:** It is called the critical...

**Solution:**
**Answer:** The threshold speed is called the **critical speed** (or critical velocity).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** mcq-practice, poiseuille-series, volume-flow-rate
- **Source:** poiseuilles-formula-and-liquid-resistance

**Front:** [Quiz Question Anchor] Two capillary tubes of equal length $l$ and radii $r$ and $2r$ are connected in series across pressure difference $P$. What fraction of $\frac{\pi P r^4}{8\eta l}$ is the resulting flow rate $V$?

**Hint:** Compute equivalent series resistance using $R_2 = R_1 / 16$.

**Solution:**
**Answer:**
1. $R_1 = \frac{8\eta l}{\pi r^4}$ and $R_2 = \frac{R_1}{16}$.
2. $R_{\text{eff}} = R_1 + \frac{R_1}{16} = \frac{17}{16} R_1$.
3. $V = \frac{P}{R_{\text{eff}}} = \frac{16}{17} \frac{\pi P r^4}{8\eta l}$.

---
