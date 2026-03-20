import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {

  const [doctorCount, setDoctorCount] = useState(0);
  const [todayCount, setTodayCount] = useState(0);
  const [specCount, setSpecCount] = useState(0);

  const [todaySurgeries, setTodaySurgeries] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const doctors = await api.get("/doctors");
      const surgeries = await api.get("/surgeries/today");
      const specs = await api.get("/specializations");

      setDoctorCount(doctors.data.length);
      setTodayCount(surgeries.data.length);
      setSpecCount(specs.data.length);
      setTodaySurgeries(surgeries.data);

    } catch (error) {
      console.error("Error loading dashboard:", error);
    }
  };

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>

      {/* 🔥 STATS CARDS */}
      <div className="row text-center">

        <div className="col-md-4 mb-3">
          <div className="card bg-primary text-white shadow">
            <div className="card-body">
              <h5>Total Doctors</h5>
              <h2>{doctorCount}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card bg-success text-white shadow">
            <div className="card-body">
              <h5>Today's Surgeries</h5>
              <h2>{todayCount}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card bg-warning text-white shadow">
            <div className="card-body">
              <h5>Specializations</h5>
              <h2>{specCount}</h2>
            </div>
          </div>
        </div>

      </div>

      {/* 🔥 TODAY SURGERIES TABLE */}
      <div className="card mt-4 shadow">
        <div className="card-body">
          <h4>Today's Surgeries</h4>

          <table className="table table-bordered mt-3">
            <thead className="thead-dark">
              <tr>
                <th>ID</th>
                <th>Doctor</th>
                <th>Category</th>
                <th>Start</th>
                <th>End</th>
              </tr>
            </thead>

            <tbody>
              {todaySurgeries.length > 0 ? (
                todaySurgeries.map(s => (
                  <tr key={s.surgeryId}>
                    <td>{s.surgeryId}</td>
                    <td>{s.doctorId}</td>
                    <td>{s.surgeryCategory}</td>
                    <td>{s.startTime}</td>
                    <td>{s.endTime}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No surgeries today 
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;