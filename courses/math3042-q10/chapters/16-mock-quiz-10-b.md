---
title: "Mock Quiz 10 B: new contexts, the same shapes"
minutes: 50
---
<!-- facts: none; a second timed mock: an interval from a raw list of seven downloads, a sigma-known bottle line at 99%, the level and n dials, then the wait.csv practice file in RStudio with two queues and an overlap verdict; every key recomputed in w6/check.py with tq.py (table cells, exact qt, exact t.test limits for each whole group) -->
A second full Quiz 10: three paper questions that start from a raw list, a known σ and the two dials, then six RStudio slots on a file of support-desk waits with two groups to compare.

:::quiz Timing
25 minutes for Part 1 on paper with a calculator and the t table, 25 for Part 2 in RStudio or on paper. An interval gets all six lines. x̄ to 2 decimals and s to 3 in the middle; critical values to 4 decimals as the table prints them; E and the limits to 2 decimals.
:::

## Part 1 on paper: three questions, 10 marks

> **Q1 [6 marks].** A student times how long a 500 MB course video takes to download over campus Wi-Fi, on 7 randomly chosen tries. The times, in seconds:
>
> | 41 | 38 | 45 | 36 | 43 | 40 | 37 |
> |---|---|---|---|---|---|---|
>
> Download times like these are normally distributed. Find the sample mean and the sample standard deviation, then construct a 90% confidence interval for μ, the mean download time. Include the six lines: condition, confidence level, critical value, margin of error, limits, and a one-sentence conclusion.
>
> **Q2 [2 marks].** A factory line in Delta fills bottles of juice. From long experience, the fill volume has a population standard deviation of 4 mL. A random sample of 36 bottles has a mean fill of 501.3 mL. Construct a 99% confidence interval for the mean fill of all bottles.
>
> a. [1] Is the critical value a z or a t? Give the reason and the value.
>
> b. [1] Find the margin of error and the limits.
>
> **Q3 [2 marks].** Back to the downloads in Q1.
>
> a. [1] From the same seven times, would a 99% confidence interval be wider or narrower than the 90% one? Say why.
>
> b. [1] Another student times 28 downloads instead of 7 and, by chance, gets the same mean and the same standard deviation. Find her margin of error at 90%, and say what happened to it.

### The rows of the t table these questions need

The handout is expected to be the whole Students' t-table. These are the rows around the ones Part 1 needs. The column heading is the area α in two tails. The full table, with a look-up tool, is in [the t table lesson](#/math3042-q10/t-table).

| df | 0.2 | 0.1 | 0.05 | 0.02 | 0.01 |
|---|---|---|---|---|---|
| 5 | 1.4759 | 2.0150 | 2.5706 | 3.3649 | 4.0321 |
| 6 | 1.4398 | 1.9432 | 2.4469 | 3.1427 | 3.7074 |
| 7 | 1.4149 | 1.8946 | 2.3646 | 2.9979 | 3.4995 |
| 26 | 1.3150 | 1.7056 | 2.0555 | 2.4786 | 2.7787 |
| 27 | 1.3137 | 1.7033 | 2.0518 | 2.4727 | 2.7707 |
| 28 | 1.3125 | 1.7011 | 2.0484 | 2.4671 | 2.7633 |
| inf | 1.2816 | 1.6449 | 1.9600 | 2.3264 | 2.5758 |

### How Q1's six marks are shared

A raw list adds one step before the six lines: two numbers from the calculator. Each step earns its own part of the mark.

```diagram
{ "type": "grid", "title": "Q1's six marks, step by step", "nodes": [
  { "id": "h0", "label": "Step", "row": 0, "col": 0 }, { "id": "h1", "label": "What earns it", "row": 0, "col": 1 }, { "id": "h2", "label": "Marks", "row": 0, "col": 2 },
  { "id": "s0", "label": "0. Statistics", "row": 1, "col": 0 }, { "id": "s1", "label": "n, x̄ and s", "sub": "s divides by n − 1", "row": 1, "col": 1 }, { "id": "s2", "label": "1", "row": 1, "col": 2 },
  { "id": "a0", "label": "1. Condition", "row": 2, "col": 0 }, { "id": "a1", "label": "X normal, or n ≥ 30", "sub": "say which, from the story", "row": 2, "col": 1 }, { "id": "a2", "label": "1", "row": 2, "col": 2 },
  { "id": "b0", "label": "2. Level", "row": 3, "col": 0 }, { "id": "b1", "label": "1 − α, so α", "row": 3, "col": 1 }, { "id": "b2", "label": "½", "row": 3, "col": 2 },
  { "id": "c0", "label": "3. Critical value", "row": 4, "col": 0 }, { "id": "c1", "label": "row df = n − 1", "sub": "column α", "row": 4, "col": 1 }, { "id": "c2", "label": "1", "row": 4, "col": 2 },
  { "id": "d0", "label": "4. Margin of error", "row": 5, "col": 0 }, { "id": "d1", "label": "E = t × s/√n", "sub": "substituted, then the value", "row": 5, "col": 1 }, { "id": "d2", "label": "1", "row": 5, "col": 2 },
  { "id": "e0", "label": "5. Limits", "row": 6, "col": 0 }, { "id": "e1", "label": "x̄ − E and x̄ + E", "row": 6, "col": 1 }, { "id": "e2", "label": "1", "row": 6, "col": 2 },
  { "id": "f0", "label": "6. Sentence", "row": 7, "col": 0 }, { "id": "f1", "label": "level, μ in words", "sub": "both limits, units", "row": 7, "col": 1 }, { "id": "f2", "label": "½", "row": 7, "col": 2 }
], "hi": ["s1"], "caption": "The statistics step comes first. A wrong s carries into every line after it, so it is worth checking twice." }
```

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- Confidence Intervals: $\bar{X} - E < \mu < \bar{X} + E$, with $E = z_{\alpha/2} \cdot \dfrac{\sigma}{\sqrt{n}}$ when σ is known, X normal or $n > 30$; and $E = t_{\alpha/2} \cdot \dfrac{s}{\sqrt{n}}$ when σ is unknown, X normal or $n > 30$, $\text{df} = n - 1$.
- Sample statistics (page 1): $\bar{x} = \dfrac{\sum x}{n}$ and $s = \sqrt{\dfrac{\sum (x - \bar{x})^2}{n - 1}}$.

**Not on the sheet, so know it:**

- $\alpha = 1 -$ the confidence level, and $\text{df} = n - 1$.
- The t table's columns are the area in TWO tails, so the column is α itself, never α/2.
- The bottom row (inf) is z, for a known σ.
- On a calculator's statistics mode, s is the key that divides by n − 1 (`sx` or `s`), not σx.
- The six lines, and the sentence: "We are 90% confident that the mean … is between … and …", with units.
:::

```quiz
[
  {
    "q": "**Q1 statistics (½ mark).** The seven download times. $\\bar{X}$ = ? (in seconds)",
    "type": "numeric",
    "answer": 40,
    "tolerance": 0.01,
    "explain": "Add the seven times, then divide by how many there are: $$\\bar{X} = \\dfrac{\\sum x}{n} = \\dfrac{\\underbrace{41 + 38 + 45 + 36 + 43 + 40 + 37}_{\\text{sum of the 7 times, 280}}}{\\underbrace{7}_{\\text{tries}}} = \\mathbf{40 \\text{ s}}$$"
  },
  {
    "q": "**Q1 statistics (½ mark).** The sample standard deviation $s$ = ? (3 decimals, in seconds)",
    "type": "numeric",
    "answer": 3.266,
    "tolerance": 0.0006,
    "explain": "Each time minus the mean 40 gives the deviations 1, −2, 5, −4, 3, 0, −3. Their squares are 1, 4, 25, 16, 9, 0, 9, which add to 64. Divide by $n - 1 = 6$, not by 7: $$s^2 = \\dfrac{\\underbrace{64}_{\\text{sum of squared deviations}}}{\\underbrace{6}_{n - 1}} = 10.667$$ $$s = \\underbrace{\\sqrt{10.667}}_{\\text{root of the variance}} = \\mathbf{3.266 \\text{ s}}$$ On a calculator this is the `sx` key. Its σx key divides by 7 and gives 3.024, the slip this item catches."
  },
  {
    "q": "**Q1 condition (1 mark).** n = 7. Which condition line earns the mark?",
    "options": [
      "Download times are normally distributed (given), so the t interval is valid even though n = 7 is less than 30.",
      "n = 7 < 30, so the interval cannot be built.",
      "n = 7 ≥ 5, so the interval is valid.",
      "The seven times are close to their mean, so they are normal."
    ],
    "answer": 0,
    "explain": "**X normal, or n ≥ 30.** Seven tries is far below 30, so the size door is shut. The story opens the other door: download times like these are normally distributed. Say it is given. Without that sentence, or a straight QQ plot, the interval would not be justified, and the right answer would say so."
  },
  {
    "q": "**Q1 confidence level (½ mark).** 90% confidence. $\\alpha$ = ?",
    "type": "numeric",
    "answer": 0.1,
    "tolerance": 0.0001,
    "explain": "The confidence level is $1 - \\alpha = 0.90$, so $$\\alpha = 1 - \\underbrace{0.90}_{\\text{confidence level}} = \\mathbf{0.1}$$ That is the column of the t table: its headings are the area in two tails."
  },
  {
    "q": "**Q1 critical value (1 mark).** $n = 7$, 90%. $t_{\\alpha/2}$ = ? (4 decimals, as the table prints it)",
    "type": "numeric",
    "answer": 1.9432,
    "tolerance": 0.0005,
    "explain": "The row: $\\text{df} = n - 1 = 7 - 1 = 6$. The column: α = 0.1. So: df = n − 1 = 6, column 0.1 → **1.9432**. In R, `qt(1 - 0.1/2, df = 6)` gives 1.943180, also accepted. Row 7 (1.8946) is the df = n slip; column 0.05 (2.4469) is the halved-α slip, which gives a 95% interval instead."
  },
  {
    "q": "**Q1 margin of error (1 mark).** E = ? (2 decimals, in seconds)",
    "type": "numeric",
    "answer": 2.4,
    "tolerance": 0.006,
    "explain": "With $t_{0.05} = 1.9432$ from the table, $s = 3.266$ s from the list and $n = 7$ tries. The guessed width of the pile first: $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{3.266}_{s\\text{, seconds}}}{\\underbrace{\\sqrt{7}}_{\\text{root of 7 tries}}} = \\dfrac{3.266}{2.6458} = 1.2344$$ Then the arm: $$E = \\underbrace{1.9432}_{t_{0.05}\\text{, df 6}} \\times \\underbrace{1.2344}_{s/\\sqrt{n}} = \\mathbf{2.40 \\text{ s}}$$ The unrounded value is 2.3987."
  },
  {
    "q": "**Q1 limits (½ mark), the lower limit.** $\\bar{X} - E$ = ? (2 decimals, in seconds)",
    "type": "numeric",
    "answer": 37.6,
    "tolerance": 0.006,
    "explain": "$$\\bar{X} - E = \\underbrace{40}_{\\bar{X}} - \\underbrace{2.3987}_{E} = \\mathbf{37.60 \\text{ s}}$$"
  },
  {
    "q": "**Q1 limits (½ mark), the upper limit.** $\\bar{X} + E$ = ? (2 decimals, in seconds)",
    "type": "numeric",
    "answer": 42.4,
    "tolerance": 0.006,
    "explain": "$$\\bar{X} + E = \\underbrace{40}_{\\bar{X}} + \\underbrace{2.3987}_{E} = \\mathbf{42.40 \\text{ s}}$$ So $37.60 < \\mu < 42.40$: an arm of 2.40 s each side of the sample's 40 s."
  },
  {
    "q": "**Q1 conclusion (½ mark).** Which sentence is the conclusion line?",
    "options": [
      "We are 90% confident that the mean time to download the video over campus Wi-Fi is between 37.60 seconds and 42.40 seconds.",
      "90% of downloads of the video take between 37.60 seconds and 42.40 seconds.",
      "There is a 90% probability that the mean of the 7 tries is between 37.60 and 42.40 seconds.",
      "We are 90% confident that the mean download time is 40 seconds."
    ],
    "answer": 0,
    "explain": "The level, the population mean μ in the story's words, both limits, the unit. Single downloads spread wider than the interval: the list alone runs from 36 to 45. The mean of the 7 tries is exactly 40, so no probability is attached to it. A single number is not an interval."
  },
  {
    "type": "free",
    "q": "**Q1 on paper (6 marks).** Write your full answer to Q1, statistics first, then the six lines. Reveal the model and tick each step yours has.",
    "model": "Statistics: n = 7, $\\bar{x} = 280/7 = 40$ s, $s = \\sqrt{64/6} = 3.266$ s. Condition: download times are normally distributed (given). Conf level: $1 - \\alpha = 0.90$, $\\alpha = 0.1$. Critical t: df = 7 − 1 = 6, column 0.1 → $t_{0.05} = 1.9432$. Margin of error: $E = 1.9432 \\times \\dfrac{3.266}{\\sqrt{7}} = 2.40$ s. Interval: $(40 - 2.40,\\ 40 + 2.40) = (37.60, 42.40)$ s. Sentence: We are 90% confident that the mean download time of the video over campus Wi-Fi is between 37.60 seconds and 42.40 seconds.",
    "points": [
      "x-bar = 40 s and s = 3.266 s, with s dividing by n − 1 = 6",
      "Condition: population normal (given), since n = 7 is under 30",
      "Confidence level 0.90, so alpha = 0.1, and critical value 1.9432 from row df = 6, column 0.1",
      "Margin of error 2.40 s, with the substituted line shown",
      "Limits 37.60 s and 42.40 s",
      "Sentence with 90%, the mean download time, both limits and seconds"
    ],
    "rows": 8,
    "explain": "Each tick is one step of the mark scheme. The statistics step counts once, but a wrong s spoils E and both limits, so check it by recomputing one squared deviation."
  },
  {
    "q": "**Q2a (½ mark).** Bottle fills: σ = 4 mL from long experience, n = 36, mean 501.3 mL, 99%. z or t?",
    "options": [
      "z, because σ = 4 mL is the population standard deviation, known from long experience: the width of the pile is known, not guessed.",
      "t, because every confidence interval for a mean uses t.",
      "t, because n = 36 is a sample.",
      "z, because 501.3 mL is close to 500 mL."
    ],
    "answer": 0,
    "explain": "**The words decide.** \"From long experience, the population standard deviation is 4 mL\" gives σ, the true width. With the width known there is no guessing, so there is no price to pay: the sheet's z line, $E = z_{\\alpha/2} \\cdot \\sigma/\\sqrt{n}$. The condition still has to hold: $n = 36 \\ge 30$."
  },
  {
    "q": "**Q2a (½ mark).** The critical value $z_{\\alpha/2}$ for 99% = ?",
    "type": "numeric",
    "answer": 2.576,
    "tolerance": 0.0051,
    "explain": "$1 - \\alpha = 0.99$, so $\\alpha = 0.01$, and z is the bottom row (inf) of the t table, column 0.01: **2.5758**. The Z table gives 2.575 or 2.58 (0.9950 sits between two entries), and R's `qnorm(0.995)` gives 2.575829. All are accepted. 2.326 is the 98% value, the halved-α slip."
  },
  {
    "q": "**Q2b (½ mark).** The margin of error E = ? (2 decimals, in mL)",
    "type": "numeric",
    "answer": 1.72,
    "tolerance": 0.006,
    "explain": "With $z_{0.005} = 2.576$, $\\sigma = 4$ mL the known population standard deviation and $n = 36$ bottles. The true width of the pile first: $$\\dfrac{\\sigma}{\\sqrt{n}} = \\dfrac{\\underbrace{4}_{\\sigma\\text{, mL}}}{\\underbrace{\\sqrt{36}}_{\\text{root of 36 bottles}}} = \\dfrac{4}{6} = 0.6667$$ Then the arm: $$E = \\underbrace{2.576}_{z_{0.005}} \\times \\underbrace{0.6667}_{\\sigma/\\sqrt{n}} = \\mathbf{1.72 \\text{ mL}}$$ The unrounded value is 1.7173; with 2.58 it is 1.72 as well."
  },
  {
    "q": "**Q2b (¼ mark), the lower limit.** = ? (2 decimals, in mL)",
    "type": "numeric",
    "answer": 499.58,
    "tolerance": 0.006,
    "explain": "$$\\bar{X} - E = \\underbrace{501.3}_{\\bar{X}} - \\underbrace{1.7173}_{E} = \\mathbf{499.58 \\text{ mL}}$$"
  },
  {
    "q": "**Q2b (¼ mark), the upper limit.** = ? (2 decimals, in mL)",
    "type": "numeric",
    "answer": 503.02,
    "tolerance": 0.006,
    "explain": "$$\\bar{X} + E = \\underbrace{501.3}_{\\bar{X}} + \\underbrace{1.7173}_{E} = \\mathbf{503.02 \\text{ mL}}$$ So we are 99% confident that the mean fill of all bottles is between 499.58 mL and 503.02 mL."
  },
  {
    "q": "**Q3a (1 mark).** The same seven downloads at 99% instead of 90%. Wider or narrower, and why?",
    "options": [
      "Wider: to catch the truth 99% of the time the arm must reach further, so the critical value grows from 1.9432 to 3.7074 (row 6, column 0.01) and E grows from 2.40 to about 4.58 s.",
      "Narrower: 99% is more precise than 90%.",
      "The same: the data have not changed.",
      "Wider, because 99% intervals use z instead of t."
    ],
    "answer": 0,
    "explain": "Same x̄, same s, same n: only the critical value moves. **A higher confidence level, a longer arm.** At 99%: $E = 3.7074 \\times 1.2344 = 4.58$ s, the interval (35.42, 44.58) s, against (37.60, 42.40) at 90%. Being surer costs width. The table stays t: s still comes from the sample."
  },
  {
    "q": "**Q3b (1 mark).** 28 downloads, the same $\\bar{X} = 40$ s and $s = 3.266$ s, 90%. Her E = ? (2 decimals, in seconds)",
    "type": "numeric",
    "answer": 1.05,
    "tolerance": 0.006,
    "explain": "Now $\\text{df} = 28 - 1 = 27$, column 0.1 → 1.7033. The guessed width first: $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{3.266}_{s\\text{, seconds}}}{\\underbrace{\\sqrt{28}}_{\\text{root of 28 tries}}} = \\dfrac{3.266}{5.2915} = 0.6172$$ $$E = \\underbrace{1.7033}_{t_{0.05}\\text{, df 27}} \\times \\underbrace{0.6172}_{s/\\sqrt{n}} = \\mathbf{1.05 \\text{ s}}$$ **E fell to less than half**, from 2.40 to 1.05. Four times the data halves the guessed width, because $\\sqrt{4} = 2$. The critical value also shrinks, from 1.9432 to 1.7033, because the guess of the width now rests on more data."
  }
]
```

## Part 2 in RStudio: support-desk waits, 10 marks

> **Premise.** A software company's support desk logs 2000 customer waits. The file [wait.csv](courses/math3042-q10/practice/wait.csv) has one row per wait and three columns: `seconds` (the wait before an agent answers, a number), `queue` ("Chat" or "Phone") and `tier` ("Free" or "Paid"). Let X = the wait of one customer, in seconds. The desk wants a 95% confidence interval for the mean wait in each queue, and to know whether the two queues differ.

The notebook's code chunk is below. Every `Something` is yours to write; each slot's marks sit in its comment. This is a practice file, so its numbers are this file's numbers, never the quiz's.

```r
library(mosaic)
# a. Load the file. How many waits are in each queue?                     [1 mark]
wait <- Something
Something
# b. Histogram of seconds. Is X normal? Is the t interval valid for each queue?   [2 marks]
Something
# c. 95% interval for the mean wait in the Chat queue with t.test, and the sentence   [2 marks]
chat <- filter(wait, queue=="Chat")
Something
# d. 95% interval for the mean wait in the Phone queue by formula, without t.test   [2 marks]
phone <- filter(wait, queue=="Phone")$seconds
n <- length(phone)
t.crit <- Something
lim.low <- round(mean(phone) - t.crit*sd(phone)/sqrt(n), 2)
lim.high <- round(mean(phone) + t.crit*sd(phone)/sqrt(n), 2)
# e. Do the two intervals overlap? What does that say?   Answer:          [2 marks]
# f. One random sample of 12 waits. Is a t interval justified for it?   Answer:   [1 mark]
x12 <- sample(wait$seconds, 12)
```

:::info R syntax
| Code | What it does |
|---|---|
| `library(mosaic)` | `library()` loads a package; `mosaic` brings `filter()` and `histogram()`. |
| `#` | Starts a comment: R ignores the rest of the line, including the marks in brackets. |
| `Something` | A placeholder for code you write; R would stop with an error if it ran as is. |
| `wait <- Something` | `<-` stores a value under a name: your data frame, stored as `wait`. |
| `filter(wait, queue=="Chat")` | Keeps only the rows whose `queue` is "Chat". `==` tests equality; one `=` would not. The quotes make "Chat" a string. |
| `chat <- …` | Stores those Chat rows, a smaller data frame, as `chat`. |
| `filter(wait, queue=="Phone")$seconds` | The Phone rows, then `$` picks their `seconds` column: a plain vector of numbers. |
| `n <- length(phone)` | `length()` counts the values in a vector: the number of Phone waits. |
| `t.crit <- Something` | Your critical value, stored as `t.crit`. The dot is part of the name. |
| `mean(phone)`, `sd(phone)` | The sample mean x-bar and the sample standard deviation s of the Phone waits. |
| `mean(phone) - t.crit*sd(phone)/sqrt(n)` | `sqrt()` is the square root; `*` and `/` run before `-`: x-bar minus t times s over root n. |
| `round(…, 2)` | `round(x, digits)` keeps 2 decimals. |
| `mean(phone) + t.crit*sd(phone)/sqrt(n)` | The same arm added: the upper limit. |
| `sample(wait$seconds, 12)` | `sample(x, size)` draws 12 values from the `seconds` column at random, without replacement. |

**Left to right**

- `library(mosaic)`: "Load the package (`library`) mosaic (`mosaic`)."
- `wait <- Something`: "Store under the name wait (`wait <-`) your expression (`Something`)."
- `Something` in a, b, c: "Your line (`Something`)."
- `chat <- filter(wait, queue=="Chat")`: "Store under the name chat (`chat <-`) the rows kept (`filter`) from wait (`wait`) whose queue (`queue`) equals (`==`) Chat (`\"Chat\"`)."
- `phone <- filter(wait, queue=="Phone")$seconds`: "Store under the name phone (`phone <-`) the seconds column (`$seconds`) of the rows kept (`filter`) from wait (`wait`) whose queue (`queue`) equals (`==`) Phone (`\"Phone\"`)."
- `n <- length(phone)`: "Store under the name n (`n <-`) the count (`length`) of phone (`phone`)."
- `t.crit <- Something`: "Store under the name t.crit (`t.crit <-`) your expression (`Something`)."
- `lim.low <- round(mean(phone) - t.crit*sd(phone)/sqrt(n), 2)`: "Store under the name lim.low (`lim.low <-`) the rounded (`round`) value of the mean (`mean`) of phone minus (`-`) t.crit (`t.crit`) times (`*`) the standard deviation (`sd`) of phone over (`/`) the root (`sqrt`) of n (`n`), to 2 decimals (`2`)."
- `lim.high <- round(mean(phone) + t.crit*sd(phone)/sqrt(n), 2)`: "Store under the name lim.high (`lim.high <-`) the same with plus (`+`) in place of minus."
- `x12 <- sample(wait$seconds, 12)`: "Store under the name x12 (`x12 <-`) a random sample (`sample`) from the seconds column (`$seconds`) of wait (`wait`) of size 12 (`12`)."

**Right to left**, the order R runs it

- `library(mosaic)`: "Load mosaic (`library`)."
- `wait <- Something`: "Evaluate your expression (`Something`) and store it as wait (`wait <-`)."
- `Something` in a, b, c: "Run your line (`Something`)."
- `chat <- filter(wait, queue=="Chat")`: "Take wait (`wait`), test each row's queue against Chat (`queue==\"Chat\"`), keep the TRUE rows (`filter`) and store them as chat (`chat <-`)."
- `phone <- filter(wait, queue=="Phone")$seconds`: "Take wait (`wait`), keep the Phone rows (`filter`, `queue==\"Phone\"`), pull out their seconds column (`$seconds`) and store it as phone (`phone <-`)."
- `n <- length(phone)`: "Take phone (`phone`), count its values (`length`) and store the count as n (`n <-`)."
- `t.crit <- Something`: "Evaluate your expression (`Something`) and store it as t.crit (`t.crit <-`)."
- `lim.low <- round(mean(phone) - t.crit*sd(phone)/sqrt(n), 2)`: "Take the root of n (`sqrt(n)`), divide the standard deviation of phone by it (`sd(phone)/`), multiply by t.crit (`t.crit*`), subtract that from the mean of phone (`mean(phone) -`), round to 2 decimals (`round`, `2`) and store it as lim.low (`lim.low <-`)."
- `lim.high <- round(mean(phone) + t.crit*sd(phone)/sqrt(n), 2)`: "The same arm, added to the mean (`mean(phone) +`), rounded and stored as lim.high (`lim.high <-`)."
- `x12 <- sample(wait$seconds, 12)`: "Take wait (`wait`), pull out its seconds column (`$seconds`), draw 12 values at random (`sample`, `12`) and store them as x12 (`x12 <-`)."
:::

Check the template one slot at a time. Each explain gives the full line and what R prints for this file; the intervals are computed from every row of each queue, so they are the same on every run.

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- Confidence Intervals: $\bar{X} - E < \mu < \bar{X} + E$, with $E = t_{\alpha/2} \cdot \dfrac{s}{\sqrt{n}}$ when σ is unknown, X normal or $n > 30$, $\text{df} = n - 1$.

**Not on the sheet, so know it:**

- The condition is per interval: each group's own n, or each group's own shape.
- In R the critical value is `qt(1 - alpha/2, df = n - 1)`: `qt` wants the area to the LEFT.
- Two intervals that do not overlap: a significant difference between the two means. Two that overlap: no clear difference.
:::

```quiz
[
  {
    "type": "fill",
    "q": "**a (½ mark).** Load the file into a data frame. Fill the function name.",
    "code": "wait <- ___(\"wait.csv\")",
    "answer": ["read.csv"],
    "explain": "The full line: `wait <- read.csv(\"wait.csv\")`. `read.csv()` reads a comma-separated file into a data frame. `nrow(wait)` then prints `[1] 2000`."
  },
  {
    "q": "**a (½ mark).** `table(wait$queue)` prints two counts. How many waits are in the Chat queue?",
    "type": "numeric",
    "answer": 1229,
    "tolerance": 0.01,
    "explain": "`table()` counts each value of a column. It prints the names on one line and the counts under them: `Chat` over 1229 and `Phone` over 771, which add to 2000. **Both counts are far above 30**, which slot b uses."
  },
  {
    "type": "fill",
    "q": "**b (½ mark).** A histogram of all the waits. Fill the function name (the `mosaic` one).",
    "code": "___(wait$seconds, type=\"density\", fit=\"normal\")",
    "answer": ["histogram"],
    "explain": "The full line: `histogram(wait$seconds, type=\"density\", fit=\"normal\")`. `type=\"density\"` makes the bar areas add to 1, and `fit=\"normal\"` lays the bell with the data's own mean and standard deviation over the bars."
  },
  {
    "q": "**b (½ mark).** The bars are tallest at the left, under 10 seconds, and thin out slowly to the right, out to 295 seconds; the mean is 40.2 s and the median 28.9 s. Is X normal?",
    "options": [
      "No: X is right skewed. A long tail of slow waits stretches to the right and pulls the mean above the median.",
      "Yes: there is one hump, so X is normal.",
      "Yes: with 2000 rows, X must be normal.",
      "No: X is left skewed, because the mean is above the median."
    ],
    "answer": 0,
    "explain": "A bell has one hump AND is symmetric. Here the left side stops at 0 while the right runs out to 295 s: right skewed. A few very long waits pull the mean (40.2 s) well above the median (28.9 s). The number of rows never makes X itself normal."
  },
  {
    "q": "**b (1 mark).** X is right skewed. Is the t interval still valid for each queue?",
    "options": [
      "Yes: the condition is X normal OR n ≥ 30, and each queue has far more than 30 waits (1229 Chat, 771 Phone), so the pile of sample means is a bell anyway.",
      "No: X is not normal, so no t interval can be built from this file.",
      "Only for the Chat queue, because it has more rows.",
      "Yes, because the median is less than the mean."
    ],
    "answer": 0,
    "explain": "**The second door: n ≥ 30.** The interval needs the pile of sample means to be a bell, not the data. With 1229 and 771 waits, each pile is a bell even though each queue's waits are skewed. Lab 10 says it the same way about large samples: there is no need to worry about whether they are normally distributed."
  },
  {
    "type": "fill",
    "q": "**c (½ mark).** The 95% interval for the mean Chat wait. Fill the function name.",
    "code": "___(chat$seconds)$conf.int",
    "answer": ["t.test"],
    "explain": "The full line: `t.test(chat$seconds)$conf.int`. With no `conf.level=` it is 95%. It prints `[1] 37.36250 41.63067`, then `attr(,\"conf.level\")` and `[1] 0.95`. The base R versions of the row pick work the same: `subset(wait, queue==\"Chat\")$seconds` or `wait$seconds[wait$queue==\"Chat\"]`."
  },
  {
    "q": "**c (½ mark).** The lower limit for the Chat queue = ? (2 decimals, in seconds)",
    "type": "numeric",
    "answer": 37.36,
    "tolerance": 0.006,
    "explain": "37.36250 rounds to **37.36 s**. Behind it: the 1229 Chat waits have $\\bar{X} = 39.49658$ s and $s = 38.13391$ s, and $\\text{df} = 1228$, so `qt(0.975, 1228)` = 1.961898. $$E = \\underbrace{1.961898}_{t\\text{, df 1228}} \\times \\dfrac{\\underbrace{38.13391}_{s}}{\\underbrace{\\sqrt{1229}}_{\\text{root of 1229}}} = 2.1341$$ $$\\underbrace{39.49658}_{\\bar{X}} - \\underbrace{2.1341}_{E} = \\mathbf{37.36}$$"
  },
  {
    "q": "**c (½ mark).** The upper limit for the Chat queue = ? (2 decimals, in seconds)",
    "type": "numeric",
    "answer": 41.63,
    "tolerance": 0.006,
    "explain": "41.63067 rounds to **41.63 s**: $$\\underbrace{39.49658}_{\\bar{X}} + \\underbrace{2.1341}_{E} = \\mathbf{41.63}$$ The arm is 2.13 s each side of 39.50 s."
  },
  {
    "q": "**c (½ mark).** Which sentence goes in the answer line?",
    "options": [
      "We are 95% confident that the mean wait in the Chat queue is between 37.36 seconds and 41.63 seconds.",
      "95% of Chat customers wait between 37.36 and 41.63 seconds.",
      "We are 95% confident that the mean wait of the 1229 logged Chat customers is between 37.36 and 41.63 seconds.",
      "The mean Chat wait is 39.50 seconds with 95% probability."
    ],
    "answer": 0,
    "explain": "The level, the population mean in the story's words, both limits, the unit. Single waits spread far wider: many Chat customers wait under 15 s and some over 2 minutes. The mean of the 1229 logged waits is known exactly, 39.50 s; the interval is about the queue's mean wait in general."
  },
  {
    "type": "fill",
    "q": "**d (½ mark).** The critical value for a 95% interval. Fill the number that goes in the first slot (as a decimal).",
    "code": "t.crit <- qt(___, df=n-1)",
    "answer": ["0.975", "1-0.05/2", "1 - 0.05/2"],
    "explain": "The full line: `t.crit <- qt(0.975, df=n-1)`. `qt` wants the area to the LEFT: 95% in the middle plus 2.5% in the left tail. With $\\text{df} = 770$ it prints `[1] 1.96305`, a hair above the bottom row's 1.9600."
  },
  {
    "q": "**d (½ mark).** `n` prints what?",
    "type": "numeric",
    "answer": 771,
    "tolerance": 0.01,
    "explain": "`length(phone)` counts the values in the Phone vector: `[1] 771`, the same count `table(wait$queue)` gave. `nrow(phone)` would not work here: `phone` is a vector of numbers, not a data frame, because `$seconds` pulled the column out."
  },
  {
    "q": "**d (½ mark).** `lim.low` = ? (2 decimals, in seconds)",
    "type": "numeric",
    "answer": 38.43,
    "tolerance": 0.006,
    "explain": "The 771 Phone waits have $\\bar{X} = 41.31427$ s and $s = 40.79644$ s. $$E = \\underbrace{1.96305}_{t\\text{, df 770}} \\times \\dfrac{\\underbrace{40.79644}_{s}}{\\underbrace{\\sqrt{771}}_{\\text{root of 771}}} = 2.8842$$ $$\\underbrace{41.31427}_{\\bar{X}} - \\underbrace{2.8842}_{E} = \\mathbf{38.43}$$ `t.test(phone)$conf.int` gives `[1] 38.43006 44.19847`, the same limits: the formula and `t.test` are one method."
  },
  {
    "q": "**d (½ mark).** `lim.high` = ? (2 decimals, in seconds)",
    "type": "numeric",
    "answer": 44.2,
    "tolerance": 0.006,
    "explain": "$$\\underbrace{41.31427}_{\\bar{X}} + \\underbrace{2.8842}_{E} = \\mathbf{44.20}$$ R prints `[1] 44.2`: `round` drops the trailing zero. The Phone arm (2.88 s) is longer than the Chat arm (2.13 s): fewer waits and a slightly larger s."
  },
  {
    "q": "**e (1 mark).** Chat: 37.36 to 41.63 s. Phone: 38.43 to 44.20 s. Do the intervals overlap?",
    "options": [
      "Yes: they share the stretch from 38.43 s to 41.63 s.",
      "No: the centres 39.50 and 41.31 are different.",
      "No: the Phone interval is longer.",
      "Yes, but only because both are 95% intervals."
    ],
    "answer": 0,
    "explain": "Lay the two arms on one number line. Phone starts at 38.43, which is below Chat's top end, 41.63. So both intervals cover everything from 38.43 to 41.63. Different centres alone settle nothing: the arms are what count."
  },
  {
    "q": "**e (1 mark).** What does the overlap say about the two queues?",
    "options": [
      "The intervals overlap, so we cannot say the mean wait differs between the Chat and Phone queues: there is no clear difference.",
      "The Phone queue has a significantly longer mean wait, because 41.31 is bigger than 39.50.",
      "The two queues have exactly the same mean wait.",
      "The Chat queue is faster for 95% of customers."
    ],
    "answer": 0,
    "explain": "Lab 10's rule: intervals that do **not** overlap show a significant difference between the means. These overlap, so the data cannot tell the two means apart: a mean of about 40 s fits inside both arms. Overlap does not prove the means are equal, only that this data cannot show a difference. Write the verdict with both intervals in the sentence."
  },
  {
    "q": "**f (1 mark).** `x12 <- sample(wait$seconds, 12)` draws 12 random waits. Is a t interval justified for this sample on its own?",
    "options": [
      "No: n = 12 is under 30, and the waits are right skewed (slot b), so neither door of the condition is open. Say so instead of reporting an interval.",
      "Yes: `t.test(x12)` runs without an error, so the interval is valid.",
      "Yes: the whole file has 2000 rows, so any sample from it is fine.",
      "Yes, as long as the 12 waits look close to their mean."
    ],
    "answer": 0,
    "explain": "**The condition belongs to the sample in hand.** Twelve values from a strongly skewed population give a skewed pile of means, so the t arm does not catch the truth 95% of the time. R will still print numbers: it never checks the condition for you. The answer line names both facts: n = 12 < 30 and X is not normal."
  }
]
```

The paper moves are taught in [a list of numbers first](#/math3042-q10/ci-from-raw-data), [z or t](#/math3042-q10/z-or-t) and [the level and n](#/math3042-q10/ci-level-and-n); the RStudio moves in [one interval per group](#/math3042-q10/r-groups-and-overlap), [the interval by formula](#/math3042-q10/r-ci-by-formula) and [Part 2 on new data](#/math3042-q10/part2-any-data). The first mock is [Mock Quiz 10 A](#/math3042-q10/mock-quiz-10-a); the one-page summary is [the know-cold sheet](#/math3042-q10/know-cold-q10).
