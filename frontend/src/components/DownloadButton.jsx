function DownloadButton({ result }) {

  if (!result) return null;

  const downloadCSV = () => {

    const rows = [
      ["Transaction", "Prediction", "Confidence"],
    ];

    result.Results.forEach((item) => {

      rows.push([
        item.Transaction,
        item.Prediction,
        item.Confidence,
      ]);

    });

    const csv = rows
      .map((e) => e.join(","))
      .join("\n");

    const blob = new Blob(
      [csv],
      {
        type: "text/csv",
      }
    );

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "prediction_results.csv";

    link.click();
  };

  return (
    <button
      onClick={downloadCSV}
      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg mt-6"
    >
      Download Prediction Results
    </button>
  );
}

export default DownloadButton;