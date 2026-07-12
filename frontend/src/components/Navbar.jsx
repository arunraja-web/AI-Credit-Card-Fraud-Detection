import { ShieldCheck } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-black border-b border-slate-800 text-white shadow-md">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="flex items-center gap-3">

          <ShieldCheck size={32} />

          <div>

            <h1 className="text-2xl font-bold">
              AI Credit Card Fraud Detection
            </h1>

            <p className="text-blue-200 text-sm">
              Random Forest + SMOTE
            </p>

          </div>

        </div>

        <div className="text-sm">

          Machine Learning Dashboard

        </div>

      </div>

    </nav>
  );
}

export default Navbar;