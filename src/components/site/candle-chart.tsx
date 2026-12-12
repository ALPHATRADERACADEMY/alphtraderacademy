/*
 * Decorative moving candlestick chart for the home hero. The candle values come from a fixed
 * seed, so the server and the browser draw exactly the same chart.
 */
const STRIP_WIDTH = 800;
const CANDLE_COUNT = 40;
const STEP = STRIP_WIDTH / CANDLE_COUNT;

function buildCandles() {
  let seed = 37;
  const next = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  let price = 210;
  return Array.from({ length: CANDLE_COUNT }, (_, index) => {
    const open = price;
    const move = (next() - 0.47) * 70;
    const close = Math.min(330, Math.max(70, open + move));
    price = close;
    const top = Math.min(open, close);
    const height = Math.max(6, Math.abs(close - open));
    return {
      index,
      rising: close < open,
      x: index * STEP + STEP / 2,
      top,
      height,
      wickTop: top - 8 - next() * 22,
      wickBottom: top + height + 8 + next() * 22,
      delay: -(next() * 6),
      stretch: 1.08 + next() * 0.3,
    };
  });
}

const candles = buildCandles();

export function CandleChart({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" dir="ltr" className={`overflow-hidden ${className}`}>
      <svg
        viewBox={`0 0 ${STRIP_WIDTH * 2} 400`}
        preserveAspectRatio="none"
        className="chart-drift h-full w-[200%] max-w-none"
      >
        {[0, STRIP_WIDTH].map((offset) => (
          <g key={offset} transform={`translate(${offset} 0)`}>
            {candles.map((candle) => (
              <g
                key={candle.index}
                className={
                  candle.rising
                    ? "candle-breathe fill-primary stroke-primary"
                    : "candle-breathe fill-nav-foreground/55 stroke-nav-foreground/55"
                }
                style={{
                  animationDelay: `${candle.delay.toFixed(2)}s`,
                  ["--candle-stretch" as string]: candle.stretch.toFixed(2),
                }}
              >
                <line
                  x1={candle.x}
                  x2={candle.x}
                  y1={candle.wickTop.toFixed(1)}
                  y2={candle.wickBottom.toFixed(1)}
                  strokeWidth="1.5"
                />
                <rect
                  x={candle.x - 5}
                  y={candle.top.toFixed(1)}
                  width="10"
                  height={candle.height.toFixed(1)}
                  rx="1.5"
                  stroke="none"
                />
              </g>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
