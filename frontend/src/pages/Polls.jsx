import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { pollsService } from '../services/polls';
import PollList from '../components/polls/PollList';
import PollForm from '../components/polls/PollForm';

const Polls = () => {
  const { isManager } = useAuth();
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [view, setView] = useState('active'); // 'active' or 'created'

  useEffect(() => {
    fetchPolls();
  }, [view]);

  const fetchPolls = async () => {
    try {
      setLoading(true);
      const data = view === 'active' 
        ? await pollsService.getActivePolls()
        : await pollsService.getCreatedPolls();
      setPolls(data);
    } catch (error) {
      console.error('Error fetching polls:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePoll = async (pollData) => {
    try {
      await pollsService.createPoll(pollData);
      setShowCreateForm(false);
      fetchPolls();
    } catch (error) {
      console.error('Error creating poll:', error);
    }
  };

  const handleVote = async (pollId, optionId) => {
    try {
      await pollsService.vote(pollId, optionId);
      fetchPolls();
    } catch (error) {
      console.error('Error voting:', error);
    }
  };

  const handleClosePoll = async (pollId) => {
    if (window.confirm('Are you sure you want to close this poll?')) {
      try {
        await pollsService.closePoll(pollId);
        fetchPolls();
      } catch (error) {
        console.error('Error closing poll:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Polls</h1>
          <p className="text-gray-600">Participate in team decisions</p>
        </div>
        
        {isManager && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn btn-primary"
          >
            Create Poll
          </button>
        )}
      </div>

      {/* View Toggle */}
      <div className="flex space-x-2">
        <button
          onClick={() => setView('active')}
          className={`px-3 py-1 rounded-lg text-sm font-medium ${
            view === 'active' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'
          }`}
        >
          Active Polls
        </button>
        {isManager && (
          <button
            onClick={() => setView('created')}
            className={`px-3 py-1 rounded-lg text-sm font-medium ${
              view === 'created' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'
            }`}
          >
            My Polls
          </button>
        )}
      </div>

      {/* Create Poll Form */}
      {showCreateForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Create New Poll</h2>
          <PollForm
            onSubmit={handleCreatePoll}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}

      {/* Poll List */}
      <PollList
        polls={polls}
        onVote={handleVote}
        onClose={handleClosePoll}
        isManager={isManager}
        view={view}
      />
    </div>
  );
};

export default Polls; 