---
title: "The conclusion with its numbers: inline r code, paste0, and a small function"
minutes: 12
---
<!-- facts: none; the cats intervals, the paste0 block, interpret.conf.int and its printed sentences are Lab 10 Task 3 and Task 4, quoted exactly; the quote-versus-evaluate lines and include=FALSE are the Quiz 8 Part 2 instructions; the help desk printout and its rounded limits are new and checked in w5/check.py -->
Every interval answer ends with one sentence. In RStudio the two numbers in that sentence can come straight from R, so they are never mistyped.

## The sentence is the arm, said out loud

Start from the picture. **The orange arm** is the margin of error E. It reaches out from **the blue dot**, the sample mean $\bar{X}$ (say "X-bar"). Its two ends are the lower and upper limits.

The sentence lays that arm on the number line in words. **It names the confidence level, the mean of what, the two limits, and the unit.**

For example, the lab's sentence for female cats: *We are 95% confident that the mean body weight of female cats is between 2.28 kg and 2.44 kg.*

```diagram
{"type": "flow", "title": "From t.test to the sentence", "nodes": [{"id": "t", "label": "t.test(...)$conf.int", "sub": "two limits"}, {"id": "r", "label": "round(..., 2)", "sub": "lim.low, lim.high"}, {"id": "a", "label": "type them", "sub": "way 1"}, {"id": "b", "label": "inline r code", "sub": "way 2"}, {"id": "c", "label": "paste0 + cat", "sub": "way 3"}], "edges": [{"from": "t", "to": "r"}, {"from": "r", "to": "a"}, {"from": "r", "to": "b"}, {"from": "r", "to": "c"}], "hi": ["r"], "caption": "Every way starts from the same two rounded limits."}
```

## Way 1: read the printout, type the numbers

The lab's cats data hold the body weight, in kg, of 47 female and 97 male cats. The data set `cats` comes with the `MASS` package. `filter` comes with `mosaic`, which the setup chunk loads.

```r
library(MASS)
data(cats)
f.cats <- filter(cats, Sex=="F")
t.test(f.cats$Bwt)$conf.int
```

```text
[1] 2.279129 2.440020
attr(,"conf.level")
[1] 0.95
```

:::info R syntax
| Code | What it does |
|---|---|
| `library(MASS)`, `data(cats)` | Loads the `MASS` package, then its data frame `cats`. |
| `filter(cats, Sex=="F")` | Keeps only the rows whose `Sex` column equals `"F"`. `==` tests equality; one `=` would not. |
| `f.cats <- …` | Stores those rows as `f.cats`. |
| `t.test(f.cats$Bwt)` | Builds a 95% interval from the `Bwt` column; 0.95 is the default level. |
| `$conf.int` | Keeps only the two limits. |
| printed `[1]` | The position of the first value on that printed line. |
| printed `attr(,"conf.level")` | A label stored with the limits: the level they were built at. |

**Left to right**

- `library(MASS)`, `data(cats)`: "Load the package (`library`) MASS, then the data set (`data`) cats."
- `f.cats <- filter(cats, Sex=="F")`: "Store under f.cats (`f.cats <-`) the rows (`filter`) of cats whose Sex equals (`==`) F."
- `t.test(f.cats$Bwt)$conf.int`: "The limits (`$conf.int`) of the interval (`t.test`) for the body weights (`$Bwt`) of f.cats."

**Right to left**, the order R runs it

- `library(MASS)`, `data(cats)`: "Attach the package, load the data."
- `f.cats <- filter(cats, Sex=="F")`: "Test each row's Sex (`==`), keep the matches (`filter`), store them (`<-`)."
- `t.test(f.cats$Bwt)$conf.int`: "Pull out the column (`$Bwt`), build the interval (`t.test`), keep the limits (`$conf.int`), print them."
:::

Round each limit to 2 decimals and type the sentence: 2.28 kg and 2.44 kg. More on groups is in [one interval per group](#/math3042-q10/r-groups-and-overlap).

**Typed numbers go stale.** If the slot draws a random sample, every run prints new limits, and the typed sentence no longer matches the code above it.

## Way 2: inline r code in the notebook text

A notebook has two kinds of blocks: code chunks, and text. The text can hold code in two ways. These two lines are from a past quiz's instructions:

```markdown
You can quote code, like this: `sqrt(10)`
You can evaluate code, like this: `r sqrt(10)`
```

:::info R syntax
| Code | What it does |
|---|---|
| `sqrt(10)` between backticks, in text | Backticks alone quote code: the Preview shows the characters sqrt(10) in code font. Nothing runs. |
| `r sqrt(10)` between backticks, in text | Backticks with `r` and a space first evaluate code: the Preview shows the result, 3.1622777, in place of the code. |
| `sqrt(10)` | The square root of 10. |

**Left to right**

- `sqrt(10)` in backticks: "Show the code (backticks) sqrt(10) as it is."
- `r sqrt(10)` in backticks: "Run in R (`r`) the square root (`sqrt`) of 10, and show the answer."

**Right to left**, the order R runs it

- `sqrt(10)` in backticks: "Nothing runs; print the characters."
- `r sqrt(10)` in backticks: "Take 10, take its root (`sqrt`), put the number into the sentence."
:::

**A backtick, the letter r and a space turn a code span into its value.** Just like a mail-merge letter: the template says "Dear NAME", and the printed letter says "Dear Priya".

Now the sentence. One chunk makes the two limits; the text quotes them.

```r
c.int <- t.test(f.cats$Bwt)$conf.int
lim.low <- round(c.int[[1]], 2)
lim.high <- round(c.int[[2]], 2)
```

:::info R syntax
| Code | What it does |
|---|---|
| `c.int <- t.test(f.cats$Bwt)$conf.int` | Stores the two limits as `c.int`. |
| `c.int[[1]]`, `c.int[[2]]` | `[[ ]]` takes one element by position: the lower limit, then the upper. |
| `round(…, 2)` | Rounds `x` to `digits` = 2 decimal places. |
| `lim.low <- …`, `lim.high <- …` | Store the rounded limits under two names the text can use. |

**Left to right**

- `c.int <- t.test(f.cats$Bwt)$conf.int`: "Store under c.int (`c.int <-`) the limits (`$conf.int`) of the interval (`t.test`) for the female body weights."
- `lim.low <- round(c.int[[1]], 2)`: "Store under lim.low (`lim.low <-`) the first limit (`[[1]]`) rounded (`round`) to 2 decimals."
- `lim.high <- round(c.int[[2]], 2)`: "Store under lim.high the second limit (`[[2]]`) rounded to 2 decimals."

**Right to left**, the order R runs it

- `c.int <- t.test(f.cats$Bwt)$conf.int`: "Build the interval, keep its limits, store them."
- `lim.low <- round(c.int[[1]], 2)`: "Take element 1 (`[[1]]`), round it (`round`), store it (`<-`)."
- `lim.high <- round(c.int[[2]], 2)`: "Take element 2 (`[[2]]`), round it, store it."
:::

```markdown
We are 95% confident that the mean body weight of female cats is between `r lim.low` kg and `r lim.high` kg.
```

:::info R syntax
| Code | What it does |
|---|---|
| `r lim.low` between backticks | Replaced in the Preview by the value stored in `lim.low`: 2.28. |
| `r lim.high` between backticks | Replaced by the value stored in `lim.high`: 2.44. |

**Left to right**

- the sentence: "Write the words, and in place of each code span print the value (`r`) of lim.low and of lim.high."

**Right to left**, the order R runs it

- the sentence: "Look up lim.low and lim.high in the session, turn each into text, drop them into the words."
:::

The Preview reads: *We are 95% confident that the mean body weight of female cats is between 2.28 kg and 2.44 kg.*

**Run the chunk first.** Inline code can only print a name that already exists. A past quiz said it plainly: look at the notebook Preview after running the chunk.

### include=FALSE hides the code, not the result

The braces after a chunk's three backticks are its header. `{r}` shows the code and its output. `{r, include=FALSE}` still runs the code, but hides both from the finished page.

So the two settings work together. The chunk runs hidden; the sentence shows its numbers.

:::warn Do what the quiz's first lines say
One past Part 2 said *hide your code using include=FALSE unless indicated otherwise*, with every result written through inline code. The next said *show all your code using include=TRUE*. Read the top of the notebook and follow it.
:::

## Way 3: paste0 builds the sentence in a chunk

The lab's third way builds the whole sentence inside R. It also reads the level from the interval itself.

**`attr(c.int, "conf.level")` reads the label stored with the limits: 0.99 here.** For example, it is the `attr(,"conf.level")` line in the printout above, pulled out as a number.

```r
c.int <- t.test( filter(cats, Sex=="F")$Bwt,
                 conf.level=0.99)$conf.int

lim.low <- round(c.int[[1]], 2)
lim.high <- round(c.int[[2]], 2)
conf.level <- attr( c.int, "conf.level")

cat(paste0("We are ", 100*conf.level, "% confident that the mean body weight of female cats is between ", lim.low, " and ", lim.high," kilograms."))
```

```text
We are 99% confident that the mean body weight of female cats is between 2.25 and 2.47 kilograms.
```

:::info R syntax
| Code | What it does |
|---|---|
| `t.test( filter(cats, Sex=="F")$Bwt, conf.level=0.99)` | The 99% interval for the female body weights; the call runs over two lines. |
| `attr( c.int, "conf.level")` | Reads the attribute named `"conf.level"` stored on `c.int`: 0.99. |
| `conf.level <- …` | Stores it. The name matches the argument's name; that is only a choice. |
| `100*conf.level` | `*` multiplies: 99, so the sentence says 99%, not 0.99%. |
| `paste0(…)` | Joins its pieces into one string with nothing between them, so each space must sit inside the quotes. |
| `cat(…)` | Prints the string as plain text: no `[1]`, no quotes. |

**Left to right**

- `c.int <- t.test(…)$conf.int`: "Store under c.int the limits (`$conf.int`) of the 99% interval (`t.test`, `conf.level=0.99`) for the female rows' (`filter`, `Sex=="F"`) body weights (`$Bwt`)."
- `lim.low <- …`, `lim.high <- …`: "Store each limit (`[[1]]`, `[[2]]`) rounded to 2 decimals (`round`)."
- `conf.level <- attr( c.int, "conf.level")`: "Store under conf.level (`conf.level <-`) the label (`attr`) called conf.level on c.int."
- `cat(paste0(…))`: "Print as plain text (`cat`) the join (`paste0`) of the words, the level times 100 (`100*conf.level`), the low limit and the high limit."

**Right to left**, the order R runs it

- `c.int <- t.test(…)$conf.int`: "Keep the female rows, pull out Bwt, build the 99% interval, keep the limits, store them."
- `lim.low <- …`, `lim.high <- …`: "Take each limit, round it, store it."
- `conf.level <- attr( c.int, "conf.level")`: "Read the label off c.int (`attr`), store it."
- `cat(paste0(…))`: "Multiply the level by 100, join every piece into one string (`paste0`), print it bare (`cat`)."
:::

Without `cat`, R prints the string with `[1]` in front and quotes around it. The words are the same.

## A small function, called once per sentence

Four intervals need four sentences. The lab wraps the lines above in a function, so each sentence is one call.

```r
interpret.conf.int <- function(data, var, unit, conf.level=0.95){

  c.int <- t.test( data, conf.level=conf.level)$conf.int

  lim.low <- round(c.int[[1]], 2)
  lim.high <- round(c.int[[2]], 2)
  conf.level <- attr( c.int, "conf.level")

  res <- paste0("We are ", 100*(conf.level), "% confident that",
                " the mean value of ", var, " is between ",
                lim.low, " ", unit, " and ", lim.high," ",
                unit, ".")
  return(res)
}
```

:::info R syntax
| Code | What it does |
|---|---|
| `function(data, var, unit, conf.level=0.95){ … }` | Makes a function with four inputs. `conf.level=0.95` is a default: a call that leaves it out gets 0.95. |
| `interpret.conf.int <- …` | Stores the function under that name. |
| `t.test( data, conf.level=conf.level)` | Left of `=` is `t.test`'s argument name; right of it is the value the caller passed in. |
| `paste0(…)` over three lines | Joins the words, `var`, the limits and `unit` into one sentence. |
| `res <- …`, `return(res)` | Stores the sentence and hands it back to the caller. |

**Left to right**

- `interpret.conf.int <- function(…){ … }`: "Store under interpret.conf.int (`<-`) a function (`function`) of data, var, unit and a level that defaults to 0.95 (`conf.level=0.95`), which builds the interval (`t.test`), rounds its limits (`round`), reads its level (`attr`), joins the sentence (`paste0`) and hands it back (`return`)."

**Right to left**, the order R runs it

- `interpret.conf.int <- function(…){ … }`: "Build the function, store it. Nothing inside runs until it is called; then the lines run top to bottom and `return` hands back the sentence."
:::

```r
c1 <- interpret.conf.int(f.cats$Hwt, "female cat heart weight", "g", 0.99)
```

:::info R syntax
| Code | What it does |
|---|---|
| `interpret.conf.int(f.cats$Hwt, "female cat heart weight", "g", 0.99)` | Fills the inputs in order: `data` = the female heart weights, `var` and `unit` = two strings, `conf.level` = 0.99. |
| `c1 <- …` | Stores the returned sentence as `c1`. |

**Left to right**

- `c1 <- interpret.conf.int(…)`: "Store under c1 (`c1 <-`) the sentence the function (`interpret.conf.int`) builds from the female heart weights (`f.cats$Hwt`), its name, the unit g, at 99% (`0.99`)."

**Right to left**, the order R runs it

- `c1 <- interpret.conf.int(…)`: "Run the function on these four inputs, then store the sentence it returns (`<-`)."
:::

The lab writes the result into its text, through inline code: *Conclusion 1: We are 99% confident that the mean value of female cat heart weight is between 8.67 g and 9.73 g.*

Leave out the last input, and the default steps in. `interpret.conf.int(f.cats$Hwt, "female cat heart weight", "g")` builds the 95% sentence.

## round drops trailing zeros

The same call for male heart weight prints: *We are 99% confident that the mean value of male cat heart weight is between 10.64 g and 12 g.*

The upper limit rounds to 12.00. **`round` returns a number, and R prints a number without its trailing zeros: 12, not 12.00.** For example, `round(9.600753, 2)` prints 9.6, so a pasted sentence says 9.6 g where the typed one says 9.60 g. Both are the same number.

```diagram
{"type": "grid", "title": "Three ways to put the limits in the sentence", "nodes": [{"id": "h0", "label": "way", "row": 0, "col": 0}, {"id": "h1", "label": "written in", "row": 0, "col": 1}, {"id": "h2", "label": "a re-run updates it?", "row": 0, "col": 2}, {"id": "h3", "label": "upper limit shows as", "row": 0, "col": 3}, {"id": "a0", "label": "type it", "row": 1, "col": 0}, {"id": "a1", "label": "the text", "row": 1, "col": 1}, {"id": "a2", "label": "no", "row": 1, "col": 2}, {"id": "a3", "label": "what you type", "row": 1, "col": 3}, {"id": "b0", "label": "inline r code", "row": 2, "col": 0}, {"id": "b1", "label": "the text", "row": 2, "col": 1}, {"id": "b2", "label": "yes", "row": 2, "col": 2}, {"id": "b3", "label": "R's print: 12", "row": 2, "col": 3}, {"id": "c0", "label": "paste0 + cat", "row": 3, "col": 0}, {"id": "c1", "label": "a code chunk", "row": 3, "col": 1}, {"id": "c2", "label": "yes", "row": 3, "col": 2}, {"id": "c3", "label": "R's print: 12", "row": 3, "col": 3}], "hi": ["b0"], "caption": "Inline code keeps the sentence in the text and the numbers tied to the code."}
```

## A help desk printout, three ways

A help desk times its calls. One chunk ends with these lines:

```r
c.int <- t.test(calls, conf.level=0.90)$conf.int
c.int
```

```text
[1] 6.314827 7.902561
attr(,"conf.level")
[1] 0.9
```

:::info R syntax
| Code | What it does |
|---|---|
| `t.test(calls, conf.level=0.90)$conf.int` | The 90% limits for the vector `calls`, call lengths in minutes. |
| `c.int` | Typing a name alone prints it: the limits, then the stored level. |

**Left to right**

- `c.int <- t.test(calls, conf.level=0.90)$conf.int`: "Store under c.int the limits (`$conf.int`) of the 90% interval (`t.test`, `conf.level=0.90`) for calls."
- `c.int`: "Print c.int."

**Right to left**, the order R runs it

- `c.int <- t.test(calls, conf.level=0.90)$conf.int`: "Build the interval, keep the limits, store them."
- `c.int`: "Look up c.int, print it."
:::

- 6.314827, the lower limit in minutes.
- 7.902561, the upper limit in minutes.
- 0.9, the confidence level stored with them.

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\overline{X} - E < \mu < \overline{X} + E$, with $E = t_{\alpha/2} \cdot s/\sqrt{n}$: $\sigma$ unknown, X normal or $n > 30$, df $= n - 1$.

**Not on the sheet, so know it:**

- The sentence: "We are [level]% confident that the mean [what] is between [lower] and [upper] [unit]."
- R prints a rounded number without trailing zeros.
:::

```quiz
[
  {"q": "The chunk goes on with `lim.low <- round(c.int[[1]], 2)`, `lim.high <- round(c.int[[2]], 2)`, `conf.level <- attr(c.int, \"conf.level\")`, then `cat(paste0(\"We are \", 100*conf.level, \"% confident that the mean call length is between \", lim.low, \" and \", lim.high, \" minutes.\"))`. What prints?", "options": ["We are 90% confident that the mean call length is between 6.31 and 7.90 minutes.", "We are 90% confident that the mean call length is between 6.31 and 7.9 minutes.", "We are 0.9% confident that the mean call length is between 6.31 and 7.9 minutes.", "We are90%confident that the mean call length is between6.31and7.9minutes."], "answer": 1, "explain": "`100*conf.level` is $100 \\times 0.9 = 90$. `round(7.902561, 2)` is 7.9: R drops the trailing zero. The spaces sit inside the quoted pieces, so `paste0` joins them cleanly, and `cat` prints with no quotes and no `[1]`."},
  {"q": "In the notebook text you type the sentence below, after running the chunk that makes `lim.low`. What does the Preview show in place of the code span?", "code": "The lower limit is `r lim.low` minutes.", "options": ["The characters r lim.low in code font", "Nothing: inline code needs include=TRUE", "The value of `lim.low`: 6.31", "The whole printout of `c.int`"], "answer": 2, "explain": "A backtick, the letter r and a space make inline code that is evaluated. The Preview prints the value of `lim.low`, the rounded limit 6.31. Without the r, the span is only quoted code."},
  {"type": "tf", "q": "A chunk with the header `{r, include=FALSE}` does not run, so a later inline `r lim.low` in the text fails.", "answer": false, "explain": "`include=FALSE` still runs the chunk. It hides the code and its output from the finished page, and the objects it makes, like `lim.low`, are there for inline code. That is how the past quiz wanted it done."},
  {"q": "You type `paste0(\"between \", 6.31, \" and \", 7.9)` without `cat`. What does R print?", "options": ["between 6.31 and 7.9", "[1] between6.31and7.9", "[1] \"between 6.31 and 7.90\"", "[1] \"between 6.31 and 7.9\""], "answer": 3, "explain": "`paste0` returns one string. Printed on its own, a string shows the `[1]` position marker and its quotes. `cat` would print it bare. The spaces come from inside the quoted pieces."},
  {"q": "Which call to `interpret.conf.int` gives the 95% sentence for the help desk calls, in minutes?", "options": ["`interpret.conf.int(calls, \"call length\", \"minutes\")`", "`interpret.conf.int(\"call length\", calls, \"minutes\")`", "`interpret.conf.int(calls, call length, minutes)`", "`interpret.conf.int(calls, \"call length\", \"minutes\", 95)`"], "answer": 0, "explain": "The inputs go in order: `data`, then `var`, then `unit`. Leaving out the fourth gives the default `conf.level=0.95`. Text must be in quotes. A level of 95 is not 0.95: `t.test` would reject it."}
]
```

```quiz
[
  {"type": "fill", "q": "Type the name that goes in the blank, so the Preview prints the lower limit.", "code": "between `r ___` and `r lim.high` minutes.", "answer": ["lim.low"], "explain": "Inline code prints the value of the name after `r`. `lim.low` holds the rounded lower limit."},
  {"type": "fill", "q": "Type the function that reads the stored confidence level off the interval.", "code": "conf.level <- ___( c.int, \"conf.level\")", "answer": ["attr"], "explain": "`attr(x, which)` reads the attribute named `which` stored on `x`. Here it gives 0.9."},
  {"type": "fill", "q": "Type the default value, so a call without a level builds a 95% interval.", "code": "interpret.conf.int <- function(data, var, unit, conf.level=___){", "answer": ["0.95", ".95"], "explain": "`conf.level=0.95` in the function's header is a default: a call that leaves out the fourth input gets 0.95."},
  {"type": "fill", "q": "Type the function that joins the pieces with nothing between them.", "code": "res <- ___(\"We are \", 100*(conf.level), \"% confident that\", ...)", "answer": ["paste0"], "explain": "`paste0` joins its pieces with no separator. Its cousin `paste` puts a space between pieces."}
]
```

## Remember

- The sentence: level, the mean of what, lower limit, upper limit, unit.
- Way 1: type the rounded limits. They go stale if the sample is random.
- Way 2: inline code in the text. Backticks around `r lim.low` print the value; backticks around `lim.low` only quote it. Run the chunk first.
- `include=FALSE` hides a chunk but still runs it. Follow the quiz's first lines.
- Way 3: `attr(c.int, "conf.level")`, then `cat(paste0(...))`, with the spaces inside the quotes.
- A function with `conf.level=0.95` in its header uses 0.95 when the call leaves it out.
- `round` drops trailing zeros: 12, not 12.00.
