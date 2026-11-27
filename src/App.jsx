import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard/dashboard"; //import the component as it appears o your file structure
import Settings from "./pages/order/systemSettings"; //import the component as it appears o your file structure
import NewOrder from "./pages/order/newOrder"; //import the component as it appears o your file structure
import Wallet from "./pages/wallet/wallet"; //import the component as it appears o your file structure
import Logout from "./pages/Logout/logout"; //import the component as it appears o your file structure
import MainLayout from "./layout/mainLayout"; //import the component as it appears o your file structure

const App = () => {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/order/new" element={<NewOrder />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </MainLayout>
    </Router>
  );
};

export default App;
