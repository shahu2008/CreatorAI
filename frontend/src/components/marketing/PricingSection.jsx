import Container from "../ui/Container";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "₹0",
    description: "Perfect for trying CreatorAI.",
    features: [
      "AI Chat",
      "Blog Writer",
      "10 AI generations/day",
      "Community Support",
    ],
  },
  {
    name: "Pro",
    price: "₹499",
    popular: true,
    description: "Everything you need to create at scale.",
    features: [
      "Unlimited AI generations",
      "All AI tools",
      "Priority responses",
      "Markdown export",
      "Chat history",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For teams and businesses.",
    features: [
      "Unlimited usage",
      "Dedicated support",
      "Custom integrations",
      "Team workspace",
    ],
  },
];

function PricingSection() {
  return (
    <section className="py-32">
      <Container>

        <div className="mb-20 text-center">

          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-5 py-2 text-pink-300">
            Pricing
          </span>

          <h2 className="mt-8 text-5xl font-bold text-white">
            Simple Pricing
          </h2>

          <p className="mt-6 text-lg text-zinc-400">
            Choose the plan that fits your workflow.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {plans.map((plan) => (

            <div
              key={plan.name}
              className={`rounded-3xl border p-8 backdrop-blur-xl ${
                plan.popular
                  ? "border-pink-500 bg-white/10 shadow-[0_20px_80px_rgba(255,79,163,0.25)]"
                  : "border-white/10 bg-white/5"
              }`}
            >

              {plan.popular && (
                <div className="mb-6 inline-block rounded-full bg-pink-500 px-4 py-1 text-sm">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold">
                {plan.name}
              </h3>

              <div className="my-6 text-5xl font-black">
                {plan.price}
              </div>

              <p className="mb-8 text-zinc-400">
                {plan.description}
              </p>

              <div className="space-y-4">

                {plan.features.map((feature) => (

                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >

                    <Check
                      size={18}
                      className="text-pink-400"
                    />

                    {feature}

                  </div>

                ))}

              </div>

              <button className="mt-10 w-full rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 py-3 font-semibold">
                Get Started
              </button>

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
}

export default PricingSection;