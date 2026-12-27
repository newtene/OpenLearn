## Introduction

Suppose you have 52 playing cards and want to deal them equally to 4 players. Or suppose you have 10 students and want to split them into project teams. At first glance, both problems look like simple applications of combinations (${}^nC_r$). However, there is a subtle trap that catches almost every first-time learner: **when groups have the same size, does the order in which you form the groups matter?**

If you form two teams of 2 players from $\{P_1, P_2, P_3, P_4\}$ by picking $\{P_1, P_2\}$ first, the remaining players automatically form $\{P_3, P_4\}$. If you later pick $\{P_3, P_4\}$ first, the remaining players are $\{P_1, P_2\}$. In both cases, you end up with the **exact same pair of teams**! Counting both as different is a classic overcounting error. On the other hand, if you are assigning those two teams to **two distinct rooms** (Room A and Room B), then swapping which team goes into which room *does* create a new outcome.

Understanding the difference between **grouping** (forming unlabelled sets) and **distribution** (assigning groups to distinct recipients or labels) is essential for JEE Main and Advanced combinatorics, especially in card-dealing, team-formation, and object-assignment problems.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- The **Multiplication Principle** and **Addition Principle** of counting.
- Factorials ($n!$) and basic **Combinations** (${}^nC_r = \frac{n!}{r!(n-r)!}$).

---

## Dividing Distinct Objects into Two Groups

![Diagram illustrating the partition of a set into disjoint subsets](assets/set-partition.webp)
*Figure: Partitioning a set of distinct elements into disjoint subsets (groups).*

### Case 1: Two Unequal Groups ($m \neq n$)

Suppose we have $(m + n)$ distinct objects and want to divide them into two groups containing $m$ and $n$ objects respectively, where $m \neq n$.

**Intuition & Derivation:**
To divide $(m + n)$ distinct objects into two unequal groups of sizes $m$ and $n$, it is equivalent to selecting $m$ objects for the first group. For every selection of $m$ objects, there is a unique corresponding rejection of the remaining $n$ objects, which automatically forms the second group. Because $m \neq n$, the two groups have different sizes and can never be confused with each other.

$$
\text{Number of ways} = {}^{m+n}C_m = \frac{(m+n)!}{m! \, n!} \quad (m \neq n)
$$

**Distributing the Two Unequal Groups Among Two Persons:**
If these two groups are to be distributed among 2 distinct persons (or if the two groups are given distinct names/labels, such as Group A and Group B), then either person can receive the group of size $m$ or the group of size $n$. Thus, we multiply by $2!$:

$$
\text{Number of ways to distribute} = \frac{(m+n)!}{m! \, n!} \times 2!
$$

### Case 2: Two Equal Groups ($m = n$)

Now suppose we have $2n$ distinct objects and want to divide them into **two equal groups** of $n$ objects each.

**Intuition & Step-by-Step Derivation (4 Toys Example):**
Consider 4 different toys: $T_1, T_2, T_3, T_4$, which we want to divide into 2 equal groups of 2 toys each.

If we blindly apply ${}^4C_2 = \frac{4!}{2!2!} = 6$, let us list all 6 selections and their corresponding rejections as if we were placing them into Team A (selected) and Team B (rejected):

| Selection for Team A (${}^4C_2$) | Rejection for Team B | Distinct Unlabelled Grouping |
| :--- | :--- | :--- |
| $T_1 T_2$ | $T_3 T_4$ | $\{T_1 T_2, \; T_3 T_4\}$ |
| $T_1 T_3$ | $T_2 T_4$ | $\{T_1 T_3, \; T_2 T_4\}$ |
| $T_1 T_4$ | $T_2 T_3$ | $\{T_1 T_4, \; T_2 T_3\}$ |
| $T_2 T_3$ | $T_1 T_4$ | $\{T_1 T_4, \; T_2 T_3\}$ (Repeat!) |
| $T_2 T_4$ | $T_1 T_3$ | $\{T_1 T_3, \; T_2 T_4\}$ (Repeat!) |
| $T_3 T_4$ | $T_1 T_2$ | $\{T_1 T_2, \; T_3 T_4\}$ (Repeat!) |

Notice what happened: when $T_1 T_2$ is selected and $T_3 T_4$ is rejected, that gives one way of forming the two groups. When $T_3 T_4$ is selected and $T_1 T_2$ is rejected, it is **not** a different grouping it is the exact same pair of groups! Half of the cases are repeated, so $\frac{4!}{2!2!}$ gives double the true answer.

To remove this false counting, we divide by $2!$ (the number of ways the 2 equal-sized groups can be permuted among themselves):

$$
\text{Correct number of ways for 4 toys} = \frac{4!}{2! \, 2! \, 2!} = \frac{24}{8} = 3
$$

Generalizing to $2n$ distinct things divided into 2 equal groups of $n$ things each:

$$
\text{Number of ways} = \frac{{}^{2n}C_n}{2!} = \frac{(2n)!}{n! \, n! \, 2!} = \frac{(2n)!}{(n!)^2 \, 2!}
$$

**Distributing the Two Equal Groups Among Two Persons:**
If these two equal groups are to be distributed among 2 distinct persons (or named Team A and Team B), we multiply by $2!$:

$$
\text{Number of ways to distribute} = \frac{(2n)!}{n! \, n! \, 2!} \times 2! = \frac{(2n)!}{(n!)^2}
$$

Notice that for distribution to 2 distinct persons, the $2!$ cancels out which matches the table above where all 6 rows were distinct assignments to Team A and Team B!

### Example 1: Dividing 10 Children into Two Groups (Unequal vs. Equal)

In how many ways can 10 children be divided into:
1. 2 groups having 4 and 6 children?
2. 2 groups each having an equal number of children?

**Idea / Strategy:**
Check whether the group sizes are unequal or equal. For unequal sizes $(4, 6)$, no extra division is needed. For equal sizes $(5, 5)$, divide by $2!$ to avoid double-counting identical pairs of groups.

**Solution:**

1. Here $m = 4$ and $n = 6$ ($m \neq n$). Using the unequal-groups formula:

$$
\text{Number of ways} = \frac{10!}{4! \, 6!} = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = 210
$$

2. Here both groups have equal size $n = 5$ ($2n = 10$). Using the equal-groups formula, we must divide by $2!$:

$$
\text{Number of ways} = \frac{10!}{5! \, 5! \, 2!} = \frac{10 \times 9 \times 8 \times 7 \times 6}{120 \times 2} = 126
$$

---

## Dividing Distinct Objects into Three or More Groups

### Case 1: Three Unequal Groups ($m, n, p$ all distinct)

The number of ways in which $(m + n + p)$ distinct things can be divided into 3 unequal groups of sizes $m, n,$ and $p$ is:

$$
\text{Number of ways} = \frac{(m + n + p)!}{m! \, n! \, p!}
$$

**Step-by-Step Derivation (10 Objects into Sizes 2, 3, and 5):**
Suppose we want to divide 10 children $A, B, C, D, E, F, G, H, I, J$ into three unequal groups of sizes 2, 3, and 5.

**Method 1 (Splitting Unequally First):**
First, split the 10 children into two unequal groups of 2 and 8. This can be done in $\frac{10!}{2! \, 8!}$ ways (for example, $AB \;/\; CDEFGHIJ$). Next, split the group of 8 into two unequal groups of 3 and 5 in $\frac{8!}{3! \, 5!}$ ways. By the Multiplication Principle:

$$
\text{Total ways} = \frac{10!}{2! \, 8!} \times \frac{8!}{3! \, 5!} = \frac{10!}{2! \, 3! \, 5!}
$$

**Method 2 (Splitting Equally First into $(5, 5)$):**
What if we first divide the 10 children into two **equal** groups of 5 each? That can be done in:

$$
\frac{10!}{5! \, 5! \, 2!} \text{ ways}
$$

Take one such grouping, say $ABCDE$ and $FGHIJ$. Keep $ABCDE$ intact as the group of 5, and split $FGHIJ$ into groups of 2 and 3 in $\frac{5!}{2! \, 3!}$ ways. Conversely, keep $FGHIJ$ intact as the group of 5, and split $ABCDE$ into groups of 2 and 3 in $\frac{5!}{2! \, 3!}$ ways. Thus, each $(5, 5)$ split generates $2 \times \frac{5!}{2! \, 3!}$ distinct $(2, 3, 5)$ groupings:

$$
\text{Total ways} = \frac{10!}{5! \, 5! \, 2!} \times \left(2 \times \frac{5!}{2! \, 3!}\right) = \frac{10!}{2! \, 3! \, 5!}
$$

Both methods give the exact same formula!

### Case 2: Three Equal Groups ($m = n = p$)

If all 3 groups have equal size $n$ (so total objects $= 3n$), then naive sequential selection $\frac{(3n)!}{(n!)^3}$ overcounts every grouping by $3! = 6$ times, because the 3 identical-sized groups can be permuted among themselves in $3!$ ways.

**Illustration with 6 Toys ($T_1, T_2, T_3, T_4, T_5, T_6$) into 3 Equal Groups of 2:**
If we write ${}^6C_2 \times {}^4C_2 = \frac{6!}{2! \, 2! \, 2!}$, we are treating the three slots (say $R, S, G$) as distinct. Look at the 6 rows below they are all counted separately in $\frac{6!}{2!2!2!}$, yet as unlabelled groups they are the **exact same partition** $\{T_1T_2, \; T_3T_4, \; T_5T_6\}$:

| Selected in ${}^6C_2$ ($R$) | Selected in ${}^4C_2$ ($S$) | Rejected in ${}^4C_2$ ($G$) |
| :--- | :--- | :--- |
| $T_1 T_2$ | $T_3 T_4$ | $T_5 T_6$ |
| $T_1 T_2$ | $T_5 T_6$ | $T_3 T_4$ |
| $T_3 T_4$ | $T_1 T_2$ | $T_5 T_6$ |
| $T_3 T_4$ | $T_5 T_6$ | $T_1 T_2$ |
| $T_5 T_6$ | $T_1 T_2$ | $T_3 T_4$ |
| $T_5 T_6$ | $T_3 T_4$ | $T_1 T_2$ |

Since the 3 equal groups can be arranged in $3! = 6$ ways, we divide by $3!$:

$$
\text{Number of ways for 6 toys} = \frac{6!}{2! \, 2! \, 2! \, 3!}
$$

In general, for $3n$ distinct things divided into 3 equal groups of $n$:

$$
\text{Number of ways (unlabelled groups)} = \frac{(3n)!}{(n!)^3 \, 3!}
$$

If these 3 equal groups are to be distributed among 3 distinct persons (or given 3 distinct names like $R, S, G$), we multiply by $3!$:

$$
\text{Number of ways to distribute} = \frac{(3n)!}{(n!)^3 \, 3!} \times 3! = \frac{(3n)!}{(n!)^3}
$$

**General Rule for Any Number of Equal Groups:**
Whenever $k$ groups have the **exact same size**, divide the multinomial coefficient by $k!$. If the groups are then distributed to $m$ distinct recipients (or named), multiply by $m!$.

### Example 2: Dividing 10 Children into Three or Five Groups

In how many ways can 10 children be divided into:
1. 3 groups having 2, 3, and 5 children?
2. 3 groups having 4, 4, and 2 children?
3. 5 named groups $A, B, C, D, E$ having an equal number of children?

**Idea / Strategy:**
Count how many groups share the same size. Divide by $k!$ for each set of $k$ equal-sized unlabelled groups, and multiply by the factorial of the number of named recipients if the groups are labelled.

**Solution:**

1. All three group sizes $(2, 3, 5)$ are distinct:

$$
\text{Number of ways} = \frac{10!}{2! \, 3! \, 5!}
$$

2. Here two groups have size 4 and one group has size 2. Since 2 groups are of equal size 4, we divide by $2!$:

$$
\text{Number of ways} = \frac{10!}{4! \, 4! \, 2! \, 2!}
$$

3. Dividing 10 children into 5 equal unlabelled groups of 2 each takes $\frac{10!}{(2!)^5 \, 5!}$ ways. Since the 5 groups are **named** $A, B, C, D, E$, we multiply by $5!$:

$$
\text{Number of ways} = \left(\frac{10!}{2! \, 2! \, 2! \, 2! \, 2! \, 5!}\right) \times 5! = \frac{10!}{(2!)^5}
$$

### Example 3: Dividing 30 Jawans Among Three Borders

Find the number of ways in which 30 Jawans can be divided into three groups of 12, 10, and 8 and sent to three different borders. What if the three groups are of equal size (10 each) and sent to three different borders?

**Idea / Strategy:**
First form the groups (dividing by $3!$ only if the 3 groups are equal in size), then distribute the 3 groups to the 3 distinct borders by multiplying by $3!$.

**Solution:**

1. For unequal groups of 12, 10, and 8 sent to 3 different borders:

$$
\text{Total ways} = \frac{30!}{8! \, 10! \, 12!} \times 3!
$$

2. For three equal groups of 10 each sent to 3 different borders:

$$
\text{Total ways} = \left(\frac{30!}{(10!)^3 \, 3!}\right) \times 3! = \frac{30!}{(10!)^3}
$$

### Example 4: Seating 8 Persons in 3 Different Taxis

Find the number of ways in which 8 persons can be seated in three different taxis, each having 3 numbered seats for passengers:
1. If the internal arrangement of persons inside each taxi is immaterial.
2. If the internal arrangement inside each taxi also matters.

**Idea / Strategy:**
Since there are 8 persons and 3 taxis with 3 seats each (9 seats total), the only possible occupancy split across the 3 taxis is $(2, 3, 3)$ one taxi gets 2 passengers and the other two taxis get 3 passengers each. First form the groups of $(2, 3, 3)$ (remembering to divide by $2!$ for the two equal groups of 3), then assign the 3 groups to the 3 different taxis in $3!$ ways. For part (2), also arrange the passengers within the 3 numbered seats of each taxi!

**Solution:**

**1. Internal arrangement is immaterial:**
- Number of ways to divide 8 persons into groups of sizes $2, 3, 3$ is $\frac{8!}{2! \, 3! \, 3!} \times \frac{1}{2!}$.
- Since the 3 taxis are different, assign these 3 groups to the 3 taxis in $3!$ ways:

$$
\text{Number of ways} = \left[\frac{8!}{2! \, 3! \, 3!} \times \frac{1}{2!}\right] \times 3!
$$

**2. Internal arrangement also matters:**
- Each taxi has 3 numbered seats.
- In a taxi with 3 passengers, they can be seated in $3!$ ways.
- In the taxi with 2 passengers and 3 numbered seats, they can be seated in ${}^3P_2 = 3 \times 2 = 3!$ ways.
- Multiplying the result of part (1) by $3! \times 3! \times 3!$:

$$
\text{Number of ways} = \left[\left(\frac{8!}{2! \, 3! \, 3!} \times \frac{1}{2!}\right) \times 3!\right] \times 3! \, 3! \, 3! = \frac{8! \times 3! \times 3!}{2! \, 2!} = 8! \times 9 = 9!
$$

*(Alternative check: We have 9 distinct numbered seats across 3 different taxis and 8 persons to seat. Choose 8 seats out of 9 in ${}^9C_8$ ways and arrange the 8 persons in $8!$ ways: ${}^9C_8 \times 8! = 9 \times 8! = 9!$. Both approaches match!)*

---

## Distributing $m$ Different Toys Among $n$ Children ($n^m$)

So far, we have fixed the group sizes in advance (like $(4, 6)$ or $(2, 3, 3)$). What if we want to distribute $m$ **different** (distinct) objects among $n$ **distinct** recipients (children), where **every child may receive any number of objects** (including zero)?

**Intuition & Derivation:**
Instead of fixing group sizes, look at the problem from the perspective of each toy:
- Toy 1 can be given to any of the $n$ children $\rightarrow$ $n$ choices.
- Toy 2 can be given to any of the $n$ children $\rightarrow$ $n$ choices.
- $\dots$
- Toy $m$ can be given to any of the $n$ children $\rightarrow$ $n$ choices.

Since the choices for all $m$ toys are independent, by the Multiplication Principle:

$$
\text{Total number of ways} = \underbrace{n \times n \times \dots \times n}_{m \text{ times}} = n^m
$$

**Crucial Edge Case Check:** Note that $n^m$ allows a child to receive **0 toys** (some children may get nothing, or one child may get all $m$ toys). If every child must receive at least 1 toy, you cannot use $n^m$ directly you must either list valid size partitions (when $m$ is small) or use the Principle of Inclusion-Exclusion.

### Example 5: Distributing $m$ Different Toys Among $n$ Children

In how many ways can $m$ different toys be distributed among $n$ children if every child may receive any number of toys?

**Idea / Strategy:**
Each of the $m$ distinct toys independently has $n$ possible recipients.

**Solution:**
- Toy 1 has $n$ choices.
- Toy 2 has $n$ choices, and so on up to Toy $m$.

$$
\text{Total number of ways} = n \times n \times \dots \times n \text{ ($m$ times)} = n^m
$$

*(Watch out for the common trap of writing $m^n$: the base is ALWAYS the number of choices per object, which is the number of children $n$, and the exponent is the number of distinct objects $m$.)*

### Example 6: Distributing 5 Different Objects to 3 Students (At Least One Each)

Find the number of ways in which 5 different objects can be given to 3 students such that each student receives at least one object.

**Idea / Strategy:**
Since each student must receive at least 1 object, we cannot use $3^5$ directly. Instead, list all possible partitions of 5 into 3 positive integers, count the groupings for each case, and multiply by $3!$ to distribute to the 3 distinct students.

**Solution:**
The two possible group-size partitions of 5 into 3 non-empty groups are $\{1, 1, 3\}$ and $\{1, 2, 2\}$.

- **Case 1: $\{1, 1, 3\}$** (two groups of equal size 1):

$$
\text{Ways to form groups} = \frac{5!}{(1!)^2 \, 3! \, 2!}
$$

- **Case 2: $\{1, 2, 2\}$** (two groups of equal size 2):

$$
\text{Ways to form groups} = \frac{5!}{1! \, (2!)^2 \, 2!}
$$

Adding both cases and multiplying by $3!$ to distribute the 3 groups among the 3 students:

$$
\text{Total ways} = \left[\frac{5!}{(1!)^2 \, 3! \, 2!} + \frac{5!}{1! \, (2!)^2 \, 2!}\right] \times 3! = (10 + 15) \times 6 = 150
$$

---

## Card Distribution Problems (JEE Classics)

A standard pack of playing cards consists of **52 cards** divided into **4 suits** (Spades, Hearts, Diamonds, Clubs), with **13 cards in each suit** (Ace, 2, 3, $\dots$, 10, Jack, Queen, King). Card problems are JEE favorites because they test whether you remember to divide by $4!$ for equal unlabelled sets and multiply by $4!$ when distributing to 4 distinct players.

![Complete 52-card English pattern playing card deck laid out by suit and rank](assets/playing-cards-deck.webp)
*Figure: A standard 52-card deck arranged in 4 suits of 13 cards each.*

### Example 7: Dividing 52 Cards into 4 Equal Sets vs. Among 4 Players

In how many ways can a pack of 52 cards be divided:
1. Equally into four sets?
2. Equally among four players?

**Idea / Strategy:**
"Four sets" means unlabelled groups (divide by $4!$), whereas "four players" means distinct recipients (multiply the unlabelled-group count by $4!$).

**Solution:**

1. Dividing 52 distinct cards into 4 equal unlabelled sets of 13 cards each:

$$
\text{Number of ways} = \frac{52!}{(13!)^4} \times \frac{1}{4!}
$$

2. Distributing these 4 equal sets among 4 distinct players:

$$
\text{Number of ways} = \left(\frac{52!}{(13!)^4} \times \frac{1}{4!}\right) \times 4! = \frac{52!}{(13!)^4}
$$

### Example 8: 52 Cards Among 4 Players with Exactly One Ace Each

Find the number of ways of dividing 52 cards among 4 players equally such that each gets exactly one Ace.

**Idea / Strategy:**
Separate the 4 Aces from the remaining 48 cards. First divide the 48 non-Ace cards into 4 equal unlabelled groups of 12 cards each. Then attach 1 Ace to each group, and finally distribute the 4 completed hands to the 4 players.

**Solution:**
1. Divide the 48 non-Ace cards into 4 equal groups of 12 cards each:

$$
\text{Ways to group 48 cards} = \frac{48!}{(12!)^4 \, 4!}
$$

2. Distribute the 4 distinct Aces so that each of the 4 groups receives exactly 1 Ace. This can be done in $4!$ ways:

$$
\text{Ways with 1 Ace per group} = \frac{48!}{(12!)^4 \, 4!} \times 4!
$$

3. Distribute these 4 completed groups of 13 cards among the 4 distinct players in $4!$ ways:

$$
\text{Total number of ways} = \frac{48!}{(12!)^4 \, 4!} \times 4! \times 4! = \frac{48!}{(12!)^4} \times 4!
$$

### Example 9: 52 Cards Among 4 Players with $A, J, Q, K$ of the Same Suit

In how many ways can 52 playing cards be distributed equally among 4 players if:
1. There is no condition?
2. Each player gets the Ace, King, Queen, and Jack of the same suit?

**Idea / Strategy:**
For part (2), there are 4 suits, so there are 4 sets of $\{A, K, Q, J\}$ (16 cards total). Removing these leaves $52 - 16 = 36$ cards. Divide the 36 remaining cards into 4 equal groups of 9 cards each, distribute those 4 groups to the 4 players, and independently assign the 4 suit-blocks of $\{A, K, Q, J\}$ to the 4 players.

**Solution:**

1. With no condition (same as Example 7, part 2):

$$
\text{Number of ways} = \frac{52!}{(13!)^4}
$$

2. With each player getting $A, K, Q, J$ of the same suit:
- Remove the 16 cards ($A, K, Q, J$ of the 4 suits), leaving $52 - 16 = 36$ cards.
- Divide the 36 cards into 4 equal groups of 9 cards each, and distribute them among the 4 players:

$$
\text{Ways for 36 cards} = \left\{\frac{36!}{(9!)^4 \, 4!} \times 4!\right\} = \frac{36!}{(9!)^4}
$$

*(Equivalently, using sequential combinations for the 4 players: ${}^{36}C_9 \cdot {}^{27}C_9 \cdot {}^{18}C_9 \cdot {}^9C_9 = \frac{36!}{(9!)^4}$.)*

- Now distribute the 4 suit-blocks of $\{A, K, Q, J\}$ to the 4 players in $4!$ ways:

$$
\text{Total number of ways} = \frac{36!}{(9!)^4} \times 4!
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Divide $(m+n)$ distinct things into 2 unequal groups | $\frac{(m+n)!}{m! \, n!}$ | $m \neq n$, unlabelled groups |
| Divide $2n$ distinct things into 2 equal groups | $\frac{(2n)!}{(n!)^2 \, 2!}$ | Unlabelled groups of size $n$ |
| Divide $(m+n+p)$ distinct things into 3 unequal groups | $\frac{(m+n+p)!}{m! \, n! \, p!}$ | $m, n, p$ all distinct |
| Divide $3n$ distinct things into 3 equal groups | $\frac{(3n)!}{(n!)^3 \, 3!}$ | Unlabelled groups of size $n$ |
| Distribute $k$ equal groups of size $n$ to $k$ persons | $\frac{(kn)!}{(n!)^k \, k!} \times k! = \frac{(kn)!}{(n!)^k}$ | Distinct recipients |
| Distribute $m$ different toys among $n$ children | $n^m$ | Any child may get $0, 1, \dots, m$ toys |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
| :--- | :--- |
| **Forgetting to divide by $k!$ for equal-sized unlabelled groups:** Writing $\frac{10!}{5!5!}$ for 2 equal groups of 5. | Always divide by $k!$ when $k$ unlabelled groups have the same size: $\frac{10!}{5!5!2!}$. |
| **Dividing by $k!$ when groups are already assigned to distinct persons:** Writing $\frac{52!}{(13!)^4 4!}$ for 4 players. | For 4 distinct players, the $4!$ cancels out: $\frac{52!}{(13!)^4 4!} \times 4! = \frac{52!}{(13!)^4}$. |
| **Dividing by $3!$ when only 2 of 3 groups are equal:** Writing $\frac{10!}{4!4!2!3!}$ for sizes $(4, 4, 2)$. | Only 2 groups have equal size (4), so divide by $2!$, not $3!$: $\frac{10!}{4!4!2!2!}$. |
| **Swapping base and exponent in $n^m$:** Writing $m^n$ when distributing $m$ distinct toys to $n$ children. | Each of the $m$ toys has $n$ choices, so the answer is $n^m$ (choices per object raised to number of objects). |

---

## Quick Check (Try It Yourself)

**Question 1:** In how many ways can 12 distinct books be divided equally into 3 unlabelled bundles?

<details>
<summary>Show Answer & Explanation</summary>

Here $3n = 12$, so each bundle has $n = 4$ books. Since the 3 bundles are equal in size and unlabelled, we divide by $3!$:

$$
\text{Number of ways} = \frac{12!}{(4!)^3 \, 3!}
$$

</details>

**Question 2:** In how many ways can 6 distinct prizes be distributed among 4 students if any student can receive any number of prizes (including zero)?

<details>
<summary>Show Answer & Explanation</summary>

Each of the $m = 6$ distinct prizes can be given to any of the $n = 4$ students independently. Thus:

$$
\text{Number of ways} = 4^6 = 4096
$$

</details>

**Question 3:** In how many ways can a pack of 52 cards be divided into 4 sets of 7, 15, 15, and 15 cards (unlabelled sets)?

<details>
<summary>Show Answer & Explanation</summary>

The group sizes are $7, 15, 15, 15$. Three of the four sets have the exact same size (15), so we must divide by $3!$:

$$
\text{Number of ways} = \frac{52!}{7! \, (15!)^3 \, 3!}
$$

</details>

