import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, Award, Target, TrendingUp, Settings, Edit } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();

  const stats = [
    { label: 'Resumes Analyzed', value: '0', icon: Award, color: 'bg-blue-500' },
    { label: 'Job Matches', value: '0', icon: Target, color: 'bg-green-500' },
    { label: 'Avg. Match Score', value: '0%', icon: TrendingUp, color: 'bg-yellow-500' },
  ];

  const recentActivity: Array<{
    action: string;
    detail: string;
    date: string;
    score: number | null;
  }> = [];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
        <p className="text-gray-600">Manage your account and view your activity</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-white font-bold text-3xl">
                  {user?.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{user?.name}</h2>
              <p className="text-gray-600 mb-4">{user?.email}</p>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 mb-2">
                <Edit className="w-4 h-4" />
                Edit Profile
              </button>
              <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Settings className="w-4 h-4" />
                Settings
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <User className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <div className="text-gray-600">Full Name</div>
                  <div className="font-semibold text-gray-900">{user?.name}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <div className="text-gray-600">Email</div>
                  <div className="font-semibold text-gray-900">{user?.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <div className="text-gray-600">Member Since</div>
                  <div className="font-semibold text-gray-900">
                    {new Date(user?.createdAt || '').toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
            <h3 className="font-bold text-gray-900 mb-2">Upgrade to Pro</h3>
            <p className="text-sm text-gray-600 mb-4">
              Get unlimited analyses, priority support, and advanced features
            </p>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-6">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.length === 0 ? (
                <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg border border-gray-200">
                  <p>No recent activity</p>
                </div>
              ) : (
                recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{activity.action}</h4>
                      <p className="text-sm text-gray-600 mb-2">{activity.detail}</p>
                      <p className="text-xs text-gray-500">{activity.date}</p>
                    </div>
                    {activity.score && (
                      <div className="ml-4 text-right">
                        <div className="text-sm text-gray-600 mb-1">Score</div>
                        <div className="text-2xl font-bold text-blue-600">{activity.score}</div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Account Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Email Notifications</h4>
                  <p className="text-sm text-gray-600">Receive updates about your analyses</p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
                  <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Job Match Alerts</h4>
                  <p className="text-sm text-gray-600">Get notified of new job matches</p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
                  <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Marketing Emails</h4>
                  <p className="text-sm text-gray-600">Receive tips and product updates</p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-300">
                  <span className="translate-x-1 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
