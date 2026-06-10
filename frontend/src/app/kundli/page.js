"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import KundliForm from "@/components/KundliForm";
import { Compass } from "lucide-react";

export default function KundliPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/analyze", formData);
      // Store result in local storage or state management for retrieval on /result page
      localStorage.setItem("kundli_result", JSON.stringify(response.data));
      router.push("/result");
    } catch (error) {
      console.error("API Error:", error);
      alert("Error generating report. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Compass className="h-12 w-12 text-amber-500 mx-auto mb-4" />
          <h1 className="text-4xl font-cinzel font-bold text-white mb-4">Enter Birth Details</h1>
          <p className="text-slate-400 max-w-md mx-auto">
            Your journey begins here. Please provide accurate birth information to ensure precise astronomical calculations.
          </p>
        </div>
        
        <KundliForm onSubmit={handleFormSubmit} loading={loading} />
      </div>
    </div>
  );
}
