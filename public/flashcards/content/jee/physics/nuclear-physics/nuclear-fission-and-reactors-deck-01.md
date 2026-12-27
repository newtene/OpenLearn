---
deckId: "jee-physics-nuclear-physics-nuclear-fission-and-reactors-deck-01"
lessonId: "jee-physics-nuclear-physics-nuclear-fission-and-reactors"
title: "Nuclear Fission and Nuclear Reactors - Deck 1"
subject: "Physics"
chapter: "Nuclear Physics"
description: "Core concepts, formulas, derivations, applications, comparisons, traps, diagrams, and practice for nuclear fission and nuclear reactors."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [nuclear-fission, fundamentals, binding-energy]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
What is nuclear fission, and why does it occur spontaneously or via neutron triggering in heavy nuclei ($A > 200$)?

**Hint:**
Think about the binding energy per nucleon curve and how heavy nuclei compare to medium-mass nuclei in stability.

**Solution:**
**Answer:** Nuclear fission is the process in which a heavy atomic nucleus ($A > 200$) splits into two or more medium-mass fragments of comparable mass. It occurs because medium-mass nuclei have a higher binding energy per nucleon than very heavy nuclei, making heavy nuclei less tightly bound and prone to releasing excess energy upon splitting.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [thermal-neutrons, uranium-235, cross-section]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
What are thermal neutrons, and why are they exceptionally effective at triggering fission in ${}^{235}_{92}\text{U}$ compared to fast neutrons?

**Hint:**
Consider the kinetic energy of thermal neutrons ($\approx 0.04\text{ eV}$) and how the capture probability depends on neutron speed.

**Solution:**
**Answer:** Thermal neutrons are slow-moving neutrons with kinetic energy around $0.04\text{ eV}$. They have a very high capture cross-section (probability of absorption) for ${}^{235}_{92}\text{U}$, forming an excited ${}^{236}_{92}\text{U}$ compound nucleus that immediately undergoes fission, whereas fast neutrons tend to pass through without being captured.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [multiplication-factor, critical-mass, reactor-physics]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
Define the neutron multiplication factor ($K$) in a nuclear reactor and state the physical significance of the condition $K = 1$.

**Hint:**
It is the ratio of fissions between successive generations of neutrons. What does $K = 1$ mean for reactor power?

**Solution:**
**Answer:** The multiplication factor is defined as $K = \frac{\text{fissions in generation } n}{\text{fissions in generation } n-1}$. When $K = 1$ (critical state), the reactor operates in a steady state where each fission event produces exactly one new fission on average, maintaining constant power output.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [q-value, mass-defect, einstein-relation]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
Write the formula for the energy released ($Q$-value) in a fission reaction in terms of atomic masses of reactants and products, and state the numerical conversion factor from atomic mass units to MeV.

**Hint:**
Recall how electron masses cancel out and how $1\text{ u}$ converts to energy.

**Solution:**
**Answer:** $Q = \left[(M_{\text{U}} + m_n) - (M_{\text{Ba}} + M_{\text{Kr}} + 3m_n)\right]c^2$. The conversion factor is $1\text{ u} \approx 931.5\text{ MeV}/c^2$, so energy released per atomic mass unit defect is $931.5\text{ MeV}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [binding-energy, q-value, fission-products]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
How is the $Q$-value of a nuclear fission reaction expressed in terms of the total binding energies of the products and reactants?

**Hint:**
Products have higher total binding energy than reactants. Should you subtract reactant binding energy from product binding energy or vice versa?

**Solution:**
**Answer:** $Q = B_{\text{products}} - B_{\text{reactants}}$. Because fission results in fragments with higher total binding energy, $B_{\text{products}} > B_{\text{reactants}}$, yielding a positive $Q$-value (energy released).

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [reactor-power, fission-rate, energy-conversion]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
Give the relation between reactor power ($P$), number of fissions per second ($R$), and energy released per fission ($E_{\text{fission}}$), including the conversion from MeV to Joules.

**Hint:**
Power is energy per unit time. Remember $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$.

**Solution:**
**Answer:** $P = R \cdot E_{\text{fission}}$, where $R$ is fissions per second and $E_{\text{fission}} \approx 200\text{ MeV} = 200 \times 10^6 \times 1.6 \times 10^{-19}\text{ J} = 3.2 \times 10^{-11}\text{ J}$. Thus $P = R \times 3.2 \times 10^{-11}\text{ W}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [exponential-growth, multiplication-factor, generations]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
If a reactor starts with $N_0$ fissions in generation $0$ and the multiplication factor is $K$ (where $K > 1$), write the formula for the number of fissions $N_n$ in generation $n$.

**Hint:**
Each generation multiplies the previous one by factor $K$. Use geometric progression.

**Solution:**
**Answer:** $N_n = N_0 K^n$. When $K > 1$ (supercritical), the number of fissions grows exponentially with the generation number $n$, leading to rapid power surges if uncorrected.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, electron-mass-cancellation, q-value]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
Outline the step-by-step derivation showing why orbital electron masses cancel out when computing the $Q$-value of ${}^{235}\text{U}$ fission using atomic masses.

**Hint:**
Express atomic mass as nuclear mass plus $Z m_e$, substitute into the mass difference, and match reactant and product atomic numbers.

**Solution:**
**Answer:** 
1. Reactant atomic masses: ${}^{235}\text{U}$ has $92$ electrons ($M_{\text{U}} - 92m_e$ nuclear mass) plus $1$ neutron ($m_n$).
2. Product nuclear masses: ${}^{141}\text{Ba}$ ($56$ protons, $56m_e$), ${}^{92}\text{Kr}$ ($36$ protons, $36m_e$), plus $3$ neutrons ($3m_n$).
3. Total product electrons = $56 + 36 = 92$ electrons.
4. Subtracting products from reactants: $(92m_e) - (56m_e + 36m_e) = 0$, so electron masses cancel out completely, yielding $Q = [(M_{\text{U}} + m_n) - (M_{\text{Ba}} + M_{\text{Kr}} + 3m_n)]c^2$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [neutron-balance, mass-number-conservation, derivation]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
Derive the number of emitted neutrons $x$ in the fission reaction ${}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + x\,{}^{1}_{0}\text{n}$ using conservation of mass number.

**Hint:**
Equate the sum of mass numbers on the reactant side to the sum on the product side.

**Solution:**
**Answer:** 
1. Total mass number on reactants: $235 (\text{U}) + 1 (n) = 236$.
2. Total mass number on products (excluding neutrons): $141 (\text{Ba}) + 92 (\text{Kr}) = 233$.
3. Applying conservation of mass number: $233 + 1 \cdot x = 236 \implies x = 3$. Three neutrons are emitted.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [moderator, fast-neutrons, elastic-collision]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
What is the primary function of a moderator in a nuclear reactor, and what physical property must moderator nuclei possess?

**Hint:**
Fast neutrons ($2\text{ MeV}$) need to be slowed down. What kind of nuclei are best for transferring kinetic energy in elastic collisions?

**Solution:**
**Answer:** The primary function of a moderator is to slow down fast-moving fission neutrons ($\approx 2\text{ MeV}$) to thermal energies ($\approx 0.04\text{ eV}$) so they can be efficiently absorbed by ${}^{235}_{92}\text{U}$. Moderator nuclei must be **light nuclei** (such as hydrogen, deuterium, or carbon) so that elastic collisions transfer maximum kinetic energy.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [control-rods, cadmium, neutron-absorption]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
How do control rods regulate the operation of a nuclear reactor, and which material is commonly used for them?

**Hint:**
They are inserted or withdrawn from the core. What do they do to excess neutrons?

**Solution:**
**Answer:** Control rods regulate reactor power by absorbing excess neutrons to maintain the multiplication factor $K = 1$. They are made of neutron-absorbing materials such as **cadmium**. Pushing them deeper absorbs more neutrons (lowering $K$), while pulling them out raises $K$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [safety-rods, emergency-shutdown, reactor-safety]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
What is the specific role of **safety rods** in a nuclear reactor, and how do they differ in operation from standard control rods?

**Hint:**
Think about emergency scenarios where $K$ exceeds $1$ unexpectedly.

**Solution:**
**Answer:** Safety rods are emergency shutdown devices designed to be dropped immediately into the reactor core whenever $K$ rises above $1$ or during an emergency. They rapidly absorb a large number of neutrons, shutting down the chain reaction instantly, whereas standard control rods are adjusted gradually for steady power control.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [energy-distribution, fission-fragments, kinetic-energy]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
In a typical ${}^{235}\text{U}$ fission event releasing $\approx 200\text{ MeV}$, how is this energy distributed between the fission fragments and the emitted neutrons?

**Hint:**
Most energy goes into macroscopic pieces. How much do neutrons take?

**Solution:**
**Answer:** Roughly $195\text{ MeV}$ (the vast majority of the energy) is carried away as the kinetic energy of the two massive fission fragments (e.g., Ba and Kr), while the emitted neutrons carry away approximately $5\text{ MeV}$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [moderators, heavy-water, ordinary-water, reactors]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
Compare ordinary water ($\text{H}_2\text{O}$) and heavy water ($\text{D}_2\text{O}$) as reactor moderators in terms of their use in Indian nuclear facilities (such as Apsara and RAPP).

**Hint:**
Recall which reactor uses which moderator.

**Solution:**
**Answer:** 
- **Ordinary water ($\text{H}_2\text{O}$):** Used as a moderator in the **Apsara** reactor at BARC.
- **Heavy water ($\text{D}_2\text{O}$):** Used as a moderator in **RAPP** (Rajasthan Atomic Power Project). Heavy water has a lower neutron capture cross-section than ordinary water, allowing natural uranium to be used more effectively.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [reactor-states, multiplication-factor, critical-supercritical]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
Compare the physical behavior of a nuclear reactor when $K = 1$ versus when $K > 1$.

**Hint:**
Think steady power vs exponential growth.

**Solution:**
**Answer:** 
- **$K = 1$ (Critical):** Steady generation of power; each fission triggers exactly one subsequent fission on average, keeping power constant.
- **$K > 1$ (Supercritical):** Reaction rate and power increase exponentialy; each generation produces more fissions than the last, risking a power surge or explosion if not controlled.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, neutron-speed, thermal-vs-fast]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
**Trap / Common Mistake:** Why is the common belief that "fast neutrons produced in fission directly trigger subsequent fissions in ${}^{235}\text{U}$ efficiently" incorrect?

**Hint:**
What happens to fast ($2\text{ MeV}$) neutrons if they encounter uranium nuclei without a moderator?

**Solution:**
**Answer:** Fast neutrons ($2\text{ MeV}$) have a very low capture cross-section for ${}^{235}_{92}\text{U}$ and tend to escape or pass through the core without causing fission. They must be slowed down to thermal energies ($\approx 0.04\text{ eV}$) by a moderator so that ${}^{235}_{92}\text{U}$ can absorb them with high probability.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, moderators-vs-control-rods, functions]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
**Trap / Common Mistake:** A student claims that "Cadmium control rods slow down fast neutrons, while heavy water absorbs excess neutrons." Correct this misconception.

**Hint:**
Swap the roles of moderator and control rods. Which one slows and which one absorbs?

**Solution:**
**Answer:** The roles are reversed. **Moderators** ($\text{H}_2\text{O}$, $\text{D}_2\text{O}$, graphite) *slow down* fast neutrons via elastic collisions without absorbing them significantly, whereas **control rods** (cadmium) *absorb* neutrons to regulate the multiplication factor $K$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [fission-diagram, u235-reaction, assets]
- **Asset:** assets/nuclear-fission-u235.webp
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
Referring to the neutron-induced fission diagram of ${}^{235}\text{U}$ (`assets/nuclear-fission-u235.webp`), what intermediate unstable nucleus is formed when a thermal neutron is absorbed, and what typical fission fragments and neutron count result?

**Hint:**
Look at mass numbers: $235 + 1 \rightarrow 236$. Barium and Krypton are typical products.

**Solution:**
**Answer:** Absorption of a thermal neutron by ${}^{235}_{92}\text{U}$ forms the unstable compound nucleus ${}^{236}_{92}\text{U}$, which splits into fragments such as Barium-141 (${}^{141}_{56}\text{Ba}$) and Krypton-92 (${}^{92}_{36}\text{Kr}$), accompanied by $3$ neutrons and about $200\text{ MeV}$ of energy.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [reactor-layout, thermal-reactor, assets]
- **Asset:** assets/thermal-reactor-diagram.webp
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.md

**Front:**
Based on the thermal nuclear reactor diagram (`assets/thermal-reactor-diagram.webp`), what are the four key functional components required inside the reactor core?

**Hint:**
Think fuel, moderator, control mechanism, and cooling/heat transfer.

**Solution:**
**Answer:** The four key components are:
1. **Nuclear Fuel** (${}^{235}\text{U}$),
2. **Moderator** ($\text{H}_2\text{O}$, $\text{D}_2\text{O}$, or graphite to slow neutrons),
3. **Control Rods** (cadmium to regulate $K$), and
4. **Coolant / Heat Transfer medium** to remove heat and generate steam for electricity.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [numerical-problem, reactor-power, calculation]
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/nuclear-fission-and-reactors.quiz.json

**Front:**
A nuclear power reactor generates $3.2\text{ MW}$ of power, with each fission event releasing $200\text{ MeV}$. Calculate the number of fissions occurring per second and determine the number of fissions in generation $4$ if a transient raises $K$ to $1.1$ starting from $1000$ fissions in generation $1$.

**Hint:**
First find fissions per second using $P / E_{\text{fission}}$, then use $N_n = N_1 K^{n-1}$ for the generation calculation.

**Solution:**
**Answer:** 
1. Fission rate: $R = \frac{3.2 \times 10^6\text{ J/s}}{200 \times 10^6 \times 1.6 \times 10^{-19}\text{ J}} = 10^{17}\text{ fissions/s}$.
2. Generation growth ($K = 1.1$, starting at $1000$ in gen $1$):
   - Gen 2: $1000 \times 1.1 = 1100$
   - Gen 3: $1100 \times 1.1 = 1210$
   - Gen 4: $1210 \times 1.1 = 1331$ fissions.
