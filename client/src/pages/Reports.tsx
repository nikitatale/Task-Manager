

import { useState } from "react";

import api from "../api/axios";

function Reports() {

  const [type, setType] = useState("pending");

  const [format, setFormat] = useState("csv");

  const [error, setError] = useState("");

  async function handleDownload() {
    setError("");

    try {
      const res = await api.get("/reports", {

        params: { type, format },
        responseType: "blob"
      });


      const url = window.URL.createObjectURL(new Blob([res.data]));
      
      const link = document.createElement("a");
      
      link.href = url;
      
      link.setAttribute("download", `${type}-report.${format === "excel" ? "xlsx" : "csv"}`);
      
      document.body.appendChild(link);
      link.click();
      
      link.remove();
    } 
    
    catch (err: any) {
      setError("No data found or download failed");
    }
  }

  return (
    <div className="page">
    
      <h1>Reports</h1>

      <div className="toolbar">
    
        <select value={type} onChange={(e) => setType(e.target.value)}>
    
          <option value="completed">Completed Tasks</option>
    
          <option value="pending">Pending Tasks</option>
    
          <option value="employee-wise">Employee-wise Tasks</option>
    
        </select>

        <select value={format} onChange={(e) => setFormat(e.target.value)}>
    
          <option value="csv">CSV</option>
    
          <option value="excel">Excel</option>
    
        </select>

    
        <button onClick={handleDownload}>Download Report</button>
    
      </div>

    
      {error && <p className="error-text">{error}</p>}
    
    </div>
  );
}

export default Reports;
