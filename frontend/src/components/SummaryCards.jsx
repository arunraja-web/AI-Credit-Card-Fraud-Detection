import { CreditCard, ShieldCheck, ShieldAlert } from "lucide-react";

function SummaryCards({ result }) {
  if (!result) return null;

  const cards = [
    {
      title: "Total Transactions",
      value: result["Total Transactions"],
      icon: <CreditCard size={35} />,
      bg: "bg-blue-600",
    },
    {
      title: "Genuine",
      value: result.Genuine,
      icon: <ShieldCheck size={35} />,
      bg: "bg-green-600",
    },
    {
      title: "Fraud",
      value: result.Fraud,
      icon: <ShieldAlert size={35} />,
      bg: "bg-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

      {cards.map((card, index) => (

        <div
          key={index}
          className={`${card.bg} text-white rounded-xl shadow-lg p-6 hover:scale-105 transition duration-300`}
        >

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm opacity-80">
                {card.title}
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {card.value}
              </h2>

            </div>

            {card.icon}

          </div>

        </div>

      ))}

    </div>
  );
}

export default SummaryCards;