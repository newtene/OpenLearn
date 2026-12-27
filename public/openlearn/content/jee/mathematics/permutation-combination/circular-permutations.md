# Circular Permutations

## Introduction

Suppose 5 friends sit in a row of 5 chairs at a movie theater, and then everyone shifts one seat to the right (with the person at the end moving to the front). In a straight line, that creates a brand-new seating arrangement because who sits at the "first" and "last" seats has changed. Now imagine the same 5 friends sitting around a circular dining table. If everyone shifts one seat clockwise, every single person still has the exact same person to their left and the exact same person to their right no one's relative position has changed at all!

Counting arrangements around a closed loop is called **circular permutation**. It shows up constantly in JEE Mathematics from seating people around round tables and children on merry-go-rounds to stringing beads into necklaces and flowers into garlands.

**Prerequisites:** Before starting, you should be comfortable with the **Fundamental Principle of Counting (FPC)**, factorial notation ($n!$), linear permutations (${}^nP_r = \frac{n!}{(n-r)!}$), and combinations (${}^nC_r = \frac{n!}{r!(n-r)!}$).

---

## Linear vs. Circular Permutations

A **linear permutation** is an arrangement of objects in a straight row, where there is a well-defined start and end. A **circular permutation** is an arrangement of objects along a closed curve (such as a circle), where there is no start or end.

Because a circle has no fixed starting point, rotating all objects together does not create a new arrangement. To count circular arrangements without overcounting rotations, we **fix one object** at any position to serve as a reference point, and then arrange the remaining objects relative to it just like a linear arrangement.

| Feature | Linear Permutation | Circular Permutation (Clockwise $\neq$ Anticlockwise) |
|---|---|---|
| Arrangement path | Straight row (has start and end) | Closed curve (no start or end) |
| Reference point | Position 1 is naturally fixed | Must fix 1 object as a reference point |
| Effect of shifting every object by 1 step | Produces a **different** arrangement | Produces the **same** arrangement |
| Number of arrangements of $n$ distinct objects | $n!$ | $(n-1)!$ |

Use this decision flow whenever you encounter a circular arrangement problem:

```mermaid
flowchart TD
    A["Arrange objects in a circle"] --> B{"Are all n objects used, or r out of n?"}
    B -->|"All n objects"| C{"Is clockwise = anticlockwise?"}
    B -->|"r out of n objects"| D{"Is clockwise = anticlockwise?"}
    C -->|"No (e.g., merry-go-round, standard table)"| E["(n - 1)!"]
    C -->|"Yes (e.g., necklace, garland, same neighbours)"| F["(n - 1)! / 2 for n >= 3"]
    D -->|"No"| G["nCr * (r - 1)!"]
    D -->|"Yes"| H["nCr * (r - 1)! / 2 for r >= 3"]
```

---

## Theorem 1: Circular Permutations of Distinct Objects (Clockwise $\neq$ Anticlockwise)

**Theorem 1:** The number of circular permutations of $n$ distinct objects, when clockwise and anticlockwise orders are treated as **different**, is:

$$
(n - 1)!
$$

**Proof (Using 5 Objects $A, B, C, D, E$):**

Consider 5 distinct objects $A, B, C, D, E$ to be arranged around a closed curve. Let the total number of distinct circular permutations be $x$.

Take any single circular permutation say, $A, B, C, D, E$ placed in clockwise order around the circle. If we cut the circle at 5 different places to lay the objects out in a straight line, this **one** circular permutation generates **5 different linear permutations**:

$$
ABCDE, \quad EABCD, \quad DEABC, \quad CDEAB, \quad BCDEA
$$

Every circular permutation of 5 objects corresponds to 5 linear permutations in this exact way. Therefore, $x$ circular permutations correspond to $5x$ linear permutations. Since the total number of linear permutations of 5 distinct objects is $5!$, we have:

$$
x \times 5 = 5!
$$

$$
x = \frac{5!}{5} = \frac{5 \times (5 - 1)!}{5} = (5 - 1)! = 4! = 24
$$

Generalizing to $n$ distinct objects ($n \ge 1$), each circular permutation corresponds to $n$ linear permutations, so:

$$
nx = n! \implies x = \frac{n!}{n} = (n - 1)!
$$

**Extension   Selecting $r$ out of $n$ Distinct Objects:**

If we take $r$ objects at a time out of $n$ distinct objects ($1 \le r \le n$) and arrange them in a circle (with clockwise $\neq$ anticlockwise):

1. First, select $r$ distinct objects from $n$ objects in ${}^nC_r$ ways.
2. Then, arrange these $r$ selected objects around a circle in $(r - 1)!$ ways.

By the Fundamental Principle of Counting, the total number of circular permutations is:

$$
{}^nC_r \times (r - 1)!
$$

*(Note: When $r = n$, ${}^nC_n \times (n - 1)! = 1 \times (n - 1)! = (n - 1)!$, which matches Theorem 1.)*

### Example 1: Circular Arrangement Proof with 5 Objects (Easy)

In how many ways can 5 distinct letters $A, B, C, D, E$ be arranged around a circle if clockwise and anticlockwise arrangements are considered different? Verify the edge case when $n = 1$.

**Idea / Strategy:** Fix one letter (say $A$) to break the rotational symmetry, then arrange the remaining 4 letters linearly.

**Solution:**

1. Place $A$ at any fixed spot on the circle. There is only $1$ way to do this because all spots on an empty circle are identical.
2. The remaining 4 letters ($B, C, D, E$) now have 4 distinct positions relative to $A$ (1st clockwise from $A$, 2nd clockwise from $A$, 3rd clockwise from $A$, and 4th clockwise from $A$).
3. Arrange these 4 letters in $4!$ ways:

$$
(5 - 1)! = 4! = 4 \times 3 \times 2 \times 1 = 24
$$

**Edge-case check ($n = 1$):** For $n = 1$ object, the formula gives $(1 - 1)! = 0! = 1$, which makes sense because 1 object can be placed on a circle in only 1 way.

### Example 2: 10 Children on a Merry-Go-Round (Easy)

Find the number of ways in which 10 children can sit on a merry-go-round relative to one another.

**Idea / Strategy:** On a merry-go-round, who sits to a child's left versus right is distinguishable (you cannot flip a merry-go-round upside down), so clockwise and anticlockwise arrangements are **different**.

**Solution:**

1. Here $n = 10$ distinct children, and clockwise $\neq$ anticlockwise.
2. Apply Theorem 1 directly:

$$
\text{Required ways} = (10 - 1)! = 9! = 362880
$$

### Example 3: Selecting and Arranging $r$ Objects out of $n$ in a Circle (Medium)

In how many ways can 4 people be selected from a group of 7 people and seated around a circular table, if clockwise and anticlockwise seating orders are treated as distinct?

**Idea / Strategy:** Break the task into two sequential steps: first **select** 4 people out of 7, then **arrange** those 4 people in a circle using Theorem 1.

**Solution:**

1. Here $n = 7$ and $r = 4$ (with $1 \le 4 \le 7$).
2. Number of ways to choose 4 people from 7:

$$
{}^7C_4 = \frac{7!}{4! \, 3!} = \frac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35
$$

3. Number of ways to arrange the 4 selected people around a circle:

$$
(4 - 1)! = 3! = 6
$$

4. Total number of circular permutations:

$$
{}^7C_4 \times (4 - 1)! = 35 \times 6 = 210
$$

---

## Theorem 2: Circular Permutations When Clockwise Equals Anticlockwise

**Theorem 2:** If clockwise and anticlockwise circular arrangements are considered to be the **same**, the total number of circular permutations of $n$ distinct objects ($n \ge 3$) is:

![Three distinct circular bracelet arrangements with 3 red and 3 green beads up to rotation and flipping](assets/bracelets-symmetry.webp)
*Figure: Circular arrangements where flipping (clockwise = anticlockwise) treats mirror-image loops as identical.*

$$
\frac{(n - 1)!}{2}
$$

**Intuition & Proof:**

When you string beads onto a necklace or flowers into a garland, you can pick up the necklace and **flip it over** in 3D space. Flipping a circular arrangement over reverses its orientation turning a clockwise order into an anticlockwise order without changing the physical necklace at all!

Because every clockwise arrangement is identical to its flipped anticlockwise mirror image, the $(n - 1)!$ permutations from Theorem 1 pair up into identical twins. Dividing by $2$ removes this double-counting:

$$
\text{Total circular permutations} = \frac{(n - 1)!}{2} \quad (n \ge 3)
$$

**Domain check ($n = 1, 2$):** For $n = 1$ or $n = 2$, $(1 - 1)! = 1$ and $(2 - 1)! = 1$. Flipping a 1-bead or 2-bead ring does not produce a second distinct permutation to pair up, so the number of arrangements is simply $1$ (never $\frac{1}{2}$). Thus, dividing by $2$ applies only for $n \ge 3$.

**Extension   Selecting $r$ out of $n$ Distinct Objects ($3 \le r \le n$):**

If we form a garland or necklace using $r$ distinct objects chosen from $n$ distinct objects:

$$
\text{Required number of arrangements} = \frac{{}^nC_r \times (r - 1)!}{2}
$$

**Important Note on Seating with Same Neighbours:**

The distinction between clockwise and anticlockwise is also **ignored** when a number of people have to be seated around a round table so that they do **not** have the same neighbours in any two arrangements. Reversing a seating order (clockwise $\leftrightarrow$ anticlockwise) swaps each person's left and right neighbours, so every person still sits next to the exact same two people.

### Example 4: Garlands Made from 10 Different Flowers (Easy-Medium)

In how many ways can garlands be formed out of 10 different flowers if each garland consists of:
(i) 10 flowers,
(ii) 6 flowers?

![Comparison between a rotation-only circular loop and a loop invariant under flipping](assets/necklace-vs-bracelet.webp)
*Figure: Distinguishing rotation-only circular arrangements from flippable arrangements like garlands and necklaces.*

**Idea / Strategy:** A garland can be turned over, so clockwise and anticlockwise arrangements are the **same**. Use Theorem 2 for part (i) and the ${}^nC_r$ extension for part (ii).

**Solution:**

**(i) Garland of 10 flowers ($n = 10 \ge 3$):**

Since clockwise and anticlockwise permutations are the same:

$$
\text{Total ways} = \frac{(10 - 1)!}{2} = \frac{9!}{2}
$$

**(ii) Garland of 6 flowers chosen from 10 ($n = 10, r = 6 \ge 3$):**

1. Select 6 flowers out of 10 in ${}^{10}C_6$ ways.
2. Arrange those 6 flowers in a garland in $\frac{(6 - 1)!}{2} = \frac{5!}{2}$ ways.

$$
\text{Total ways} = \frac{{}^{10}C_6 \times (6 - 1)!}{2} = \frac{{}^{10}C_6 \times 5!}{2}
$$

Evaluating numerically:

$$
{}^{10}C_6 = {}^{10}C_4 = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = 210
$$

$$
\text{Total ways} = \frac{210 \times 120}{2} = 12600
$$

### Example 5: Seating 9 People Around a Round Table Without Repeating Neighbours (JEE Level)

Find the number of ways in which 9 people can be seated at a round table so that all shall not have the same neighbours in any 2 arrangements.

**Idea / Strategy:** If everyone keeps the exact same two neighbours when the seating order is reversed (clockwise swapped with anticlockwise), those two arrangements count as one under the "same neighbours" condition. Therefore, clockwise and anticlockwise arrangements are treated as **identical**.

**Solution:**

1. Here $n = 9$ distinct people ($n \ge 3$).
2. Under the condition that no two arrangements give everyone the same neighbours, clockwise and anticlockwise orders are the same.
3. Apply Theorem 2:

$$
\text{Total ways} = \frac{(9 - 1)!}{2} = \frac{8!}{2} = \frac{40320}{2} = 20160
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Linear permutation of $n$ distinct objects | $n!$ | $n \ge 1$ |
| Circular permutation of $n$ distinct objects (clockwise $\neq$ anticlockwise) | $(n - 1)!$ | $n \ge 1$ |
| Circular permutation of $r$ out of $n$ distinct objects (clockwise $\neq$ anticlockwise) | ${}^nC_r \times (r - 1)!$ | $1 \le r \le n$ |
| Circular permutation of $n$ distinct objects (clockwise $=$ anticlockwise) | $\frac{(n - 1)!}{2}$ | $n \ge 3$ (equals $1$ for $n = 1, 2$) |
| Circular permutation of $r$ out of $n$ distinct objects (clockwise $=$ anticlockwise) | $\frac{{}^nC_r \times (r - 1)!}{2}$ | $3 \le r \le n$ |

---

## Common Mistakes and JEE Traps

1. **Using $n!$ instead of $(n-1)!$ for circular seating:**
   - **Wrong:** Thinking 6 people around a round table can be seated in $6!$ ways.
   - **Right:** One person must be fixed as a reference point, leaving $(6 - 1)! = 5! = 120$ ways.

2. **Confusing "clockwise $\neq$ anticlockwise" with "clockwise $=$ anticlockwise":**
   - **Wrong:** Dividing by $2$ for a standard round-table or merry-go-round problem, OR forgetting to divide by $2$ for a garland, necklace, or "not all have the same neighbours" problem.
   - **Right:** Keep $(n - 1)!$ when left/right matters (people at a table, merry-go-round); divide by $2$ only when flipping is allowed or neighbours are unordered (garlands, necklaces, same-neighbour seating).

3. **Applying $\frac{(n-1)!}{2}$ when $n = 1$ or $n = 2$:**
   - **Wrong:** Writing $\frac{(2-1)!}{2} = \frac{1}{2}$ ways to make a necklace with 2 distinct beads.
   - **Right:** Counts must be integers; for $n = 1$ or $n = 2$, there is only $1$ arrangement. The $\frac{(n-1)!}{2}$ formula holds only for $n \ge 3$.

---

## Quick Check (Try It Yourself)

1. In how many ways can 7 children sit on a merry-go-round relative to one another?

<details>
<summary>Show Answer & Explanation</summary>

On a merry-go-round, clockwise and anticlockwise orders are distinct. Using Theorem 1 with $n = 7$:

$$
(7 - 1)! = 6! = 720
$$

</details>

2. In how many ways can a necklace be formed using 5 distinct beads chosen from 8 distinct beads?

<details>
<summary>Show Answer & Explanation</summary>

For a necklace, clockwise and anticlockwise arrangements are the same. With $n = 8$ and $r = 5$ ($r \ge 3$):

$$
\frac{{}^8C_5 \times (5 - 1)!}{2} = \frac{56 \times 24}{2} = 56 \times 12 = 672
$$

</details>

3. Find the number of ways in which 6 people can be seated at a round table so that they do not have the same neighbours in any two arrangements.

<details>
<summary>Show Answer & Explanation</summary>

When arrangements with the same neighbours are treated as identical, clockwise and anticlockwise orders are the same. Using Theorem 2 with $n = 6 \ge 3$:

$$
\frac{(6 - 1)!}{2} = \frac{5!}{2} = \frac{120}{2} = 60
$$

</details>

