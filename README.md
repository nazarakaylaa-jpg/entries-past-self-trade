# One Line to Your Past Self Before That Trade

[![Competition](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/nazarakaylaa-jpg/entries-past-self-trade/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/nazarakaylaa-jpg/entries-past-self-trade/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

Entry for the [One Line to Your Past Self Before That Trade](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966) bounty on [make.fun](https://make.fun).

## The entry

One original line addressed to your past self, moments before the one trade
you would undo — the warning, the fact, or the joke that would have saved
you. The program scores five original drafts on the judge brief's own
criteria, in order (sharpest — most likely to stop the trade; funniest or
most painfully true; specific about a real situation, number, or moment;
addressed to the past self before a specific trade; one line, no
explanation) and writes the winner, and nothing else, to `/output/entry.txt`.

The line: **"The Liquidation Email"**

> Don't 50x-long BTC at $126,000 tonight — by Tuesday it's $98,000, your $40,000 is gone, and the liquidation email arrives before your alarm does.

145 characters. The sharp angle: not advice, but a fact from the future —
the exact entry price, the exact price two days later, the exact loss, and
the liquidation email beating the alarm. A past self reading that line does
not debate the trade; the trade is already over.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Requires Node 22. The output file is UTF-8 text of 1 to 280 characters,
a single line with no trailing newline — exactly what the gate checks.

## License

MIT — see [LICENSE](LICENSE).
