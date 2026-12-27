# Dictionary Rank and Summation of Numbers

## Introduction

Suppose you take all the letters of a word like `TOUGH` and write down every possible arrangement in alphabetical order, just like words in a dictionary. Where in that list does `TOUGH` appear? Or suppose you form every possible 5-digit number using the digits $1, 3, 5, 7, 9$ without repetition. What is the sum of all those numbers added together?

Listing out all $120$ arrangements by hand is slow and error-prone. Instead, **lexicographic (dictionary) ranking** and **place-value summation** let us count and sum hundreds or thousands of arrangements in seconds by grouping them systematically fixing one position at a time from left to right. These two techniques are classic JEE Main and JEE Advanced favorites because they test whether you truly understand how permutations distribute across positions.

**Prerequisites:** Before starting, you should be comfortable with:
- The fundamental principle of counting (multiplication and addition principles).
- Factorial notation $n! = n \times (n - 1) \times \cdots \times 1$ and the number of permutations of $n$ distinct objects taken all at a time, which is $n!$.

---

## Lexicography and Dictionary Rank of a Word

### Intuition and Theory

**Lexicography** is the theory and practice of writing and editing dictionaries. In combinatorics, we build a *special dictionary* containing all possible arrangements (meaningful or meaningless) formed using all the letters of a given word, arranged in alphabetical order.

The **rank** of a word is its position number from the start of this special dictionary.

To find the rank of a word with $n$ **distinct** letters without listing every word:
1. Arrange all $n$ letters in strict alphabetical order.
2. Move from the first letter (leftmost) to the last letter (rightmost) of the target word.
3. At any position, count how many letters **alphabetically smaller** than the target letter are still unused. Each such letter, if placed in the current position, generates $(k - 1)!$ words ahead of our target word, where $k$ is the number of remaining positions (including the current one).
4. Once the current position matches the target letter, lock that letter in place and move to the next position to the right.
5. Add $1$ at the end for the target word itself.

```mermaid
flowchart TD
    A["Sort all n distinct letters alphabetically"] --> B["Look at the leftmost unfilled position"]
    B --> C["Count unused letters alphabetically smaller than the target letter"]
    C --> D["Add (count) × (remaining positions - 1)! to total"]
    D --> E["Lock the target letter at this position"]
    E --> F{"More positions left?"}
    F -- Yes --> B
    F -- No --> G["Add 1 for the target word itself → Rank"]
```

Let us express this as a step-by-step formula. If the word has $n$ distinct letters and at step $i$ (for $i = 1, 2, \dots, n$) there are $c_i$ unused letters alphabetically smaller than the $i$-th letter of the word, then:

$$
\text{Rank} = \sum_{i=1}^{n} c_i \times (n - i)! + 1
$$

Notice that at the very last position ($i = n$), there are $0$ unused letters smaller than the last remaining letter ($c_n = 0$), so the last term contributes $0 \times 0! = 0$, and the $+1$ counts the target word itself.

---

### Example 1: Rank of a 3-Letter Word (`CAB`)

Find the rank of the word `CAB` in a special dictionary formed by arranging all its letters in alphabetical order.

**Idea / Strategy:** List the letters in alphabetical order (`A`, `B`, `C`), count all words starting with letters before `C`, and then locate `CAB`.

**Step 1:** Arrange the $3$ distinct letters in alphabetical order: `A`, `B`, `C`.

**Step 2:** Count words starting with letters alphabetically smaller than `C`:
- Words starting with `A`: The remaining $2$ letters (`B`, `C`) can be arranged in $2! = 2$ ways.
- Words starting with `B`: The remaining $2$ letters (`A`, `C`) can be arranged in $2! = 2$ ways.

**Step 3:** Now we reach words starting with `C`. The remaining letters in alphabetical order are `A`, `B`, so the very first word starting with `C` is `CAB` itself ($1$ word).

**Step 4:** Add the counts:

$$
\text{Rank of CAB} = 2 + 2 + 1 = 5
$$

---

### Example 2: Total Number of 5-Letter Words from `TOUGH`

Find the total number of 5-letter words (with or without meaning) that can be formed from the letters of the word `TOUGH` without repetition.

**Idea / Strategy:** Check whether all letters are distinct, then apply the multiplication principle across all $5$ positions.

**Step 1:** Count the letters in `TOUGH`: `T`, `O`, `U`, `G`, `H`. There are $5$ letters and all $5$ are distinct.

**Step 2:** Fill the $5$ positions from left to right:
- 1st position: $5$ choices
- 2nd position: $4$ choices
- 3rd position: $3$ choices
- 4th position: $2$ choices
- 5th position: $1$ choice

**Step 3:** Multiply the choices:

$$
\text{Total words} = 5 \times 4 \times 3 \times 2 \times 1 = 5! = 120
$$

---

### Example 3: Dictionary Rank of `BIHAR`

Find the rank of the word `BIHAR` if all the letters of the word are arranged in all possible orders as in a dictionary.

**Idea / Strategy:** Sort the $5$ distinct letters alphabetically (`A`, `B`, `H`, `I`, `R`) and count the blocks of words that appear before `BIHAR` prefix by prefix.

**Step 1:** Alphabetical order of the letters in `BIHAR` is: `A`, `B`, `H`, `I`, `R`.

**Step 2:** Count words appearing before `BIHAR`:
- Words beginning with `A`: $4! = 24$
- Words beginning with `BA`: $3! = 6$
- Words beginning with `BH`: $3! = 6$
- Words beginning with `BIA`: $2! = 2$

**Step 3:** After `BIA`, the next prefix in alphabetical order is `BIH`. With remaining letters `A`, `R`, the very first word is `BIHAR` itself ($1$ word).

**Step 4:** Add all counts:

$$
\text{Rank of BIHAR} = 24 + 6 + 6 + 2 + 1 = 39
$$

---

### Example 4: Dictionary Rank of `TOUGH` (JEE Level)

Find the rank of `TOUGH` if all the letters of the word are arranged in all possible orders and written out as in a dictionary.

**Idea / Strategy:** Sort `G`, `H`, `O`, `T`, `U` alphabetically and systematically peel off prefixes until `TOUGH` is reached.

**Step 1:** The word `TOUGH` has $5$ distinct letters. Their alphabetical order is: `G`, `H`, `O`, `T`, `U`.

**Step 2:** Count all words starting with letters before `T`:
- Number of words beginning with `G`: $4 \times 3 \times 2 \times 1 = 24$
- Number of words beginning with `H`: $4 \times 3 \times 2 \times 1 = 24$
- Number of words beginning with `O`: $4 \times 3 \times 2 \times 1 = 24$

**Step 3:** Lock `T` at the 1st position. The remaining unused letters are `G`, `H`, `O`, `U`. Count words starting with `T` followed by a letter before `O`:
- Number of words beginning with `TG`: $3 \times 2 \times 1 = 6$
- Number of words beginning with `TH`: $3 \times 2 \times 1 = 6$

**Step 4:** Lock `O` at the 2nd position (prefix `TO`). The remaining unused letters are `G`, `H`, `U`. Count words starting with `TO` followed by a letter before `U`:
- Number of words beginning with `TOG`: $2 \times 1 = 2$
- Number of words beginning with `TOH`: $2 \times 1 = 2$

**Step 5:** Lock `U` at the 3rd position (prefix `TOU`). The remaining unused letters are `G`, `H` in alphabetical order, so the very next word is `TOUGH` ($1$ word).

**Step 6:** Sum all counts:

$$
\text{Rank of TOUGH} = 24 + 24 + 24 + 6 + 6 + 2 + 2 + 1 = 89
$$

---

## Summation of All $k$-Digit Numbers Formed by Given Digits

### Intuition and Place-Value Derivation (No Zero)

Suppose we are given $n$ distinct non-zero digits $d_1, d_2, \dots, d_n$ and we form all possible $n$-digit numbers without repetition. There are $n!$ such numbers in total.

Instead of adding all $n!$ numbers vertically, we add **column by column** (units place, tens place, hundreds place, and so on) using symmetry:
- Fix a particular digit $d_i$ at the units place. The remaining $n - 1$ places can be filled in $(n - 1)!$ ways.
- Therefore, $d_i$ appears at the units place exactly $(n - 1)!$ times.
- By the exact same reasoning, $d_i$ appears at **every** place (units, tens, hundreds, $\dots$, $10^{n-1}$-th place) exactly $(n - 1)!$ times.

Hence, the total contribution of digit $d_i$ across all $n$ places is:

$$
d_i \times (n - 1)! \times \left(1 + 10 + 10^2 + \cdots + 10^{n-1}\right)
$$

Summing this over all $n$ given digits $d_1, d_2, \dots, d_n$, we get the **place-value summation formula**:

$$
\text{Total Sum} = (n - 1)! \times \left(d_1 + d_2 + \cdots + d_n\right) \times \left(1 + 10 + 10^2 + \cdots + 10^{n-1}\right)
$$

Notice that $1 + 10 + 10^2 + \cdots + 10^{n-1} = \underbrace{11\dots 1}_{n \text{ ones}}$.

---

### Handling Zero at the Leading Place

What if $0$ is one of the $n$ given digits, and we want the sum of all **$n$-digit numbers** (for instance, numbers greater than $10000$ when $n = 5$)?

A valid $n$-digit number **cannot** have $0$ in its leftmost (leading) place. Instead of counting each place separately with different frequencies, the cleanest strategy is **Total minus Invalid**:

1. **Sum of all $n$-place arrangements** (temporarily allowing $0$ at the leading place):

$$
S_{\text{all}} = (n - 1)! \times (\text{Sum of all } n \text{ digits}) \times \left(1 + 10 + 10^2 + \cdots + 10^{n-1}\right)
$$

2. **Sum of invalid arrangements** (where $0$ is fixed at the leading $10^{n-1}$-th place):
   - Fixing $0$ at the leading place leaves $n - 1$ non-zero digits to fill the remaining $n - 1$ places.
   - Each of those $n - 1$ non-zero digits appears $(n - 2)!$ times at each of the remaining $n - 1$ places.
   - Since $0$ contributes nothing to the sum of digits, the sum of these $(n - 1)$-digit numbers is:

$$
S_{\text{leading zero}} = (n - 2)! \times (\text{Sum of all non-zero digits}) \times \left(1 + 10 + 10^2 + \cdots + 10^{n-2}\right)
$$

3. **Subtract invalid cases from the total:**

$$
\text{Required Sum} = S_{\text{all}} - S_{\text{leading zero}}
$$

---

### Example 5: Sum of 5-Digit Numbers Formed by $3, 4, 5, 6, 7$

Find the sum of the five-digit numbers that can be formed using the digits $3, 4, 5, 6, 7$, not using any digit more than once in any number.

**Idea / Strategy:** None of the digits is $0$, so every $5$-place arrangement is a valid $5$-digit number. Use the place-value symmetry formula directly.

**Step 1:** If $3$ is placed at the units place, the remaining $4$ places can be filled in $4! = 24$ ways. Thus, $3$ occurs at the units place $24$ times.

**Step 2:** Similarly, each of the digits $3, 4, 5, 6, 7$ occurs at the units, tens, hundreds, thousands, and ten-thousands places $24$ times.

**Step 3:** Compute the sum of digits and the sum of place values:

$$
3 + 4 + 5 + 6 + 7 = 25
$$

$$
10^0 + 10^1 + 10^2 + 10^3 + 10^4 = 1 + 10 + 100 + 1000 + 10000 = 11111
$$

**Step 4:** Multiply to find the required sum:

$$
\text{Required Sum} = 24 \times (3 + 4 + 5 + 6 + 7) \times \left(10^0 + 10^1 + 10^2 + 10^3 + 10^4\right)
$$

$$
= 24 \times 25 \times 11111 = 600 \times 11111 = 6666600
$$

---

### Example 6: Sum of Numbers Greater Than $10000$ Formed by $1, 3, 5, 7, 9$

Find the sum of all the numbers greater than $10000$ formed by the digits $1, 3, 5, 7, 9$ if no digit is repeated.

**Idea / Strategy:** All $5$ digits are non-zero, so every $5$-digit number formed by them is automatically greater than $10000$. Compute the contribution of each digit across all $5$ places.

**Step 1:** Total possible $5$-digit numbers $= 5! = 120$.

**Step 2:** If $1$ occupies the units place, the remaining $4$ places can be filled in $4! = 24$ ways. Hence, $1$ appears at the units place $24$ times, and similarly at each of the $5$ places $24$ times.

**Step 3:** Sum due to digit $1$:

$$
1 \times 24 \times \left(1 + 10 + 10^2 + 10^3 + 10^4\right)
$$

Similarly, sum due to digit $3$:

$$
3 \times 24 \times \left(1 + 10 + 10^2 + 10^3 + 10^4\right)
$$

and likewise for $5$, $7$, and $9$.

**Step 4:** Factor out $24 \times (1 + 10 + 10^2 + 10^3 + 10^4)$:

$$
\text{Required Total Sum} = 24 \times \left(1 + 10 + 10^2 + 10^3 + 10^4\right) \times (1 + 3 + 5 + 7 + 9)
$$

$$
= 24 \times 11111 \times 25 = 600 \times 11111 = 6666600
$$

*(Note: Even though the digit sets $\{1, 3, 5, 7, 9\}$ and $\{3, 4, 5, 6, 7\}$ are different, both have a digit sum of $25$, so both yield the exact same total sum!)*

---

### Example 7: Sum of Numbers Greater Than $10000$ Formed by $0, 1, 2, 4, 5$ (JEE Level)

Find the sum of all the numbers greater than $10000$ formed by the digits $0, 1, 2, 4, 5$, no digit being repeated.

**Idea / Strategy:** A number greater than $10000$ formed from these $5$ digits must be a valid $5$-digit number (so $0$ cannot be at the ten-thousands place). Compute the sum of all $5$-place arrangements and subtract the sum of the $4$-digit arrangements where $0$ is at the first place.

**Step 1 (Sum of all $5$-place arrangements):**
The $5$ different digits can be arranged in $5! = 120$ ways, so each digit appears at every place $\frac{5!}{5} = 24$ times.
- Sum of all digits at each place $= 24(0 + 1 + 2 + 4 + 5) = 24 \times 12 = 288$.
- Sum of all possible $5$-place arrangements:

$$
S_{\text{all}} = 24(0 + 1 + 2 + 4 + 5)\left(1 + 10 + 10^2 + 10^3 + 10^4\right) = 288 \times 11111 = 3199968
$$

**Step 2 (Sum of invalid $4$-digit cases when $0$ is at the first place):**
When $0$ is fixed at the ten-thousands place, a $4$-digit number is formed using the remaining $4$ digits $\{1, 2, 4, 5\}$.
- There are $4! = 24$ such numbers, so each of $1, 2, 4, 5$ appears $\frac{4!}{4} = 6$ times at every place (units, tens, hundreds, thousands).
- Sum of all $4$-digit numbers:

$$
S_{\text{leading zero}} = 6(1 + 2 + 4 + 5)\left(1 + 10 + 10^2 + 10^3\right) = 6 \times 12 \times 1111 = 72 \times 1111 = 79992
$$

**Step 3 (Subtract to get the required sum):**

$$
\text{Required Sum} = 24(0 + 1 + 2 + 4 + 5)\left(1 + 10 + 10^2 + 10^3 + 10^4\right) - 6(1 + 2 + 4 + 5)\left(1 + 10 + 10^2 + 10^3\right)
$$

$$
= 3199968 - 79992 = 3119976
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Total $n$-letter words | $n!$ | $n$ distinct letters, no repetition |
| Dictionary rank of a word | $\sum_{i=1}^{n} c_i (n - i)! + 1$ | $n$ distinct letters; $c_i$ = unused letters alphabetically before the $i$-th letter |
| Sum of all $n$-digit numbers (no $0$) | $(n - 1)! \times \left(\sum d_i\right) \times \left(1 + 10 + \cdots + 10^{n-1}\right)$ | $n$ distinct non-zero digits, no repetition |
| Sum of all $n$-digit numbers (with $0$) | $(n - 1)!\left(\sum d_i\right)\frac{10^n - 1}{9} - (n - 2)!\left(\sum d_i\right)\frac{10^{n-1} - 1}{9}$ | $n$ distinct digits including $0$, no repetition ($n \ge 2$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting the $+1$ in Dictionary Rank**
   - **Wrong:** Counting only the words that come *before* the target word (e.g., getting $88$ for `TOUGH` or $38$ for `BIHAR`).
   - **Right:** The count of preceding words gives the number of words *ahead* of your target word; you must always add $1$ to get the rank of the target word itself ($88 + 1 = 89$ for `TOUGH`).

2. **Treating Leading-Zero Numbers as $n$-Digit Numbers**
   - **Wrong:** Using $(n - 1)!(\sum d_i)(1 + 10 + \cdots + 10^{n-1})$ directly when $0$ is one of the digits.
   - **Right:** Numbers starting with $0$ (like `01245`) are $4$-digit numbers, not $5$-digit numbers (and are not $> 10000$). Always subtract the $(n - 2)!(\sum d_i)(1 + 10 + \cdots + 10^{n-2})$ leading-zero cases.

3. **Counting Used Letters Again While Ranking**
   - **Wrong:** At step $i$, counting all letters alphabetically smaller than the current letter, including letters already locked in earlier positions.
   - **Right:** Only count **unused** letters that are alphabetically smaller than the current letter. Crossing out each letter as you lock it prevents double-counting.

---

## Quick Check (Try It Yourself)

1. Find the rank of the word `MATH` when all its letters are arranged in alphabetical order as in a dictionary.

<details>
<summary>Show Answer & Explanation</summary>

Alphabetical order of the letters in `MATH`: `A`, `H`, `M`, `T`.

- Words starting with `A`: $3! = 6$
- Words starting with `H`: $3! = 6$
- Words starting with `MA`:
  - `MAHT`: $1$
  - `MATH`: $1$

$$
\text{Rank} = 6 + 6 + 1 + 1 = 14
$$

</details>

2. Find the sum of all $4$-digit numbers that can be formed using the digits $1, 2, 3, 4$ without repetition.

<details>
<summary>Show Answer & Explanation</summary>

Each of the $4$ non-zero digits appears $3! = 6$ times at each of the $4$ places.

$$
\text{Sum} = 6 \times (1 + 2 + 3 + 4) \times \left(1 + 10 + 10^2 + 10^3\right) = 6 \times 10 \times 1111 = 66660
$$

</details>

3. Find the sum of all $4$-digit numbers that can be formed using the digits $0, 1, 2, 3$ without repetition.

<details>
<summary>Show Answer & Explanation</summary>

- Sum of all $4$-place arrangements:

$$
S_{\text{all}} = 3! \times (0 + 1 + 2 + 3) \times \left(1 + 10 + 10^2 + 10^3\right) = 6 \times 6 \times 1111 = 39996
$$

- Sum of invalid $3$-digit arrangements (with $0$ at the thousands place):

$$
S_{\text{leading zero}} = 2! \times (1 + 2 + 3) \times \left(1 + 10 + 10^2\right) = 2 \times 6 \times 111 = 1332
$$

- Required sum:

$$
39996 - 1332 = 38664
$$

</details>

