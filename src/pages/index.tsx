import React, { useMemo } from "react";
import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import CopyButton from "@/components/ui/CopyButton";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";

const CONFIG = {
  name: "Silver-Man",
  ticker: "$Coming Soon",
  chain: "SOL",
  contract: "Coming Soon",
  dexScreenerEmbedUrl: "https://dexscreener.com/solana/",
  tradeUrl: "https://gmgn.ai/",
  pumpFunUrl: "https://pump.fun/coin/",
  telegramUrl: "https://t.me/silvermanishere",
  twitterUrl: "https://x.com/Slver_man."
};

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{title}</h2>
      {subtitle && <p className="mt-2 text-base opacity-80 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}
    export default function Home() {
  const tokenomics = {
  distribution: [
    { category: "Public Sale", percentage: 40 },
    { category: "Team", percentage: 20 },
    { category: "Community Rewards", percentage: 15 },
    { category: "Advisors", percentage: 5 },
    { category: "Liquidity", percentage: 10 },
    { category: "Foundation", percentage: 10 },
  ],
};
  const sub = useMemo(() => CONFIG.subTagline, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-black via-zinc-900 to-black animate-gradient bg-[length:200%_200%] text-zinc-100">
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/60 border-b border-zinc-800">
        <Container>
          <nav className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <img src="logo.png" />
              <div className="font-bold text-lg">
                {CONFIG.name} <span className="opacity-60">{CONFIG.ticker}</span>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <a href="#trade" className="rounded-2xl" href={CONFIG.tradeUrl} target="_blank" rel="noreferrer">
                Trade
              </a>
              <Button as="a" className="rounded-2xl" href={CONFIG.pumpFunUrl} target="_blank" rel="noreferrer">
                Buy on Pump.fun
              </Button>
            </div>
          </nav>
        </Container>
      </header>

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-16">
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">{CONFIG.heroTagline}</h1>
                <p className="mt-4 text-lg opacity-80 max-w-xl">{sub}</p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button as="a" href={CONFIG.pumpFunUrl} target="_blank" rel="noreferrer" className="text-base px-5 py-3">
                    Buy {CONFIG.ticker}
                  </Button>
                  <Button as="a" href="#metrics" className="rounded-2xl text-base px-5 py-3">
                    Live Metrics
                  </Button>
                </div>

                <div className="mt-8">
                  <p className="text-xs uppercase tracking-wide opacity-60">Contract Address</p>
                  <div className="mt-2 flex items-center gap-2">
                    <code className="rounded-xl bg-zinc-900/80 border border-zinc-800 px-3 py-2 text-xs break-all">{CONFIG.contract}</code>
                    <CopyButton text={CONFIG.contract} />
                  </div>
                  <p className="mt-1 text-xs opacity-60">Chain: {CONFIG.chain}</p>
                </div>
              </motion.div>
            </div>
            <section>
              <Container>
                
            {/* Tagline */}
    <h1 className="text-1xl font-bold">
      Silver-Man is a hero with a glowing silver hue amidst the darkness of black, symbolizing hope that will always remain in the midst of suffering.
    </h1>
    <p className="mt-4 text-lg text-zinc-400">
      Create, trade, and meme — all on Solana.
    </p>

    {/* DexScreener monitor below tagline */}
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mt-10"
    >
      <div className="aspect-video rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden">
        <iframe
          src={CONFIG.dexScreenerEmbedUrl}
          className="h-full w-full"
          allowFullScreen
        />
      </div>
      <div className="mt-3 text-xs opacity-60 text-center">
        Live chart via Dexscreener
      </div>
    </motion.div>
  </Container>
            </section>
          </Container>
        </section>

        {/* METRICS */}
        <section id="metrics" className="py-16 border-t border-zinc-800">
          <Container>
            <SectionTitle title={`${CONFIG.ticker} Live Metrics`} subtitle="Auto-updating via Dexscreener embed. Replace the pair URL for your token." />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {["Market Cap", "Liquidity", "24h Volume"].map((label) => (
                <Card key={label} className="p-6">
                  <div className="text-sm opacity-60">{label}</div>
                  <div className="mt-1 text-2xl font-bold">—</div>
                </Card>
              ))}
            </div>
            <p className="mt-4 text-xs opacity-60">For dynamic metrics, integrate the Dexscreener API or your indexer later.</p>
          </Container>
        </section>

                {/* TOKEN DISTRIBUTION */}
        <section id="distribution" className="py-16 border-t border-zinc-800">
          <Container>
            <SectionTitle 
              title="Token Distribution" 
              subtitle="Breakdown of allocations and percentages" 
            />

            <div className="flex flex-col items-center gap-8">
              <PieChart width={400} height={300}>
                <Pie
                  data={tokenomics.distribution}
                  dataKey="percentage"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {tokenomics.distribution.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={["#4ade80","#60a5fa","#f472b6","#facc15","#34d399","#f87171"][index % 6]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>

              <table className="w-full max-w-lg border border-zinc-800 rounded-xl overflow-hidden text-sm">
                <thead className="bg-zinc-900">
                  <tr>
                    <th className="px-4 py-2 text-left">Category</th>
                    <th className="px-4 py-2">%</th>
                  </tr>
                </thead>
                <tbody>
                  {tokenomics.distribution.map((item) => (
                    <tr key={item.category} className="border-t border-zinc-800">
                      <td className="px-4 py-2">{item.category}</td>
                      <td className="px-4 py-2 text-center">{item.percentage}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </section>

        {/* HOW TO BUY */}
        <section id="how" className="py-16 border-t border-zinc-800">
          <Container>
            <SectionTitle title="How to Buy" subtitle={`Grab ${CONFIG.ticker} in minutes`} />
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 list-decimal list-inside">
              <li className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">Install a Solana wallet (Phantom, Solflare)</li>
              <li className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">Get SOL on a CEX or on-ramp, send to your wallet</li>
              <li className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">Swap SOL for {CONFIG.ticker} on Pump.fun or your favorite DEX</li>
            </ol>
            <div className="mt-6">
              <Button as="a" href={CONFIG.pumpFunUrl} target="_blank" rel="noreferrer">Buy on Pump.fun</Button>
            </div>
          </Container>
        </section>

        {/* SUBMIT */}
        <section className="py-16 border-t border-zinc-800">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
              <div className="lg:col-span-2">
                <SectionTitle title="Submit a Shoutout" subtitle="Share your clip/post link; we'll feature the best." />
                <div className="flex gap-3">
                  <Input placeholder="Paste link (X, TikTok, etc.)" />
                  <Button>Submit</Button>
                </div>
                <p className="mt-2 text-xs opacity-60">(Form is static. Wire to your backend or form tool.)</p>
              </div>
              <Card>
                <div className="font-semibold">Join the Community</div>
                <div className="mt-2 text-sm opacity-80">Follow on X and join Telegram to stay updated.</div>
                <div className="mt-4 flex gap-3">
                  <Button as="a" href={CONFIG.twitterUrl} target="_blank" rel="noreferrer">X (Twitter)</Button>
                  <Button as="a" href={CONFIG.telegramUrl} target="_blank" rel="noreferrer">Telegram</Button>
                </div>
              </Card>
            </div>
          </Container>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 border-t border-zinc-800">
          <Container>
            <SectionTitle title="FAQ" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { q: `What is ${CONFIG.name}?`, a: `${CONFIG.name} is a community-driven memecoin on ${CONFIG.chain}. No promises, no guarantees. For fun only.` },
                { q: "Is there a tax or presale?", a: "No presale. Taxes and mechanics depend on deployment; set your own rules." },
                { q: "Where can I buy it?", a: `Pump.fun, then popular DEXs. Use the contract address: ${CONFIG.contract}.` },
                { q: "Is this financial advice?", a: "No. DYOR and only risk what you can afford to lose." }
              ].map(({ q, a }) => (
                <Card key={q}>
                  <div className="font-semibold">{q}</div>
                  <div className="mt-2 text-sm opacity-80">{a}</div>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-10">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-sm opacity-70">© {new Date().getFullYear()} {CONFIG.name}. Community-driven token. DYOR.</div>
            <div className="flex items-center gap-3 text-sm opacity-80">
              <a href={CONFIG.pumpFunUrl} target="_blank" rel="noreferrer" className="hover:underline">Pump.fun</a>
              <span>•</span>
              <a href={CONFIG.twitterUrl} target="_blank" rel="noreferrer" className="hover:underline">X</a>
              <span>•</span>
              <a href={CONFIG.telegramUrl} target="_blank" rel="noreferrer" className="hover:underline">Telegram</a>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}