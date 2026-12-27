## Introduction

In counting problems, objects rarely sit in complete freedom. More often, a problem imposes **restrictions**: certain letters must occupy the ends of a word, vowels must never sit side by side, a group of friends must stand together in a queue, or one person must stand somewhere behind another. Without a systematic method, counting such arrangements leads to double-counting or missed cases.

Think of restricted permutations like seating guests at a dinner table. If two friends refuse to sit apart, you seat them as a single pair (the **String Method**). If two rivals refuse to sit next to each other, you seat everyone else first and place the rivals in the empty spaces between them (the **Gap Method**). And if one guest insists on sitting somewhere to the right of another, you count all valid seatings and use symmetry to keep only the allowed relative order.

Before starting this lesson, you should be comfortable with:
- The **Fundamental Principle of Counting** (Multiplication and Addition Principles)
- Basic permutations of $n$ distinct objects: ${}^nP_n = n!$ and ${}^nP_r = \frac{n!}{(n-r)!}$
- Combinations (selections) of $n$ distinct objects taken $r$ at a time: ${}^nC_r = \frac{n!}{r!(n-r)!}$
- Permutations with identical objects: $\frac{n!}{p!q!\cdots}$

---

## Positional Constraints on Words

Positional constraints fix *which* items can occupy *which* slots in a linear arrangement. Instead of inventing a single rigid formula, we fill the most restricted positions first and then arrange the remaining letters using the Multiplication Principle.

### Fixed Positions and Inclusion-Exclusion

1. **Fixed Start and End:** If $k$ specific positions in an $n$-letter word (all distinct letters) are fixed with specific letters, those $k$ slots have $1$ choice each, and the remaining $n - k$ positions are filled by the remaining $n - k$ letters in $(n - k)!$ ways.

![Venn diagram showing two overlapping sets A and B representing their union](content/jee/mathematics/probability/assets/venn-union.webp)
*Figure: Venn diagram illustrating the union $A \cup B$: when counting $n(A) + n(B)$, the overlapping region $A \cap B$ is counted twice and must be subtracted once.*

2. **"A or B" Condition (Inclusion-Exclusion Principle):** Let $A$ be the set of arrangements satisfying condition 1 (for example, starting with a specific letter) and $B$ be the set of arrangements satisfying condition 2 (for example, ending with a specific letter). Counting $n(A) + n(B)$ counts the overlap $n(A \cap B)$ twice, so we subtract it once:

$$
n(A \cup B) = n(A) + n(B) - n(A \cap B)
$$

3. **"Neither A Nor B" Condition (Complement Rule):** Subtract the union from the total unrestricted arrangements $n(U)$:

$$
n(\text{neither } A \text{ nor } B) = n(U) - n(A \cup B)
$$

### Slot-Type and Unaltered Relative Position Constraints

1. **Vowels at Specific (e.g., Odd) Places:** Suppose an $n$-letter word has $v$ distinct vowels and $c$ distinct consonants ($v + c = n$), and there are $m$ eligible slots (such as odd-numbered positions, where $m \ge v$). First, choose $v$ slots out of $m$ in ${}^mC_v$ ways. Arrange the $v$ vowels in those chosen slots in $v!$ ways, and arrange the $c$ consonants in the remaining $c$ slots in $c!$ ways:

$$
\text{Total arrangements} = {}^mC_v \times v! \times c!
$$

2. **Relative Positions of Vowels and Consonants Unchanged:** Here, vowels can only move among the positions originally occupied by vowels, and consonants can only move among the positions originally occupied by consonants. If there are $v$ vowels (with repetitions $p_1!, p_2!, \dots$) and $c$ consonants (with repetitions $q_1!, q_2!, \dots$):

$$
\text{Total arrangements} = \frac{v!}{p_1!p_2!\cdots} \times \frac{c!}{q_1!q_2!\cdots}
$$

### Example 1: Unrestricted and Fixed-Endpoint Arrangements of JODHPUR (Easy)

Find the number of words that can be made by using all the letters of the word **JODHPUR** under the following conditions:
1. If there is no condition.
2. If the word starts with **J** and ends with **R**.

**Idea / Strategy:** Count the total distinct letters first, then lock the fixed endpoints before permuting the middle letters.

The word **JODHPUR** has $7$ distinct letters: J, O, D, H, P, U, R.

**Part 1 (No condition):**

All $7$ distinct letters can be arranged in $7$ positions in:

$$
7! = 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 5040
$$

**Part 2 (Starts with J and ends with R):**

Fix **J** in the $1\text{st}$ position ($1$ way) and **R** in the $7\text{th}$ position ($1$ way). The remaining $5$ letters (O, D, H, P, U) can be arranged in the $5$ middle positions in $5!$ ways:

$$
1 \times 5! \times 1 = 120
$$

### Example 2: Start-or-End and Neither-Start-Nor-End Constraints on JODHPUR (Medium)

Find the number of words that can be made using all the letters of **JODHPUR**:
1. If the word starts with **J** or ends with **R**.
2. If the word neither starts with **J** nor ends with **R**.

**Idea / Strategy:** Use the Inclusion-Exclusion Principle for the "or" condition, then take the complement from the total $7! = 5040$ for the "neither-nor" condition.

**Part 1 (Starts with J or ends with R):**

Let $A$ be the set of words starting with **J**, and $B$ be the set of words ending with **R**.
- For $n(A)$: Fix **J** at the start ($1$ way) and arrange the remaining $6$ letters in $6!$ ways, so $n(A) = 1 \times 6! = 720$.
- For $n(B)$: Fix **R** at the end ($1$ way) and arrange the remaining $6$ letters in $6!$ ways, so $n(B) = 6! \times 1 = 720$.
- For $n(A \cap B)$: Fix **J** at the start and **R** at the end, and arrange the remaining $5$ letters in $5!$ ways, so $n(A \cap B) = 5! = 120$.

By Inclusion-Exclusion:

$$
n(A \cup B) = n(A) + n(B) - n(A \cap B) = 6! + 6! - 5! = 720 + 720 - 120 = 1320
$$

**Part 2 (Neither starts with J nor ends with R):**

Subtract the words that start with **J** or end with **R** from the total number of unrestricted words:

$$
\text{Required words} = 7! - n(A \cup B) = 5040 - 1320 = 3720
$$

### Example 3: Vowels at Odd Places and Unaltered Relative Positions in JODHPUR (Medium)

Find the number of words that can be made using all the letters of **JODHPUR**:
1. If all vowels occupy odd places.
2. If the relative positions of vowels and consonants remain the same.

**Idea / Strategy:** Separate the $7$ letters into $2$ vowels (O, U) and $5$ consonants (J, D, H, P, R).

**Part 1 (All vowels occupy odd places):**

In a $7$-letter word, the positions are $1, 2, 3, 4, 5, 6, 7$. There are $4$ odd places: $\{1, 3, 5, 7\}$.
- Choose $2$ odd places out of $4$ for the vowels O and U: ${}^4C_2 = \frac{4 \times 3}{2} = 6$ ways.
- Arrange the $2$ vowels in those $2$ chosen places: $2! = 2$ ways.
- Arrange the $5$ consonants in the remaining $5$ places: $5! = 120$ ways.

$$
\text{Total words} = {}^4C_2 \times 2! \times 5! = 6 \times 2 \times 120 = 1440
$$

**Part 2 (Position of vowels or consonants remains the same):**

The vowels stay in the $2$ vowel positions and permute among themselves in $2!$ ways. The consonants stay in the $5$ consonant positions and permute among themselves in $5!$ ways:

$$
\text{Total words} = 2! \times 5! = 2 \times 120 = 240
$$

### Example 4: Unaltered Relative Positions with Repeated Letters in AEROPLANE (JEE Level)

In how many ways can the letters of the word **AEROPLANE** be arranged without altering the relative positions of vowels and consonants?

**Idea / Strategy:** Identify the vowels and consonants along with their repetitions, then permute each group strictly within its own designated slots.

The word **AEROPLANE** has $9$ letters:
- **Vowels ($5$ letters):** A, E, O, A, E (here A appears $2$ times, E appears $2$ times, O appears $1$ time).
- **Consonants ($4$ letters):** R, P, L, N (all distinct).

The number of ways to arrange the $5$ vowels in their $5$ positions is:

$$
\frac{5!}{2!2!} = \frac{120}{4} = 30
$$

The number of ways to arrange the $4$ consonants in their $4$ positions is:

$$
4! = 24
$$

By the Multiplication Principle, the total number of arrangements is:

$$
24 \times 30 = 720
$$

---

## The String Method (Tie Method)

When $k$ specific items must **always be together** (adjacent to one another), imagine tying them together with a string into a single super-block.

### Formula and Derivation

Suppose we have $n$ distinct items, and $k$ of them ($1 \le k \le n$) must always stay together:
1. Treat the $k$ tied items as $1$ single unit.
2. Together with the remaining $n - k$ free items, we now have $(n - k) + 1 = n - k + 1$ units to arrange in a line. This can be done in $(n - k + 1)!$ ways.
3. Inside the tied unit, the $k$ items can be arranged among themselves in $k!$ ways (unless their internal order is explicitly fixed, in which case there is only $1$ internal arrangement).

$$
\text{Total arrangements} = (n - k + 1)! \times k!
$$

### Example 5: Keeping All Vowels Together in JODHPUR (Easy)

Find the number of words that can be formed using all the letters of **JODHPUR** if all vowels are together.

**Idea / Strategy:** Tie the $2$ vowels (O, U) into a single block, arrange the resulting blocks, and then permute the vowels inside their block.

- Vowels: O, U ($2$ letters, tied as $1$ block).
- Consonants: J, D, H, P, R ($5$ letters).
- Total units to arrange: $5 + 1 = 6$ blocks, which can be arranged in $6!$ ways.
- Internal arrangement of (O, U) inside the tied block: $2!$ ways.

$$
\text{Total words} = 6! \times 2! = 720 \times 2 = 1440
$$

### Example 6: Keeping "PUR" Fixed as a Word vs. Together in Any Order (Medium)

Find the number of words that can be formed using all the letters of **JODHPUR**:
1. If the word **PUR** always comes.
2. If the letters **P, U, R** are always together.

**Idea / Strategy:** Distinguish carefully between a fixed-order substring ("word PUR") and an unordered adjacent group ("letters P, U, R together").

**Part 1 (Word "PUR" always comes):**

Here, **PUR** must appear in that exact order, so it acts as $1$ locked block with only $1$ internal arrangement. Along with the remaining $4$ letters (J, O, D, H), there are $4 + 1 = 5$ blocks:

$$
\text{Total words} = 5! \times 1 = 120
$$

**Part 2 (Letters P, U, R always together):**

Tie (P, U, R) into $1$ block. Along with the remaining $4$ letters (J, O, D, H), there are $5$ blocks arranged in $5!$ ways. Inside the block, P, U, R can permute in $3!$ ways:

$$
\text{Total words} = 5! \times 3! = 120 \times 6 = 720
$$

---

## The Gap Method (Non-Adjacent Arrangements)

When $k$ specific items must **never be together** (no two of them adjacent), tying them together does not work and subtracting "all together" from the total only works when $k = 2$, because for $k \ge 3$ two items could be together while the third is separate. The **Gap Method** handles any $k$ cleanly.

### Formula and Derivation

Suppose we have $r$ unrestricted items and $k$ restricted items (where no two restricted items may be adjacent):
1. First, arrange the $r$ unrestricted items in a row in $r!$ ways.
2. These $r$ items create $r + 1$ gaps (one before the first item, $r - 1$ between consecutive items, and one after the last item).
3. To guarantee that no two restricted items are adjacent, place each of the $k$ restricted items in a *different* gap. Choose $k$ gaps out of $r + 1$ in ${}^{r+1}C_k$ ways (requires $k \le r + 1$; otherwise, the count is $0$).
4. Arrange the $k$ distinct restricted items in those chosen gaps in $k!$ ways.

$$
\text{Total arrangements} = r! \times {}^{r+1}C_k \times k! \quad (k \le r + 1)
$$

### Example 7: Keeping Vowels Separated in JODHPUR (Easy)

Find the number of words that can be formed using all the letters of **JODHPUR** if no vowels come together.

**Idea / Strategy:** Arrange the $5$ consonants first to create $6$ gaps, then place the $2$ vowels into $2$ distinct gaps.

- Arrange the $5$ consonants (J, D, H, P, R) in $5!$ ways.
- This creates $5 + 1 = 6$ gaps: $\_ \text{ C } \_ \text{ C } \_ \text{ C } \_ \text{ C } \_ \text{ C } \_$.
- Choose $2$ gaps out of $6$ for the vowels (O, U) in ${}^6C_2$ ways, and arrange O and U in $2!$ ways:

$$
\text{Total words} = 5! \times {}^6C_2 \times 2! = 120 \times 15 \times 2 = 3600
$$

### Example 8: Combining String and Gap Methods   "PUR" Together Without "J" (Medium)

Find the number of words that can be formed using all the letters of **JODHPUR** if the letters **P, U, R** occur together, but **J** never comes adjacent to **PUR**.

**Idea / Strategy:** First apply the String Method to (P, U, R) alongside the other unrestricted letters (O, D, H), and then use the Gap Method to place **J** away from the (P, U, R) block.

1. Tie (P, U, R) as $1$ block. Excluding **J**, the remaining letters are O, D, H ($3$ letters).
2. Arrange these $3$ letters and the (P, U, R) block ($4$ units total) in $4!$ ways, and permute (P, U, R) internally in $3!$ ways.
3. These $4$ units create $4 + 1 = 5$ gaps. However, the $2$ gaps immediately to the left and right of the (P, U, R) block are forbidden for **J**.
4. That leaves $5 - 2 = 3$ valid gaps for **J**. Choose $1$ gap in ${}^3C_1$ ways and place **J** in $1!$ way.

$$
\text{Total words} = 4! \times 3! \times {}^3C_1 \times 1! = 24 \times 6 \times 3 \times 1 = 432
$$

### Example 9: Dinner Seating with Extreme Blocks and Buffer Seats (JEE Level)

A family consists of a grandfather, $m$ sons and daughters, and $2n$ grandchildren. They are to be seated in a row for dinner. The grandchildren wish to occupy the $n$ seats at each end, and the grandfather refuses to have a grandchild on either side of him. In how many ways can the family be seated?

**Idea / Strategy:** Seat the $2n$ grandchildren at the two ends first, then seat the grandfather in the middle block while excluding the two boundary seats adjacent to the grandchildren.

1. Select $n$ grandchildren out of $2n$ for the left end in ${}^{2n}C_n$ ways (the remaining $n$ grandchildren automatically go to the right end).
2. Arrange the $n$ grandchildren at the left end in $n!$ ways and the $n$ grandchildren at the right end in $n!$ ways:

$$
{}^{2n}C_n \times n! \times n! = \frac{(2n)!}{n!n!} \times n! \times n! = (2n)!
$$

3. Now $m + 1$ middle seats remain for the grandfather and the $m$ sons and daughters. Since the grandfather refuses to sit next to a grandchild, he cannot occupy either of the $2$ end seats of this middle block.
4. This leaves $(m + 1) - 2 = m - 1$ valid seats for the grandfather, so he can choose his seat in ${}^{m-1}C_1 = m - 1$ ways (assuming $m \ge 2$ for a non-zero count; if $m = 1$, there are $0$ ways).
5. The $m$ sons and daughters sit in the remaining $m$ seats in $m!$ ways.

$$
\text{Total seating ways} = (2n)! \, m! \, (m - 1)
$$

### Example 10: Apples and Oranges at Extremes   Distinct vs. Alike Ratio (JEE Level)

There are $m$ apples and $n$ oranges ($n \ge 2$) to be placed in a line such that the two extreme fruits are both oranges. Let $P$ denote the number of arrangements if the fruits of the same species are different, and $Q$ the corresponding number when the fruits of the same species are alike. Find the ratio $\frac{P}{Q}$.

**Idea / Strategy:** Compute $P$ by placing $2$ distinct oranges at the ends and permuting the remaining distinct fruits; compute $Q$ by noting the extreme identical oranges have only $1$ arrangement and dividing by factorials for the remaining alike fruits.

**Finding $P$ (fruits of the same species are different):**
- Place $2$ distinct oranges at the two extreme ends in ${}^nP_2$ ways.
- Arrange the remaining $m + (n - 2) = m + n - 2$ distinct fruits in the middle in $(m + n - 2)!$ ways:

$$
P = {}^nP_2 \times (m + n - 2)!
$$

**Finding $Q$ (fruits of the same species are alike):**
- Since all oranges are alike, placing one at each end can be done in $1$ way.
- The remaining $m + n - 2$ fruits consist of $m$ identical apples and $n - 2$ identical oranges, which can be arranged in:

$$
Q = \frac{(m + n - 2)!}{m!(n - 2)!}
$$

**Computing the ratio $\frac{P}{Q}$:**

$$
\frac{P}{Q} = \frac{{}^nP_2 \times (m + n - 2)!}{\frac{(m + n - 2)!}{m!(n - 2)!}} = {}^nP_2 \times m! \times (n - 2)! = {}^nP_2 \times {}^mP_m \times (n - 2)!
$$

---

## Relative Order Constraints

Sometimes a problem does not require items to be adjacent or separated, but instead fixes their **relative order** (for example, "$C$ must be somewhere behind $D$" or "$A$ must appear before $B$ and $B$ before $C$").

### Formula and Derivation

Consider any $k$ distinct items in an arrangement. In the set of all unconstrained arrangements (or arrangements satisfying other independent conditions), these $k$ items appear in all $k!$ possible relative orders with equal frequency, by symmetry. Since only $1$ of those $k!$ relative orders is permitted:

$$
\text{Valid arrangements} = \frac{\text{Total arrangements without the relative-order restriction}}{k!}
$$

### Example 11: Line Arrangement with String Method and Relative Order (JEE Level)

Find the number of ways in which $8$ people ($A, B, C, D, E, F, G, H$) can be arranged in a line if $A$ and $B$ must be next to each other and $C$ must be somewhere behind $D$.

**Idea / Strategy:** Apply the String Method to $A$ and $B$ first, then divide by $2!$ to enforce the relative order of $C$ behind $D$.

1. Tie $A$ and $B$ together with a string. This gives $7$ units: $(AB), C, D, E, F, G, H$.
2. Arrange the $7$ units in $7!$ ways, and interchange $A$ and $B$ inside their block in $2!$ ways:

$$
\text{Arrangements with } A, B \text{ together} = 7! \times 2!
$$

3. In half of these arrangements, $D$ is ahead of $C$ ($C$ is somewhere behind $D$); in the other half, $C$ is ahead of $D$. Since $C$ must be somewhere behind $D$, divide by $2! = 2$:

$$
\text{Required ways} = \frac{7! \times 2!}{2} = 7! = 5040
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Inclusion-Exclusion ($A$ or $B$) | $n(A \cup B) = n(A) + n(B) - n(A \cap B)$ | $A, B$ are two overlapping conditions |
| Complement (Neither $A$ nor $B$) | $n(U) - n(A \cup B)$ | $U$ is the universal set of unrestricted cases |
| Vowels at specific slots | ${}^mC_v \times v! \times c!$ | $v$ distinct vowels in $m$ slots ($m \ge v$), $c$ distinct consonants |
| Unaltered relative positions | $\frac{v!}{p_1!p_2!\cdots} \times \frac{c!}{q_1!q_2!\cdots}$ | Vowels permute in vowel slots; consonants in consonant slots |
| String Method ($k$ items together) | $(n - k + 1)! \times k!$ | $n$ distinct items, $k$ items adjacent ($1 \le k \le n$) |
| String Method (fixed internal order) | $(n - k + 1)!$ | $k$ adjacent items have only $1$ allowed internal order |
| Gap Method (no two together) | $r! \times {}^{r+1}C_k \times k!$ | $r$ free items, $k$ restricted items ($k \le r + 1$) |
| Relative order of $k$ items fixed | $\frac{\text{Arrangements without relative-order rule}}{k!}$ | Relative-order items are not tied to other restricted blocks |

---

## Common Mistakes and JEE Traps

1. **Confusing "word PUR" with "letters P, U, R together":**
   - **Wrong:** Multiplying by $3!$ when the problem says "the word **PUR** always comes."
   - **Right:** "The word **PUR**" fixes the internal order to P-U-R ($1$ way), giving $5! = 120$. Only when the problem says "the letters **P, U, R** are always together" do you multiply by $3!$, giving $5! \times 3! = 720$.

2. **Using "Total minus All Together" for $3$ or more non-adjacent items:**
   - **Wrong:** Computing "no two vowels together" for $3$ vowels by subtracting "all $3$ vowels together" from the total. That still leaves cases where $2$ vowels are adjacent!
   - **Right:** Always use the **Gap Method** ($r! \times {}^{r+1}C_k \times k!$) whenever no two of $k$ items may be adjacent.

3. **Counting all $r + 1$ gaps when a restricted item cannot touch a specific block:**
   - **Wrong:** In "PUR together without J", placing **J** in any of the $5$ gaps around $4$ units.
   - **Right:** The (P, U, R) block is flanked by $2$ gaps (one on its left, one on its right). Both must be excluded, leaving $5 - 2 = 3$ valid gaps for **J**.

4. **Forgetting the $m \ge 2$ edge case in extreme-seating problems:**
   - **Wrong:** Blindly writing $(2n)! \, m! \, (m - 1)$ without checking what happens if $m = 1$.
   - **Right:** When $m = 1$, the single middle block has only $2$ seats (the grandfather and $1$ son/daughter), so both seats touch a grandchild, giving $0$ ways which matches $m - 1 = 0$.

---

## Quick Check (Try It Yourself)

1. In how many ways can all the letters of **JODHPUR** be arranged so that the word **neither** starts with **J** nor ends with **R**?

<details>
<summary>Show Answer & Explanation</summary>

Using Inclusion-Exclusion, the number of words starting with **J** or ending with **R** is:

$$n(A \cup B) = 6! + 6! - 5! = 720 + 720 - 120 = 1320$$

Subtracting from the total $7! = 5040$ words gives:

$$5040 - 1320 = 3720$$

</details>

2. Using all the letters of **JODHPUR**, how many words can be formed if the letters **P, U, R** are always together, **J** is never adjacent to **PUR**, and the order inside **PUR** is fixed as **PUR**?

<details>
<summary>Show Answer & Explanation</summary>

Arrange the remaining $3$ letters (O, D, H) and the locked block **PUR** ($4$ units total) in $4! = 24$ ways. Since **PUR** has a fixed order, it has $1$ internal arrangement. Out of the $5$ gaps around these $4$ units, the $2$ gaps adjacent to **PUR** are forbidden for **J**, leaving $3$ gaps:

$$4! \times 1 \times {}^3C_1 = 24 \times 1 \times 3 = 72$$

</details>

3. In how many ways can $6$ distinct people $A, B, C, D, E, F$ stand in a line if $A$ and $B$ must stand together and $C$ must stand somewhere behind $D$?

<details>
<summary>Show Answer & Explanation</summary>

Tie $A$ and $B$ together to form $5$ units: $(AB), C, D, E, F$. These $5$ units arrange in $5!$ ways, and $A, B$ permute internally in $2!$ ways. Since $C$ must be somewhere behind $D$, divide by $2! = 2$:

$$\frac{5! \times 2!}{2} = 5! = 120$$

</details>

