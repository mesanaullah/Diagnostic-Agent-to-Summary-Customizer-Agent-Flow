import { useState } from "react";
import { computeSQI } from "../utils/sqiApi";

const Admin = () => {

    const [prompt, setPrompt] = useState(localStorage.getItem("diag_prompt") || "");

    const [jsonInput, setJsonInput] = useState("");
    const [result, setResult] = useState(null);

    const savePrompt = () => {
        localStorage.setItem("diag_prompt", prompt);
        alert("Prompt saved");
    };

    const handleCompute = async () => {
        try {
            const data = JSON.parse(jsonInput);
            const res = await computeSQI(data);
            setResult(res);
        } catch {
            alert("Invalid JSON");
        }
    };

    const downloadJSON = () => {
        const blob = new Blob([JSON.stringify(result.payload, null, 2)]);
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "summary_customizer_input.json";
        a.click();
    };
    return (
        <div className="min-h-screen bg-gray-100">

            <div className="max-w-7xl mx-auto p-6">

                {/* GRID */}
                <div className="grid md:grid-cols-2 gap-6">

                    {/* LEFT COLUMN */}
                    <div className="space-y-6">

                        {/* Prompt Card */}
                        <div className="bg-white p-6 rounded-2xl shadow">
                            <h2 className="text-xl font-semibold mb-3">Diagnostic Agent Prompt</h2>
                            <textarea
                                rows={8}
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-pink-500 outline-none"
                            />
                            <button
                                onClick={savePrompt}
                                className="mt-4 bg-linear-to-r from-orange-500 to-pink-500 cursor-pointer active:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90"
                            >
                                Save Prompt
                            </button>
                        </div>

                        {/* JSON Input Card */}
                        <div className="bg-white p-6 rounded-2xl shadow">
                            <h2 className="text-xl font-semibold mb-3">Student Attempt JSON</h2>
                            <textarea
                                rows={10}
                                placeholder="Paste JSON here..."
                                onChange={(e) => setJsonInput(e.target.value)}
                                className="w-full border rounded-lg p-3 font-mono text-sm focus:ring-2 focus:ring-pink-500 outline-none"
                            />

                            <button
                                onClick={handleCompute}
                                className="mt-4 w-full bg-linear-to-r from-orange-500 to-pink-500 cursor-pointer active:bg-gray-50 text-white py-3 rounded-lg font-semibold hover:opacity-90"
                            >
                                Compute SQI
                            </button>
                        </div>
                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="space-y-6">

                        {/* Overall SQI Card */}
                        {result && (
                            <div className="bg-white p-6 rounded-2xl shadow text-center">
                                <h2 className="text-xl font-semibold mb-3">Overall SQI</h2>
                                <div className="text-6xl font-bold text-pink-500">
                                    {result.overall_sqi}
                                </div>
                            </div>
                        )}

                        {/* Result JSON Card */}
                        {result && (
                            <div className="bg-white p-6 rounded-2xl shadow">
                                <h2 className="text-xl font-semibold mb-3">
                                    Summary Customizer Payload
                                </h2>

                                <pre className="bg-gray-100 p-4 rounded-lg text-xs overflow-auto max-h-87.5">
                                    {JSON.stringify(result.payload, null, 2)}
                                </pre>

                                <div className="flex gap-3 mt-4">
                                    <button
                                        onClick={downloadJSON}
                                        className="flex-1 bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 active:bg-green-400 cursor-pointer"
                                    >
                                        Download JSON
                                    </button>

                                    <button
                                        onClick={() =>
                                            navigator.clipboard.writeText(
                                                JSON.stringify(result.payload)
                                            )
                                        }
                                        className="flex-1 bg-gray-800 text-white py-2 rounded-lg font-semibold cursor-pointer hover:bg-black active:bg-gray-800 "
                                    >
                                        Copy JSON
                                    </button>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
