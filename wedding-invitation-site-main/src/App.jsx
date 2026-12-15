import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import WeddingLayout from "./components/wedding/WeddingLayout";
import PageNotFound from "./lib/PageNotFound";
import Home from "./pages/Home";

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<WeddingLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
