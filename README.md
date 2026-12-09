# One-Sentence Debugging Rule

[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/iskananik92-hub/one-sentence-debugging-rule/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/iskananik92-hub/one-sentence-debugging-rule/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

An entry for the make.fun bounty **The One-Sentence Debugging Rule**: one
debugging rule, under 200 characters, for developers and AI coding agents.
`main.ts` (Node 22, stdlib only) holds the rule, self-checks the 1–200
character gate, and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`).

## The rule

> When a call returns success but the result is wrong, stop trusting the status code and verify the effect itself: re-read the row, the file, or the balance before debugging anything else.

The trap is the silent failure: an operation that reports success while the
effect never happened. The move is to stop trusting the status code and
verify the actual effect — re-read the row, the file, or the balance — before
spending any time on the code that "should" have worked.
