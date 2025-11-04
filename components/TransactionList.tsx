
import React from 'react';
import { Transaction, TransactionDirection, TransactionStatus } from '../types';

interface TransactionItemProps {
  transaction: Transaction;
}

const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const isSent = transaction.direction === TransactionDirection.SENT;
  const amountColor = isSent ? 'text-rose-400' : 'text-green-400';
  const amountPrefix = isSent ? '-' : '+';

  return (
    <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors duration-200">
      <div className="flex items-center space-x-4">
        {transaction.proofUrls.length > 0 ? (
          <img src={transaction.proofUrls[0]} alt="proof" className="w-10 h-10 rounded-md object-cover"/>
        ) : (
          <div className="w-10 h-10 rounded-md bg-gray-700 flex items-center justify-center text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" /></svg>
          </div>
        )}
        <div>
          <p className="font-semibold text-white">{transaction.description}</p>
          <p className="text-sm text-gray-400">
            {new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            <span className="mx-2">&bull;</span>
            {transaction.type}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className={`font-bold text-lg ${amountColor}`}>
          {amountPrefix} PKR {transaction.amount.toLocaleString()}
        </p>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${transaction.status === TransactionStatus.SETTLED ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'}`}>
          {transaction.status}
        </span>
      </div>
    </div>
  );
};

interface TransactionListProps {
  transactions: Transaction[];
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-400">No transactions match your search.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map(tx => (
        <TransactionItem key={tx.id} transaction={tx} />
      ))}
    </div>
  );
};

export default TransactionList;
