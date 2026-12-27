---
deckId: "jee-physics-magnetic-properties-of-matter-magnetisation-and-intensity-deck-01"
lessonId: "jee-physics-magnetic-properties-of-matter-magnetisation-and-intensity"
title: "Magnetisation and Magnetic Intensity Deck 1"
subject: "Physics"
chapter: "Magnetic Properties of Matter"
description: "Covers microscopic atomic origins of magnetism, magnetisation vector M, magnetic intensity H, B-H-M relations, and susceptibility."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetism, atomic-origin, orbital-magnetic-moment]
- **Source:** magnetisation-and-intensity.md

**Front:** What is the microscopic origin of atomic magnetic moments in matter according to the classical model of electrons?
**Hint:** Think about circulating charges and current loops.
**Solution:**
**Answer:**
1. Each circulating electron around a nucleus constitutes a moving charge, behaving like a tiny current loop.
2. This moving charge possesses an orbital magnetic moment given by $m = I A$.
3. In addition to orbital motion, electrons possess intrinsic spin magnetic moments.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetisation, definitions, vectors]
- **Source:** magnetisation-and-intensity.md

## Asset: assets/electron-orbital-magnetic-moment.webp

**Front:** Define the macroscopic vector quantity known as magnetisation ($\vec{M}$) for a material sample.
**Hint:** It is the ratio of two bulk properties.
**Solution:**
**Answer:**
1. Magnetisation $\vec{M}$ is defined as the net magnetic dipole moment per unit volume of the sample: $M = \frac{m_{\text{net}}}{V}$.
2. It is a vector quantity pointing in the direction of the net magnetic moment.
3. Its SI unit is $\text{A m}^{-1}$ (or $\text{A/m}$) and dimensions are $L^{-1} A$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [solenoid, magnetic-field, vacuum]
- **Source:** magnetisation-and-intensity.md

## Asset: content/jee/physics/electromagnetic-induction/assets/solenoid-magnetic-field.webp

**Front:** Write the formula for the magnetic field $B_0$ inside a long, empty solenoid with $n$ turns per unit length carrying current $I$.
**Hint:** Involves the permeability of free space $\mu_0$.
**Solution:**
**Answer:**
1. The magnetic field inside an empty long solenoid is $B_0 = \mu_0 n I$.
2. Here $\mu_0 = 4\pi \times 10^{-7}\text{ N A}^{-2}$ is the permeability of free space.
3. The field is uniform and directed along the axis of the solenoid.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [solenoid, core, total-field]
- **Source:** magnetisation-and-intensity.md

**Front:** Derive how the total magnetic field $B$ inside a solenoid is modified when filled with a magnetic core of magnetisation $M$.
**Hint:** Sum the external field $B_0$ and the material contribution $B_m = \mu_0 M$.
**Solution:**
**Answer:**
1. The external winding produces field $B_0 = \mu_0 n I$.
2. The aligned atomic currents in the core contribute an additional field $B_m = \mu_0 M$.
3. The total field is their vector sum: $B = B_0 + B_m = \mu_0 n I + \mu_0 M = \mu_0 (n I + M)$.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetic-intensity, H-field, definitions]
- **Source:** magnetisation-and-intensity.md

**Front:** What is magnetic intensity ($H$), and why is it defined independently of the core material?
**Hint:** Separate external free currents from internal material response.
**Solution:**
**Answer:**
1. Magnetic intensity is defined as $H = \frac{B}{\mu}$, representing the external magnetising effort.
2. For a solenoid, $H = n I$, depending only on external free currents and winding density.
3. It is independent of the core material's properties, unlike $M$ and $B$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [B-H-M, relation, permeability]
- **Source:** magnetisation-and-intensity.md

## Asset: assets/b-h-m-fields-comparison.webp

**Front:** State the fundamental vector equation linking the total magnetic field $B$, magnetic intensity $H$, and magnetisation $M$.
**Hint:** Factor out $\mu_0$ from $nI$ and $M$.
**Solution:**
**Answer:**
1. The fundamental relation is $B = \mu_0 (H + M)$.
2. Here $\mu_0 H$ represents the contribution of external free currents.
3. $\mu_0 M$ represents the contribution due to the magnetised core material.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [units, dimensions, H-and-M]
- **Source:** magnetisation-and-intensity.md

**Front:** Compare the SI units and dimensions of magnetic intensity $H$ and magnetisation $M$.
**Hint:** Check $H = nI$ and $M = m_{\text{net}}/V$.
**Solution:**
**Answer:**
1. Magnetic intensity $H = nI$ has units $\text{m}^{-1} \times \text{A} = \text{A m}^{-1}$.
2. Magnetisation $M = m_{\text{net}}/V$ has units $\text{A}\cdot\text{m}^2 / \text{m}^3 = \text{A m}^{-1}$.
3. Both share the exact same dimensional formula: $L^{-1} A$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [solenoid, calculation, H-field]
- **Source:** magnetisation-and-intensity.md

**Front:** A long solenoid has $1000\text{ turns/m}$ and carries a current of $2.0\text{ A}$. Calculate the magnetic intensity $H$ inside the solenoid.
**Hint:** Use $H = n I$.
**Solution:**
**Answer:**
1. Given turns per unit length $n = 1000\text{ m}^{-1}$ and current $I = 2.0\text{ A}$.
2. Apply formula: $H = n I = 1000 \times 2.0 = 2000\text{ A/m}$ (or $2 \times 10^3\text{ A/m}$).
3. $H$ depends only on windings and current, regardless of any core inserted.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [susceptibility, chi, definitions]
- **Source:** magnetisation-and-intensity.md

**Front:** Define magnetic susceptibility ($\chi$) and state whether it is dimensional or dimensionless.
**Hint:** Relates $M$ and $H$ for linear isotropic materials.
**Solution:**
**Answer:**
1. Magnetic susceptibility $\chi$ is defined by the relation $M = \chi H$.
2. It measures how easily a material can be magnetised in response to an external field $H$.
3. Since both $M$ and $H$ have units $\text{A/m}$, $\chi$ is a dimensionless quantity.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [relative-permeability, susceptibility, relation]
- **Source:** magnetisation-and-intensity.md

**Front:** Derive the exact relation between relative magnetic permeability $\mu_r$ and magnetic susceptibility $\chi$.
**Hint:** Substitute $B = \mu_0(H+M)$ into $H = B/\mu$.
**Solution:**
**Answer:**
1. Start with $H = \frac{B}{\mu}$ and substitute $B = \mu_0(H + M)$ and $\mu = \mu_0 \mu_r$.
2. This gives $H = \frac{\mu_0(H + M)}{\mu_0 \mu_r} \implies \mu_r H = H + M$.
3. Rearranging yields $(\mu_r - 1)H = M$, which compared with $M = \chi H$ gives $\mu_r = 1 + \chi$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [absolute-permeability, derivation]
- **Source:** magnetisation-and-intensity.md

**Front:** Express the absolute permeability $\mu$ of a medium in terms of free-space permeability $\mu_0$ and magnetic susceptibility $\chi$.
**Hint:** Use $\mu = \mu_0 \mu_r$ combined with $\mu_r = 1 + \chi$.
**Solution:**
**Answer:**
1. Absolute permeability $\mu$ is defined as the ratio $\mu = \frac{B}{H}$.
2. Since $\mu = \mu_0 \mu_r$ and $\mu_r = 1 + \chi$.
3. Substituting gives $\mu = \mu_0 (1 + \chi)$, having units $\text{N A}^{-2}$ or $\text{T m A}^{-1}$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [diamagnetism, paramagnetism, susceptibility]
- **Source:** magnetisation-and-intensity.md

**Front:** Compare the sign and magnitude of magnetic susceptibility $\chi$ for diamagnetic versus paramagnetic materials.
**Hint:** Check whether they oppose or enhance external fields weakly.
**Solution:**
**Answer:**
1. **Diamagnetic materials:** $\chi$ is small and negative ($-1 \le \chi < 0$), leading to $0 \le \mu_r < 1$.
2. **Paramagnetic materials:** $\chi$ is small and positive ($0 < \chi < \varepsilon$), leading to $\mu_r > 1$ slightly.
3. Ferromagnetic materials have very large positive susceptibility ($\chi \gg 1$).

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, H-field, core-insertion]
- **Source:** magnetisation-and-intensity.md

**Front:** Trap / Mistake: A student claims that inserting a soft iron core into a current-carrying solenoid increases the magnetic intensity $H$ inside it. Explain why this is incorrect.
**Hint:** What does $H = nI$ depend on?
**Solution:**
**Answer:**
1. **Incorrect reasoning:** Believing $H$ scales up with the core's relative permeability $\mu_r$.
2. **Correct principle:** $H = n I$ depends *only* on the external free current $I$ and winding density $n$.
3. Inserting a core increases $M$ and total $B$, but leaves $H$ unchanged.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, M-formula, susceptibility]
- **Source:** magnetisation-and-intensity.md

**Front:** Trap / Mistake: When calculating magnetisation $M$ given $\mu_r$, a student uses $M = \mu_r H$. Identify the error and state the correct expression.
**Hint:** Recall the relation derived from $B = \mu_0(H+M)$.
**Solution:**
**Answer:**
1. **Error:** Using $M = \mu_r H$ instead of the correct susceptibility relation.
2. **Correct relation:** Since $\mu_r = 1 + \chi$, we have $\chi = \mu_r - 1$.
3. Therefore, the correct magnetisation is $M = \chi H = (\mu_r - 1)H$. (Note: for $\mu_r \gg 1$, $\mu_r - 1 \approx \mu_r$, but exact calculations require $\mu_r - 1$).

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical, permeability, susceptibility]
- **Source:** magnetisation-and-intensity.md

**Front:** A magnetising field of $1600\text{ A/m}$ produces a magnetic flux yielding $B = 1.2\text{ T}$ in an iron bar. Calculate the magnetic susceptibility $\chi$ of the bar ($\mu_0 = 4\pi \times 10^{-7}\text{ T m A}^{-1}$).
**Hint:** Find $\mu = B/H$ first, then use $\chi = (\mu/\mu_0) - 1$.
**Solution:**
**Answer:**
1. Permeability $\mu = \frac{B}{H} = \frac{1.2}{1600} = 7.5 \times 10^{-4}\text{ N/A}^2$.
2. Ratio $\frac{\mu}{\mu_0} = \frac{7.5 \times 10^{-4}}{4\pi \times 10^{-7}} \approx 597$.
3. Susceptibility $\chi = \frac{\mu}{\mu_0} - 1 = 597 - 1 = 596$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [toroid, mean-radius, permeability]
- **Source:** magnetisation-and-intensity.md

## Asset: assets/circular-toroidal-core.webp

**Front:** A toroid core has inner radius $11\text{ cm}$ and outer radius $12\text{ cm}$. What radius $r$ must be used to calculate its turns per unit length $n$?
**Hint:** Toroid radius is not inner or outer.
**Solution:**
**Answer:**
1. For a toroid, the magnetic field varies across the cross-section, so we use the **mean radius**.
2. Formula: $r = \frac{r_{\text{inner}} + r_{\text{outer}}}{2}$.
3. Calculation: $r = \frac{11 + 12}{2} = 11.5\text{ cm} = 0.115\text{ m}$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [toroid, magnetic-field, formula]
- **Source:** magnetisation-and-intensity.md

**Front:** Explain how the magnetic field formula $B = \mu_0 \mu_r n i_0$ is adapted for a toroid with $N$ total turns and mean radius $r$.
**Hint:** Express $n$ in terms of $N$ and $2\pi r$.
**Solution:**
**Answer:**
1. The turns per unit length for a circular toroid of mean radius $r$ is $n = \frac{N}{2\pi r}$.
2. Substituting $n$ into $B = \mu n i_0$ gives $B = \frac{\mu_0 \mu_r N i_0}{2\pi r}$.
3. This formula assumes a tightly wound uniform ring core.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [magnetising-current, solenoid, advanced]
- **Source:** magnetisation-and-intensity.md

**Front:** A solenoid with $\mu_r = 400$ carries current $I = 2\text{ A}$. What equivalent magnetising current $I_M$ in an empty solenoid would produce the same total $B$?
**Hint:** Use $B = \mu_0 n (I + I_M) = \mu_r \mu_0 n I$.
**Solution:**
**Answer:**
1. Equate fields: $\mu_0 n (I + I_M) = \mu_r \mu_0 n I \implies I + I_M = \mu_r I$.
2. Solve for $I_M$: $I_M = (\mu_r - 1)I$.
3. Calculation: $I_M = (400 - 1) \times 2\text{ A} = 399 \times 2 = 798\text{ A}$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [units, flux-conversion, common-mistakes]
- **Source:** magnetisation-and-intensity.md

**Front:** Trap / Mistake: When converting cross-sectional area $A = 0.2\text{ cm}^2$ to SI units ($\text{m}^2$), a student writes $0.2 \times 10^{-2}\text{ m}^2$. Identify and correct the mistake.
**Hint:** How many metres are in a centimetre squared?
**Solution:**
**Answer:**
1. **Mistake:** Using $1\text{ cm} = 10^{-2}\text{ m}$, so squaring gave $10^{-2}\text{ m}^2$ instead of $10^{-4}\text{ m}^2$.
2. **Correction:** $1\text{ cm} = 10^{-2}\text{ m} \implies 1\text{ cm}^2 = (10^{-2}\text{ m})^2 = 10^{-4}\text{ m}^2$.
3. Thus, $0.2\text{ cm}^2 = 0.2 \times 10^{-4}\text{ m}^2$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, review, susceptibility]
- **Source:** magnetisation-and-intensity.quiz.json

**Front:** Rephrase MCQ: If a paramagnetic substance has magnetic susceptibility $\chi = 2.7 \times 10^{-4}$, what is its relative permeability $\mu_r$, and what does this imply about its magnetic response?
**Hint:** Use $\mu_r = 1 + \chi$.
**Solution:**
**Answer:**
1. Calculate relative permeability: $\mu_r = 1 + \chi = 1 + 2.7 \times 10^{-4} = 1.00027$.
2. Since $\mu_r > 1$ (or $\chi > 0$), the material weakly enhances the external magnetic field.
3. This confirms its paramagnetic nature at the given temperature.
