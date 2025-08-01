import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { tasksService } from '../services/tasks';
import { pollsService } from '../services/polls';
import { TASK_STATUSES } from '../utils/constants';

const Dashboard = () => {
  const { user, isManager } = useAuth();
  const [stats, setStats] = useState({
    totalTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0,
    activePolls: 0,
    recentTasks: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [tasks, polls] = await Promise.all([
          tasksService.getTasks(),
          pollsService.getActivePolls()
        ]);

        const taskStats = {
          totalTasks: tasks.length,
          pendingTasks: tasks.filter(t => t.status === TASK_STATUSES.PENDING).length,
          inProgressTasks: tasks.filter(t => t.status === TASK_STATUSES.IN_PROGRESS).length,
          completedTasks: tasks.filter(t => t.status === TASK_STATUSES.COMPLETED).length,
          activePolls: polls.length,
          recentTasks: tasks.slice(0, 5)
        };

        setStats(taskStats);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600">Here's what's happening with your tasks and polls.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <span className="text-2xl">📋</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Tasks</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalTasks}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <span className="text-2xl">⏳</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pendingTasks}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <span className="text-2xl">🔄</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-gray-900">{stats.inProgressTasks}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <span className="text-2xl">✅</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">{stats.completedTasks}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Tasks</h2>
        {stats.recentTasks.length > 0 ? (
          <div className="space-y-3">
            {stats.recentTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{task.title}</h3>
                  <p className="text-sm text-gray-600">
                    {task.assignee?.name || 'Unassigned'} • {task.status}
                  </p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  task.status === TASK_STATUSES.COMPLETED ? 'bg-green-100 text-green-800' :
                  task.status === TASK_STATUSES.IN_PROGRESS ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No recent tasks found.</p>
        )}
      </div>

      {/* Active Polls */}
      {stats.activePolls > 0 && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Active Polls</h2>
          <p className="text-gray-600">
            You have {stats.activePolls} active poll{stats.activePolls !== 1 ? 's' : ''} to participate in.
          </p>
        </div>
      )}
    </div>
  );
};

export default Dashboard; 