---
title: "One interval per group: pick the rows, then t.test, then compare"
minutes: 10
---
<!-- facts: none; the cats intervals, sentences and overlap verdict are Lab 10's, quoted as printed; every practice number is computed from practice/battery.csv and commute.csv with tq.py in scratchpad/w4/check.py -->
A data set often mixes two groups: female and male cats, bus riders and drivers. You build one interval per group, then lay the two arms side by side.

## Two groups, two arms

Start from the picture. One group gives one blue dot, its sample mean X-bar. Around it sits an orange arm, the margin of error E.

A second group gives a second dot and a second arm, on the same number line.

**If the two arms do not overlap, the two population means differ. If they overlap, these data do not show a difference.** Just like two delivery windows: "2 to 4" and "5 to 7" cannot be the same time; "2 to 4" and "3 to 5" might be.

In R that takes three moves: pick one group's rows, run `t.test` on its column, repeat for the other group.

```diagram
{"type": "flow", "title": "Three moves for two groups", "nodes": [{"id": "d", "label": "cats", "sub": "all 144 rows"}, {"id": "f", "label": "filter Sex == \"F\"", "sub": "47 rows"}, {"id": "m", "label": "filter Sex == \"M\"", "sub": "97 rows"}, {"id": "tf", "label": "t.test on Bwt", "sub": "female arm"}, {"id": "tm", "label": "t.test on Bwt", "sub": "male arm"}, {"id": "c", "label": "compare", "sub": "overlap or not"}], "edges": [{"from": "d", "to": "f"}, {"from": "d", "to": "m"}, {"from": "f", "to": "tf"}, {"from": "m", "to": "tm"}, {"from": "tf", "to": "c"}, {"from": "tm", "to": "c"}], "hi": ["c"], "caption": "Pick the rows, build one arm per group, then put the arms side by side."}
```

## Picking the rows: filter, subset, or square brackets

Lab 10 uses the `cats` data from the `MASS` package: 144 adult cats. Each row is one cat.

- `Sex`, "F" or "M": 47 female and 97 male cats.
- `Bwt`, the body weight, in kg.
- `Hwt`, the heart weight, in g.

```r
library(MASS)
data(cats)
f.cats <- filter(cats, Sex=="F")
m.cats <- filter(cats, Sex=="M")
```

:::info R syntax
| Code | What it does |
|---|---|
| `library(MASS)` | Loads the package that holds `cats`. |
| `data(cats)` | Puts the `cats` data frame in your workspace. |
| `filter(cats, Sex=="F")` | Keeps only the rows of `cats` where the condition is TRUE. `filter` comes with `mosaic`, which the lab's setup chunk loads. |
| `Sex=="F"` | `==` asks "is equal to?" for every row. One `=` would be an argument name, not a test. `"F"` is in quotes because it is text. |
| `f.cats <- …`, `m.cats <- …` | Store each group as its own data frame. |

**Left to right**

- `library(MASS)`: "Load the package (`library`) named MASS."
- `data(cats)`: "Load the data set (`data`) cats."
- `f.cats <- filter(cats, Sex=="F")`: "Store under f.cats (`f.cats <-`) the rows of cats kept (`filter`) where Sex equals (`==`) F."
- `m.cats <- filter(cats, Sex=="M")`: "The same for M, stored under m.cats."

**Right to left**, the order R runs it

- `library(MASS)`: "Find the package, attach it."
- `data(cats)`: "Find cats, load it."
- `f.cats <- filter(cats, Sex=="F")`: "Test every row (`==`), keep the TRUE ones (`filter`), store them (`<-`)."
- `m.cats <- filter(cats, Sex=="M")`: "The same with M."
:::

Then `f.cats$Bwt` is the female body weights alone.

**Base R has two other ways to the same column, and Quiz 8's solutions used the first.** Either one works without `mosaic`.

```r
subset(cats, Sex=="F")$Bwt
cats$Bwt[cats$Sex=="F"]
```

:::info R syntax
| Code | What it does |
|---|---|
| `subset(cats, Sex=="F")` | Base R's row filter: the female rows, as a data frame. |
| `…$Bwt` | `$` then takes the column `Bwt` of those rows. |
| `cats$Sex=="F"` | A TRUE or FALSE for each of the 144 cats. |
| `cats$Bwt[…]` | `[ ]` with TRUE/FALSE keeps the body weights where the test is TRUE. |

**Left to right**

- `subset(cats, Sex=="F")$Bwt`: "The body weights (`$Bwt`) of the rows of cats kept (`subset`) where Sex equals F (`Sex=="F"`)."
- `cats$Bwt[cats$Sex=="F"]`: "The body weights of cats (`cats$Bwt`) at the places (`[ ]`) where Sex equals F (`cats$Sex=="F"`)."

**Right to left**, the order R runs it

- `subset(cats, Sex=="F")$Bwt`: "Test each row, keep the female rows (`subset`), take the Bwt column (`$`)."
- `cats$Bwt[cats$Sex=="F"]`: "Build the TRUE/FALSE list (`==`), use it to pick from the Bwt column (`[ ]`)."
:::

Both give the same 47 numbers as `f.cats$Bwt`. For a CSV the moves are the same, with the file's own column names.

## Is the condition met? Count, or look at a QQ plot

The arm rule needs X normal, or n of 30 or more. **Check each group on its own: its own n, its own shape.**

```r
nrow(f.cats)
length(m.cats$Bwt)
qqnorm(f.cats$Bwt)
qqline(f.cats$Bwt, lty="dashed", col="red")
```

:::info R syntax
| Code | What it does |
|---|---|
| `nrow(f.cats)` | The number of rows of the data frame: 47 female cats. |
| `length(m.cats$Bwt)` | The number of values in one column: 97 male cats. |
| `qqnorm(f.cats$Bwt)` | Draws the QQ plot of the female body weights. |
| `qqline(…, lty="dashed", col="red")` | Adds the straight reference line, dashed (`lty`, the line type) and red (`col`). |

**Left to right**

- `nrow(f.cats)`: "The number of rows (`nrow`) of f.cats."
- `length(m.cats$Bwt)`: "The number of values (`length`) in the Bwt column (`$Bwt`) of m.cats."
- `qqnorm(f.cats$Bwt)`: "The normal QQ plot (`qqnorm`) of the female body weights."
- `qqline(f.cats$Bwt, lty="dashed", col="red")`: "Add the reference line (`qqline`) for the same values, dashed (`lty="dashed"`) and red (`col="red"`)."

**Right to left**, the order R runs it

- `nrow(f.cats)`: "Take f.cats, count its rows, print."
- `length(m.cats$Bwt)`: "Pull out the column (`$`), count it (`length`), print."
- `qqnorm(f.cats$Bwt)`: "Pull out the column, sort it against the bell, draw the points."
- `qqline(f.cats$Bwt, lty="dashed", col="red")`: "Fit the line, draw it dashed and red on the same plot."
:::

Both groups are 30 or more, so the lab writes: *these samples are large enough that we don't have to worry about whether they are normally distributed.* For a group under 30, the points must hug the line. Reading the plot is [the QQ plot lesson](#/math3042-q9/qq-plot).

## The four cat intervals, as printed

```r
t.test(f.cats$Bwt)$conf.int
t.test(m.cats$Bwt)$conf.int
t.test(f.cats$Hwt)$conf.int
t.test(m.cats$Hwt)$conf.int
```

```text
[1] 2.279129 2.440020
attr(,"conf.level")
[1] 0.95
[1] 2.805781 2.994219
attr(,"conf.level")
[1] 0.95
[1] 8.803502 9.600753
attr(,"conf.level")
[1] 0.95
[1] 10.81030 11.83506
attr(,"conf.level")
[1] 0.95
```

:::info R syntax
| Code | What it does |
|---|---|
| `t.test(f.cats$Bwt)` | The 95% interval for the female body weights: the default level. |
| `…$conf.int` | Keeps only the interval part, so the long report does not print. |
| Four lines | The same call for each group and each column. |
| `[1]` in the output | The position of the first value on that printed line. |
| `attr(,"conf.level")` | R says a label is attached: the level the interval was built at. |

**Left to right**

- `t.test(f.cats$Bwt)$conf.int`, and the three like it: "The interval part (`$conf.int`) of the t procedure (`t.test`) on one group's column (`f.cats$Bwt`)."

**Right to left**, the order R runs it

- `t.test(f.cats$Bwt)$conf.int`, and the three like it: "Pull out the column (`$Bwt`), build the interval (`t.test`), keep its interval part (`$conf.int`), print it with its label."
:::

**Each result is two numbers, the limits, plus a label: `attr(,"conf.level")` and the level under it.** The 0.95 is not a third limit. Just like a price tag stuck to a box: it describes the box, it is not inside it.

Each pair is one arm. The lab's sentences, with units and 2 decimals:

- *We are 95% confident that the mean body weight of female cats is between 2.28 kg and 2.44 kg.*
- *We are 95% confident that the mean body weight of male cats is between 2.81 kg and 2.99 kg.*
- *We are 95% confident that the mean heart weight of female cats is between 8.80 g and 9.60 g.*
- *We are 95% confident that the mean heart weight of male cats is between 10.81 g and 11.84 g.*

## The overlap verdict

Lay each pair of arms on one number line.

```diagram
{"type": "grid", "title": "Cats: the arms do not overlap, in either column", "nodes": [{"id": "h0", "label": "column", "row": 0, "col": 0}, {"id": "h1", "label": "female arm", "row": 0, "col": 1}, {"id": "h2", "label": "male arm", "row": 0, "col": 2}, {"id": "h3", "label": "gap", "row": 0, "col": 3}, {"id": "h4", "label": "verdict", "row": 0, "col": 4}, {"id": "a0", "label": "body weight", "row": 1, "col": 0}, {"id": "a1", "label": "2.28 to 2.44 kg", "row": 1, "col": 1}, {"id": "a2", "label": "2.81 to 2.99 kg", "row": 1, "col": 2}, {"id": "a3", "label": "2.44 < 2.81", "row": 1, "col": 3}, {"id": "a4", "label": "means differ", "row": 1, "col": 4}, {"id": "b0", "label": "heart weight", "row": 2, "col": 0}, {"id": "b1", "label": "8.80 to 9.60 g", "row": 2, "col": 1}, {"id": "b2", "label": "10.81 to 11.84 g", "row": 2, "col": 2}, {"id": "b3", "label": "9.60 < 10.81", "row": 2, "col": 3}, {"id": "b4", "label": "means differ", "row": 2, "col": 4}], "hi": ["a3", "b3"], "caption": "Compare the top of the lower arm with the bottom of the higher arm."}
```

The female arm ends at 2.44 kg. The male arm starts at 2.81 kg. There is a gap.

The lab's verdict: *Since the confidence intervals for mean body weight do not overlap for female and male cats, we find a significant difference between the mean body weights of female and male cats.* The heart weights have a gap too, so the same holds.

:::tip Gap: the means differ. Overlap: no difference shown
Check one thing: is the upper limit of the lower arm below the lower limit of the higher arm? Overlapping arms do not prove the means are equal; these data just cannot tell them apart.
:::

**A higher level makes both arms longer, so a narrow gap at 95% can close at 99%.** Always say the level with the verdict.

## A random sample from a group: sample

Some slots ask for a sample of size n from a group first, as the lab did with the race times.

```r
f.sample <- sample(f.cats$Bwt, 20)
t.test(f.sample)$conf.int
```

:::info R syntax
| Code | What it does |
|---|---|
| `sample(f.cats$Bwt, 20)` | Picks `size` = 20 values at random from `x`, the female body weights, without replacement. |
| `t.test(f.sample)$conf.int` | The 95% interval from those 20 values only. |

**Left to right**

- `f.sample <- sample(f.cats$Bwt, 20)`: "Store under f.sample (`f.sample <-`) a random pick (`sample`) of 20 female body weights."
- `t.test(f.sample)$conf.int`: "The interval part (`$conf.int`) of the t procedure (`t.test`) on the sample."

**Right to left**, the order R runs it

- `f.sample <- sample(f.cats$Bwt, 20)`: "Pull out the column, pick 20 at random (`sample`), store them."
- `t.test(f.sample)$conf.int`: "Build the interval on the 20, keep the limits, print."
:::

**Every run picks different cats, so two people's limits differ, and both are right.** Just like two people each drawing 20 names from the same hat. Write your own run's numbers in your sentence. With n = 20, under 30, the condition then rests on the QQ plot.

## Commuters and phone batteries

Two practice files, the same shape as a Part 2 file:

- [commute.csv](courses/math3042-q10/practice/commute.csv): 1500 trips to campus. `minutes` is the trip time; `mode` is "Bus", "Car" or "SkyTrain"; `campus` is "Burnaby" or "Downtown". The times are right skewed.
- [battery.csv](courses/math3042-q10/practice/battery.csv): 800 phones. `hours` is the battery life; `os` is "Android" or "iOS"; `size` is "Compact" or "Large". The hours follow a bell.

Each file is read with `read.csv` into a data frame `d`. Every group below has more than 300 rows.

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\overline{X} - E < \mu < \overline{X} + E$, with $E = t_{\alpha/2} \cdot s/\sqrt{n}$ : σ unknown, X normal or $n > 30$, $\text{df} = n - 1$.

**Not on the sheet, so know it:**

- One interval per group; check the condition for each group.
- No overlap: the means differ. Overlap: no difference shown.
- Every R function, argument and operator: nothing in RStudio is on the sheet.
:::

```quiz
[
  {"type": "fill", "q": "In `commute.csv`, keep the bus trips' times. Type the value that goes in the blank, with its quotes.", "code": "d <- read.csv(\"commute.csv\")\nbus <- subset(d, mode==___)$minutes", "answer": ["\"Bus\"", "'Bus'"], "explain": "The group label is text, so it goes in quotes and must match the file exactly: `\"Bus\"`. Then `t.test(bus)$conf.int` gives the bus arm."},
  {"q": "`t.test(bus)$conf.int` on the 641 bus trips. What is the lower limit, in minutes? Give 2 decimals.", "type": "numeric", "answer": 31.63, "tolerance": 0.006, "unit": "min", "explain": "R prints `[1] 31.62829 34.52085`. The first number is the lower limit: 31.63 minutes. The bus mean is 33.07457 min, the sample standard deviation 18.64706 min: $$E = \\underbrace{1.963678}_{t_{\\alpha/2},\\ \\text{df} = 640} \\times \\underbrace{0.736515}_{s/\\sqrt{n}} = \\mathbf{1.44628}$$ and $$\\underbrace{33.07457}_{\\bar{X}} - \\underbrace{1.44628}_{E} = \\mathbf{31.63}$$"},
  {"q": "The same for the 354 car trips. What is the upper limit, in minutes? Give 2 decimals.", "type": "numeric", "answer": 31.17, "tolerance": 0.006, "unit": "min", "explain": "R prints `[1] 27.96690 31.17322`. The second number is the upper limit: 31.17 minutes. The car mean is 29.57006 min, the sample standard deviation 15.33695 min: $$E = \\underbrace{1.966707}_{t_{\\alpha/2},\\ \\text{df} = 353} \\times \\underbrace{0.815150}_{s/\\sqrt{n}} = \\mathbf{1.60316}$$ and $$\\underbrace{29.57006}_{\\bar{X}} + \\underbrace{1.60316}_{E} = \\mathbf{31.17}$$"},
  {"q": "At 95%: bus 31.63 to 34.52 min, car 27.97 to 31.17 min. What is the verdict?", "options": ["They overlap: no difference shown", "No overlap: the mean trip times of bus and car differ", "No verdict is possible, because the times are skewed", "The bus mean is inside the car interval"], "answer": 1, "explain": "The car arm ends at 31.17; the bus arm starts at 31.63. There is a gap, so the means differ. Skew does not matter: each group has far more than 30 trips."},
  {"q": "At 99% the same groups give bus 31.17 to 34.98 min and car 27.46 to 31.68 min. What changed?", "options": ["The arms got shorter, so the gap grew", "Nothing: the verdict never depends on the level", "Both arms grew longer, they now overlap, so at 99% no difference is shown", "The sample means changed, because the level changed"], "answer": 2, "explain": "A higher level means a longer orange arm around the same blue dot. The car arm now reaches 31.68, past the bus arm's start at 31.17. They overlap, so at 99% these data do not show a difference. Always state the level with the verdict."},
  {"type": "tf", "q": "In `battery.csv` at 95%, Android gives 11.19 to 11.53 hours and iOS gives 11.22 to 11.59 hours. True or false: these intervals show a difference between the mean battery lives.", "answer": false, "explain": "The Android arm reaches 11.53, past the iOS arm's start at 11.22, so they overlap. These data do not show a difference."},
  {"q": "The commute times are right skewed. Why is a t interval for the car group still valid?", "options": ["Skewed data always give normal intervals", "Because `t.test` corrects for skew", "It is not valid: the times must be normal", "The car group has 354 trips, 30 or more"], "answer": 3, "explain": "The condition is X normal **or** n of 30 or more. `nrow(subset(d, mode==\"Car\"))` is 354, so the method applies even though X is skewed."}
]
```

## Remember

- One group's column: `filter(cats, Sex=="F")$Bwt`, `subset(cats, Sex=="F")$Bwt`, or `cats$Bwt[cats$Sex=="F"]`.
- `==` tests; the label goes in quotes, spelled as in the file.
- Condition per group: `nrow` or `length` of 30 or more, or a straight QQ plot.
- `t.test(x)$conf.int` prints the two limits plus `attr(,"conf.level")`, the level label.
- Gap between the arms: the means differ. Overlap: no difference shown. Say the level.
- `sample(x, n)` differs on every run; write your own numbers.
