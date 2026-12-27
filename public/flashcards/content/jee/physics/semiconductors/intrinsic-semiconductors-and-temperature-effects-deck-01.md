---
deckId: "jee-physics-semiconductors-intrinsic-semiconductors-and-temperature-effects-deck-01"
lessonId: "jee-physics-semiconductors-intrinsic-semiconductors-and-temperature-effects"
title: "Intrinsic Semiconductors and Temperature Effects"
subject: "Physics"
chapter: "Semiconductors"
description: "Pure semiconductor crystals, energy bands, holes, temperature dependence of carriers, and intrinsic conductivity with worked examples."
cardCount: 20
---

# Intrinsic Semiconductors and Temperature Effects

Pure semiconductor crystals, energy bands, holes, temperature dependence of carriers, and intrinsic conductivity with worked examples.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** intrinsic-semiconductor, pure-crystal, silicon-germanium
- **Source:** What Is an Intrinsic Semiconductor?

**Front:**
What is an intrinsic semiconductor, and which two elemental crystals are the classic examples?

**Hint:**
Think about purity—what is absent from the crystal—and recall the two group-IV elements named in the lesson.

**Solution:**
**Answer:** An intrinsic semiconductor is a semiconductor in its purest possible form, completely free from any impurity atom; the classic elemental examples are pure silicon ($\text{Si}$) and pure germanium ($\text{Ge}$).

- "Intrinsic" means no dopant or impurity atoms have been added.
- Both Si and Ge are tetravalent and form the same kind of pure covalent crystal.
- Trap: an intrinsic semiconductor is not "undoped but defective"; it is the purest possible crystal.

## Card 2

- **Type:** definition
- **Difficulty:** medium
- **Tags:** covalent-bonding, tetravalent, crystal-lattice
- **Source:** Covalent Bonding Structure of Silicon and Germanium

**Front:**
Describe how atoms bond in a pure silicon or germanium crystal lattice.

**Hint:**
Start from the valence of each atom and count how many neighbors share electrons with it.

**Solution:**
**Answer:** Each Si or Ge atom is tetravalent, with a $+4$ core and four valence electrons; it shares one valence electron with each of four nearest neighbors, forming four strong covalent bonds and giving every atom a stable octet of eight shared electrons.

- The $+4$ core is the nucleus plus inner-shell electrons.
- All valence electrons are locked into bonds when the crystal is undisturbed.
- Trap: the four valence electrons are shared in bonds, not free to conduct at $0\text{ K}$.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** hole, valence-band, virtual-carrier
- **Source:** Concept of a Hole and Intrinsic Carrier Concentration

**Front:**
What is a hole in an intrinsic semiconductor, and how does it move through the crystal?

**Hint:**
Think about the vacancy left when a valence electron leaves a covalent bond, and how a neighboring bond can fill it.

**Solution:**
**Answer:** A hole is an electron vacancy in the valence band that acts as a virtual positive charge carrier of effective charge $+e$; it moves when a neighboring bound valence electron hops into the vacancy, so the vacancy appears to drift in the direction opposite to valence electrons.

- Hole motion is a sequence of breaking and making covalent bonds, not free motion in the conduction band.
- Because of this, a hole has greater effective mass and lower mobility than a free electron ($\mu_h < \mu_e$).
- Trap: a hole is not a real positively charged particle like a positron, and it is not in the conduction band.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** band-gap, forbidden-energy-gap, silicon-germanium
- **Source:** What Is an Intrinsic Semiconductor?

**Front:**
Write the formula for the forbidden energy gap $\Delta E_g$ of a semiconductor, and give the approximate values for Si and Ge.

**Hint:**
The gap is measured between two band edges—one from the conduction band and one from the valence band.

**Solution:**
**Answer:** $\Delta E_g = (CB)_{\min} - (VB)_{\max}$; for silicon $E_g = 1.1\text{ eV}$ and for germanium $E_g = 0.7\text{ eV}$.

- $(CB)_{\min}$ is the bottom of the conduction band and $(VB)_{\max}$ is the top of the valence band.
- Semiconductors have a small gap, typically $\Delta E_g \le 1\text{ eV}$ approximately.
- The gap decreases very slightly as temperature increases.
- Trap: $\Delta E_g$ is an energy (in $\text{eV}$), not a temperature or a carrier concentration.

## Card 5

- **Type:** formula
- **Difficulty:** medium
- **Tags:** carrier-concentration, boltzmann, temperature-dependence
- **Source:** Energy Bands and Temperature Effects

**Front:**
Write the expression for the concentration $n$ of electrons thermally excited to the conduction band at absolute temperature $T$, and define its symbols and units.

**Hint:**
It combines a power-law prefactor in temperature with an exponential factor involving the band gap and thermal energy.

**Solution:**
**Answer:** $n = A T^{3/2} \exp\!\left(-\dfrac{E_g}{2kT}\right)$, where $A$ is a material-dependent constant, $E_g$ is the forbidden energy gap, $T$ is in kelvin, and $k = 1.38 \times 10^{-23}\text{ J/K}$ is Boltzmann's constant.

- The negative exponent means $n$ rises exponentially as $T$ increases.
- A smaller $E_g$ makes the exponent less negative, so more carriers are excited at the same $T$.
- Trap: $T$ must be in kelvin, and the denominator contains $2kT$, not $kT$.

## Card 6

- **Type:** formula
- **Difficulty:** easy
- **Tags:** intrinsic-carrier-concentration, mass-action-law, thermal-equilibrium
- **Source:** Concept of a Hole and Intrinsic Carrier Concentration

**Front:**
State the intrinsic carrier-concentration condition and the mass action law for an intrinsic semiconductor at thermal equilibrium.

**Hint:**
Relate the electron concentration, the hole concentration, and their common intrinsic value.

**Solution:**
**Answer:** $n_e = n_h = n_i$ and $n_e n_h = n_i^2$.

- Every electron promoted to the conduction band leaves exactly one hole in the valence band.
- At thermal equilibrium, thermal generation of electron-hole pairs balances electron-hole recombination, keeping $n_i$ steady.
- Trap: $n_e n_h = n_i^2$ is the equilibrium product; in an intrinsic crystal $n_e = n_h = n_i$, so the product is $n_i^2$.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** total-current, drift-velocity, mobility
- **Source:** Conduction Under an External Electric Field

**Front:**
Write the total current $I$ in an intrinsic semiconductor in terms of electron and hole drift speeds, and define mobility $\mu$ with its units.

**Hint:**
Add the conduction-band and valence-band current contributions, then relate drift speed to electric field.

**Solution:**
**Answer:** $I = I_e + I_h = eA(n_e v_e + n_h v_h)$ and $\mu = \dfrac{v_d}{E}$, with units $\text{m}^2\text{ V}^{-1}\text{s}^{-1}$.

- $A$ is the cross-sectional area, $v_e$ and $v_h$ are the electron and hole drift speeds, and $e$ is the elementary charge.
- $I_e = n_e e A v_e$ is the conduction-band electron current and $I_h = n_h e A v_h$ is the valence-band hole current.
- Trap: the two currents add because both produce conventional current in the same direction.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** conductivity, intrinsic-conductivity, resistivity
- **Source:** Conduction Under an External Electric Field

**Front:**
Write the general conductivity formula for a semiconductor and its simplified form for an intrinsic semiconductor.

**Hint:**
Sum the electron and hole contributions, then use the intrinsic carrier condition.

**Solution:**
**Answer:** $\sigma = e(n_e \mu_e + n_h \mu_h) = \sigma_e + \sigma_h$; for an intrinsic semiconductor, $\sigma = e n_i(\mu_e + \mu_h)$.

- $\sigma_e = n_e e \mu_e$ and $\sigma_h = n_h e \mu_h$ are the electron and hole conductivity contributions.
- Units of $\sigma$ are $\Omega^{-1}\text{m}^{-1}$ (or $\text{S/m}$), and $\rho = 1/\sigma$ is resistivity.
- Trap: do not drop either term; both carriers contribute to the intrinsic conductivity.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** conductivity-derivation, ohm-law, drift
- **Source:** Step-by-Step Derivation of Conductivity

**Front:**
Derive $\sigma = e(n_e \mu_e + n_h \mu_h)$ starting from the electron and hole currents.

**Hint:**
Write $I_e$ and $I_h$ using drift speeds, add them, then compare with $I = \sigma E A$ and substitute $v = \mu E$.

**Solution:**
**Answer:** Starting from $I = eA(n_e v_e + n_h v_h)$ and $I = \sigma E A$, cancel $A$ to get $\sigma E = e(n_e v_e + n_h v_h)$; substituting $v_e = \mu_e E$ and $v_h = \mu_h E$ and cancelling $E$ gives $\sigma = e(n_e \mu_e + n_h \mu_h)$.

- Use $I_e = n_e e A v_e$ and $I_h = n_h e A v_h$, so $I = I_e + I_h$.
- From Ohm's law, $I = \dfrac{V}{R} = \dfrac{VA}{\rho l} = \sigma E A$ with $E = V/l$.
- Trap: the area $A$ and field $E$ cancel only after both currents are added; do not cancel them inside a single carrier term.

## Card 10

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** current-sharing, mobility-ratio, intrinsic
- **Source:** Example 3: Fractional Current Carried by Electrons and Holes

**Front:**
For an intrinsic semiconductor, derive the fraction of total current carried by electrons, $I_e/I$, in terms of $\mu_e$ and $\mu_h$.

**Hint:**
Use $n_e = n_h = n_i$ and write each current as concentration times charge times area times mobility times field.

**Solution:**
**Answer:** $\dfrac{I_e}{I} = \dfrac{\mu_e}{\mu_e + \mu_h}$; since $\mu_e > \mu_h$, electrons carry more than half the current even though $n_e = n_h$.

- $I_e = n_i e A \mu_e E$ and $I_h = n_i e A \mu_h E$, so $I = n_i e A(\mu_e + \mu_h)E$.
- Dividing gives $I_e/I = \mu_e/(\mu_e + \mu_h)$ and $I_h/I = \mu_h/(\mu_e + \mu_h)$.
- Trap: equal concentrations do not imply equal currents; the mobility difference decides the split.

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** conductivity-calculation, worked-example, silicon
- **Source:** Example 2: Calculating Conductivity and Total Current

**Front:**
A pure silicon sample at $300\text{ K}$ has $n_i = 1.5 \times 10^{16}\text{ m}^{-3}$, $\mu_e = 0.13\text{ m}^2\text{ V}^{-1}\text{s}^{-1}$, $\mu_h = 0.05\text{ m}^2\text{ V}^{-1}\text{s}^{-1}$, and $e = 1.6 \times 10^{-19}\text{ C}$. Find its electrical conductivity $\sigma$.

**Hint:**
Use the intrinsic conductivity formula with the common carrier concentration.

**Solution:**
**Answer:** $\sigma = 4.32 \times 10^{-4}\text{ }\Omega^{-1}\text{m}^{-1}$.

- $\sigma = e n_i(\mu_e + \mu_h)$.
- $\sigma = (1.6 \times 10^{-19})(1.5 \times 10^{16})(0.13 + 0.05)$.
- $\sigma = (2.4 \times 10^{-3})(0.18) = 4.32 \times 10^{-4}\text{ }\Omega^{-1}\text{m}^{-1}$.
- Trap: use $n_i$ once with the sum of mobilities, not $n_i^2$ or only one mobility.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** total-current-calculation, worked-example, electric-field
- **Source:** Example 2: Calculating Conductivity and Total Current

**Front:**
For the same silicon sample ($\sigma = 4.32 \times 10^{-4}\text{ }\Omega^{-1}\text{m}^{-1}$), find the total current when $E = 100\text{ V/m}$ is applied across $A = 2 \times 10^{-4}\text{ m}^2$.

**Hint:**
Relate current density to conductivity and electric field, then multiply by area.

**Solution:**
**Answer:** $I = 8.64 \times 10^{-6}\text{ A}$.

- $I = \sigma E A$.
- $I = (4.32 \times 10^{-4})(100)(2 \times 10^{-4})$.
- $I = 8.64 \times 10^{-6}\text{ A}$.
- Check: this equals $I_e + I_h = 6.24 \times 10^{-6} + 2.40 \times 10^{-6}\text{ A}$.
- Trap: do not subtract the hole current; both carrier currents add.

## Card 13

- **Type:** application
- **Difficulty:** medium
- **Tags:** current-fraction, mobility-ratio, worked-example
- **Source:** Example 3: Fractional Current Carried by Electrons and Holes

**Front:**
In an intrinsic semiconductor at room temperature, $\mu_e = 3\mu_h$. What percentage of the total current is carried by electrons and what percentage by holes?

**Hint:**
The current split follows the mobility ratio because the carrier concentrations are equal.

**Solution:**
**Answer:** Electrons carry $75\%$ and holes carry $25\%$ of the total current.

- $\dfrac{I_e}{I} = \dfrac{\mu_e}{\mu_e + \mu_h} = \dfrac{3\mu_h}{3\mu_h + \mu_h} = \dfrac{3}{4} = 75\%$.
- $\dfrac{I_h}{I} = 1 - \dfrac{3}{4} = \dfrac{1}{4} = 25\%$.
- Trap: equal electron and hole concentrations do not mean a $50\%$–$50\%$ current split.

## Card 14

- **Type:** application
- **Difficulty:** hard
- **Tags:** current-fraction, quiz-variant, mobility-ratio
- **Source:** Example 3: Fractional Current Carried by Electrons and Holes

**Front:**
In a pure semiconductor, the electron mobility is four times the hole mobility ($\mu_e = 4\mu_h$). What fraction of the total current is carried by holes?

**Hint:**
Write the hole-current fraction as a mobility ratio and substitute the given relation.

**Solution:**
**Answer:** $\dfrac{I_h}{I} = \dfrac{1}{5} = 0.20$ (so holes carry $20\%$ of the total current).

- In an intrinsic semiconductor, $n_e = n_h = n_i$, so $\dfrac{I_h}{I} = \dfrac{\mu_h}{\mu_e + \mu_h}$.
- Substitute $\mu_e = 4\mu_h$: $\dfrac{I_h}{I} = \dfrac{\mu_h}{4\mu_h + \mu_h} = \dfrac{1}{5}$.
- Trap: the question asks for holes, not electrons; electrons would carry $4/5 = 80\%$.

## Card 15

- **Type:** comparison
- **Difficulty:** easy
- **Tags:** temperature-behaviour, absolute-zero, room-temperature
- **Source:** Energy Bands and Temperature Effects

**Front:**
Compare the covalent bonds, valence band, conduction band, and electrical behaviour of an intrinsic semiconductor at $0\text{ K}$ and at $300\text{ K}$.

**Hint:**
Think about whether thermal energy is available to break bonds and promote electrons across the gap.

**Solution:**
**Answer:** At $0\text{ K}$: all bonds are complete, the valence band is completely filled, the conduction band is completely empty, and the crystal is a perfect insulator. At $300\text{ K}$ and above: some bonds are thermally broken, the valence band is partially empty (holes), the conduction band is partially filled (free electrons), and the crystal is a poor conductor whose conductivity rises with $T$.

- At $0\text{ K}$ there is zero thermal energy to excite electrons across $\Delta E_g$.
- At $300\text{ K}$ only a tiny fraction of bonds break, so conduction is still poor.
- Trap: an intrinsic semiconductor is never a good conductor at ordinary temperatures; it is a poor conductor that improves as it is heated.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** silicon-germanium, band-gap, bond-breaking
- **Source:** Behaviour at Room Temperature (300 K) and Above

**Front:**
At room temperature, compare pure silicon and pure germanium in terms of band gap and the fraction of atoms that release an electron from the valence band to the conduction band.

**Hint:**
A smaller gap makes thermal excitation easier; recall the approximate fractions given in the lesson.

**Solution:**
**Answer:** Germanium has the smaller gap ($E_g = 0.7\text{ eV}$) and about $1$ in $10^9$ atoms releases an electron, whereas silicon has $E_g = 1.1\text{ eV}$ and only about $1$ in $10^{12}$ atoms releases an electron.

- From $n = A T^{3/2}\exp(-E_g/(2kT))$, a smaller $E_g$ makes the negative exponent smaller in magnitude.
- Therefore Ge has more thermally generated electron-hole pairs than Si at the same temperature.
- Trap: both values are tiny fractions; neither material is a good conductor at $300\text{ K}$.

## Card 17

- **Type:** diagram
- **Difficulty:** easy
- **Tags:** band-diagram, thermal-excitation, electron-hole-pairs
- **Source:** Behaviour at Room Temperature (300 K) and Above
- **Asset:** assets/intrinsic-semiconductor-bands.webp

**Front:**
In the band diagram of an intrinsic semiconductor above $0\text{ K}$, what do the occupied states in the conduction band and the empty states in the valence band represent, and how are their numbers related?

**Hint:**
Follow the arrow showing thermal excitation across the forbidden gap.

**Solution:**
**Answer:** Thermally excited electrons occupy states in the conduction band, and the equal number of empty states left behind in the valence band are holes; the two populations are equal ($n_e = n_h = n_i$).

- Thermal energy lifts valence electrons across the forbidden energy gap into the conduction band.
- Each promoted electron leaves exactly one hole in the valence band.
- Trap: the diagram shows excitation across the gap, not holes moving into the conduction band.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** temperature-coefficient, metal-vs-semiconductor, resistance
- **Source:** Example 1: Comparing Temperature Effects on a Metal and a Semiconductor

**Front:**
A platinum rod and a pure silicon rod are both heated. What happens to each resistance, and why?

**Hint:**
Compare the sign of the temperature coefficient of resistance for a metal and for a semiconductor.

**Solution:**
**Answer:** The platinum rod's resistance increases, while the pure silicon rod's resistance decreases.

- Platinum is a metallic conductor with $\alpha > 0$; heating increases lattice vibrations and collisions, so $\rho_\theta = \rho_0(1 + \alpha\theta)$ increases.
- Silicon is a semiconductor with $\alpha < 0$; heating breaks covalent bonds and exponentially increases $n_i$, so conductivity rises and resistance falls.
- Trap: "heating always increases resistance" is true for metals, not for intrinsic semiconductors.

## Card 19

- **Type:** trap
- **Difficulty:** medium
- **Tags:** current-addition, conventional-current, electric-field
- **Source:** Common Mistakes and JEE Traps

**Front:**
Under an external electric field, electrons and holes drift in opposite directions. Should their currents be added or subtracted to get the total current, and why?

**Hint:**
Consider the sign of each carrier's charge and the direction of conventional current each produces.

**Solution:**
**Answer:** The currents are added: $I = I_e + I_h$.

- Electrons are negative and drift opposite to $\vec{E}$, so their conventional current is along $\vec{E}$.
- Holes act as positive charges drifting along $\vec{E}$, so their conventional current is also along $\vec{E}$.
- Both contributions point the same way, so they add rather than cancel.
- Trap: opposite drift directions do not mean opposite conventional currents.

## Card 20

- **Type:** quiz
- **Difficulty:** easy
- **Tags:** quick-check, series-circuit, cooling
- **Source:** Quick Check (Try It Yourself)

**Front:**
A battery, an ammeter, a resistor $R$, and a pure semiconductor strip $S$ are connected in series. If the temperature of strip $S$ is reduced, what happens to the ammeter reading?

**Hint:**
Trace how cooling changes the number of thermally generated carriers and therefore the strip's resistance.

**Solution:**
**Answer:** The ammeter reading decreases.

- Lower temperature means fewer covalent bonds break, so the intrinsic carrier concentration $n_i$ drops.
- With fewer carriers, the resistance of strip $S$ increases.
- Total series resistance increases, so the current measured by the ammeter decreases.
- Trap: cooling a semiconductor increases its resistance, opposite to the behaviour of a metal.
