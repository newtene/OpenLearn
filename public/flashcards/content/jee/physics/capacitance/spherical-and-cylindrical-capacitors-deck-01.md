---
deckId: "jee-physics-capacitance-spherical-and-cylindrical-capacitors-deck-01"
lessonId: "jee-physics-capacitance-spherical-and-cylindrical-capacitors"
title: "Spherical and Cylindrical Capacitors - Deck 1"
subject: "Physics"
chapter: "Capacitance"
description: "Core definitions, formulas, and derivations for isolated spherical and spherical capacitors."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [spherical-capacitor, core-concept, electrostatics]
- **Source:** notes

**Front:** What is the fundamental physical purpose of spherical and cylindrical capacitor geometries compared to parallel-plate capacitors in high-voltage applications?

**Hint:** Consider how curved conductors confine electric fields and prevent stray radiation or edge effects.

**Solution:**
**Answer:** Spherical and cylindrical geometries completely enclose the electric field between concentric conductors, preventing stray electric fields from leaking outward, reducing corona discharge at sharp edges, and providing high dielectric breakdown strength in cables and coaxial systems.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isolated-sphere, capacitance, electrostatics]
- **Source:** notes

**Front:** What is the physical meaning of grounding (earthing) an outer spherical conductor in a capacitor setup?

**Hint:** Think about what happens to the electric potential of a conductor connected to the Earth.

**Solution:**
**Answer:** Grounding a conductor forces its electric potential to zero ($V = 0$) by allowing excess charge to flow freely into or out of the Earth, establishing a definitive reference level for potential difference across the insulating gap.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [cylindrical-capacitor, coaxial-cables, definitions]
- **Source:** notes

**Front:** Why must a cylindrical capacitor be long ($\ell \gg a, b$) for its standard capacitance formula to hold accurately?

**Hint:** Think about what occurs near the geometric extremities of finite cylinders.

**Solution:**
**Answer:** A long cylinder ensures that edge or fringing effects at the ends are negligible compared to the uniform radial field along the central body, allowing the electric field to be treated as purely radial and symmetric via Gauss's Law.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [isolated-sphere, formula, capacitance]
- **Source:** notes

**Front:** What is the formula for the capacitance of an isolated spherical conductor of radius $R$ in vacuum?

**Hint:** Relate surface potential $V = \frac{KQ}{R}$ to $C = \frac{Q}{V}$ where $K = \frac{1}{4\pi\varepsilon_0}$.

**Solution:**
**Answer:** 
$$
C = 4\pi\varepsilon_0 R
$$
Derived by expressing surface potential as $V = \frac{Q}{4\pi\varepsilon_0 R}$ and substituting into $C = \frac{Q}{V}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [spherical-capacitor, formula, outer-earthed]
- **Source:** notes

**Front:** Write the capacitance formula for a spherical capacitor with inner radius $a$ and outer radius $b$ when the outer sphere is earthed.

**Hint:** Use potential difference $V_1 - V_2 = \frac{Q}{4\pi\varepsilon_0}\left(\frac{b-a}{ab}\right)$.

**Solution:**
**Answer:** 
$$
C = \frac{4\pi\varepsilon_0 ab}{b - a}
$$
The potential of the inner sphere is $V_1 = \frac{Q}{4\pi\varepsilon_0 a} - \frac{Q}{4\pi\varepsilon_0 b}$, and $V_2 = 0$ for the earthed outer shell.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [spherical-capacitor, formula, inner-earthed]
- **Source:** notes

**Front:** Write the capacitance formula for a spherical capacitor of radii $a$ and $b$ ($b > a$) when the **inner** sphere is earthed and charge $Q$ is given to the outer sphere.

**Hint:** This equals the parallel combination of the gap capacitance and an isolated sphere of radius $b$.

**Solution:**
**Answer:** 
$$
C = \frac{4\pi\varepsilon_0 b^2}{b - a}
$$
Formed by the sum of the inner gap capacitance $\frac{4\pi\varepsilon_0 ab}{b - a}$ and the outer isolated sphere capacitance $4\pi\varepsilon_0 b$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cylindrical-capacitor, formula, capacitance-per-unit-length]
- **Source:** notes

**Front:** What is the formula for the capacitance of a coaxial cylindrical capacitor of length $\ell$, inner radius $a$, and outer radius $b$?

**Hint:** Integrate the radial electric field $E = \frac{Q}{2\pi\varepsilon_0 r \ell}$ from $a$ to $b$.

**Solution:**
**Answer:** 
$$
C = \frac{2\pi\varepsilon_0 \ell}{\ln(b/a)}
$$
The potential difference is $V = \frac{Q}{2\pi\varepsilon_0 \ell}\ln(b/a)$, which yields $C = \frac{Q}{V} = \frac{2\pi\varepsilon_0 \ell}{\ln(b/a)}$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cylindrical-capacitor, formula, per-unit-length]
- **Source:** notes

**Front:** What is the formula for the **capacitance per unit length** of a coaxial cylindrical capacitor in SI units?

**Hint:** Divide total capacitance $C$ by length $\ell$ and use base-10 conversion if needed.

**Solution:**
**Answer:** 
$$
\frac{C}{\ell} = \frac{2\pi\varepsilon_0}{\ln(b/a)} = \frac{0.241\varepsilon_r}{\log_{10}(b/a)}\ \text{pF/m (approx)}
$$
Expressed per meter of coaxial cable length, independent of total length $\ell$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [isolated-sphere, derivation, Gauss-law]
- **Source:** notes

**Front:** Outline the 3-step derivation of the capacitance of an isolated spherical conductor of radius $R$.

**Hint:** Consider charge $Q$, surface potential formula, and definition $C = \frac{Q}{V}$.

**Solution:**
**Answer:** 
1. Place uniform charge $Q$ on the sphere.
2. Express electric potential at the surface relative to infinity as $V = \frac{Q}{4\pi\varepsilon_0 R}$.
3. Substitute into capacitance definition $C = \frac{Q}{V}$ to cancel $Q$ and get $C = 4\pi\varepsilon_0 R$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [spherical-capacitor, derivation, potential-difference]
- **Source:** notes

**Front:** Outline the derivation for the potential difference $V_1 - V_2$ of a spherical capacitor (radii $a$ and $b$) with outer sphere earthed.

**Hint:** Sum potentials due to inner charge $+Q$ and induced charge $-Q$.

**Solution:**
**Answer:** 
1. Inner sphere has potential component $\frac{Q}{4\pi\varepsilon_0 a}$ from its own charge $+Q$.
2. Induced charge $-Q$ on the inner surface of the outer shell contributes $\frac{-Q}{4\pi\varepsilon_0 b}$ at radius $a$.
3. Summing these gives $V_1 = \frac{Q}{4\pi\varepsilon_0}\left(\frac{1}{a} - \frac{1}{b}\right)$, and with $V_2 = 0$, $V_1 - V_2 = \frac{Q}{4\pi\varepsilon_0}\left(\frac{b-a}{ab}\right)$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [cylindrical-capacitor, derivation, gauss-law]
- **Source:** notes

**Front:** Outline the derivation of potential difference $V$ for a coaxial cylindrical capacitor of length $\ell$ and radii $a$ and $b$.

**Hint:** Use Gauss's law for radial electric field $E(r)$ and integrate from $a$ to $b$.

**Solution:**
**Answer:** 
1. Apply Gauss's Law over a cylindrical Gaussian surface of radius $r$ ($a < r < b$) to find $E = \frac{Q}{2\pi\varepsilon_0 r \ell}$.
2. Integrate electric field from $r = a$ to $r = b$: $V = \int_a^b E\,dr$.
3. Evaluate integral: $V = \frac{Q}{2\pi\varepsilon_0 \ell} \ln\left(\frac{b}{a}\right)$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [isolated-sphere, earth-capacitance, application]
- **Source:** notes

**Front:** What is the approximate numerical capacitance of the Earth if treated as an isolated spherical conductor of radius $6400\text{ km}$?

**Hint:** Use $C = \frac{R}{9 \times 10^9}$ with $R = 6.4 \times 10^6\text{ m}$.

**Solution:**
**Answer:** 
$$
C \approx 711\ \mu\text{F}
$$
Calculated as $C = \frac{6.4 \times 10^6\text{ m}}{9 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2} \approx 7.11 \times 10^{-4}\text{ F} = 711\ \mu\text{F}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [dielectric, spherical-capacitor, medium-effect]
- **Source:** notes

**Front:** How does filling the entire space between the spheres of an outer-earthed spherical capacitor with a dielectric medium of dielectric constant $K$ affect its capacitance?

**Hint:** Check how permittivity $\varepsilon_0$ changes to $\varepsilon = K\varepsilon_0$.

**Solution:**
**Answer:** 
The capacitance increases by a factor of $K$:
$$
C_{\text{medium}} = K \cdot C_{\text{vacuum}} = \frac{4\pi\varepsilon_0 K ab}{b - a}
$$

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [spherical-capacitor, dielectric-regions, field-regions]
- **Source:** notes

**Front:** In a spherical capacitor with outer sphere earthed, if regions $r < a$ and $r > b$ are filled with dielectrics $\varepsilon_{r1}$ and $\varepsilon_{r3}$, while the gap $a < r < b$ has $\varepsilon_{r2}$, which dielectric determines the capacitance?

**Hint:** Recall where the electric field $E$ is non-zero in this setup.

**Solution:**
**Answer:** 
Only the dielectric in the gap ($a < r < b$, i.e., $\varepsilon_{r2}$) affects the capacitance, because $E = 0$ for $r < a$ and $r > b$, meaning $\varepsilon_{r1}$ and $\varepsilon_{r3}$ experience no electric field.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [spherical-capacitor, grounding-modes, comparison]
- **Source:** notes

**Front:** What is the ratio of capacitance when the inner sphere is earthed ($C_{\text{inner}}$) versus when the outer sphere is earthed ($C_{\text{outer}}$) for the same spherical capacitor radii $a$ and $b$?

**Hint:** Compare $\frac{4\pi\varepsilon_0 b^2}{b - a}$ with $\frac{4\pi\varepsilon_0 ab}{b - a}$.

**Solution:**
**Answer:** 
$$
\frac{C_{\text{inner}}}{C_{\text{outer}}} = \frac{b}{a}
$$
Since $b > a$, $C_{\text{inner}}$ is always greater than $C_{\text{outer}}$ by a factor of $\frac{b}{a}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [capacitance-types, limiting-case, spherical-vs-isolated]
- **Source:** notes

**Front:** What does the spherical capacitor formula $C = \frac{4\pi\varepsilon_0 ab}{b - a}$ reduce to when the outer radius $b$ becomes extremely large ($b \gg a$)?

**Hint:** Take the mathematical limit as $b \to \infty$ where $(b - a) \approx b$.

**Solution:**
**Answer:** 
It reduces to the capacitance of an isolated sphere of radius $a$:
$$
C = \frac{4\pi\varepsilon_0 ab}{b} = 4\pi\varepsilon_0 a
$$

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, spherical-capacitor, charge-distribution]
- **Source:** trap-warning

**Front:** **Trap:** A student claims that when a spherical capacitor's outer sphere is grounded, the charge on the outer surface of the outer sphere is $+Q$. Why is this incorrect?

**Hint:** What happens to electric field lines outside a grounded conducting shell?

**Solution:**
**Answer:** 
Incorrect. Because the outer shell is grounded, its potential is fixed at zero ($V_2 = 0$). Any charge on its outer surface would create an electric field extending to infinity; grounding drains all external charge to the Earth, making the net outer surface charge zero ($E = 0$ for $r > b$).

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [cylindrical-capacitor, log-properties, calculation-trap]
- **Source:** trap-warning

**Front:** **Trap:** When calculating cylindrical capacitance, a student writes $\ln(b/a) = \ln(b) - \ln(a)$ but mistakenly uses base-10 logarithms without the $2.303$ multiplier. What is the correct conversion?

**Hint:** Remember the relation between natural log $\ln(x)$ and common log $\log_{10}(x)$.

**Solution:**
**Answer:** 
The correct conversion is $\ln(x) = 2.303 \log_{10}(x)$. Omitting the factor $2.303$ leads to a massive calculation error in numerical problems.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [spherical-capacitor, electric-field, visual-concept]
- **Source:** notes

**Front:** **Visualizing Fields:** In a spherical capacitor (outer sphere earthed, inner sphere given $+Q$), sketch or describe where the electrostatic field lines begin and terminate.

**Hint:** Follow the electric field lines from conductor to conductor based on induced charges.

**Solution:**
**Answer:** 
Electric field lines originate radially outward from the positive charges on the outer surface of the inner sphere ($r = a$) and terminate perpendicularly on the negative induced charges on the inner surface of the outer shell ($r = b$). No field lines exist for $r < a$ or $r > b$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, spherical-capacitor, review]
- **Source:** quiz-adaptation

**Front:** **Quick Check:** A spherical capacitor has inner radius $a$ and outer radius $b$. If the inner sphere is earthed and charge $Q$ is given to the outer sphere, what fraction of $Q$ resides on the *inner* surface of the outer sphere?

**Hint:** Use the charge split ratio derived from parallel capacitances $C_1$ and $C_2$.

**Solution:**
**Answer:** 
$$
Q' = \frac{a}{b}Q
$$
The charge divides in proportion to capacitances $C_1 = \frac{4\pi\varepsilon_0 ab}{b-a}$ and $C_2 = 4\pi\varepsilon_0 b$, yielding $\frac{Q'}{Q} = \frac{C_1}{C_1 + C_2} = \frac{a}{b}$.
