import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { LC, NC, SC, UC } from "./data/PassChar";

function App() {
  let [Password, setPassword] = useState("");
  let [UperCase, setUperCase] = useState(false);
  let [LowerCase, setLowerCase] = useState(false);
  let [Numbers, setNumbers] = useState(false);
  let [Symbols, setSymbols] = useState(false);
  let [Length, setLength] = useState(10);
  let CopyPassword = () => {
    if (Password) {
      navigator.clipboard.writeText(Password);
      alert("Password Copied to Clipboard");
    } else {
      alert("No Password to Copy");
    }
  };

  let generatePassword = () => {
    let finalPassword = "";
    let characters = "";
    if (UperCase || LowerCase || Numbers || Symbols) {
      if (UperCase) characters += UC;
      if (LowerCase) characters += LC;
      if (Numbers) characters += NC;
      if (Symbols) characters += SC;
      for (let i = 0; i < Length; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        finalPassword += characters[randomIndex];
      }

      setPassword(finalPassword);
    } else {
      alert("Please select at least one option");
    }
  };

  return (
    <div className=' bg-violet-500 h-[100vh] w-[100%] flex justify-center items-center'>
      <div className=' w-[350px] bg-violet-800 p-4  '>
        <h2 className='flex justify-center font-semibold text-xl py-[8px] text-white'>
          Password Generator
        </h2>
        <div className='flex '>
          <input
            type='text'
            value={Password}
            readOnly
            className='basis-[80%] border p-[5px] bg-violet-300 rounded-bl-xl rounded-tl-xl'
          />
          <button
            onClick={CopyPassword}
            className='basis-[20%] border bg-violet-300 rounded-br-xl rounded-tr-xl hover:bg-violet-600 hover:font-bold font-bold hover:text-white'>
            Copy
          </button>
        </div>
        <div className='flex justify-between items-center px-0 py-2.5'>
          <label
            htmlFor='length'
            className='w-4/5 text-sm font-medium text-white'>
            Password Length
          </label>
          <input
            value={Length}
            onChange={(e) => setLength(e.target.value)}
            id='length'
            type='number'
            max={20}
            min={6}
            className='basis-1/5 border border-gray-300 rounded-md  text-center bg-violet-300'
          />
        </div>
        <div className='flex justify-between items-center px-0 pb-2.5'>
          <label
            className={`w-4/5 text-sm font-medium ${
              UperCase ? "text-violet-300" : "text-white"
            }`}>
            Include UperCase Letters
          </label>
          <input
            type='checkbox'
            checked={UperCase}
            onChange={() => setUperCase(!UperCase)}
            className='basis-1/5 border border-gray-300 rounded-md  text-center bg-violet-300 w-6 h-6'
          />
        </div>
        <div className='flex justify-between items-center px-0 pb-2.5'>
          <label
            className={`w-4/5 text-sm font-medium ${
              LowerCase ? "text-violet-300" : "text-white"
            }`}>
            Include LowerCase Letters
          </label>
          <input
            type='checkbox'
            checked={LowerCase}
            onChange={() => setLowerCase(!LowerCase)}
            className='basis-1/5 border border-gray-300 rounded-md  text-center bg-violet-300 w-6 h-6'
          />
        </div>
        <div className='flex justify-between items-center px-0 pb-2.5'>
          <label
            className={`w-4/5 text-sm font-medium ${
              Numbers ? "text-violet-300" : "text-white"
            }`}>
            Include Numbers
          </label>
          <input
            type='checkbox'
            checked={Numbers}
            onChange={() => setNumbers(!Numbers)}
            className='basis-1/5 border border-gray-300 rounded-md  text-center bg-violet-300 w-6 h-6'
          />
        </div>
        <div className='flex justify-between items-center px-0 pb-2.5'>
          <label
            className={`w-4/5 text-sm font-medium ${
              Symbols ? "text-violet-300" : "text-white"
            }`}>
            Include Symbols
          </label>
          <input
            type='checkbox'
            checked={Symbols}
            onChange={() => setSymbols(!Symbols)}
            className='basis-1/5 border border-gray-300  rounded-md  text-center bg-violet-300 w-6 h-6 '
          />
        </div>
        <button
          onClick={generatePassword}
          className='justify-center w-full h-[35px] bg-violet-300 hover:bg-violet-600 hover:font-bold rounded-md hover:text-white font-bold cursor-pointer'>
          Generate Password
        </button>
      </div>
    </div>
  );
}

export default App;
