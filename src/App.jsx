import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";

import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Sidebar />

      <div className="main-container">
        <Header />
        <Dashboard />
      </div>
    </div>
  );
}

export default App;