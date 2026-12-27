---
deckId: "jee-physics-electromagnetic-induction-rl-dc-circuits-growth-and-decay-deck-01"
lessonId: "jee-physics-electromagnetic-induction-rl-dc-circuits-growth-and-decay"
title: "RL DC Circuits Growth and Decay"
subject: "Physics"
chapter: "Electromagnetic Induction"
description: "Comprehensive flashcards covering growth and decay of current in RL DC circuits, time constants, circuit time extremes, and rate of change."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rl-circuits, self-inductance, basic-concepts]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** What physical phenomenon causes the current in an R-L DC circuit to rise gradually rather than instantaneously when a battery is switched on?

**Hint:** Think about what property a coil or inductor possesses that opposes any change in current.

**Solution:**
**Answer:** Self-inductance ($L$). When current changes, the inductor generates an induced back electromotive force (EMF) $\varepsilon = -L \frac{dI}{dt}$ that opposes the growth of current according to Lenz's law.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rl-circuits, growth-formula, current-time]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** What is the mathematical expression for the instantaneous current $I(t)$ during current growth in a series R-L DC circuit connected to a DC source of EMF $E$, resistance $R$, and inductance $L$?

**Hint:** Express it in terms of the peak current $I_0 = E/R$ and an exponential decay term involving time $t$.

**Solution:**
**Answer:** 
$$
I(t) = \frac{E}{R} \left(1 - e^{-Rt/L}\right) = I_0 \left(1 - e^{-t/\lambda}\right)
$$
where $\lambda = \frac{L}{R}$ is the circuit time constant.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rl-circuits, peak-current, steady-state]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** In a series R-L DC circuit with battery EMF $E$ and resistance $R$, what is the peak or steady-state current $I_0$ as $t \to \infty$, and does it depend on the self-inductance $L$?

**Hint:** Consider what happens to the inductor term $L \frac{dI}{dt}$ when the current becomes constant.

**Solution:**
**Answer:** 
$$
I_0 = \frac{E}{R}
$$
It **does not depend** on the self-inductance $L$; inductance only controls how fast the current approaches this steady value.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rl-circuits, time-constant, physical-significance]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** What is the definition and physical significance of the time constant $\lambda$ in an R-L circuit with inductance $L$ and resistance $R$?

**Hint:** Look at the ratio $\frac{L}{R}$ and evaluate the growth equation when $t = \lambda$.

**Solution:**
**Answer:** The time constant is $\lambda = \frac{L}{R}$ (in seconds). Physically, it is the time required for the current during growth to reach $63\%$ ($0.63 I_0$) of its final steady-state value, or the time to drop to $37\%$ ($0.37 I_0$) during decay.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rl-circuits, time-extremes, open-circuit]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** How does an ideal inductor behave electrically at the instant a switch is closed ($t = 0$) in a DC circuit, and why?

**Hint:** Think about the opposition to a sudden change in current when $I = 0$ and $\frac{dI}{dt}$ is large.

**Solution:**
**Answer:** The inductor behaves like an **open circuit** (infinite resistance). Because current through an inductor cannot change instantaneously, the initial current at $t = 0$ is zero.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rl-circuits, time-extremes, short-circuit]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** How does an ideal inductor behave electrically long after a switch has been closed ($t \to \infty$) in a steady DC circuit, and why?

**Hint:** Examine the potential drop $L \frac{dI}{dt}$ when the current reaches its steady maximum.

**Solution:**
**Answer:** The inductor behaves like a **simple connecting wire (short circuit)** with zero potential drop. In steady state, current is constant ($\frac{dI}{dt} = 0$), so the induced back EMF vanishes.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rl-circuits, rate-of-growth, initial-slope]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** What is the formula for the rate of growth of current $\frac{dI}{dt}$ at any time $t$ in a series R-L circuit, and what is its maximum value at $t = 0$?

**Hint:** Differentiate the current growth equation with respect to time and evaluate at $t = 0$.

**Solution:**
**Answer:** 
$$
\frac{dI}{dt} = \frac{E}{L} e^{-t/\lambda}
$$
At $t = 0$, the initial maximum rate of growth is:
$$
\left(\frac{dI}{dt}\right)_{\max} = \frac{E}{L}
$$

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rl-circuits, growth-vs-decay, rate-dependence]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** Does the maximum initial rate of growth $\left(\frac{dI}{dt}\right)_{\max} = \frac{E}{L}$ depend on the circuit resistance $R$? Explain briefly.

**Hint:** Consider the voltage drop across the resistor $IR$ at $t = 0$ when current is zero.

**Solution:**
**Answer:** **No**, it is independent of $R$. At $t = 0$, current $I = 0$, so the potential drop across the resistor $IR = 0$. The entire battery EMF $E$ appears across the inductor.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rl-circuits, decay-formula, closed-loop]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** What is the mathematical formula for current decay in an R-L circuit when the DC source is removed and a closed loop of resistance $R$ and inductance $L$ is formed at $t = 0$ with initial current $I_0$?

**Hint:** Apply Kirchhoff's Voltage Law to the source-free loop $IR + L \frac{dI}{dt} = 0$.

**Solution:**
**Answer:** 
$$
I(t) = I_0 e^{-Rt/L} = I_0 e^{-t/\lambda}
$$
where $I_0 = \frac{E}{R}$ is the steady current just before the battery was disconnected.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [rl-circuits, charge-flown, integral-calculus]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** Derive the formula for the total charge $Q$ that has flown through a series R-L circuit (with battery voltage $V$, resistance $R$, and inductance $L$) from $t = 0$ up to time $t$ when instantaneous current is $i$.

**Hint:** Write KVL $V - L \frac{di}{dt} - iR = 0$, multiply by $dt$, and integrate from $0$ to $t$.

**Solution:**
**Answer:** 
1. KVL: $V - L \frac{di}{dt} - iR = 0 \implies V\,dt - L\,di = iR\,dt$.
2. Integrating from $t=0$ ($i=0$) to $t$ ($i$): $\int_0^t V\,dt - \int_0^i L\,di = R \int_0^t i\,dt$.
3. Since $\int_0^t i\,dt = Q$, we get $Vt - Li = QR$, so:
$$
Q = \frac{Vt - Li}{R}
$$

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [rl-circuits, energy-dissipation, heat-integral]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** Prove that when an inductor carrying initial current $i_0$ discharges through a resistor $R$ in a closed loop, the total heat energy $H$ dissipated in the resistor is equal to $\frac{1}{2} L i_0^2$.

**Hint:** Integrate the instantaneous power loss $i^2 R$ with respect to time from $t = 0$ to $t = \infty$ using the decay current $i(t) = i_0 e^{-tR/L}$.

**Solution:**
**Answer:** 
1. Rate of heat loss: $dH = i^2 R\,dt = i_0^2 R e^{-2Rt/L}\,dt$.
2. Integrating from $0$ to $\infty$:
$$
H = \int_0^\infty i_0^2 R e^{-2Rt/L}\,dt = i_0^2 R \left[\frac{-L}{2R} e^{-2Rt/L}\right]_0^\infty = \frac{1}{2} L i_0^2
$$

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rl-circuits, multi-resistor, equivalent-resistance]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** How do you determine the time constant $\lambda$ of a complex multi-resistor R-L network containing a single inductor $L$?

**Hint:** Think about how to find the equivalent resistance connected across the inductor terminals.

**Solution:**
**Answer:** Short-circuit all ideal voltage sources in the network, find the equivalent resistance $R_{\text{eq}}$ looking into the terminals across the inductor $L$, and compute:
$$
\lambda = \frac{L}{R_{\text{eq}}}
$$

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rl-circuits, graphical-analysis, slope-time-constant]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** Two R-L circuits produce current growth curves (Curve 1 and Curve 2) approaching the same steady current $I_0$. Curve 1 has a steeper initial slope at $t = 0$ than Curve 2. Which circuit has the smaller time constant?

**Hint:** Evaluate the initial slope $\left.\frac{di}{dt}\right|_{t=0} = \frac{I_0}{\lambda}$ in terms of $\lambda$.

**Solution:**
**Answer:** **Curve 1 has the smaller time constant**. The initial slope of the growth curve is $\frac{I_0}{\lambda}$. Since both have the same $I_0$, a steeper initial slope requires a smaller denominator $\lambda$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [rl-circuits, common-mistakes, switching-continuity]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** A circuit has an inductor carrying a steady current of $2\text{ A}$. Suddenly, a switch is opened, disconnecting the battery and rerouting the current through a new resistor. What is the current through the inductor at the exact instant after switching ($t = 0^+$)?

**Hint:** Recall the fundamental continuity rule for current flowing through an inductance.

**Solution:**
**Answer:** **$2\text{ A}$**. Current through an inductor cannot change instantaneously because doing so would require an infinite induced EMF ($\varepsilon = -L \frac{dI}{dt}$). Therefore, $I(0^+) = I(0^-) = 2\text{ A}$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [rl-circuits, circuit-diagram, switch-positions]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md
- **Asset:** assets/rl-series-open-closed.webp

**Front:** In a series R-L circuit diagram containing a DC source, resistor, inductor, and a switch, what electrical role does the inductor play during the transient phase right after the switch is closed?

**Hint:** Look at the opposition to current build-up and the back EMF developed across the coil.

**Solution:**
**Answer:** The inductor acts as a dynamic choke that opposes the rapid growth of current, dropping voltage $L \frac{dI}{dt}$ so that current rises exponentially rather than instantly.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [rl-circuits, conceptual-trap, steady-state]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** A student claims that an inductor in a DC circuit consumes continuous power once steady state ($t \to \infty$) is reached. Is this correct? Explain.

**Hint:** Consider the voltage drop across an ideal inductor when current is constant ($\frac{dI}{dt} = 0$).

**Solution:**
**Answer:** **Incorrect**. In steady state, $\frac{dI}{dt} = 0$, so the potential drop across an ideal inductor is zero ($V = L \frac{dI}{dt} = 0$). Thus, it consumes zero power once steady state is attained.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rl-circuits, parallel-branches, decay-time-constant]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md
- **Asset:** assets/rl-decay-switch-circuit.webp

**Front:** In a circuit where resistor $R_1$ is in parallel with an $R_2$-$L$ branch across a battery $V_0$, how does opening the battery switch to form a closed decay loop of $R_1$, $R_2$, and $L$ affect the decay time constant compared to the growth time constant?

**Hint:** Compare the total resistance in the growth loop ($R_2$) with the total resistance in the decay loop ($R_1 + R_2$).

**Solution:**
**Answer:** The growth time constant is $\lambda_{\text{growth}} = \frac{L}{R_2}$, whereas the decay time constant is $\lambda_{\text{decay}} = \frac{L}{R_1 + R_2}$. Because the decay loop has larger total resistance ($R_1 + R_2$), **the decay time constant is smaller**, so the current decays faster than it grew.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [rl-circuits, graphs, exponential-decay]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md
- **Asset:** assets/exponential-decay-time-constant.webp

**Front:** In the exponential decay curve of current in an R-L circuit, what fraction of the initial peak current $I_0$ remains after a time equal to one time constant ($t = \lambda$)?

**Hint:** Substitute $t = \lambda$ into $I = I_0 e^{-t/\lambda}$.

**Solution:**
**Answer:** Exactly $e^{-1} \approx 0.37$ (or $37\%$) of the initial peak current $I_0$.

---

## Card 19
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [rl-circuits, growth-vs-decay, rate-symmetry]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** How do the initial magnitudes of the rate of growth $\left|\frac{dI}{dt}\right|$ at $t = 0$ during current build-up and the rate of decay $\left|-\frac{dI}{dt}\right|$ at $t = 0$ during discharge compare, given the same peak current $I_0 = E/R$ and time constant $\lambda = L/R$?

**Hint:** Evaluate $\frac{E}{L}$ for both cases.

**Solution:**
**Answer:** They are **identical in magnitude**: $\left|\frac{dI}{dt}\right|_{t=0} = \frac{E}{L}$ for both growth and decay (assuming the same EMF $E$ and inductance $L$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [rl-circuits, practice-mcq, jee-standard]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/rl-dc-circuits-growth-and-decay.md

**Front:** A series R-L circuit has $E = 12\text{ V}$, $R = 4\ \Omega$, and $L = 8\text{ H}$. What is the time constant of the circuit and the steady-state current as $t \to \infty$?

**Hint:** Compute $\lambda = \frac{L}{R}$ and $I_0 = \frac{E}{R}$.

**Solution:**
**Answer:** 
1. Time constant: $\lambda = \frac{8\text{ H}}{4\ \Omega} = 2\text{ s}$.
2. Steady-state current: $I_0 = \frac{12\text{ V}}{4\ \Omega} = 3\text{ A}$.

---
