---
deckId: "jee-physics-electrostatics-electrostatic-potential-energy-and-self-energy-deck-01"
lessonId: "jee-physics-electrostatics-electrostatic-potential-energy-and-self-energy"
title: "Electrostatic Potential Energy and Self Energy"
subject: "Physics"
chapter: "Electrostatics"
description: "Comprehensive flashcards covering electrostatic potential energy, point charges, multi-charge systems, self-energy of shells and solid spheres, energy density, and field energy."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** potential-energy, conservative-force, electrostatics
- **Source:** Work Done by Electrostatic Force and Potential Energy

**Front:** What is electrostatic potential energy in a system of charges, and why is it defined in terms of conservative forces?
**Hint:** Think about what happens when you push like charges together or pull opposite charges apart, and how path independence relates to energy storage.
**Solution:** **Answer:** 1. Electrostatic potential energy ($U$) is the energy stored in a system of charges due to their relative positions under conservative electrostatic forces. 2. Because the electrostatic force is conservative, the work done by the force depends only on initial and final states, allowing a unique potential energy function to be defined such that $\Delta U = -W_{\text{int, cons}}$.

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** self-energy, continuous-charge, electrostatics
- **Source:** Self-Energy of Continuous Charge Distributions

**Front:** What is the physical meaning of "self-energy" in a continuous charge distribution like a charged shell or solid sphere?
**Hint:** Consider how individual point charges cannot have a well-defined self-energy ($r \to 0$), whereas extended distributions require work to assemble.
**Solution:** **Answer:** 1. Self-energy is the total electrostatic potential energy required to assemble a continuous charge distribution by bringing infinitesimal charge increments from infinity to their final positions. 2. It represents the intrinsic potential energy stored in the electric field created by the charge distribution itself.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** energy-density, electric-field, electrostatics
- **Source:** Energy Density in an Electric Field

**Front:** What is electrostatic energy density $u$ in an electric field, and what does it indicate about where energy is stored?
**Hint:** Think about spatial distribution of energy per unit volume in regions where the electric field is non-zero.
**Solution:** **Answer:** 1. Energy density ($u$) is the electrostatic potential energy stored per unit volume at any point in space where an electric field exists: $u = \frac{dU}{dV}$. 2. It indicates that electrostatic potential energy can be conceptualized as being stored directly in the electric field itself throughout space rather than just in the charges.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** potential-energy, point-charges, formula
- **Source:** Potential Energy of Two Point Charges

**Front:** Write the formula for the electrostatic potential energy of two point charges $q_1$ and $q_2$ separated by distance $r$, assuming zero potential energy at infinite separation.
**Hint:** Recall Coulomb's law force formula and how integrating $1/r^2$ yields $1/r$.
**Solution:** **Answer:** 1. The formula is $U = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r}$ (or $U = \frac{kq_1 q_2}{r}$). 2. Here $r$ is the center-to-center distance, and charges $q_1$ and $q_2$ must be substituted with their proper algebraic signs.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** potential-energy, multi-charge, formula
- **Source:** Potential Energy of a System of More Than Two Charges

**Front:** Write the general formula for the total electrostatic potential energy of a system of $n$ discrete point charges $q_1, q_2, \dots, q_n$.
**Hint:** Sum over all unique pairs, taking care to avoid double-counting or including self-interaction.
**Solution:** **Answer:** 1. The total potential energy is given by $U = \frac{1}{2}\sum_{i=1}^{n}\sum_{j \neq i}^{n} \frac{1}{4\pi\varepsilon_0}\frac{q_i q_j}{r_{ij}}$. 2. Alternatively, sum over all unique pairs $i < j$: $U = \sum_{i < j} \frac{1}{4\pi\varepsilon_0}\frac{q_i q_j}{r_{ij}}$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** self-energy, spherical-shell, formula
- **Source:** Self-Energy of a Uniformly Charged Spherical Shell

**Front:** Write the formula for the electrostatic self-energy of a thin spherical shell of radius $R$ carrying total charge $Q$.
**Hint:** Integrate the work $dq \cdot V$ from $q=0$ to $Q$ on the surface of radius $R$.
**Solution:** **Answer:** 1. The self-energy is $U = \frac{Q^2}{8\pi\varepsilon_0 R} = \frac{kQ^2}{2R}$. 2. This represents the total work required to assemble the charge $Q$ on the shell of radius $R$ from infinity.

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** self-energy, solid-sphere, formula
- **Source:** Self-Energy of a Uniformly Charged Solid Sphere

**Front:** Write the formula for the electrostatic self-energy of a uniformly charged solid non-conducting sphere of radius $R$ and total charge $Q$.
**Hint:** Compare this coefficient ($\frac{3}{5}$) with that of a thin spherical shell ($\frac{1}{2}$).
**Solution:** **Answer:** 1. The self-energy of a uniform solid sphere is $U = \frac{3Q^2}{20\pi\varepsilon_0 R} = \frac{3kQ^2}{5R}$. 2. It is larger than a shell of the same charge and radius because charges are distributed throughout the volume and packed closer together.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** energy-density, electric-field, formula
- **Source:** Energy Density in an Electric Field

**Front:** Write the formula for electrostatic energy density $u$ in a medium of absolute permittivity $\varepsilon$ where the electric field magnitude is $E$.
**Hint:** Express energy per unit volume in terms of $\varepsilon$ and $E^2$.
**Solution:** **Answer:** 1. The energy density formula is $u = \frac{1}{2}\varepsilon E^2 = \frac{1}{2}\varepsilon_0 \varepsilon_r E^2$. 2. Total energy in a volume $V$ is obtained by integrating $u$ over that volume: $U = \int \frac{1}{2}\varepsilon E^2 \, dV$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** derivation, potential-energy, point-charges
- **Source:** Potential Energy of Two Point Charges

**Front:** Outline the step-by-step derivation of the potential energy formula for two point charges $q_1$ and $q_2$ starting from the work integral.
**Hint:** Integrate $-dW$ where $dW = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2} dr$ from $r_i$ to $r_f$.
**Solution:** **Answer:** 1. Start with $\Delta U = -\int_{r_i}^{r_f} \frac{q_1 q_2}{4\pi\varepsilon_0 r^2} dr$. 2. Evaluate the integral $\int r^{-2} dr = -\frac{1}{r}$, yielding $\Delta U = \frac{q_1 q_2}{4\pi\varepsilon_0 r_f} - \frac{q_1 q_2}{4\pi\varepsilon_0 r_i}$. 3. Setting reference $U = 0$ at $r_i \to \infty$ gives $U(r) = \frac{q_1 q_2}{4\pi\varepsilon_0 r}$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** derivation, self-energy, spherical-shell
- **Source:** Self-Energy of a Uniformly Charged Spherical Shell

**Front:** Outline the derivation for the self-energy of a uniformly charged spherical shell of radius $R$ and total charge $Q$.
**Hint:** Consider building the shell by bringing charge increments $dq$ when the shell already holds charge $q$ at surface potential $V = \frac{kq}{R}$.
**Solution:** **Answer:** 1. The work to bring charge $dq$ to the shell with charge $q$ is $dW = V dq = \left(\frac{kq}{R}\right) dq$. 2. Integrate $dW$ from $q = 0$ to $Q$: $U = \int_0^Q \frac{kq}{R} dq = \frac{k}{R} \left[\frac{q^2}{2}\right]_0^Q$. 3. This evaluates to $U = \frac{kQ^2}{2R} = \frac{Q^2}{8\pi\varepsilon_0 R}$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** application, conservation-of-energy, point-charges
- **Source:** Progressive Worked Examples (Example 1)

**Front:** Two point charges, each of mass $m$ and charge $q$, are released from rest at separation $r$. Find the speed $v$ of each particle when their separation is $2r$.
**Hint:** Use conservation of mechanical energy ($K_i + U_i = K_f + U_f$) and momentum conservation (equal speeds $v$ in opposite directions).
**Solution:** **Answer:** 1. Initial energy $E_i = 0 + \frac{kq^2}{r}$. Final energy $E_f = 2\left(\frac{1}{2}mv^2\right) + \frac{kq^2}{2r}$. 2. Equate $E_i = E_f$: $\frac{kq^2}{r} = mv^2 + \frac{kq^2}{2r}$. 3. Solve for $v$: $mv^2 = \frac{kq^2}{2r} \implies v = \sqrt{\frac{kq^2}{2rm}}$.

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** application, work, point-charges
- **Source:** Progressive Worked Examples (Example 2)

**Front:** Two identical charges of magnitude $2 \times 10^{-5}\text{ C}$ are brought from infinity to a separation of $10\text{ cm}$. Calculate the work required by an external agent.
**Hint:** The work required equals the increase in potential energy from infinity ($U_i = 0$) to separation $r = 0.1\text{ m}$.
**Solution:** **Answer:** 1. Use $W_{\text{ext}} = U_f - U_i = \frac{kq_1 q_2}{r}$. 2. Substitute $k = 9 \times 10^9$, $q_1 = q_2 = 2 \times 10^{-5}$, and $r = 0.1$: $W_{\text{ext}} = \frac{(9 \times 10^9)(4 \times 10^{-10})}{0.1}$. 3. Calculate $W_{\text{ext}} = 36\text{ J}$.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** application, concentric-shells, self-energy
- **Source:** Progressive Worked Examples (Example 4)

**Front:** Two concentric spherical shells of radii $R_1$ and $R_2$ ($R_2 > R_1$) carry uniform charges $Q_1$ and $Q_2$. What is the total electrostatic energy of the system?
**Hint:** Sum the self-energy of shell 1, self-energy of shell 2, and the interaction energy using the outer radius $R_2$ for the inner shell's potential due to $Q_2$.
**Solution:** **Answer:** 1. Self-energy of shell 1 is $\frac{Q_1^2}{8\pi\varepsilon_0 R_1}$ and shell 2 is $\frac{Q_2^2}{8\pi\varepsilon_0 R_2}$. 2. Interaction energy is $Q_1 V_2(R_1) = Q_1 \left(\frac{Q_2}{4\pi\varepsilon_0 R_2}\right)$. 3. Total energy is $U = \frac{Q_1^2}{8\pi\varepsilon_0 R_1} + \frac{Q_2^2}{8\pi\varepsilon_0 R_2} + \frac{Q_1 Q_2}{4\pi\varepsilon_0 R_2}$.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** application, energy-density, charged-sheet
- **Source:** Progressive Worked Examples (Example 5)

**Front:** Find the energy stored in a cubical volume of side $a$ placed in front of an infinite non-conducting sheet with surface charge density $\sigma$.
**Hint:** The electric field of an infinite sheet is uniform ($E = \frac{\sigma}{2\varepsilon_0}$). Multiply energy density $u = \frac{1}{2}\varepsilon_0 E^2$ by volume $a^3$.
**Solution:** **Answer:** 1. Electric field $E = \frac{\sigma}{2\varepsilon_0}$. 2. Energy density $u = \frac{1}{2}\varepsilon_0 \left(\frac{\sigma}{2\varepsilon_0}\right)^2 = \frac{\sigma^2}{8\varepsilon_0}$. 3. Total energy in volume $V = a^3$ is $U = u \cdot a^3 = \frac{\sigma^2 a^3}{8\varepsilon_0}$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** comparison, self-energy, shell-vs-sphere
- **Source:** Self-Energy of Continuous Charge Distributions

**Front:** Compare the electrostatic self-energies of a uniformly charged thin spherical shell and a solid non-conducting sphere of identical radius $R$ and total charge $Q$. Which is larger and why?
**Hint:** Compare $\frac{1}{2}\frac{kQ^2}{R}$ with $\frac{3}{5}\frac{kQ^2}{R}$ and consider charge packing.
**Solution:** **Answer:** 1. Spherical shell self-energy is $U_{\text{shell}} = \frac{1}{2}\frac{kQ^2}{R} = 0.5 \frac{kQ^2}{R}$, whereas solid sphere self-energy is $U_{\text{solid}} = \frac{3}{5}\frac{kQ^2}{R} = 0.6 \frac{kQ^2}{R}$. 2. The solid sphere has higher self-energy because its charges are distributed throughout the volume and are, on average, closer together than charges confined solely to the surface.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** comparison, work, potential-energy
- **Source:** Work Done by Electrostatic Force and Potential Energy

**Front:** What is the fundamental distinction between work done by an external agent ($W_{\text{ext}}$) and work done by the electrostatic force ($W_{\text{elec}}$) when moving charges slowly ($\Delta K = 0$)?
**Hint:** Relate both to the change in potential energy $\Delta U = U_f - U_i$.
**Solution:** **Answer:** 1. Work done by an external agent is equal to the change in potential energy: $W_{\text{ext}} = U_f - U_i = \Delta U$. 2. Work done by the internal electrostatic force is the negative of the change in potential energy: $W_{\text{elec}} = -(U_f - U_i) = U_i - U_f = -\Delta U$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** trap, signs, potential-energy
- **Source:** Common Mistakes and JEE Traps (Trap 1)

**Front:** What is the common trap when computing the potential energy of a charge system containing both positive and negative charges, and how do you avoid it?
**Hint:** Think about whether magnitudes alone can be added or if algebraic signs matter.
**Solution:** **Answer:** 1. Trap: Treating charges as positive magnitudes only when computing $U = \frac{kq_1 q_2}{r}$. 2. Correction: Always substitute $q_1$ and $q_2$ with their algebraic signs ($+$ or $-$). Opposite charges yield negative potential energy, which is essential for correct total energy balance.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** trap, concentric-shells, interaction-energy
- **Source:** Common Mistakes and JEE Traps (Trap 4)

**Front:** What is the common error when calculating the interaction energy between two concentric spherical shells of radii $R_1$ (inner) and $R_2$ (outer)?
**Hint:** Which radius determines the potential of the outer shell at the location of the inner charge?
**Solution:** **Answer:** 1. Trap: Using the inner radius $R_1$ in the denominator of the interaction energy term. 2. Correction: Because the inner charge (radius $R_1$) is inside the outer shell (radius $R_2$), it experiences the potential due to the outer shell, which is $\frac{Q_2}{4\pi\varepsilon_0 R_2}$. Thus, the interaction energy denominator must be the **outer** radius $R_2$.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** diagram, field-lines, work
- **Source:** Potential Energy of Two Point Charges (Figure)
- **Asset:** assets/work-on-charges.webp

**Front:** Referring to the diagram of two positive point charges being pushed together, explain what happens to the electric field lines and where the external work is stored.
**Hint:** Examine how electric field lines compress between approaching like charges.
**Solution:** **Answer:** 1. As two positive charges are pushed closer, their electric field lines compress and crowd together in the region between them. 2. The external work done against mutual repulsion is stored as electrostatic potential energy within this intensified electric field region.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz-concept, work-energy, potential-energy
- **Source:** Progressive Worked Examples & Quiz Concept

**Front:** If the electrostatic potential energy of a two-charge system decreases from $50\text{ J}$ to $20\text{ J}$ as the charges move under internal forces, what is the work done by the electrostatic force?
**Hint:** Recall the relation between work done by the electrostatic force and change in potential energy ($W_{\text{elec}} = U_i - U_f$).
**Solution:** **Answer:** 1. The change in potential energy is $\Delta U = U_f - U_i = 20\text{ J} - 50\text{ J} = -30\text{ J}$. 2. The work done by the electrostatic force is $W_{\text{elec}} = -\Delta U = -(20 - 50) = +30\text{ J}$. (Positive work because the field aids the motion as potential energy decreases.)
