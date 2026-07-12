import { useState } from "react";

import Navbar from "../components/Navbar";
import UploadCard from "../components/UploadCard";
import SummaryCards from "../components/SummaryCards";
import FraudPieChart from "../components/FraudPieChart";
import PredictionTable from "../components/PredictionTable";
import DownloadButton from "../components/DownloadButton";
import Footer from "../components/Footer";

function Home() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="bg-white text-black rounded-2xl shadow-2xl overflow-hidden mt-10 mx-6">

        <div className="max-w-7xl mx-auto px-6 py-16">

          <h1 className="text-5xl font-bold">
            AI Credit Card Fraud Detection
          </h1>

          <p className="mt-4 text-blue-800 text-lg max-w-3xl">
            Detect fraudulent credit card transactions using
            <span className="font-semibold"> Random Forest </span>
            and
            <span className="font-semibold"> SMOTE </span>
            Machine Learning model.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

            <div className="bg-slate-200 text-black rounded-xl p-6 shadow">

              <h2 className="text-lg font-semibold">
                Algorithm
              </h2>

              <p className="mt-3 text-blue-700 font-bold">
                Random Forest
              </p>

            </div>

            <div className="bg-slate-200 text-black rounded-xl p-6 shadow">

              <h2 className="text-lg font-semibold">
                Data Balancing
              </h2>

              <p className="mt-3 text-green-700 font-bold">
                SMOTE
              </p>

            </div>

            <div className="bg-slate-200 text-black rounded-xl p-6 shadow">

              <h2 className="text-lg font-semibold">
                Dataset
              </h2>

              <p className="mt-3 text-red-600 font-bold">
                Credit Card Transactions
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Main Dashboard */}
      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Upload */}
        <UploadCard setResult={setResult} />

        {/* Summary Cards */}
        {result && <SummaryCards result={result} />}

        {/* Chart + Model Info */}
        {result && (

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">

            <FraudPieChart result={result} />

            <div className="bg-white rounded-xl shadow-lg p-8">

              <h2 className="text-2xl font-bold mb-6">
                Model Information
              </h2>

              <table className="w-full">

                <tbody>

                  <tr className="border-b">

                    <td className="py-3 font-semibold">
                      Algorithm
                    </td>

                    <td>
                      Random Forest
                    </td>

                  </tr>

                  <tr className="border-b">

                    <td className="py-3 font-semibold">
                      Balancing
                    </td>

                    <td>
                      SMOTE
                    </td>

                  </tr>

                  <tr className="border-b">

                    <td className="py-3 font-semibold">
                      Dataset
                    </td>

                    <td>
                      Kaggle Credit Card Fraud
                    </td>

                  </tr>

                  <tr className="border-b">

                    <td className="py-3 font-semibold">
                      Model Type
                    </td>

                    <td>
                      Binary Classification
                    </td>

                  </tr>

                  <tr>

                    <td className="py-3 font-semibold">
                      Status
                    </td>

                    <td className="text-green-600 font-bold">
                      Ready
                    </td>

                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        )}

        {/* Prediction Table */}
        {result && <PredictionTable result={result} />}

        {/* Download Button */}
        <div className="flex justify-end">
          <DownloadButton result={result} />
        </div>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default Home;