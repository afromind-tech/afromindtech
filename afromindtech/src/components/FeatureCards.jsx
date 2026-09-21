import {
  Globe,
  Cloud,
  Smartphone,
  Brain,
  Bot,
  Settings,
} from "lucide-react";

const serviceIcons = {
  "Website Development": Globe,
  "SaaS Platforms": Cloud,
  "Mobile Applications": Smartphone,
  "Machine Learning": Brain,
  "AI Agents": Bot,
  "AI Automation": Settings,
};

export default function FeatureCards({ items }) {
  return (
    <div className="feature-grid">
      {items.map((item) => {
        const Icon = serviceIcons[item.title] || Settings;

        return (
          <article
            className="feature-box"
            key={item.title}
          >
            <div className="feature-symbol">
              <Icon
                size={42}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </div>

            <h3 className="feature-title">
              {item.title}
            </h3>

            <p className="feature-description">
              {item.description}
            </p>

            <ul>
              {item.features.map((feature) => (
                <li key={feature}>
                  {feature}
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
