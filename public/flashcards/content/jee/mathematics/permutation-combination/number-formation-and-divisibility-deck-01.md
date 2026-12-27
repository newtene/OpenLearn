---
deckId: "jee-mathematics-permutation-combination-number-formation-and-divisibility-deck-01"
lessonId: "jee-mathematics-permutation-combination-number-formation-and-divisibility"
title: "Number Formation and Divisibility Rules Deck 1"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Comprehensive flashcards covering number formation principles, leading zero constraints, parity, divisibility conditions, and inclusion-exclusion."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [counting-principle, fundamentals]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** What is the fundamental conceptual model used in Permutations and Combinations to count $k$-digit integers without enumerating them individually?
**Hint:** Think of treating each positional place-value as a container or slot to be filled.
**Solution:** **Answer:** 
1. Imagine forming a $k$-digit number as filling $k$ labeled slots or boxes arranged from left to right (from highest place value to units).
2. Each box is populated from a given set of available digits subject to structural and arithmetic constraints.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [leading-zero, constraints]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** Why must the leftmost position (highest place value) of any valid $k$-digit number be treated with a special restriction when the digit $0$ is present in the allowed set?
**Hint:** Consider what happens mathematically if a $k$-digit place holder starts with $0$.
**Solution:** **Answer:** 
1. A $k$-digit integer cannot have $0$ as its leading digit because a leading zero collapses the number into a $(k-1)$-digit or smaller integer.
2. Therefore, the leftmost box must be restricted exclusively to non-zero digits.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parity, units-digit]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** What structural property of an integer dictates whether it is even or odd, and how does this translate to digit slot filling?
**Hint:** Look at the rightmost position of the number representation.
**Solution:** **Answer:** 
1. Parity (even or odd status) is determined entirely by the units (last) digit.
2. An even number requires its units digit to be chosen from $\{0, 2, 4, 6, 8\}$, whereas an odd number requires its units digit to be chosen from $\{1, 3, 5, 7, 9\}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, repetition-allowed]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** What is the formula for the total number of $k$-digit numbers that can be formed using $m$ distinct non-zero digits when repetition of digits is allowed?
**Hint:** Each of the $k$ independent slots has full availability of all $m$ digits.
**Solution:** **Answer:** 
1. The total count is given by $m^k$.
2. Since repetition is permitted and there is no $0$, every position can be filled in $m$ independent ways.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, permutations]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** What is the formula for the total number of $k$-digit numbers formed using $m$ distinct non-zero digits when repetition is **not** allowed (where $k \le m$)?
**Hint:** Use permutation notation or a descending product of integers.
**Solution:** **Answer:** 
1. The total count is given by ${}^mP_k = \frac{m!}{(m-k)!}$.
2. This expands to the product $m(m-1)(m-2)\cdots(m-k+1)$ as available digits decrease by $1$ per slot.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, zero-included]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** What is the formula for forming $k$-digit numbers from $m$ total digits (including exactly one $0$ and $m-1$ non-zero digits) when repetition is allowed?
**Hint:** Multiply the choices for the restricted first position by the choices for the remaining $k-1$ positions.
**Solution:** **Answer:** 
1. The formula is $(m-1) \times m^{k-1}$.
2. The first place has $(m-1)$ non-zero choices, while each of the remaining $(k-1)$ places allows all $m$ digits (including $0$).

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, zero-included, no-repetition]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** What is the formula for forming $k$-digit numbers from $m$ total digits (including one $0$) when repetition is **not** allowed ($k \le m$)?
**Hint:** After filling the first non-zero slot, $0$ becomes available for subsequent slots.
**Solution:** **Answer:** 
1. The formula is $(m-1) \times (m-1) \times (m-2) \times \cdots \times (m-k+1)$, or $(m-1) \times {}^{m-1}P_{k-1}$.
2. The first place has $(m-1)$ choices, leaving $(m-1)$ available choices (including $0$) for the second place, and decreasing thereafter.

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [formula, inclusion-exclusion]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** State the Principle of Inclusion-Exclusion for three finite sets $A$, $B$, and $C$, which is used to count numbers containing specific required digits.
**Hint:** Add individual sizes, subtract pairwise intersections, and add back the triple intersection.
**Solution:** **Answer:** 
1. The formula is:
$$
n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A \cap B) - n(B \cap C) - n(A \cap C) + n(A \cap B \cap C)
$$
2. It accounts for overlap when counting elements satisfying union conditions across three intersecting categories.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, leading-zero]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** Derive why the first position of a $k$-digit number has exactly $(m-1)$ choices when $0$ is part of an $m$-digit pool.
**Hint:** Consider the definition of an integer's digit length.
**Solution:** **Answer:** 
1. Let the available digit set contain one zero and $(m-1)$ non-zero digits.
2. If $0$ occupies the leftmost position, the resulting representation has fewer than $k$ significant digits (e.g., $042$ is a 2-digit number $42$).
3. Thus, the leftmost position must exclude $0$, leaving exactly $(m-1)$ valid choices.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, inclusion-exclusion]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** Derive the formula $3^n - 3 \cdot 2^n + 3$ for the number of $n$-digit positive integers formed from $\{1, 2, 3\}$ containing all three digits at least once.
**Hint:** Use total numbers minus numbers missing at least one digit, and adjust for double-subtraction.
**Solution:** **Answer:** 
1. Total $n$-digit numbers using $\{1, 2, 3\}$ is $3^n$.
2. Numbers missing at least one digit are formed using strictly 2 digits ($\binom{3}{2} \cdot 2^n = 3 \cdot 2^n$) or 1 digit ($3$).
3. Since single-digit numbers are counted twice within the 2-digit sets, add back $3$ single-digit numbers to get $3 \cdot 2^n - 3$, yielding $3^n - (3 \cdot 2^n - 3) = 3^n - 3 \cdot 2^n + 3$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, multiplication-principle]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** How many 3-digit numbers can be formed using the digits $1, 2, 3, 4, 5$ without repetition?
**Hint:** There is no zero; apply successive slot decrementing.
**Solution:** **Answer:** 
1. Hundreds place: $5$ choices.
2. Tens place: $4$ choices remaining.
3. Units place: $3$ choices remaining.
4. Total $= 5 \times 4 \times 3 = 60$.

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, repetition-allowed]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** How many 4-digit numbers can be made using the digits $0, 1, 3, 4, 7, 9$ if repetition of digits is allowed?
**Hint:** Ensure the thousands place excludes $0$, while middle and units places allow $0$.
**Solution:** **Answer:** 
1. Thousands place (non-zero): $5$ choices ($\{1, 3, 4, 7, 9\}$).
2. Hundreds, tens, and units places: $6$ choices each.
3. Total $= 5 \times 6 \times 6 \times 6 = 1080$.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, divisibility, case-split]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** Find the number of 5-digit numbers divisible by $25$ formed from $\{0, 1, 2, 3, 4, 5\}$ taken five at a time without repetition.
**Hint:** A number is divisible by $25$ if its last two digits end in $25$ or $50$. Split into two cases.
**Solution:** **Answer:** 
1. **Case I (Ends in $25$):** Remaining digits $\{0, 1, 3, 4\}$. First place has $3$ choices (no $0$), giving $3 \times 3 \times 2 = 18$.
2. **Case II (Ends in $50$):** Remaining digits $\{1, 2, 3, 4\}$. First place has $4$ choices, giving $4 \times 3 \times 2 = 24$.
3. Total $= 18 + 24 = 42$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, parity, magnitude]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** How many 6-digit odd numbers greater than $6,00,000$ can be formed from digits $5, 6, 7, 8, 9, 0$ with repetition allowed?
**Hint:** Fix the first place to ensure magnitude $> 6,00,000$ and the last place to ensure odd parity.
**Solution:** **Answer:** 
1. First place (hundred-thousands): Must be $6, 7, 8,$ or $9$ ($4$ ways).
2. Last place (units): Must be odd ($5, 7,$ or $9$, so $3$ ways).
3. Middle 4 places: Repetition allowed, $6$ choices each ($6^4$).
4. Total $= 4 \times 6^4 \times 3 = 15552$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, repetition-rules]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** Compare the slot-filling approach for $k$-digit numbers when $0$ is included in the digit set under "repetition allowed" versus "repetition not allowed".
**Hint:** Look at how the availability of $0$ evolves after filling the leading position.
**Solution:** **Answer:** 
1. **Repetition allowed:** First place has $(m-1)$ choices (no $0$), and every subsequent place has all $m$ choices because used digits can recur.
2. **Repetition not allowed:** First place has $(m-1)$ choices (no $0$). For the second place, $0$ becomes available, but the digit used in the first place is removed, leaving $(m-1)$ choices for the second place.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, divisibility-tests]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** Contrast the divisibility test condition for $3$ with the divisibility test condition for $4$ when counting numbers.
**Hint:** One depends on digit summation, the other on suffix structure.
**Solution:** **Answer:** 
1. **Divisibility by $3$:** Depends on the sum of all digits being a multiple of $3$, requiring subset selection of digits regardless of position.
2. **Divisibility by $4$:** Depends solely on the number formed by the last two digits being divisible by $4$, making it a suffix constraint on the units and tens positions.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, leading-zero-error]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** What is the classic beginner trap when calculating 4-digit numbers from $\{0, 1, 3, 4, 7, 9\}$ without repetition, and how do you avoid it?
**Hint:** Treating the thousands place as having the same options as the remaining places.
**Solution:** **Answer:** 
1. **Trap:** Multiplying $6 \times 5 \times 4 \times 3 = 360$ by treating the thousands place as having $6$ choices.
2. **Correction:** Recognize that $0$ cannot start a 4-digit number. Fix the thousands place first with $5$ non-zero choices, then re-include $0$ for the remaining positions ($5 \times 5 \times 4 \times 3 = 300$).

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, case-splitting]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** Why is it incorrect to calculate numbers divisible by $25$ without repetition by assuming a uniform number of choices for the first slot, and how must it be resolved?
**Hint:** The availability of $0$ changes depending on whether $0$ is part of the fixed ending.
**Solution:** **Answer:** 
1. **Trap:** Assuming the leading slot always has a constant number of choices when fixing a 2-digit ending.
2. **Correction:** If the ending is $25$, $0$ remains available for the front slots. If the ending is $50$, $0$ is already consumed at the end. You must split into distinct mutually exclusive cases.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, multiplication-principle]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules
- **Asset:** assets/counting-principle.webp

**Front:** What fundamental combinatorial principle is illustrated by a tree branching diagram combining 3 initial choices with 2 subsequent choices?
**Hint:** Refer to the primary counting rule connecting independent sequential stages.
**Solution:** **Answer:** 
1. The diagram illustrates the **Multiplication Principle** (or fundamental principle of counting).
2. Combining $3$ choices at stage one with $2$ independent choices at stage two produces $3 \times 2 = 6$ total ordered outcomes.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, practice]
- **Source:** Lesson Notes: Number Formation and Divisibility Rules

**Front:** How many 3-digit even numbers can be formed using the digits $1, 2, 3, 4, 5$ without repetition?
**Hint:** Fix the units digit first to satisfy the even parity condition.
**Solution:** **Answer:** 
1. Units place: Must be even ($2$ or $4$) $\implies 2$ ways.
2. Hundreds place: $4$ remaining digits $\implies 4$ ways.
3. Tens place: $3$ remaining digits $\implies 3$ ways.
4. Total $= 2 \times 4 \times 3 = 24$.
