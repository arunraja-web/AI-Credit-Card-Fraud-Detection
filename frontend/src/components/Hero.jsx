import { ShieldCheck, BrainCircuit, CreditCard } from "lucide-react";

function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-950 via-black to-slate-900 text-white rounded-2xl shadow-2xl overflow-hidden">

      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}

          <div>

            <span className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <ShieldCheck size={18} />
              Machine Learning Security
            </span>

            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight">

              AI Credit Card
              <br />

              <span className="text-emerald-400">
                Fraud Detection
              </span>

            </h1>

            <p className="mt-6 text-slate-400 text-lg leading-8">

              Detect fraudulent credit card transactions using
              <span className="text-white font-semibold">
                {" "}Random Forest
              </span>
              {" "}and
              <span className="text-white font-semibold">
                {" "}SMOTE
              </span>
              . Upload transaction data and get instant fraud predictions with AI-powered analytics.

            </p>

            <div className="flex gap-4 mt-8">

              <button className="bg-emerald-500 hover:bg-emerald-600 transition px-6 py-3 rounded-lg font-semibold">

                Get Started

              </button>

              <button className="border border-slate-700 hover:border-emerald-500 transition px-6 py-3 rounded-lg">

                View Analytics

              </button>

            </div>

          </div>

          {/* Right Side */}

          <div className="grid gap-6">

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

              <div className="flex items-center gap-4">

                <div className="bg-emerald-500 p-4 rounded-xl">

                  <BrainCircuit size={30} />

                </div>

                <div>

                  <h2 className="text-xl font-bold">

                    AI Model

                  </h2>

                  <p className="text-slate-400">

                    Random Forest + SMOTE

                  </p>

                </div>

              </div>

            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

              <div className="flex items-center gap-4">

                <div className="bg-blue-600 p-4 rounded-xl">

                  <CreditCard size={30} />

                </div>

                <div>

                  <h2 className="text-xl font-bold">

                    Dataset

                  </h2>

                  <p className="text-slate-400">

                    284,807 Credit Card Transactions

                  </p>

                </div>

              </div>

            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

              <div className="flex items-center gap-4">

                <div className="bg-red-600 p-4 rounded-xl">

                  <ShieldCheck size={30} />

                </div>

                <div>

                  <h2 className="text-xl font-bold">

                    Fraud Detection

                  </h2>

                  <p className="text-slate-400">

                    Binary Classification Model

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;