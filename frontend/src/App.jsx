import { useState } from "react"

function App() {
  const [complaints, setComplaints] = useState([
    {
      complaintId: 1,
      userName: "Rahul",
      complaintTitle: "Electricity Issue",
      category: "Electricity",
      priority: "High",
      status: "Pending",
    },
    {
      complaintId: 2,
      userName: "Priya",
      complaintTitle: "Water Leakage",
      category: "Water",
      priority: "Medium",
      status: "Resolved",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")

  const [formData, setFormData] = useState({
    complaintId: "",
    userName: "",
    complaintTitle: "",
    category: "",
    priority: "Low",
    status: "Pending",
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newComplaint = {
      complaintId: Number(formData.complaintId),
      userName: formData.userName,
      complaintTitle: formData.complaintTitle,
      category: formData.category,
      priority: formData.priority,
      status: formData.status,
    }

    setComplaints([...complaints, newComplaint])

    setFormData({
      complaintId: "",
      userName: "",
      complaintTitle: "",
      category: "",
      priority: "Low",
      status: "Pending",
    })
  }

  const markResolved = (id) => {
    const updated = complaints.map((c) =>
      c.complaintId === id ? { ...c, status: "Resolved" } : c
    )
    setComplaints(updated)
  }

  const deleteComplaint = (id) => {
    const filtered = complaints.filter((c) => c.complaintId !== id)
    setComplaints(filtered)
  }

  // ✅ SEARCH ONLY BY USER OR ID
  const filteredComplaints = complaints.filter((c) =>
    c.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.complaintId.toString().includes(searchTerm)
  )

  const total = complaints.length
  const pending = complaints.filter((c) => c.status === "Pending").length
  const resolved = complaints.filter((c) => c.status === "Resolved").length

  return (
    <div className="min-h-screen bg-base-200 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Complaint Management Dashboard
      </h1>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-primary">Total</h2>
            <p className="text-3xl font-bold">{total}</p>
          </div>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-warning">Pending</h2>
            <p className="text-3xl font-bold">{pending}</p>
          </div>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-success">Resolved</h2>
            <p className="text-3xl font-bold">{resolved}</p>
          </div>
        </div>
      </div>

      {/* Add Complaint */}
      <div className="card bg-base-100 shadow-xl mb-10">
        <div className="card-body">
          <h2 className="card-title mb-4">Add Complaint</h2>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">

            <input
              type="number"
              name="complaintId"
              placeholder="Complaint ID"
              className="input input-bordered"
              value={formData.complaintId}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="userName"
              placeholder="User Name"
              className="input input-bordered"
              value={formData.userName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="complaintTitle"
              placeholder="Complaint Title"
              className="input input-bordered"
              value={formData.complaintTitle}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              className="input input-bordered"
              value={formData.category}
              onChange={handleChange}
              required
            />

            <select
              name="priority"
              className="select select-bordered"
              value={formData.priority}
              onChange={handleChange}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <select
              name="status"
              className="select select-bordered"
              value={formData.status}
              onChange={handleChange}
            >
              <option>Pending</option>
              <option>Resolved</option>
            </select>

            <button className="btn btn-primary md:col-span-2">
              Add Complaint
            </button>

          </form>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by User or ID..."
          className="input input-bordered w-full md:w-1/3"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Complaint Table */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title mb-4">All Complaints</h2>

          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredComplaints.map((c) => (
                  <tr key={c.complaintId}>
                    <td>{c.complaintId}</td>
                    <td>{c.userName}</td>
                    <td>{c.complaintTitle}</td>
                    <td>{c.category}</td>

                    <td>
                      <span className={`badge ${
                        c.priority === "High"
                          ? "badge-error"
                          : c.priority === "Medium"
                          ? "badge-warning"
                          : "badge-info"
                      }`}>
                        {c.priority}
                      </span>
                    </td>

                    <td>
                      <span className={`badge ${
                        c.status === "Pending"
                          ? "badge-warning"
                          : "badge-success"
                      }`}>
                        {c.status}
                      </span>
                    </td>

                    <td className="space-x-2">

                      {c.status === "Pending" && (
                        <button
                          className="btn btn-xs btn-success"
                          onClick={() => markResolved(c.complaintId)}
                        >
                          Resolve
                        </button>
                      )}

                      <button
                        className="btn btn-xs btn-error"
                        onClick={() => deleteComplaint(c.complaintId)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>

    </div>
  )
}

export default App