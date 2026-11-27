---
title: "Longer arm or shorter: the confidence level, the sample size, and what 95% means"
minutes: 12
---
<!-- facts: none; the 40 intervals are the notes' page 101 figure, the race intervals and the cats intervals are the confidence-interval lab's printed run, and the struts are practice problem 4; every other number is new and checked by script -->
An interval has two dials you can turn: the confidence level and the sample size. Before turning them, settle what the level means.

## The arm moves; the pink line does not

Start from the arm. The pink line is the truth, $\mu$, the mean of the whole population. It sits still.

A blue dot is one sample's mean, $\bar{X}$ (say "X-bar"). The orange arm, the margin of error E, reaches out from it on both sides.

Take a new sample and everything on your side moves. The blue dot lands somewhere new. The arm changes length too, because its green arrow, $s/\sqrt{n}$, uses this sample's **sample standard deviation s**, not the **population standard deviation σ**.

So the notes put it this way: *it does not make sense to say that there is a 95% chance that μ lies within the confidence interval $(\bar{X} - E, \bar{X} + E)$. Why not? Because μ is not random. It is the confidence interval that is random, not μ!*

**95% is the share of arms that touch the pink line, over many samples.** Your one arm either touches it or misses. Just like a packing machine that seals 95% of its bags: the 95% describes the machine, while any one bag is either sealed or not.

### Forty arms against the truth

The notes draw 40 intervals around a true mean of 100. 37 of them cross the line: *Here 37/40 = 92.5% of conf. intervals contained the true μ.*

Watch the arms stack. Each has its own centre and its own length. Count the ones that miss, then watch the last scene hide the pink line.

```widget
ci-cover-play
{"mu": 100, "sigma": 15, "n": 10, "level": 0.95, "count": 40, "title": "About 95% of arms touch the truth, and you never see which"}
```

What the notes say we *can* say: *If we collect data from a random sample, there is a 95% chance that the resulting confidence interval contains the true μ.* To keep it simple: *We are 95% confident that μ lies in the interval.*

## Dial one: a higher level means a longer arm

To catch the truth more often, the arm must reach further. The purple critical value is what stretches.

At df = 9, the 90% column gives 1.8331 and the 95% column gives 2.2622. The middle area grows, so the cut-offs move out.

```diagram
{"type": "curve", "title": "More confidence puts the cut-offs further out", "panels": [{"title": "90%, df = 9", "x": [-3.6, 3.6], "xlabel": "t", "curves": [{"dist": "normal", "mu": 0, "sigma": 1, "tone": "ink"}], "shade": [{"from": -1.8331, "to": 1.8331, "label": "0.90", "tone": "hl"}, {"to": -1.8331, "tone": "dim"}, {"from": 1.8331, "tone": "dim"}], "ticks": [{"x": -1.8331, "label": "−1.8331"}, {"x": 1.8331, "label": "1.8331"}]}, {"title": "95%, df = 9", "x": [-3.6, 3.6], "xlabel": "t", "curves": [{"dist": "normal", "mu": 0, "sigma": 1, "tone": "ink"}], "shade": [{"from": -2.2622, "to": 2.2622, "label": "0.95", "tone": "hl"}, {"to": -2.2622, "tone": "dim"}, {"from": 2.2622, "tone": "dim"}], "ticks": [{"x": -2.2622, "label": "−2.2622"}, {"x": 2.2622, "label": "2.2622"}]}]}
```

**A higher confidence level gives a longer arm; a lower level gives a shorter one.** For example, 99% at df = 9 needs 3.2498, longer again.

### One race sample at three levels

The confidence-interval lab uses a 10-mile race where every runner's net time is in the data, so the truth is known: μ = 5599.07 seconds. The lab pretends not to know it, draws one random sample of 10 runners, and builds three intervals from that one sample. These are one run's numbers; a new run gives others.

- 95%: (4644.6, 5978), width 1333.4 seconds.
- 90%: (4771.1, 5851.5), width 1080.4 seconds.
- 75%: (4948.9, 5673.7), width 724.8 seconds.

```diagram
{"type": "curve", "title": "One sample, three levels: the same centre, three arm lengths", "x": [4500, 6150], "xlabel": "net time (seconds)", "curves": [{"dist": "normal", "mu": 5599.07, "sigma": 330, "tone": "dim", "label": "the pile of x̄"}], "lines": [{"x": 5599.07, "label": "μ = 5599.07", "side": "right", "full": true, "tone": "red"}], "spans": [{"from": 4948.9, "to": 5673.7, "y": 0.2, "label": "75%: 724.8 wide", "tone": "blue"}, {"from": 4771.1, "to": 5851.5, "y": 0.45, "label": "90%: 1080.4 wide", "tone": "purple"}, {"from": 4644.6, "to": 5978, "y": 0.7, "label": "95%: 1333.4 wide", "tone": "hl"}], "ticks": [4644.6, 5311.3, 5978]}
```

All three share the centre 5311.3, the blue dot. Only the purple number changed, so the widths scale by it.

$$\underbrace{1333.4}_{\text{95 percent width}} \times \dfrac{\underbrace{1.8331}_{\text{90 percent t}}}{\underbrace{2.2622}_{\text{95 percent t}}} = \mathbf{1080.5}$$

The lab's 1080.4 differs only in the last digit, because its limits were rounded to one decimal first.

The lab's sentence: *The confidence intervals become narrower as the confidence level decreases.* The 75% value is not a column of the printed table; R gives it.

## Dial two: a bigger sample means a shorter arm

n sits under the root, at the bottom of the green arrow. A bigger n makes a narrower pile and a shorter arm.

**Multiply n by k and E divides by $\sqrt{k}$, when σ is known.** For example, four times the sample halves the arm.

### Struts: ten times the sample

100 struts with a known population standard deviation of 223 kN gave E = 43.7 kN at 95%. This is practice problem 4. Now measure 1000 struts instead.

- $n$ goes from 100 to 1000, ten times as many.
- $\sqrt{10} = 3.1623$, the factor E divides by.

$$E = \dfrac{\underbrace{43.708}_{E \text{ at } n = 100}}{\underbrace{3.1623}_{\sqrt{10}}} = \mathbf{13.8}$$

The key gives (1986.2 kN, 2013.8 kN) for part b: 2000 ± 13.82.

### Race samples of 50, 100 and 150

The lab then draws a fresh sample for each n and builds a 95% interval by formula.

- n = 50: (5445.1, 5985.5), width 540.4 seconds.
- n = 100: (5490.4, 5828.8), width 338.4 seconds.
- n = 150: (5530.1, 5829.6), width 299.5 seconds.

The widths fall, but not exactly by $\sqrt{2}$ and $\sqrt{3}$: each n got a different random sample, with its own s. The lab's sentence: *As n increases, the width of the 95% confidence interval decreases. (We become more precise in our interval estimate of μ.)*

:::warn A bigger n does not raise the cover rate
More data shortens every arm, but the share that touch the truth stays about 95%. Only the level sets that share.
:::

## Two intervals on one line: overlap or a gap

The lab's cats data hold body weights of 47 female and 97 male cats. Each group gets its own 95% interval. Both samples are large, so the condition is n ≥ 30.

- Female body weight: 2.28 kg to 2.44 kg.
- Male body weight: 2.81 kg to 2.99 kg.

```diagram
{"type": "curve", "title": "A gap between the two intervals", "x": [2.15, 3.12], "xlabel": "mean body weight (kg)", "curves": [{"dist": "normal", "mu": 2.36, "sigma": 0.045, "tone": "dim", "label": "female"}, {"dist": "normal", "mu": 2.9, "sigma": 0.05, "tone": "dim", "label": "male"}], "spans": [{"from": 2.28, "to": 2.44, "y": 0.25, "label": "2.28 to 2.44", "tone": "blue"}, {"from": 2.81, "to": 2.99, "y": 0.25, "label": "2.81 to 2.99", "tone": "hl"}], "ticks": [2.28, 2.44, 2.81, 2.99]}
```

The lab's verdict: *Since the confidence intervals for mean body weight do not overlap for female and male cats, we find a significant difference between the mean body weights of female and male cats.*

**No overlap: a significant difference. A lot of overlap: you cannot say one mean is higher.** For example, (12, 15) and (14, 18) share 14 to 15, so a common mean of 14.5 fits both.

## Sensor readings, many samples, charge times, coffee waits, print jobs

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\bar{X} - E < \mu < \bar{X} + E$
- $E = z_{\alpha/2}\cdot\dfrac{\sigma}{\sqrt{n}}$: σ is known, X normal or $n > 30$
- $E = t_{\alpha/2}\cdot\dfrac{s}{\sqrt{n}}$: σ unknown, X normal or $n > 30$, df $= n - 1$

**Not on the sheet, so know it:**

- 95% describes the method: about 95 arms in 100 touch μ. μ is not random.
- A higher level: a longer arm. A bigger n: a shorter arm.
- n times k divides E by $\sqrt{k}$ (σ known).
- E is half the width: (upper − lower) / 2.
- No overlap: a significant difference. Overlap: no verdict.
:::

```quiz
[
  {"q": "The same 20 sensor readings (normal population) are used to build a 90% and a 99% confidence interval for the mean. Which is wider, and why?", "options": ["The 99% interval: df = 19, column 0.01 gives 2.8609, longer than the 1.7291 in column 0.1.", "The 90% interval: a lower level needs a longer arm.", "They are the same width, because the data are the same.", "The 99% interval, because it uses z instead of t."], "answer": 0, "explain": "Same $\\bar{X}$, same s, same n, so only the critical value changes. df = 20 − 1 = 19, column 0.1 → 1.7291; column 0.01 → 2.8609. **A higher confidence level gives a longer arm.** Both use t, because s comes from the sample."},
  {"q": "True or false: a 95% confidence interval of (41.2, 47.6) means there is a 95% chance that μ lies between 41.2 and 47.6.", "type": "tf", "answer": false, "explain": "The notes: *it does not make sense to say that there is a 95% chance that μ lies within the confidence interval… Because μ is not random.* μ is either in (41.2, 47.6) or not. **The 95% belongs to the method: 95% of intervals from random samples contain μ.** The right wording is \"We are 95% confident that μ lies between 41.2 and 47.6.\""},
  {"q": "True or false: if 200 different random samples each give a 95% confidence interval for μ, about 190 of the intervals are expected to contain μ.", "type": "tf", "answer": true, "explain": "**95% of intervals from random samples contain μ:** $0.95 \\times 200 = 190$. The count varies from run to run, just as the notes' figure had 37 of 40 (92.5%) and the lab's loop had 953 of 1000."},
  {"q": "For a 95% confidence interval of (41.2, 47.6), what is the margin of error E? (1 decimal)", "type": "numeric", "answer": 3.2, "tolerance": 0.006, "explain": "The arm reaches E each side of the blue dot, so the width is 2E. $$E = \\dfrac{\\underbrace{47.6}_{\\text{upper}} - \\underbrace{41.2}_{\\text{lower}}}{\\underbrace{2}_{\\text{two arms}}} = \\mathbf{3.2}$$ The blue dot is the middle: $(41.2 + 47.6)/2 = 44.4$."},
  {"q": "A charger's charge time has a known population standard deviation. With n = 25 phones, the 95% margin of error is 3.6 minutes. What is the margin of error with n = 100 phones? (1 decimal)", "type": "numeric", "answer": 1.8, "tolerance": 0.006, "unit": "min", "explain": "σ is known, so $E = 1.96\\,\\sigma/\\sqrt{n}$ and only $\\sqrt{n}$ changes. n goes from 25 to 100, four times as many, so E divides by $\\sqrt{4} = 2$. $$E = \\dfrac{\\underbrace{3.6}_{E \\text{ at } n = 25}}{\\underbrace{2}_{\\sqrt{4}}} = \\mathbf{1.8}$$"},
  {"q": "Two campus coffee shops each time a random sample of orders. 95% intervals for the mean wait: shop A (17.38, 19.42) minutes, shop B (20.81, 22.99) minutes. What can you conclude?", "options": ["The intervals do not overlap, so there is a significant difference: shop B's mean wait is longer.", "The intervals overlap, so we cannot say either mean wait is longer.", "Shop A's mean wait is longer, because its interval is narrower.", "Nothing, because both are 95% intervals."], "answer": 0, "explain": "A ends at 19.42 and B starts at 20.81: a gap. **No overlap: a significant difference.** Every believable value for B's mean is above every believable value for A's. (A: 36 orders, $\\bar{X} = 18.4$, $s = 3.0$; B: 40 orders, $\\bar{X} = 21.9$, $s = 3.4$.)"},
  {"q": "Two print shops time 30 random jobs each. 95% intervals for the mean job time: shop P (39.76, 44.24) seconds, shop Q (42.07, 46.93) seconds. Can you say shop Q's mean job time is longer?", "options": ["No: the intervals overlap from 42.07 to 44.24, so a common mean such as 43 fits both.", "Yes: Q's sample mean, 44.5, is higher than 42.0.", "Yes: Q's upper limit is higher.", "No: n = 30 is too small for an interval."], "answer": 0, "explain": "The two arms share 42.07 to 44.24. **A lot of overlap: you cannot say one mean is higher.** A higher blue dot alone proves nothing, because each dot could move by its arm in a new sample. n = 30 meets n ≥ 30."}
]
```

## Remember

- **μ is not random; the interval is.** 95% of intervals from random samples contain μ.
- **Say: "We are 95% confident that μ lies in the interval."**
- **Higher level: longer arm. Bigger n: shorter arm.** n times 4 halves E.
- The cover rate is set by the level, not by n.
- **No overlap: a significant difference. Overlap: no verdict.**
