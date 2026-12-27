# Nuclear Motion, Reduced Mass, and Atomic Collisions

## Introduction

In the basic Bohr model, we pretend the atomic nucleus is bolted to the floor infinitely heavy and completely motionless while the electron orbits around it. For a heavy atom like uranium, that approximation is very close to the truth. But for a light atom like hydrogen, or an exotic pair like an electron and a positron, the nucleus is not infinitely massive compared to its partner. Both particles actually wobble and orbit around their shared **centre of mass**.

Think of two ice skaters holding hands and spinning around each other. If one skater is an adult and the other is a small child, the adult barely moves in a tiny circle while the child swings in a wide arc. If both skaters have the same weight, they trace identical circles around the exact midpoint between them. Atoms behave the exact same way. Accounting for this shared motion slightly shifts every energy level and spectral wavelength and in precision spectroscopy, that tiny shift is crucial.

In the second half of this lesson, we look at what happens when atoms *exchange* energy with the outside world: through **atomic collisions** (where classical momentum conservation meets quantum energy jumps) and **atomic recoil** (when an atom kicks backward as it fires off a photon).

**Prerequisites:** You should already be comfortable with the standard Bohr model for hydrogen-like atoms ($r_n \propto n^2/Z$, $E_n = -13.6\,Z^2/n^2\text{ eV}$), conservation of linear and angular momentum, and basic elastic/inelastic collisions.

---

## Effect of Nuclear Motion and Reduced Mass

### Why Both Particles Must Share the Same Angular Velocity

Consider a nucleus of mass $M$ and charge $+Ze$, and an electron of mass $m$ and charge $-e$, separated by a distance $r$. Because the electrostatic attraction is an internal force, the **centre of mass (CM)** of the system remains stationary (or moves at constant velocity), while both the nucleus and the electron revolve in circular orbits about the CM.

![Diagram of two masses m1 and m2 with position vectors x1 and x2, center-of-mass vector R_cm, and relative vector r](assets/two-body-center-of-mass.webp)
*Figure: Two-body coordinate diagram showing masses m1 and m2, their center of mass located by vector R_cm, and the relative separation vector r between them.*

Let $r_1$ be the distance of the nucleus from the CM, and $r_2$ be the distance of the electron from the CM. For the separation $r = r_1 + r_2$ to remain constant in a given energy level, both particles must stay on opposite sides of the CM at all times. That means they must revolve with the **same angular velocity** $\omega$, even though their linear speeds ($v_1 = r_1\omega$ and $v_2 = r_2\omega$) are different.

By the definition of the centre of mass:

$$
Mr_1 = mr_2 \quad \text{and} \quad r_1 + r_2 = r
$$

Solving these two equations together gives the individual orbital radii in terms of the separation $r$:

$$
r_1 = \frac{mr}{M + m}, \qquad r_2 = \frac{Mr}{M + m}
$$

### Deriving the Reduced Mass ($\mu$)

Let's apply Newton's second law to the electron. The radially inward centripetal force needed for its circular motion of radius $r_2$ is provided by the electrostatic attraction between $+Ze$ and $-e$ at separation $r$:

![Reduced mass equivalent](content/jee/physics/center-of-mass-momentum-and-collision/assets/two-body-reduced-mass.webp)
*Figure: Reduced mass equivalent*

$$
mr_2\omega^2 = \frac{1}{4\pi\varepsilon_0}\frac{Ze^2}{r^2}
$$

Substitute $r_2 = \frac{Mr}{M + m}$ into the left-hand side:

$$
m\left(\frac{Mr}{M + m}\right)\omega^2 = \frac{1}{4\pi\varepsilon_0}\frac{Ze^2}{r^2}
$$

Rearranging gives:

$$
\left(\frac{Mm}{M + m}\right)r^3\omega^2 = \frac{Ze^2}{4\pi\varepsilon_0}
$$

The mass combination $\frac{Mm}{M + m}$ appears so often in two-body physics that we give it its own name: the **reduced mass** $\mu$:

$$
\mu = \frac{Mm}{M + m}
$$

With this definition, the force equation simplifies cleanly to:

$$
\mu r^3 \omega^2 = \frac{Ze^2}{4\pi\varepsilon_0}
$$

Now let's check the total **moment of inertia** $I$ of the atom about the centre of mass:

$$
I = Mr_1^2 + mr_2^2 = M\left(\frac{mr}{M+m}\right)^2 + m\left(\frac{Mr}{M+m}\right)^2 = \frac{Mm(m + M)}{(M + m)^2}r^2 = \mu r^2
$$

According to Bohr's quantization condition, the total angular momentum of the atom about the CM is quantized in integer multiples of $\frac{h}{2\pi}$:

$$
I\omega = \frac{nh}{2\pi} \implies \mu r^2 \omega = \frac{nh}{2\pi}
$$

Notice something remarkable: both the force equation and the quantization equation look **identical** to the fixed-nucleus Bohr model, except that the electron mass $m$ has been replaced everywhere by the reduced mass $\mu$!

### Modified Bohr Formulas

Solving $\mu r^3 \omega^2 = \frac{Ze^2}{4\pi\varepsilon_0}$ and $\mu r^2 \omega = \frac{nh}{2\pi}$ simultaneously yields the exact modified formulas for radius, kinetic energy, potential energy, and total energy.

**1. Orbital Radius ($r$):**

From the quantization rule, $\omega = \frac{nh}{2\pi \mu r^2}$. Substituting this into $\mu r^3 \omega^2 = \frac{Ze^2}{4\pi\varepsilon_0}$ gives:

$$
r = \frac{\varepsilon_0 n^2 h^2}{\pi \mu e^2 Z}
$$

In terms of the standard Bohr radius $a_0 = \frac{\varepsilon_0 h^2}{\pi m e^2} = 0.529\text{ \AA}$, this becomes:

$$
r = (0.529\text{ \AA})\left(\frac{n^2}{Z}\right)\left(\frac{m}{\mu}\right)
$$

Because $\mu < m$, the factor $m/\mu > 1$, so the separation $r$ is slightly *larger* than in the fixed-nucleus model.

**2. Kinetic Energy ($K$) and Potential Energy ($U$):**

The total kinetic energy of the two-body system about the CM is:

$$
K = \frac{1}{2}I\omega^2 = \frac{1}{2}\mu r^2 \omega^2 = \frac{1}{2}\mu v_{\text{rel}}^2
$$

where $v_{\text{rel}} = r\omega$ is the speed of the electron with respect to the nucleus. Using $\omega^2 = \frac{Ze^2}{4\pi\varepsilon_0 \mu r^3}$, we obtain:

$$
K = \frac{Ze^2}{8\pi\varepsilon_0 r} = \frac{Z^2 e^4 \mu}{8\varepsilon_0^2 n^2 h^2}
$$

The electrostatic potential energy (taking infinity as zero) is:

$$
U = -\frac{Ze^2}{4\pi\varepsilon_0 r} = -\frac{Z^2 e^4 \mu}{4\varepsilon_0^2 n^2 h^2}
$$

**3. Total Energy ($E_n$):**

Adding $K$ and $U$ together:

$$
E_n = K + U = -\frac{Z^2 e^4 \mu}{8\varepsilon_0^2 n^2 h^2}
$$

Writing this in terms of the fixed-nucleus hydrogen ground-state energy ($-13.6\text{ eV}$):

$$
E_n = -(13.6\text{ eV})\left(\frac{Z^2}{n^2}\right)\left(\frac{\mu}{m}\right)
$$

In short: whenever nuclear motion is included, simply **replace $m$ with $\mu$** in all energy formulas and **divide radius by $\mu/m$**.

| Property | Fixed Nucleus ($M \to \infty$) | Moving Nucleus (Finite $M$) |
| :--- | :--- | :--- |
| Reduced mass | $\mu = m$ | $\mu = \frac{Mm}{M+m} < m$ |
| Orbit radius $r_n$ | $(0.529\text{ \AA})\frac{n^2}{Z}$ | $(0.529\text{ \AA})\frac{n^2}{Z}\left(\frac{m}{\mu}\right)$ |
| Energy level $E_n$ | $-(13.6\text{ eV})\frac{Z^2}{n^2}$ | $-(13.6\text{ eV})\frac{Z^2}{n^2}\left(\frac{\mu}{m}\right)$ |
| Spectral wavelength $\lambda$ | $\lambda_n$ | $\lambda'_n = \lambda_n \left(\frac{m}{\mu}\right)$ |

---

## Atomic Collisions: Classical Mechanics Meets Quantum Jumps

When a moving particle (such as a neutron or another atom) collides head-on with a stationary atom in its ground state, two sets of rules must be satisfied **at the same time**:

![Energy level diagram of hydrogen plotting energy E against principal quantum number n](content/jee/chemistry/structure-of-atom/assets/hydrogen-energy-levels.webp)
*Figure: Energy level diagram of the hydrogen atom with vertical axes for energy E (starting at -13.6 eV in the ground state) and principal quantum number n, showing excited states converging toward the ionization limit.*

1. **Classical (Newtonian) Mechanics:** Linear momentum is always conserved, and mechanical energy loss $\Delta E$ can range anywhere from $0$ (a completely **elastic** collision) up to a maximum value $\Delta E_{\max}$ (a **perfectly inelastic** collision where both bodies stick and move together with a common velocity).
2. **Quantum Mechanics:** An atom in its ground state cannot absorb arbitrary amounts of energy. Its internal energy can only jump to discrete excited levels or ionize. Therefore, the energy absorbed by the atom ($\Delta E$) can only take specific discrete values!

For a **hydrogen atom** initially in its ground state ($n = 1$, $E_1 = -13.6\text{ eV}$), the allowed energy losses are:

$$
\Delta E \in \{0,\; 10.2\text{ eV},\; 12.09\text{ eV},\; 12.75\text{ eV},\; \dots,\; 13.6\text{ eV}\}
$$

Here, $10.2\text{ eV}$ corresponds to $n = 1 \to 2$, $12.09\text{ eV}$ to $n = 1 \to 3$, and $13.6\text{ eV}$ to ionization ($n = 1 \to \infty$). Any loss $\Delta E \ge 13.6\text{ eV}$ is also possible via ionization, where the excess above $13.6\text{ eV}$ becomes the kinetic energy of the freed electron.

A collision can only happen at a value of $\Delta E$ that belongs to **both** the classical interval $[0, \Delta E_{\max}]$ and the quantum set $\{0, 10.2\text{ eV}, 12.09\text{ eV}, \dots\}$.

```mermaid
flowchart TD
    A["Find classical range: 0 to Delta E_max (from momentum conservation)"] --> B["List quantum allowed jumps: 0, Delta E_1, Delta E_2, ..."]
    B --> C{"Any common non-zero value?"}
    C -- "No (only 0 is common)" --> D["Purely Elastic Collision"]
    C -- "Yes, Delta E < Delta E_max" --> E["Partially Inelastic Collision (or Elastic if Delta E = 0)"]
    C -- "Yes, Delta E = Delta E_max" --> F["Perfectly Inelastic Collision possible"]
```

### Head-On Collision of Equal Masses (Neutron + H Atom)

Suppose a neutron of mass $m$ and initial kinetic energy $K$ (speed $v_0$) collides head-on with a stationary hydrogen atom of mass $m$ in its ground state.

- **Minimum loss:** $\Delta E_{\min} = 0$ (elastic collision).
- **Maximum loss:** Occurs in a perfectly inelastic collision where both move together at common speed $v_f$. By conservation of linear momentum:

$$
mv_0 = 2mv_f \implies v_f = \frac{v_0}{2}
$$

The final kinetic energy is:

$$
K_f = \frac{1}{2}(2m)v_f^2 = \frac{1}{2}(2m)\left(\frac{v_0}{2}\right)^2 = \frac{1}{2}\left(\frac{1}{2}mv_0^2\right) = \frac{K}{2}
$$

Therefore, the maximum kinetic energy that can be converted into internal excitation is:

$$
\Delta E_{\max} = K - \frac{K}{2} = \frac{K}{2}
$$

So classically, $\Delta E \in \left[0, \frac{K}{2}\right]$. Comparing this interval with the hydrogen quantum set $\{0, 10.2\text{ eV}, 12.09\text{ eV}, \dots, 13.6\text{ eV}\}$ tells us every possible outcome of the collision!

---

## Recoil of an Atom on Photon Emission

Suppose a hydrogen atom is in its first excited state ($n = 2$) and drops to the ground state ($n = 1$), releasing $\Delta E = 10.2\text{ eV}$ of energy as a photon.

![Bohr model diagram of an electron transitioning to a lower orbital shell and emitting a photon](assets/bohr-photon-emission.webp)
*Figure: Bohr model schematic illustrating an electron dropping from a higher energy orbit to a lower orbit while releasing a photon that carries momentum away from the atom.*

### Case 1: Fixed Atom

If the atom is held fixed in place, it cannot acquire any kinetic energy. All $10.2\text{ eV}$ goes into the emitted photon:

$$
\frac{hc}{\lambda} = 10.2\text{ eV}
$$

### Case 2: Free-to-Move Atom

If the atom is free to move in space (initially at rest), emitting a photon forward gives the photon a momentum $p_{\text{photon}} = \frac{h}{\lambda'}$. Because there are no external forces, total linear momentum must remain zero so the atom must **recoil** backward with some speed $v$.

By **conservation of linear momentum**:

$$
mv = \frac{h}{\lambda'}
$$

where $m$ is the mass of the hydrogen atom and $\lambda'$ is the actual wavelength of the emitted photon.

By **conservation of energy**:

$$
\frac{1}{2}mv^2 + \frac{hc}{\lambda'} = 10.2\text{ eV}
$$

Notice that the atom's mass $m$ is huge compared to the photon's equivalent mass ($h/c\lambda'$). Because the recoil kinetic energy $\frac{1}{2}mv^2$ is tiny compared to $10.2\text{ eV}$, we can safely neglect $\frac{1}{2}mv^2$ in the energy equation:

$$
\frac{hc}{\lambda'} \approx 10.2\text{ eV} \implies \frac{h}{\lambda'} \approx \frac{10.2\text{ eV}}{c}
$$

Substituting this into the momentum conservation equation gives the recoil speed of the atom:

$$
mv = \frac{10.2\text{ eV}}{c} \implies v = \frac{10.2\text{ eV}}{mc}
$$

(In compact symbolic form as written in standard texts, $v = \frac{10.2}{cm}$, where $10.2$ is in $\text{eV}$ and must be converted to Joules $10.2 \times 1.6 \times 10^{-19}\text{ J}$ when computing the numerical speed in $\text{m/s}$.)

---

## Worked Examples

### Example 1 (Easy): Positronium Energy Levels and $H_\alpha$ Wavelength

A **positronium** "atom" consists of an electron and a positron (each of mass $m$ and charge magnitude $e$) orbiting their common centre of mass.
1. Compare the spectral wavelengths of positronium with those of ordinary hydrogen.
2. Calculate the first three energy levels of positronium.
3. Find the wavelength of the $H_\alpha$ line ($3 \to 2$ transition) of positronium.

![Positronium orbit](assets/positronium-orbit.webp)
*Figure: Positronium orbit*

**Idea / Strategy:** Both particles have equal mass $m$, so compute the reduced mass $\mu = \frac{mm}{m+m} = \frac{m}{2}$ and scale the ordinary hydrogen energy levels by $\frac{\mu}{m}$.

**Solution:**

**Part 1:**
Since both the electron and positron have mass $m$, the reduced mass is:

$$
\mu = \frac{m \cdot m}{m + m} = \frac{m^2}{2m} = \frac{m}{2}
$$

Because $E_n \propto \mu$ (with $Z = 1$), the ratio of positronium energy levels $E'_n$ to ordinary hydrogen energy levels $E_n$ is:

$$
\frac{E'_n}{E_n} = \frac{\mu}{m} = \frac{1}{2}
$$

The energy of every level is halved, so the energy difference $\Delta E$ between any two levels is also halved. Since $\lambda = \frac{hc}{\Delta E}$, the wavelength of every spectral line doubles:

$$
\lambda'_n = 2\lambda_n
$$

**Part 2:**
For positronium, $E'_n = \frac{1}{2}\left(-\frac{13.6}{n^2}\text{ eV}\right) = -\frac{6.8}{n^2}\text{ eV}$.

- For $n = 1$: $E'_1 = -\frac{6.8}{1^2} = -6.8\text{ eV}$
- For $n = 2$: $E'_2 = -\frac{6.8}{2^2} = -1.70\text{ eV}$
- For $n = 3$: $E'_3 = -\frac{6.8}{3^2} \approx -0.76\text{ eV}$

**Part 3:**
For the $H_\alpha$ ($3 \to 2$) transition:

$$
\Delta E(3 \to 2) = E'_3 - E'_2 = -0.76 - (-1.70) = 0.94\text{ eV}
$$

Using $hc \approx 12400\text{ eV}\cdot\text{\AA}$:

$$
\lambda = \frac{12400}{0.94}\text{ \AA} \approx 13191\text{ \AA}
$$

*(Note: Using the unrounded value $\Delta E = 6.8\left(\frac{1}{4} - \frac{1}{9}\right) = 0.9444\text{ eV}$ gives $\lambda = \frac{12400}{0.9444} \approx 13130\text{ \AA}$, which is exactly twice the hydrogen $H_\alpha$ wavelength of $6563\text{ \AA}$.)*

---

### Example 2 (Medium): Classifying Neutron-Hydrogen Collisions

A neutron collides head-on with a hydrogen atom initially at rest in its ground state. Determine the possible types of collision (elastic, inelastic, or perfectly inelastic) if the initial kinetic energy $K$ of the neutron is:
(a) $14\text{ eV}$
(b) $20.4\text{ eV}$
(c) $22\text{ eV}$
(d) $24.18\text{ eV}$

**Idea / Strategy:** For equal masses, classical mechanics allows $\Delta E \in [0, K/2]$, while quantum mechanics allows $\Delta E \in \{0, 10.2\text{ eV}, 12.09\text{ eV}, \dots, 13.6\text{ eV}\}$. Find the intersection of these two sets for each value of $K$.

**Solution:**

**(a) $K = 14\text{ eV}$:**
- Classical range: $\Delta E \in [0, 7\text{ eV}]$.
- Quantum set: $\{0, 10.2\text{ eV}, 12.09\text{ eV}, \dots\}$.
- Common values: only $\Delta E = 0$.
- **Result:** Purely **elastic collision** (the neutron and H atom simply exchange speeds).

**(b) $K = 20.4\text{ eV}$:**
- Classical range: $\Delta E \in [0, 10.2\text{ eV}]$.
- Common values: $\Delta E = 0$ and $\Delta E = 10.2\text{ eV}$ (which equals $\Delta E_{\max}$).
- **Result:** Can be **elastic** ($\Delta E = 0$) or **perfectly inelastic** ($\Delta E = 10.2\text{ eV}$).

**(c) $K = 22\text{ eV}$:**
- Classical range: $\Delta E \in [0, 11\text{ eV}]$.
- Common values: $\Delta E = 0$ and $\Delta E = 10.2\text{ eV}$ (note that $10.2\text{ eV} < 11\text{ eV}$, so it is not the maximum possible loss).
- **Result:** Can be **elastic** ($\Delta E = 0$) or **inelastic** ($\Delta E = 10.2\text{ eV}$).

**(d) $K = 24.18\text{ eV}$:**
- Classical range: $\Delta E \in [0, 12.09\text{ eV}]$.
- Common values: $\Delta E = 0$, $\Delta E = 10.2\text{ eV}$, and $\Delta E = 12.09\text{ eV}$ (which equals $\Delta E_{\max}$).
- **Result:** Can be **elastic** ($\Delta E = 0$), **inelastic** ($\Delta E = 10.2\text{ eV}$), or **perfectly inelastic** ($\Delta E = 12.09\text{ eV}$).

---

### Example 3 (Medium): Moving Hydrogen Atom Colliding with a Stationary Hydrogen Atom

A moving hydrogen atom makes a head-on collision with a stationary hydrogen atom. Before the collision, both atoms are in the ground state, and after the collision they move together as a single combined mass. Find the minimum kinetic energy $K$ of the moving hydrogen atom so that one of the atoms reaches an excited state.

**Idea / Strategy:** Because the two atoms move together after the collision, this is a perfectly inelastic collision. Apply conservation of linear momentum to relate initial kinetic energy $K$ to final kinetic energy $K'$, then use energy conservation to find $\Delta E$.

**Solution:**

Let $K$ be the initial kinetic energy of the moving hydrogen atom (mass $m$), and $K'$ be the kinetic energy of the combined mass ($2m$) after the collision.

By conservation of linear momentum ($p = p'$):

$$
\sqrt{2Km} = \sqrt{2K'(2m)}
$$

Squaring both sides and cancelling $2m$:

$$
K = 2K' \implies K' = \frac{K}{2}
$$

By conservation of energy:

$$
K = K' + \Delta E \implies \Delta E = K - \frac{K}{2} = \frac{K}{2}
$$

For one of the hydrogen atoms to reach at least the first excited state ($n = 2$), the absorbed energy must satisfy $\Delta E \ge 10.2\text{ eV}$:

$$
\frac{K}{2} \ge 10.2\text{ eV} \implies K \ge 20.4\text{ eV}
$$

Thus, the minimum kinetic energy of the moving hydrogen atom is **$20.4\text{ eV}$**.

---

### Example 4 (JEE Level): Neutron Colliding with a Stationary $\text{He}^+$ Ion

A $\text{He}^+$ ion (mass $4m$) is at rest in its ground state. A neutron (mass $m$) with initial kinetic energy $K$ collides head-on with the $\text{He}^+$ ion. Find the minimum value of $K$ so that an inelastic collision can occur.

**Idea / Strategy:** Unlike the equal-mass case, here the target is 4 times heavier than the projectile. Use momentum conservation for a perfectly inelastic collision to find the maximum fractional energy loss $\Delta E_{\max}$, then set $\Delta E_{\max}$ equal to the first excitation energy of $\text{He}^+$.

**Solution:**

For $\text{He}^+$ ($Z = 2$), the energy levels are $E_n = -\frac{Z^2}{n^2}(13.6\text{ eV}) = -\frac{54.4}{n^2}\text{ eV}$.

- Ground state ($n = 1$): $E_1 = -54.4\text{ eV}$
- First excited state ($n = 2$): $E_2 = -\frac{54.4}{4} = -13.6\text{ eV}$

So the minimum excitation energy for $\text{He}^+$ is:

$$
\Delta E_{\text{quantum, min}} = E_2 - E_1 = 40.8\text{ eV}
$$

The allowed quantum losses are $\{0,\; 40.8\text{ eV},\; 48.3\text{ eV},\; \dots,\; 54.4\text{ eV}\}$.

Now apply Newtonian mechanics. Let $v_0$ be the initial speed of the neutron and $v_f$ be the common speed after a perfectly inelastic collision. By conservation of linear momentum:

$$
mv_0 = (m + 4m)v_f \implies v_f = \frac{v_0}{5}
$$

The final kinetic energy of the system is:

$$
K_f = \frac{1}{2}(5m)v_f^2 = \frac{1}{2}(5m)\left(\frac{v_0}{5}\right)^2 = \frac{1}{5}\left(\frac{1}{2}mv_0^2\right) = \frac{K}{5}
$$

Hence, the maximum energy loss is:

$$
\Delta E_{\max} = K - \frac{K}{5} = \frac{4K}{5}
$$

For an inelastic collision to be possible, the classical range $\left[0, \frac{4K}{5}\right]$ must overlap with at least the first non-zero quantum jump ($40.8\text{ eV}$):

$$
\frac{4K}{5} \ge 40.8\text{ eV} \implies K \ge \frac{5 \times 40.8}{4} = 51\text{ eV}
$$

Therefore, the minimum kinetic energy of the neutron is **$51\text{ eV}$**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Reduced mass | $\mu = \frac{Mm}{M+m}$ | Effective mass for two-body CM motion |
| CM orbital radii | $r_1 = \frac{mr}{M+m},\; r_2 = \frac{Mr}{M+m}$ | Distances of nucleus ($M$) and electron ($m$) from CM |
| Moment of inertia | $I = \mu r^2$ | About the centre of mass |
| Bohr quantization | $\mu r^2 \omega = \frac{nh}{2\pi}$ | Same angular velocity $\omega$ for both particles |
| Modified radius | $r = (0.529\text{ \AA})\left(\frac{n^2}{Z}\right)\left(\frac{m}{\mu}\right)$ | Larger than fixed-nucleus radius since $\mu < m$ |
| Modified kinetic energy | $K = \frac{Z^2 e^4 \mu}{8\varepsilon_0^2 n^2 h^2}$ | Total KE of nucleus + electron about CM |
| Modified potential energy | $U = -\frac{Z^2 e^4 \mu}{4\varepsilon_0^2 n^2 h^2}$ | Electrostatic PE ($U = -2K$) |
| Modified total energy | $E_n = -(13.6\text{ eV})\left(\frac{Z^2}{n^2}\right)\left(\frac{\mu}{m}\right)$ | Less negative than fixed-nucleus energy |
| Max collision loss (equal $m$) | $\Delta E_{\max} = \frac{K}{2}$ | Minimum $K$ to excite H atom is $20.4\text{ eV}$ |
| Photon emission recoil speed | $v = \frac{\Delta E}{mc} = \frac{10.2\text{ eV}}{mc}$ | For H atom ($2 \to 1$), neglecting $\frac{1}{2}mv^2$ in energy |

---

## Common Mistakes and JEE Traps

1. **Assuming $10.2\text{ eV}$ kinetic energy is enough to excite a hydrogen atom in a collision:**
   - **Wrong:** "A neutron with $K = 12\text{ eV}$ can excite a stationary H atom because $12\text{ eV} > 10.2\text{ eV}$."
   - **Right:** Momentum conservation forbids converting all of $K$ into internal energy when the target is free to move. For equal masses, at most $K/2$ is available, so you need $K \ge 20.4\text{ eV}$ (unlike a *photon* of $10.2\text{ eV}$, which has negligible momentum and can be completely absorbed).

2. **Thinking the reduced mass factor multiplies the radius the same way it multiplies energy:**
   - **Wrong:** Writing $r_n \propto \mu/m$ just like $E_n \propto \mu/m$.
   - **Right:** Radius is *inversely* proportional to mass, so $r_n \propto m/\mu$. For positronium ($\mu = m/2$), energies are **halved** ($E'_n = E_n/2$), while radii and wavelengths are **doubled** ($r'_n = 2r_n$, $\lambda'_n = 2\lambda_n$).

3. **Using $\frac{1}{2}mv^2 = 10.2\text{ eV}$ for atomic recoil on photon emission:**
   - **Wrong:** Equating the atom's recoil kinetic energy to the transition energy $\Delta E$.
   - **Right:** Almost all of the $10.2\text{ eV}$ goes to the photon ($\frac{hc}{\lambda'} \approx 10.2\text{ eV}$). The atom's recoil speed comes from **momentum conservation**: $mv = \frac{h}{\lambda'} \approx \frac{10.2\text{ eV}}{c}$.

---

## Quick Check (Try It Yourself)

1. **Positronium Radius:** What is the radius of the first Bohr orbit ($n = 1$) of a positronium atom in terms of the ordinary hydrogen Bohr radius $a_0$?

<details>
<summary>Show Answer & Explanation</summary>

The radius of the first Bohr orbit of positronium is **$2a_0$** (or $1.058\text{ \AA}$).

Since $r = (0.529\text{ \AA})\left(\frac{n^2}{Z}\right)\left(\frac{m}{\mu}\right)$ and $\mu = \frac{m}{2}$ for positronium with $n = 1, Z = 1$:

$$
r_1 = a_0 \left(\frac{m}{m/2}\right) = 2a_0
$$

</details>

2. **Collision Threshold:** A neutron with kinetic energy $18\text{ eV}$ collides head-on with a stationary hydrogen atom in its ground state. Can the hydrogen atom be excited?

<details>
<summary>Show Answer & Explanation</summary>

**No**, the hydrogen atom cannot be excited; the collision must be purely elastic.

For equal masses, the maximum classically available energy loss is:

$$
\Delta E_{\max} = \frac{K}{2} = \frac{18\text{ eV}}{2} = 9\text{ eV}
$$

Since the minimum excitation energy of hydrogen is $10.2\text{ eV}$ and $9\text{ eV} < 10.2\text{ eV}$, no excitation can occur.

</details>

3. **Deuterium vs. Hydrogen:** A deuterium nucleus has mass $M_D \approx 2M_H$, where $M_H$ is the proton mass. Which atom has a slightly larger ionization energy: hydrogen or deuterium?

<details>
<summary>Show Answer & Explanation</summary>

**Deuterium** has a slightly larger ionization energy.

The reduced mass is $\mu = \frac{Mm}{M + m} = \frac{m}{1 + m/M}$. Since $M_D > M_H$, we have $\mu_D > \mu_H$. Because $E_n \propto \mu$, the ground-state energy is slightly more negative for deuterium, making its ionization energy slightly larger.

</details>

