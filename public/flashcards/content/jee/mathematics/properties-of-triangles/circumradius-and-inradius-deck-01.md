---
deckId: "jee-mathematics-properties-of-triangles-circumradius-and-inradius-deck-01"
lessonId: "jee-mathematics-properties-of-triangles-circumradius-and-inradius"
title: "Circumradius and Inradius Part 1: Definitions, Fundamental Formulas, and Basic Applications"
subject: "Mathematics"
chapter: "Properties of Triangles"
description: "Covers circumcircle definition, circumradius formulas, incentre, inradius formulas, basic side-ratio applications, and sine rule connections."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circumradius, circumcentre, geometry]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** What is the circumcircle of a triangle, and how is its geometric centre (circumcentre) located?
**Hint:** Think about the locus of points equidistant from the vertices of the triangle.
**Solution:**
**Answer:** The circumcircle is the unique circle passing through all three vertices of a triangle. Its centre (circumcentre $O$) is located at the intersection of the perpendicular bisectors of the three sides.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inradius, incentre, geometry]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** What is the incircle of a triangle, and how is its centre (incentre) determined?
**Hint:** Consider the locus of points equidistant from the sides of the triangle.
**Solution:**
**Answer:** The incircle is the largest circle that can be inscribed inside a triangle, touching all three sides. Its centre (incentre $I$) is located at the intersection of the three internal angle bisectors.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [circumcentre, incentre, relative-position]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** For a non-equilateral acute-angled triangle, where do the circumcentre ($O$) and incentre ($I$) lie relative to the triangle?
**Hint:** Recall where the perpendicular bisectors and angle bisectors meet in an acute triangle.
**Solution:**
**Answer:** Both the circumcentre $O$ and the incentre $I$ lie strictly inside an acute-angled triangle. (For a right-angled triangle, $O$ lies on the midpoint of the hypotenuse, while $I$ remains inside.)

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circumradius, sine-rule, formulas]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Asset:** assets/circumcenter-triangle.webp
- **Asset:** assets/circumcenter-triangle.webp

**Front:** State the standard expressions for circumradius $R$ in terms of sides and opposite angles using the Sine Formula.
**Hint:** Recall the extended sine rule relating $a, b, c$ to $\sin A, \sin B, \sin C$ and $2R$.
**Solution:**
**Answer:** 
$$R = \frac{a}{2\sin A} = \frac{b}{2\sin B} = \frac{c}{2\sin C}$$

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circumradius, area, formulas]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Write the formula for the circumradius $R$ of $\triangle ABC$ in terms of its side lengths $a, b, c$ and area $\Delta$.
**Hint:** Use $\sin A = \frac{2\Delta}{bc}$ substituted into $R = \frac{a}{2\sin A}$.
**Solution:**
**Answer:** 
$$R = \frac{abc}{4\Delta}$$

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inradius, area, semi-perimeter]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Asset:** assets/triangle-inscribed-circle.webp
- **Asset:** assets/triangle-inscribed-circle.webp

**Front:** State the fundamental formula for inradius $r$ in terms of triangle area $\Delta$ and semi-perimeter $s$.
**Hint:** Split the triangle into three sub-triangles meeting at the incentre $I$ with heights $r$.
**Solution:**
**Answer:** 
$$r = \frac{\Delta}{s} \quad \text{where } s = \frac{a+b+c}{2}$$

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inradius, half-angle, tangent]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Express the inradius $r$ in terms of the semi-perimeter $s$, side $a$, and half-angle tangent $\tan\frac{A}{2}$.
**Hint:** Use the identity $\tan\frac{A}{2} = \frac{\Delta}{s(s-a)}$ combined with $r = \frac{\Delta}{s}$.
**Solution:**
**Answer:** 
$$r = (s-a)\tan\frac{A}{2} = (s-b)\tan\frac{B}{2} = (s-c)\tan\frac{C}{2}$$

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inradius, circumradius, half-angle]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Write the product formula connecting inradius $r$, circumradius $R$, and the half-angle sines $\sin\frac{A}{2}, \sin\frac{B}{2}, \sin\frac{C}{2}$.
**Hint:** Express $a$ in terms of $R$ and $\sin\frac{A}{2}$, then substitute into the side-based inradius expression.
**Solution:**
**Answer:** 
$$r = 4R\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$$

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [circumradius, sine-rule, derivation]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Outline the geometric derivation of $R = \frac{a}{2\sin A}$ using the circumcentre $O$ and right-angled triangle $\triangle OBD$.
**Hint:** Drop perpendicular $OD$ to chord $BC$ and relate central angle $\angle BOC = 2A$ to radius $R$.
**Solution:**
**Answer:** 
1. Let $OD \perp BC$ with $BD = \frac{a}{2}$. The central angle is $\angle BOC = 2A$, so $\angle BOD = A$.
2. In right $\triangle OBD$, $\sin A = \frac{BD}{OB} = \frac{a/2}{R}$.
3. Rearranging gives $R = \frac{a}{2\sin A}$.

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [inradius, area, derivation]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Outline the derivation of $r = \frac{\Delta}{s}$ by joining the incentre $I$ to the vertices of $\triangle ABC$.
**Hint:** Express total area $\Delta$ as the sum of areas of $\triangle IBC$, $\triangle ICA$, and $\triangle IAB$.
**Solution:**
**Answer:** 
1. Splitting $\triangle ABC$ via incentre $I$ gives three triangles with bases $a, b, c$ and height $r$.
2. $\Delta = \frac{1}{2}ar + \frac{1}{2}br + \frac{1}{2}cr = \left(\frac{a+b+c}{2}\right)r = sr$.
3. Dividing by $s$ yields $r = \frac{\Delta}{s}$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [circumradius, sine-rule, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** In $\triangle ABC$, if $a = 5$, $b = 12$, and $c = 13$, find its circumradius $R$.
**Hint:** First check if the triangle is right-angled using Pythagoras theorem, then use $R = \frac{abc}{4\Delta}$.
**Solution:**
**Answer:** 
1. Since $5^2 + 12^2 = 13^2$, $\Delta = \frac{1}{2}(5)(12) = 30$.
2. Using $R = \frac{abc}{4\Delta}$:
$$R = \frac{5 \times 12 \times 13}{4 \times 30} = \frac{780}{120} = \frac{13}{2}$$

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [inradius, area, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** If the area of $\triangle ABC$ is $\Delta = 24$ and its perimeter is $24$, what is its inradius $r$?
**Hint:** Find the semi-perimeter $s$ first, then apply $r = \frac{\Delta}{s}$.
**Solution:**
**Answer:** 
1. Semi-perimeter $s = \frac{\text{Perimeter}}{2} = \frac{24}{2} = 12$.
2. Using $r = \frac{\Delta}{s}$:
$$r = \frac{24}{12} = 2$$

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [sine-rule, ratio, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** The angles of a triangle are in the ratio $4 : 1 : 1$. Find the ratio of its greatest side to its perimeter.
**Hint:** Solve for angles $A, B, C$ ($120^\circ, 30^\circ, 30^\circ$) and use side lengths proportional to $\sin A, \sin B, \sin C$.
**Solution:**
**Answer:** 
1. Angles are $120^\circ, 30^\circ, 30^\circ$. Sides are proportional to $\sin 120^\circ = \frac{\sqrt{3}}{2}$ and $\sin 30^\circ = \frac{1}{2}$.
2. Let sides be $\sqrt{3}k, k, k$. Perimeter is $(2 + \sqrt{3})k$.
3. Ratio = $\frac{\sqrt{3}k}{(2 + \sqrt{3})k} = \frac{\sqrt{3}}{2 + \sqrt{3}}$.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [circumradius, inradius, ratio, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** In $\triangle ABC$, if sides are in the ratio $a : b : c = 5 : 6 : 7$, find the ratio $\frac{R}{r}$.
**Hint:** Use the identity $\frac{R}{r} = \frac{abc}{4(s-a)(s-b)(s-c)}$ after setting $a=5k, b=6k, c=7k$.
**Solution:**
**Answer:** 
1. Let $a = 5k, b = 6k, c = 7k \implies s = 9k$.
2. $s-a = 4k, s-b = 3k, s-c = 2k$.
3. $\frac{R}{r} = \frac{(5k)(6k)(7k)}{4(4k)(3k)(2k)} = \frac{210}{96} = \frac{35}{16}$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [circumcentre, incentre, comparison]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Contrast the definitions and construction methods of the circumcentre versus the incentre of a triangle.
**Hint:** One uses perpendicular bisectors of sides; the other uses internal angle bisectors.
**Solution:**
**Answer:** 
1. **Circumcentre ($O$):** Intersection of perpendicular bisectors of the sides; equidistant from vertices ($OA = OB = OC = R$).
2. **Incentre ($I$):** Intersection of internal angle bisectors; equidistant from sides (perpendicular distance to sides is $r$).

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [circumradius, inradius, equilateral-triangle]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** For an equilateral triangle of side $a$, what are the exact values of $R$ and $r$, and what is their ratio $\frac{R}{r}$?
**Hint:** Use $\Delta = \frac{\sqrt{3}}{4}a^2$ and $s = \frac{3a}{2}$ to compute $R = \frac{a}{\sqrt{3}}$ and $r = \frac{a}{2\sqrt{3}}$.
**Solution:**
**Answer:** 
1. $R = \frac{a^3}{4(\frac{\sqrt{3}}{4}a^2)} = \frac{a}{\sqrt{3}}$ and $r = \frac{\frac{\sqrt{3}}{4}a^2}{\frac{3a}{2}} = \frac{a}{2\sqrt{3}}$.
2. Ratio $\frac{R}{r} = \frac{a/\sqrt{3}}{a/(2\sqrt{3})} = 2$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, circumradius, trap]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** Explain why writing $R = \frac{a}{\sin A}$ or $R = \frac{abc}{2\Delta}$ is a common student trap in JEE calculations.
**Hint:** Recall the sine rule statement and the denominator factor in $R = \frac{abc}{4\Delta}$.
**Solution:**
**Answer:** 
1. By the sine rule, $\frac{a}{\sin A} = 2R$, so $R = \frac{a}{2\sin A}$ (missing the factor of $2$ is a frequent error).
2. Similarly, area $\Delta = \frac{abc}{4R}$, which rearranges to $R = \frac{abc}{4\Delta}$, not $2\Delta$.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, inradius, trap]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Front:** A student calculates inradius $r$ by dividing triangle area $\Delta$ by the full perimeter $2s$ ($a+b+c$). Identify the error and correct formula.
**Hint:** Recall the sub-triangle area sum $\Delta = \frac{1}{2}ar + \frac{1}{2}br + \frac{1}{2}cr = sr$.
**Solution:**
**Answer:** 
1. Dividing $\Delta$ by $2s$ gives $\frac{r}{2}$, which is incorrect.
2. The correct formula uses the semi-perimeter $s$: $r = \frac{\Delta}{s} = \frac{2\Delta}{a+b+c}$.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [circumcircle, diagram, visualization]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.md

**Asset:** assets/circumcenter-triangle.webp
- **Asset:** assets/circumcenter-triangle.webp

**Front:** Based on the circumcircle diagram, describe the geometric relationship between side $BC$, radius $R$, and angle $A$ subtended at vertex $A$.
**Hint:** Use the inscribed angle theorem connecting angle at circumference ($A$) to angle at centre ($2A$).
**Solution:**
**Answer:** 
1. The angle subtended by chord $BC$ at centre $O$ is $2A$.
2. Dropping a perpendicular from $O$ to $BC$ creates a right triangle where $\sin A = \frac{BC/2}{R} = \frac{a}{2R}$, proving $R = \frac{a}{2\sin A}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, circumradius, inradius, practice]
- **Source:** public/openlearn/content/jee/mathematics/properties-of-triangles/circumradius-and-inradius.quiz.json

**Front:** In $\triangle ABC$, if $b = 3$, $c = 4$, and $B = \frac{\pi}{3}$, how many such triangles exist based on the sine rule check?
**Hint:** Compute $\sin C$ using $\frac{\sin B}{b} = \frac{\sin C}{c}$ and check whether $\sin C \le 1$.
**Solution:**
**Answer:** 
1. Using sine rule: $\frac{\sin(\pi/3)}{3} = \frac{\sin C}{4} \implies \sin C = \frac{4(\sqrt{3}/2)}{3} = \frac{2}{\sqrt{3}} \approx 1.155$.
2. Since $\sin C > 1$, no such real angle $C$ exists. Thus, the number of triangles is $0$.
