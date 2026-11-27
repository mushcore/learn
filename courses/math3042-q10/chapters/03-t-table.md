---
title: "The t table: the row is n minus 1, the column is α"
minutes: 10
---
<!-- facts: none; every number is a printed t-table cell, the notes' page 98 and 100 look-ups, or R's qt computed with tq.py -->
Line 3 of the six lines needs one number: the critical value. On paper it comes off one printed page, the Students' t-table.

## What you do with the t table: look up one number

**The t table is a page of critical values someone already worked out. On paper you read one number off it, for line 3; you never calculate it and you never memorize it.** Just like a bus timetable: find your stop's row and your time's column, and the cell is the answer.

| Your question | The answer |
|---|---|
| Do I calculate something? | Two small things before the look-up: α = 1 − level, and df = n − 1. The cell itself comes off the page. |
| Do I memorize it? | No. Learn how to read it. Three cells are worth knowing by sight, in the bottom row: 1.645, 1.96, 2.576. |
| Is it for R? | No. In RStudio, `qt` gives the same number, so R never needs the table. |

```diagram
{"type": "flow", "title": "Line 3 on paper", "nodes": [{"id": "a", "label": "1. Level to α", "sub": "α = 1 − level: the column"}, {"id": "d", "label": "2. n to df", "sub": "df = n − 1: the row"}, {"id": "c", "label": "3. Read the cell", "sub": "the critical value t"}], "edges": [{"from": "a", "to": "d"}, {"from": "d", "to": "c"}], "hi": ["c"], "caption": "Two subtractions, then one look-up. The cell is the purple number in the arm."}
```

The cell is **the purple number**, the critical value. Times **the green arrow**, the guessed width $s/\sqrt{n}$, it gives **the orange arm**, the margin of error E.

## The page: rows are df, columns are the area in two tails

The page has nine columns: 0.5, 0.2, 0.1, 0.05, 0.02, 0.01, 0.0050, 0.0010, 0.0005. The rows are df from 1 to 40, then 45, 50, 60, and so on up to 130, then 200, 300 and inf. Every cell has four decimals.

The little bell at the top of the page has both tails shaded, beyond −t and beyond t. That is what a column heading means.

**Each column heading is α, the area in the two tails together.** For example, column 0.05 puts 0.025 in each tail and 0.95 in the middle.

```diagram
{"type": "curve", "title": "Column 0.05: 0.025 in each tail, 0.95 in the middle", "x": [-4.2, 4.2], "xlabel": "t (df = 7)", "curves": [{"dist": "mix", "parts": [[0.7, 0, 0.9], [0.3, 0, 1.6]]}], "shade": [{"to": -2.3646, "label": "0.025", "tone": "dim"}, {"from": -2.3646, "to": 2.3646, "label": "0.95", "tone": "hl"}, {"from": 2.3646, "label": "0.025", "tone": "dim"}], "ticks": [-2.3646, 0, 2.3646]}
```

## The level picks the column

**The column is α = 1 − level itself.** For example, 95% leaves α = 0.05, so you read column 0.05.

| Confidence level | α = 1 − level | Column |
|---|---|---|
| 80% | 0.20 | 0.2 |
| 90% | 0.10 | 0.1 |
| 95% | 0.05 | 0.05 |
| 98% | 0.02 | 0.02 |
| 99% | 0.01 | 0.01 |

## The sample size picks the row: df = n − 1

**The row is the degrees of freedom, df = n − 1.** Just like a fence of 8 posts having 7 gaps: the count you need is one less than the count you have.

For example, a sample of 8 students reads row 7. A sample of 10 reads row 9.

## Two look-ups from the notes

The notes ask: for which interval is there a 95% chance that t lies in it, with n = 8?

- 95%, the level, so α = 0.05: the column.
- $n = 8$, the sample size, so df = 7: the row.

```diagram
{"type": "grid", "title": "Part of the t table, rows 6 to 10", "nodes": [{"id": "h0", "label": "df", "row": 0, "col": 0}, {"id": "h1", "label": "0.1", "row": 0, "col": 1}, {"id": "h2", "label": "0.05", "row": 0, "col": 2}, {"id": "h3", "label": "0.02", "row": 0, "col": 3}, {"id": "h4", "label": "0.01", "row": 0, "col": 4}, {"id": "r6", "label": "6", "row": 1, "col": 0}, {"id": "r61", "label": "1.9432", "row": 1, "col": 1}, {"id": "r62", "label": "2.4469", "row": 1, "col": 2}, {"id": "r63", "label": "3.1427", "row": 1, "col": 3}, {"id": "r64", "label": "3.7074", "row": 1, "col": 4}, {"id": "r7", "label": "7", "row": 2, "col": 0}, {"id": "r71", "label": "1.8946", "row": 2, "col": 1}, {"id": "r72", "label": "2.3646", "row": 2, "col": 2}, {"id": "r73", "label": "2.9979", "row": 2, "col": 3}, {"id": "r74", "label": "3.4995", "row": 2, "col": 4}, {"id": "r8", "label": "8", "row": 3, "col": 0}, {"id": "r81", "label": "1.8595", "row": 3, "col": 1}, {"id": "r82", "label": "2.3060", "row": 3, "col": 2}, {"id": "r83", "label": "2.8965", "row": 3, "col": 3}, {"id": "r84", "label": "3.3554", "row": 3, "col": 4}, {"id": "r9", "label": "9", "row": 4, "col": 0}, {"id": "r91", "label": "1.8331", "row": 4, "col": 1}, {"id": "r92", "label": "2.2622", "row": 4, "col": 2}, {"id": "r93", "label": "2.8214", "row": 4, "col": 3}, {"id": "r94", "label": "3.2498", "row": 4, "col": 4}, {"id": "r10", "label": "10", "row": 5, "col": 0}, {"id": "r101", "label": "1.8125", "row": 5, "col": 1}, {"id": "r102", "label": "2.2281", "row": 5, "col": 2}, {"id": "r103", "label": "2.7638", "row": 5, "col": 3}, {"id": "r104", "label": "3.1693", "row": 5, "col": 4}], "hi": ["r7", "h2", "r72"], "caption": "Row 7, column 0.05: 2.3646. Row 9, column 0.05 is the phone example's 2.2622."}
```

df = n − 1 = 7, column 0.05 → **2.3646**. The notes conclude: *Therefore t is between −2.3646 and +2.3646 with 95% probability.*

The second look-up: the critical t value for 90% confidence with samples of n = 50.

- 90%, the level, so α = 0.1: the column.
- $n = 50$, so df = 49. The table has no row 49.

The notes write "df = 49 (50)" and read the closest printed row: df = 49, read row 50, column 0.1 → **1.6759**. R's exact value is 1.676551.

## The whole table, live

Set a level and an n. Watch which column and which row light up, and how the cell compares with R's exact value.

```widget
t-table-lookup
{ "level": 0.95, "n": 8, "mode": "level", "presets": true, "title": "95% and n = 8: row 7, column 0.05, cell 2.3646" }
```

## A df that is not printed: use the closest row

**When df is not printed, read the closest printed row.** For example, df = 74 reads row 70: 1.9944. R's exact value is 1.9925, and the two give almost the same arm.

When df sits exactly halfway, such as 55, take the smaller row, 50: a slightly bigger cell, a longer and safer arm.

## Down a column the numbers shrink toward z

Read column 0.05 from the top:

| df | 1 | 2 | 4 | 9 | 29 | 100 | inf |
|---|---|---|---|---|---|---|---|
| column 0.05 | 12.706 | 4.3027 | 2.7765 | 2.2622 | 2.0452 | 1.9840 | 1.9600 |

More data means a better guess of the width, so the price of guessing falls. [Why t and not z](#/math3042-q10/why-t) shows that picture.

**The bottom row, inf, is z.** Its cells are 1.6449, 1.9600 and 2.5758 for 90%, 95% and 99%: the familiar 1.645, 1.96 and 2.576. You read it when the question gives the population standard deviation σ instead of the sample standard deviation s. [z or t?](#/math3042-q10/z-or-t) tells the two apart.

## The subscript says one tail, the column says two

The notes define the critical value with one tail: $t_{\alpha/2}$ is the value such that $P(T > t_{\alpha/2}) = \alpha/2$. For 95%, that is 0.025 to the right of $t_{0.025}$.

**$t_{\alpha/2}$ (one tail holds α/2) and column α (two tails hold α) are the same cell.** For example, $t_{0.025}$ with df = 7 is column 0.05, row 7: 2.3646.

:::warn Do not halve α again to pick the column
The table has already split α between the tails. Halving 0.05 to 0.025 finds no such column, and grabbing 0.02 instead gives 2.9979 at df = 7: the 98% arm, about 27% too long.
:::

## The same number in R

The notes give R's line as `qt(1-alpha/2, df = n-1)`. `qt` wants the area to the left of the cut, and left of the right cut is the middle plus one tail: 1 − α/2.

```r
qt(1 - 0.05/2, df = 8 - 1)
qt(1 - 0.1/2, df = 50 - 1)
```

:::info R syntax
| Code | What it does |
|---|---|
| `qt(1 - 0.05/2, df = 8 - 1)` | Slots `qt(p, df)`: p = 0.975, the area to the left of the cut; `df =` names the degrees of freedom, here 7. |
| `0.05/2` | `/` divides: α = 0.05 split between two tails. `1 -` takes it from the whole area. |
| `df = 8 - 1` | A named argument: `=` gives the slot `df` the value n − 1, worked out by `-`. |
| `qt(1 - 0.1/2, df = 50 - 1)` | The same call for 90% and n = 50: p = 0.95, df = 49. |
| `qt(1-alpha/2, df = n-1)` | The notes' general form, with α stored under the name `alpha` and the sample size under `n`. |

**Left to right**

- `qt(1 - 0.05/2, df = 8 - 1)`: "The t value with a given area to its left (`qt`), where that area is 1 minus (`1 -`) 0.05 split in two (`0.05/2`), with degrees of freedom (`df =`) 8 minus 1 (`8 - 1`)."
- `qt(1 - 0.1/2, df = 50 - 1)`: "The same, with 0.1 split in two (`0.1/2`) and degrees of freedom (`df =`) 50 minus 1 (`50 - 1`)."
- `qt(1-alpha/2, df = n-1)`: "The same, with whatever is stored in `alpha` split in two (`alpha/2`) and degrees of freedom (`df =`) one less than `n` (`n-1`)."

**Right to left**, the order R runs it

- `qt(1 - 0.05/2, df = 8 - 1)`: "Halve 0.05 (`/2`), take it from 1 to get 0.975 (`1 -`), work out 8 minus 1 for the degrees of freedom (`df = 8 - 1`), then find the t with 0.975 to its left (`qt`)."
- `qt(1 - 0.1/2, df = 50 - 1)`: "Halve 0.1, take it from 1 to get 0.95, work out 50 minus 1, then find the t with 0.95 to its left (`qt`)."
- `qt(1-alpha/2, df = n-1)`: "Read `alpha`, halve it, take it from 1, work out `n` minus 1, then find the t with that area to its left (`qt`)."
:::

R prints 2.364624 and 1.676551 (computed): the table's 2.3646, and the exact value the closest row 1.6759 stands in for. The long version is [The same interval by formula](#/math3042-q10/r-ci-by-formula).

## Seven look-ups: three printed rows, two missing rows, one backwards, one bottom row

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $E = t_{\alpha/2} \cdot s/\sqrt{n}$: σ unknown, X normal or n > 30, df = n − 1

**Not on the sheet, so know it:**

- $\alpha = 1 - \text{confidence level}$, and the column is α itself: the area in two tails.
- The row is df = n − 1; when it is not printed, read the closest printed row.
- The bottom row, inf, is z.
:::

```quiz
[
  {"q": "Find the critical value $t_{\\alpha/2}$ for a 95% confidence interval from a sample of $n = 15$. (4 decimals, as the table prints it)", "type": "numeric", "answer": 2.1448, "tolerance": 0.0006, "explain": "$1 - \\alpha = 0.95$, so the column is $\\alpha = 0.05$. df = 15 − 1 = 14, column 0.05 → $\\mathbf{2.1448}$. R's `qt(0.975, df = 14)` gives 2.144787."},
  {"q": "Find the critical value $t_{\\alpha/2}$ for a 99% confidence interval from a sample of $n = 25$. (4 decimals)", "type": "numeric", "answer": 2.7970, "tolerance": 0.0006, "explain": "$1 - \\alpha = 0.99$, so the column is $\\alpha = 0.01$. df = 25 − 1 = 24, column 0.01 → $\\mathbf{2.7970}$. R's `qt(0.995, df = 24)` gives 2.796940."},
  {"q": "Find the critical value $t_{\\alpha/2}$ for a 90% confidence interval from a sample of $n = 21$. (4 decimals)", "type": "numeric", "answer": 1.7247, "tolerance": 0.0006, "explain": "$1 - \\alpha = 0.90$, so the column is $\\alpha = 0.1$. df = 21 − 1 = 20, column 0.1 → $\\mathbf{1.7247}$. Not column 0.05: the table has already split α between the two tails."},
  {"q": "Find the critical value $t_{\\alpha/2}$ for a 95% confidence interval from a sample of $n = 62$. (4 decimals)", "type": "numeric", "answer": 2.0003, "tolerance": 0.0009, "explain": "$\\alpha = 0.05$ and df = 62 − 1 = 61. Row 61 is not printed; the closest printed row is 60. df = 61, read row 60, column 0.05 → $\\mathbf{2.0003}$. R's exact `qt(0.975, df = 61)` is 1.999624. Both are accepted."},
  {"q": "Find the critical value $t_{\\alpha/2}$ for a 99% confidence interval from a sample of $n = 59$. (4 decimals)", "type": "numeric", "answer": 2.669, "tolerance": 0.0095, "explain": "$\\alpha = 0.01$ and df = 59 − 1 = 58. Row 58 is not printed; the closest printed row is 60. df = 58, read row 60, column 0.01 → $\\mathbf{2.6603}$. The next row down, 50, gives 2.6778, the cautious reading; R's exact `qt(0.995, df = 58)` is 2.663287. All three are accepted."},
  {"q": "At df = 17 a critical value of 2.8982 is read from the table. What confidence level was asked for?", "options": ["95%", "98%", "99%", "90%"], "answer": 2, "explain": "Row 17 reads 1.7396 (column 0.1), 2.1098 (0.05), 2.5669 (0.02), 2.8982 (0.01). So 2.8982 sits in column $\\alpha = 0.01$, and the level is $1 - 0.01 = 0.99$: **99%**. A sample of 18 gives df = 17."},
  {"q": "A question gives the population standard deviation σ, so the bottom row of the t table is used. Find the critical value for 90% confidence. (3 decimals)", "type": "numeric", "answer": 1.645, "tolerance": 0.0006, "explain": "The bottom row, inf, is z. Column $\\alpha = 0.1$ in row inf → 1.6449, which is $\\mathbf{1.645}$ to three decimals. Both are accepted."}
]
```

## Remember

- **The column is α = 1 − level, the area in two tails. Do not halve it again.**
- **The row is df = n − 1.** Not printed? Read the closest printed row.
- Down a column the cells shrink toward the bottom row, inf, which is z: 1.645, 1.96, 2.576.
- $t_{\alpha/2}$ (one tail) and column α (two tails) are the same cell.
- In R, `qt` gives the same cell, with the area to the left: 1 − α/2.
