import { ArrowUpIcon, ArrowDownIcon, UsersIcon, EnvelopeIcon, CursorArrowRaysIcon } from "@heroicons/react/24/solid";

function StatCard({ title, value, change, isPositive, icon: Icon }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-4 w-full max-w-xs">
      <div className="flex items-center justify-between">
        <div className="p-3 rounded-xl bg-indigo-100 text-indigo-600">
          <Icon className="h-6 w-6" />
        </div>
        <div className={`flex items-center text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}>
          {isPositive ? (
            <ArrowUpIcon className="h-4 w-4 mr-1" />
          ) : (
            <ArrowDownIcon className="h-4 w-4 mr-1" />
          )}
          {change}
        </div>
      </div>

      <div>
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>

      <button className="text-indigo-600 text-sm font-medium hover:underline self-start">View all</button>
    </div>
  );
}

export default function DashboardStats() {
  return (
    <div className="flex flex-row gap-6">
      <StatCard
        title="Total Subscribers"
        value="71,897"
        change="122"
        isPositive={true}
        icon={UsersIcon}
      />
      <StatCard
        title="Avg. Open Rate"
        value="58.16%"
        change="5.4%"
        isPositive={true}
        icon={EnvelopeIcon}
      />
      <StatCard
        title="Avg. Click Rate"
        value="24.57%"
        change="3.2%"
        isPositive={false}
        icon={CursorArrowRaysIcon}
      />
    </div>
  );
}
