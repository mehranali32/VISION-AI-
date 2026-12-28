import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Crown,
  HelpCircle,
  Sparkles,
  Zap,
} from "lucide-react";

type BillingCycle = "monthly" | "yearly";

const plans = [
  {
    name: "Free",
    description: "Explore AI video creation with the essentials.",
    monthly: 0,
    yearly: 0,
    credits: "100",
    popular: false,
    icon: Sparkles,
    button: "Get Started",
    buttonStyle:
      "border border-white/10 bg-white/5 hover:bg-white/10",
    features: [
      "100 AI credits",
      "720p video export",
      "Basic AI video generation",
      "Basic AI voices",
      "Auto captions",
      "3 projects",
      "Watermarked exports",
    ],
  },
  {
    name: "Pro",
    description: "Everything you need to create professional AI videos.",
    monthly: 19,
    yearly: 15,
    credits: "1,000",
    popular: true,
    icon: Crown,
    button: "Choose Pro",
    buttonStyle:
      "bg-linear-to-r from-violet-600 to-cyan-500 hover:scale-[1.02]",
    features: [
      "1,000 AI credits",
      "1080p video export",
      "Advanced AI video generation",
      "Premium AI voices",
      "AI script generator",
      "Image to video",
      "Unlimited projects",
      "No watermark",
      "Priority generation",
    ],
  },
  {
    name: "Studio",
    description: "Advanced creative power for high-volume production.",
    monthly: 49,
    yearly: 39,
    credits: "3,000",
    popular: false,
    icon: Zap,
    button: "Choose Studio",
    buttonStyle:
      "border border-cyan-400/20 bg-cyan-400/10 hover:bg-cyan-400/20",
    features: [
      "3,000 AI credits",
      "4K video export",
      "Everything in Pro",
      "Premium AI voices",
      "Advanced video styles",
      "Priority rendering",
      "Commercial usage",
      "Unlimited projects",
      "Early access to new AI tools",
    ],
  },
];

const comparisonRows = [
  ["AI Credits", "100", "1,000", "3,000"],
  ["Video Quality", "720p", "1080p", "4K"],
  ["AI Video Generation", "Basic", "Advanced", "Advanced+"],
  ["AI Voice", "Basic", "Premium", "Premium"],
  ["Image to Video", "—", "✓", "✓"],
  ["AI Script Generator", "✓", "✓", "✓"],
  ["Auto Captions", "✓", "✓", "✓"],
  ["Projects", "3", "Unlimited", "Unlimited"],
  ["Watermark", "Yes", "No", "No"],
  ["Priority Rendering", "—", "✓", "✓"],
  ["Commercial Usage", "—", "✓", "✓"],
  ["4K Export", "—", "—", "✓"],
];

const faqs = [
  {
    question: "What are AI credits?",
    answer:
      "AI credits are used when generating videos and other AI-powered content. Different generation features can use different amounts of credits depending on the processing required.",
  },
  {
    question: "Can I change my plan later?",
    answer:
      "Yes. Your subscription system will allow you to upgrade or downgrade your plan whenever you need. Billing changes will be handled through the payment provider once payments are connected.",
  },
  {
    question: "Do unused credits expire?",
    answer:
      "Credit expiration can depend on your subscription configuration. For the final product, this rule will be handled by the backend and clearly shown in your account.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes. Subscription cancellation will be available from your account settings once the payment system is connected.",
  },
  {
    question: "Is there a free plan?",
    answer:
      "Yes. The Free plan lets you test the core AI video creation experience before upgrading.",
  },
];

function Pricing() {
  const [billingCycle, setBillingCycle] =
    useState<BillingCycle>("monthly");

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handlePlanClick = (planName: string) => {
    /*
      BACKEND / PAYMENT INTEGRATION:

      Later connect this to your subscription API.

      Example:

      await axios.post("/api/subscriptions/create-checkout", {
        plan: planName,
        billingCycle,
      });

      Then redirect the user to Stripe/another payment provider.
    */

    console.log("Selected plan:", planName, billingCycle);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-linear-to-br from-slate-950 via-violet-950/20 to-slate-950 px-4 pb-20 pt-28 text-white sm:px-6 sm:pt-32">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-cyan-500">
              <Sparkles className="h-4 w-4" />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400 sm:text-sm sm:tracking-[0.3em]">
              Simple Pricing
            </p>
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-6xl">
            Choose Your{" "}
            <span className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Plan
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/60 sm:mt-5 sm:text-base">
            Start creating AI videos today and upgrade whenever you need
            more creative power.
          </p>

          {/* Billing Toggle */}
          <div className="mt-8 inline-flex rounded-2xl border border-white/10 bg-white/5 p-1.5 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`rounded-xl px-5 py-2.5 text-xs font-semibold transition sm:px-6 sm:text-sm ${
                billingCycle === "monthly"
                  ? "bg-white text-slate-950 shadow-lg"
                  : "text-white/50 hover:text-white"
              }`}
            >
              Monthly
            </button>

            <button
              type="button"
              onClick={() => setBillingCycle("yearly")}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition sm:px-6 sm:text-sm ${
                billingCycle === "yearly"
                  ? "bg-white text-slate-950 shadow-lg"
                  : "text-white/50 hover:text-white"
              }`}
            >
              Yearly
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-bold text-emerald-400">
                SAVE
              </span>
            </button>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="mx-auto mt-12 grid max-w-6xl gap-5 lg:grid-cols-3 lg:gap-6">
          {plans.map((plan) => {
            const Icon = plan.icon;

            const price =
              billingCycle === "monthly"
                ? plan.monthly
                : plan.yearly;

            return (
              <article
                key={plan.name}
                className={`relative flex flex-col rounded-3xl p-6 transition sm:p-7 ${
                  plan.popular
                    ? "border border-violet-400/30 bg-linear-to-b from-violet-500/15 via-white/5 to-white/5 shadow-2xl shadow-violet-950/30 lg:-translate-y-3"
                    : "border border-white/10 bg-white/5 backdrop-blur-xl hover:border-white/20 hover:bg-white/[0.07]"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-linear-to-r from-violet-600 to-fuchsia-500 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider shadow-lg">
                    <Crown className="h-3 w-3" />
                    Most Popular
                  </div>
                )}

                {/* Plan Icon */}
                <div
                  className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${
                    plan.popular
                      ? "bg-violet-500/15 text-violet-300"
                      : "bg-white/5 text-white/60"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h2 className="text-xl font-bold">{plan.name}</h2>

                <p className="mt-2 min-h-10 text-sm leading-5 text-white/45">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mt-6 flex items-end gap-1">
                  <span className="text-4xl font-bold tracking-tight sm:text-5xl">
                    ${price}
                  </span>

                  <span className="mb-1.5 text-sm text-white/35">
                    / month
                  </span>
                </div>

                {billingCycle === "yearly" && plan.monthly > 0 && (
                  <p className="mt-2 text-xs text-emerald-400">
                    Billed annually
                  </p>
                )}

                {/* Credits */}
                <div className="mt-6 flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-4 py-3">
                  <Sparkles className="h-4 w-4 text-violet-400" />

                  <span className="text-xs text-white/50">
                    AI Credits
                  </span>

                  <span className="ml-auto text-sm font-bold">
                    {plan.credits}
                  </span>
                </div>

                {/* Button */}
                <button
                  type="button"
                  onClick={() => handlePlanClick(plan.name)}
                  className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition ${plan.buttonStyle}`}
                >
                  {plan.button}

                  {plan.name !== "Free" && (
                    <Zap className="h-4 w-4" />
                  )}
                </button>

                {/* Features */}
                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/40">
                    What's included
                  </p>

                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs text-white/65"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-400/10">
                          <Check className="h-2.5 w-2.5 text-emerald-400" />
                        </span>

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </section>

        {/* Trust Section */}
        <section className="mx-auto mt-12 max-w-5xl">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                title: "No hidden fees",
                text: "Clear and simple pricing.",
              },
              {
                title: "Cancel anytime",
                text: "No long-term commitment.",
              },
              {
                title: "Secure billing",
                text: "Payments handled securely.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center"
              >
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="mt-1 text-xs text-white/35">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison */}
        <section className="mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
              Compare Plans
            </p>

            <h2 className="mt-3 text-2xl font-bold sm:text-4xl">
              Everything you need to create
            </h2>

            <p className="mt-3 text-sm text-white/45">
              Compare the tools and limits available in each plan.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="mt-10 hidden overflow-hidden rounded-3xl border border-white/10 bg-white/5 md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-180 border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="px-6 py-5 text-sm font-semibold">
                      Feature
                    </th>
                    <th className="px-6 py-5 text-sm font-semibold">
                      Free
                    </th>
                    <th className="px-6 py-5 text-sm font-semibold text-violet-300">
                      Pro
                    </th>
                    <th className="px-6 py-5 text-sm font-semibold text-cyan-300">
                      Studio
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {comparisonRows.map((row) => (
                    <tr
                      key={row[0]}
                      className="border-b border-white/5 last:border-0"
                    >
                      <td className="px-6 py-4 text-sm text-white/65">
                        {row[0]}
                      </td>

                      <td className="px-6 py-4 text-sm text-white/40">
                        {row[1]}
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-white/75">
                        {row[2]}
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-white/75">
                        {row[3]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Comparison */}
          <div className="mt-8 space-y-4 md:hidden">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold">{plan.name}</h3>

                  <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] text-white/40">
                    {plan.credits} credits
                  </span>
                </div>

                <div className="space-y-3">
                  {comparisonRows.map((row) => (
                    <div
                      key={row[0]}
                      className="flex items-center justify-between gap-4 border-b border-white/5 pb-2.5 last:border-0 last:pb-0"
                    >
                      <span className="text-xs text-white/40">
                        {row[0]}
                      </span>

                      <span className="text-xs font-medium text-white/70">
                        {plan.name === "Free"
                          ? row[1]
                          : plan.name === "Pro"
                            ? row[2]
                            : row[3]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto mt-20 max-w-3xl">
          <div className="text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10">
              <HelpCircle className="h-5 w-5 text-violet-400" />
            </div>

            <h2 className="mt-4 text-2xl font-bold sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-3 text-sm text-white/45">
              Everything you need to know about plans and credits.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(isOpen ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <span className="text-sm font-semibold">
                      {faq.question}
                    </span>

                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-violet-400" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-white/40" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/10 px-5 pb-5 pt-4 sm:px-6">
                      <p className="text-sm leading-6 text-white/45">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-20 overflow-hidden rounded-3xl border border-violet-400/20 bg-linear-to-r from-violet-600/15 via-fuchsia-500/10 to-cyan-500/15 p-7 text-center sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-violet-500 to-cyan-500">
            <Sparkles className="h-5 w-5" />
          </div>

          <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
            Ready to create something amazing?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/45">
            Start with the free plan and turn your ideas into professional
            AI videos.
          </p>

          <Link
            to="/create"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan-50"
          >
            <Sparkles className="h-4 w-4" />
            Start Creating
          </Link>
        </section>
      </div>
    </main>
  );
}

export default Pricing;