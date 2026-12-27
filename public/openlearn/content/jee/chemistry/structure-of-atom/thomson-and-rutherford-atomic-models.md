## Introduction

By the end of the nineteenth century, experiments with cathode rays and canal rays had shown that atoms are not indivisible spheres they contain negatively charged **electrons** and positively charged particles. This raised a fundamental question: how are these positive and negative charges arranged inside an atom? Answering this question is the foundation of all modern chemistry and physics, because the arrangement of charges inside an atom determines how elements react, emit light, and form molecules.

Think of trying to figure out what is inside a sealed gift box without opening it. You might first guess that the filling is spread evenly throughout the box like a sponge. Then, if you shoot tiny pellets through the box and notice that almost all of them fly straight through while a rare few bounce straight back, you would realize the box is mostly empty space with a tiny, rock-hard marble at the center. That is exactly how scientists progressed from **J. J. Thomson's model** to **Ernest Rutherford's nuclear model**.

**Prerequisites:** Before starting this lesson, you should be familiar with:
- Basic subatomic particles: electrons (charge $-e$) and protons (charge $+e$)
- Coulomb's law of electrostatic force and electrostatic potential energy
- Conservation of mechanical energy (kinetic energy converting into potential energy)

---

## Thomson Model of the Atom (1898)

Before any scattering experiments were performed, J. J. Thomson proposed the first detailed picture of how positive and negative charges sit inside an atom.

![Diagram of J. J. Thomson's plum pudding model showing negative electrons embedded in a positively charged sphere.](assets/thomson-plum-pudding.webp)
*Figure: Thomson's plum pudding model: negatively charged electrons embedded inside a uniformly distributed positively charged sphere.*

In **1898**, J. J. Thomson proposed that an atom has a **spherical shape** with a radius of approximately $10^{-10}\text{ m}$, in which the **positive charge is uniformly distributed** throughout the sphere. The negatively charged **electrons are embedded** inside this positive sphere in such a way as to give the most stable electrostatic arrangement.

To visualize this, Thomson's model is known by several everyday names:
- **Plum pudding model** (electrons are like plums scattered inside a positively charged pudding)
- **Raisin pudding model**
- **Watermelon model** (the red edible part represents the uniformly distributed positive charge, and the black seeds represent the embedded electrons)

An important assumption of this model is that the **mass of the atom is uniformly distributed** over the entire volume of the atom.

### Strengths and Limitations of Thomson's Model

- **What it explained:** It successfully accounted for the **overall electrical neutrality** of the atom, since the total negative charge of the embedded electrons balances the total positive charge of the sphere.
- **Where it failed:** It was **not consistent with the results of later experiments**, most notably Rutherford's $\alpha$-particle scattering experiment, which showed that positive charge and mass are not spread out uniformly.

---

## Rutherford's Alpha-Particle Scattering Experiment

To test how positive charge and mass are actually distributed inside an atom, Ernest Rutherford and his team fired tiny, high-energy positively charged projectiles at an ultra-thin sheet of metal.

![Comparison of expected alpha-particle paths through Thomson's atom versus observed large-angle deflections in Rutherford's gold foil experiment.](assets/rutherford-gold-foil.webp)
*Figure: Expected undeflected paths under Thomson's model (top) versus observed deflections from a concentrated positive nucleus in Rutherford's experiment (bottom).*

In this experiment, a radioactive source (radium, $\text{Ra}$) emitted a beam of **$\alpha$-particles** which are doubly ionized helium ions, $[_{2}^{4}\text{He}]^{2+}$ (carrying a charge of $+2e$ and a mass of $4\text{ amu}$). The beam was passed through a **slit in a lead plate** to form a narrow stream and directed at a **thin gold foil** (thickness $0.00001\text{ cm}$). A circular **zinc sulfide ($\text{ZnS}$) fluorescent screen** (photographic plate) surrounded the foil to detect the scattered $\alpha$-particles by producing tiny flashes of light where they struck.

### Experimental Observations

| Observation | Approximate Fraction of $\alpha$-Particles | What It Tells Us |
| :--- | :--- | :--- |
| Passed straight through the gold foil undeflected | Most of the $\alpha$-particles | Most of the space inside an atom is empty |
| Deflected by small angles | A small fraction | Positive charge occupies a very small region |
| Bounced back (deflected by nearly $180^\circ$) | Very few ($\sim 1$ in $20{,}000$) | Positive charge and mass are concentrated in a tiny, dense core |

### Conclusions from the Scattering Experiment

If Thomson's uniform-sphere model had been correct, the positive charge would have been too spread out to exert a strong repulsive force on the heavy, fast-moving $\alpha$-particles, and almost all of them would have passed straight through with negligible deflection. The fact that $\sim 1$ in $20{,}000$ particles bounced nearly straight back led Rutherford to a completely different picture of the atom:

1. **Most of the atom is empty space:** Because most $\alpha$-particles passed through undeflected, they encountered no significant obstacle.
2. **Existence of a dense, positively charged nucleus:** The large-angle deflections must be caused by an enormous electrostatic repulsive force. Therefore, the positive charge is not spread throughout the atom, but concentrated in a tiny central region that Rutherford named the **nucleus**.
3. **Relative size of atom vs. nucleus:** The volume occupied by the nucleus is negligibly small compared to the total volume of the atom. The **radius of an atom is about $10^{-10}\text{ m}$**, whereas the **radius of the nucleus is about $10^{-15}\text{ m}$** (roughly $100{,}000$ times smaller).
4. **Concentration of mass:** Almost all the mass of the atom is densely concentrated in this extremely small nucleus.

### Rutherford's Nuclear Model of the Atom

Combining these conclusions, Rutherford proposed the nuclear model:
- The positively charged **nucleus** sits at the center and contains almost all the mass of the atom.
- The nucleus is surrounded by **electrons** that revolve around it at very high speeds in circular paths called **orbits**.
- The electrons and the nucleus are held together by **electrostatic forces of attraction**.

![Rutherford's nuclear model showing a small central positive nucleus surrounded by orbiting electrons.](assets/rutherford-nuclear-atom.webp)
*Figure: Rutherford's nuclear model: electrons revolving around a tiny, dense, positively charged central nucleus.*

```mermaid
flowchart LR
    A["Beam of alpha-particles (+2e)"] --> B{"Hits thin gold foil"}
    B -->|"Most particles"| C["Pass straight through (Empty space)"]
    B -->|"Small fraction"| D["Small-angle deflection (Near nucleus)"]
    B -->|"~1 in 20,000"| E["~180° bounce-back (Head-on with dense positive nucleus)"]
```

---

## Distance of Closest Approach

How did Rutherford actually estimate the size of the nucleus without being able to see it? By firing an $\alpha$-particle directly toward a nucleus and finding how close it gets before electrostatic repulsion brings it to a momentary stop!

Imagine rolling a ball straight up a steep hill. As the ball climbs, it slows down its kinetic energy converts into potential energy until it stops for an instant at its highest point and rolls back down. Similarly, when a positively charged $\alpha$-particle (charge $q_1 = +2e$) moves head-on toward a positively charged nucleus (charge $q_2 = +Ze$, where $Z$ is the atomic number of the foil element), electrostatic repulsion slows it down. At the **distance of closest approach ($r$)**, the $\alpha$-particle momentarily comes to rest, and all of its initial kinetic energy ($\text{K.E.}$) has been converted into electrostatic potential energy.

### Step-by-Step Derivation

At the distance of closest approach $r$, conservation of energy gives:

$$
\text{Initial Kinetic Energy} = \text{Electrostatic Potential Energy at distance } r
$$

Using Coulomb's electrostatic potential energy formula for two point charges $q_1$ and $q_2$ separated by distance $r$:

$$
\text{K.E.} = \frac{1}{4\pi\varepsilon_0} \frac{q_1 q_2}{r}
$$

Here, the $\alpha$-particle has charge $q_1 = 2e$, and the target nucleus has charge $q_2 = Ze$. Substituting these values:

$$
\text{K.E.} = \frac{1}{4\pi\varepsilon_0} \frac{(2e)(Ze)}{r}
$$

where $\frac{1}{4\pi\varepsilon_0}$ is Coulomb's constant, equal to $9 \times 10^9\text{ N m}^2\text{ C}^{-2}$ (or $\text{kg m}^3\text{ s}^{-2}\text{ C}^{-2}$).

Solving for the distance of closest approach $r$:

$$
r = \frac{2Ze^2}{4\pi\varepsilon_0 (\text{K.E.})}
$$

Because the $\alpha$-particle turns around *outside* the nucleus (or right at its boundary), the distance of closest approach $r$ sets an **upper limit** on the radius of the nucleus the nuclear dimension cannot be greater than $r$.

Notice two key proportionalities from this formula when $\text{K.E.}$ is kept constant:
- For the same projectile ($\alpha$-particle), $r \propto Z$ (larger nuclear charge gives a larger distance of closest approach).
- For the same target nucleus ($Z$), $r \propto q_1$ (larger projectile charge gives a larger distance of closest approach; an uncharged particle like a neutron experiences no electrostatic repulsion).

---

## Drawbacks of the Rutherford Model

Even though Rutherford's model brilliantly explained the scattering experiment, it ran into a fatal contradiction with nineteenth-century physics and left several major questions unanswered.

### Instability Predicted by Maxwell's Electromagnetic Theory

According to **James Clerk Maxwell's electromagnetic theory**, any charged particle moving under acceleration must continuously emit electromagnetic radiation. An electron revolving in a circular orbit is constantly changing direction, which means it is continuously accelerating toward the center.

Therefore, an orbiting electron should continuously emit radiation. Because the energy carried away by this radiation comes from the electron's own motion, the electron would steadily lose energy, causing its orbit to shrink continuously until it spirals into the nucleus. Calculations show that this collapse should take only **$10^{-8}\text{ s}$**. Since real atoms are stable and do not collapse in $10^{-8}\text{ s}$, Rutherford's model **cannot explain the stability of an atom**.

### Other Major Limitations

- **Electronic arrangement:** It does not explain how electrons are arranged or distributed around the nucleus.
- **Nuclear stability:** It does not explain how the positively charged nucleus remains stable against the strong electrostatic repulsive forces between its positive charges.
- **Atomic spectrum:** It cannot explain the discrete line spectra emitted or absorbed by atoms (if the electron spiraled inward continuously, it would emit a continuous spectrum of radiation, not discrete lines).

---

## Worked Examples

### Example 1: Distance of Closest Approach for a $5.4\text{ MeV}$ $\alpha$-Particle Towards Gold

An $\alpha$-particle with a kinetic energy of $5.4\text{ MeV}$ is projected head-on toward a gold nucleus ($Z = 79$). Calculate the distance of closest approach. (Given: $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$, $\frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N m}^2\text{ C}^{-2}$.)

**Idea / Strategy:** Convert the kinetic energy from $\text{MeV}$ to joules, identify the charges $q_1 = 2e$ and $q_2 = 79e$, and substitute into the distance of closest approach formula $r = \frac{1}{4\pi\varepsilon_0} \frac{q_1 q_2}{\text{K.E.}}$.

**Step 1: Convert kinetic energy to joules.**

$$
\text{K.E.} = 5.4\text{ MeV} = 5.4 \times 10^6\text{ eV} = 5.4 \times 10^6 \times 1.6 \times 10^{-19}\text{ J}
$$

**Step 2: Set up the energy balance equation.**

$$
\text{K.E.} = \frac{1}{4\pi\varepsilon_0} \frac{q_1 q_2}{r}
$$

Substitute $q_1 = 2 \times 1.6 \times 10^{-19}\text{ C}$ and $q_2 = 79 \times 1.6 \times 10^{-19}\text{ C}$:

$$
5.4 \times 10^6 \times 1.6 \times 10^{-19} = 9 \times 10^9 \times \frac{(2 \times 1.6 \times 10^{-19})(79 \times 1.6 \times 10^{-19})}{r}
$$

**Step 3: Solve for $r$.**

$$
r = \frac{9 \times 10^9 \times 2 \times 79 \times (1.6 \times 10^{-19})^2}{5.4 \times 10^6 \times 1.6 \times 10^{-19}} = 4.21 \times 10^{-14}\text{ m}
$$

The distance of closest approach is **$4.21 \times 10^{-14}\text{ m}$**.

---

### Example 2: Comparing Distance of Closest Approach Across Target Nuclei ($\text{Na}$, $\text{Ca}$, $\text{Ag}$, $\text{Au}$)

An $\alpha$-particle is projected with the same kinetic energy in separate experiments toward the nuclei of $\text{Na}$ ($Z = 11$), $\text{Ca}$ ($Z = 20$), $\text{Ag}$ ($Z = 47$), and $\text{Au}$ ($Z = 79$). Compare the distances of closest approach and identify which nucleus gives the maximum distance.

**Idea / Strategy:** Since both the projectile ($\alpha$-particle, $q_1 = 2e$) and the initial kinetic energy ($\text{K.E.}$) are identical across all four experiments, look at how $r$ depends on the target's atomic number $Z$.

**Step 1: Write the proportionality from the closest-approach formula.**

$$
r = \frac{2Ze^2}{4\pi\varepsilon_0 (\text{K.E.})}
$$

Because $e$, $\varepsilon_0$, and $\text{K.E.}$ are constant:

$$
r \propto Z \text{ (charge on the target nucleus)}
$$

**Step 2: Rank the nuclei by atomic number $Z$.**

Comparing $Z = 11$ ($\text{Na}$), $Z = 20$ ($\text{Ca}$), $Z = 47$ ($\text{Ag}$), and $Z = 79$ ($\text{Au}$):

$$
\text{Na} < \text{Ca} < \text{Ag} < \text{Au}
$$

Therefore, the distance of closest approach is **maximum for $\text{Au}$ ($Z = 79$)**.

---

### Example 3: Comparing Minimum Closest Approach Among $\alpha$-Particle, Proton, Deuteron, and Neutron

An $\alpha$-particle ($\alpha$), a proton ($p$), a deuteron ($d$), and a neutron ($n$) are projected toward the same nucleus with the same kinetic energy in separate experiments. Compare their distances of closest approach and identify which one has the minimum value.

**Idea / Strategy:** Here, the target nucleus ($q_2 = Ze$) and the kinetic energy ($\text{K.E.}$) are the same in every experiment, while the projectile changes. Use the general closest-approach relation to see how $r$ depends on the projectile's charge $q_1$.

**Step 1: Identify the dependence on projectile charge $q_1$.**

$$
r = \frac{q_1 (Ze)}{4\pi\varepsilon_0 (\text{K.E.})} \implies r \propto q_1
$$

Notice that the mass of the projectile does not appear in this formula once $\text{K.E.}$ is fixed.

**Step 2: Compare the charges $q_1$ of the four particles.**

| Particle | Charge ($q_1$) | Relative Distance of Closest Approach |
| :--- | :--- | :--- |
| Neutron ($n$) | $0$ | $0$ (minimum; no electrostatic repulsion) |
| Proton ($p$) | $+e$ | Proportional to $1$ |
| Deuteron ($d$) | $+e$ | Proportional to $1$ |
| $\alpha$-particle ($\alpha$) | $+2e$ | Proportional to $2$ |

Since the **neutron ($n$)** has zero electric charge, it experiences no electrostatic repulsion from the nucleus and has the **minimum** distance of closest approach.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Atomic radius (Thomson & Rutherford) | $R_{\text{atom}} \approx 10^{-10}\text{ m}$ | Approximate radius of an atom in meters ($\text{m}$) |
| Nuclear radius (Rutherford) | $R_{\text{nucleus}} \approx 10^{-15}\text{ m}$ | Approximate radius of a nucleus in meters ($\text{m}$) |
| Energy balance at closest approach | $\text{K.E.} = \frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{r}$ | Initial kinetic energy equals electrostatic potential energy ($\text{J}$) |
| Distance of closest approach ($\alpha$-particle) | $r = \frac{2Ze^2}{4\pi\varepsilon_0(\text{K.E.})}$ | Minimum distance from target nucleus of atomic number $Z$ ($\text{m}$) |
| Coulomb's constant | $\frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N m}^2\text{ C}^{-2}$ | Electrostatic proportionality constant ($\text{N m}^2\text{ C}^{-2}$) |
| Electron collapse time (classical prediction) | $t \approx 10^{-8}\text{ s}$ | Predicted spiral collapse time under Maxwell's theory ($\text{s}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting to convert $\text{MeV}$ to joules:**
   - *Wrong:* Plugging $\text{K.E.} = 5.4$ directly into $r = \frac{2Ze^2}{4\pi\varepsilon_0(\text{K.E.})}$.
   - *Right:* Always convert $\text{MeV}$ to joules first: $1\text{ MeV} = 10^6\text{ eV} = 1.6 \times 10^{-13}\text{ J}$.

2. **Thinking heavier projectiles get closer at the same $\text{K.E.}$:**
   - *Wrong:* Assuming a deuteron ($2\text{ amu}$) has a different closest approach than a proton ($1\text{ amu}$) when both have the same kinetic energy.
   - *Right:* At fixed $\text{K.E.}$, $r \propto q_1$, not mass. Proton and deuteron both carry charge $+e$, so they have the same distance of closest approach at equal $\text{K.E.}$

3. **Confusing atomic radius with nuclear radius:**
   - *Wrong:* Treating the nucleus as roughly $1/10$ the size of the atom.
   - *Right:* Atomic radius is $\sim 10^{-10}\text{ m}$ while nuclear radius is $\sim 10^{-15}\text{ m}$ five orders of magnitude ($10^5$ times) smaller.

---

## Quick Check (Try It Yourself)

**Question 1:** According to Thomson's model of the atom, which property of the atom is successfully explained, and why did the model fail?

<details>
<summary>Show Answer & Explanation</summary>

Thomson's model successfully explained the **overall electrical neutrality** of the atom because the negative charge of the embedded electrons balances the uniformly distributed positive sphere. However, it failed because later experiments (such as Rutherford's $\alpha$-particle scattering experiment) showed that positive charge and mass are not uniformly spread throughout the atom, but concentrated in a tiny, dense nucleus.

</details>

**Question 2:** In Rutherford's scattering experiment, an $\alpha$-particle of kinetic energy $7.7\text{ MeV}$ is scattered through $180^\circ$ by a gold nucleus ($Z = 79$). Calculate the distance of closest approach $r_0$. (Use $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$.)

<details>
<summary>Show Answer & Explanation</summary>

Convert the kinetic energy into joules:

$$
\text{K.E.} = 7.7 \times 10^6 \times 1.6 \times 10^{-19}\text{ J} = 1.23 \times 10^{-12}\text{ J}
$$

Using $r_0 = \frac{1}{4\pi\varepsilon_0} \frac{q_1 q_2}{\text{K.E.}}$ with $q_1 = 2e$ and $q_2 = 79e$:

$$
r_0 = \frac{9 \times 10^9 \times 2 \times 79 \times (1.6 \times 10^{-19})^2}{1.23 \times 10^{-12}} = 3 \times 10^{-14}\text{ m}
$$

This shows that the nuclear dimension of gold cannot be greater than $3 \times 10^{-14}\text{ m}$.

</details>

**Question 3:** Why does Maxwell's electromagnetic theory predict that Rutherford's atom should collapse in about $10^{-8}\text{ s}$?

<details>
<summary>Show Answer & Explanation</summary>

According to Maxwell's electromagnetic theory, an accelerated charged particle must emit electromagnetic radiation. Since an electron revolving in a circular orbit is continuously accelerating, it should continuously radiate energy, causing its orbit to shrink until it spirals into the nucleus in about $10^{-8}\text{ s}$.

</details>

