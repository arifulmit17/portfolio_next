'use client'
import React from 'react'

export default function Download() {

    const fileId = '1S9V9TZWAvF6Mt1KPYUj7LKUa_9yEUs1i';

    const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `https://drive.google.com/uc?export=download&id=${fileId}`;
    link.download = 'document.pdf'; 
    link.click();
  };
  return (
    <div>
         <div className="navbar-end mr-5">
    <button onClick={handleDownload} className="btn lg:mr-10 mr-5 ">Resume</button>
  </div>
    </div>
  )
}
