---
title: "Everything on Quiz 10 is one arm on a number line"
minutes: 15
---
<!-- facts: none; the age, phone, IQ and strut numbers are the notes' and the practice sheet's, quoted from the OUTLINE's verified numbers; the 90% and 99% arms and the n = 32 arm are computed with tq.py -->
The sample mean. The sample standard deviation. Degrees of freedom. The t table. The margin of error. The confidence interval.

## Six things on one page of notes are one picture

They sit on one page of notes as six separate things. They are not separate. They are one picture: an arm on a number line.

Every question on Quiz 10 asks one thing: **how long must my arm be, when I have to guess the pile's width from my own sample?**

## Quiz 9 ended on a pile and an arm

Take a sample. Boil it down to one average, $\bar{X}$ (say "X-bar"). Drop it on a number line as a blue dot. Here X is one value of the variable, such as one person's IQ.

Repeat many times. The blue dots pile up into a bell. The pink line is the truth, μ, and the pile sits right on it.

The green arrow is the width of the pile: $\sigma/\sqrt{n}$, where σ is the **population standard deviation**. For IQ scores, σ is 15. Average 25 people at a time.

$$\dfrac{\sigma}{\sqrt{n}} = \dfrac{\underbrace{15}_{\sigma \text{, one person}}}{\underbrace{\sqrt{25}}_{\sqrt{n} = 5}} = \mathbf{3}$$

95% of the pile lies within 1.96 widths of the truth. That reach is the orange arm, the **margin of error** E.

$$E = \underbrace{1.96}_{\text{widths for } 95\%} \times \underbrace{3}_{\text{one width}} = \mathbf{5.88}$$

```diagram
{"type": "curve", "title": "Quiz 9's picture: width 3, and 95% within 1.96 widths", "x": [88, 112], "xlabel": "X-bar, the average of 25 IQ scores", "curves": [{"dist": "normal", "mu": 100, "sigma": 3}], "shade": [{"to": 94.12, "tone": "dim"}, {"from": 94.12, "to": 105.88, "label": "95%", "tone": "hl", "labelAt": [97, 0.15]}, {"from": 105.88, "tone": "dim"}], "lines": [{"x": 100, "label": "μ = 100", "full": true, "solid": true, "tone": "red"}], "spans": [{"from": 100, "to": 103, "y": 0.55, "label": "3"}], "ticks": [94.12, 100, 105.88]}
```

A bell centred on 100, shaded from 94.12 to 105.88. Put the arm on your own dot, and 95% of the time it touches the truth. That arm is the **confidence interval**.

## Take σ away, and the arm must grow

Now take one thing away. In real life nobody tells you σ. So nobody tells you the width of the pile.

You must guess it from your own sample. The guess uses s, the **sample standard deviation**: the spread of your own data.

The guessed width is $s/\sqrt{n}$. Just like judging a whole road's traffic from the ten cars you happen to see: sometimes your ten are calm, and your guess comes out too small.

A guess that is too small makes the arm too short, and it misses. **So the arm must be longer, to still touch the truth 95% of the time.**

### Four sample sizes, four arm lengths

Watch the cut-offs. With 3 values they sit far out at 4.3027. As the sample grows, they slide in toward 1.96.

```widget
t-stretch-play
{"dfs": [2, 4, 9, 29], "level": 0.95, "title": "A guessed width needs a longer arm: 4.3027 at df 2, then 2.7765, 2.2622, 2.0452, and 1.96 at the bottom row"}
```

How much longer is printed in one table: the **t table**. Its row is the **degrees of freedom**, df = n − 1: how much data the guess rests on.

```diagram
{"type": "curve", "title": "With a guessed width, the cut-offs move out", "panels": [{"title": "σ known: z, cut at 1.96", "x": [-4.2, 4.2], "curves": [{"dist": "normal", "mu": 0, "sigma": 1}], "shade": [{"to": -1.96, "label": "2.5%", "tone": "dim"}, {"from": -1.96, "to": 1.96, "label": "95%", "tone": "hl"}, {"from": 1.96, "label": "2.5%", "tone": "dim"}], "ticks": [-1.96, 0, 1.96]}, {"title": "s guessed, n = 8: t, cut at 2.3646", "x": [-4.2, 4.2], "curves": [{"dist": "normal", "mu": 0, "sigma": 1, "dashed": true}, {"dist": "normal", "mu": 0, "sigma": 1.2}], "shade": [{"to": -2.3646, "curve": 1, "label": "2.5%", "tone": "dim"}, {"from": -2.3646, "to": 2.3646, "curve": 1, "label": "95%", "tone": "hl"}, {"from": 2.3646, "curve": 1, "label": "2.5%", "tone": "dim"}], "ticks": [-2.3646, 0, 2.3646]}]}
```

Two sketches. On the left, the bell cut at 1.96. On the right, a lower, wider curve with heavier tails, cut further out at 2.3646. The right-hand curve is a sketch of the t shape, not a curve to read areas from.

## Build one interval from nothing

The notes' opening example: the age of a BCIT student. Eight students give their ages.

- $n = 8$, the students asked.
- $\bar{X} = 21.25$ years, their average age: the blue dot.
- $s = 2.416$ years, the spread of their eight ages.
- 95%, the confidence level.

### One interval built in six lines

Watch the arm grow from the dot. Every number comes from the line before it.

```widget
ci-mean-play
{"n": 8, "xbar": 21.25, "s": 2.416, "level": 0.95, "unit": "years", "what": "age of a BCIT student", "title": "Eight ages give an arm of 2.02 years: from 19.23 to 23.27"}
```

The guessed width first, the green arrow.

$$\dfrac{s}{\sqrt{n}} = \dfrac{\underbrace{2.416}_{s \text{, years}}}{\underbrace{\sqrt{8}}_{2.8284}} = \mathbf{0.8542}$$

The table's row is df = n − 1 = 7. The column for 95% is 0.05. Read df = 7, column 0.05 → 2.3646. That is the purple number, the **critical value**.

## The arm is the purple number times the green arrow

It is not a new rule. It is the same arm, with a guessed width.

**The orange arm equals the purple number times the green arrow.**

$$E = t_{\alpha/2} \cdot \dfrac{s}{\sqrt{n}}$$

- $t_{\alpha/2}$, the purple number: how many guessed widths the arm reaches.
- $s/\sqrt{n}$, the green arrow: the guessed width of the pile.
- E, the orange arm: the margin of error.

$$E = \underbrace{2.3646}_{t \text{, df } 7} \times \underbrace{0.8542}_{s/\sqrt{n}} = \mathbf{2.02} \text{ years}$$

$$\underbrace{21.25}_{\bar{X}} - \underbrace{2.02}_{E} = \mathbf{19.23} \qquad \underbrace{21.25}_{\bar{X}} + \underbrace{2.02}_{E} = \mathbf{23.27}$$

```diagram
{"type": "grid", "title": "The arm laid on the number line", "nodes": [{"id": "h0", "label": "", "row": 0, "col": 0}, {"id": "h1", "label": "lower limit", "row": 0, "col": 1}, {"id": "h2", "label": "your dot", "row": 0, "col": 2}, {"id": "h3", "label": "upper limit", "row": 0, "col": 3}, {"id": "s0", "label": "Symbol", "row": 1, "col": 0}, {"id": "s1", "label": "X̄ − E", "row": 1, "col": 1}, {"id": "s2", "label": "X̄", "row": 1, "col": 2}, {"id": "s3", "label": "X̄ + E", "row": 1, "col": 3}, {"id": "a0", "label": "Age example", "row": 2, "col": 0}, {"id": "a1", "label": "19.23 years", "row": 2, "col": 1}, {"id": "a2", "label": "21.25 years", "row": 2, "col": 2}, {"id": "a3", "label": "23.27 years", "row": 2, "col": 3}], "hi": ["a1", "a3"], "caption": "The arm reaches 2.02 years each side of the dot. The truth μ is somewhere along it, 95% of the time."}
```

The notes conclude: *We are 95% confident that the mean age μ of a BCIT student is between 19.23 years and 23.27 years.*

## 95% means 95 arms in 100 touch the truth

You get one arm. You never see the pink line. So what does 95% promise?

**It is the interval that is random, not μ.** Each new sample gives a new dot and a new guessed width, so a new arm.

### Forty samples, forty arms

Watch the arms. Each sample gives a different centre and a different length. Most touch the pink line. A few miss.

```widget
ci-cover-play
{"mu": 100, "sigma": 15, "n": 10, "level": 0.95, "count": 40, "title": "About 95% of arms touch the truth, and each arm has its own length"}
```

The notes drew 40 such arms and counted: 37 of 40 touched the truth, 92.5%. Over many samples the share settles near 95%. For example, a fishing net cast from 100 spots catches the fish from about 95 of them.

## Two dials set the arm's length

The first dial is the **confidence level**. More confidence, a bigger purple number, a longer arm.

Same eight ages, same green arrow of 0.8542. Only the column changes.

```diagram
{"type": "grid", "title": "Turn up the level, and the arm grows", "nodes": [{"id": "h0", "label": "Level", "row": 0, "col": 0}, {"id": "h1", "label": "90%", "row": 0, "col": 1}, {"id": "h2", "label": "95%", "row": 0, "col": 2}, {"id": "h3", "label": "99%", "row": 0, "col": 3}, {"id": "c0", "label": "Column α", "row": 1, "col": 0}, {"id": "c1", "label": "0.1", "row": 1, "col": 1}, {"id": "c2", "label": "0.05", "row": 1, "col": 2}, {"id": "c3", "label": "0.01", "row": 1, "col": 3}, {"id": "t0", "label": "t, df 7", "row": 2, "col": 0}, {"id": "t1", "label": "1.8946", "row": 2, "col": 1}, {"id": "t2", "label": "2.3646", "row": 2, "col": 2}, {"id": "t3", "label": "3.4995", "row": 2, "col": 3}, {"id": "e0", "label": "Arm E", "row": 3, "col": 0}, {"id": "e1", "label": "1.62 years", "row": 3, "col": 1}, {"id": "e2", "label": "2.02 years", "row": 3, "col": 2}, {"id": "e3", "label": "2.99 years", "row": 3, "col": 3}], "hi": ["e1", "e2", "e3"], "caption": "Each arm is the t above it times 0.8542."}
```

The second dial is the **sample size** n. A bigger n shrinks the green arrow, and the guess gets better too.

For example, ask 32 students instead of 8, with the same spread. The green arrow halves to 0.4271, and the row moves to df 31: 2.0395.

$$E = \underbrace{2.0395}_{t \text{, df } 31} \times \underbrace{0.4271}_{2.416/\sqrt{32}} = \mathbf{0.87} \text{ years}$$

Four times the students, and the arm is less than half as long.

## When you are told σ, use the bottom row

Sometimes a question hands you the true width. It says "the population standard deviation is believed to be 223 kN". Then there is nothing to guess, and no price to pay.

**When σ is known, the purple number is z, and z is the bottom row of the t table.** That row is marked ∞: 1.6449, 1.9600, 2.5758.

For example, 100 struts, mean breaking force 2000 kN, σ = 223 kN, 95%.

$$E = \underbrace{1.96}_{z \text{, bottom row}} \times \dfrac{\underbrace{223}_{\sigma \text{, kN}}}{\underbrace{\sqrt{100}}_{10}} = \mathbf{43.7} \text{ kN}$$

## The whole picture in six lines

So here it is, all in one picture.

1. **Condition**: the pile is a bell when X is normal or n is 30 or more. Then the arm rule works.
2. **Level**: $1 - \alpha$. For 95%, α = 0.05.
3. **Critical value**: the purple number. Row df = n − 1, column α. Bottom row if σ is given.
4. **Margin of error**: the orange arm, $E = t_{\alpha/2} \cdot s/\sqrt{n}$.
5. **Limits**: $\bar{X} - E$ and $\bar{X} + E$, the arm laid on the number line.
6. **Sentence**: we are 95% confident that the mean is between the two limits, with units.

**Quiz 10 is not six rules. It is one arm.** When a question hands you a sample, ask how long the arm must be.

| Thing the notes teach | What it is in the picture | Lesson |
|---|---|---|
| sample mean $\bar{X}$ | your one blue dot | [Six lines](#/math3042-q10/ci-mean-six-lines) |
| sample standard deviation s | the spread of your own data: your only clue to σ | [From a list of numbers](#/math3042-q10/ci-from-raw-data) |
| $s/\sqrt{n}$ | your guess at the width of the pile | [Why t and not z](#/math3042-q10/why-t) |
| critical value $t_{\alpha/2}$ | how many guessed widths the arm must reach: the price of guessing | [The t table](#/math3042-q10/t-table) |
| degrees of freedom, df = n − 1 | how good the guess is: which row of the table | [The t table](#/math3042-q10/t-table) |
| margin of error $E = t_{\alpha/2} \cdot s/\sqrt{n}$ | the length of the arm | [Six lines](#/math3042-q10/ci-mean-six-lines) |
| $\bar{X} - E < \mu < \bar{X} + E$ | the arm laid on the number line | [Six lines](#/math3042-q10/ci-mean-six-lines) |
| X normal or $n \ge 30$ | when the pile is a bell, so the arm rule is valid | [z or t?](#/math3042-q10/z-or-t) |
| z instead of t | you were told the true width: the bottom row | [z or t?](#/math3042-q10/z-or-t) |
| 95% confidence | 95 arms in 100 touch the pink line; you get one and never see the line | [Longer arm or shorter](#/math3042-q10/ci-level-and-n) |
| a higher level, a bigger n | a longer arm; a shorter arm | [Longer arm or shorter](#/math3042-q10/ci-level-and-n) |
| sample size $n = (z_{\alpha/2}\sigma/E)^2$ | choosing n so the arm comes out as short as you want | [How many to sample](#/math3042-q10/sample-size-mean) |
| `t.test` in RStudio | the whole arm from one line of R | [t.test](#/math3042-q10/r-t-test) |
