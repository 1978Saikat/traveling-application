// import { useState } from 'react'
// import './App.css'
import AppRoutes from "./routes/AppRoutes";
import ScrollToTop from "@/components/common/ScrollToTop";

function App() {
  // return (
  //   <div className="min-h-screen flex items-center justify-center bg-slate-900">
  //     <h1 className="text-5xl font-bold text-cyan-400">
  //       Tailwind CSS v4 is Working 🚀
  //     </h1>
  //   </div>
  // );

  return (
    <>
      <ScrollToTop />
      <AppRoutes />
    </>
  );
}

export default App;
