import './App.css';
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Board from "./api/Board";
import Reply from "./api/Reply";

function App() {
  return (
      <Routes>
        <Route index element={<Board />} />
        <Route path="reply/:bno" element={<Reply />} />
      </Routes>
  );
}

export default App;
