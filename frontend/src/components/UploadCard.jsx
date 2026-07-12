import { useState } from "react";
import { Upload, LoaderCircle } from "lucide-react";
import api from "../services/api";

function UploadCard({ setResult }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!file) {
      alert("Please select a CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await api.post("/predict", formData);

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Prediction failed. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-xl rounded-xl p-8 mt-8">

      <h2 className="text-2xl font-bold mb-2">
        Upload Credit Card Dataset
      </h2>

      <p className="text-gray-500 mb-6">
        Upload the creditcard.csv dataset to detect fraudulent transactions.
      </p>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
        className="border rounded-lg p-3 w-full"
      />

      <button
        onClick={handlePredict}
        disabled={loading}
        className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg flex justify-center items-center gap-2 transition"
      >
        {loading ? (
          <>
            <LoaderCircle className="animate-spin" size={20} />
            Predicting...
          </>
        ) : (
          <>
            <Upload size={20} />
            Upload & Predict
          </>
        )}
      </button>
    </div>
  );
}

export default UploadCard;