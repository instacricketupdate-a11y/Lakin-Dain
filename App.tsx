
import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import FriendDetail from './components/FriendDetail';
import { friendsData, transactionsData } from './data/mockData';
import { Friend, Transaction, TransactionDirection } from './types';

const App: React.FC = () => {
  const [friends, setFriends] = useState<Friend[]>(friendsData);
  const [transactions, setTransactions] = useState<Transaction[]>(transactionsData);
  const [selectedFriendId, setSelectedFriendId] = useState<string | null>(null);

  const handleSelectFriend = (friendId: string) => {
    setSelectedFriendId(friendId);
  };

  const handleGoBack = () => {
    setSelectedFriendId(null);
  };

  const handleAddTransaction = (newTransactionData: Omit<Transaction, 'id'>) => {
    // 1. Create the new transaction object with a unique ID
    const newTransaction: Transaction = {
      ...newTransactionData,
      id: `t${Date.now()}`
    };

    // 2. Add the new transaction to the list
    const updatedTransactions = [...transactions, newTransaction];
    setTransactions(updatedTransactions);

    // 3. Find the friend and update their aggregate fields
    // This simulates the Cloud Function logic that would run on the backend
    const friendToUpdate = friends.find(f => f.id === newTransaction.friendId);
    if (friendToUpdate) {
      const updatedFriend = { ...friendToUpdate };
      if (newTransaction.direction === TransactionDirection.SENT) {
        updatedFriend.totalSentToFriend += newTransaction.amount;
        updatedFriend.outstandingBalance += newTransaction.amount;
      } else { // Received
        updatedFriend.totalReceivedFromFriend += newTransaction.amount;
        updatedFriend.outstandingBalance -= newTransaction.amount;
      }
      
      const updatedFriends = friends.map(f => f.id === updatedFriend.id ? updatedFriend : f);
      setFriends(updatedFriends);
    }
  };

  const selectedFriend = friends.find(f => f.id === selectedFriendId);
  const friendTransactions = transactions.filter(t => t.friendId === selectedFriendId);

  return (
    <div className="w-full max-w-4xl mx-auto bg-gray-900">
      {selectedFriend ? (
        <FriendDetail 
          friend={selectedFriend}
          transactions={friendTransactions}
          onGoBack={handleGoBack}
          onAddTransaction={handleAddTransaction}
        />
      ) : (
        <Dashboard friends={friends} onSelectFriend={handleSelectFriend} />
      )}
    </div>
  );
};

export default App;
