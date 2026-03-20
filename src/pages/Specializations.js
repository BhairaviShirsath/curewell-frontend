import { useEffect, useState } from "react";
import api from "../services/api";

function Specializations() {

  const [specializations, setSpecializations] = useState([]);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    fetchSpecializations();
  }, []);

  const fetchSpecializations = async () => {
    const res = await api.get("/specializations");
    setSpecializations(res.data);
  };

  const addSpecialization = async () => {
    try {
      await api.post("/specializations", {
        specializationCode: code,
        specializationName: name
      });

      alert("Added successfully ✅");
      setCode("");
      setName("");
      fetchSpecializations();

    } catch (error) {
      alert("Error adding specialization ❌");
    }
  };

  const deleteSpecialization = async (code) => {
    try {
      await api.delete(`/specializations/${code}`);
      alert("Deleted successfully");
      fetchSpecializations();
    } catch (error) {
      alert("Cannot delete (linked with doctor) ❌");
    }
  };

  return (
    <div>
      <h2 className="mb-4">Specializations</h2>

      {/* Form */}
      <div className="card p-3 mb-4">
        <div className="form-row">
          <div className="col">
            <input
              type="text"
              placeholder="Code (e.g. CAR)"
              className="form-control"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>

          <div className="col">
            <input
              type="text"
              placeholder="Name"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="col-auto">
            <button className="btn btn-primary" onClick={addSpecialization}>
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <table className="table table-bordered">
        <thead className="thead-dark">
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {specializations.map(s => (
            <tr key={s.specializationCode}>
              <td>{s.specializationCode}</td>
              <td>{s.specializationName}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteSpecialization(s.specializationCode)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Specializations;