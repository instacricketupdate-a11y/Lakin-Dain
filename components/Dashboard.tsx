
import React from 'react';
import { Friend } from '../types';

interface DashboardProps {
  friends: Friend[];
  onSelectFriend: (friendId: string) => void;
}

const FriendCard: React.FC<{ friend: Friend; onClick: () => void }> = ({ friend, onClick }) => {
  const balanceColor = friend.outstandingBalance > 0 ? 'text-green-400' : friend.outstandingBalance < 0 ? 'text-rose-400' : 'text-gray-400';
  const balanceText = friend.outstandingBalance > 0 ? 'They Owe You' : friend.outstandingBalance < 0 ? 'You Owe Them' : 'Settled';

  return (
    <div
      onClick={onClick}
      className="bg-gray-800 rounded-lg p-4 flex items-center justify-between cursor-pointer hover:bg-gray-700 transition-all duration-200 shadow-lg"
    >
      <div className="flex items-center space-x-4">
        <img src={friend.avatarUrl} alt={friend.name} className="w-12 h-12 rounded-full" />
        <div>
          <p className="font-bold text-lg text-white">{friend.name}</p>
          <p className="text-sm text-gray-400">{friend.phone}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`font-extrabold text-xl ${balanceColor}`}>
          PKR {Math.abs(friend.outstandingBalance).toLocaleString()}
        </p>
        <p className={`text-xs font-medium ${balanceColor}`}>{balanceText}</p>
      </div>
    </div>
  );
};

const Dashboard: React.FC<DashboardProps> = ({ friends, onSelectFriend }) => {
  return (
    <div className="p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold text-white">PQR Khata</h1>
        <p className="text-gray-400">Your Smart Money Ledger</p>
      </header>
      <main>
        <h2 className="text-xl font-bold text-gray-300 mb-4">Friends</h2>
        <div className="space-y-4">
          {friends.map((friend) => (
            <FriendCard key={friend.id} friend={friend} onClick={() => onSelectFriend(friend.id)} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
