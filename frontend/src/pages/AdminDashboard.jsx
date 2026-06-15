import { useState, useEffect } from 'react';
import { useStore } from '../store/store';
import { 
  BarChart, 
  Calendar, 
  MessageSquare, 
  ShieldCheck, 
  Layers, 
  LogOut, 
  Search, 
  Check, 
  X, 
  User, 
  ChevronRight, 
  Star,
  FileText,
  Plus
} from 'lucide-react';

export default function AdminDashboard() {
  const navigateTo = useStore((state) => state.navigateTo);
  const [adminUser, setAdminUser] = useState(null);
  const [token, setToken] = useState('');

  // Tab State
  const [activeTab, setActiveTab] = useState('overview'); // overview, appointments, reviews, chats, warranty, content

  // API Collections State
  const [appointments, setAppointments] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [chats, setChats] = useState([]);
  const [claims, setClaims] = useState([]);
  const [technicians, setTechnicians] = useState([]);

  // Search & Filters
  const [apptSearch, setApptSearch] = useState('');
  const [apptFilterStatus, setApptFilterStatus] = useState('all');

  // Form states (Blog create)
  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogCategory, setNewBlogCategory] = useState('AC Maintenance');
  const [newBlogExcerpt, setNewBlogExcerpt] = useState('');
  const [newBlogContent, setNewBlogContent] = useState('');
  const [blogSuccess, setBlogSuccess] = useState(false);

  // Authentication check
  useEffect(() => {
    const savedToken = localStorage.getItem('coolzone_admin_token');
    const savedUser = localStorage.getItem('coolzone_admin_user');
    
    if (!savedToken || !savedUser) {
      navigateTo('/admin/login');
    } else {
      setToken(savedToken);
      setAdminUser(JSON.parse(savedUser));
    }
  }, [navigateTo]);

  // Load collections
  useEffect(() => {
    if (!token) return;
    fetchAppointments();
    fetchReviews();
    fetchChats();
    fetchClaims();
    fetchTechnicians();
  }, [token]);

  const fetchAppointments = () => {
    fetch('/api/appointments', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setAppointments(data))
      .catch(e => console.error(e));
  };

  const fetchReviews = () => {
    fetch('/api/reviews?all=true', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(e => console.error(e));
  };

  const fetchChats = () => {
    fetch('/api/chat', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setChats(data))
      .catch(e => console.error(e));
  };

  const fetchClaims = () => {
    fetch('/api/warranty', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setClaims(data))
      .catch(e => console.error(e));
  };

  const fetchTechnicians = () => {
    fetch('/api/appointments/technicians', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setTechnicians(data))
      .catch(e => console.error(e));
  };

  // Logout Handler
  const handleLogout = () => {
    localStorage.removeItem('coolzone_admin_token');
    localStorage.removeItem('coolzone_admin_user');
    navigateTo('/admin/login');
  };

  // Appointment Actions
  const handleStatusChange = async (apptId, nextStatus) => {
    try {
      const res = await fetch('/api/appointments', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ id: apptId, status: nextStatus })
      });
      if (res.ok) fetchAppointments();
    } catch (e) {
      console.error(e);
    }
  };

  const handleAssignTechnician = async (apptId, techId) => {
    try {
      const res = await fetch('/api/appointments', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ id: apptId, assignedTechnicianId: techId, status: 'confirmed' })
      });
      if (res.ok) fetchAppointments();
    } catch (e) {
      console.error(e);
    }
  };

  // Review Actions
  const handleReviewApproval = async (revId, approveStatus) => {
    try {
      const res = await fetch('/api/reviews', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ id: revId, isApproved: approveStatus })
      });
      if (res.ok) fetchReviews();
    } catch (e) {
      console.error(e);
    }
  };

  // Claim Actions
  const handleClaimStatusChange = async (claimId, nextStatus) => {
    try {
      const res = await fetch('/api/warranty', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ id: claimId, claimStatus: nextStatus })
      });
      if (res.ok) fetchClaims();
    } catch (e) {
      console.error(e);
    }
  };

  // Content (Blog Create) Actions
  const handleCreateBlog = async (e) => {
    e.preventDefault();
    if (!newBlogTitle || !newBlogExcerpt || !newBlogContent) return;

    try {
      const res = await fetch('/api/blog', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: newBlogTitle,
          category: newBlogCategory,
          excerpt: newBlogExcerpt,
          content: newBlogContent,
          author: adminUser?.name || 'Admin Manager'
        })
      });

      if (res.ok) {
        setBlogSuccess(true);
        setNewBlogTitle('');
        setNewBlogExcerpt('');
        setNewBlogContent('');
        setTimeout(() => setBlogSuccess(false), 4000);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Filters calculation
  const filteredAppointments = appointments.filter(appt => {
    const matchesSearch = appt.customerName.toLowerCase().includes(apptSearch.toLowerCase()) || 
                          appt.confirmationNumber.includes(apptSearch) || 
                          appt.customerPhone.includes(apptSearch);
    const matchesStatus = apptFilterStatus === 'all' || appt.status === apptFilterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#2C3E50] text-white flex flex-col justify-between shrink-0">
        <div>
          {/* logo */}
          <div className="p-6 border-b border-gray-700 flex items-center gap-2">
            <span className="bg-primary-green text-white font-extrabold px-3 py-1 rounded-lg text-lg">CZ</span>
            <span className="font-poppins font-extrabold text-xl">Admin Panel</span>
          </div>

          {/* nav links */}
          <nav className="p-4 space-y-1.5 text-xs font-semibold text-gray-300">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'overview' ? 'bg-primary-green text-white font-bold' : 'hover:bg-gray-800'
              }`}
            >
              <BarChart className="w-4.5 h-4.5" />
              <span>Dashboard Overview</span>
            </button>
            
            <button
              onClick={() => setActiveTab('appointments')}
              className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'appointments' ? 'bg-primary-green text-white font-bold' : 'hover:bg-gray-800'
              }`}
            >
              <Calendar className="w-4.5 h-4.5" />
              <span>Appointments ({appointments.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'reviews' ? 'bg-primary-green text-white font-bold' : 'hover:bg-gray-800'
              }`}
            >
              <Star className="w-4.5 h-4.5" />
              <span>Review Moderation ({reviews.filter(r => !r.isApproved).length})</span>
            </button>

            <button
              onClick={() => setActiveTab('chats')}
              className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'chats' ? 'bg-primary-green text-white font-bold' : 'hover:bg-gray-800'
              }`}
            >
              <MessageSquare className="w-4.5 h-4.5" />
              <span>Live Chats Log ({chats.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('warranty')}
              className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'warranty' ? 'bg-primary-green text-white font-bold' : 'hover:bg-gray-800'
              }`}
            >
              <ShieldCheck className="w-4.5 h-4.5" />
              <span>Warranty Claims ({claims.filter(c => c.claimStatus === 'submitted').length})</span>
            </button>

            <button
              onClick={() => setActiveTab('content')}
              className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'content' ? 'bg-primary-green text-white font-bold' : 'hover:bg-gray-800'
              }`}
            >
              <Layers className="w-4.5 h-4.5" />
              <span>Content Manager</span>
            </button>
          </nav>
        </div>

        {/* Footer info logout */}
        <div className="p-4 border-t border-gray-700 space-y-4">
          <div className="flex items-center gap-2 text-xs">
            <span className="w-8 h-8 rounded-full bg-primary-green text-white flex items-center justify-center font-bold">A</span>
            <div>
              <p className="font-bold text-white">{adminUser?.name}</p>
              <p className="text-gray-400 text-[10px]">Operations Lead</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 space-y-8 overflow-y-auto">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-light-gray pb-4">
              <h2 className="font-poppins font-extrabold text-2xl text-dark-blue">Overview Dashboard</h2>
              <span className="text-xs text-gray-400 font-semibold">{new Date().toDateString()}</span>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-dark-blue">
              <div className="bg-white p-5 rounded-2xl border border-light-gray shadow-xs space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Total Bookings</span>
                <span className="font-poppins font-extrabold text-3xl block">{appointments.length}</span>
                <span className="text-[10px] text-green-500 font-semibold">Active Pipeline</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-light-gray shadow-xs space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Pending Moderations</span>
                <span className="font-poppins font-extrabold text-3xl text-yellow-600 block">
                  {reviews.filter(r => !r.isApproved).length}
                </span>
                <span className="text-[10px] text-yellow-600 font-semibold">Reviews pending approval</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-light-gray shadow-xs space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Warranty Claims</span>
                <span className="font-poppins font-extrabold text-3xl text-red-500 block">
                  {claims.filter(c => c.claimStatus === 'submitted').length}
                </span>
                <span className="text-[10px] text-red-500 font-semibold">Pending resolution</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-light-gray shadow-xs space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Live Chat Logs</span>
                <span className="font-poppins font-extrabold text-3xl text-primary-green block">{chats.length}</span>
                <span className="text-[10px] text-primary-green font-semibold">Support sessions</span>
              </div>
            </div>

            {/* Quick overview of recent bookings */}
            <div className="bg-white rounded-2xl border border-light-gray shadow-sm overflow-hidden p-6">
              <h3 className="font-poppins font-bold text-sm text-dark-blue mb-4">Latest Client Actions</h3>
              <div className="space-y-4 text-xs">
                {appointments.slice(0, 4).map(appt => (
                  <div key={appt._id} className="flex justify-between items-center border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                    <div className="space-y-1">
                      <p className="font-bold">{appt.customerName} booked {appt.serviceType}</p>
                      <p className="text-gray-400">{appt.appointmentDate} • Locality: {appt.locality}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded font-bold uppercase text-[9px] ${
                      appt.status === 'completed' ? 'bg-green-100 text-green-700' : appt.status === 'confirmed' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {appt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: APPOINTMENTS */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-light-gray pb-4">
              <h2 className="font-poppins font-extrabold text-2xl text-dark-blue">Manage Appointments</h2>
              
              <div className="flex flex-wrap gap-2 text-xs">
                <input
                  type="text"
                  placeholder="Search name/phone/code..."
                  value={apptSearch}
                  onChange={(e) => setApptSearch(e.target.value)}
                  className="border border-light-gray rounded-xl px-4 py-2 bg-white focus:outline-none focus:border-primary-green text-dark-blue"
                />
                <select
                  value={apptFilterStatus}
                  onChange={(e) => setApptFilterStatus(e.target.value)}
                  className="border border-light-gray rounded-xl px-4 py-2 bg-white focus:outline-none focus:border-primary-green text-dark-blue"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {/* List Table */}
            <div className="bg-white rounded-2xl border border-light-gray overflow-hidden shadow-xs">
              <div className="overflow-x-auto text-xs text-dark-blue">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-light-gray font-bold text-gray-400">
                      <th className="p-4">Confirmation ID</th>
                      <th className="p-4">Customer Details</th>
                      <th className="p-4">Service Category</th>
                      <th className="p-4">Scheduled Info</th>
                      <th className="p-4">Assigned Tech</th>
                      <th className="p-4">Billing</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredAppointments.map(appt => (
                      <tr key={appt._id} className="hover:bg-gray-50/50">
                        <td className="p-4 font-bold">{appt.confirmationNumber}</td>
                        <td className="p-4 space-y-0.5">
                          <p className="font-bold">{appt.customerName}</p>
                          <p className="text-gray-400">{appt.customerPhone} (WA: {appt.customerWhatsapp})</p>
                          <p className="text-gray-400 italic text-[10px]">{appt.address}</p>
                        </td>
                        <td className="p-4 font-semibold">{appt.serviceType}</td>
                        <td className="p-4 space-y-0.5">
                          <p className="font-bold">{appt.appointmentDate}</p>
                          <p className="text-gray-400">{appt.timeSlot}</p>
                        </td>
                        <td className="p-4">
                          {appt.assignedTechnicianId ? (
                            <span className="font-semibold text-primary-green">{appt.assignedTechnicianId.name}</span>
                          ) : (
                            <select
                              onChange={(e) => handleAssignTechnician(appt._id, e.target.value)}
                              className="border border-light-gray rounded px-2 py-1 bg-white text-xs"
                            >
                              <option value="">-- Assign --</option>
                              {technicians
                                .filter(t => t.specialization.includes(appt.serviceType) || t.specialization.includes("AC Repair & Maintenance"))
                                .map(t => (
                                  <option key={t._id} value={t._id}>{t.name}</option>
                                ))}
                            </select>
                          )}
                        </td>
                        <td className="p-4 font-bold text-primary-green">₹{appt.estimatedCost}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-0.5 rounded font-bold uppercase text-[9px] ${
                            appt.status === 'completed' ? 'bg-green-100 text-green-700' : appt.status === 'confirmed' ? 'bg-blue-100 text-blue-700' : appt.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {appt.status}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-1.5">
                          {appt.status === 'pending' && (
                            <button
                              onClick={() => handleStatusChange(appt._id, 'confirmed')}
                              className="bg-blue-500 hover:bg-blue-600 text-white p-1 rounded cursor-pointer"
                              title="Confirm"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {appt.status !== 'completed' && appt.status !== 'cancelled' && (
                            <button
                              onClick={() => handleStatusChange(appt._id, 'completed')}
                              className="bg-green-500 hover:bg-green-600 text-white p-1 rounded cursor-pointer"
                              title="Complete"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {appt.status !== 'cancelled' && appt.status !== 'completed' && (
                            <button
                              onClick={() => handleStatusChange(appt._id, 'cancelled')}
                              className="bg-red-500 hover:bg-red-600 text-white p-1 rounded cursor-pointer"
                              title="Cancel"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: REVIEWS MODERATION */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <h2 className="font-poppins font-extrabold text-2xl text-dark-blue border-b border-light-gray pb-4">
              Review Moderation
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.filter(r => !r.isApproved).map(rev => (
                <div key={rev._id} className="bg-white p-6 rounded-2xl border-2 border-yellow-400 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-2 text-xs text-dark-blue">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm">{rev.customerName}</span>
                      <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded font-bold uppercase text-[9px]">Pending</span>
                    </div>
                    <div className="flex text-yellow-500 gap-0.5">
                      {Array.from({ length: rev.serviceRating }).map((_, i) => (
                        <Star key={i} className="w-4.5 h-4.5 fill-current" />
                      ))}
                    </div>
                    <p className="font-poppins font-bold text-sm leading-tight">{rev.reviewTitle}</p>
                    <p className="text-xs text-dark-blue/75 italic">"{rev.reviewText}"</p>
                  </div>

                  <div className="flex gap-2 border-t border-gray-150 pt-4">
                    <button
                      onClick={() => handleReviewApproval(rev._id, true)}
                      className="bg-primary-green hover:bg-primary-green/90 text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer flex-1"
                    >
                      <Check className="w-4 h-4" />
                      <span>Approve Review</span>
                    </button>
                    <button
                      onClick={() => handleReviewApproval(rev._id, false)}
                      className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer flex-1"
                    >
                      <X className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              ))}
              
              {reviews.filter(r => !r.isApproved).length === 0 && (
                <p className="text-xs text-gray-400 italic">No new reviews pending moderation.</p>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: CHATS LOGS */}
        {activeTab === 'chats' && (
          <div className="space-y-6">
            <h2 className="font-poppins font-extrabold text-2xl text-dark-blue border-b border-light-gray pb-4">
              Live Customer Chats
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {/* Sessions List */}
              <div className="md:col-span-4 bg-white border border-light-gray rounded-2xl overflow-hidden shadow-xs divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
                {chats.map(ch => (
                  <div key={ch._id} className="p-4 hover:bg-gray-50 cursor-pointer space-y-1 text-xs text-dark-blue">
                    <div className="flex justify-between items-center">
                      <span className="font-bold">{ch.id}</span>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                        ch.isEscalated ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {ch.isEscalated ? 'Escalated' : 'Bot only'}
                      </span>
                    </div>
                    <p className="text-gray-400 italic truncate font-normal">"{ch.messages[ch.messages.length - 1]?.text}"</p>
                    <p className="text-gray-400 text-[10px] text-right font-normal">{new Date(ch.updatedAt).toLocaleTimeString()}</p>
                  </div>
                ))}
                
                {chats.length === 0 && (
                  <p className="p-6 text-xs text-gray-400 italic text-center">No active chat sessions logged.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: WARRANTY CLAIMS */}
        {activeTab === 'warranty' && (
          <div className="space-y-6">
            <h2 className="font-poppins font-extrabold text-2xl text-dark-blue border-b border-light-gray pb-4">
              Warranty Claims Manager
            </h2>

            <div className="bg-white rounded-2xl border border-light-gray overflow-hidden shadow-xs">
              <div className="overflow-x-auto text-xs text-dark-blue">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-light-gray font-bold text-gray-400">
                      <th className="p-4">Claim Code</th>
                      <th className="p-4">Appointment ID</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Reason</th>
                      <th className="p-4">Type</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {claims.map(cl => (
                      <tr key={cl._id}>
                        <td className="p-4 font-bold">{cl.claimNumber}</td>
                        <td className="p-4 font-semibold">{cl.appointmentId}</td>
                        <td className="p-4 font-semibold">{cl.customerName}</td>
                        <td className="p-4 space-y-0.5">
                          <p className="font-bold">{cl.claimReason}</p>
                          <p className="text-gray-400 italic">{cl.description}</p>
                        </td>
                        <td className="p-4 uppercase text-[10px] font-bold text-primary-green">{cl.warrantyType}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-0.5 rounded font-bold uppercase text-[9px] ${
                            cl.claimStatus === 'resolved' ? 'bg-green-100 text-green-700' : cl.claimStatus === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {cl.claimStatus}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-1.5">
                          {cl.claimStatus === 'submitted' && (
                            <>
                              <button
                                onClick={() => handleClaimStatusChange(cl._id, 'approved')}
                                className="bg-green-500 hover:bg-green-600 text-white p-1 rounded cursor-pointer"
                                title="Approve"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleClaimStatusChange(cl._id, 'rejected')}
                                className="bg-red-500 hover:bg-red-600 text-white p-1 rounded cursor-pointer"
                                title="Reject"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                          {cl.claimStatus === 'approved' && (
                            <button
                              onClick={() => handleClaimStatusChange(cl._id, 'resolved')}
                              className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-[10px] font-bold cursor-pointer"
                            >
                              Resolve
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                    
                    {claims.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-6 text-center text-gray-400 italic">No warranty claims filed.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: CONTENT MANAGER */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            <h2 className="font-poppins font-extrabold text-2xl text-dark-blue border-b border-light-gray pb-4">
              Write New Blog Article
            </h2>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-light-gray shadow-md max-w-xl">
              <form onSubmit={handleCreateBlog} className="space-y-4 text-xs text-dark-blue">
                <div>
                  <label className="block text-xs font-semibold text-dark-blue/70 mb-1">Article Title*</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Save Money on AC Bills"
                    value={newBlogTitle}
                    onChange={(e) => setNewBlogTitle(e.target.value)}
                    className="w-full border border-light-gray rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark-blue/70 mb-1">Category*</label>
                  <select
                    value={newBlogCategory}
                    onChange={(e) => setNewBlogCategory(e.target.value)}
                    className="w-full border border-light-gray rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
                  >
                    <option value="AC Maintenance">AC Maintenance</option>
                    <option value="Troubleshooting">Troubleshooting</option>
                    <option value="Energy Saving">Energy Saving</option>
                    <option value="General Tips">General Tips</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark-blue/70 mb-1">Brief Excerpt*</label>
                  <input
                    type="text"
                    required
                    placeholder="Summarize the article in 100 characters..."
                    value={newBlogExcerpt}
                    onChange={(e) => setNewBlogExcerpt(e.target.value)}
                    className="w-full border border-light-gray rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark-blue/70 mb-1">Full Article Body*</label>
                  <textarea
                    rows={6}
                    required
                    placeholder="Write article details. Supports raw text formatting..."
                    value={newBlogContent}
                    onChange={(e) => setNewBlogContent(e.target.value)}
                    className="w-full border border-light-gray rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
                  />
                </div>

                {blogSuccess && (
                  <p className="text-xs text-green-600 font-semibold bg-green-50 p-2.5 rounded-lg border border-green-200">
                    Article Published Successfully! It will appear on the public Blog list page.
                  </p>
                )}

                <button
                  type="submit"
                  className="bg-primary-green hover:bg-primary-green/90 text-white font-bold py-3 px-6 rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer shadow-md uppercase tracking-wider"
                >
                  <Plus className="w-4 h-4" />
                  <span>Publish Article</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
