---
deckId: "jee-physics-electrostatics-conductors-in-electrostatic-equilibrium-and-grounding-deck-02"
lessonId: "jee-physics-electrostatics-conductors-in-electrostatic-equilibrium-and-grounding"
title: "Conductors in Electrostatic Equilibrium and Grounding - Deck 2"
subject: "Physics"
chapter: "Electrostatics"
description: "Hollow conductors, cavities, electrostatic shielding, Faraday cages, and induced charges on inner and outer cavity walls."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrostatics, conductors, cavity, shielding]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
What is electrostatic shielding (or a Faraday cage effect) in the context of a hollow conductor without internal charges?

**Hint:**
What happens to external electric fields inside an empty hollow cavity of a conductor?

**Solution:**
**Answer:** Electrostatic shielding is the phenomenon where the electric field inside an empty cavity of a conductor is identically zero ($\vec{E} = 0$), completely isolating the interior from external electric fields.

---

## Card 2
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, cavity, gauss-law]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
Prove using Gauss's law that an empty hollow cavity inside a conductor in electrostatic equilibrium carries zero net charge on its inner wall.

**Hint:**
Draw a Gaussian surface inside the conducting material surrounding the cavity where $\vec{E} = 0$.

**Solution:**
**Answer:** 
1. Consider a Gaussian surface drawn entirely within the metal wall, enclosing the empty cavity.
2. Since $\vec{E} = 0$ everywhere inside the metal, flux $\Phi = \oint \vec{E} \cdot d\vec{A} = 0$.
3. By Gauss's law, $q_{\text{in}} = 0$, proving zero net charge on the inner cavity wall.

---

## Card 3
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrostatics, conductors, cavity, trap]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
Could an empty cavity inside a conductor have a positive charge on one side of its inner wall and an equal negative charge on the opposite side (summing to zero net charge)? Why?

**Hint:**
Integrate $dV = -\vec{E} \cdot d\vec{r}$ along a field line running through the cavity from positive to negative wall points.

**Solution:**
**Answer:** 
1. **No.** If opposite charges existed on the inner wall, electric field lines would span the cavity.
2. Integrating $\vec{E}$ along a field line from one point on the conductor to another would yield a non-zero potential difference ($V_a \neq V_b$), violating the equipotential nature of a conductor.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, cavity, induced-charge]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
A point charge $+q$ is placed inside a cavity of a neutral conducting shell. What induced charge appears on the inner cavity wall ($S_1$) and why?

**Hint:**
Apply Gauss's law with a Gaussian surface located entirely inside the conducting metal wall.

**Solution:**
**Answer:** 
1. An induced charge of **$-q$** appears on the inner cavity wall $S_1$.
2. Because the electric field inside the metal is zero, a Gaussian surface in the metal must enclose zero net charge, requiring the inner wall charge to exactly cancel $+q$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, cavity, outer-surface]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
A conducting shell with net charge $q_c$ encloses a point charge $+q$ in its cavity. What is the total charge on the outer surface ($S_2$) of the shell?

**Hint:**
Use charge conservation: total charge equals cavity charge plus outer surface charge.

**Solution:**
**Answer:** The outer surface carries a total charge of **$q_c + q$**. (If the shell was initially neutral, $q_c = 0$, the outer surface carries $+q$).

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, cavity, uniformity]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
How does the distribution of induced charge on the inner cavity wall ($S_1$) differ when a point charge $q$ is placed off-centre versus dead centre in a spherical cavity?

**Hint:**
Consider proximity of the point charge to different parts of the inner wall.

**Solution:**
**Answer:** 
1. When placed at the **centre**, the charge distribution on $S_1$ is completely **uniform**.
2. When placed **off-centre**, the charge distribution on $S_1$ is **non-uniform** (closer regions accumulate higher charge density).

---

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrostatics, conductors, cavity, trap]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
Does placing a point charge $q$ off-centre inside a spherical conducting cavity cause the charge distribution on the *outer* spherical surface ($S_2$) to become non-uniform? Explain.

**Hint:**
Do internal cavity fields penetrate past the conducting metal wall into the exterior space?

**Solution:**
**Answer:** 
1. **No.** The outer surface charge distribution remains **strictly uniform** (assuming no external charges outside).
2. The conducting metal wall acts as an electrostatic shield, completely trapping the cavity field and making the outer surface charge depend only on total enclosed charge.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, shielding, faraday-cage]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
Why are delicate electronic test instruments or sensitive electroscopes placed inside closed metal mesh boxes (Faraday cages) during experiments?

**Hint:**
Recall what happens to external stray electric fields inside a conducting enclosure.

**Solution:**
**Answer:** External electric fields induce charges on the exterior of the metal box that create an opposing internal field, reducing the net electric field inside to zero and shielding the sensitive electronics from interference.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electrostatics, conductors, cavity, field-splitting]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
Explain why the electric field in the region *outside* a hollow charged conductor is completely independent of whether a charge $q$ inside its cavity is shifted off-centre.

**Hint:**
Consider the total charge enclosed by Gaussian surfaces spanning the outer surface.

**Solution:**
**Answer:** 
1. By Gauss's law, the total charge enclosed by any Gaussian surface outside the inner cavity wall is $q_c + q$ (shell charge plus cavity charge).
2. Shifting $q$ changes the local distribution on $S_1$, but the total charge on $S_1$ remains $-q$ and on $S_2$ remains $q_c + q$, leaving the exterior electric field entirely unaffected.

---

## Card 10
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, cavity, assets]
- **Asset:** assets/faraday-cage-gauss.webp
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
Referring to the asset diagram for electrostatic shielding, what is the net electric flux through a Gaussian surface drawn inside the solid metal wall of a hollow conductor?

**Hint:**
What is the value of $\vec{E}$ inside the conducting material?

**Solution:**
**Answer:** The net electric flux is **zero**, because the electric field $\vec{E}$ is identically zero everywhere within the conducting metal wall.

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, force, cavity]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
What is the electrostatic force experienced by a point charge $q$ placed inside a spherical conducting cavity when the outer surface of the shell is subjected to an external electric field?

**Hint:**
Does the field from exterior charges penetrate into the interior cavity?

**Solution:**
**Answer:** The force on $q$ is **zero**, because the conducting shell shields the cavity interior from all external electric fields and external charges.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrostatics, conductors, force, induction]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
A point charge $+q$ is placed inside a neutral hollow conducting shell off-centre. What is the electrostatic force on $+q$ due to the induced charges on the inner cavity wall?

**Hint:**
Is the induced charge distribution symmetric or asymmetric when the charge is off-centre?

**Solution:**
**Answer:** 
1. Because the charge is off-centre, the induced $-q$ on the inner wall is distributed asymmetrically (closer parts have higher negative charge density).
2. This asymmetrical negative charge exerts an attractive electrostatic force on $+q$ pulling it **towards the nearest wall**.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, parallel-plates]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
What is the golden rule for finding the charges on the facing surfaces of adjacent parallel conducting plates in electrostatic equilibrium?

**Hint:**
Relate facing surfaces to internal field cancellation ($E = 0$) inside the metal plates.

**Solution:**
**Answer:** Facing surfaces of adjacent parallel conducting plates always carry **equal and opposite charges** ($+q$ and $-q$).

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, parallel-plates]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
What is the rule for the charges on the outermost surfaces of a multi-plate parallel conducting system carrying total system charge $Q_{\text{total}}$?

**Hint:**
How does total charge divide symmetrically across the outer extremities?

**Solution:**
**Answer:** The outermost surfaces of the system always carry **equal charges**, each equal to exactly half of the total system charge ($\frac{Q_{\text{total}}}{2}$).

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electrostatics, conductors, parallel-plates]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
Two large parallel plates of area $A$ carry total charges $Q$ and $2Q$. State the charge on the right face of the first plate.

**Hint:**
Apply $E = 0$ inside the first plate: total charge to the left equals total charge to the right of an internal point $P$.

**Solution:**
**Answer:** 
1. Let surfaces from left to right be $x, Q-x, y, 2M-y$.
2. For $E = 0$ inside the first plate, $x = (Q-x) + y + (2Q-y) \implies 2x = 3Q \implies x = \frac{3Q}{2}$.
3. The right face carries $Q - x = -\frac{Q}{2}$.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, cavity, assets]
- **Asset:** assets/cavity-induced-charge.webp
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
Referring to the asset diagram for a charge inside a conducting cavity, what Gaussian surface is shown inside the metal wall, and what does it prove?

**Hint:**
What is the flux through a Gaussian surface inside conducting material?

**Solution:**
**Answer:** 
1. A closed spherical dashed Gaussian surface is shown enclosing the inner cavity.
2. It proves that the total enclosed charge must be zero, confirming that an induced charge of $-q$ resides on the inner cavity wall.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrostatics, conductors, trap, cavity]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
If a hollow metal box is placed near a high-voltage charged rod, does the potential inside the box remain zero? Explain.

**Hint:**
Does electrostatic shielding guarantee zero potential inside, or zero electric field?

**Solution:**
**Answer:** 
1. **No.** Shielding guarantees that $\vec{E} = 0$ inside an empty cavity, but the electric potential $V$ inside can be non-zero (equal to the constant potential of the conducting box).
2. Only if the box is grounded ($V = 0$) will the potential inside be zero.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, cavity, parallel-plates]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
Compare the electric field inside a hollow conductor's metal wall versus inside an empty cavity when charges are present outside the conductor.

**Hint:**
Recall the values of $\vec{E}$ in both regions under electrostatic equilibrium.

**Solution:**
**Answer:** The electric field is **zero** in both the solid metal wall and inside an empty hollow cavity ($\vec{E} = 0$).

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrostatics, conductors, grounding, shells]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.md

**Front:**
Two concentric conducting spherical shells have radii $R$ and $2R$. If the outer shell is grounded while the inner shell carries charge $+Q$, what is the final potential of the outer shell?

**Hint:**
What is the defining potential of any grounded conductor?

**Solution:**
**Answer:** The potential of the outer shell becomes **zero** ($V_{\text{outer}} = 0$) because it is directly connected to the Earth.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [electrostatics, conductors, quiz]
- **Source:** public/openlearn/content/jee/physics/electrostatics/conductors-in-electrostatic-equilibrium-and-grounding.quiz.json

**Front:**
An uncharged spherical conducting shell of inner radius $R$ and outer radius $2R$ has a point charge $+q$ placed at its exact centre. What is the electric potential at a point $B$ located inside the conducting material ($R < r < 2R$)?

**Hint:**
Sum the potentials contributed by the point charge, the inner induced charge $-q$, and the outer induced charge $+q$.

**Solution:**
**Answer:** 
1. At point $B$ inside the metal wall at distance $r$: $V_B = \frac{Kq}{r} + \frac{K(-q)}{r} + \frac{Kq}{2R} = \frac{Kq}{2R}$.
2. This confirms that the potential throughout the conducting material is constant and determined entirely by the outer surface charge.
