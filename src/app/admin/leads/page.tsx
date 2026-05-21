'use client';

import { useEffect, useState } from 'react';
import { getLeads, updateLeadStatus } from '../actions';

export default function LeadsTracker() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = () => {
    getLeads().then(data => {
      setLeads(data);
      setLoading(false);
    });
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    await updateLeadStatus(id, newStatus);
    fetchLeads();
  };

  const filteredLeads = leads.filter(lead => 
    lead.client_name.toLowerCase().includes(search.toLowerCase()) ||
    lead.location.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">CRM Lead & Sales Tracker</h1>
      
      <div className="glass-panel p-6 rounded-2xl">
        <div className="mb-6">
          <input 
            type="text" 
            placeholder="Search by client or location..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="p-4 text-gray-400 font-medium">Client Name</th>
                <th className="p-4 text-gray-400 font-medium">Location</th>
                <th className="p-4 text-gray-400 font-medium">Package Interest</th>
                <th className="p-4 text-gray-400 font-medium">Date</th>
                <th className="p-4 text-gray-400 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map(lead => (
                <tr key={lead.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4">{lead.client_name}</td>
                  <td className="p-4 text-gray-300">{lead.location}</td>
                  <td className="p-4 text-teal">{lead.package_interest}</td>
                  <td className="p-4 text-gray-400 text-sm">
                    {new Date(lead.created_at).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <select 
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                      className={`bg-black/50 border border-white/10 rounded-lg p-2 text-sm focus:outline-none ${
                        lead.status === 'New' ? 'text-blue-400' : 
                        lead.status === 'Contacted' ? 'text-yellow-400' : 
                        'text-green-400'
                      }`}
                    >
                      <option value="New" className="text-white">New</option>
                      <option value="Contacted" className="text-white">Contacted</option>
                      <option value="Sold" className="text-white">Sold</option>
                    </select>
                  </td>
                </tr>
              ))}
              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400">No leads found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
