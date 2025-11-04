
import React, { useState } from 'react';
import { Friend, Transaction, TransactionDirection, TransactionStatus, TransactionType } from '../types';

interface AddTransactionFormProps {
  friend: Friend;
  onAddTransaction: (newTransaction: Omit<Transaction, 'id'>) => void;
  onClose: () => void;
}

const AddTransactionForm: React.FC<AddTransactionFormProps> = ({ friend, onAddTransaction, onClose }) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [direction, setDirection] = useState<TransactionDirection>(TransactionDirection.SENT);
  const [type, setType] = useState<TransactionType>(TransactionType.ONLINE);
  const [status, setStatus] = useState<TransactionStatus>(TransactionStatus.PENDING);
  // In a real app, you would handle file uploads and get URLs.
  const [proofs, setProofs] = useState<File[]>([]); 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTransaction: Omit<Transaction, 'id'> = {
      friendId: friend.id,
      amount: parseFloat(amount),
      date: new Date().toISOString(),
      description,
      direction,
      type,
      status,
      proofUrls: [], // Placeholder for uploaded proof URLs
    };
    onAddTransaction(newTransaction);
    onClose();
  };

  const handleProofChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setProofs(Array.from(e.target.files));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-300">Friend</label>
        <div className="mt-1 p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-400">
          {friend.name}
        </div>
      </div>

      <div>
        <label htmlFor="direction" className="block text-sm font-medium text-gray-300">Transaction Direction</label>
        <div className="mt-2 flex rounded-md shadow-sm">
          <button type="button" onClick={() => setDirection(TransactionDirection.SENT)} className={`flex-1 p-3 rounded-l-md ${direction === TransactionDirection.SENT ? 'bg-teal-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>I Sent</button>
          <button type="button" onClick={() => setDirection(TransactionDirection.RECEIVED)} className={`flex-1 p-3 rounded-r-md ${direction === TransactionDirection.RECEIVED ? 'bg-rose-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>I Received</button>
        </div>
      </div>
      
      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-gray-300">Amount (PKR)</label>
        <input
          type="number"
          id="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm p-3"
          placeholder="5000"
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-300">Description</label>
        <input
          type="text"
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm p-3"
          placeholder="e.g., For lunch"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-300">Type</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value as TransactionType)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm p-3">
            {Object.values(TransactionType).map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-300">Status</label>
          <select id="status" value={status} onChange={(e) => setStatus(e.target.value as TransactionStatus)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm p-3">
             {Object.values(TransactionStatus).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div>
          <label className="block text-sm font-medium text-gray-300">Upload Proof (Optional)</label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-gray-400">
                      <label htmlFor="file-upload" className="relative cursor-pointer bg-gray-800 rounded-md font-medium text-teal-400 hover:text-teal-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-gray-800 focus-within:ring-teal-500">
                          <span>Upload a file</span>
                          <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple onChange={handleProofChange} />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  {proofs.length > 0 && <p className="text-xs text-teal-400 pt-2">{proofs.length} file(s) selected</p>}
              </div>
          </div>
      </div>
      
      <div className="flex justify-end space-x-4">
        <button type="button" onClick={onClose} className="py-2 px-4 border border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-300 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-500">
          Cancel
        </button>
        <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500">
          Add Transaction
        </button>
      </div>
    </form>
  );
};

export default AddTransactionForm;
