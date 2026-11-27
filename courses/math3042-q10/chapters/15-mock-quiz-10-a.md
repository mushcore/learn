---
title: "Mock Quiz 10 A: Part 1 on paper (10 marks), Part 2 in RStudio (10 marks)"
minutes: 50
---
<!-- facts: none; a timed mock in the expected two-part format: new build-time, platform-wait and help-desk numbers on paper, the battery.csv practice file in RStudio; every key recomputed in w6/check.py with tq.py (table cells, exact qt, exact t.test limits on all 800 rows) -->
A full Quiz 10 in its expected shape: three questions on paper worth 10 marks, then six RStudio slots on a file of phone battery lives worth 10 marks.

:::quiz Timing
25 minutes for Part 1 on paper with a calculator and the t table: an interval gets all six lines. Then 25 minutes for Part 2: write each slot's code in RStudio, or on paper if RStudio is not open. The items below check one line at a time. Critical values to 4 decimals as the table prints them; E and the limits to 2 decimals; a sample size as a whole number.
:::

## Part 1 on paper: three questions, 10 marks

> **Q1 [5 marks].** The CST lab times how long the course project takes to build on 15 randomly chosen lab machines. Build times on these machines are normally distributed. The sample mean is 48.6 seconds and the sample standard deviation is 6.2 seconds. Construct a 95% confidence interval for μ, the mean build time on all the lab's machines. Include the six lines: condition, confidence level, critical value, margin of error, limits, and a one-sentence conclusion.
>
> **Q2 [2 marks].** A commuter times 46 randomly chosen waits for a train on a SkyTrain platform at the evening rush. The 46 waits have a mean of 4.2 minutes and a standard deviation of 1.9 minutes. She wants a 90% confidence interval for the mean wait.
>
> a. [1] Is the critical value a z or a t? Give the reason.
>
> b. [1] Find the critical value.
>
> **Q3 [3 marks].** The BCIT IT help desk wants to estimate the mean time to close a ticket to within 3 minutes, with 95% confidence. An earlier study found a population standard deviation of 14 minutes. How many tickets must it sample?

### The rows of the t table these questions need

The handout is expected to be the whole Students' t-table. These are the rows around the ones Part 1 needs. The column heading is the area α in two tails. The full table, with a look-up tool, is in [the t table lesson](#/math3042-q10/t-table).

| df | 0.2 | 0.1 | 0.05 | 0.02 | 0.01 |
|---|---|---|---|---|---|
| 13 | 1.3502 | 1.7709 | 2.1604 | 2.6503 | 3.0123 |
| 14 | 1.3450 | 1.7613 | 2.1448 | 2.6245 | 2.9768 |
| 15 | 1.3406 | 1.7531 | 2.1315 | 2.6025 | 2.9467 |
| 40 | 1.3031 | 1.6839 | 2.0211 | 2.4233 | 2.7045 |
| 45 | 1.3007 | 1.6794 | 2.0141 | 2.4121 | 2.6896 |
| 50 | 1.2987 | 1.6759 | 2.0086 | 2.4033 | 2.6778 |
| inf | 1.2816 | 1.6449 | 1.9600 | 2.3264 | 2.5758 |

### How the six lines of Q1 are marked

Each line of the answer earns its own part of the mark, so a slip in one line costs only that line.

```diagram
{ "type": "grid", "title": "Q1's five marks, line by line", "nodes": [
  { "id": "h0", "label": "Line", "row": 0, "col": 0 }, { "id": "h1", "label": "What earns it", "row": 0, "col": 1 }, { "id": "h2", "label": "Marks", "row": 0, "col": 2 },
  { "id": "a0", "label": "1. Condition", "row": 1, "col": 0 }, { "id": "a1", "label": "X normal, or n ≥ 30", "sub": "say which, from the story", "row": 1, "col": 1 }, { "id": "a2", "label": "1", "row": 1, "col": 2 },
  { "id": "b0", "label": "2. Level", "row": 2, "col": 0 }, { "id": "b1", "label": "1 − α, so α", "row": 2, "col": 1 }, { "id": "b2", "label": "½", "row": 2, "col": 2 },
  { "id": "c0", "label": "3. Critical value", "row": 3, "col": 0 }, { "id": "c1", "label": "row df = n − 1", "sub": "column α", "row": 3, "col": 1 }, { "id": "c2", "label": "1", "row": 3, "col": 2 },
  { "id": "d0", "label": "4. Margin of error", "row": 4, "col": 0 }, { "id": "d1", "label": "E = t × s/√n", "sub": "substituted, then the value", "row": 4, "col": 1 }, { "id": "d2", "label": "1", "row": 4, "col": 2 },
  { "id": "e0", "label": "5. Limits", "row": 5, "col": 0 }, { "id": "e1", "label": "x̄ − E and x̄ + E", "row": 5, "col": 1 }, { "id": "e2", "label": "1", "row": 5, "col": 2 },
  { "id": "f0", "label": "6. Sentence", "row": 6, "col": 0 }, { "id": "f1", "label": "level, μ in words", "sub": "both limits, units", "row": 6, "col": 1 }, { "id": "f2", "label": "½", "row": 6, "col": 2 }
], "hi": ["c1", "d1"], "caption": "The six lines of a confidence interval answer, with Q1's marks. The two highlighted lines carry the table look-up and the arithmetic." }
```

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- Confidence Intervals: $\bar{X} - E < \mu < \bar{X} + E$, with $E = z_{\alpha/2} \cdot \dfrac{\sigma}{\sqrt{n}}$ when σ is known, X normal or $n > 30$; and $E = t_{\alpha/2} \cdot \dfrac{s}{\sqrt{n}}$ when σ is unknown, X normal or $n > 30$, $\text{df} = n - 1$.
- Sample Sizes: $n = \left[\dfrac{z_{\alpha/2} \cdot \sigma}{E}\right]^2$, the sample size for a confidence interval for μ.

**Not on the sheet, so know it:**

- $\alpha = 1 -$ the confidence level, and $\text{df} = n - 1$.
- The t table's columns are the area in TWO tails, so the column is α itself, never α/2.
- The bottom row (inf) is z: 1.6449 for 90%, 1.9600 for 95%, 2.5758 for 99%.
- A sample size is rounded UP.
- The six lines, and the sentence: "We are 95% confident that the mean … is between … and …", with units.
:::

```quiz
[
  {
    "q": "**Q1 condition (1 mark).** 15 build times, normally distributed population, $\\bar{X} = 48.6$ s, $s = 6.2$ s. Which condition line earns the mark?",
    "options": [
      "The build times are normally distributed (given), so the t interval is valid even though n = 15 is less than 30.",
      "n = 15 ≥ 5, so the t interval is valid.",
      "n = 15 < 30, so no confidence interval can be built.",
      "s = 6.2 is less than the mean, so the data are normal."
    ],
    "answer": 0,
    "explain": "The rule has two doors: **X normal, or n ≥ 30**. Here n = 15 is under 30, so the size door is shut. The story opens the other door: build times on these machines are normally distributed. Write that, and say it is given. The $\\ge 5$ checks belong to a proportion, not to a mean. Refusing to build the interval would be right only if nothing said the population was normal."
  },
  {
    "q": "**Q1 confidence level (½ mark).** 95% confidence. $\\alpha$ = ?",
    "type": "numeric",
    "answer": 0.05,
    "tolerance": 0.0001,
    "explain": "The confidence level is $1 - \\alpha = 0.95$, so the area left over for the two tails is $$\\alpha = 1 - \\underbrace{0.95}_{\\text{confidence level}} = \\mathbf{0.05}$$ That 0.05 is also the column of the t table, because its columns are the area in two tails."
  },
  {
    "q": "**Q1 critical value (1 mark).** $n = 15$, 95%. $t_{\\alpha/2}$ = ? (4 decimals, as the table prints it)",
    "type": "numeric",
    "answer": 2.1448,
    "tolerance": 0.0005,
    "explain": "Two look-ups. The row: $\\text{df} = n - 1 = 15 - 1 = 14$. The column: α = 0.05. So: df = n − 1 = 14, column 0.05 → **2.1448**. In R, `qt(1 - 0.05/2, df = 14)` gives 2.144787, also accepted. Row 15 (2.1315) is the df = n slip. Column 0.025 does not exist: halving α a second time is the trap, because the column heading already counts both tails."
  },
  {
    "q": "**Q1 margin of error (1 mark).** E = ? (2 decimals, in seconds)",
    "type": "numeric",
    "answer": 3.43,
    "tolerance": 0.006,
    "explain": "With $t_{0.025} = 2.1448$ from the table, $s = 6.2$ s the sample standard deviation and $n = 15$ machines. The guessed width of the pile first: $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{6.2}_{s\\text{, seconds}}}{\\underbrace{\\sqrt{15}}_{\\text{root of 15 machines}}} = \\dfrac{6.2}{3.8730} = 1.6008$$ Then the arm: $$E = \\underbrace{2.1448}_{t_{0.025}\\text{, df 14}} \\times \\underbrace{1.6008}_{s/\\sqrt{n}} = \\mathbf{3.43 \\text{ s}}$$ The unrounded value is 3.4335. Dividing by 15 instead of $\\sqrt{15}$ gives 0.89, far too short."
  },
  {
    "q": "**Q1 limits (½ mark), the lower limit.** $\\bar{X} - E$ = ? (2 decimals, in seconds)",
    "type": "numeric",
    "answer": 45.17,
    "tolerance": 0.006,
    "explain": "$$\\bar{X} - E = \\underbrace{48.6}_{\\bar{X}} - \\underbrace{3.4335}_{E} = \\mathbf{45.17 \\text{ s}}$$ Keep E's extra digits until this line. With E rounded to 3.43 first the limit is 45.17 as well."
  },
  {
    "q": "**Q1 limits (½ mark), the upper limit.** $\\bar{X} + E$ = ? (2 decimals, in seconds)",
    "type": "numeric",
    "answer": 52.03,
    "tolerance": 0.006,
    "explain": "$$\\bar{X} + E = \\underbrace{48.6}_{\\bar{X}} + \\underbrace{3.4335}_{E} = \\mathbf{52.03 \\text{ s}}$$ So $45.17 < \\mu < 52.03$: the arm reaches 3.43 s each side of the sample's 48.6 s."
  },
  {
    "q": "**Q1 conclusion (½ mark).** Which sentence is the conclusion line?",
    "options": [
      "We are 95% confident that the mean build time of the course project on all the lab's machines is between 45.17 seconds and 52.03 seconds.",
      "There is a 95% probability that the sample mean build time is between 45.17 seconds and 52.03 seconds.",
      "95% of the lab's machines build the project in between 45.17 seconds and 52.03 seconds.",
      "We are 95% confident that the mean build time of the 15 sampled machines is between 45.17 and 52.03."
    ],
    "answer": 0,
    "explain": "The sentence names the level, the population mean μ in the story's words (all the lab's machines), both limits and the unit. The sample mean is known exactly, 48.6 s, so nothing about it is uncertain. The interval is about the average machine, not about 95% of single machines: one machine can easily build in 58 s. The sentence about \"the 15 sampled machines\" describes the sample, whose mean is already known, and drops the unit."
  },
  {
    "type": "free",
    "q": "**Q1 on paper (5 marks).** Write your six lines for Q1 in full, as you would on the quiz. Then reveal the model and tick each line yours has.",
    "model": "Condition: the build times are normally distributed (given). Conf level: $1 - \\alpha = 0.95$, $\\alpha = 0.05$. Critical t: df = 15 − 1 = 14, column 0.05 → $t_{0.025} = 2.1448$. Margin of error: $E = 2.1448 \\times \\dfrac{6.2}{\\sqrt{15}} = 3.43$ s. Interval: $(48.6 - 3.43,\\ 48.6 + 3.43) = (45.17, 52.03)$ s. Sentence: We are 95% confident that the mean build time on all the lab's machines is between 45.17 seconds and 52.03 seconds.",
    "points": [
      "Condition: population normal (given), with n = 15 under 30 so the size door does not apply",
      "Confidence level 0.95, so alpha = 0.05",
      "Critical value 2.1448 from row df = 14, column 0.05",
      "Margin of error 3.43 s, with the substituted line 2.1448 × 6.2 / √15 shown",
      "Lower and upper limits 45.17 s and 52.03 s",
      "Sentence with 95%, the mean build time of all the lab's machines, both limits and seconds"
    ],
    "rows": 7,
    "explain": "Each tick is one line of the mark scheme. A missing condition line or a missing sentence costs marks even when every number is right, because the practice sheet lists all six steps as required."
  },
  {
    "q": "**Q2a (1 mark).** 46 platform waits: mean 4.2 min, standard deviation of the 46 waits 1.9 min. z or t?",
    "options": [
      "t, because the 1.9 minutes is the sample standard deviation s, worked out from her own 46 waits; σ is not known.",
      "z, because n = 46 is at least 30.",
      "z, because the waits come from a SkyTrain platform, a large population.",
      "t, because n = 46 is under 50."
    ],
    "answer": 0,
    "explain": "**The question decides by what it gives you, not by n.** Her 1.9 minutes comes from her own sample, so it is s, a guess at the width of the pile, and the guess has a price: t with $\\text{df} = n - 1$. A z needs σ, the population standard deviation, given as known (\"from long experience\", \"is known to be\"). n ≥ 30 is the condition that makes the interval valid; it does not turn t into z."
  },
  {
    "q": "**Q2b (1 mark).** 90% confidence, $n = 46$. The critical value = ? (4 decimals, as the table prints it)",
    "type": "numeric",
    "answer": 1.6794,
    "tolerance": 0.0005,
    "explain": "Confidence level $1 - \\alpha = 0.90$, so $\\alpha = 0.1$. The row: $\\text{df} = n - 1 = 46 - 1 = 45$, and 45 is a printed row. So: df = n − 1 = 45, column 0.1 → **1.6794**. In R, `qt(1 - 0.1/2, df = 45)` gives 1.679427, also accepted. The bottom row's 1.6449 is z, the value for a known σ. Column 0.05 (2.0141) is the 95% column, the halved-α slip."
  },
  {
    "q": "**Q3 (1 mark), the formula's value.** Target E = 3 minutes, σ = 14 minutes, 95%. $\\left[\\dfrac{z_{\\alpha/2} \\cdot \\sigma}{E}\\right]^2$ = ? (2 decimals)",
    "type": "numeric",
    "answer": 83.66,
    "tolerance": 0.02,
    "explain": "Before sampling there is no s and no df, so the sheet's sample-size line uses z and a σ from the earlier study. At 95%, $z_{0.025} = 1.96$, the bottom row of the t table. The bracket first: $$\\dfrac{z_{\\alpha/2} \\cdot \\sigma}{E} = \\dfrac{\\underbrace{1.96}_{z_{0.025}} \\times \\underbrace{14}_{\\sigma\\text{, earlier study}}}{\\underbrace{3}_{\\text{target } E}} = 9.1467$$ Then square it: $$n = \\underbrace{9.1467^2}_{\\text{the bracket squared}} = \\mathbf{83.66}$$ With R's `qnorm(0.975)` = 1.959964 the value is 83.66 too."
  },
  {
    "q": "**Q3 (1 mark), the answer.** How many tickets must the desk sample?",
    "type": "numeric",
    "answer": 84,
    "tolerance": 0.01,
    "explain": "**A sample size is rounded UP**, whatever the decimal: 83.66 → **84 tickets**. Ordinary rounding also gives 84 here, but 83.2 would still need 84. The answer is a whole number of tickets with the word \"at least\": the desk needs at least 84."
  },
  {
    "q": "**Q3 (1 mark), the reason.** Why is 83 tickets not enough?",
    "options": [
      "With 83 tickets the margin of error is $1.96 \\times 14 / \\sqrt{83} = 3.01$ minutes, just above the 3-minute target; with 84 it is 2.99, inside it.",
      "83 is an odd number, and sample sizes must be even.",
      "83 is below 100, and a help-desk study needs at least 100 tickets.",
      "83 is enough: the formula gave 83.66, and 83 is the nearest whole number below it."
    ],
    "answer": 0,
    "explain": "A bigger n makes a shorter arm. The formula's 83.66 is exactly where the arm equals 3 minutes. Any n below it leaves the arm longer than the target: at 83, E = 3.01 minutes. At 84, E = 2.99 minutes, so the target is met. That is why the rule is always up, never down."
  }
]
```

## Part 2 in RStudio: phone battery life, 10 marks

> **Premise.** A phone-review lab in Burnaby runs the same video-streaming test on 800 phones and records how long each battery lasts. The file [battery.csv](courses/math3042-q10/practice/battery.csv) has 800 rows, one per phone, and three columns: `hours` (the battery life, a number), `os` ("Android" or "iOS") and `size` ("Compact" or "Large"). Let X = the battery life of one phone, in hours. For a reader without RStudio open: the mean of `hours` is 11.37737 and its standard deviation (R's `sd`) is 1.798672.

The notebook's code chunk is below, in the shape of the earlier Part 2 templates. Every `Something` is yours to write; each slot's marks sit in its comment. This is a practice file, so its numbers are this file's numbers, never the quiz's.

```r
library(mosaic)
# a. Load the file. How many phones are in it?                         [1 mark]
battery <- Something
Something
# b. QQ plot of hours with its reference line. Is the condition met?   [2 marks]
Something
Something
# c. 95% confidence interval for the mean of hours, limits to 2 decimals, and the sentence   [2 marks]
conf.int <- Something
lim.low <- round(conf.int[[1]], 2)
lim.high <- round(conf.int[[2]], 2)
# d. The same interval at 90%. Wider or narrower?   Answer:             [1 mark]
Something
# e. One random sample of 20 phones; its 95% interval by formula, without t.test   [2 marks]
n <- 20
x.sample <- sample(battery$hours, n)
Xbar <- mean(x.sample)
s <- sd(x.sample)
t.crit <- Something
lim.low20 <- round(Xbar - t.crit*s/sqrt(n), 2)
lim.high20 <- round(Xbar + t.crit*s/sqrt(n), 2)
# f. Treat the 800 phones as the whole population. Is mu inside the interval from e?   [2 marks]
mu <- mean(battery$hours)
in.interval <- Something
```

:::info R syntax
| Code | What it does |
|---|---|
| `library(mosaic)` | `library()` loads a package; `mosaic` adds `filter()`, `histogram()` and friends. |
| `#` | Starts a comment: R ignores the rest of the line, including the marks in brackets. |
| `Something` | A placeholder for code you write; R would stop with an error if it ran as is. |
| `battery <- Something` | `<-` stores a value under a name: your data frame, stored as `battery`. |
| `conf.int <- Something` | Your interval from `t.test`, stored as `conf.int`. The dot is part of the name. |
| `round(conf.int[[1]], 2)` | `[[1]]` takes the first value, the lower limit; `round(x, digits)` keeps 2 decimals. |
| `conf.int[[2]]` | The second value, the upper limit. |
| `n <- 20` | Stores the sample size 20 under the name `n`. |
| `sample(battery$hours, n)` | `$` picks the `hours` column; `sample(x, size)` draws `size` values at random, without replacement. |
| `mean(x.sample)` | Adds the 20 values and divides by 20: the sample mean x-bar. |
| `sd(x.sample)` | The sample standard deviation s, dividing by n − 1. |
| `Xbar - t.crit*s/sqrt(n)` | `sqrt()` is the square root; `*` and `/` run before `-`: x-bar minus t times s over root n. |
| `Xbar + t.crit*s/sqrt(n)` | The same arm added: the upper limit. |
| `mu <- mean(battery$hours)` | The mean of all 800 rows, stored as `mu`. |

**Left to right**

- `library(mosaic)`: "Load the package (`library`) mosaic (`mosaic`)."
- `battery <- Something`: "Store under the name battery (`battery <-`) your expression (`Something`)."
- `Something` in a, b, d: "Your line (`Something`)."
- `conf.int <- Something`: "Store under the name conf.int (`conf.int <-`) your expression (`Something`)."
- `lim.low <- round(conf.int[[1]], 2)`: "Store under the name lim.low (`lim.low <-`) the rounded (`round`) first value (`[[1]]`) of conf.int (`conf.int`) to 2 decimals (`2`)."
- `lim.high <- round(conf.int[[2]], 2)`: "Store under the name lim.high (`lim.high <-`) the rounded (`round`) second value (`[[2]]`) of conf.int (`conf.int`) to 2 decimals (`2`)."
- `n <- 20`: "Store under the name n (`n <-`) the number 20 (`20`)."
- `x.sample <- sample(battery$hours, n)`: "Store under the name x.sample (`x.sample <-`) a random sample (`sample`) from the hours column (`$hours`) of battery (`battery`) of size n (`n`)."
- `Xbar <- mean(x.sample)`: "Store under the name Xbar (`Xbar <-`) the mean (`mean`) of x.sample (`x.sample`)."
- `s <- sd(x.sample)`: "Store under the name s (`s <-`) the standard deviation (`sd`) of x.sample (`x.sample`)."
- `t.crit <- Something`: "Store under the name t.crit (`t.crit <-`) your expression (`Something`)."
- `lim.low20 <- round(Xbar - t.crit*s/sqrt(n), 2)`: "Store under the name lim.low20 (`lim.low20 <-`) the rounded (`round`) value of Xbar (`Xbar`) minus (`-`) t.crit (`t.crit`) times (`*`) s (`s`) over (`/`) the root (`sqrt`) of n (`n`), to 2 decimals (`2`)."
- `lim.high20 <- round(Xbar + t.crit*s/sqrt(n), 2)`: "Store under the name lim.high20 (`lim.high20 <-`) the same with plus (`+`) in place of minus."
- `mu <- mean(battery$hours)`: "Store under the name mu (`mu <-`) the mean (`mean`) of the hours column (`$hours`) of battery (`battery`)."
- `in.interval <- Something`: "Store under the name in.interval (`in.interval <-`) your expression (`Something`)."

**Right to left**, the order R runs it

- `library(mosaic)`: "Load mosaic (`library`)."
- `battery <- Something`: "Evaluate your expression (`Something`) and store it as battery (`battery <-`)."
- `Something` in a, b, d: "Run your line (`Something`)."
- `conf.int <- Something`: "Evaluate your expression (`Something`) and store it as conf.int (`conf.int <-`)."
- `lim.low <- round(conf.int[[1]], 2)`: "Take conf.int (`conf.int`), pick its first value (`[[1]]`), round it to 2 decimals (`round`, `2`) and store it as lim.low (`lim.low <-`)."
- `lim.high <- round(conf.int[[2]], 2)`: "Take conf.int (`conf.int`), pick its second value (`[[2]]`), round it to 2 decimals (`round`, `2`) and store it as lim.high (`lim.high <-`)."
- `n <- 20`: "Take 20 (`20`) and store it as n (`n <-`)."
- `x.sample <- sample(battery$hours, n)`: "Take battery (`battery`), pull out its hours column (`$hours`), draw n of its values at random (`sample`, `n`) and store them as x.sample (`x.sample <-`)."
- `Xbar <- mean(x.sample)`: "Take x.sample (`x.sample`), average it (`mean`) and store it as Xbar (`Xbar <-`)."
- `s <- sd(x.sample)`: "Take x.sample (`x.sample`), find its standard deviation (`sd`) and store it as s (`s <-`)."
- `t.crit <- Something`: "Evaluate your expression (`Something`) and store it as t.crit (`t.crit <-`)."
- `lim.low20 <- round(Xbar - t.crit*s/sqrt(n), 2)`: "Take the root of n (`sqrt(n)`), divide s by it (`s/`), multiply by t.crit (`t.crit*`), subtract that from Xbar (`Xbar -`), round to 2 decimals (`round`, `2`) and store it as lim.low20 (`lim.low20 <-`)."
- `lim.high20 <- round(Xbar + t.crit*s/sqrt(n), 2)`: "The same arm, added to Xbar (`Xbar +`), rounded and stored as lim.high20 (`lim.high20 <-`)."
- `mu <- mean(battery$hours)`: "Take battery (`battery`), pull out its hours column (`$hours`), average it (`mean`) and store it as mu (`mu <-`)."
- `in.interval <- Something`: "Evaluate your expression (`Something`) and store it as in.interval (`in.interval <-`)."
:::

Check the template one slot at a time. Each explain gives the full line and what R prints for this file. Slot e takes a random sample, so its limits change on every run; its explain gives what you can check on your own run.

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- Confidence Intervals: $\bar{X} - E < \mu < \bar{X} + E$, with $E = t_{\alpha/2} \cdot \dfrac{s}{\sqrt{n}}$ when σ is unknown, X normal or $n > 30$, $\text{df} = n - 1$.

**Not on the sheet, so know it:**

- In R the critical value is `qt(1 - alpha/2, df = n - 1)`: `qt` wants the area to the LEFT.
- With no `conf.level=` argument, R's interval is a 95% interval.
- A QQ plot close to its straight line means the data look normal; a little wobble at the two ends is typical.
- A lower confidence level gives a shorter arm, a narrower interval.
:::

```quiz
[
  {
    "type": "fill",
    "q": "**a (½ mark).** Load the file into a data frame. Fill the function name.",
    "code": "battery <- ___(\"battery.csv\")",
    "answer": ["read.csv"],
    "explain": "The full line: `battery <- read.csv(\"battery.csv\")`. `read.csv()` reads a comma-separated file into a data frame, one row per phone. The file must sit in the working directory, or the string must give its path. `head(battery)` then shows the first six rows."
  },
  {
    "q": "**a (½ mark).** `nrow(battery)` prints how many phones?",
    "type": "numeric",
    "answer": 800,
    "tolerance": 0.01,
    "explain": "`nrow()` counts the rows of a data frame: `[1] 800`. `length(battery$hours)` gives the same 800, counted from one column. This n is far above 30, which matters in slot b."
  },
  {
    "type": "fill",
    "q": "**b (½ mark).** Draw the QQ plot of the battery lives. Fill the function name.",
    "code": "___(battery$hours)",
    "answer": ["qqnorm"],
    "explain": "The full line: `qqnorm(battery$hours)`. `qqnorm()` sorts the 800 values and plots each against where a perfect normal sample of 800 would put it."
  },
  {
    "type": "fill",
    "q": "**b (½ mark).** Add the reference line, red and dashed. Fill the function name.",
    "code": "___(battery$hours, lty=\"dashed\", col=\"red\")",
    "answer": ["qqline"],
    "explain": "The full line: `qqline(battery$hours, lty=\"dashed\", col=\"red\")`, the lab's own style. `qqline()` adds a straight line to the plot `qqnorm()` just drew, so it goes after it in the same chunk."
  },
  {
    "q": "**b (1 mark).** The points lie close to the dashed line all the way along, with a small wobble at the two ends. Is the condition for the t interval met?",
    "options": [
      "Yes, twice over: the QQ plot is close to a straight line, so the battery lives look normal, and n = 800 ≥ 30 anyway.",
      "No: the points wobble at the ends, so the data are not normal and no interval can be built.",
      "Yes, but only because the mean is 11.4 hours.",
      "No: with 800 rows the QQ plot has too many points to judge."
    ],
    "answer": 0,
    "explain": "The condition is **X normal, or n ≥ 30**. Both doors are open here. The QQ plot follows its line, so X looks normal; a little wobble at the very ends is typical of real data. And n = 800 is far above 30, which alone is enough. Write both, in one sentence."
  },
  {
    "type": "fill",
    "q": "**c (½ mark).** The 95% interval for the mean battery life. Fill the function name.",
    "code": "conf.int <- ___(battery$hours)$conf.int",
    "answer": ["t.test"],
    "explain": "The full line: `conf.int <- t.test(battery$hours)$conf.int`. `t.test()` uses 95% when no `conf.level=` is given, and `$conf.int` keeps only the two limits. Printed alone, `conf.int` shows `[1] 11.25255 11.50220`, then `attr(,\"conf.level\")` and `[1] 0.95`, the level stored with the limits."
  },
  {
    "q": "**c (½ mark).** `lim.low` = ? (2 decimals, in hours)",
    "type": "numeric",
    "answer": 11.25,
    "tolerance": 0.006,
    "explain": "`round(conf.int[[1]], 2)` rounds the lower limit 11.25255 to **11.25**. As a check by hand: $\\text{df} = 799$, close to the bottom row, so $t \\approx 1.96$, and $$E = \\underbrace{1.96}_{t\\text{, df 799}} \\times \\dfrac{\\underbrace{1.798672}_{s}}{\\underbrace{\\sqrt{800}}_{\\text{root of 800}}} = 0.1246$$ $$\\underbrace{11.37737}_{\\bar{X}} - \\underbrace{0.1246}_{E} = \\mathbf{11.25}$$ R's exact `qt(0.975, 799)` is 1.962937, which gives E = 0.1248 and the same rounded limit."
  },
  {
    "q": "**c (½ mark).** `lim.high` = ? (2 decimals, in hours)",
    "type": "numeric",
    "answer": 11.5,
    "tolerance": 0.006,
    "explain": "`round(conf.int[[2]], 2)` rounds 11.50220 to 11.50, and **R prints `[1] 11.5`**: `round` drops trailing zeros. Write 11.50 hours in the sentence if you type it, or let inline code print 11.5; both are the same number."
  },
  {
    "q": "**c (½ mark).** Which sentence goes in the answer line?",
    "options": [
      "We are 95% confident that the mean battery life of phones in this test is between 11.25 hours and 11.50 hours.",
      "95% of the phones have a battery life between 11.25 hours and 11.50 hours.",
      "There is a 95% probability that the sample mean is between 11.25 and 11.50.",
      "We are 95% confident that the mean battery life is 11.38 hours."
    ],
    "answer": 0,
    "explain": "The level, the population mean in the story's words, both limits, the unit. Single phones spread far wider: the standard deviation is 1.8 hours, so many phones last under 10 hours or over 13. The interval is about the mean, not about 95% of phones. 11.38 is the centre, x-bar, not an interval."
  },
  {
    "q": "**d (1 mark).** `t.test(battery$hours, conf.level=0.90)$conf.int` prints `[1] 11.27265 11.48210`. Wider or narrower than the 95% interval, and why?",
    "options": [
      "Narrower: 11.27 to 11.48 is 0.21 hours wide against 0.25 at 95%. A lower confidence level uses a smaller critical value, so the arm is shorter.",
      "Wider: a 90% interval must cover more of the data.",
      "The same width: the data did not change, so the interval cannot change.",
      "Narrower, because 90% intervals use z and 95% intervals use t."
    ],
    "answer": 0,
    "explain": "Same data, same centre 11.38, same guessed width $s/\\sqrt{n}$. Only the critical value changes: about 1.647 at 90% against 1.963 at 95%. **A lower level, a shorter arm**: the interval is easier to be wrong about, so it can be narrower. Both levels use t here, because s comes from the data."
  },
  {
    "type": "fill",
    "q": "**e (1 mark).** The critical value for a 95% interval from a sample of 20. Fill the number that goes in the first slot (as a decimal).",
    "code": "t.crit <- qt(___, df=n-1)",
    "answer": ["0.975", "1-0.05/2", "1 - 0.05/2"],
    "explain": "The full line: `t.crit <- qt(0.975, df=n-1)`, or `qt(1 - 0.05/2, df = n - 1)`. `qt` wants the area to the LEFT of the cut-off: 95% in the middle plus the 2.5% left tail is 0.975. Typing `t.crit` then prints `[1] 2.093024`, the table's row 19, column 0.05: 2.0930. `qt(0.95, df=19)` would be the 90% value, 1.729."
  },
  {
    "q": "**e (1 mark), checking your run.** Your sample of 20 is random, so your limits are your own. Which check must hold on every run?",
    "options": [
      "The midpoint of `lim.low20` and `lim.high20` equals `mean(x.sample)`, and the half-width equals `2.093024*s/sqrt(20)`, up to the rounding.",
      "`lim.low20` is exactly 11.25 and `lim.high20` exactly 11.50, as in slot c.",
      "The interval from e is narrower than the one from c.",
      "`mean(x.sample)` equals `mean(battery$hours)`."
    ],
    "answer": 0,
    "explain": "A random sample has no fixed key. What is fixed is the shape: the arm sits centred on the sample's own x-bar, and its length is t times the guessed width, $2.093024 \\times s/\\sqrt{20}$. With n = 20 instead of 800 the guessed width is about $\\sqrt{40} = 6.3$ times larger, so the interval from e is much WIDER than slot c's, typically about 11.38 ± 0.8 hours. Your x-bar lands near 11.38 but almost never on it."
  },
  {
    "type": "fill",
    "q": "**f (1 mark).** TRUE when mu lies inside the interval from e. Fill the operator that joins the two tests.",
    "code": "in.interval <- (mu >= lim.low20) ___ (mu <= lim.high20)",
    "answer": ["&"],
    "explain": "The full line: `in.interval <- (mu >= lim.low20) & (mu <= lim.high20)`, Lab 10's own test. `&` is TRUE only when both sides are TRUE: mu is above the lower limit AND below the upper one. `|` would be TRUE when either holds, which is almost always."
  },
  {
    "q": "**f (1 mark).** Treat the 800 phones as the population, so `mu` prints `[1] 11.37737`. What should `in.interval` print, and what does that mean?",
    "options": [
      "Usually TRUE: about 95 runs in 100 give an interval that contains mu, and about 5 in 100 give FALSE. Either is a correct answer for your run, stated with your limits.",
      "Always TRUE: a 95% interval always contains mu.",
      "Always FALSE: a sample of 20 is too small to contain mu.",
      "TRUE exactly 95% of the time you print it, without drawing a new sample."
    ],
    "answer": 0,
    "explain": "This is what 95% confidence means. **The interval is random, not mu.** Each new sample of 20 gives a new centre and a new arm. About 95% of those arms reach mu. Write your own result: \"mu = 11.38 hours is inside the interval (11.1, 12.0), so in.interval is TRUE\", or FALSE with the same reasoning. Printing the same object again changes nothing: only a new `sample()` draws a new arm."
  }
]
```

The paper moves are taught in [the six lines](#/math3042-q10/ci-mean-six-lines), [the t table](#/math3042-q10/t-table), [z or t](#/math3042-q10/z-or-t) and [the sample size](#/math3042-q10/sample-size-mean); the RStudio moves in [t.test](#/math3042-q10/r-t-test), [the interval by formula](#/math3042-q10/r-ci-by-formula) and [Part 2 on new data](#/math3042-q10/part2-any-data). The one-page summary is [the know-cold sheet](#/math3042-q10/know-cold-q10).
