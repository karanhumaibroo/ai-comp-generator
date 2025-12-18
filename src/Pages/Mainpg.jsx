import React from "react";
import Navbar from "../Components/Navbar";
import Select from "react-select";
import { BsStars } from "react-icons/bs";
import { FaCode } from "react-icons/fa";
import Editor from "@monaco-editor/react";
import { useState } from "react";
import { FaRegCopy } from "react-icons/fa6";
import { BiExport } from "react-icons/bi";
import { ImNewTab } from "react-icons/im";
import { LuRefreshCcw } from "react-icons/lu";
import { GoogleGenAI } from "@google/genai";
const Mainpg = () => {
  const options = [
    { value: "html-css", label: "HTML + CSS" },
    { value: "html-tailwind", label: "HTML + Tailwind" },
    { value: "html-bootstrap", label: "HTML + Bootstrap" },
    { value: "html-css-js", label: "HTML + CSS + JavaScript" },
    { value: "html-tailwind-bootstrap", label: "HTML + Tailwind + Bootstrap" },
  ];
  const [outputscreen, setOutputscreen] = useState(true);
  const [tab, setTab] = useState(1);
 const[prompt, setPrompt] = useState("");
 const [framework, setFramework] = useState(options[0]);
 const[code, setCode] = useState("");
 const[loading, setLoading] = useState(false);
// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({apiKey:"AIzaSyA9uinSmKySP_t68WrwjSBiA3CXrNZ5QYg"});
async function getResponse() {
  setLoading(true);
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Explain how AI works in a few words",
  });
  console.log(response.text);
  setCode(response.text);
  setOutputscreen(true);
  setLoading(false);
}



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
      <div className="flex items-center px-[50px]  justify-between gap-[20px] ">
        <div className="left-side w-[50%] h-[80vh] mt-5 bg-zinc-800 rounded-lg ">
          <h3 className="text-purple-400 text-2xl  font-semibold p-2">
            Component Generator With AI
          </h3>

          <p className="text-white  p-2">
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
           onChange={(e)=>setPrompt(e.target.value)}
           value={prompt}
            className="w-full min-h-[300px] bg-zinc-700 text-white p-3 rounded-lg mt-2"
            placeholder="Describe the component you want to generate..."
          ></textarea>
          <button onClick={getResponse} className="flex items-center ml-auto mt-3 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600  transition duration-300">
            <i className="fas fa-cogs mr-1">
              <BsStars />
            </i>
            Generate Component
          </button>
        </div>

        <div className="right-side w-[50%] h-[80vh] mt-5 bg-zinc-800 rounded-lg">
          {!outputscreen ? (
            <>
              <div className="skeleton w-full h-full flex items-center justify-center flex-col">
                <div className="circle p-[20px] flex items-center  text-[30px] justify-center w-[70px] h-[70px] border-4 border-purple-500 bg-purple-500 rounded-[50%] ">
                  <FaCode />
                </div>
                <p className="text-gray-400 mt-4">
                  Generated Component Preview
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="top w-full h-[60px] bg-purple-300 flex items-center gap-[15px] px-[20px] ">
                <button
                  onClick={() => setTab(1)}
                  className={` px-3 w-[50%] py-1 cursor-pointer  rounded-md ${
                    tab === 1 ? "bg-purple-400 text-white" : ""
                  }`}
                >
                  Code
                </button>

                <button
                  onClick={() => setTab(2)}
                  className={` px-3 w-[50%] py-1 cursor-pointer  rounded-md ${
                    tab === 2 ? "bg-purple-400 text-white" : ""
                  }`}
                >
                  Preview
                </button>
              </div>
              <div className="top w-full h-[60px] bg-purple-300 mt-0.5 flex items-center justify-between gap-[15px] px-[20px] ">
                <div className="left font-bold text-white">Code Editor</div>
                <div className="right flex items-between gap-[10px]">
                  {tab === 1 ? (
                    <>
                    <button className="copy p-3  w-[40px] h-[40px] rounded-xl border-[1px] border-purple-500 flex item center justify-center transition-all hover:bg-purple-400">
                      <FaRegCopy />
                    </button>
                   <button className="copy p-3  w-[40px] h-[40px] rounded-xl border-[1px] border-purple-500 flex item center justify-center transition-all hover:bg-purple-400">
                      <BiExport />
                    </button>
                    </>
                  ) : (
                    <>
                    <button className="copy p-3  w-[40px] h-[40px] rounded-xl border-[1px] border-purple-500 flex item center justify-center transition-all hover:bg-purple-400">
                     <ImNewTab />
                    </button>
                    <button className="copy p-3  w-[40px] h-[40px] rounded-xl border-[1px] border-purple-500 flex item center justify-center transition-all hover:bg-purple-400">
                     <LuRefreshCcw />
                    </button>
                    

                    </>
                  )}
                  
                </div>
              </div>
              <div className="editor mt-1 ">
                {tab === 1 ? (
                  <Editor
                    theme="vs-dark"
                    height="510px"
                    Language="html"
                    Value="// some comment"
                  />
                ) : (
                  <div className="preview h-[510px] bg-white text-black">
                    Preview content here
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Mainpg;
