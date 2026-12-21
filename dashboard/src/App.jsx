import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home.jsx";
import DemoModal from "./components/DemoModal";

function App() {
  return (
    <BrowserRouter>
      <DemoModal/>
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;