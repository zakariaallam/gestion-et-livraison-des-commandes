import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../Context/AuthContext";

import Login from "./Auth/Login";
import Inscreption from "./Auth/Inscreption";
import ClientDashboard from "./Client/ClientDashboard";
import LivreurDashboard from "./Livreur/LivreurDashboard";
import AdminDashboard from "./Admin/AdminDashboard";
import CommandeDetail from "./Client/OrderDetail";
import ProtectedRoute from "./common/ProtectedRoute";
import OrderDetail from "./Livreur/OrderDetail";
import Chat from "./Chat/Chat";
import OrderEnCour from "./Livreur/OrderEnCour";
import Profil from "../profil";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/inscreption" element={<Inscreption />} />

          {/* <Route element={<ProtectedRoute role="client" />}> */}
            <Route path="/client" element={<ClientDashboard />} />
            <Route path="/client/commande-detail/:id" element={<CommandeDetail/>}/>
          {/* </Route> */}

          {/* <Route element={<ProtectedRoute role="livreur" />}> */}
            <Route path="/livreur" element={<LivreurDashboard />} />
            <Route path="/livreur/order-detail/:id" element={<OrderDetail/>}/>
            <Route path="/livreur/order-en-cour" element={<OrderEnCour/>}/>
          {/* </Route> */}

          {/* <Route element={<ProtectedRoute role="admin" />}> */}
            <Route path="/admin" element={<AdminDashboard />} />
          {/* </Route> */}

          <Route path="/chat" element={<Chat/>}/>

          <Route path="/profil" element={<Profil/>}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
