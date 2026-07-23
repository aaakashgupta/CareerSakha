import React from "react";
import api from "../../lib/axios.js";

function Feature() {
  const testConnection = async () => {
    try {
      const res = await api.get("/test");
      console.log(res.data);
      alert("Backend Connected: " + JSON.stringify(res.data));
    } catch (error) {
      console.error(error);
      alert("Backend Connection Failed");
    }
  };

  return (
    <div>
      <button onClick={testConnection}>
        Test Backend Connection
      </button>
    </div>
  );
}

export default Feature;