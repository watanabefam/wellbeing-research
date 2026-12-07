# Wellbeing Research

Evidence-weighted research syntheses on attention, meditation, and the virtue/wellbeing literature. Each document is written to a single standard: **claim → mechanism → best available effect size with its caveats → practical protocol → explicit statement of what the evidence cannot support.** Every numbered source was resolved against a scholarly index (OpenAlex, Europe PMC, PubMed, Crossref, ERIC, DOAJ) in a final verification round; doctrinal claims are quoted from primary magisterial texts retrieved from `vatican.va`.

---

## Documents

| # | Document | Question | Scope |
|---|---|---|---|
| 1 | [`attention-and-virtue.md`](attention-and-virtue.md) | What does the evidence say about improving sustained attention, and what does virtue ethics add that the science cannot? | Cognitive psychology, behavioural science, neuroscience, virtue ethics · 66 sources · 18 sections |
| 2 | [`meditation.md`](meditation.md) | What are the best meditation techniques — and which of them can a Catholic practice with a clear conscience? | Contemplative neuroscience, clinical psychology, Catholic moral theology · 37 sources · 12 sections |

Both documents share one house style: a `Rung:` provenance line, hedged effect sizes, a graded evidence table, a convergence/research-protocol section, and a numbered source ledger with DOIs verified in the final round.

---

## 1. The Architecture of Attention

**File:** [`attention-and-virtue.md`](attention-and-virtue.md) · **Rung 2** · 66 verified sources

A synthesis of what four disciplines — cognitive psychology, behavioural science, neuroscience, and virtue ethics — actually agree on about sustained focus, organised around four converging claims:

1. **Attention is not a fuel tank.** The 'willpower as depleting resource' model has not survived replication. What survives is structural: attention is governed by *what is in front of you, what you have practised, and what you care about*.
2. **The highest-leverage interventions happen before the moment of struggle.** Situational and pre-commitment strategies beat in-the-moment resistance; people with good self-control are in fewer battles, not winning more of them.
3. **Attention has a physiological substrate that is not optional.** Sleep, movement, light, ventilation, hydration, and stimulants set the ceiling.
4. **Attention is an ethical act.** Aristotelian, Stoic, Confucian, and Weil–Murdoch traditions treat *where and how you attend* as constitutive of character — a claim modern research does not supply and cannot refute.

Contents: what attention is (§1) · the ego-depletion collapse (§2) · physiological substrate (§3) · interruptions (§4) · single-tasking and multitasking (§5) · environment and situational self-control (§6) · restoration (§7) · pre-commitment (§8) · habit (§9) · meta-awareness and attention training (§10) · motivation and flow (§11) · attention as ethical relation (§12) · convergence table (§13) · implementation protocol (§14) · evidence table (§15) · research protocol (§16) · references (§17) · one-page summary (§18) · reproducibility appendix.

---

## 2. Best Practice in Meditation

**File:** [`meditation.md`](meditation.md) · **Rung 2** · 37 verified sources, including *Orationis Formas* (CDF, 1989), *Verbum Domini* (2010), and the *Catechism* §§2697–2728

The questions are badly posed, and getting clear about why is most of the work.

- **'Technique' is not one variable.** Focused attention, open monitoring, mantra recitation, and compassion practice recruit dissociable networks [Fox et al. 2016] — yet the retreat meta-analysis found *no differences between styles*. Style is weakly discriminating; **dose and frequency are strongly discriminating**.
- **The effect sizes are smaller than the marketing.** Meditation programmes show moderate evidence for anxiety, depression, and pain (ES 0.22–0.38 versus active controls) and *no* reliable evidence for attention, sleep, or weight — and no evidence of superiority over drugs, exercise, or other behavioural therapies [Goyal et al. 2014].
- **The best-supported technique is the one you will actually do daily for years.** Meaningful wellbeing change required 35–65 min/day over two months, and ~160 lifetime hours for clinical significance, plateauing near 500 h [Bowles & Van Dam]. Consistency (4–7 days/week) predicts outcomes; session length does not [Cearns & Clark 2023].
- **Compatibility with Catholicism is not a mood, it is a set of doctrinal distinctions.** The document grades practices as *compatible as-is*, *compatible with translation*, or *doctrinally tense*, against the actual magisterial texts: *lectio divina* with *actio* (*Verbum Domini* 87), the Ignatian Examen, the Jesus Prayer (*Orationis Formas* §27), versus the Buddhist non-self framing, 'mental void' methods, and technique-as-soteriology, which *Orationis Formas* §23 and §31 rule out.

Contents: the question stated honestly (§0) · mechanisms (§1) · techniques ranked by evidential support (§2) · what a Catholic can actually do (§3) · compatibility graded (§4) · risks and failure modes (§5) · implementation protocol (§6) · what the evidence does *not* support (§7) · convergence (§8) · evidence table (§9) · research protocol (§10) · sources (§11) · one-page summary (§12).

---

## 3. Repository conventions

- **Provenance.** Every synthesis opens with a `Rung:` line identifying the evidence-search rung used (1 host-native, 2 scholarly APIs, 3 shell/primary-source retrieval, 4 deep research).
- **Citation form.** Numbered `[n]` citations resolve to a numbered source ledger containing authors, year, title, venue, and a DOI or canonical URL. No citation rests on a DOI that was not re-verified in the final research round.
- **Honest effect sizes.** Effects are reported with comparator, certainty grade, and known methodological caveats (waitlist inflation, allegiance effects, publication bias, heterogeneity).
- **Reproducibility.** Raw research artifacts (per-round result sets, DOI lookups, abstract captures) are archived in [`research/`](research/).
- **Corrections are logged, not silently patched.** Where a remembered record failed to resolve, the document says so.

---

## 4. License and citation

Content is licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Citation metadata is in [`CITATION.cff`](CITATION.cff).

```
watanabefam (2025). Wellbeing Research.
https://github.com/watanabefam/wellbeing-research
```

---

*This repository is research synthesis, not medical, psychological, or spiritual advice. Meditation carries measurable adverse-event rates (22% report particularly unpleasant experiences among regular meditators; 13% report adverse experiences). If you are in acute distress, speak to a clinician and — if you are a Catholic — to a priest or spiritual director.*
