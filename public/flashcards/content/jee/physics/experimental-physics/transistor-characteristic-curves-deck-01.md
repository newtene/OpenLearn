---
deckId: "jee-physics-experimental-physics-transistor-characteristic-curves-deck-01"
lessonId: "jee-physics-experimental-physics-transistor-characteristic-curves"
title: "Transistor Characteristic Curves - Fundamentals & Input Characteristics"
subject: "Physics"
chapter: "Experimental Physics"
description: "Covers common-emitter transistor configuration, biasing conditions, input characteristics, input resistance, and experimental setup."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transistor, common-emitter, definition]
- **Source:** lesson-intro

**Front:** What is the primary function of a bipolar junction transistor (BJT) in electronic circuits such as amplifiers?
**Hint:** Think about how a transistor controls currents and handles weak input signals.
**Solution:**
**Answer:**
1. A BJT amplifies weak electrical signals and acts as a current-controlled switch or control valve.
2. It uses a small control current at the input terminal to regulate a much larger current flowing through the output terminal.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transistor, biasing, junctions]
- **Source:** lesson-theory

**Front:** How are the emitter-base (EB) and collector-base (CB) junctions biased in a transistor operating in the active region (such as common-emitter amplifier mode)?
**Hint:** One junction is forward-biased to inject charge carriers, while the other is reverse-biased to collect them.
**Solution:**
**Answer:**
1. The emitter-base (EB) junction is forward-biased to allow easy flow of charge carriers into the base region.
2. The collector-base (CB) junction is reverse-biased to sweep across and collect those carriers effectively at the output.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transistor, currents, relation]
- **Source:** lesson-theory

**Front:** What is the fundamental relationship between emitter current ($I_e$), base current ($I_b$), and collector current ($I_c$) in any transistor configuration?
**Hint:** Conservation of charge dictates that the total current entering the transistor must equal the total current leaving.
**Solution:**
**Answer:**
1. By Kirchhoff's current law applied to the transistor terminals, all incoming current equals outgoing current.
2. The relation is given by $I_e = I_b + I_c$, where $I_e$ is the emitter current, $I_b$ is the base current, and $I_c$ is the collector current.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [transistor, input-resistance, definition]
- **Source:** lesson-theory

**Front:** Write the formula and define the terms for the static input resistance ($R_i$) in a common-emitter transistor configuration.
**Hint:** Input resistance is the ratio of a small change in input voltage to the resulting change in input current at a constant output voltage.
**Solution:**
**Answer:**
1. Static input resistance is defined as $R_i = \left(\frac{\Delta V_{be}}{\Delta I_b}\right)_{V_{ce}=\text{const}}$.
2. Here, $\Delta V_{be}$ is the small change in base-emitter voltage, $\Delta I_b$ is the corresponding change in base current, and $V_{ce}$ is kept constant.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [transistor, current-gain, beta]
- **Source:** lesson-theory

**Front:** What is the direct-current (DC) forward current transfer ratio $\beta_{dc}$ (or static current gain) in a common-emitter transistor, and how is it expressed in terms of currents?
**Hint:** It represents the ratio of output collector current to input base current.
**Solution:**
**Answer:**
1. The static current gain is defined as the ratio of collector current to base current at a fixed collector-emitter voltage.
2. The formula is $\beta_{dc} = \frac{I_c}{I_b}$, while the dynamic (AC) current gain is $\beta_{ac} = \left(\frac{\Delta I_c}{\Delta I_b}\right)_{V_{ce}=\text{const}}$.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [transistor, alpha, beta, relation]
- **Source:** lesson-theory

**Front:** Derive the mathematical relationship between the common-base current gain $\alpha$ and the common-emitter current gain $\beta$.
**Hint:** Start with $I_e = I_b + I_c$, substitute $\alpha = I_c/I_e$ and $\beta = I_c/I_b$, and eliminate $I_e$.
**Solution:**
**Answer:**
1. We know $I_e = I_b + I_c$, $\alpha = I_c/I_e$, and $\beta = I_c/I_b$. Thus $I_e = I_c/\alpha$ and $I_b = I_c/\beta$.
2. Substituting these into the current balance equation gives $\frac{I_c}{\alpha} = \frac{I_c}{\beta} + I_c$.
3. Dividing both sides by $I_c$ yields $\frac{1}{\alpha} = \frac{1}{\beta} + 1$, which rearranges to $\beta = \frac{\alpha}{1-\alpha}$ or $\alpha = \frac{\beta}{1+\beta}$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [transistor, voltage-gain, derivation]
- **Source:** lesson-theory

**Front:** Express the common-emitter voltage gain $A_v$ in terms of current gain $\beta$, input resistance $R_i$, and output load resistance $R_L$.
**Hint:** Voltage gain is output voltage divided by input voltage ($v_{out}/v_{in} = i_c R_L / i_b R_i$).
**Solution:**
**Answer:**
1. The voltage gain $A_v$ is defined as the magnitude of output voltage divided by input voltage: $A_v = \frac{V_{out}}{V_{in}} = \frac{\Delta I_c \cdot R_L}{\Delta I_b \cdot R_i}$.
2. Since the dynamic current gain is $\beta = \frac{\Delta I_c}{\Delta I_b}$, we substitute it into the expression.
3. Therefore, $A_v = \beta \cdot \frac{R_L}{R_i}$, showing that voltage gain depends directly on current gain and load-to-input resistance ratio.

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [transistor, experiment, apparatus]
- **Source:** lesson-apparatus

**Front:** Why are microammeters used in the base circuit of a common-emitter transistor experiment, while milliammeters are used in the collector circuit?
**Hint:** Consider the relative magnitudes of base current ($I_b$) and collector current ($I_c$).
**Solution:**
**Answer:**
1. In a transistor, base current $I_b$ is extremely small (typically microamperes, $0\text{--}500\ \mu\text{A}$), requiring a sensitive microammeter.
2. Conversely, collector current $I_c$ is much larger (typically milliamperes, $0\text{--}50\text{ mA}$), requiring a milliammeter to prevent overloading.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [transistor, biasing, potentiometers]
- **Source:** lesson-procedure

**Front:** In the experimental setup for common-emitter characteristics, why are separate variable DC power supplies or potential dividers used for the base-emitter and collector-emitter circuits?
**Hint:** Independent control of $V_{be}$ and $V_{ce}$ is required to take readings at constant collector voltage.
**Solution:**
**Answer:**
1. To plot input characteristics, we must vary $V_{be}$ while keeping $V_{ce}$ strictly constant.
2. Separate potential dividers allow independent tuning of base voltage and collector voltage without unwanted cross-coupling.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [transistor, input-curve, shape]
- **Source:** lesson-plotting

**Front:** What is the general shape of the input characteristic curve ($I_b$ versus $V_{be}$) for a common-emitter transistor, and what diode does it resemble?
**Hint:** The input junction is a forward-biased p-n junction diode.
**Solution:**
**Answer:**
1. The input characteristic curve resembles the forward-biased characteristic curve of a p-n junction diode.
2. It shows a very small base current initially until the knee voltage is reached (approx. $0.6\text{ V}$ for silicon), after which $I_b$ rises rapidly with small increases in $V_{be}$.

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [transistor, effect-of-vce, early-effect]
- **Source:** lesson-plotting

**Front:** How does increasing the constant collector-emitter voltage ($V_{ce}$) affect the input characteristic curve ($I_b$ vs $V_{be}$), and why?
**Hint:** Higher $V_{ce}$ widens the collector depletion region, slightly narrowing the effective base width (Early effect).
**Solution:**
**Answer:**
1. Increasing $V_{ce}$ shifts the input characteristic curve slightly to the right (higher $V_{be}$ required for the same $I_b$).
2. This occurs due to base-width modulation (Early effect): higher reverse bias at the collector-base junction expands its depletion layer, reducing the effective base width and recombining fewer injected electrons, requiring slightly higher $V_{be}$ to maintain the same base current.

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [transistor, input-resistance, comparison]
- **Source:** lesson-theory

**Front:** Compare the input resistance $R_i$ of a common-emitter transistor configuration with that of a common-base configuration.
**Hint:** One has forward-biased emitter-base junction with base input, the other with emitter input.
**Solution:**
**Answer:**
1. The common-emitter configuration has a moderate input resistance (typically a few hundred ohms to $1\text{ k}\Omega$).
2. The common-base configuration has a very low input resistance (tens of ohms) because the input current is the emitter current which flows into a heavily forward-biased emitter diode.

## Card 13
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [transistor, silicon, germanium, knee-voltage]
- **Source:** lesson-theory

**Front:** Compare the knee voltages for silicon and germanium transistors on their input characteristic curves, and explain the physical reason for the difference.
**Hint:** Band gap energy differences dictate the barrier potential that must be overcome.
**Solution:**
**Answer:**
1. The knee voltage for a silicon transistor is approximately $0.6\text{--}0.7\text{ V}$, whereas for a germanium transistor it is approximately $0.2\text{--}0.3\text{ V}$.
2. This difference arises because silicon has a wider forbidden energy band gap ($1.1\text{ eV}$) than germanium ($0.7\text{ eV}$), requiring a larger potential barrier to be overcome for forward conduction.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [transistor, common-mistakes, voltage-units]
- **Source:** lesson-traps

**Front:** What common unit conversion mistake do students make when calculating input resistance $R_i = \Delta V_{be} / \Delta I_b$ from experimental graph data?
**Hint:** Base current is usually recorded in microamperes ($\mu\text{A}$), not amperes.
**Solution:**
**Answer:**
1. Students often divide $\Delta V_{be}$ directly by $\Delta I_b$ read in $\mu\text{A}$ without converting $\mu\text{A}$ to amperes.
2. This results in an input resistance calculated in mega-ohms instead of ohms or kilo-ohms. Always convert $\Delta I_b$ by multiplying by $10^{-6}\text{ A}$.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [transistor, calibration, zero-error]
- **Source:** lesson-precautions

**Front:** Why must zero errors in voltmeters and microammeters be checked and corrected before taking data points for transistor input characteristics?
**Hint:** Near the origin ($0\text{ to }0.5\text{ V}$), readings are exceptionally small and sensitive.
**Solution:**
**Answer:**
1. Near the origin, the base current is near zero and rises very steeply past the knee voltage.
2. A small pointer zero-offset creates massive percentage errors in calculating $\Delta I_b$ and $R_i$, invalidating the experimental curve near the cutoff region.

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [transistor, circuit-diagram, asset]
- **Source:** lesson-diagrams
- **Asset:** assets/npn-common-emitter-config.webp

**Front:** In the common-emitter transistor circuit diagram (`assets/npn-common-emitter-config.webp`), which terminal is connected as common to both the input and output loops?
**Hint:** The name of the configuration itself reveals the common terminal.
**Solution:**
**Answer:**
1. The emitter terminal is connected as common to both the input (base-emitter) and output (collector-emitter) circuits.
2. Both input and output return loops share this common emitter reference node.

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [transistor, quiz, input-resistance-calc]
- **Source:** lesson-quiz

**Front:** In an input characteristic measurement, when $V_{ce}$ is held constant at $5\text{ V}$, the base current $I_b$ increases by $150\ \mu\text{A}$ when the base-emitter voltage $V_{be}$ changes by $0.15\text{ V}$. Calculate the input resistance $R_i$.
**Hint:** Use $R_i = \Delta V_{be} / \Delta I_b$ with proper unit conversion for $\Delta I_b$.
**Solution:**
**Answer:**
1. Identify given values: $\Delta V_{be} = 0.15\text{ V}$, $\Delta I_b = 150\ \mu\text{A} = 150 \times 10^{-6}\text{ A}$.
2. Apply formula: $R_i = \frac{0.15}{150 \times 10^{-6}} = \frac{0.15}{1.5 \times 10^{-4}} = 1000\Omega = 1\text{ k}\Omega$.
3. The input resistance is $1000\ \Omega$.

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transistor, cut-off-region, definition]
- **Source:** lesson-theory

**Front:** Define the cut-off region of a transistor in terms of its junction biasing and terminal currents.
**Hint:** In this region, neither junction is forward biased properly to conduct significant current.
**Solution:**
**Answer:**
1. The cut-off region is the operating state where both the emitter-base and collector-base junctions are reverse-biased (or emitter-base is not forward-biased above the knee).
2. Consequently, both base current $I_b$ and collector current $I_c$ are essentially zero (only minuscule leakage current flows).

## Card 19
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transistor, base-emitter-voltage, symbol]
- **Source:** lesson-theory

**Front:** What does the symbol $V_{be}$ represent in transistor characteristics, and between which two terminals is it measured?
**Hint:** It represents the potential drop across the input control terminals.
**Solution:**
**Answer:**
1. $V_{be}$ represents the base-emitter voltage.
2. It is measured between the base terminal and the emitter terminal of the transistor.

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [transistor, experimental-precautions, rheostat]
- **Source:** lesson-precautions

**Front:** Why is it crucial to ensure that potentiometers and rheostats are adjusted smoothly without jerky movements during the transistor input characteristic experiment?
**Hint:** Sudden voltage spikes can damage sensitive microammeters or junctions.
**Solution:**
**Answer:**
1. Transistor junctions and microammeters are extremely sensitive to sudden voltage surges or overcurrents.
2. Jerky movements can cause voltage to jump past safe limits, burning out the delicate base-emitter junction or bending the microammeter needle.
