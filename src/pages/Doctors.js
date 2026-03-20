import { useEffect, useState } from "react";
import api from "../services/api";

function Doctors() {
    const [doctors, setDoctors] = useState([]);
    const [name, setName] = useState("");
    const [editId, setEditId] = useState(null);


    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        const res = await api.get("/doctors");
        setDoctors(res.data);
    };

    const saveDoctor = async () => {
        try {
            if (editId) {
                // UPDATE
                await api.put(`/doctors/${editId}`, { doctorName: name });
                alert("Doctor updated successfully ");
            } else {
                // ADD
                await api.post("/doctors", { doctorName: name });
                alert("Doctor added successfully ");
            }

            setName("");
            setEditId(null);
            fetchDoctors();

        } catch (error) {
            alert("Error saving doctor ");
        }
    };


    const deleteDoctor = async (id) => {
        await api.delete(`/doctors/${id}`);
        fetchDoctors();
    };

    return (
        <div>
            <h2 className="mb-4">Doctors</h2>

            {/* Form */}
            <div className="card mb-4 p-3">
                <div className="form-row">
                    <div className="col">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Doctor Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="col-auto">
                        <button className="btn btn-primary" onClick={saveDoctor}>
                            {editId ? "Update Doctor" : "Add Doctor"}
                        </button>
                    </div>
                    <button
  className="btn btn-secondary ml-2"
  onClick={() => {
    setName("");
    setEditId(null);
  }}
>
  Cancel
</button>
                </div>
            </div>

            {/* Table */}
            <table className="table table-bordered table-hover">
                <thead className="thead-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {doctors.map((doc) => (
                        <tr key={doc.doctorId}>
                            <td>{doc.doctorId}</td>
                            <td>{doc.doctorName}</td>
                            <td>
                                <td>
                                    <button
                                        className="btn btn-warning btn-sm mr-2"
                                        onClick={() => {
                                            setName(doc.doctorName);
                                            setEditId(doc.doctorId);
                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteDoctor(doc.doctorId)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Doctors;