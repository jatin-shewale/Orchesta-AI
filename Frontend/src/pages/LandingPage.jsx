import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiCheckCircle, FiGithub, FiLinkedin, FiSend, FiTwitter } from 'react-icons/fi'
import TopNav from '../components/layout/TopNav.jsx'
import GlassCard from '../components/ui/GlassCard.jsx'
import { demoTerminalLines, featureCards, stats, testimonials, workflowSteps } from '../data/mockData.js'

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5 },
}

export default function LandingPage() {
  return (
    <motion.div
      className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <TopNav />

      <main>
        <section className="hero-grid mx-auto grid max-w-7xl gap-10 px-4 pb-24 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pt-20">
          <motion.div {...fadeInUp}>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[rgba(255,255,255,0.06)] px-4 py-2 text-xs uppercase tracking-[0.32em] text-[var(--text-dim)]">
              <FiCheckCircle size={14} className="text-[var(--success)]" />
              Autonomous multi-agent coding
            </p>
            <h1 className="mt-8 max-w-3xl font-display text-5xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
              Your Autonomous AI Engineer
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
              Orchesta-AI turns prompts into orchestrated engineering execution with visible planning,
              live terminal reasoning, healing retries, and versioned output your team can trust.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/workspace"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:translate-y-[-1px] hover:bg-[var(--primary-strong)]"
              >
                Start Building
                <FiArrowRight size={16} />
              </Link>
              <a
                href="#demo"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-white/20 hover:bg-white/10"
              >
                Watch the flow
              </a>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <GlassCard key={stat.label} className="p-5">
                  <p className="text-3xl font-semibold text-[var(--text-primary)]">{stat.value}</p>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{stat.label}</p>
                </GlassCard>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeInUp} className="relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.25),transparent_60%)] blur-3xl" />
            <GlassCard className="relative overflow-hidden p-0">
              <div className="border-b border-white/10 bg-black/30 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-mono text-xs text-[var(--text-dim)]">/workspace/self-healing-run</p>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.26em] text-[var(--success)]">
                    Agents active
                  </span>
                </div>
              </div>

              <div id="demo" className="space-y-4 p-5">
                {demoTerminalLines.map((line, index) => (
                  <motion.div
                    key={line}
                    className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 font-mono text-sm text-[var(--text-secondary)]"
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                  >
                    {line}
                  </motion.div>
                ))}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.06)] p-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-[var(--text-dim)]">Recovery timeline</p>
                    <div className="mt-4 space-y-4">
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">Attempt 1</p>
                        <p className="text-sm text-[var(--error)]">Debugger found failing auth edge case.</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">Attempt 2</p>
                        <p className="text-sm text-[var(--success)]">Healing patch passed review and merged.</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.06)] p-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-[var(--text-dim)]">Agent board</p>
                    <div className="mt-4 space-y-3">
                      {['Planner', 'Coder', 'Debugger', 'Reviewer'].map((agent, index) => (
                        <div key={agent} className="flex items-center justify-between rounded-2xl bg-black/20 px-4 py-3">
                          <p className="text-sm text-[var(--text-primary)]">{agent}</p>
                          <span className={`h-2.5 w-2.5 rounded-full ${index === 2 ? 'bg-[var(--success)]' : 'bg-[var(--primary)]'}`} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="mb-10 max-w-3xl">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-dim)]">Product capabilities</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-[var(--text-primary)]">
              Built for operators, not demos
            </h2>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {featureCards.map((feature, index) => {
              const Icon = feature.icon

              return (
                <motion.div
                  key={feature.title}
                  {...fadeInUp}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  whileHover={{ y: -6 }}
                >
                  <GlassCard className="h-full p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(99,102,241,0.16)] text-[var(--primary)]">
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold text-[var(--text-primary)]">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{feature.description}</p>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {workflowSteps.map((item) => (
              <GlassCard key={item.step} className="p-6">
                <p className="text-xs uppercase tracking-[0.32em] text-[var(--primary-soft)]">{item.step}</p>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[var(--text-primary)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{item.description}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-dim)]">Trusted by modern teams</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-[var(--text-primary)]">
              Real product energy, even in the testimonials
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <GlassCard key={testimonial.name} className="p-6">
                <p className="text-base leading-8 text-[var(--text-primary)]">"{testimonial.quote}"</p>
                <div className="mt-6">
                  <p className="font-semibold text-[var(--text-primary)]">{testimonial.name}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{testimonial.role}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <GlassCard className="p-8">
              <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-dim)]">Talk to the team</p>
              <h2 className="mt-4 font-display text-4xl font-semibold text-[var(--text-primary)]">
                Bring autonomous engineering into your stack
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--text-secondary)]">
                Share your use case and we'll show how Orchesta-AI fits your delivery workflow, release process, and review culture.
              </p>
            </GlassCard>

            <GlassCard className="p-6">
              <form className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm text-[var(--text-secondary)]" htmlFor="name">Name</label>
                  <input id="name" className="input-field" placeholder="Ava Thompson" />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-[var(--text-secondary)]" htmlFor="email">Email</label>
                  <input id="email" type="email" className="input-field" placeholder="ava@company.com" />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-[var(--text-secondary)]" htmlFor="message">Project brief</label>
                  <textarea id="message" className="input-field min-h-32" placeholder="We want autonomous bugfixing with visible review gates..." />
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-strong)]"
                >
                  Send Inquiry
                  <FiSend size={15} />
                </button>
              </form>
            </GlassCard>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-display text-lg font-semibold text-[var(--text-primary)]">Orchesta-AI</p>
            <p className="text-sm text-[var(--text-secondary)]">Autonomous multi-agent self-healing coding system.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
            <a href="#features" className="hover:text-[var(--text-primary)]">Features</a>
            <a href="#how-it-works" className="hover:text-[var(--text-primary)]">How it works</a>
            <Link to="/workspace" className="hover:text-[var(--text-primary)]">Workspace</Link>
          </div>
          <div className="flex items-center gap-3 text-[var(--text-secondary)]">
            <a href="/" aria-label="GitHub" className="social-link"><FiGithub size={16} /></a>
            <a href="/" aria-label="LinkedIn" className="social-link"><FiLinkedin size={16} /></a>
            <a href="/" aria-label="Twitter" className="social-link"><FiTwitter size={16} /></a>
          </div>
        </div>
      </footer>
    </motion.div>
  )
}
