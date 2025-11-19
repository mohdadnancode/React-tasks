import React from "react";
// import Stopwatch from './stopwatch/Stopwatch'
// import Countdown from './stopwatch/Countdown'
// import CartApp from './Shopping cart/CartApp'
import Reg from "./Form/Reg";
import Login from "./Form/Login";
import { Route, Routes } from "react-router-dom";
// import Login from './Form/Login'

function App() {
  return (
    <>
      {/* < Stopwatch />
      <Countdown /> */}

      {/* <CartApp /> */}

      <Routes>
            <Route path="/" element={<Reg />}/>
            <Route path="login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
