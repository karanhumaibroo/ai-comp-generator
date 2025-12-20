import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import Select from "react-select";
import { BsStars } from "react-icons/bs";
import { FaCode } from "react-icons/fa";
import Editor from "@monaco-editor/react";
import { FaRegCopy } from "react-icons/fa6";
import { BiExport } from "react-icons/bi";
import { ImNewTab } from "react-icons/im";
import { LuRefreshCcw } from "react-icons/lu";
import { GoogleGenAI } from "@google/genai"; // ⚠️ See note below
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";

const Mainpg = () => {
  const options = [
    { value: "html-css", label: "HTML + CSS" },
    { value: "html-tailwind", label: "HTML + Tailwind" },
    { value: "html-bootstrap", label: "HTML + Bootstrap" },
    { value: "html-css-js", label: "HTML + CSS + JavaScript" },
    { value: "html-tailwind-bootstrap", label: "HTML + Tailwind + Bootstrap" },
  ];

  const [outputscreen, setOutputscreen] = useState(false);
  const [tab, setTab] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [framework, setFramework] = useState(options[0].value);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [isNewTab, setIsNewTab] = useState(false);

  function extractCode(response) {
    const match = response.match(/```(?:\w+)?\n?([\s\S]*?)```/);
    return match ? match[1].trim() : response.trim();
  }

  // ⚠️ Note: @google/genai doesn't work in Vite/browser, see previous messages
  const ai = new GoogleGenAI({
    apiKey: "YOUR_API_KEY_HERE", // Replace with your actual API key
  });

  async function getResponse() {
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate a ${framework} component for the following description: ${prompt}`,
      });

      console.log(response.text);
      setCode(extractCode(response.text));
      setOutputscreen(true);
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate component.");
    } finally {
      setLoading(false);
    }
  }

  const copycode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Code copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy: ", err);
      toast.error("Failed to copy code.");
    }
  };

  const downloadcode = () => {
    const fileName = "gencom.html";
    const blob = new Blob([code], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Download started!");
  };

  const selectStyles = {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: "#27272a",
      borderColor: state.isFocused ? "#7c3aed" : "#374151",
      boxShadow: "none",
      minHeight: "44px",
      padding: "2px 6px",
    }),
    valueContainer: (provided) => ({ ...provided, padding: "0 8px" }),
    singleValue: (provided) => ({
      ...provided,
      color: "#e6edf3",
      fontWeight: 600,
    }),
    input: (provided) => ({ ...provided, color: "#e6edf3" }),
    placeholder: (provided) => ({ ...provided, color: "#9ca3af" }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: "#27272a",
      borderRadius: "0.5rem",
      marginTop: 6,
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected
        ? "rgba(124,58,237,0.18)"
        : state.isFocused
        ? "rgba(124,58,237,0.12)"
        : "transparent",
      color: state.isSelected || state.isFocused ? "#fff" : "#d1d5db",
      padding: 8,
    }),
    indicatorsContainer: (provided) => ({ ...provided, color: "#a78bfa" }),
    dropdownIndicator: (provided) => ({ ...provided, color: "#a78bfa" }),
    indicatorSeparator: () => ({ display: "none" }),
  };

  const selectTheme = (theme) => ({
    ...theme,
    borderRadius: 6,
    colors: {
      ...theme.colors,
      primary: "#7c3aed",
      primary25: "rgba(124,58,237,0.12)",
      primary50: "rgba(124,58,237,0.18)",
      neutral0: "#27272a",
      neutral80: "#e6edf3",
    },
  });

  return (
    <>
      <Navbar />
      <div className="flex items-center px-[50px] justify-between gap-[20px]">
        {/* Left Panel */}
        <div className="left-side w-[50%] h-[80vh] mt-5 bg-zinc-800 rounded-lg">
          <h3 className="text-purple-400 text-2xl font-semibold p-2">
            Component Generator With AI
          </h3>
          <p className="text-white p-2">
            Select a component template to get started:
          </p>
          <Select
            className="react-select-container mt-4"
            classNamePrefix="react-select"
            options={options}
            placeholder="Choose Frameworks"
            isSearchable
            styles={selectStyles}
            theme={selectTheme}
            onChange={(selectedOption) => setFramework(selectedOption.value)}
          />
          <p className="text-white p-2 mt-4">
            Write a description of the component you want to generate:
          </p>
          <textarea
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
            className="w-full min-h-[300px] bg-zinc-700 text-white p-3 rounded-lg mt-2"
            placeholder="Describe the component you want to generate..."
          />
          <button
            onClick={getResponse}
            className="flex items-center ml-auto mt-3 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition duration-300"
          >
            <BsStars className="mr-2" />
            Generate Component
          </button>
        </div>

        {/* Right Panel */}
        <div className="right-side relative w-[50%] h-[80vh] mt-5 bg-zinc-800 rounded-lg">
          {!outputscreen ? (
            <div className="skeleton w-full h-full flex items-center justify-center flex-col">
              {loading ? (
                <div className="loader absolute top-0 left-0 w-full h-full flex text-purple-500 items-center justify-center">
                  <ClipLoader />
                </div>
              ) : (
                <>
                  <div className="circle p-[20px] flex items-center text-[30px] justify-center w-[70px] h-[70px] border-4 border-purple-500 bg-purple-500 rounded-[50%]">
                    <FaCode />
                  </div>
                  <p className="text-gray-400 mt-4">Generated Component Preview</p>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="top w-full h-[60px] bg-purple-300 flex items-center gap-[15px] px-[20px]">
                <button
                  onClick={() => setTab(1)}
                  className={`px-3 w-[50%] py-1 cursor-pointer rounded-md ${
                    tab === 1 ? "bg-purple-400 text-white" : ""
                  }`}
                >
                  Code
                </button>
                <button
                  onClick={() => setTab(2)}
                  className={`px-3 w-[50%] py-1 cursor-pointer rounded-md ${
                    tab === 2 ? "bg-purple-400 text-white" : ""
                  }`}
                >
                  Preview
                </button>
              </div>

              <div className="top w-full h-[60px] bg-purple-300 mt-0.5 flex items-center justify-between gap-[15px] px-[20px]">
                <div className="left font-bold text-white">Code Editor</div>
                <div className="right flex items-between gap-[10px]">
                  {tab === 1 ? (
                    <>
                      <button
                        onClick={copycode}
                        className="copy p-3 w-[40px] h-[40px] rounded-xl border-[1px] border-purple-500 flex items-center justify-center transition-all hover:bg-purple-400"
                      >
                        <FaRegCopy />
                      </button>
                      <button
                        onClick={downloadcode}
                        className="copy p-3 w-[40px] h-[40px] rounded-xl border-[1px] border-purple-500 flex items-center justify-center transition-all hover:bg-purple-400"
                      >
                        <BiExport />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => setIsNewTab(true)}
                        className="copy p-3 w-[40px] h-[40px] rounded-xl border-[1px] border-purple-500 flex items-center justify-center transition-all hover:bg-purple-400"
                      >
                        <ImNewTab />
                      </button>
                      <button className="copy p-3 w-[40px] h-[40px] rounded-xl border-[1px] border-purple-500 flex items-center justify-center transition-all hover:bg-purple-400">
                        <LuRefreshCcw />
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="editor mt-1">
                {tab === 1 ? (
                  <Editor theme="vs-dark" height="510px" language="html" value={code} />
                ) : (
                  <iframe
                    srcDoc={code}
                    className="preview h-[510px] w-full bg-white text-black"
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {isNewTab && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[80%] h-[80%] relative">
            <button
              onClick={() => setIsNewTab(false)}
              className="absolute top-2 right-2 text-black text-2xl"
            >
              &times;
            </button>
            <iframe srcDoc={code} className="preview h-full w-full bg-white text-black" />
          </div>
        </div>
      )}
    </>
  );
};

export default Mainpg;
