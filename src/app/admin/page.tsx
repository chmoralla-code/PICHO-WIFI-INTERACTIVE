export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal">
          <h3 className="text-lg text-gray-400">Total Leads</h3>
          <p className="text-4xl font-bold mt-2">Manage</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal">
          <h3 className="text-lg text-gray-400">Page Views</h3>
          <p className="text-4xl font-bold mt-2">Active</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal">
          <h3 className="text-lg text-gray-400">System Status</h3>
          <p className="text-4xl font-bold mt-2 text-green-400">Online</p>
        </div>
      </div>
      <div className="mt-10 p-6 glass-panel rounded-2xl">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <p className="text-gray-400">Navigate using the sidebar to update pricing, landing page copy, images, and track incoming leads.</p>
      </div>
    </div>
  );
}
