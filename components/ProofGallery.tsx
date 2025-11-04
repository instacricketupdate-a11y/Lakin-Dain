
import React from 'react';
import { Transaction } from '../types';

interface ProofGalleryProps {
  transactions: Transaction[];
  onProofClick: (url: string) => void;
}

const ProofGallery: React.FC<ProofGalleryProps> = ({ transactions, onProofClick }) => {
  const allProofs = transactions.flatMap(t => 
    t.proofUrls.map(url => ({
      url,
      transactionDate: new Date(t.date).toLocaleDateString(),
      amount: t.amount,
    }))
  );

  if (allProofs.length === 0) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold text-white">No Receipts Yet</h3>
        <p className="text-gray-400 mt-2">Tap '+ Add Payment' to add a transaction or upload proof.</p>
      </div>
    );
  }

  return (
    <div className="flex overflow-x-auto space-x-4 p-1 -mx-4 px-4">
      {allProofs.map((proof, index) => (
        <div 
          key={index} 
          className="relative flex-shrink-0 w-32 h-32 rounded-lg overflow-hidden cursor-pointer group"
          onClick={() => onProofClick(proof.url)}
        >
          <img src={proof.url} alt={`Proof ${index + 1}`} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-2 text-white">
            <p className="text-xs font-semibold">PKR {proof.amount.toLocaleString()}</p>
            <p className="text-[10px] text-gray-300">{proof.transactionDate}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProofGallery;
