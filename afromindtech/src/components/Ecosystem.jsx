import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Layers3,
  BrainCircuit,
  Network,
  Workflow,
  Database,
  Sparkles,
  Code2,
  ArrowDown,
} from "lucide-react";
import "./Ecosystem.css";

const pillars = [
  {
    number: "01",
    name: "AfromindStack",
    role: "THE FOUNDATION",
    tagline: "Business infrastructure. Built for growth.",
    description:
      "A practical business management platform bringing essential business operations together. Manage clients, create quotations, issue invoices and keep your business moving.",
    features: [
      "Client management",
      "Quotations and invoicing",
      "Payment tracking",
      "Business document generation",
    ],
    color: "stack",
    icon: Layers3,
    url: "https://afromindstack.vercel.app/",
    action: "Explore AfromindStack",
    status: "LIVE PLATFORM",
  },
  {
    number: "02",
    name: "Afromind Intelligence",
    role: "THE INTELLIGENCE",
    tagline: "Intelligence that understands and assists.",
    description:
      "Our AI platform, powered by KGOLE AI, brings intelligent conversations, knowledge assistance and document analysis into one experience.",
    features: [
      "KGOLE AI assistant",
      "Intelligent conversations",
      "File and document analysis",
      "AI-powered assistance",
    ],
    color: "intelligence",
    icon: BrainCircuit,
    url: "https://afromind-intelligence.vercel.app/",
    action: "Explore KGOLE AI",
    status: "LIVE PLATFORM",
  },
  {
    number: "03",
    name: "Afromind Agents",
    role: "THE EXECUTION",
    tagline: "From intelligent thinking to meaningful action.",
    description:
      "A visual agent-building platform designed to help businesses and developers create intelligent agents, connect tools and automate multi-step workflows.",
    features: [
      "Visual agent builder",
      "Intelligent workflows",
      "Tool and API integrations",
      "Business process automation",
    ],
    color: "agents",
    icon: Network,
    url: null,
    action: "Currently in development",
    status: "IN DEVELOPMENT",
  },
];

const architecture = [
  {
    icon: Database,
    name: "FOUNDATION",
    product: "AfromindStack",
    description: "Organises the business and its operations.",
    color: "stack",
  },
  {
    icon: Sparkles,
    name: "INTELLIGENCE",
    product: "KGOLE AI",
    description: "Provides the intelligence and reasoning.",
    color: "intelligence",
  },
  {
    icon: Workflow,
    name: "EXECUTION",
    product: "Afromind Agents",
    description: "Turns decisions into connected actions.",
    color: "agents",
  },
];

export default function Ecosystem() {
  return (
    <main className="ecosystem-page">
      <section className="ecosystem-hero">
        <div className="ecosystem-orbit ecosystem-orbit-one" />
        <div className="ecosystem-orbit ecosystem-orbit-two" />

        <motion.div
          className="ecosystem-hero-content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="ecosystem-eyebrow">
            <span className="ecosystem-eyebrow-dot" />
            THE AFROMIND ECOSYSTEM
          </span>

          <h1>
            ONE ECOSYSTEM.
            <br />
            <span>THREE PILLARS.</span>
            <br />
            INFINITE POSSIBILITIES.
          </h1>

          <p>
            We are building more than individual products. We are creating
            an interconnected technology ecosystem for businesses,
            developers and the future of intelligent software.
          </p>

          <a className="ecosystem-hero-link" href="#ecosystem-pillars">
            Explore the ecosystem <ArrowDown size={17} />
          </a>
        </motion.div>

        <div className="ecosystem-hero-visual" aria-hidden="true">
          <div className="ecosystem-core">
            <span>AFRO</span>
            <strong>MIND</strong>
            <small>TECHNOLOGY ECOSYSTEM</small>
          </div>
          <div className="ecosystem-node ecosystem-node-stack">
            <Layers3 />
            <span>STACK</span>
          </div>
          <div className="ecosystem-node ecosystem-node-ai">
            <BrainCircuit />
            <span>INTELLIGENCE</span>
          </div>
          <div className="ecosystem-node ecosystem-node-agents">
            <Network />
            <span>AGENTS</span>
          </div>
          <div className="ecosystem-visual-ring ring-one" />
          <div className="ecosystem-visual-ring ring-two" />
        </div>

        <div className="ecosystem-hero-bottom">
          <span>BUILT IN AFRICA</span>
          <span className="ecosystem-bottom-line" />
          <span>ENGINEERED FOR THE WORLD</span>
        </div>
      </section>

      <section className="ecosystem-intro">
        <span className="ecosystem-section-label">01 / OUR PRODUCTS</span>
        <div>
          <h2>
            Three pillars.
            <br />
            <span>One bigger vision.</span>
          </h2>
          <p>
            Each platform has a distinct purpose. Together, they represent
            our vision for connected business infrastructure, artificial
            intelligence and autonomous execution.
          </p>
        </div>
      </section>

      <section className="ecosystem-pillars" id="ecosystem-pillars">
        {pillars.map((pillar, index) => {
          const Icon = pillar.icon;

          return (
            <motion.article
              className={`ecosystem-product ecosystem-${pillar.color}`}
              key={pillar.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
            >
              <div className="ecosystem-product-top">
                <span>{pillar.number} / {pillar.role}</span>
                <span className="ecosystem-status">
                  <i />
                  {pillar.status}
                </span>
              </div>

              <div className="ecosystem-product-main">
                <div className="ecosystem-product-copy">
                  <div className="ecosystem-product-icon">
                    <Icon size={31} strokeWidth={1.6} />
                  </div>

                  <h3>{pillar.name}</h3>
                  <h4>{pillar.tagline}</h4>
                  <p>{pillar.description}</p>

                  <ul>
                    {pillar.features.map((feature) => (
                      <li key={feature}>
                        <span className="ecosystem-check">+</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {pillar.url ? (
                    <a
                      className="ecosystem-product-link"
                      href={pillar.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {pillar.action}
                      <ArrowUpRight size={18} />
                    </a>
                  ) : (
                    <span className="ecosystem-product-coming">
                      {pillar.action}
                    </span>
                  )}
                </div>

                <div className="ecosystem-product-art" aria-hidden="true">
                  <div className="ecosystem-art-orbit art-orbit-one" />
                  <div className="ecosystem-art-orbit art-orbit-two" />
                  <div className="ecosystem-art-symbol">
                    <Icon size={76} strokeWidth={1.1} />
                  </div>
                  <span className="ecosystem-art-index">{pillar.number}</span>
                  <span className="ecosystem-art-caption">
                    AFROMIND / {pillar.role}
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      <section className="ecosystem-architecture">
        <span className="ecosystem-section-label">02 / HOW IT CONNECTS</span>
        <h2>
          Different capabilities.
          <br />
          <span>One connected vision.</span>
        </h2>
        <p className="ecosystem-architecture-intro">
          Our ecosystem is built around three complementary layers:
          foundation, intelligence and execution.
        </p>

        <div className="ecosystem-architecture-grid">
          {architecture.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="ecosystem-architecture-item" key={item.name}>
                <div className={`architecture-icon architecture-${item.color}`}>
                  <Icon size={29} />
                </div>
                <span>{item.name}</span>
                <h3>{item.product}</h3>
                <p>{item.description}</p>
                {index < architecture.length - 1 && (
                  <div className="architecture-connector">
                    <ArrowUpRight size={20} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="ecosystem-vision">
        <div className="ecosystem-vision-glow" />
        <span className="ecosystem-section-label">03 / THE BIGGER VISION</span>
        <Code2 size={34} className="ecosystem-vision-icon" />
        <h2>
          BUILT IN AFRICA.
          <br />
          <span>ENGINEERED FOR THE WORLD.</span>
        </h2>
        <p>
          Afromind is building technology with purpose — creating useful
          digital products, intelligent systems and connected experiences
          that move businesses and people forward.
        </p>
        <a href="https://www.afromindtech.co.za/#contact">
          Build with Afromind <ArrowUpRight size={18} />
        </a>
      </section>
    </main>
  );
}
