
import React from 'react';

interface SummaryCardProps {
  title: string;
  amount: number;
  colorClass: string;
  description?: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, amount, colorClass, description }) => {
  const formattedAmount = `PKR ${Math.abs(amount).toLocaleString()}`;

  return (
    <div className="bg-gray-800 p-4 rounded-xl shadow-lg flex-1">
      <h3 className="text-sm font-medium text-gray-400">{title}</h3>
      <p className={`text-2xl font-extrabold ${colorClass}`}>{formattedAmount}</p>
      {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
    </div>
  );
};

export default SummaryCard;
