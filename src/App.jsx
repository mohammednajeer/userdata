import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Gettinguser from "./Getinguser";
import Page2 from "./Page";
import { UserContext } from "./Usecontext";

function App() {
  const [postData, setPostData] = useState(null); 

  return (
    <UserContext.Provider value={{ postData, setPostData }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Gettinguser />} />
          <Route path="/postpage" element={<Page2 />} />
        </Routes>
      </BrowserRouter>
    </UserContext.Provider>
  );
}

export default App;
