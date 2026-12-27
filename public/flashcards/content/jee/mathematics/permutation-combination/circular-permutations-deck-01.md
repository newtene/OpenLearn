---
deckId: "jee-mathematics-permutation-combination-circular-permutations-deck-01"
lessonId: "jee-mathematics-permutation-combination-circular-permutations"
title: "Circular Permutations Deck 1"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Comprehensive flashcard deck covering definitions, theorems, derivations, and applications of circular permutations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circular-permutations, fundamentals]
- **Source:** lesson-intro

**Front:** What is the fundamental difference between a linear permutation and a circular permutation regarding arrangement paths?
**Hint:** Think about whether the arrangement has a designated start and end or forms a closed loop.
**Solution:**
**Answer:**
1. A linear permutation arranges objects in a straight row that possesses a well-defined start and end.
2. A circular permutation arranges objects along a closed curve (such as a circle) where there is no start or end point.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circular-permutations, reference-point]
- **Source:** lesson-intro

**Front:** Why must we fix one object at a fixed position when counting circular arrangements?
**Hint:** Consider what happens when all objects are shifted simultaneously around a circle.
**Solution:**
**Answer:**
1. A circle lacks a natural starting point, meaning cyclic shifts produce identical relative orderings.
2. Fixing one object acts as a reference point to break rotational symmetry and prevent overcounting.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [circular-permutations, equivalence]
- **Source:** theorem-1

**Front:** Under what physical condition are clockwise and anticlockwise circular arrangements treated as distinct (clockwise $\neq$ anticlockwise)?
**Hint:** Think about seating arrangements around a rigid dining table or merry-go-round.
**Solution:**
**Answer:**
1. When the arrangement cannot be flipped or inverted in space (e.g., people seated at a table or children on a merry-go-round).
2. In these scenarios, who sits to an individual's immediate left versus right is distinguishable and creates a new arrangement.

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [circular-permutations, necklaces, garlands]
- **Source:** theorem-2

**Front:** Why are clockwise and anticlockwise arrangements considered identical (clockwise = anticlockwise) for necklaces and garlands?
**Hint:** Consider 3D space operations like picking up and flipping a necklace over.
**Solution:**
**Answer:**
1. Necklaces and garlands can be picked up and flipped over in 3D space.
2. Flipping reverses the orientation—turning clockwise order into anticlockwise order—without altering the physical necklace.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circular-permutations, formula, distinct-objects]
- **Source:** theorem-1

**Front:** What is the formula for the number of circular permutations of $n$ distinct objects when clockwise and anticlockwise orders are distinct?
**Hint:** It relates to the linear permutation count $n!$ divided by the number of rotational shifts.
**Solution:**
**Answer:**
1. For $n$ distinct objects with clockwise $\neq$ anticlockwise, the number of circular permutations is:
$$ (n - 1)! $$
2. Derived by fixing 1 object and arranging the remaining $n - 1$ objects linearly.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circular-permutations, formula, symmetry]
- **Source:** theorem-2

**Front:** What is the formula for the number of circular permutations of $n$ distinct objects when clockwise and anticlockwise orders are identical (e.g., necklaces), for $n \ge 3$?
**Hint:** Take the distinct-orientation circular count and divide by the number of mirror-image flips.
**Solution:**
**Answer:**
1. For $n$ distinct objects with clockwise $=$ anticlockwise ($n \ge 3$), the formula is:
$$ \frac{(n - 1)!}{2} $$
2. Dividing by $2$ accounts for the pairing of each clockwise arrangement with its flipped anticlockwise mirror image.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [circular-permutations, selection, formula]
- **Source:** theorem-1-extension

**Front:** What is the formula to arrange $r$ objects chosen from $n$ distinct objects in a circle when clockwise $\neq$ anticlockwise ($1 \le r \le n$)?
**Hint:** Combine combinations (${}^nC_r$) with circular arrangement formulas.
**Solution:**
**Answer:**
1. First, select $r$ objects from $n$ in ${}^nC_r$ ways.
2. Then, arrange the $r$ selected objects in a circle in $(r - 1)!$ ways.
3. Total number of arrangements is:
$$ {}^nC_r \times (r - 1)! $$

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [circular-permutations, selection, necklaces]
- **Source:** theorem-2-extension

**Front:** What is the formula to form a necklace using $r$ distinct beads chosen from $n$ distinct beads ($3 \le r \le n$)?
**Hint:** Apply selection, circular arrangement, and account for 3D flipping symmetry.
**Solution:**
**Answer:**
1. Select $r$ beads from $n$ in ${}^nC_r$ ways.
2. Arrange the $r$ beads in a circle where clockwise equals anticlockwise: $\frac{(r - 1)!}{2}$.
3. Total number of necklaces is:
$$ \frac{{}^nC_r \times (r - 1)!}{2} $$

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [circular-permutations, proof, theorem-1]
- **Source:** theorem-1

**Front:** Derive the formula $(n - 1)!$ for $n$ distinct objects by relating circular permutations to linear permutations using a cutting argument.
**Hint:** Imagine cutting a circular arrangement at $n$ different positions to form linear rows.
**Solution:**
**Answer:**
1. Let $x$ be the number of distinct circular permutations of $n$ objects.
2. Cutting any single circular arrangement at $n$ different positions produces $n$ distinct linear permutations.
3. Thus, $x$ circular permutations generate $n \cdot x$ linear permutations. Since total linear permutations equal $n!$:
$$ n \cdot x = n! \implies x = \frac{n!}{n} = (n - 1)! $$

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [circular-permutations, proof, symmetry-division]
- **Source:** theorem-2

**Front:** Explain why dividing by $2$ in Theorem 2 applies only for $n \ge 3$ and yields $1$ for $n = 1, 2$.
**Hint:** Test what happens when you flip a 1-bead or 2-bead ring in 3D space.
**Solution:**
**Answer:**
1. For $n = 1$ and $n = 2$, flipping the circular arrangement in 3D space does not produce a new distinct physical arrangement—it results in the exact same configuration.
2. Therefore, no distinct twin pairs exist for $n = 1, 2$, so the count remains $1$.
3. For $n \ge 3$, each configuration has a distinct non-self-inverse mirror image, creating exact pairs that justify dividing by $2$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [circular-permutations, application, tables]
- **Source:** example-2

**Front:** In how many ways can 10 children sit on a merry-go-round relative to one another?
**Hint:** Use Theorem 1 since merry-go-round seats are fixed in handedness (clockwise $\neq$ anticlockwise).
**Solution:**
**Answer:**
1. Here $n = 10$ and clockwise $\neq$ anticlockwise.
2. Apply the formula $(n - 1)!$:
$$ (10 - 1)! = 9! = 362880 $$

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [circular-permutations, application, selection]
- **Source:** example-3

**Front:** Find the number of ways to select 4 people from 7 and seat them around a round table (clockwise $\neq$ anticlockwise).
**Hint:** Compute ${}^7C_4$ first, then multiply by the circular arrangement of 4 people.
**Solution:**
**Answer:**
1. Select 4 people from 7 in ${}^7C_4 = \frac{7 \times 6 \times 5 \times 4}{4 \times 3 \times 2 \times 1} = 35$ ways.
2. Arrange 4 people in a circle: $(4 - 1)! = 3! = 6$ ways.
3. Total ways: $35 \times 6 = 210$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [circular-permutations, application, garlands]
- **Source:** example-4

**Front:** How many distinct garlands can be formed using 6 different flowers chosen from 10 different flowers?
**Hint:** Use the garland formula with $n = 10$ and $r = 6$, remembering that garlands can be flipped.
**Solution:**
**Answer:**
1. Select 6 flowers from 10: ${}^{10}C_6 = {}^{10}C_4 = 210$ ways.
2. Arrange 6 flowers into a garland: $\frac{(6 - 1)!}{2} = \frac{120}{2} = 60$ ways.
3. Total garlands: $210 \times 60 = 12600$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [circular-permutations, application, neighbours]
- **Source:** example-5

**Front:** Find the number of ways to seat 9 people at a round table so that no two arrangements give everyone the same neighbours.
**Hint:** "Same neighbours" means clockwise and anticlockwise seating orders are treated as identical.
**Solution:**
**Answer:**
1. Reversing a seating order swaps each person's left and right neighbours, keeping the neighbour set identical. Thus, clockwise $=$ anticlockwise.
2. Apply Theorem 2 with $n = 9$:
$$ \frac{(9 - 1)!}{2} = \frac{8!}{2} = \frac{40320}{2} = 20160 $$

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [linear, circular, comparison]
- **Source:** decision-flow

**Front:** Compare the number of arrangements of 6 distinct objects in a linear row versus around a circular table (clockwise $\neq$ anticlockwise).
**Hint:** One uses $n!$ while the other fixes a reference point giving $(n-1)!$.
**Solution:**
**Answer:**
1. Linear arrangement: $6! = 720$ (start and end points exist, shifting creates new arrangements).
2. Circular arrangement: $(6 - 1)! = 5! = 120$ (no start point, rotational shifts are identical).
3. The circular count is $\frac{1}{n}$ times the linear count.

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [table, necklace, comparison]
- **Source:** theorem-1-vs-theorem-2

**Front:** Compare the number of ways 5 people sit at a round table versus 5 beads strung into a necklace.
**Hint:** Table seating has fixed handedness; necklaces can be flipped in 3D space.
**Solution:**
**Answer:**
1. Round table seating (Theorem 1): $(5 - 1)! = 4! = 24$ ways (clockwise $\neq$ anticlockwise).
2. Necklace (Theorem 2): $\frac{(5 - 1)!}{2} = \frac{24}{2} = 12$ ways (clockwise $=$ anticlockwise due to 3D flipping).

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, circular-permutations, factorial]
- **Source:** traps

**Front:** Spot the error: A student claims that 7 guests at a round table can be seated in $7!$ ways. Why is this incorrect?
**Hint:** Think about rotational symmetry on a round table.
**Solution:**
**Answer:**
1. **Error:** Treating a circular table arrangement like a linear row of 7 chairs ($7!$).
2. **Correction:** A round table has no fixed starting chair; rotating all guests by 1 seat yields the same arrangement. One guest must be fixed, making the correct count $(7 - 1)! = 6! = 720$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, edge-cases, domain]
- **Source:** traps

**Front:** Why does the formula $\frac{(n-1)!}{2}$ fail or give non-integer results if applied blindly to $n = 2$ beads on a necklace?
**Hint:** Evaluate the formula for $n = 2$ and check physical reality.
**Solution:**
**Answer:**
1. Substituting $n = 2$ into $\frac{(2 - 1)!}{2}$ gives $\frac{1!}{2} = \frac{1}{2}$, which is impossible since arrangements must be whole numbers.
2. Physically, 2 beads on a string can only be arranged in $1$ unique way. The formula $\frac{(n-1)!}{2}$ applies strictly for $n \ge 3$.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, symmetry, visualization]
- **Source:** theorem-2-assets

**Asset:** assets/bracelets-symmetry.webp
**Front:** Based on the diagram illustrating bracelet symmetry, why do circular arrangements with 3 red and 3 green beads reduce by a factor of 2?
**Hint:** Look at how reflection and rotation interact in bracelet structures.
**Solution:**
**Answer:**
1. The diagram shows that rotating beads and flipping the bracelet over produce identical spatial configurations.
2. Each clockwise bead sequence shares its physical layout with its reflected/flipped twin, cutting the total unique structural count in half.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-anchor, advanced-problem, circular-permutations]
- **Source:** quiz-adapted

**Front:** Let $X$ be the number of circular permutations of 5 objects chosen from 8 distinct objects (clockwise $\neq$ anticlockwise), and $Y$ be the number of necklaces formed from 5 objects chosen from the same 8 objects. Find the numerical value of $X - Y$.
**Hint:** Compute $X = {}^8C_5 \times 4!$ and $Y = \frac{{}^8C_5 \times 4!}{2}$, then find their difference.
**Solution:**
**Answer:**
1. Compute $X = {}^8C_5 \times (5 - 1)! = 56 \times 24 = 1344$.
2. Compute $Y = \frac{{}^8C_5 \times (5 - 1)!}{2} = \frac{1344}{2} = 672$.
3. Difference: $X - Y = 1344 - 672 = 672$.
