---
title: "Part 2 on data you have never seen"
minutes: 20
---
<!-- facts: none; every count, mean, sd, qt value and t.test limit for battery.csv, commute.csv and wait.csv is computed from the files in w5/key.py with R's exact qt; the coverage counts are simulated there (200 000 runs each) and given as "about"; the quiz numbers are checked in w5/check.py -->
No Part 2 template was posted for this quiz, and its data set is unknown. The moves are expected to be Lab 10's. Only the names change: the data, the number column, the group column, the level, and the sample size.

**What you do with this page: learn the template below, then fill in the three practice notebooks and check them against the keys.**

## Three practice notebooks

Download the files here:

- [battery.csv](courses/math3042-q10/practice/battery.csv) and its notebook [Practice10_battery.Rmd](courses/math3042-q10/practice/Practice10_battery.Rmd): phone battery life, a bell.
- [commute.csv](courses/math3042-q10/practice/commute.csv) and [Practice10_commute.Rmd](courses/math3042-q10/practice/Practice10_commute.Rmd): travel times to campus, right skewed.
- [wait.csv](courses/math3042-q10/practice/wait.csv) and [Practice10_wait.Rmd](courses/math3042-q10/practice/Practice10_wait.Rmd): waiting times at a support desk, strongly right skewed.

The folder `D:\BCIT\MATH3042\quiz10-practice` already holds all six. Each notebook is laid out like a real Part 2: a "Do This First" block, a setup chunk, numbered slots with empty chunks and **Answer** lines. Keep the `.Rmd` and its `.csv` in the same folder.

## The picture behind every slot

Every slot is the same arm. **The blue dot** is a sample mean, $\bar{X}$ (say "X-bar"). **The orange arm** is the margin of error E. **The pink line** is the truth $\mu$, which you only see when the file is treated as the whole population.

A quiz file can play two roles, and the slot's wording says which:

- **The file is a sample.** For example, "treat the 800 phones as a sample": you build one arm from the whole column. This is how the lab treats the cats.
- **The file is the population.** For example, "treat the file as the whole population": then $\mu$ = `mean` of the column, and you draw samples from it. This is how the lab treats the race times.

```diagram
{"type": "flow", "title": "The order of a Part 2 on a new file", "nodes": [{"id": "l", "label": "load and look", "sub": "head, names, nrow"}, {"id": "c", "label": "condition", "sub": "QQ plot, n"}, {"id": "t", "label": "t.test", "sub": "$conf.int"}, {"id": "r", "label": "limits", "sub": "[[1]], [[2]], round"}, {"id": "s", "label": "sentence", "sub": "level, what, limits, unit"}, {"id": "x", "label": "extras", "sub": "formula, groups, sample, loop"}], "edges": [{"from": "l", "to": "c"}, {"from": "c", "to": "t"}, {"from": "t", "to": "r"}, {"from": "r", "to": "s"}, {"from": "s", "to": "x"}], "hi": ["c"], "caption": "The condition comes before the interval: it decides whether the interval can be trusted."}
```

## The template, with five blanks

Here is the whole of Part 2 once. Each `<…>` is a blank: replace it, brackets and all.

```r
library(mosaic)

# load and look  (a built-in set instead: data(<data>); d <- <data>)
d <- read.csv("<data>.csv")
head(d)
names(d)
nrow(d)

# condition
qqnorm(d$<column>)
qqline(d$<column>, lty="dashed", col="red")

# interval with t.test
c.int <- t.test(d$<column>, conf.level=<level>)$conf.int
lim.low <- round(c.int[[1]], 2)
lim.high <- round(c.int[[2]], 2)
c.int

# interval by formula (when the slot says no t.test)
x <- d$<column>
n <- length(x)
alpha <- 1 - <level>
Xbar <- mean(x)
s <- sd(x)
t.crit <- qt(1 - alpha/2, df=n-1)
c(Xbar - t.crit*s/sqrt(n), Xbar + t.crit*s/sqrt(n))

# one interval per group
g.A <- filter(d, <group column>=="<A>")$<column>
g.B <- filter(d, <group column>=="<B>")$<column>
t.test(g.A, conf.level=<level>)$conf.int
t.test(g.B, conf.level=<level>)$conf.int

# one random sample, the file as the population
mu <- mean(d$<column>)
x.sample <- sample(d$<column>, <n>)
t.test(x.sample, conf.level=<level>)$conf.int
mean(x.sample)

# 1000 samples: how many arms touch mu?
m.trials <- 1000
hit <- logical(m.trials)
for (i in 1:m.trials){
  vals <- sample(d$<column>, <n>, replace=TRUE)
  ci <- t.test(vals, conf.level=<level>)$conf.int
  hit[i] <- (mu > ci[[1]] & mu < ci[[2]])
}
table(hit)
```

:::info R syntax
| Code | What it does |
|---|---|
| `#` | Starts a comment: R ignores the rest of the line. |
| `library(mosaic)` | Loads `mosaic`, which also brings `filter`. |
| `read.csv("<data>.csv")` | Reads the file into a data frame; `d <-` stores it under the short name `d`. |
| `data(<data>); d <- <data>` | For a built-in data set: load it, then give it the same short name. `;` separates two statements on one line. |
| `head(d)`, `names(d)`, `nrow(d)` | The first six rows, the column names, the number of rows. |
| `d$<column>` | `$` picks one column of `d`. |
| `qqnorm(…)`, `qqline(…, lty="dashed", col="red")` | The QQ plot of the column, then its reference line, dashed and red. |
| `t.test(…, conf.level=<level>)$conf.int` | The interval's two limits at that level; leave out `conf.level` for 0.95. |
| `c.int[[1]]`, `c.int[[2]]`, `round(…, 2)` | `[[ ]]` takes the lower or upper limit; `round` keeps `digits` = 2 decimals. |
| `length(x)` | The number of values in `x`: n. |
| `mean(x)`, `sd(x)`, `sqrt(n)` | $\bar{X}$, the sample standard deviation s (dividing by n − 1), and $\sqrt{n}$. |
| `qt(1 - alpha/2, df=n-1)` | The critical value t: `p` = the area to its left, `df` = degrees of freedom. |
| `c(…, …)` | Joins the two limits into one vector, so both print on one line. |
| `filter(d, <group column>=="<A>")` | Keeps the rows whose group column equals the group's name. `==` tests; the name goes in quotes. |
| `sample(d$<column>, <n>)` | `size` = n values picked at random from the column `x`, no repeats. |
| `replace=TRUE` | Inside the loop: the same row may be picked twice, as in the lab's loop. |
| `logical(m.trials)`, `for (i in 1:m.trials){ … }`, `hit[i] <- …` | 1000 FALSE slots; the loop runs once per `i`; each pass writes its answer in slot `i`. |
| `mu > ci[[1]] & mu < ci[[2]]` | TRUE only when $\mu$ is above the lower limit and below the upper. |
| `table(hit)` | Counts the FALSE and TRUE answers. |

**Left to right**

- load and look: "Store under d (`d <-`) the file read (`read.csv`); show its first rows (`head`), its column names (`names`) and its row count (`nrow`)."
- condition: "Draw the QQ plot (`qqnorm`) of the column (`d$<column>`) and add its dashed red line (`qqline`)."
- interval with t.test: "Store under c.int the limits (`$conf.int`) of the interval (`t.test`) at the level (`conf.level`); store each limit (`[[1]]`, `[[2]]`) rounded (`round`); print c.int."
- by formula: "Store the column as x, its length as n (`length`), alpha as 1 minus the level, its mean (`mean`), its sd (`sd`), the critical value (`qt`); print the two limits (`c`)."
- groups: "Store under g.A and g.B each group's values (`filter`, `==`, `$`); print each group's limits (`t.test`, `$conf.int`)."
- one sample: "Store mu as the column's mean; store a random sample (`sample`) of n values; print its limits and its mean."
- loop: "Store 1000 FALSE slots (`logical`); for each pass (`for`) draw n values with replacement (`replace=TRUE`), build the interval (`t.test`), and write in slot i (`hit[i] <-`) whether mu sits inside it (`>`, `&`, `<`); count the answers (`table`)."

**Right to left**, the order R runs it

- load and look: "Read the file, store it; then print its first rows, names and row count."
- condition: "Pull out the column, plot its QQ points, then add the line."
- interval with t.test: "Build the interval, keep its limits, store them; take each limit, round it, store it; print c.int."
- by formula: "Pull out the column, count it, compute alpha, the mean, the sd and t; compute both limits, join them (`c`), print."
- groups: "Test each row's group (`==`), keep the matches (`filter`), pull out the column (`$`), store; build each interval and print its limits."
- one sample: "Average the whole column, store it as mu; pick n values, store them; build their interval; average them."
- loop: "Make the slots; each pass, draw, build the interval, test both sides, write the answer; then count the 1000 answers."
:::

The deeper reading of each part lives in its own lesson: [t.test](#/math3042-q10/r-t-test), [the formula](#/math3042-q10/r-ci-by-formula), [groups](#/math3042-q10/r-groups-and-overlap), [the loop](#/math3042-q10/r-coverage-loop), [the sentence](#/math3042-q10/r-sentence-in-notebook).

| Blank | Where you find it |
|---|---|
| `<data>` | The file name in the quiz folder, without `.csv`; or the built-in data set the slot names. |
| `<column>` | The number column in `head(d)`: values like `11.6 10.8`. That column is X. |
| `<group column>`, `<A>`, `<B>` | A word column in `head(d)`, and two of its values, copied letter for letter: `"iOS"` is not `"ios"`. |
| `<level>` | The slot's confidence level as a decimal: 95% is `0.95`, 90% is `0.90`, 99% is `0.99`. |
| `<n>` | The sample size the slot gives. |

:::warn conf.level takes a decimal
`conf.level=95` is an error: `t.test` wants a number between 0 and 1. Type `conf.level=0.95`.
:::

## The slot says, you type, you write

| The slot says | You type | You write |
|---|---|---|
| Load the data; how many? | `d <- read.csv("<data>.csv")`, `nrow(d)` | "The file holds 800 phones." |
| QQ plot; can a t interval be used? | `qqnorm`, `qqline` | the condition sentence for the shape (below) |
| A 95% (or other) interval with `t.test` | `t.test(d$<column>, conf.level=<level>)$conf.int` | the sentence: level, the mean of what, both limits, unit |
| Do not use `t.test` | `mean`, `sd`, `qt(1 - alpha/2, df=n-1)`, the two limits | n, $\bar{X}$, s, t, and the interval |
| Repeat at another level; which is wider? | the same line with the new `conf.level` | "The 99% interval is wider: a higher level needs a longer arm." |
| One interval per group; overlap? | `filter(...)` per group, `t.test` each | the overlap verdict (below) |
| One random sample of size n | `sample(d$<column>, <n>)`, `t.test` | the interval; it differs on every run |
| Does it contain $\mu$? | `mu <- mean(d$<column>)` | "Yes: 11.38 lies between …" or "No: …" |
| 1000 samples; frequency table | the loop, `table(hit)` | "About 950 of 1000 contain $\mu$, as 95% confidence expects." |
| A sentence with inline code | the chunk, then the sentence in the text | the sentence with each limit as inline r code |

## The answer bank: every shape of data

### The condition sentence

Read two facts: the shape in the QQ plot, and n. **The t interval needs X normal, or n of 30 or more.**

```diagram
{"type": "grid", "title": "The condition, for every shape of data", "nodes": [{"id": "h0", "label": "case", "row": 0, "col": 0}, {"id": "h1", "label": "QQ plot", "row": 0, "col": 1}, {"id": "h2", "label": "n", "row": 0, "col": 2}, {"id": "h3", "label": "t interval?", "row": 0, "col": 3}, {"id": "a0", "label": "normal", "row": 1, "col": 0}, {"id": "a1", "label": "points on the line", "row": 1, "col": 1}, {"id": "a2", "label": "any n", "row": 1, "col": 2}, {"id": "a3", "label": "valid", "row": 1, "col": 3}, {"id": "b0", "label": "skewed, large n", "row": 2, "col": 0}, {"id": "b1", "label": "an end bends away", "row": 2, "col": 1}, {"id": "b2", "label": "30 or more", "row": 2, "col": 2}, {"id": "b3", "label": "valid", "row": 2, "col": 3}, {"id": "c0", "label": "skewed, small n", "row": 3, "col": 0}, {"id": "c1", "label": "an end bends away", "row": 3, "col": 1}, {"id": "c2", "label": "under 30", "row": 3, "col": 2}, {"id": "c3", "label": "not justified", "row": 3, "col": 3}], "hi": ["c3"], "caption": "Only the last row fails: X is not normal AND n is under 30."}
```

- **Normal, any n.** "The points of the QQ plot follow the line, so X is approximately normal. The t interval is valid for any n."
- **Skewed, n of 30 or more.** "The QQ plot bends up at the right end, so X is right skewed, not normal. But n = 1500 is 30 or more, so the t interval is valid."
- **Skewed, n under 30.** "X is right skewed and n = 12 is under 30, so the condition fails. The t interval is not justified for this sample."

If the slot still asks for the interval in the last case, build it, then add the sentence above. R prints numbers whether or not the condition holds.

### The width sentence

- **Higher level, longer arm.** "The 99% interval is wider than the 95% interval, because a higher confidence level needs a larger critical value."
- **Larger n, shorter arm.** "The interval from n = 40 is narrower than from n = 10, because the width of the pile is $s/\sqrt{n}$."

### The overlap sentence

These are the lab's words, with the names swapped.

- **No overlap.** "Since the confidence intervals for the mean travel time do not overlap for Car and Bus, we find a significant difference between the mean travel times of Car and Bus commuters."
- **Overlap.** "The two intervals overlap, so we find no significant difference between the two means."

### The loop sentence

- **Condition holds.** "μ was in about 950 of the 1000 intervals, which agrees with 95% confidence."
- **Strong skew, small n.** "μ was in only about 910 of the 1000 intervals, fewer than the 950 that 95% promises, because X is strongly skewed and n is under 30."

## Key: battery.csv, a bell

800 phones. X is the battery life of one phone, in hours.

- `<data>` = `battery`, `<column>` = `hours`, `<group column>` = `os` with `"Android"` and `"iOS"`.

**Q1.** `nrow(d)` prints 800.

> The file holds 800 phones.

**Q2.** On screen: the points follow the line from end to end.

> The points of the QQ plot follow the line, so X is approximately normal. The t interval is valid; n = 800 is also 30 or more.

**Q3a.** `c.int` prints:

```text
[1] 11.25255 11.50220
attr(,"conf.level")
[1] 0.95
```

> We are 95% confident that the mean battery life of a phone is between 11.25 hours and 11.50 hours.

`round(c.int[[2]], 2)` prints 11.5: R drops the trailing zero. Both are the same number.

**Q3b.** At 99% the limits are 11.21318 and 11.54157.

> We are 99% confident that the mean battery life is between 11.21 hours and 11.54 hours. The 99% interval is wider (0.33 hours against 0.25 hours), because a higher confidence level needs a larger critical value.

**Q4.** The formula's pieces:

- $n = 800$, the phones.
- $\bar{X} = 11.3774$ hours, `mean(x)`.
- $s = 1.798672$ hours, `sd(x)`.
- $t_{\alpha/2} = 1.962937$, `qt(0.975, df=799)`.

$$\underbrace{11.3774}_{\bar{X}} \pm \underbrace{1.962937}_{t_{\alpha/2}} \cdot \dfrac{\underbrace{1.798672}_{s}}{\underbrace{\sqrt{800}}_{\sqrt{n}}} = \mathbf{11.25} \text{ to } \mathbf{11.50} \text{ hours}$$

> The same interval as Q3a: 11.25 hours to 11.50 hours.

**Q5.** Android: 11.18743 to 11.52512. iOS: 11.21780 to 11.59011.

> We are 95% confident that the mean battery life of Android phones is between 11.19 and 11.53 hours, and of iOS phones between 11.22 and 11.59 hours. The intervals overlap, so we find no significant difference between the mean battery lives of Android and iOS phones.

**Q6.** A random sample: no fixed key. Check your own run instead.

- $\mu$ = `mean(d$hours)` = 11.3774 hours.
- `mean(x.sample)` sits exactly in the middle of your interval.
- The interval is around 2.5 hours wide, a little more or less each run, because each sample has its own s.
- About 19 runs in 20 give YES.

> Write your own limits, then "Yes: μ = 11.38 hours lies inside the interval" or "No: it lies outside".

**Q7.** Your count differs on every run. Most runs land between about 938 and 965 TRUE.

> μ was in about 950 of the 1000 intervals, which agrees with 95% confidence.

**Q8.** In the text, after the Q3a chunk:

```markdown
We are 95% confident that the mean battery life is between `r lim.low` hours and `r lim.high` hours.
```

:::info R syntax
| Code | What it does |
|---|---|
| `r lim.low` between backticks | Inline code: the Preview prints the value of `lim.low`, 11.25. |
| `r lim.high` between backticks | Prints the value of `lim.high`, 11.5. |

**Left to right**

- the sentence: "Write the words, and in place of each code span print the value (`r`) of lim.low and lim.high."

**Right to left**, the order R runs it

- the sentence: "Look up each name in the session, turn its value into text, drop it into the words."
:::

## Key: commute.csv, skewed but large

1500 students. X is the travel time of one student, in minutes.

- `<data>` = `commute`, `<column>` = `minutes`, `<group column>` = `mode` with `"Bus"`, `"Car"` and `"SkyTrain"`.

**Q1.** `nrow(d)` prints 1500; `names(d)` prints `"minutes" "mode" "campus"`.

**Q2.** On screen: the left end lies flat above the line, the right end curves up far above it.

> No. The QQ plot bends up at the right end, so X is right skewed, not normal. But n = 1500 is 30 or more, so the t interval is still valid.

**Q3.** At 90% the limits are 31.08759 and 32.63947.

> We are 90% confident that the mean travel time to campus is between 31.09 minutes and 32.64 minutes.

**Q4.** The formula's pieces:

- $n = 1500$, the students.
- $\bar{X} = 31.86353$ minutes.
- $s = 18.25901$ minutes.
- $t_{\alpha/2} = 1.645871$, `qt(0.95, df=1499)`: for 90%, $\alpha = 0.10$ and $1 - \alpha/2 = 0.95$.

$$\underbrace{31.86353}_{\bar{X}} \pm \underbrace{1.645871}_{t_{\alpha/2}} \cdot \dfrac{\underbrace{18.25901}_{s}}{\underbrace{\sqrt{1500}}_{\sqrt{n}}} = \mathbf{31.09} \text{ to } \mathbf{32.64} \text{ minutes}$$

**Q5.** Three intervals at 95%:

| mode | n | lower | upper |
|---|---|---|---|
| Bus | 641 | 31.62829 | 34.52085 |
| Car | 354 | 27.96690 | 31.17322 |
| SkyTrain | 505 | 30.23041 | 33.63770 |

Car ends at 31.17. Bus starts at 31.63. **Those two arms do not touch.**

> Car: 27.97 to 31.17 minutes; Bus: 31.63 to 34.52 minutes; SkyTrain: 30.23 to 33.64 minutes. The Car and Bus intervals do not overlap, so we find a significant difference between the mean travel times of Car and Bus commuters. SkyTrain overlaps both, so it shows no significant difference from either.

**Q6.** A random sample of 40: no fixed key.

- $\mu$ = `mean(d$minutes)` = 31.86353 minutes.
- Your interval is centred on `mean(x.sample)` and is around 11 to 12 minutes wide, varying from run to run.

> X is right skewed, but n = 40 is 30 or more, so the t interval is valid. Then your limits, and whether 31.86 lies inside.

**Q7.** Your count differs on every run. Most runs land between about 928 and 957 TRUE, centred near 943.

> μ was in about 940 of the 1000 intervals, close to the 950 that 95% confidence expects. The skew pulls the count a little below 950 even at n = 40.

**Q8.** Car at 99%: 27.45896 to 31.68115.

`interpret.conf.int(filter(d, mode=="Car")$minutes, "Car travel time", "minutes", 0.99)` returns:

> We are 99% confident that the mean value of Car travel time is between 27.46 minutes and 31.68 minutes.

The function's code is in [the sentence lesson](#/math3042-q10/r-sentence-in-notebook). The words in `var` are yours; any clear name works.

## Key: wait.csv, strongly skewed

2000 support requests. X is the waiting time of one request, in seconds.

- `<data>` = `wait`, `<column>` = `seconds`, `<group column>` = `tier` with `"Free"` and `"Paid"`, then `queue` with `"Phone"`.

**Q1.** `nrow(d)` prints 2000.

**Q2.** On screen: the points start flat at the left and curve up steeply at the right, far above the line.

> No. The QQ plot curves up steeply at the right end, so X is strongly right skewed. But n = 2000 is 30 or more, so the t interval for all 2000 requests is valid.

**Q3a.** The limits are 38.47908 and 41.91552.

> We are 95% confident that the mean waiting time of a support request is between 38.48 seconds and 41.92 seconds.

**Q3b.** Free: 38.55005 to 42.60708 ($n = 1479$). Paid: 35.88945 to 42.34050 ($n = 521$).

> Free: 38.55 to 42.61 seconds; Paid: 35.89 to 42.34 seconds. The intervals overlap, so we find no significant difference between the mean waiting times of Free and Paid requests.

**Q4.** Phone requests at 99%:

- $n = 771$, the Phone requests.
- $\bar{X} = 41.31427$ seconds.
- $s = 40.79644$ seconds.
- $t_{\alpha/2} = 2.582229$, `qt(0.995, df=770)`: for 99%, $\alpha = 0.01$ and $1 - \alpha/2 = 0.995$.

$$\underbrace{41.31427}_{\bar{X}} \pm \underbrace{2.582229}_{t_{\alpha/2}} \cdot \dfrac{\underbrace{40.79644}_{s}}{\underbrace{\sqrt{771}}_{\sqrt{n}}} = \mathbf{37.52} \text{ to } \mathbf{45.11} \text{ seconds}$$

> We are 99% confident that the mean waiting time of Phone requests is between 37.52 seconds and 45.11 seconds.

**Q5.** No key for the numbers; the verdict is fixed.

> No. X is strongly right skewed and n = 12 is under 30, so the condition fails: a t interval is not justified for this sample.

**Q6.** Your counts differ on every run.

- $n = 12$: about 910 TRUE, most runs between about 891 and 928.
- $n = 40$: about 934 TRUE, most runs between about 918 and 949.

> No. With n = 12, μ was in only about 910 of the 1000 intervals, well under the 950 that 95% promises: the condition fails. With n = 40 the count rises to about 930 to 940, closer to 950. A strong skew needs a large n.

**Q7.** The 99% interval for Phone requests, with `t.test`, then `attr`, `paste0` and `cat`:

> We are 99% confident that the mean waiting time of Phone requests is between 37.52 and 45.11 seconds.

`attr(c.int, "conf.level")` gives 0.99, and `100*conf.level` gives the 99 in the sentence.

## Check yourself on new files

A new file, `printer.csv`, holds the pages printed per job at a campus print shop. `head(d)` shows three columns: `pages` (12, 3, 40, 7, …), `dept` ("Admin", "Lab") and `colour` ("Yes", "No").

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\overline{X} - E < \mu < \overline{X} + E$, with $E = t_{\alpha/2} \cdot s/\sqrt{n}$: $\sigma$ unknown, X normal or $n > 30$, df $= n - 1$.

**Not on the sheet, so know it:**

- $\alpha = 1 - $ confidence level; the t table's column is $\alpha$, the row is df $= n - 1$.
- The interval's centre is $\bar{X}$; half its width is E.
:::

```quiz
[
  {"q": "Which line gives the 90% confidence interval for the mean pages per job?", "options": ["`t.test(d$pages, conf.level=90)$conf.int`", "`t.test(d$dept, conf.level=0.90)$conf.int`", "`t.test(d$pages, conf.level=0.90)$conf.int`", "`t.test(mean(d$pages), conf.level=0.90)$conf.int`"], "answer": 2, "explain": "`pages` is the number column, so it is X. The level goes in as a decimal, 0.90. `dept` is a word column: it cannot be averaged. `t.test` needs the data, not one mean: from a single number it cannot find s."},
  {"type": "numeric", "q": "A COMP lab file holds 25 build times, in seconds, and its QQ plot follows the line. R prints `mean` 48.2, `sd` 6.5 and `nrow` 25. Find the lower limit of the 95% interval, to 2 decimals.", "answer": 45.52, "tolerance": 0.006, "unit": "s", "explain": "$n = 25$ build times, $\\bar{X} = 48.2$ s their mean, $s = 6.5$ s their standard deviation. df = n − 1 = 24, column 0.05 → 2.0639; R's `qt(0.975, df=24)` is 2.063899. $$E = \\underbrace{2.0639}_{t_{\\alpha/2}} \\cdot \\dfrac{\\underbrace{6.5}_{s}}{\\underbrace{\\sqrt{25}}_{\\sqrt{n}}} = 2.0639 \\times 1.3 = 2.68$$ $$\\underbrace{48.2}_{\\bar{X}} - \\underbrace{2.68}_{E} = \\mathbf{45.52}$$"},
  {"type": "numeric", "q": "The same build times. Find the upper limit, to 2 decimals.", "answer": 50.88, "tolerance": 0.006, "unit": "s", "explain": "The same arm, added on the other side. $$\\underbrace{48.2}_{\\bar{X}} + \\underbrace{2.68}_{E} = \\mathbf{50.88}$$"},
  {"type": "numeric", "q": "A notebook prints `[1] 21.84467 25.03533` for `t.test(d$pages)$conf.int`. What is the sample mean, to 2 decimals?", "answer": 23.44, "tolerance": 0.006, "explain": "The arm reaches equally far on each side of $\\bar{X}$, so the mean is the midpoint. $$\\bar{X} = \\dfrac{\\underbrace{21.84467}_{\\text{lower}} + \\underbrace{25.03533}_{\\text{upper}}}{2} = \\mathbf{23.44}$$"},
  {"type": "numeric", "q": "The same printout. What is the margin of error E, to 2 decimals?", "answer": 1.6, "tolerance": 0.006, "explain": "E is half the width. $$E = \\dfrac{\\underbrace{25.03533}_{\\text{upper}} - \\underbrace{21.84467}_{\\text{lower}}}{2} = \\mathbf{1.60}$$ Unrounded it is 1.59533."},
  {"q": "Admin jobs give 12.41 to 14.06 pages; Lab jobs give 14.52 to 16.30 pages, both at 95%. What do you write?", "options": ["The intervals overlap, so there is no significant difference", "The intervals do not overlap, so there is a significant difference between the mean pages of Admin and Lab jobs", "Lab jobs print more pages in every job", "Nothing can be said without the two sample sizes"], "answer": 1, "explain": "Admin's arm ends at 14.06; Lab's starts at 14.52. The arms do not touch. In the lab's words, that is a significant difference between the two means. It says nothing about every single job."},
  {"q": "A slot asks for a 95% interval from a random sample of 15 jobs. The QQ plot of `pages` bends up steeply at the right end. What do you write about the condition?", "options": ["Valid: R printed an interval", "Valid: the whole file has more than 30 rows", "Valid: a 95% level is always safe", "Not justified: X is right skewed and n = 15 is under 30"], "answer": 3, "explain": "The t interval needs X normal or n of 30 or more. Here X is skewed, and this sample's n is 15. The file's row count does not count: the interval is built from 15 values. R prints numbers either way."},
  {"type": "tf", "q": "The coverage loop on a strongly skewed file with n = 8 prints close to 950 TRUE out of 1000, because the level is 95%.", "answer": false, "explain": "The 95% promise needs the condition. With a strong skew and n = 8, the count falls clearly short of 950, as the wait.csv key shows at n = 12: about 910."},
  {"type": "fill", "q": "Keep the Lab rows. Type the group's name as R needs it, with its quotes.", "code": "lab.pages <- filter(d, dept==___)$pages", "answer": ["\"Lab\"", "'Lab'"], "explain": "A word value goes in quotes, spelled exactly as `head(d)` shows it: `\"Lab\"`. Without quotes R looks for an object named Lab."}
]
```
