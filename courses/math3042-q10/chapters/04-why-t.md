---
title: "Why t and not z: the width of the pile is a guess"
minutes: 8
---
<!-- facts: none; the theory is the notes' pages 97, 98 and 100; the two coffee samples are new; the 91% coverage is computed with tq.py -->
Quiz 9's arm reached 1.96 widths. The arm for a mean reaches further, by a number from the t table. This lesson shows why.

## With σ known, the arm is 1.96 widths

Start from the pile. Take a sample of n values, average them, drop the average on a number line. Repeat.

**The pink line** is the truth, $\mu$. Each average, $\bar{X}$ (say "X-bar"), is **a blue dot**. The dots pile up into a bell around the pink line.

**The green arrow** is the width of the pile: $\sigma/\sqrt{n}$. Here σ is the **population standard deviation**, the spread of every value in the population.

The pile is a bell when X is normal, or when n is 30 or more. That is the central limit theorem, from [the pile](#/math3042-q9/one-picture).

Measure a dot's distance from the truth in green widths. That count is Z:

$$Z = \dfrac{\bar{X} - \mu}{\sigma/\sqrt{n}}$$

**With σ known, Z follows the standard normal, so 95% of the dots sit within 1.96 widths of the truth.** Just like [Quiz 9's margin of error](#/math3042-q9/margin-of-error): the same bell, the same 1.96.

```diagram
{"type": "curve", "title": "σ known: 95% of Z lies between −1.96 and 1.96", "x": [-4.2, 4.2], "xlabel": "Z", "curves": [{"dist": "normal", "mu": 0, "sigma": 1}], "shade": [{"to": -1.96, "label": "2.5%", "tone": "dim"}, {"from": -1.96, "to": 1.96, "label": "95%", "tone": "hl"}, {"from": 1.96, "label": "2.5%", "tone": "dim"}], "ticks": [-1.96, 0, 1.96]}
```

Flip it, and the notes box the result as the *Confidence Interval assuming σ is known*:

$$\bar{X} - 1.96\dfrac{\sigma}{\sqrt{n}} < \mu < \bar{X} + 1.96\dfrac{\sigma}{\sqrt{n}}$$

**The orange arm** is 1.96 green widths.

## The catch: nobody tells you σ

The notes put it plainly: *The problem with this confidence interval is that it requires knowing σ, which is unrealistic.*

You hold one sample. Its only clue to σ is its own spread: the **sample standard deviation**, s.

So you guess the width of the pile with $s/\sqrt{n}$. Now the green arrow is a guess.

## Two samples, two very different guesses

Suppose a coffee shop's long record says its waits have σ = 1.0 minute. Pretend you know it, just to check the guesses.

Two staff members each time three random waits, in minutes:

- Sample A: 5.6, 5.7, 5.8. Its s is 0.10 minutes.
- Sample B: 3.9, 5.1, 6.6. Its s is 1.35 minutes.
- σ = 1.0 minute, the true spread, so the true width is $1.0/\sqrt{3} = 0.5774$.

Sample A's guessed width:

$$\dfrac{s}{\sqrt{n}} = \dfrac{\underbrace{0.10}_{s,\ \text{sample A}}}{\underbrace{1.7321}_{\sqrt{3}}} = \mathbf{0.0577}$$

Sample B's guessed width:

$$\dfrac{s}{\sqrt{n}} = \dfrac{\underbrace{1.3528}_{s,\ \text{sample B}}}{\underbrace{1.7321}_{\sqrt{3}}} = \mathbf{0.7810}$$

```diagram
{"type": "grid", "title": "Same shop, same truth, two guesses of the width", "nodes": [{"id": "h0", "label": "", "row": 0, "col": 0}, {"id": "h1", "label": "three waits", "row": 0, "col": 1}, {"id": "h2", "label": "s", "row": 0, "col": 2}, {"id": "h3", "label": "guessed width", "sub": "s/√3", "row": 0, "col": 3}, {"id": "h4", "label": "true width", "sub": "σ/√3", "row": 0, "col": 4}, {"id": "a0", "label": "Sample A", "row": 1, "col": 0}, {"id": "a1", "label": "5.6, 5.7, 5.8", "row": 1, "col": 1}, {"id": "a2", "label": "0.10", "row": 1, "col": 2}, {"id": "a3", "label": "0.0577", "sub": "ten times too small", "row": 1, "col": 3}, {"id": "a4", "label": "0.5774", "row": 1, "col": 4}, {"id": "b0", "label": "Sample B", "row": 2, "col": 0}, {"id": "b1", "label": "3.9, 5.1, 6.6", "row": 2, "col": 1}, {"id": "b2", "label": "1.35", "row": 2, "col": 2}, {"id": "b3", "label": "0.7810", "sub": "a bit too big", "row": 2, "col": 3}, {"id": "b4", "label": "0.5774", "row": 2, "col": 4}], "hi": ["a3"], "caption": "A guess that comes out too small makes an arm too short, and short arms miss the truth."}
```

Sample A's three waits happen to sit close together. Its guess is ten times too small, so its arm would be ten times too short.

**A guessed width wobbles from sample to sample, and sometimes it comes out too small.** Just like guessing a commute from three trips that all hit green lights: the guess says the trip never varies.

## The ratio with s has fatter tails: Student's t

Swap s in for σ. The notes cross out Z and write the new ratio, *based on s*:

$$t = \dfrac{\bar{X} - \mu}{s/\sqrt{n}}$$

This ratio *does not follow a standard normal*. In the notes' words, it follows *Student's t-distribution*, which *is close to a standard normal but contains more probability in the "tails"*. The notes add: *There is a slightly different shape for each n.*

The t curve is a bell with a slightly lower peak and fatter tails. The fat tails are the samples whose guess came out too small.

Keep 1.96 with a guessed width, and at n = 8 the arm reaches the truth only about 91% of the time (computed). To get back to 95%, the cut-offs move out, to 2.3646.

```diagram
{"type": "curve", "title": "s used, df = 7: the 95% cut-offs move out to ±2.3646", "x": [-4.2, 4.2], "xlabel": "t", "curves": [{"dist": "mix", "parts": [[0.7, 0, 0.9], [0.3, 0, 1.6]], "label": "t, df = 7", "labelAt": [2.9, 0.35]}, {"dist": "normal", "mu": 0, "sigma": 1, "tone": "dim", "dashed": true, "label": "Z (dashed)", "labelAt": [-1.6, 0.8]}], "shade": [{"to": -2.3646, "label": "2.5%", "tone": "dim"}, {"from": -2.3646, "to": 2.3646, "label": "95%", "tone": "hl"}, {"from": 2.3646, "label": "2.5%", "tone": "dim"}], "notes": [{"text": "z would cut at 1.96", "at": [1.7, 0.75], "to": [1.96, 0.12]}], "ticks": [-2.3646, 0, 2.3646]}
```

**With a guessed width, the arm must reach $t_{\alpha/2}$ guessed widths, and t is bigger than z.** For example, n = 8 at 95%: 2.3646 widths instead of 1.96.

## Watch the cut-offs slide in

Watch σ disappear and s wobble. Then watch the cut-offs start far out and slide in toward 1.96 as n grows.

```widget
t-stretch-play
{ "dfs": [2, 4, 9, 29], "level": 0.95, "title": "The guessed width costs a longer arm, and the cost shrinks as n grows" }
```

## Degrees of freedom: how much the guess rests on

The guess s is measured around $\bar{X}$, not around the truth. Once $\bar{X}$ is fixed, only n − 1 of the values are free.

For example, three waits with mean 5: pick the first two freely, say 4 and 6, and the third must be 5.

**The degrees of freedom, df = n − 1, measure how much information the guess of the width rests on.** More df, a steadier guess, a smaller price:

| df | 2 | 4 | 9 | 29 | inf |
|---|---|---|---|---|---|
| 95% cut-off | 4.3027 | 2.7765 | 2.2622 | 2.0452 | 1.9600 |

At df = inf the guess is perfect, and t is z. [The t table](#/math3042-q10/t-table) prints these rows.

## The critical value, defined

The notes define the cut-off with one tail: *$t_{\alpha/2}$ = the value such that $P(T > t_{\alpha/2}) = \alpha/2$.*

For example, 95% with n = 8: $P(T > 2.3646) = 0.025$ on the df = 7 curve, and 0.025 sits beyond −2.3646 too.

Then the arm is the purple number, **the critical value**, times the green guessed width:

$$E = t_{\alpha/2} \cdot \dfrac{s}{\sqrt{n}}$$

It is not a new rule. It is the same arm, with a guessed width. [Longer arm or shorter](#/math3042-q10/ci-level-and-n) shows what the level and n do to it.

## t or z, bigger or smaller, s or σ

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $E = z_{\alpha/2} \cdot \sigma/\sqrt{n}$: σ is known, X normal or n > 30
- $E = t_{\alpha/2} \cdot s/\sqrt{n}$: σ unknown, X normal or n > 30, df = n − 1

**Not on the sheet, so know it:**

- df = n − 1.
- At the same level, t is bigger than z, and shrinks toward z as n grows.
:::

```quiz
[
  {"q": "At 95% confidence with a sample of $n = 6$, which critical value is larger?", "options": ["$z_{0.025}$, from the bottom row", "They are equal, because the level is the same", "$t_{0.025}$ with df = 5", "It depends on the sample mean"], "answer": 2, "explain": "df = 6 − 1 = 5, column 0.05 → 2.5706, against 1.96. **At the same level, t is always bigger than z**, because the guessed width can come out too small and the arm has to cover for it. The sample mean does not enter the critical value."},
  {"q": "True or false: as the sample size n grows, the 95% critical t value shrinks toward 1.96.", "type": "tf", "answer": true, "explain": "Column 0.05 reads 4.3027 at df = 2, 2.2622 at df = 9, 2.0452 at df = 29 and 1.9600 at inf. More data, a steadier guess of the width, a smaller price."},
  {"q": "Which ratio follows Student's t-distribution?", "options": ["$\\dfrac{\\bar{X} - \\mu}{\\sigma/\\sqrt{n}}$", "$\\dfrac{\\bar{X} - \\mu}{s/\\sqrt{n}}$", "$\\dfrac{X - \\mu}{\\sigma}$", "$\\dfrac{s}{\\sqrt{n}}$"], "answer": 1, "explain": "The t ratio uses s, the sample standard deviation, in the width. With σ, the population standard deviation, the ratio is Z and follows the standard normal. $(X - \\mu)/\\sigma$ is the z-score of one value, and $s/\\sqrt{n}$ is only the guessed width."},
  {"q": "A sample has $n = 16$ values. How many degrees of freedom does its t critical value use?", "type": "numeric", "answer": 15, "tolerance": 0.4, "explain": "$$\\text{df} = \\underbrace{16}_{n} - 1 = \\mathbf{15}$$ At 95% that row reads 2.1315."},
  {"q": "True or false: the t-distribution has less probability in its tails than the standard normal.", "type": "tf", "answer": false, "explain": "The notes: *close to a standard normal but contains more probability in the \"tails\"*. Fatter tails are why the cut-offs sit further out than ±1.96."},
  {"q": "Why does an interval that uses s need a longer arm than one that uses σ?", "options": ["s is always larger than σ", "the sample mean is less accurate when s is used", "the t table is printed with more decimals", "s is a guess of σ that wobbles from sample to sample and sometimes comes out too small"], "answer": 3, "explain": "s can come out too big or too small; it is not always larger. When it comes out too small, the arm is too short. To still reach the truth 95% of the time, the arm must stretch to $t_{\\alpha/2}$ guessed widths instead of 1.96."}
]
```

## Remember

- **With σ known, Z is standard normal and the arm is 1.96 widths of $\sigma/\sqrt{n}$.**
- **With s, the width is a guess; the ratio follows Student's t, with fatter tails.**
- **At the same level, t is bigger than z.** It shrinks toward z as n grows; the bottom row is z.
- df = n − 1: how much the guess rests on.
- $t_{\alpha/2}$ has $\alpha/2$ beyond it in one tail.
