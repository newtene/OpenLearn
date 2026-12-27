---
deckId: "jee-physics-kinetic-theory-of-gases-kinetic-equation-and-molecular-speeds-deck-01"
lessonId: "jee-physics-kinetic-theory-of-gases-kinetic-equation-and-molecular-speeds"
title: "Kinetic Equation of a Gas and Molecular Speeds - Deck 1"
subject: "Physics"
chapter: "Kinetic Theory of Gases"
description: "Covers spherical container collision dynamics, kinetic pressure equations, root-mean-square, average, and most probable molecular speeds, Boltzmann constant, translational kinetic energy, isotropic motion, and speed ratios."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinetic-theory, pressure, definitions]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
What physical phenomenon bridges the microscopic random motion of trillions of gas molecules with macroscopic laboratory quantities such as pressure, temperature, and volume?

**Hint:**
Think of the foundational theory that treats gas as a swarm of discrete particles in motion.

**Solution:**
**Answer:** The Kinetic Theory of Gases.
1. It explains macroscopic behavior by analyzing molecular collisions and momentum transfer against container walls.
2. It establishes direct links between pressure ($P$), density ($\rho$), temperature ($T$), and molecular speeds.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [molecular-speeds, r-m-s-speed, definitions]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
What does root-mean-square speed ($v_{\text{rms}}$) physically represent in a collection of gas molecules with differing individual speeds $v_1, v_2, \dots, v_N$?

**Hint:**
Deconstruct the name: square the speeds, take their arithmetic mean, and then take the square root.

**Solution:**
**Answer:** The square root of the arithmetic mean of the squared speeds of all molecules.
1. Defined mathematically as $v_{\text{rms}} = \sqrt{\frac{v_1^2 + v_2^2 + \dots + v_N^2}{N}}$.
2. It is higher than the arithmetic average speed and reflects the effective speed associated with molecular kinetic energy.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [boltzmann-constant, definitions]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
What is the physical significance and standard value of the Boltzmann constant ($K$)?

**Hint:**
It is the universal gas constant scaled down to a single molecule.

**Solution:**
**Answer:** The universal gas constant per single molecule ($K = 1.38 \times 10^{-23}\text{ J/K}$).
1. It is defined as $K = \frac{R}{N_A}$, where $R$ is the universal gas constant and $N_A$ is Avogadro's number.
2. It connects macroscopic temperature to microscopic molecular kinetic energy ($E = \frac{3}{2}KT$).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [momentum-change, collision, formulas]
- **Asset:** assets/kinetic-theory-gas-pressure.webp
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
A gas molecule of mass $m$ moving with speed $v$ strikes the inner smooth wall of a container at an angle $\theta$ to the radial normal. What is the magnitude of its momentum change $\Delta p$ in one elastic collision?

**Hint:**
Only the velocity component perpendicular to the wall reverses direction during an elastic impact.

**Solution:**
**Answer:** $\Delta p = 2m v \cos\theta$.
1. The tangential velocity component $v\sin\theta$ remains unchanged.
2. The normal velocity component reverses from $+v\cos\theta$ to $-v\cos\theta$.
3. Thus, $\Delta p = m v \cos\theta - (-m v \cos\theta) = 2m v \cos\theta$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [collision-time, spherical-container, formulas]
- **Asset:** assets/kinetic-theory-gas-pressure.webp
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
In a spherical container of radius $R$, a molecule travels at speed $v$ between successive collisions with the wall at angle $\theta$ to the normal. What is the time interval $\Delta t$ between consecutive wall impacts?

**Hint:**
Use the chord length of a circle for the distance traveled between two successive wall bounces.

**Solution:**
**Answer:** $\Delta t = \frac{2 R \cos\theta}{v}$.
1. By circle geometry, the chord distance between two successive collision points on a sphere of radius $R$ is $2R\cos\theta$.
2. Dividing this distance by the constant speed $v$ yields $\Delta t = \frac{2R\cos\theta}{v}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [single-molecule-force, formulas]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
Using Newton's second law, what is the average force $F_1$ exerted by a single gas molecule on the wall of a spherical container of radius $R$?

**Hint:**
Divide momentum change per collision ($\Delta p$) by the time interval between collisions ($\Delta t$).

**Solution:**
**Answer:** $F_1 = \frac{m v^2}{R}$.
1. Substitute $\Delta p = 2mv\cos\theta$ and $\Delta t = \frac{2R\cos\theta}{v}$ into $F_1 = \frac{\Delta p}{\Delta t}$.
2. The term $\cos\theta$ cancels out completely: $F_1 = \frac{2mv\cos\theta}{2R\cos\theta/v} = \frac{mv^2}{R}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [kinetic-equation, pressure, derivations]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
Derive the kinetic equation of a gas, $P = \frac{1}{3}\rho v_{\text{rms}}^2$, starting from the total force exerted by $N$ molecules in a spherical container.

**Hint:**
Sum the individual forces, substitute $v_{\text{rms}}$, and divide by the total surface area $4\pi R^2$, remembering that container volume $V = \frac{4}{3}\pi R^3$.

**Solution:**
**Answer:** $P = \frac{1}{3}\left(\frac{mN}{V}\right)v_{\text{rms}}^2 = \frac{1}{3}\rho v_{\text{rms}}^2$.
1. Total force $F_{\text{total}} = \frac{m}{R}(v_1^2 + \dots + v_N^2) = \frac{mN}{R}v_{\text{rms}}^2$.
2. Pressure $P = \frac{F_{\text{total}}}{4\pi R^2} = \frac{mN v_{\text{rms}}^2}{4\pi R^3}$.
3. Substituting $4\pi R^3 = 3V$ gives $P = \frac{mN v_{\text{rms}}^2}{3V} = \frac{1}{3}\rho v_{\text{rms}}^2$.

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [molecular-speeds, formulas]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
What are the three expressions for the root-mean-square speed $v_{\text{rms}}$ of an ideal gas in terms of (1) pressure and density, (2) molar mass and temperature, and (3) molecular mass and temperature?

**Hint:**
Combine $P = \frac{1}{3}\rho v_{\text{rms}}^2$ and the ideal gas law $PV = nRT$.

**Solution:**
**Answer:** $v_{\text{rms}} = \sqrt{\frac{3P}{\rho}} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3KT}{m}}$.
1. From kinetic pressure: $v_{\text{rms}} = \sqrt{\frac{3P}{\rho}}$.
2. Using $\frac{P}{\rho} = \frac{RT}{M} = \frac{KT}{m}$ yields the temperature-dependent forms.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [molecular-speeds, average-speed, formulas]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
What is the formula for the average speed $v_{\text{avg}}$ of gas molecules in terms of absolute temperature $T$ and molar mass $M$?

**Hint:**
It includes a factor of $\pi$ under the radical.

**Solution:**
**Answer:** $v_{\text{avg}} = \sqrt{\frac{8RT}{\pi M}} = \sqrt{\frac{8P}{\pi \rho}} = \sqrt{\frac{8KT}{\pi m}}$.
1. Derived from the Maxwell-Boltzmann speed distribution as the arithmetic mean of molecular speeds.
2. In terms of Boltzmann constant $K$ and molecular mass $m$, $v_{\text{avg}} = \sqrt{\frac{8KT}{\pi m}}$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [molecular-speeds, most-probable-speed, formulas]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
What is the formula for the most probable speed $v_{\text{mp}}$ of gas molecules, and what does it represent?

**Hint:**
It has a prefactor of $\sqrt{2}$ and corresponds to the peak of the Maxwell-Boltzmann distribution curve.

**Solution:**
**Answer:** $v_{\text{mp}} = \sqrt{\frac{2RT}{M}} = \sqrt{\frac{2P}{\rho}} = \sqrt{\frac{2KT}{m}}$.
1. It represents the speed possessed by the largest fraction of molecules in the gas.
2. It corresponds to the peak (maximum probability density) of the Maxwell-Boltzmann speed distribution curve.

---

## Card 11
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [molecular-speeds, comparison]
- **Asset:** assets/maxwell-boltzmann-molecular-speeds.webp
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
What is the strict inequality ordering among $v_{\text{rms}}$, $v_{\text{avg}}$, and $v_{\text{mp}}$ for any ideal gas at a given absolute temperature, and what are their numerical ratios?

**Hint:**
Compare the square root prefactors: $\sqrt{3}$, $\sqrt{8/\pi}$, and $\sqrt{2}$.

**Solution:**
**Answer:** $v_{\text{rms}} > v_{\text{avg}} > v_{\text{mp}}$, with ratio $\sqrt{3} : \sqrt{\frac{8}{\pi}} : \sqrt{2} \approx 1.732 : 1.596 : 1.414$.
1. Root-mean-square speed is the highest because squaring heavily weights faster molecules.
2. Most probable speed is the lowest, sitting at the distribution curve's peak.

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [kinetic-energy, temperature, formulas]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
What is the average translational kinetic energy of a single gas molecule, and what physical parameter does it depend upon?

**Hint:**
Combine $\text{KE}_{\text{avg}} = \frac{1}{2}mv_{\text{rms}}^2$ with $v_{\text{rms}}^2 = \frac{3KT}{m}$.

**Solution:**
**Answer:** $\text{KE}_{\text{avg}} = \frac{3}{2} K T$.
1. It depends **only** on the absolute temperature $T$.
2. It is completely independent of molecular mass $m$, gas pressure $P$, or container volume $V$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [isotropic-motion, kinetic-energy, derivations]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
Show how isotropic random motion in 3D space leads to an equal split of average translational kinetic energy across the $x$, $y$, and $z$ coordinate axes.

**Hint:**
Write $v^2 = v_x^2 + v_y^2 + v_z^2$ and use the condition of no preferred spatial direction.

**Solution:**
**Answer:** $\frac{1}{2}m\langle v_x^2 \rangle = \frac{1}{2}m\langle v_y^2 \rangle = \frac{1}{2}m\langle v_z^2 \rangle = \frac{1}{2}KT$.
1. Total energy $\frac{3}{2}KT = \frac{1}{2}m\langle v_x^2 \rangle + \frac{1}{2}m\langle v_y^2 \rangle + \frac{1}{2}m\langle v_z^2 \rangle$.
2. Due to isotropic motion, directional averages are equal ($\langle v_x^2 \rangle = \langle v_y^2 \rangle = \langle v_z^2 \rangle$).
3. Dividing the total by 3 gives $\frac{1}{2}KT$ per axis.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [speed-ratio, problem-solving, applications]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
For an ideal gas at temperature $T$ and molar mass $M$, what is the exact ratio of $v_{\text{rms}}$ to $v_{\text{mp}}$?

**Hint:**
Substitute the square root formulas for $v_{\text{rms}}$ and $v_{\text{mp}}$ and simplify.

**Solution:**
**Answer:** $\sqrt{\frac{3}{2}} \approx 1.225$.
1. $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$ and $v_{\text{mp}} = \sqrt{\frac{2RT}{M}}$.
2. Taking the ratio gives $\frac{v_{\text{rms}}}{v_{\text{mp}}} = \sqrt{\frac{3}{2}} \approx 1.225$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rms-speed-calculation, applications]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
A gas has a density $\rho = 1.2\text{ kg/m}^3$ and exerts a pressure $P = 1.0 \times 10^5\text{ N/m}^2$. Calculate its root-mean-square speed $v_{\text{rms}}$.

**Hint:**
Use $P = \frac{1}{3}\rho v_{\text{rms}}^2$ and solve for $v_{\text{rms}}$.

**Solution:**
**Answer:** $500\text{ m/s}$.
1. Rearrange the kinetic pressure formula: $v_{\text{rms}} = \sqrt{\frac{3P}{\rho}}$.
2. Substitute values: $v_{\text{rms}} = \sqrt{\frac{3 \times 1.0 \times 10^5}{1.2}} = \sqrt{2.5 \times 10^5} = 500\text{ m/s}$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [temperature-scaling, applications]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
By what factor does the root-mean-square speed of gas molecules change when the absolute temperature is increased from $300\text{ K}$ to $1200\text{ K}$?

**Hint:**
Recall that $v_{\text{rms}} \propto \sqrt{T}$.

**Solution:**
**Answer:** A factor of $2$.
1. Since $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$, the speed is proportional to $\sqrt{T}$.
2. Ratio $\frac{v_{\text{rms},2}}{v_{\text{rms},1}} = \sqrt{\frac{1200}{300}} = \sqrt{4} = 2$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [unit-conversion, molar-mass, traps]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
Why is substituting molar mass $M = 32\text{ g/mol}$ directly into $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$ (with $R = 8.314\text{ J/(mol}\cdot\text{K)}$) a fatal error, and how is it correctly handled?

**Hint:**
Check the SI base units of Joules ($\text{N}\cdot\text{m} = \text{kg}\cdot\text{m}^2/\text{s}^2$).

**Solution:**
**Answer:** Molar mass must be in kilograms per mole ($\text{kg/mol}$) to match SI joule units.
1. Grams per mole ($\text{g/mol}$) causes an underestimation of $v_{\text{rms}}$ by a factor of $\sqrt{1000} \approx 31.6$.
2. Correct substitution for $\text{O}_2$ is $M = 32 \times 10^{-3}\text{ kg/mol}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [temperature-scale, traps]
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
A student calculates that raising a gas temperature from $27^\circ\text{C}$ to $54^\circ\text{C}$ doubles its root-mean-square speed. Explain why this reasoning is incorrect.

**Hint:**
Gas speed depends strictly on absolute temperature measured in Kelvin.

**Solution:**
**Answer:** Temperature ratios in kinetic formulas must always use Kelvin, not Celsius.
1. Initial Kelvin temperature is $27 + 273 = 300\text{ K}$; final temperature is $54 + 273 = 327\text{ K}$ (not double).
2. Doubling Kelvin temperature from $300\text{ K}$ to $600\text{ K}$ is required to double $v_{\text{rms}}$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [maxwell-boltzmann, speed-distribution, diagrams]
- **Asset:** assets/maxwell-boltzmann-molecular-speeds.webp
- **Source:** kinetic-equation-and-molecular-speeds.md

**Front:**
On a Maxwell-Boltzmann speed distribution curve (probability density vs. molecular speed), where are $v_{\text{mp}}$, $v_{\text{avg}}$, and $v_{\text{rms}}$ located?

**Hint:**
Look at the peak, the center of mass of the distribution, and the root-mean-square position.

**Solution:**
**Answer:** $v_{\text{mp}}$ is at the peak, $v_{\text{avg}}$ is slightly to the right of the peak, and $v_{\text{rms}}$ is further to the right in the high-speed tail.
1. Peak represents maximum probability ($v_{\text{mp}}$).
2. The skewness of the curve toward higher speeds places $v_{\text{avg}}$ and $v_{\text{rms}}$ progressively higher than $v_{\text{mp}}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [comparative-speeds, mass-temperature, quiz-adaptation]
- **Source:** kinetic-equation-and-molecular-speeds.quiz.json

**Front:**
Gas A has molar mass $M_A$ and absolute temperature $T_A$, while Gas B has molar mass $M_B = 4M_A$ and temperature $T_B$. If $v_{\text{rms}, A} = v_{\text{mp}, B}$, what is the ratio $\frac{T_A}{T_B}$?

**Hint:**
Equate $\sqrt{\frac{3RT_A}{M_A}}$ and $\sqrt{\frac{2RT_B}{M_B}}$, substitute $M_B = 4M_A$, and square both sides.

**Solution:**
**Answer:** $\frac{1}{6}$.
1. Set $\sqrt{\frac{3RT_A}{M_A}} = \sqrt{\frac{2RT_B}{4M_A}}$.
2. Square both sides: $\frac{3T_A}{M_A} = \frac{2T_B}{4M_A} = \frac{T_B}{2M_A}$.
3. Solve for ratio: $\frac{T_A}{T_B} = \frac{1}{3 \times 2} = \frac{1}{6}$.
