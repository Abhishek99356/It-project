// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// // import './App.css'

// // function App() {
 

  
// //   return (
// //     <>
// //      <h1 className='text-3xl text-red-500'>hello abhishek</h1>
// //     </>
// //   )
// // }

// // export default App

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// import Home from "./pages/Home";
// // import About from "./pages/About";
// // import Services from "./pages/Services";
// // import RealEstate from "./pages/RealEstate";
// // import Contact from "./pages/Contact";

// import Terms from "./pages/legal/Terms";
// // import Privacy from "./pages/legal/Privacy";
// // import Refund from "./pages/legal/Refund";
// // import Merchant from "./pages/legal/Merchant";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         {/* <Route path="/about" element={<About />} />
//         <Route path="/services" element={<Services />} />
//         <Route path="/real-estate" element={<RealEstate />} />
//         <Route path="/contact" element={<Contact />} /> */}

//         <Route path="/terms" element={<Terms />} />
//         {/* <Route path="/privacy" element={<Privacy />} />
//         <Route path="/refund" element={<Refund />} />
//         <Route path="/merchant" element={<Merchant />} /> */}
//       </Routes>

//       <Footer />
//     </BrowserRouter>
//   );
// }

// export default App;



import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import RealEstate from "./pages/RealEstate";
import Contact from "./pages/Contact";

import Terms from "./pages/legal/Terms";
import Privacy from "./pages/legal/Privacy";
import Refund from "./pages/legal/Refund";
import Merchant from "./pages/legal/Merchant";
import Legal from "./pages/legal/legal";

function App() {
  return (
    <BrowserRouter>
      {/* Full height container */}
      <div className="flex flex-col min-h-screen">
        
        <Navbar />

        {/* Main content will expand */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/real-estate" element={<RealEstate />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/refund" element={<Refund />} />
            <Route path="/merchant" element={<Merchant />} />
            <Route path="/legal" element={<Legal />} />
          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
