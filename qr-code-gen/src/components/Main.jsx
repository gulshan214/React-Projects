import React, { useEffect } from 'react'
import { useState } from 'react';

function Main() {
    const[inputText , setInputText] = useState('')
    const[imageUrl, setImageUrl] = useState('')

    const generateQR = () =>{

        fetch(`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inputText}`)
        .then(res => res.blob()) // 👈 get binary data
        .then(blob => {
          // Create a local URL for the blob
          const imgUrl = URL.createObjectURL(blob);
          setImageUrl(imgUrl);
        })
        .catch(err => console.error(err));
        
    }

    const downloadQR = () => {
        if (!imageUrl) return; 
        const link = document.createElement("a");
        link.href = imageUrl;
        link.download = "qr-code.png"; 
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };
      
  return (
    <>
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-4xl">
        

        <div className="flex items-center gap-3 mb-8 bg-gray-50 p-4 rounded-xl shadow">
           
          <input
            type="text"
            placeholder="Enter your text"
            className="flex-1 px-4 py-2 rounded-md border outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) =>{ setInputText(e.target.value) }}
            
          />
          <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 active:scale-95 transition"
          onClick={generateQR}
          >
            Generate
          </button>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          

          <div className="flex items-center justify-center bg-gray-200 rounded-xl h-64">
            <span className="text-gray-600 text-lg">
            <img src={imageUrl} />

            </span>
          </div>
          

          <div className="flex flex-col gap-10">
            <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 active:scale-95 transition"
            onClick={downloadQR}>
              Download QR
            </button>
            <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 active:scale-95 transition">
              Share QR
            </button>
            <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 active:scale-95 transition">
              More Tools
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Main