---
deckId: "jee-physics-electrostatics-electric-field-of-continuous-charge-distributions-deck-03"
lessonId: "jee-physics-electrostatics-electric-field-of-continuous-charge-distributions"
title: "Charged Discs, Annular Discs, and Infinite Sheets"
subject: "Physics"
chapter: "Electrostatics"
description: "Flashcards covering uniformly charged discs, annular discs with holes, infinite sheets, thick slabs, and finite-width strips."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [charged-disc, surface-charge]
- **Source:** Electric Field of Continuous Charge Distributions (Uniformly Charged Solid Disc)
- **Asset:** assets/charged-disc-axial-field.webp

**Front:** How is a solid circular disc of radius $R$ and uniform surface charge density $\sigma$ mathematically decomposed to find its axial electric field?

**Hint:** Think of concentric elemental rings.

**Solution:**
**Answer:** It is decomposed into concentric elemental thin rings of radius $y$ and width $dy$, where each elemental ring has area $2\pi y\,dy$ and charge $dq = \sigma(2\pi y\,dy)$.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [charged-disc, axial-field]
- **Source:** Electric Field of Continuous Charge Distributions (Uniformly Charged Solid Disc)

**Front:** State the exact formula for the electric field $E$ at distance $x$ along the central axis of a uniformly charged solid disc of radius $R$ and surface charge density $\sigma$.

**Hint:** Integrate the ring field contribution from $y = 0$ to $y = R$.

**Solution:**
**Answer:** $E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{x}{\sqrt{R^2 + x^2}}\right)$, directed along the axis away from the disc.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [infinite-sheet, electric-field]
- **Source:** Electric Field of Continuous Charge Distributions (Uniformly Charged Infinite Sheet and Two-Sided Sheet)

**Front:** What is the electric field magnitude near an infinite non-conducting sheet of uniform surface charge density $\sigma$, and how does it vary with distance?

**Hint:** Take the limit as $R \to \infty$ or $x \ll R$ in the disc formula.

**Solution:**
**Answer:** $E = \frac{\sigma}{2\varepsilon_0}$, which is completely uniform and independent of the perpendicular distance $r$ from the sheet.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [annular-disc, axial-field]
- **Source:** Electric Field of Continuous Charge Distributions (Annular Disc with a Concentric Hole)

**Front:** What is the axial electric field at distance $x$ for an annular disc with inner radius $r$, outer radius $R$, and surface charge density $\sigma$?

**Hint:** Integrate elemental rings from $y = r$ to $y = R$ or use superposition of two complete discs.

**Solution:**
**Answer:** $E = \frac{\sigma x}{2\varepsilon_0}\left(\frac{1}{\sqrt{x^2 + r^2}} - \frac{1}{\sqrt{x^2 + R^2}}\right)$.

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [annular-disc, superposition]
- **Source:** Electric Field of Continuous Charge Distributions (Annular Disc with a Concentric Hole)

**Front:** Explain the superposition method for finding the electric field of an annular disc (inner radius $r$, outer radius $R$) without performing a direct integral.

**Hint:** Combine a complete disc of radius $R$ with surface charge density $+\sigma$ and a disc of radius $r$ with $-\sigma$.

**Solution:**
**Answer:** 
1. Imagine the annular disc as a complete solid disc of radius $R$ with charge density $+\sigma$.
2. Superimpose a smaller disc of radius $r$ with charge density $-\sigma$ over the central hole region.
3. Add their respective axial fields: $E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{x}{\sqrt{R^2+x^2}}\right) - \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{x}{\sqrt{r^2+x^2}}\right) = \frac{\sigma x}{2\varepsilon_0}\left(\frac{1}{\sqrt{x^2+r^2}} - \frac{1}{\sqrt{x^2+R^2}}\right)$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [thick-slab, interior-field]
- **Source:** Electric Field of Continuous Charge Distributions (Thick Infinite Slab of Thickness $t$)

**Front:** What is the electric field inside an infinitely large non-conducting slab of thickness $t$ and uniform volume charge density $\rho$ at distance $x$ from its central symmetry plane ($x \le t/2$)?

**Hint:** Use the slab splitting method into left and right sub-slabs.

**Solution:**
**Answer:** $E = \frac{\rho x}{\varepsilon_0}$, which varies linearly with distance $x$ from the central plane.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [thick-slab, exterior-field]
- **Source:** Electric Field of Continuous Charge Distributions (Thick Infinite Slab of Thickness $t$)

**Front:** What is the electric field outside an infinitely large non-conducting slab of thickness $t$ and volume charge density $\rho$ at distance $x > t/2$ from its central plane?

**Hint:** Treat the entire slab as an infinite sheet of total surface charge density equivalent.

**Solution:**
**Answer:** $E = \frac{\rho t}{2\varepsilon_0}$, which is constant and independent of distance $x$ outside the slab.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [two-sided-sheet, total-charge]
- **Source:** Electric Field of Continuous Charge Distributions (Uniformly Charged Infinite Sheet and Two-Sided Sheet)

**Front:** An isolated infinite sheet carries charges $Q_1$ and $Q_2$ on its two faces. Does the electric field in front of the sheet depend on how the charge is split between the faces?

**Hint:** Combine fields from both faces: $E = \frac{Q_1+Q_2}{2A\varepsilon_0}$.

**Solution:**
**Answer:** No, the electric field depends only on the **total charge** $Q = Q_1 + Q_2$ ($E = \frac{Q}{2A\varepsilon_0}$), regardless of how the charge is distributed between the two faces.

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [disc, sheet, limit]
- **Source:** Electric Field of Continuous Charge Distributions (Uniformly Charged Solid Disc)

**Front:** Under what limiting condition does the electric field of a uniformly charged finite solid disc reduce to that of an infinite sheet?

**Hint:** Compare disc radius $R$ with axial distance $x$ ($x \ll R$).

**Solution:**
**Answer:** When the field point is very close to the disc compared to its radius ($x \ll R$), the term $\frac{x}{\sqrt{R^2+x^2}} \to 0$, reducing the disc formula $E = \frac{\sigma}{2\varepsilon_0}(1 - \frac{x}{\sqrt{R^2+x^2}})$ to the infinite sheet formula $E = \frac{\sigma}{2\varepsilon_0}$.

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [thick-slab, field-behavior, interior-exterior]
- **Source:** Electric Field of Continuous Charge Distributions (Thick Infinite Slab of Thickness $t$)

**Front:** Contrast how the electric field varies with distance $x$ inside versus outside a uniformly charged thick slab.

**Hint:** Inside: $E \propto x$; Outside: $E = \text{constant}$.

**Solution:**
**Answer:** Inside the slab ($x \le t/2$), the electric field increases linearly with distance from the center ($E = \frac{\rho x}{\varepsilon_0}$). Outside the slab ($x > t/2$), the electric field remains completely constant ($E = \frac{\rho t}{2\varepsilon_0}$).

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, conductor, non-conducting-sheet]
- **Source:** Electric Field of Continuous Charge Distributions (Common Mistakes and JEE Traps)

**Front:** What is the classic mistake regarding the electric field formula of a thin sheet versus a conductor, and what are their correct formulas?

**Hint:** $\frac{\sigma}{2\varepsilon_0}$ vs $\frac{\sigma}{\varepsilon_0}$.

**Solution:**
**Answer:** The mistake is confusing a non-conducting thin sheet ($E = \frac{\sigma}{2\varepsilon_0}$) with a conductor surface ($E = \frac{\sigma}{\varepsilon_0}$, which has electric fields on both sides adding up or is bounded by conducting metal).

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [infinite-sheet, field-lines, diagram]
- **Source:** Electric Field of Continuous Charge Distributions (Uniformly Charged Infinite Sheet and Two-Sided Sheet)
- **Asset:** content/jee/physics/capacitance/assets/charged-sheet-electric-field.webp

**Front:** Describe the appearance and direction of the electric field lines emerging from a uniformly charged infinite sheet in the field diagram.

**Hint:** Look at how field lines leave flat surfaces.

**Solution:**
**Answer:** The field lines are straight, parallel, equally spaced lines emerging perpendicularly outward from both faces of the sheet, reflecting uniform field strength everywhere in space.

## Card 13
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-slab, calculation]
- **Source:** Electric Field of Continuous Charge Distributions (Quick Check 3 & Slab Formula)

**Front:** An infinite slab of thickness $t = 0.2\text{ m}$ has volume charge density $\rho = 8.85 \times 10^{-9}\text{ C/m}^3$. What is the electric field magnitude outside the slab at $x = 0.15\text{ m}$? ($\varepsilon_0 = 8.85 \times 10^{-12}\text{ F/m}$)

**Hint:** Use $E_{\text{outside}} = \frac{\rho t}{2\varepsilon_0}$.

**Solution:**
**Answer:** $E = \frac{(8.85 \times 10^{-9})(0.2)}{2(8.85 \times 10^{-12})} = \frac{1.77 \times 10^{-9}}{1.77 \times 10^{-11}} = 100\text{ N/C}$.

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [finite-width-strip, plane]
- **Source:** Electric Field of Continuous Charge Distributions (Finite-Width Infinite Strip)

**Front:** What is the electric field at distance $d$ in the plane of an infinitely long, finite-width $w$ strip with surface charge density $\sigma$?

**Hint:** Integrate elemental wire strips of width $dx$ from $d$ to $d+w$.

**Solution:**
**Answer:** $E = \frac{\sigma}{2\pi\varepsilon_0}\ln\left(\frac{d + w}{d}\right)$.

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [finite-width-strip, symmetry-axis]
- **Source:** Electric Field of Continuous Charge Distributions (Finite-Width Infinite Strip)

**Front:** What is the electric field at perpendicular distance $d$ on the symmetry plane of an infinitely long strip of width $w$ and surface charge density $\sigma$?

**Hint:** Integrate $2\int dE\cos\theta$ across $-w/2$ to $+w/2$.

**Solution:**
**Answer:** $E = \frac{\sigma}{\pi\varepsilon_0}\tan^{-1}\left(\frac{w}{2d}\right)$.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [disc-point-charge, limit]
- **Source:** Electric Field of Continuous Charge Distributions (Uniformly Charged Solid Disc)

**Front:** How does the axial electric field of a charged disc behave at very large distances ($x \gg R$), and what does it simplify to?

**Hint:** Substitute $\left(1 + \frac{R^2}{x^2}\right)^{-1/2} \approx 1 - \frac{R^2}{2x^2}$.

**Solution:**
**Answer:** It simplifies to $E \approx \frac{Q}{4\pi\varepsilon_0 x^2}$, showing that a solid disc behaves like a point charge $Q = \sigma\pi R^2$ from far away.

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [slab, symmetry-plane]
- **Source:** Electric Field of Continuous Charge Distributions (Thick Infinite Slab of Thickness $t$)

**Front:** What is the electric field at the exact central symmetry plane ($x = 0$) inside a uniformly charged thick slab?

**Hint:** Substitute $x = 0$ into $E = \frac{\rho x}{\varepsilon_0}$.

**Solution:**
**Answer:** $E = 0$ at the central symmetry plane due to equal and opposite contributions from the left and right halves of the slab.

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [sheet-disc-annulus, summary]
- **Source:** Electric Field of Continuous Charge Distributions (Summary Table)

**Front:** Compare the distance dependence of $E$ very close to an infinite sheet versus far away from a finite disc.

**Hint:** Sheet is constant; disc far away is $\propto 1/x^2$.

**Solution:**
**Answer:** Near an infinite sheet, $E$ is constant and independent of distance ($E = \frac{\sigma}{2\varepsilon_0}$). Far from a finite disc, $E$ falls off as an inverse-square law ($E \propto \frac{1}{x^2}$) like a point charge.

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-sheet, calculation]
- **Source:** Electric Field of Continuous Charge Distributions (Quick Check & Sheet Formula)

**Front:** An infinite non-conducting sheet has surface charge density $\sigma = 1.77 \times 10^{-8}\text{ C/m}^2$. What is the electric field magnitude produced by this sheet? ($\varepsilon_0 = 8.85 \times 10^{-12}\text{ F/m}$)

**Hint:** Use $E = \frac{\sigma}{2\varepsilon_0}$.

**Solution:**
**Answer:** $E = \frac{1.77 \times 10^{-8}}{2(8.85 \times 10^{-12})} = \frac{1.77 \times 10^{-8}}{1.77 \times 10^{-11}} = 1000\text{ N/C}$.

## Card 20
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [disc-integration, substitution]
- **Source:** Electric Field of Continuous Charge Distributions (Uniformly Charged Solid Disc)

**Front:** What substitution is used to evaluate the integral $\int_0^R \frac{y\,dy}{(x^2+y^2)^{3/2}}$ when finding the axial field of a disc?

**Hint:** Let $t = x^2 + y^2$, so $dt = 2y\,dy$.

**Solution:**
**Answer:** Setting $t = x^2 + y^2$ gives $dt = 2y\,dy$, transforming the integral to $\frac{1}{2}\int t^{-3/2}\,dt = -t^{-1/2} = -\frac{1}{\sqrt{x^2+y^2}}$, evaluated from $y = 0$ to $R$.
