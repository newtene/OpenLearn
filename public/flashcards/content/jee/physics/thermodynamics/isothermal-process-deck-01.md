---
deckId: "jee-physics-thermodynamics-isothermal-process-deck-01"
lessonId: "jee-physics-thermodynamics-isothermal-process"
title: "Isothermal Process Fundamentals Work and Heat"
subject: "Physics"
chapter: "Thermodynamics"
description: "Core definitions, equation of state, isothermal work derivations, and heat-work equivalence for ideal gases."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isothermal-process, definition, thermodynamics]
- **Source:** lesson notes ("What Is an Isothermal Process?")

**Front:** What is defined as an isothermal process in thermodynamics?
**Hint:** Think about which state variable remains constant throughout the entire thermodynamic transformation.
**Solution:**
**Answer:** An isothermal process is a thermodynamic process in which the temperature $T$ of the gaseous system remains constant throughout the entire transformation ($\Delta T = 0$).

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [isothermal-process, equation-of-state, pv-constant]
- **Source:** lesson notes ("The Process Equation")

**Front:** What is the process equation for $n$ moles of an ideal gas undergoing an isothermal process?
**Hint:** Combine the ideal gas equation $PV = nRT$ with the condition that temperature is constant.
**Solution:**
**Answer:** The isothermal process equation is $PV = K$, where $K = nRT$ is a constant, or equivalently $P_i V_i = P_f V_f$.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [isothermal-process, work-done, integration]
- **Source:** lesson notes ("Step-by-Step Derivation")

**Front:** Derive the work done $W$ by an ideal gas during an isothermal expansion from initial volume $V_i$ to final volume $V_f$.
**Hint:** Evaluate the integral $W = \int_{V_i}^{V_f} P \, dV$ substituting $P = \frac{nRT}{V}$.
**Solution:**
**Answer:** 
1. Substitute $P = \frac{nRT}{V}$ into the integral: $W = \int_{V_i}^{V_f} \frac{nRT}{V} dV$.
2. Factor out constants: $W = nRT \int_{V_i}^{V_f} \frac{1}{V} dV$.
3. Evaluate the natural logarithm: $W = nRT \ln\left(\frac{V_f}{V_i}\right)$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [isothermal-process, work-done, pressure-ratio]
- **Source:** lesson notes ("Step-by-Step Derivation")

**Front:** Express the isothermal work done $W$ in terms of initial and final pressures $P_i$ and $P_f$.
**Hint:** Use Boyle's Law relation $\frac{V_f}{V_i} = \frac{P_i}{P_f}$ in the logarithmic volume work formula.
**Solution:**
**Answer:** The work done is given by $W = nRT \ln\left(\frac{P_i}{P_f}\right) = P_i V_i \ln\left(\frac{P_i}{P_f}\right)$.

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isothermal-process, internal-energy, ideal-gas]
- **Source:** lesson notes ("Internal Energy Change and Heat-Work Equality")

**Front:** What is the change in internal energy $\Delta U$ for an ideal gas undergoing an isothermal process?
**Hint:** Recall that internal energy for an ideal gas depends solely on temperature ($\Delta U = n C_V \Delta T$).
**Solution:**
**Answer:** $\Delta U = 0$ because temperature remains constant ($\Delta T = 0$) throughout an isothermal process.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [isothermal-process, first-law, heat-work]
- **Source:** lesson notes ("Internal Energy Change and Heat-Work Equality")

**Front:** According to the First Law of Thermodynamics, what is the exact relationship between heat supplied $\Delta Q$ and work done $W$ in an isothermal process?
**Hint:** Apply $\Delta Q = \Delta U + W$ with the condition that $\Delta U = 0$.
**Solution:**
**Answer:** $\Delta Q = W$. All heat supplied to the gas is converted completely into external work during expansion, and vice versa.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [isothermal-process, expansion, work-sign]
- **Source:** lesson notes ("Sign of Work Done")

**Front:** In an isothermal expansion where volume increases ($V_f > V_i$), what are the signs of work $W$ and heat $\Delta Q$?
**Hint:** Consider the sign of $\ln(V_f / V_i)$ when $V_f > V_i$.
**Solution:**
**Answer:** 
1. Since $V_f > V_i$, $\ln(V_f / V_i) > 0$, so work $W > 0$ (work done *by* the gas).
2. By $\Delta Q = W$, heat $\Delta Q > 0$ (heat absorbed by the gas).

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [isothermal-process, compression, work-sign]
- **Source:** lesson notes ("Sign of Work Done")

**Front:** In an isothermal compression where volume decreases ($V_f < V_i$), what are the signs of work $W$ and heat $\Delta Q$?
**Hint:** Consider the sign of $\ln(V_f / V_i)$ when $V_f < V_i$.
**Solution:**
**Answer:** 
1. Since $V_f < V_i$, $\ln(V_f / V_i) < 0$, so work $W < 0$ (work done *on* the gas).
2. By $\Delta Q = W$, heat $\Delta Q < 0$ (heat rejected to the surroundings).

## Card 9
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [isothermal-process, pv-diagram, hyperbola]
- **Source:** lesson notes ("The P-V Diagram (Rectangular Hyperbola)")

**Front:** What geometric curve does an isothermal process trace on a $P$-$V$ diagram, and what does the area under this curve represent?
**Hint:** Think about the equation $PV = K$.
**Solution:**
**Answer:** 
1. It traces a rectangular hyperbola asymptotic to both axes.
2. The area under the curve between $V_i$ and $V_f$ represents the work done $W$ by the gas.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [isothermal-process, pv-slope, differentiation]
- **Source:** lesson notes ("Slope and Concavity of the P-V Hyperbola")

**Front:** Derive the first derivative slope $\frac{dP}{dV}$ for an isothermal curve $PV = K$ on a $P$-$V$ diagram.
**Hint:** Express $P = K V^{-1}$ and differentiate with respect to $V$.
**Solution:**
**Answer:** 
1. Write pressure as a function of volume: $P = K V^{-1}$.
2. Differentiate with respect to $V$: $\frac{dP}{dV} = K(-1)V^{-2} = -\frac{K}{V^2}$.
3. Since $K > 0$ and $V^2 > 0$, the slope is always negative.

## Card 11
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [isothermal-process, concavity, second-derivative]
- **Source:** lesson notes ("Slope and Concavity of the P-V Hyperbola")

**Front:** What is the second derivative $\frac{d^2P}{dV^2}$ of an isotherm on a $P$-$V$ diagram, and what does its sign indicate about concavity?
**Hint:** Differentiate the slope $\frac{dP}{dV} = -K V^{-2}$ once more with respect to $V$.
**Solution:**
**Answer:** 
1. $\frac{d^2P}{dV^2} = \frac{d}{dV}\left(-K V^{-2}\right) = 2K V^{-3} = \frac{2K}{V^3}$.
2. Since $2K V^{-3} > 0$, the curve is always concave upward.

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [isothermal-process, pt-vt-plots, vertical-line]
- **Source:** lesson notes ("P-T and V-T Diagrams")

**Front:** How does an isothermal process appear on $P$-$T$ and $V$-$T$ thermodynamic coordinate plots?
**Hint:** Recall that temperature $T$ is strictly constant throughout the process.
**Solution:**
**Answer:** It appears as a straight vertical line parallel to the pressure (or volume) axis, because temperature $T$ remains constant while $P$ or $V$ varies.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [isothermal-process, isotherms, temperature-comparison]
- **Source:** lesson notes ("Comparing Two P-V Isotherms")

**Front:** Given two isothermal curves for the same amount of gas on a $P$-$V$ diagram where curve 2 lies above curve 1, how do their temperatures $T_2$ and $T_1$ compare?
**Hint:** Draw a vertical line at a fixed volume $V$ and use the ideal gas law $P \propto T$.
**Solution:**
**Answer:** 
1. At a fixed volume $V$, curve 2 has a higher pressure than curve 1 ($P_2 > P_1$).
2. From $PV = nRT$, at constant $V$ and $n$, $P \propto T$, so $T_2 > T_1$ (higher isotherms correspond to higher temperatures).

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [isothermal-process, worked-example, heat-supplied]
- **Source:** lesson notes ("Example 1: Isothermal Expansion and Heat Supplied")

**Front:** Three moles of an ideal gas at temperature $T$ expand isothermally to twice their initial volume. What is the expression for heat supplied $\Delta Q$?
**Hint:** Use $\Delta Q = W = nRT \ln(V_f / V_i)$ with $n = 3$ and $V_f = 2V_i$.
**Solution:**
**Answer:** 
1. $W = 3RT \ln\left(\frac{2V}{V}\right) = 3RT \ln 2$.
2. Since $\Delta U = 0$, $\Delta Q = W = 3RT \ln 2 \approx 2.08\,RT$.

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [isothermal-process, cyclic-process, work-calculation]
- **Source:** lesson notes ("Example 2: Isothermal Steps in a Cyclic Process")

**Front:** Two moles of a gas undergo an isothermal expansion at $400\text{ K}$ from $2\text{ atm}$ to $1\text{ atm}$. What is the formula and numerical setup for the work done in this step? ($R = 8.32\text{ J mol}^{-1}\text{ K}^{-1}$, $\ln 2 = 0.693$)
**Hint:** Use $W = nRT \ln(P_i / P_f)$.
**Solution:**
**Answer:** 
1. $W = 2 \times R \times 400 \ln\left(\frac{2}{1}\right) = 800R \ln 2$.
2. Substituting values: $800 \times 8.32 \times 0.693 \approx 4610\text{ J}$.

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [isothermal-process, piston-cylinder, external-work]
- **Source:** lesson notes ("Example 3: Slowly Moving a Piston Isothermally Between Two Chambers")

**Front:** A cylinder is divided into two parts containing equal gas moles $n$, volume $V_0$, and pressure $P_0$. When the piston moves isothermally until volumes are $V_1$ and $V_2$, what is the expression for external work $W_{\text{ext}}$?
**Hint:** Integrate the pressure difference across the piston: $W_{\text{ext}} = nRT \ln\left(\frac{V_0^2}{V_1 V_2}\right)$.
**Solution:**
**Answer:** 
1. Sum the isothermal work contributions from both chambers: $W_{\text{ext}} = -nRT \ln\left(\frac{V_1}{V_0}\right) - nRT \ln\left(\frac{V_2}{V_0}\right)$.
2. Combine logarithms using $nRT = P_0 V_0$: $W_{\text{ext}} = P_0 V_0 \ln\left(\frac{V_0^2}{V_1 V_2}\right)$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [isothermal-process, common-mistakes, work-formula]
- **Source:** lesson notes ("Common Mistakes and JEE Traps", Trap 1)

**Front:** Why is it incorrect to calculate isothermal work using $W = P(V_f - V_i)$?
**Hint:** Check whether pressure remains constant during an isothermal expansion or compression.
**Solution:**
**Answer:** Pressure is not constant in an isothermal process ($P = K/V$). $W = P\Delta V$ is only valid for isobaric (constant pressure) processes; for isothermal processes, you must integrate $P\,dV$.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [isothermal-process, common-mistakes, sign-convention]
- **Source:** lesson notes ("Common Mistakes and JEE Traps", Trap 2)

**Front:** What is the common error when writing isothermal work in terms of pressures, and what is the correct formula?
**Hint:** Compare $W = nRT \ln(V_f / V_i)$ with Boyle's Law $\frac{V_f}{V_i} = \frac{P_i}{P_f}$.
**Solution:**
**Answer:** 
1. **Wrong:** Writing $W = nRT \ln(P_f / P_i)$.
2. **Right:** $W = nRT \ln(P_i / P_f)$ because volume and pressure are inversely proportional ($V_f / V_i = P_i / P_f$).

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [isothermal-process, common-mistakes, first-law]
- **Source:** lesson notes ("Common Mistakes and JEE Traps", Trap 3)

**Front:** Why is the assumption "temperature is constant, therefore heat exchange $\Delta Q = 0$" false for an isothermal process?
**Hint:** Distinguish between internal energy change $\Delta U$ and heat exchange $\Delta Q$.
**Solution:**
**Answer:** $\Delta T = 0$ implies $\Delta U = 0$ (internal energy is constant), NOT $\Delta Q = 0$. By the First Law, $\Delta Q = W$, so heat must flow into or out of the system to maintain constant temperature during expansion or compression.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [isothermal-process, quick-check, jee-mcq]
- **Source:** lesson notes ("Quick Check", Question 1)

**Front:** Two moles of an ideal gas undergo isothermal compression from $4V_0$ to $V_0$ at temperature $T$. Is heat absorbed or rejected, and what is $\Delta Q$?
**Hint:** Use $W = nRT \ln(V_f / V_i)$ with $n = 2$, $V_i = 4V_0$, $V_f = V_0$, and apply $\Delta Q = W$.
**Solution:**
**Answer:** 
1. $W = 2RT \ln\left(\frac{V_0}{4V_0}\right) = -2RT \ln 4 = -4RT \ln 2$.
2. Since $\Delta Q = W < 0$, heat is **rejected** to the surroundings.
