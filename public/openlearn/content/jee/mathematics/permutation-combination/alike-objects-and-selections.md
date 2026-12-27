# Permutations and Selections of Alike Objects

## Introduction

In everyday counting problems, we often assume every object is unique like five different students standing in a line. However, in many JEE problems, some objects are **identical (alike)**: repeated letters in a word like `MISSISSIPPI`, indistinguishable red and yellow discs, or identical fruits in a basket.

Treating identical objects as distinct leads to massive overcounting because swapping two identical items does not produce a new arrangement or a new selection. Mastering how to divide out identical arrangements and how to count selections when items are alike (or a mix of alike and distinct) is essential for combinatorics, probability, and multinomial counting.

**Prerequisites:**
- Fundamental Principle of Counting (Multiplication and Addition Principles)
- Factorials ($n!$) and basic permutations of $n$ distinct objects ($^nP_n = n!$)
- Basic combinations of $n$ distinct objects ($^nC_r = \frac{n!}{r!(n-r)!}$)

---

## Permutations of $n$ Things Not All Different

### Intuition and Formula

Suppose we want to arrange the letters of the word `BOOT`. There are $4$ letters, but the two `O`s are identical. If we temporarily label them as distinct letters $O_1$ and $O_2$, there are $4! = 24$ arrangements.

Now look at any single arrangement, say `BOOT`. In our labeled list, both $BO_1O_2T$ and $BO_2O_1T$ collapse into the exact same word `BOOT` once we erase the subscripts. Since $O_1$ and $O_2$ can be permuted among themselves in $2!$ ways without changing the word, every distinct word is counted $2!$ times. Dividing by $2!$ gives the true number of arrangements:

$$
\frac{4!}{2!} = 12
$$

**General Theorem:**
The number of permutations of $n$ objects taken all at a time, where $p$ objects are alike of one kind, $q$ objects are alike of a second kind, $r$ objects are alike of a third kind, and the remaining objects are all distinct, is:

$$
\text{Total Permutations} = \frac{n!}{p! \, q! \, r! \dots}
$$

**Step-by-Step Proof:**
1. Temporarily treat all $n$ objects as distinct by attaching subscripts to the identical items. Then the total number of linear arrangements is $n!$.
2. Pick any one valid arrangement. Within this arrangement:
   - The $p$ alike objects of the first kind can be permuted among their own positions in $p!$ ways without changing the visible arrangement.
   - Independently, the $q$ alike objects of the second kind can be permuted in $q!$ ways, and the $r$ alike objects of the third kind in $r!$ ways.
3. Thus, each unique arrangement corresponds to $p! \, q! \, r! \dots$ labeled arrangements.
4. Let $x$ be the required number of distinct arrangements. Then:

$$
x \cdot p! \, q! \, r! \dots = n! \implies x = \frac{n!}{p! \, q! \, r! \dots}
$$

---

### Example 1: Arranging Letters of `INSTITUTE` (Easy)

Find the number of ways of rearranging all the letters of the word `INSTITUTE`.

**Idea / Strategy:**
Count the total number of letters $n$ and the frequency of each repeated letter, then apply $\frac{n!}{p! \, q!}$.

**Solution:**
1. Count the letters in `INSTITUTE`: there are $n = 9$ letters in total.
2. Identify the repeated letters:
   - `I` appears $2$ times ($p = 2$).
   - `T` appears $3$ times ($q = 3$).
   - `N`, `S`, `U`, `E` each appear $1$ time.
3. Apply the formula for permutations of alike objects:

$$
\text{Number of arrangements} = \frac{9!}{2! \, 3!}
$$

4. Simplify the expression:

$$
\frac{9!}{2! \, 3!} = \frac{362880}{2 \times 6} = \frac{362880}{12} = 30240
$$

---

### Example 2: Arranging Letters of `ALLAHABAD` (Easy)

Find the number of permutations of the letters of the word `ALLAHABAD`.

**Idea / Strategy:**
Identify all identical letters in `ALLAHABAD` and divide $9!$ by the factorials of their counts.

**Solution:**
1. Total number of letters in `ALLAHABAD` is $n = 9$.
2. Count the repetitions:
   - `A` appears $4$ times ($p = 4$).
   - `L` appears $2$ times ($q = 2$).
   - `H`, `B`, `D` each appear $1$ time.
3. Using the formula:

$$
\text{Number of arrangements} = \frac{9!}{4! \, 2!}
$$

4. Expand $9!$ up to $4!$ to cancel cleanly:

$$
\frac{9 \times 8 \times 7 \times 6 \times 5 \times 4!}{4! \times 2} = \frac{9 \times 8 \times 7 \times 6 \times 5}{2} = 7560
$$

---

### Example 3: Arranging Coloured Discs in a Row (Medium)

In how many ways can $4$ red, $3$ yellow, and $2$ green discs be arranged in a row if the discs of the same colour are indistinguishable?

**Idea / Strategy:**
Treat discs of the same colour as identical objects of the same kind and apply the alike-permutations formula.

**Solution:**
1. Total number of discs is:

$$
n = 4 + 3 + 2 = 9
$$

2. Counts of identical objects:
   - Red discs: $p = 4$
   - Yellow discs: $q = 3$
   - Green discs: $r = 2$
3. Number of distinct row arrangements:

$$
\frac{9!}{4! \, 3! \, 2!} = \frac{9 \times 8 \times 7 \times 6 \times 5 \times 4!}{4! \times 6 \times 2} = \frac{15120}{12} = 1260
$$

---

### Example 4: `AEROPLANE` Keeping Relative Positions of Vowels and Consonants (JEE Level)

In how many ways can the letters of the word `AEROPLANE` be arranged without altering the relative positions of vowels and consonants?

**Idea / Strategy:**
"Without altering the relative positions of vowels and consonants" means every slot currently occupied by a vowel must still be occupied by a vowel, and every slot currently occupied by a consonant must still be occupied by a consonant. Arrange the vowels among the vowel slots and the consonants among the consonant slots independently, then multiply.

**Solution:**
1. Separate the letters of `AEROPLANE` ($9$ letters total) into vowels and consonants:
   - **Vowels (5 letters):** `A`, `E`, `O`, `A`, `E`
     - `A` appears $2$ times, `E` appears $2$ times, `O` appears $1$ time.
   - **Consonants (4 letters):** `R`, `P`, `L`, `N`
     - All $4$ consonants are distinct.
2. Arrange the $4$ distinct consonants in the $4$ consonant positions:

$$
\text{Ways for consonants} = 4! = 24
$$

3. Arrange the $5$ vowels (with $2$ `A`s and $2$ `E`s) in the $5$ vowel positions:

$$
\text{Ways for vowels} = \frac{5!}{2! \, 2!} = \frac{120}{2 \times 2} = 30
$$

4. Since both tasks are independent and must be performed together, apply the Multiplication Principle:

$$
\text{Total arrangements} = 24 \times 30 = 720
$$

---

## Total Combinations from Distinct Objects

![Visualizing all subsets and binomial combinations of a 3-element set using colored circles](assets/powerset-colored-circles.webp)
*Figure: All subsets of 3 distinct objects grouped by size, illustrating why total non-empty combinations equal 2^n - 1.*

### Intuition and Formula

Suppose you have $n$ distinct objects, and you want to form a non-empty collection (selecting $1, 2, 3, \dots,$ or all $n$ objects). You could add up ${}^nC_1 + {}^nC_2 + \dots + {}^nC_n$, but there is a much faster way to think about it.

For each of the $n$ distinct objects, you make an independent yes/no decision: either **include** it or **exclude** it ($2$ choices per object). Across all $n$ objects, there are $2 \times 2 \times \dots \times 2 = 2^n$ total subsets. Exactly one of these subsets is the empty selection (choosing none of the objects), so the number of ways to select **at least one** object is:

$$
{}^nC_1 + {}^nC_2 + {}^nC_3 + \dots + {}^nC_n = 2^n - 1
$$

**Step-by-Step Proof:**
Using the binomial expansion of $(1 + x)^n$ at $x = 1$:

$$
(1 + 1)^n = {}^nC_0 + {}^nC_1 + {}^nC_2 + \dots + {}^nC_n
$$

Since ${}^nC_0 = 1$, subtracting $1$ from both sides yields:

$$
{}^nC_1 + {}^nC_2 + \dots + {}^nC_n = 2^n - 1
$$

---

### Example 5: Selecting Books Across Three Subjects (Medium)

There are $3$ books of Mathematics, $4$ of Science, and $5$ of English (all books are distinct). How many different collections can be made such that each collection consists of:
1. one book of each subject?
2. at least one book of each subject?
3. at least one book of English?

**Idea / Strategy:**
Treat each subject as an independent group of distinct books. Use ${}^nC_1$ when exactly one book is needed, $2^n - 1$ when at least one book is needed, and $2^n$ when any number (including zero) is allowed.

**Solution:**
1. **One book of each subject:**
   - Choose $1$ Mathematics book in ${}^3C_1 = 3$ ways.
   - Choose $1$ Science book in ${}^4C_1 = 4$ ways.
   - Choose $1$ English book in ${}^5C_1 = 5$ ways.

$$
\text{Total collections} = {}^3C_1 \times {}^4C_1 \times {}^5C_1 = 3 \times 4 \times 5 = 60
$$

2. **At least one book of each subject:**
   - Mathematics (at least $1$ out of $3$): $2^3 - 1 = 7$ ways.
   - Science (at least $1$ out of $4$): $2^4 - 1 = 15$ ways.
   - English (at least $1$ out of $5$): $2^5 - 1 = 31$ ways.

$$
\text{Total collections} = (2^3 - 1)(2^4 - 1)(2^5 - 1) = 7 \times 15 \times 31 = 3255
$$

3. **At least one book of English (no restriction on Math or Science):**
   - English (at least $1$ out of $5$): $2^5 - 1 = 31$ ways.
   - Mathematics ($0$ or more out of $3$): $2^3 = 8$ ways.
   - Science ($0$ or more out of $4$): $2^4 = 16$ ways.

$$
\text{Total collections} = (2^5 - 1) \times 2^3 \times 2^4 = 31 \times 8 \times 16 = 31 \times 128 = 3968
$$

---

## Selecting from Identical Objects (Single Kind)

When all $n$ objects are **identical**, we cannot tell one object apart from another. The only thing that matters is **how many** objects we pick!

1. **Selecting $r$ identical things out of $n$ identical things ($0 \le r \le n$):**
   There is only **$1$ way**, because every group of $r$ identical items looks the same.

2. **Selecting zero or more things out of $n$ identical things:**
   You can choose $0$ things ($1$ way), $1$ thing ($1$ way), $2$ things ($1$ way), $\dots$, or $n$ things ($1$ way). Adding these mutually exclusive counts:

$$
1 + 1 + 1 + \dots + 1 \quad ((n+1) \text{ times}) = n + 1 \text{ ways}
$$

---

## Selections from Alike and Mixed Objects

![Grid illustrating the Multiplication Principle for 3 choices times 2 choices](assets/counting-principle.webp)
*Figure: The Multiplication Principle: multiplying independent selection counts across different categories.*

### Intuition and Formulas

Now suppose you have a collection containing:
- $p$ alike objects of a first kind,
- $q$ alike objects of a second kind,
- $r$ alike objects of a third kind, and
- $s$ (or $n$) **distinct** objects.

To form a selection:
- From the $p$ alike objects of the first kind, you can select $0, 1, 2, \dots,$ or $p$ objects: $(p + 1)$ ways.
- From the $q$ alike objects of the second kind: $(q + 1)$ ways.
- From the $r$ alike objects of the third kind: $(r + 1)$ ways.
- From the $s$ distinct objects, each object can be either selected or rejected: $2^s$ ways.

By the Multiplication Principle, the total number of selections (including selecting nothing at all) is $(p+1)(q+1)(r+1) \dots 2^s$. Subtracting the $1$ empty selection gives the two key formulas:

1. **Only alike objects ($s = 0$):** Number of ways to select **one or more** things from $p$ alike of one kind, $q$ alike of a second kind, $r$ alike of a third kind, etc.:

$$
(p + 1)(q + 1)(r + 1)\dots - 1
$$

2. **Mixed alike and distinct objects:** Number of ways to select **one or more** things from $p, q, r, \dots$ alike objects and $s$ distinct objects:

$$
(p + 1)(q + 1)(r + 1)\dots 2^s - 1
$$

---

### Example 6: Selecting One or More Letters from `AAAABBCCCDEF` (Medium)

Find the number of ways in which one or more letters can be selected from the letters `AAAABBCCCDEF`.

**Idea / Strategy:**
Group the letters into identical kinds (`A`, `B`, `C`) and distinct letters (`D`, `E`, `F`), then apply the mixed-selection formula.

**Solution:**
1. Classify the letters in `AAAABBCCCDEF`:
   - `A` appears $4$ times ($p = 4$) $\implies 4 + 1 = 5$ choices.
   - `B` appears $2$ times ($q = 2$) $\implies 2 + 1 = 3$ choices.
   - `C` appears $3$ times ($r = 3$) $\implies 3 + 1 = 4$ choices.
   - `D`, `E`, `F` are $s = 3$ distinct letters $\implies 2^3 = 8$ choices.
2. Subtract $1$ for the empty selection (choosing zero letters):

$$
\text{Total ways} = (4 + 1)(2 + 1)(3 + 1)2^3 - 1 = 5 \times 3 \times 4 \times 8 - 1 = 480 - 1 = 479
$$

---

### Example 7: Selecting At Least One Letter from `MISSISSIPPI` (Medium)

Find the total number of ways of selecting at least one letter from the word `MISSISSIPPI`.

**Idea / Strategy:**
Count the frequency of each letter in `MISSISSIPPI` and use $(p+1)(q+1)(r+1)(t+1) - 1$.

**Solution:**
1. Break down the $11$ letters of `MISSISSIPPI`:
   - `M`: $1$ time ($p = 1$)
   - `I`: $4$ times ($q = 4$)
   - `S`: $4$ times ($r = 4$)
   - `P`: $2$ times ($t = 2$)
2. Apply the formula:

$$
\text{Total ways} = (1 + 1)(4 + 1)(4 + 1)(2 + 1) - 1
$$

$$
= 2 \times 5 \times 5 \times 3 - 1 = 150 - 1 = 149
$$

---

## Selections with At Least One of Each Kind

### Intuition and Formula

What if the problem requires **at least one object from every kind**?
- For $p$ alike objects of the first kind, you can no longer pick $0$ of them. You must pick $1, 2, \dots,$ or $p$ objects, which gives **$p$ ways**.
- Similarly, for $q$ alike of the second kind, there are **$q$ ways**; for $r$ alike of the third kind, **$r$ ways**.
- For the remaining $s$ distinct objects (if treated as a group from which at least one must be chosen), there are **$2^s - 1$ ways**.

Multiplying these independent choices together:

$$
\text{Ways (at least one of each kind)} = p \cdot q \cdot r \dots (2^s - 1)
$$

*(Note: If each of the $s$ distinct objects is itself a separate kind and you must pick at least one of every single object, you would simply multiply by $1^s = 1$.)*

---

### Example 8: Selecting Balls of Three Colours (Easy)

Find the number of groups that can be made from $5$ red balls, $3$ green balls, and $4$ black balls, if at least one ball of all colours is always to be included (given that all balls are identical except for colours).

**Idea / Strategy:**
Since balls of the same colour are identical, selecting $1$ ball of each colour first takes $1$ way, leaving $4$ red, $2$ green, and $3$ black balls from which any number ($0$ or more) can be chosen. Equivalently, apply $p \cdot q \cdot r$.

**Solution:**
1. First, select $1$ red, $1$ green, and $1$ black ball (which can be done in $1 \times 1 \times 1 = 1$ way since balls of the same colour are identical).
2. Remaining balls available for optional selection: $4$ red, $2$ green, and $3$ black balls.
3. Number of ways to select zero or more from these remaining balls:

$$
(4 + 1)(2 + 1)(3 + 1) = 5 \times 3 \times 4 = 60
$$

*(Check using $p \cdot q \cdot r$: $5 \times 3 \times 4 = 60$.)*

---

### Example 9: Fruit Basket Selections   Alike vs. Different Cases (JEE Level)

Given $4$ Apples, $3$ Mangoes, $2$ Bananas, and $2$ Oranges, consider the following two cases:

**Case I:** Fruits of the same species are **alike**, and fruits of different species are different.
1. Find the number of ways if at least one fruit is selected.
2. Find the number of ways if at least one fruit of each kind is selected.
3. Find the number of ways if at least two apples and two mangoes are selected.

**Case II:** Fruits of the same species are **different**, and fruits of different species are also different.
1. Find the number of ways if at least one fruit is selected.
2. Find the number of ways if at least one fruit of each kind is selected.

**Idea / Strategy:**
In Case I, count how many of each fruit we pick ($n+1$ choices for $0$ or more, $n$ choices for $1$ or more). In Case II, every individual fruit is distinct, so each fruit has a binary choice ($2^n$ choices for $0$ or more, $2^n - 1$ choices for $1$ or more).

**Solution:**

**Case I (Same species are alike):**
1. **At least one fruit selected:**
   - Apples: $4 + 1 = 5$ ways; Mangoes: $3 + 1 = 4$ ways; Bananas: $2 + 1 = 3$ ways; Oranges: $2 + 1 = 3$ ways.
   - Subtract $1$ for the empty selection:

$$
(4 + 1)(3 + 1)(2 + 1)(2 + 1) - 1 = 5 \times 4 \times 3 \times 3 - 1 = 180 - 1 = 179
$$

2. **At least one fruit of each kind:**
   - Apples: $4$ ways ($1, 2, 3,$ or $4$); Mangoes: $3$ ways; Bananas: $2$ ways; Oranges: $2$ ways.

$$
4 \times 3 \times 2 \times 2 = 48
$$

3. **At least two apples and two mangoes:**
   - Selecting $2$ identical apples and $2$ identical mangoes takes $1$ way.
   - Remaining fruits: $2$ apples, $1$ mango, $2$ bananas, and $2$ oranges, from which we can pick $0$ or more:

$$
(2 + 1)(1 + 1)(2 + 1)(2 + 1) = 3 \times 2 \times 3 \times 3 = 54
$$

**Case II (Same species are different):**
1. **At least one fruit selected:**
   - All $4 + 3 + 2 + 2 = 11$ fruits are distinct, so each has $2$ choices (pick or skip). Subtract $1$ for the empty selection:

$$
2^4 \times 2^3 \times 2^2 \times 2^2 - 1 = 2^{11} - 1 = 2048 - 1 = 2047
$$

2. **At least one fruit of each kind:**
   - Apples: $2^4 - 1 = 15$ ways; Mangoes: $2^3 - 1 = 7$ ways; Bananas: $2^2 - 1 = 3$ ways; Oranges: $2^2 - 1 = 3$ ways.

$$
(2^4 - 1)(2^3 - 1)(2^2 - 1)(2^2 - 1) = 15 \times 7 \times 3 \times 3 = 945
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Permutations of $n$ things not all different | $\dfrac{n!}{p! \, q! \, r! \dots}$ | $p, q, r, \dots$ are counts of alike objects; $p + q + r + \dots \le n$ |
| Total combinations of $n$ distinct objects (at least $1$) | $2^n - 1$ | All $n$ objects are distinct ($n \ge 1$) |
| Selecting $r$ out of $n$ identical objects | $1$ | $0 \le r \le n$, all $n$ objects are alike |
| Selecting $0$ or more out of $n$ identical objects | $n + 1$ | All $n$ objects are alike ($n \ge 0$) |
| Selecting $\ge 1$ from alike objects ($p, q, r, \dots$) | $(p+1)(q+1)(r+1)\dots - 1$ | $p, q, r, \dots$ are alike of each kind |
| Selecting $\ge 1$ from alike and $s$ distinct objects | $(p+1)(q+1)(r+1)\dots 2^s - 1$ | $p, q, r, \dots$ alike; $s$ distinct objects |
| Selecting $\ge 1$ of each kind ($p, q, r$ alike, $s$ distinct) | $p \cdot q \cdot r \dots (2^s - 1)$ | At least one from each alike kind and at least one from the $s$ distinct group |

---

## Common Mistakes and JEE Traps

1. **Treating identical items as distinct when selecting:**
   - *Wrong:* Saying there are ${}^5C_2 = 10$ ways to pick $2$ identical red balls from $5$ identical red balls.
   - *Right:* Since the balls are indistinguishable, there is only **$1$ way** to pick $2$ identical red balls. Always check whether the problem says "identical/alike" or "different/distinct."

2. **Forgetting to subtract $1$ for the empty selection:**
   - *Wrong:* Writing $(p+1)(q+1)(r+1)2^s$ when the question asks for "one or more" or "at least one" object.
   - *Right:* $(p+1)(q+1)(r+1)2^s$ includes the case where $0$ objects are chosen from every category. Subtract $1$ to get $(p+1)(q+1)(r+1)2^s - 1$.

3. **Subtracting $1$ when "at least one of each kind" is already enforced:**
   - *Wrong:* Writing $p \cdot q \cdot r - 1$ when at least one of each kind is required.
   - *Right:* Since you must pick at least $1$ from each kind, the empty selection is already excluded! Do **not** subtract $1$; the answer is simply $p \cdot q \cdot r$.

4. **Confusing "relative positions unchanged" with "vowels/consonants together":**
   - *Wrong:* Treating all vowels as a single block when asked to keep relative positions of vowels and consonants unchanged.
   - *Right:* Keep the vowel slots and consonant slots fixed in place, and permute the vowels within vowel slots and consonants within consonant slots independently (as in `AEROPLANE`).

---

## Quick Check (Try It Yourself)

1. Find the number of distinct arrangements of the letters of the word `MATHEMATICS`.

<details>
<summary>Show Answer & Explanation</summary>

Total letters in `MATHEMATICS` is $n = 11$.
Repeated letters: `M` ($2$ times), `A` ($2$ times), `T` ($2$ times). Remaining letters `H`, `E`, `I`, `C`, `S` appear once each.

$$
\text{Total arrangements} = \frac{11!}{2! \, 2! \, 2!} = \frac{39916800}{8} = 4989600
$$

</details>

2. Find the number of ways of selecting at least one object from $3$ identical red pens, $4$ identical blue pens, and $2$ distinct pencils.

<details>
<summary>Show Answer & Explanation</summary>

Here $p = 3$, $q = 4$, and $s = 2$ distinct objects.
Using $(p+1)(q+1)2^s - 1$:

$$
(3 + 1)(4 + 1)2^2 - 1 = 4 \times 5 \times 4 - 1 = 80 - 1 = 79
$$

</details>

3. A basket contains $4$ identical apples and $5$ identical oranges. In how many ways can a person select at least $1$ apple and at least $2$ oranges?

<details>
<summary>Show Answer & Explanation</summary>

- Apples (at least $1$ out of $4$ identical): can pick $1, 2, 3,$ or $4 \implies 4$ ways.
- Oranges (at least $2$ out of $5$ identical): can pick $2, 3, 4,$ or $5 \implies 4$ ways.
- Since both conditions are already non-empty, do not subtract $1$:

$$
\text{Total ways} = 4 \times 4 = 16
$$

</details>

