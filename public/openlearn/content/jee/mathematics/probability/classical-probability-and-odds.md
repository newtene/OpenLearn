# Classical Definition of Probability, Odds and Combinatorial Problems

## Introduction

Probability is the mathematical language of uncertainty. Whether you are predicting the outcome of tossing coins, drawing cards, forming a committee, or dialling a partially forgotten phone number, probability gives you a rigorous way to measure how likely an event is to occur. In JEE Mathematics, this chapter bridges basic counting techniques with deeper statistical reasoning.

Before diving into formulas, keep these foundational ideas in mind:

- **Sample Space ($S$):** The set of all possible outcomes of a random experiment. For example, tossing two coins gives $S = \{HH, HT, TH, TT\}$.
- **Event ($E$):** Any subset of the sample space ($E \subseteq S$). A single outcome is a **simple (or elementary) event**, while an event with more than one outcome is a **compound event**.
- **Impossible and Sure Events:** The empty set $\phi$ is the impossible event, and $S$ itself is the sure event.
- **Equally Likely Outcomes:** Outcomes are equally likely when each has the same chance of occurring (phrases like "at random" or "randomly" guarantee this).
- **Mutually Exclusive Events:** Two events $A$ and $B$ are mutually exclusive if they cannot happen together, i.e., $A \cap B = \phi$.
- **Exhaustive Events:** Events $A, B, \dots, N$ are exhaustive if their union covers the entire sample space ($A \cup B \cup \dots \cup N = S$).
- **Prerequisites:** Familiarity with basic set operations and counting principles specifically permutations (${}^nP_r$) and combinations (${}^nC_r = \frac{n!}{r!(n-r)!}$).

---

## Classical Definition of Probability

When all outcomes of an experiment are **equally likely, mutually exclusive, and exhaustive**, finding the probability of an event reduces to counting: compare the number of outcomes that make the event happen to the total number of possible outcomes.

If $n = n(S)$ represents the total number of equally likely, mutually exclusive, and exhaustive outcomes of an experiment, and $m = n(E)$ of them are favourable to the happening of an event $E$, then the probability of event $E$ is:

$$
P(E) = \frac{n(E)}{n(S)} = \frac{m}{n}
$$

**Key Properties:**

1. Since $0 \le m \le n$ and $n > 0$, probability always lies between $0$ and $1$:

$$
0 \le P(E) \le 1
$$

2. For an impossible event $\phi$, $n(\phi) = 0 \implies P(\phi) = 0$.
3. For a sure event $S$, $n(S) = n \implies P(S) = 1$.

### Example 1: Getting Exactly One or Two Heads in Three Coin Tosses

A coin is tossed successively three times. Find the probability of getting exactly one head or two heads.

![Tree diagram showing all 8 equally likely outcomes of three fair coin flips](assets/three-coin-tree.webp)
*Figure: Probability tree diagram illustrating all 8 equally likely outcomes (HHH to TTT) when tossing a fair coin three times.*

**Idea / Strategy:** List every outcome in the sample space $S$ (since $n(S) = 2^3 = 8$ is small) and count the outcomes that have either $1$ head or $2$ heads.

**Step 1:** Write the complete sample space $S$:

$$
S = \{HHH, HHT, HTH, THH, TTH, THT, HTT, TTT\}
$$

So, the total number of equally likely outcomes is $n(S) = 8$.

**Step 2:** Identify the favourable event $E$ (getting exactly one head or exactly two heads):

$$
E = \{HHT, HTH, THH, HTT, THT, TTH\}
$$

Thus, $n(E) = 6$.

**Step 3:** Apply the classical definition of probability:

$$
P(E) = \frac{n(E)}{n(S)} = \frac{6}{8} = \frac{3}{4}
$$

**Check:** The excluded outcomes are $\{HHH, TTT\}$, which have $3$ heads and $0$ heads respectively ($2$ outcomes), and $\frac{6}{8} + \frac{2}{8} = 1$.

### Example 2: Correcting a Forgotten Two-Digit Telephone Suffix

An old man while dialling a seven-digit telephone number, after having dialled the first five digits, suddenly forgets the last two. But he remembers that the last two digits were different. On this assumption he randomly dials the last two digits. What is the probability that the correct telephone number is dialled? Also, what would the probability have been if he did not even remember that the last two digits were different?

**Idea / Strategy:** Only the last two digits are unknown, and there is only $1$ correct pair. Count the total number of equally likely choices for the last two digits under each condition.

**Case 1: The last two digits are known to be different.**

**Step 1:** There are $10$ possible digits $\{0, 1, 2, \dots, 9\}$ for the sixth position. Since the seventh digit must be different, there are $9$ choices for the seventh position:

$$
n(S_1) = 10 \times 9 = 90
$$

**Step 2:** Out of these $90$ equally likely, mutually exclusive, and exhaustive outcomes, only $1$ corresponds to the correct telephone number ($n(E) = 1$):

$$
P(E_1) = \frac{1}{90}
$$

**Case 2: No restriction (the digits may be the same or different).**

**Step 1:** Each of the last two positions can be filled in $10$ ways:

$$
n(S_2) = 10 \times 10 = 100
$$

**Step 2:** Only $1$ outcome is correct, so:

$$
P(E_2) = \frac{1}{100}
$$

---

## Complementary Events and At Least One Problems

For every event $A$, there corresponds another event $\bar{A}$ (also written $A'$ or $A^c$), called the **complement of $A$** or **"not $A$"**. It consists of all outcomes in $S$ that are not in $A$.

![Venn diagram showing an event A and its complement outside A within the sample space](assets/complement-venn.webp)
*Figure: Venn diagram illustrating an event A and its complement (the region outside A inside the sample space), where P(A) + P(not A) = 1.*

**Derivation:**

If $m$ out of $n$ equally likely outcomes are favourable to $A$, then the remaining $(n - m)$ outcomes are favourable to $\bar{A}$. Therefore:

$$
P(\bar{A}) = \frac{n - m}{n} = 1 - \frac{m}{n} = 1 - P(A)
$$

Rearranging gives the fundamental complement relation:

$$
P(A) + P(\bar{A}) = 1
$$

**Why this matters:** Whenever a problem asks for the probability of **"at least one"** occurrence, directly counting all favourable cases (1 occurrence, 2 occurrences, etc.) can be tedious. Instead, compute the probability of the complement **"none"** and subtract from $1$:

$$
P(\text{at least one}) = 1 - P(\text{none})
$$

### Example 3: Rolling at Least One 1 on a Pair of Dice

A pair of dice is rolled once. Find the probability that at least one of the dice shows up the face $1$.

![Grid representing the 36 equally likely outcomes of rolling two fair dice](assets/two-dice-sample-space.webp)
*Figure: Sample space of 36 equally likely ordered pairs formed by rolling two six-sided dice.*

**Idea / Strategy:** Partition the experiment into mutually exclusive and exhaustive cases, and use the complement $1 - P(\text{neither die shows } 1)$ instead of counting three separate cases.

**Step 1:** Define the four mutually exclusive and exhaustive cases:
- $E_1$: Only the 1st die shows $1$.
- $E_2$: Only the 2nd die shows $1$.
- $E_3$: Both dice show $1$.
- $E_4$: Neither die shows $1$.

The required event ("at least one die shows $1$") consists of $E_1, E_2,$ and $E_3$. Its complement is $E_4$.

**Step 2:** Count the total outcomes for rolling two dice:

$$
n(S) = 6 \times 6 = 36
$$

**Step 3:** Count the outcomes for $E_4$ (neither die shows $1$, so each die can show $\{2, 3, 4, 5, 6\}$ that is, $5$ choices each):

$$
n(E_4) = 5 \times 5 = 25 \implies P(E_4) = \frac{25}{36}
$$

**Step 4:** Use the complement formula:

$$
P(\text{at least one } 1) = 1 - P(E_4) = 1 - \frac{25}{36} = \frac{11}{36}
$$

**Important Note:** The four cases $E_1, E_2, E_3, E_4$ are mutually exclusive and exhaustive, but they are **not** equally likely ($n(E_1) = 5$, $n(E_2) = 5$, $n(E_3) = 1$, $n(E_4) = 25$). Always count over the equally likely sample space of $36$ ordered pairs!

---

## Empirical (Statistical) Probability

In many real-world situations, outcomes are **not** equally likely and cannot be counted symmetrically. For instance, the probability of hitting the bull's-eye on a dartboard depends on practice, natural talent, fatigue, and the quality of the dart none of which can be quantified by simple counting.

In such cases, we perform a large number of repeated trials $n$, count the number of times the event $A$ occurs (successes, $r$), and compute the relative frequency:

$$
\frac{\text{number of successes}}{\text{number of trials (successes + failures)}} = \frac{r}{n}
$$

If $n$ is small, $\frac{r}{n}$ is not a reliable estimate. As the number of trials grows very large ($n \to \infty$), the ratio stabilizes. The **empirical probability** of event $A$ is defined as:

$$
P(A) = \lim_{n \to \infty} \left(\frac{r}{n}\right)
$$

### Example 4: Estimating Bull's-Eye Probability from Repeated Trials

A dart player throws a dart $n$ times in an experiment and records $r$ bull's-eye hits (successes) and $(n - r)$ misses (failures). How is the empirical probability of hitting the bull's-eye on a single throw determined, and why is a small $n$ insufficient?

**Idea / Strategy:** Apply the empirical ratio of successes to total trials, and evaluate reliability as $n$ increases.

**Step 1:** Total number of trials is $\text{successes} + \text{failures} = r + (n - r) = n$.

**Step 2:** The empirical estimate for hitting the bull's-eye on any one throw is:

$$
P(\text{bull's-eye}) \approx \frac{\text{number of successes}}{\text{number of successes} + \text{number of failures}} = \frac{r}{n}
$$

**Step 3:** If $n$ is small (say, $5$ throws), random variation makes $\frac{r}{n}$ unreliable. Taking a large number of trials ($n \to \infty$) gives the limiting probability $P(A) = \lim_{n \to \infty} \left(\frac{r}{n}\right)$, where "large" depends on the accuracy needed for the problem.

---

## Odds in Favour and Odds Against an Event

Instead of comparing favourable outcomes to the **total** number of outcomes (as probability does), **odds** compare favourable outcomes directly against **unfavourable** outcomes.

Suppose an experiment has $(m + n)$ equally likely, mutually exclusive, and exhaustive outcomes, where:
- $m$ outcomes are in favour of event $A$, and
- $n$ outcomes are not in favour of (against) event $A$.

Then:

$$
\text{Odds in favour of } A = \frac{m}{n} \quad (\text{written } m : n)
$$

$$
\text{Odds against } A = \frac{n}{m} \quad (\text{written } n : m)
$$

**Converting between Probability and Odds:**

- If $P(A) = \frac{a}{b}$ (in lowest terms or any ratio of favourable to total), then $a$ outcomes are favourable and $(b - a)$ are unfavourable, so:
  - **Odds in favour of $A$** $= a : (b - a)$
  - **Odds against $A$** $= (b - a) : a$
- Conversely, if odds in favour of $A$ are $m : n$, then $P(A) = \frac{m}{m + n}$ and $P(\bar{A}) = \frac{n}{m + n}$.

### Example 5: Finding Odds in Favour and Odds Against from Probability

If the probability of drawing a specific winning combination of balls from a bag is $P(A) = \frac{10}{21}$, find the odds in favour of $A$ and the odds against $A$.

**Idea / Strategy:** Identify $a = 10$ and $b = 21$ from $P(A) = \frac{a}{b}$, then compute $b - a$.

**Step 1:** Since $P(A) = \frac{10}{21}$, out of $b = 21$ equally likely parts, $a = 10$ are favourable to $A$.

**Step 2:** The number of parts against $A$ is:

$$
b - a = 21 - 10 = 11
$$

**Step 3:** Write both odds ratios:

$$
\text{Odds in favour of } A = 10 : 11
$$

$$
\text{Odds against } A = 11 : 10
$$

---

## Combinatorial Methods in Probability

When the sample space $S$ is too large to list by hand, we use **Permutations and Combinations** to count $n(S)$ and $n(E)$ systematically.

| Problem Type | Counting Tool | Key Formula |
| :--- | :--- | :--- |
| Arrangements with repeated items | Permutations with repetition | $\frac{n!}{p!q!\dots}$ |
| Grouping items together | Block (string) method | Treat $k$ items as $1$ unit, multiply by $k!$ internal arrangements |
| Unordered selections | Combinations | ${}^nC_r = \frac{n!}{r!(n-r)!}$ |
| Geometric configurations | Combinations of vertices/points | ${}^nC_3$ for triangles, ${}^nC_2$ for lines |

### Example 6: Arrangements of the Word PEACE with E's Together

Words are formed with the letters of the word `PEACE`. Find the probability that the $2$ E's come together.

**Idea / Strategy:** Count total distinct arrangements using permutations with repeated letters, then tie the two E's into a single block to count favourable arrangements.

**Step 1:** The word `PEACE` has $5$ letters: P, E, A, C, E (with E repeated $2$ times). Total number of words is:

$$
n(S) = \frac{5!}{2!} = \frac{120}{2} = 60
$$

**Step 2:** Treat the two E's as a single unit `(EE)`. Now we have $4$ distinct units: `(EE)`, P, A, C. Since the two E's are identical, they can be arranged within their unit in only $1$ way. Thus, the number of words where the $2$ E's come together is:

$$
n(E) = 4! = 24
$$

**Step 3:** Compute the probability:

$$
P(E) = \frac{24}{60} = \frac{2}{5}
$$

### Example 7: Drawing Red and Green Balls from a Bag

A bag contains $5$ red and $4$ green balls. Four balls are drawn at random. Find the probability that two balls are red and two balls are green.

**Idea / Strategy:** Since $4$ balls are drawn simultaneously at random, order does not matter use combinations ${}^nC_r$ for both $n(S)$ and $n(E)$.

**Step 1:** Total number of ways to draw $4$ balls out of $5 + 4 = 9$ balls:

$$
n(S) = {}^9C_4 = \frac{9 \times 8 \times 7 \times 6}{4 \times 3 \times 2 \times 1} = 126
$$

**Step 2:** Number of ways to draw $2$ red balls (from $5$) and $2$ green balls (from $4$):

$$
n(A) = {}^5C_2 \times {}^4C_2 = \left(\frac{5 \times 4}{2 \times 1}\right) \times \left(\frac{4 \times 3}{2 \times 1}\right) = 10 \times 6 = 60
$$

**Step 3:** Divide to find the probability:

$$
P(A) = \frac{n(A)}{n(S)} = \frac{{}^5C_2 \times {}^4C_2}{{}^9C_4} = \frac{60}{126} = \frac{10}{21}
$$

### Example 8: Arranging Apples and Oranges in a Line

$4$ Apples and $3$ Oranges are randomly placed in a line. Find the chances that:
1. the extreme fruits are both oranges,
2. all apples are together.

**Idea / Strategy:** Whether fruits of the same species are treated as alike or distinct, the probability remains identical as long as we are consistent in both numerator and denominator.

**Part 1: Extreme fruits are both oranges.**

**Step 1:** Treating fruits of the same species as alike, the total number of arrangements of $4$ apples and $3$ oranges is:

$$
n(S) = \frac{7!}{4!\,3!} = \frac{5040}{24 \times 6} = 35
$$

**Step 2:** Fix one orange at the left end and one orange at the right end. The remaining $5$ positions are filled by $4$ apples and $1$ orange:

$$
n(A) = \frac{5!}{4!\,1!} = 5
$$

**Step 3:** Compute the probability:

$$
P(A) = \frac{n(A)}{n(S)} = \frac{5}{35} = \frac{1}{7}
$$

**Part 2: All apples are together.**

**Step 1:** Treat all $7$ fruits as distinct ($A_1, A_2, A_3, A_4, O_1, O_2, O_3$). Then $n(S) = 7!$.

**Step 2:** Bundle the $4$ apples into $1$ unit $(A_1 A_2 A_3 A_4)$ alongside the $3$ oranges ($O_1, O_2, O_3$), giving $4$ units in total. Arrange the $4$ units in $4!$ ways, and arrange the $4$ apples inside their bundle in $4!$ ways:

$$
n(F) = 4! \times 4!
$$

**Step 3:** Compute the probability:

$$
P(F) = \frac{4! \times 4!}{7!} = \frac{24 \times 24}{5040} = \frac{4}{35}
$$

### Example 9: Selecting Two Numbers from the First 20 Natural Numbers

Two natural numbers are randomly selected from the set of the first $20$ natural numbers $S = \{1, 2, 3, \dots, 20\}$. Find the probability that:
1. their sum is odd,
2. their sum is even,
3. the selected pair is a twin prime.

**Idea / Strategy:** Partition $\{1, 2, \dots, 20\}$ into $10$ odd numbers and $10$ even numbers. Use parity rules for sums, and list twin primes explicitly.

**Step 1:** Total ways to select $2$ numbers out of $20$:

$$
n(S) = {}^{20}C_2 = \frac{20 \times 19}{2} = 190
$$

**Part 1: Sum is odd.**

A sum of two integers is odd if and only if one is odd and the other is even:

$$
n(A) = {}^{10}C_1 \times {}^{10}C_1 = 10 \times 10 = 100
$$

$$
P(A) = \frac{100}{190} = \frac{10}{19}
$$

**Part 2: Sum is even.**

A sum of two integers is even if and only if both are odd or both are even:

$$
n(B) = {}^{10}C_2 + {}^{10}C_2 = 2 \times \frac{10 \times 9}{2} = 90
$$

$$
P(B) = \frac{90}{190} = \frac{9}{19}
$$

*(Check: Events $A$ and $B$ are complementary, and $\frac{10}{19} + \frac{9}{19} = 1$.)*

**Part 3: Selected pair is a twin prime.**

Twin primes are pairs of prime numbers that differ by $2$. Within $\{1, 2, \dots, 20\}$, the twin prime pairs are:

$$
C = \{(3, 5), (5, 7), (11, 13), (17, 19)\}
$$

So $n(C) = 4$, and:

$$
P(C) = \frac{4}{190} = \frac{2}{95}
$$

### Example 10: Forming a Committee with At Least One from Each Category

From a group of $10$ persons consisting of $5$ lawyers, $3$ doctors, and $2$ engineers, four persons are selected at random. Find the probability that the selection contains at least one of each category.

**Idea / Strategy:** Since $4$ persons are chosen from $3$ categories and each category must have at least $1$ person, the only possible category counts are $(2, 1, 1)$ in some order. Break into three mutually exclusive cases.

**Step 1:** Total ways to select $4$ persons out of $10$:

$$
n(S) = {}^{10}C_4 = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = 210
$$

**Step 2:** Count the favourable selections across the three mutually exclusive cases:
- **Case 1 ($2$ lawyers, $1$ doctor, $1$ engineer):** ${}^5C_2 \times {}^3C_1 \times {}^2C_1 = 10 \times 3 \times 2 = 60$
- **Case 2 ($1$ lawyer, $2$ doctors, $1$ engineer):** ${}^5C_1 \times {}^3C_2 \times {}^2C_1 = 5 \times 3 \times 2 = 30$
- **Case 3 ($1$ lawyer, $1$ doctor, $2$ engineers):** ${}^5C_1 \times {}^3C_1 \times {}^2C_2 = 5 \times 3 \times 1 = 15$

Total favourable outcomes:

$$
n(E) = 60 + 30 + 15 = 105
$$

**Step 3:** Compute the probability:

$$
P(E) = \frac{105}{210} = \frac{1}{2}
$$

### Example 11: Forming an Equilateral Triangle from Hexagon Vertices

Three vertices out of six vertices of a regular hexagon $ABCDEF$ are chosen randomly. Find the probability of getting an equilateral triangle after joining the three vertices.

**Idea / Strategy:** Any $3$ non-collinear vertices form a triangle, so $n(S) = {}^6C_3$. For an equilateral triangle, the three chosen vertices must be spaced equally (skipping every alternate vertex).

**Step 1:** Total number of triangles formed by choosing $3$ vertices from $6$:

$$
n(S) = {}^6C_3 = \frac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20
$$

**Step 2:** In a regular hexagon $ABCDEF$, only two triangles formed by the vertices have all three sides equal:

$$
\triangle ACE \quad \text{and} \quad \triangle BDF
$$

So the number of favourable cases is $n(E) = 2$.

**Step 3:** Compute the probability:

$$
P(E) = \frac{2}{20} = \frac{1}{10}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Classical Probability | $P(E) = \frac{n(E)}{n(S)} = \frac{m}{n}$ | Outcomes must be equally likely, mutually exclusive, and exhaustive; $0 \le P(E) \le 1$ |
| Complementary Event | $P(\bar{A}) = 1 - P(A)$ | Always holds; $P(A) + P(\bar{A}) = 1$ |
| At Least One Event | $P(\text{at least one}) = 1 - P(\text{none})$ | Best when direct cases are many |
| Empirical Probability | $P(A) = \lim_{n \to \infty} \left(\frac{r}{n}\right)$ | $r$ successes in $n$ trials; reliable only for large $n$ |
| Odds in Favour | $m : n$ or $a : (b - a)$ | $m$ favourable, $n$ unfavourable; $P(A) = \frac{a}{b}$ |
| Odds Against | $n : m$ or $(b - a) : a$ | $P(A) = \frac{m}{m + n}$ |

---

## Common Mistakes and JEE Traps

1. **Assuming Mutually Exclusive Cases Are Equally Likely**
   - **Wrong:** In rolling a pair of dice, saying there are $4$ cases (1st shows $1$, 2nd shows $1$, both show $1$, neither shows $1$), so $P(\text{at least one } 1) = \frac{3}{4}$.
   - **Right:** Those $4$ events have different sizes ($5, 5, 1,$ and $25$ pairs out of $36$). Always count over the equally likely sample space of $36$ ordered pairs: $1 - \frac{25}{36} = \frac{11}{36}$.

2. **Confusing Odds with Probability**
   - **Wrong:** If odds in favour of $A$ are $3 : 5$, writing $P(A) = \frac{3}{5}$.
   - **Right:** Odds in favour compare favourable to unfavourable ($m : n$), whereas probability compares favourable to total ($m : m + n$). So $P(A) = \frac{3}{3 + 5} = \frac{3}{8}$.

3. **Mixing Distinct and Identical Counting Between Numerator and Denominator**
   - **Wrong:** Counting $n(S)$ as if all objects are identical ($\frac{7!}{4!3!}$) while counting $n(E)$ as if they are distinct ($4! \times 4!$).
   - **Right:** Use the exact same assumption (either all alike or all distinct) in both $n(E)$ and $n(S)$.

---

## Quick Check (Try It Yourself)

1. A bag contains $6$ white and $4$ black balls. Two balls are drawn at random. Find the probability that both balls are of the same colour.

<details>
<summary>Show Answer & Explanation</summary>

Total ways to draw $2$ balls from $10$:

$$
n(S) = {}^{10}C_2 = \frac{10 \times 9}{2} = 45
$$

Favourable ways (both white or both black):

$$
n(E) = {}^6C_2 + {}^4C_2 = 15 + 6 = 21
$$

Therefore:

$$
P(E) = \frac{21}{45} = \frac{7}{15}
$$

</details>

2. If the odds against an event $E$ are $7 : 5$, find $P(E)$ and $P(\bar{E})$.

<details>
<summary>Show Answer & Explanation</summary>

Odds against $E$ are $n : m = 7 : 5$, meaning $n = 7$ unfavourable outcomes and $m = 5$ favourable outcomes.

Total outcomes $= m + n = 5 + 7 = 12$.

$$
P(E) = \frac{5}{12}, \qquad P(\bar{E}) = \frac{7}{12}
$$

</details>

3. Three fair coins are tossed simultaneously. Using the complement rule, find the probability of getting at least one tail.

<details>
<summary>Show Answer & Explanation</summary>

The complement of "at least one tail" is "no tails" (all three heads, $\{HHH\}$).

Since $n(S) = 2^3 = 8$ and $n(\text{no tail}) = 1$:

$$
P(\text{at least one tail}) = 1 - P(\text{no tail}) = 1 - \frac{1}{8} = \frac{7}{8}
$$

</details>

