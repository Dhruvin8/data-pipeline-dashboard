import React, { useEffect, useState } from "react";
import axios from "axios";
import StatusCard from "./components/StatusCard";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/metrics")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", gap: "20px" }}>
        {data.map((item, index) => (
          <StatusCard key={index} item={item} />
        ))}
      </div>

      <h2>Records Processed</h2>

      <BarChart width={600} height={300} data={data}>
        <XAxis dataKey="pipeline_name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="records_processed" />
      </BarChart>
    </div>
  );
}

export default Dashboard;
