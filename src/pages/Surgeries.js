import { useEffect, useState } from "react";
import api from "../services/api";

function Surgeries() {

    const [doctors, setDoctors] = useState([]);
    const [specializations, setSpecializations] = useState([]);

    const [doctorId, setDoctorId] = useState("");
    const [specCode, setSpecCode] = useState("");
    const [date, setDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");

    const [todaySurgeries, setTodaySurgeries] = useState([]);
    const [todayTypes, setTodayTypes] = useState([]);

    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchDoctors();
        fetchSpecializations();
        fetchTodaySurgeries();
        fetchTodayTypes();
    }, []);

    const fetchDoctors = async () => {
        const res = await api.get("/doctors");
        setDoctors(res.data);
    };

    const fetchSpecializations = async () => {
        const res = await api.get("/specializations");
        setSpecializations(res.data);
    };

    const saveSurgery = async () => {
        try {
            if (editId) {
                await api.put(`/surgeries/${editId}`, {
                    doctorId,
                    surgeryDate: date,
                    startTime,
                    endTime,
                    surgeryCategory: specCode
                });
                alert("Updated successfully ");
            } else {
                await api.post("/surgeries", {
                    doctorId,
                    surgeryDate: date,
                    startTime,
                    endTime,
                    surgeryCategory: specCode
                });
                alert("Added successfully ");
            }

            setEditId(null);
            fetchTodaySurgeries();
            fetchTodayTypes();

        } catch (error) {
            alert(error.response?.data || "Error ");
        }
    };

    const fetchTodaySurgeries = async () => {
        const res = await api.get("/surgeries/today");
        setTodaySurgeries(res.data);
    };

    const fetchTodayTypes = async () => {
        const res = await api.get("/surgeries/today/types");
        setTodayTypes(res.data);
    };

    const deleteSurgery = async (id) => {
        try {
            await api.delete(`/surgeries/${id}`);
            alert("Deleted successfully ");
            fetchTodaySurgeries();
            fetchTodayTypes();
        } catch (error) {
            alert("Error deleting ");
        }
    };

    return (
        <div>
            <h2 className="mb-4">Add Surgery</h2>

            <div className="card p-4">

                <div className="form-group">
                    <label>Doctor</label>
                    <select className="form-control" onChange={(e) => setDoctorId(e.target.value)}>
                        <option>Select Doctor</option>
                        {doctors.map(d => (
                            <option key={d.doctorId} value={d.doctorId}>
                                {d.doctorName}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Specialization</label>
                    <select className="form-control" onChange={(e) => setSpecCode(e.target.value)}>
                        <option>Select Specialization</option>
                        {specializations.map(s => (
                            <option key={s.specializationCode} value={s.specializationCode}>
                                {s.specializationName}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Date</label>
                    <input type="date" className="form-control" onChange={(e) => setDate(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Start Time</label>
                    <input type="time" className="form-control" onChange={(e) => setStartTime(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>End Time</label>
                    <input type="time" className="form-control" onChange={(e) => setEndTime(e.target.value)} />
                </div>

                <button className="btn btn-primary" onClick={saveSurgery}>
                    {editId ? "Update Surgery" : "Add Surgery"}
                </button>

                <h3 className="mt-5">Today's Surgeries</h3>

                <table className="table table-bordered mt-3">
                    <thead className="thead-dark">
                        <tr>
                            <th>ID</th>
                            <th>Doctor ID</th>
                            <th>Category</th>
                            <th>Start</th>
                            <th>End</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {todaySurgeries.map(s => (
                            <tr key={s.surgeryId}>
                                <td>{s.surgeryId}</td>
                                <td>{s.doctorId}</td>
                                <td>{s.surgeryCategory}</td>
                                <td>{s.startTime}</td>
                                <td>{s.endTime}</td>

                                <td>
                                    <button
                                        className="btn btn-warning btn-sm mr-2"
                                        onClick={() => {
                                            setDoctorId(s.doctorId);
                                            setSpecCode(s.surgeryCategory);
                                            setDate(s.surgeryDate);
                                            setStartTime(s.startTime);
                                            setEndTime(s.endTime);
                                            setEditId(s.surgeryId);
                                        }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteSurgery(s.surgeryId)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <h3 className="mt-5">Today's Surgery Types</h3>

                <div className="row">
                    {todayTypes.map((type, index) => (
                        <div className="col-md-3" key={index}>
                            <div className="card p-3 text-center mb-3">
                                <h5>{type}</h5>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Surgeries;