
import React, { useState, useMemo } from 'react';
import { Friend, Transaction, TransactionStatus, TransactionType } from '../types';
import { ArrowLeftIcon, CheckCircleIcon, DownloadIcon, PlusIcon, SearchIcon } from './Icons';
import SummaryCard from './SummaryCard';
import ProofGallery from './ProofGallery';
import TransactionList from './TransactionList';
import Modal from './Modal';
import AddTransactionForm from './AddTransactionForm';

interface FriendDetailProps {
  friend: Friend;
  transactions: Transaction[];
  onGoBack: () => void;
  onAddTransaction: (newTransaction: Omit<Transaction, 'id'>) => void;
}

const FriendDetail: React.FC<FriendDetailProps> = ({ friend, transactions, onGoBack, onAddTransaction }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<TransactionType | 'all'>('all');
  
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [isProofModalOpen, setProofModalOpen] = useState(false);
  const [selectedProofUrl, setSelectedProofUrl] = useState<string | null>(null);

  const handleProofClick = (url: string) => {
    setSelectedProofUrl(url);
    setProofModalOpen(true);
  };

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(tx => {
        const matchesSearch = tx.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || tx.status === statusFilter;
        const matchesType = typeFilter === 'all' || tx.type === typeFilter;
        return matchesSearch && matchesStatus && matchesType;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, searchTerm, statusFilter, typeFilter]);
  
  const balanceStatus = friend.outstandingBalance > 0 ? 'They Owe You' : friend.outstandingBalance < 0 ? 'You Owe Them' : 'Settled Up';
  const balanceColor = friend.outstandingBalance > 0 ? 'text-green-400' : friend.outstandingBalance < 0 ? 'text-rose-400' : 'text-gray-400';

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="p-4 flex items-center space-x-4 bg-gray-800/50 backdrop-blur-sm sticky top-0 z-20 border-b border-gray-700">
        <button onClick={onGoBack} className="p-2 rounded-full hover:bg-gray-700">
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <img src={friend.avatarUrl} alt={friend.name} className="w-12 h-12 rounded-full" />
        <div>
          <h1 className="text-xl font-bold">{friend.name}</h1>
          <p className="text-sm text-gray-400">{friend.phone}</p>
        </div>
        <div className="flex-grow text-right">
            <p className={`text-2xl font-extrabold ${balanceColor}`}>PKR {Math.abs(friend.outstandingBalance).toLocaleString()}</p>
            <p className={`text-xs font-medium ${balanceColor}`}>{balanceStatus}</p>
        </div>
      </header>

      <main className="p-4 md:p-6 space-y-6">
        {/* Summary Strip */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SummaryCard title="Total Sent" amount={friend.totalSentToFriend} colorClass="text-rose-400" description="Money you sent to them" />
          <SummaryCard title="Total Received" amount={friend.totalReceivedFromFriend} colorClass="text-green-400" description="Money you received from them" />
          <SummaryCard title="Net Balance" amount={friend.outstandingBalance} colorClass={balanceColor} description={balanceStatus} />
        </section>

        {/* Quick Actions */}
        <section className="flex flex-wrap gap-2">
          <button onClick={() => setAddModalOpen(true)} className="flex-1 text-sm bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors">
            <PlusIcon className="w-5 h-5" />
            <span>Add Payment</span>
          </button>
          <button className="flex-1 text-sm bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors">
            <CheckCircleIcon className="w-5 h-5" />
            <span>Mark Settlement</span>
          </button>
          <button className="flex-1 text-sm bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors">
            <DownloadIcon className="w-5 h-5" />
            <span>Export History</span>
          </button>
        </section>

        {/* Proof Gallery */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Proof Gallery</h2>
          <ProofGallery transactions={transactions} onProofClick={handleProofClick} />
        </section>

        {/* Full Transaction List */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold">Transaction History</h2>
          
          {/* Filters and Search */}
          <div className="space-y-4">
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <SearchIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search in descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full rounded-md border-0 bg-gray-700 py-2.5 pl-10 pr-3 text-white ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-teal-500 sm:text-sm"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
               <select value={typeFilter} onChange={e => setTypeFilter(e.target.value as TransactionType | 'all')} className="flex-1 block w-full rounded-md border-0 bg-gray-700 py-2.5 px-3 text-white ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-teal-500 sm:text-sm">
                <option value="all">All Types</option>
                {Object.values(TransactionType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as TransactionStatus | 'all')} className="flex-1 block w-full rounded-md border-0 bg-gray-700 py-2.5 px-3 text-white ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-teal-500 sm:text-sm">
                <option value="all">All Statuses</option>
                {Object.values(TransactionStatus).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <TransactionList transactions={filteredTransactions} />
        </section>
      </main>

      {/* Modals */}
      <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title="Add New Transaction">
        <AddTransactionForm friend={friend} onAddTransaction={onAddTransaction} onClose={() => setAddModalOpen(false)} />
      </Modal>

      <Modal isOpen={isProofModalOpen} onClose={() => setProofModalOpen(false)} title="View Proof">
        {selectedProofUrl && <img src={selectedProofUrl} alt="Enlarged proof" className="w-full h-auto rounded-lg" />}
      </Modal>
    </div>
  );
};

export default FriendDetail;
