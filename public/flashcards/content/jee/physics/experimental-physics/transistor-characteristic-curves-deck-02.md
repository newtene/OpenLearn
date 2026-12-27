---
deckId: "jee-physics-experimental-physics-transistor-characteristic-curves-deck-02"
lessonId: "jee-physics-experimental-physics-transistor-characteristic-curves"
title: "Transistor Characteristic Curves - Output Characteristics & Calculations"
subject: "Physics"
chapter: "Experimental Physics"
description: "Covers common-emitter output characteristics, active, saturation and cut-off regions, output resistance, and calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transistor, output-characteristics, definition]
- **Source:** lesson-theory

**Front:** What variables are plotted on the axes for the output characteristic curves of a common-emitter transistor, and what parameter is held constant for each individual curve?
**Hint:** Output voltage is on the horizontal axis and output current on the vertical axis, with input current parameterized.
**Solution:**
**Answer:**
1. The collector current $I_c$ is plotted on the vertical ($y$) axis against the collector-emitter voltage $V_{ce}$ on the horizontal ($x$) axis.
2. Each individual curve is plotted while keeping the base current $I_b$ strictly constant.

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [transistor, active-region, definition]
- **Source:** lesson-theory

**Front:** Define the active region of a transistor output characteristic curve and state its primary use in electronic circuits.
**Hint:** In this region, collector current is nearly independent of collector voltage and proportional to base current.
**Solution:**
**Answer:**
1. The active region is where the emitter-base junction is forward-biased and the collector-base junction is reverse-biased ($V_{ce} > \text{knee voltage}$).
2. In this region, collector current $I_c$ depends primarily on base current $I_b$ and is nearly constant with respect to $V_{ce}$, making it ideal for linear signal amplification.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [transistor, output-resistance, formula]
- **Source:** lesson-theory

**Front:** Write the formula and define the terms for the output resistance ($R_0$) in a common-emitter transistor configuration.
**Hint:** Output resistance is the ratio of a small change in collector-emitter voltage to the resulting change in collector current at constant base current.
**Solution:**
**Answer:**
1. Output resistance is defined as $R_0 = \left(\frac{\Delta V_{ce}}{\Delta I_c}\right)_{I_b=\text{const}}$.
2. Here, $\Delta V_{ce}$ is the small change in collector-emitter voltage, $\Delta I_c$ is the corresponding change in collector current, and base current $I_b$ is held constant.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [transistor, dynamic-current-gain, formula]
- **Source:** lesson-theory

**Front:** How is the dynamic (AC) current gain $\beta_{ac}$ determined from the output or transfer characteristic curves of a common-emitter transistor?
**Hint:** It is the ratio of change in collector current to change in base current at constant $V_{ce}$.
**Solution:**
**Answer:**
1. The dynamic current gain is given by the formula $\beta_{ac} = \left(\frac{\Delta I_c}{\Delta I_b}\right)_{V_{ce}=\text{const}}$.
2. It represents how much the output collector current changes for a given incremental change in input base current while maintaining output voltage constant.

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [transistor, voltage-gain, formula]
- **Source:** lesson-theory

**Front:** State the formula relating voltage gain ($A_v$) to current gain ($\beta$), output resistance ($R_0$), and input resistance ($R_i$).
**Hint:** $A_v = \beta \times (R_0 / R_i)$.
**Solution:**
**Answer:**
1. The voltage gain of a common-emitter amplifier is expressed as $A_v = \beta \cdot \frac{R_0}{R_i}$.
2. Here $\beta$ is the current gain, $R_0$ is the output resistance, and $R_i$ is the input resistance of the transistor.

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [transistor, output-conductance, derivation]
- **Source:** lesson-theory

**Front:** How is the output conductance ($g_{ce}$ or $h_{oe}$) related to the output resistance ($R_0$) of a transistor, and how is it obtained graphically from the output curves?
**Hint:** Conductance is the reciprocal of resistance, corresponding to the slope of the output curve in the active region.
**Solution:**
**Answer:**
1. Output conductance is defined as the reciprocal of output resistance: $g_{ce} = \frac{1}{R_0} = \left(\frac{\Delta I_c}{\Delta V_{ce}}\right)_{I_b=\text{const}}$.
2. Graphically, it is obtained by measuring the slope of the flat portion of the $I_c$ versus $V_{ce}$ curve in the active region.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [transistor, load-line, derivation]
- **Source:** lesson-theory

**Front:** In a common-emitter circuit with collector supply voltage $V_{cc}$ and load resistance $R_L$, what is the equation of the DC load line plotted on the output characteristics?
**Hint:** Apply Kirchhoff's voltage law around the output loop: $V_{cc} = V_{ce} + I_c R_L$.
**Solution:**
**Answer:**
1. Applying KVL to the output loop of a CE circuit: $V_{cc} = V_{ce} + I_c R_L$.
2. Rearranging gives the load line equation: $I_c = -\frac{1}{R_L} V_{ce} + \frac{V_{cc}}{R_L}$.
3. This is a straight line with $y$-intercept $\frac{V_{cc}}{R_L}$ and $x$-intercept $V_{cc}$.

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [transistor, saturation-region, application]
- **Source:** lesson-theory

**Front:** What characterizes the saturation region of a transistor output characteristic curve, and what is the approximate value of $V_{ce}$ in this region?
**Hint:** Both junctions are forward biased, and $V_{ce}$ drops below the knee voltage (typically $< 0.2\text{ V}$).
**Solution:**
**Answer:**
1. In the saturation region, both the emitter-base and collector-base junctions are forward-biased.
2. The collector-emitter voltage $V_{ce}$ is very low (typically less than $0.2\text{ V}$), and collector current $I_c$ drops sharply toward zero regardless of base current $I_b$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [transistor, measuring-output-characteristics, procedure]
- **Source:** lesson-procedure

**Front:** Describe the step-by-step procedure to record data for plotting one output characteristic curve ($I_c$ vs $V_{ce}$) at a fixed base current $I_b$.
**Hint:** Fix $I_b$, then step $V_{ce}$ in regular increments and note down corresponding $I_c$.
**Solution:**
**Answer:**
1. Adjust the base supply potentiometer until the microammeter reads the desired constant base current $I_b$ (e.g., $100\ \mu\text{A}$).
2. Set the collector-emitter voltage $V_{ce}$ to zero using the collector potential divider.
3. Increase $V_{ce}$ in small steps (e.g., $0.5\text{ V}$ or $1\text{ V}$ increments) and record the corresponding milliammeter readings for collector current $I_c$.

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [transistor, power-dissipation, limitation]
- **Source:** lesson-precautions

**Front:** Why must collectors be operated within maximum power dissipation limits ($P_{max} = V_{ce} \cdot I_c$) during output characteristic experiments?
**Hint:** Excessive power causes thermal runaway and permanent junction destruction.
**Solution:**
**Answer:**
1. If $V_{ce}$ and $I_c$ exceed the manufacturer's maximum power rating, internal thermal generation increases rapidly.
2. This leads to overheating, breakdown of crystal lattice structures, and permanent thermal destruction (burnout) of the transistor.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [transistor, output-resistance, comparison]
- **Source:** lesson-theory

**Front:** Compare the output resistance $R_0$ of a common-emitter transistor configuration with its input resistance $R_i$.
**Hint:** One junction is reverse-biased (output), the other is forward-biased (input).
**Solution:**
**Answer:**
1. The output resistance $R_0$ is very high (typically tens of kilo-ohms to $100\text{ k}\Omega$) because the collector-base junction is reverse-biased.
2. In contrast, the input resistance $R_i$ is relatively low (hundreds of ohms to $1\text{ k}\Omega$) because the emitter-base junction is forward-biased.

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [transistor, configurations, comparison]
- **Source:** lesson-theory

**Front:** Compare common-emitter (CE), common-base (CB), and common-collector (CC) configurations in terms of current gain and voltage gain characteristics.
**Hint:** CE has high gain for both current and voltage, CB has current gain $< 1$, CC has voltage gain $\approx 1$.
**Solution:**
**Answer:**
1. Common-emitter (CE): High current gain ($\beta$) and high voltage gain; most widely used for amplification.
2. Common-base (CB): Current gain $\alpha < 1$, high voltage gain, very low input resistance.
3. Common-collector (CC): High current gain, voltage gain approximately unity ($A_v \approx 1$), very high input resistance (used as a voltage buffer).

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [transistor, output-resistance-units, common-mistakes]
- **Source:** lesson-traps

**Front:** What mistake do students frequently make when calculating output resistance $R_0 = \Delta V_{ce} / \Delta I_c$ from collector current units?
**Hint:** Collector current is measured in milliamperes ($\text{mA}$), not amperes.
**Solution:**
**Answer:**
1. Students often divide $\Delta V_{ce}$ directly by $\Delta I_c$ read in milliamperes ($\text{mA}$) without converting to amperes ($\text{A}$).
2. This underestimates the output resistance by a factor of $1000$. Always convert $\Delta I_c$ to amperes by multiplying by $10^{-3}\text{ A}$.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [transistor, saturation-region-slope, trap]
- **Source:** lesson-traps

**Front:** Why is it incorrect to calculate output resistance $R_0$ from the steeply rising saturation region of the output characteristics rather than the flat active region?
**Hint:** In saturation, current changes violently with tiny voltage changes, giving falsely low resistance values.
**Solution:**
**Answer:**
1. In the saturation region ($V_{ce} < 0.2\text{ V}$), $I_c$ changes drastically for very small changes in $V_{ce}$, yielding an artificially low resistance value.
2. Output resistance $R_0$ represents the slope in the constant-current active region where the collector junction is properly reverse-biased.

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [transistor, output-curves-diagram, asset]
- **Source:** lesson-diagrams
- **Asset:** assets/ce-output-characteristics.webp

**Front:** In the common-emitter output characteristic curves (`assets/ce-output-characteristics.webp`), what region lies to the right of the knee voltage where curves are nearly horizontal?
**Hint:** This is the operating region used for linear signal amplification.
**Solution:**
**Answer:**
1. The region to the right of the knee voltage where curves are nearly horizontal is the active region.
2. In this region, collector current remains almost constant as $V_{ce}$ increases for a fixed base current.

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [transistor, quiz, current-gain-calc]
- **Source:** lesson-quiz

**Front:** In a common-emitter experiment, increasing the base current from $100\ \mu\text{A}$ to $300\ \mu\text{A}$ at constant $V_{ce}$ causes the collector current to increase from $5\text{ mA}$ to $15\text{ mA}$. Calculate the current gain $\beta$.
**Hint:** Use $\beta = \Delta I_c / \Delta I_b$ with correct current unit conversions.
**Solution:**
**Answer:**
1. Calculate changes: $\Delta I_c = 15\text{ mA} - 5\text{ mA} = 10\text{ mA} = 10 \times 10^{-3}\text{ A}$.
2. Calculate base current change: $\Delta I_b = 300\ \mu\text{A} - 100\ \mu\text{A} = 200\ \mu\text{A} = 200 \times 10^{-6}\text{ A}$.
3. Apply formula: $\beta = \frac{10 \times 10^{-3}}{200 \times 10^{-6}} = \frac{0.010}{0.000200} = 50$. The current gain is $50$.

## Card 17
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [transistor, quiz, voltage-gain-calc]
- **Source:** lesson-quiz

**Front:** From an output characteristic curve at $I_b = 200\ \mu\text{A}$, a change of $\Delta V_{ce} = 10\text{ V}$ produces $\Delta I_c = 0.25\text{ mA}$. If $R_i = 1\text{ k}\Omega$ and current gain $\beta = 60$, calculate the voltage gain $A_v$.
**Hint:** Find $R_0 = \Delta V_{ce} / \Delta I_c$ first, then use $A_v = \beta (R_0 / R_i)$.
**Solution:**
**Answer:**
1. Output resistance: $R_0 = \frac{10\text{ V}}{0.25 \times 10^{-3}\text{ A}} = 40,000\ \Omega = 40\text{ k}\Omega$.
2. Resistance ratio: $\frac{R_0}{R_i} = \frac{40,000}{1,000} = 40$.
3. Voltage gain: $A_v = \beta \cdot \frac{R_0}{R_i} = 60 \times 40 = 2400$.

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transistor, leakage-current, definition]
- **Source:** lesson-theory

**Front:** What is collector-emitter leakage current with open base ($I_{ceo}$), and how does it appear on the output characteristics?
**Hint:** It is the small residual current flowing when $I_b = 0$.
**Solution:**
**Answer:**
1. $I_{ceo}$ is the collector-emitter leakage current that flows when the base is open-circuited ($I_b = 0$).
2. On output characteristics, it corresponds to the lowest curve ($I_b = 0$), which does not touch zero but lies slightly above the axis due to minority carrier thermal generation.

## Card 19
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transistor, power-rating, formula]
- **Source:** lesson-theory

**Front:** Write the formula for maximum power dissipation $P_{max}$ in a transistor operating under DC conditions.
**Hint:** Power is the product of voltage and current across the output terminals.
**Solution:**
**Answer:**
1. The power dissipated across the collector-emitter junction is given by $P = V_{ce} \cdot I_c$.
2. The maximum safe operating limit is denoted as $P_{max} = (V_{ce})_{max} \cdot (I_c)_{max}$.

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [transistor, thermal-runaway, application]
- **Source:** lesson-precautions

**Front:** What physical phenomenon is known as "thermal runaway" in power transistors, and how can it be prevented during laboratory experiments?
**Hint:** Collector current increases with temperature, raising power dissipation which further increases temperature.
**Solution:**
**Answer:**
1. Thermal runaway occurs when an increase in temperature increases minority carrier leakage current, which increases collector current and power dissipation, further raising temperature until destruction occurs.
2. It is prevented by keeping operating points within safe limits, using heat sinks, and avoiding prolonged operation at high $V_{ce}$ and $I_c$.
