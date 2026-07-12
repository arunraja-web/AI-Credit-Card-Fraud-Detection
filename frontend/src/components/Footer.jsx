import { Code2, BrainCircuit, ShieldCheck } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">

        <div>
          <h2 className="text-xl font-bold">
            AI Credit Card Fraud Detection
          </h2>

          <p className="text-slate-400">
            Built with React • FastAPI • Random Forest • SMOTE
          </p>
        </div>

        <div className="flex gap-5">
          <Code2 size={28} />
          <BrainCircuit size={28} />
          <ShieldCheck size={28} />
        </div>

      </div>
    </footer>
  );
}

export default Footer;