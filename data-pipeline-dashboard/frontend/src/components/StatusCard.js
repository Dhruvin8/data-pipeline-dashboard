import React from "react";

function getColor(status) {
  if (status === "Success") return "green";
  if (status === "Failed") return "red";
  return "orange";
}

function StatusCard({ item }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      borderRadius: "10px",
      width: "150px"
    }}>
      <h4>{item.pipeline_name}</h4>
      <p style={{ color: getColor(item.status) }}>
        {item.status}
      </p>
      <p>{item.records_processed} records</p>
    </div>
  );
}

export default StatusCard;
