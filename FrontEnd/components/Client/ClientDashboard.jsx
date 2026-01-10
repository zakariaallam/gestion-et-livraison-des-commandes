import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// import { orders, notifications } from "../../fakeData";
// import { data } from "autoprefixer";

function ClientDashboard() {
  const [title, setTitele] = useState("");
  const [description, setDescription] = useState("");
  const [pickup_address, setPickup_Address] = useState("");
  const [delivery_address, setDelivery_Address] = useState("");
  const [err, setErr] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [commandes, setCommandes] = useState([]);

  const Delete = async (id) => {
    try {
      const respons = await fetch("http://localhost/api/client/commandes", {
        method: "DELETE",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ id }),
        credentials: "include",
      });

      const data = await respons.json();
      if (data.success) {
        alert("delete success");
      }
    } catch (e) {
      console.log(e);
    }
    fetchData();
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const respons = await fetch(
          "http://localhost/api/client/get-commandes",
          {
            method: "GET",
            credentials: "include",
          }
        );
        const getData = await respons.json();
        if (getData.success) {
          console.log(getData);
          setCommandes(getData.data);
          return;
        } else {
          alert(getData.message);
        }
      } catch (er) {
        console.log("Ereur :" + er);
      }
    };
    fetchData();
  }, []);
  const Submit = async (e) => {
    e.preventDefault();

    if (!(title && description && pickup_address && delivery_address)) {
      setErr("Chanp non rempli");
    }

    try {
      const respons = await fetch(
        "http://localhost/api/client/creat-commande",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({
            title,
            description,
            pickup_address,
            delivery_address,
          }),
          credentials: "include",
        }
      );
      //    console.log(JSON.stringify({title,description,pickup_address,delivery_address}))
      const data = await respons.json();

      if (data.success) {
        alert("creat success");
      } else {
        alert(data.message);
      }
    } catch (er) {
      console.log("Ereur :" + er);
    }
    fetchData();
  };

  const logout = async () => {
    await fetch("http://localhost/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    window.location.href = "/";
  };

  return (
    <>
      {/* <!-- Navigation --> */}
      <nav className="bg-white shadow-lg fixed top-0 left-0 right-0 z-40">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">
                LivraisonApp
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <select
                  id="dashboardSelector"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
                  defaultValue="client"
                >
                  <option value="client">Dashboard Client</option>
                  <option value="livreur">Dashboard Livreur</option>
                  <option value="admin">Dashboard Admin</option>
                </select>
              </div>
              <div className="relative">
                <button
                  id="notificationBtn"
                  className="relative p-2 text-gray-600 hover:text-indigo-600 transition"
                >
                  <i className="fas fa-bell text-xl"></i>
                  <span
                    id="notificationBadge"
                    className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hidden"
                  >
                    3
                  </span>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <a
                  href="profil.html"
                  className="text-gray-700 hover:text-indigo-600 transition cursor-pointer"
                >
                  Jean Dupont
                </a>
                <button
                  onClick={logout}
                  className="text-gray-600 hover:text-indigo-600 transition cursor-pointer"
                >
                  <i className="fas fa-sign-out-alt"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex pt-16">
        {/* <!-- Sidebar --> */}
        <aside className="w-64 bg-white shadow-lg fixed left-0 top-16 bottom-0 overflow-y-auto z-30">
          <nav className="p-4 space-y-2">
            <a
              href="dashboard-client.html"
              className="flex items-center space-x-3 px-4 py-3 bg-indigo-50 text-indigo-600 rounded-lg font-medium"
            >
              <i className="fas fa-home"></i>
              <span>Dashboard</span>
            </a>
            <a
              href="dashboard-client.html"
              className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              <i className="fas fa-shopping-cart"></i>
              <span>Mes commandes</span>
            </a>
            <a
              href="historique-notifications.html"
              className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              <i className="fas fa-bell"></i>
              <span>Notifications</span>
              <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-1">
                3
              </span>
            </a>
            <Link
              to={"/chat"}
              className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              <i className="fas fa-comments"></i>
              <span>Messages</span>
            </Link>
            <a
              href="profil.html"
              className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              <i className="fas fa-user"></i>
              <span>Mon profil</span>
            </a>
          </nav>
        </aside>

        {/* <!-- Main Content --> */}
        <main className="flex-1 ml-64 p-8">
          {/* <!-- Header --> */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Mes commandes
            </h2>
            <p className="text-gray-600">Gérez vos commandes de livraison</p>
          </div>

          {/* <!-- Actions --> */}
          <div className="mb-6 flex justify-between items-center">
            <div className="flex space-x-4">
              <button
                id="filterBtn"
                className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                <i className="fas fa-filter mr-2"></i>Filtrer
              </button>
              <select
                id="statusFilter"
                className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                defaultValue="en_attente"
              >
                <option value="">Tous les statuts</option>
                <option value="creee">Créée</option>
                <option value="en_attente">En attente d'offres</option>
                <option value="en_cours">En cours de traitement</option>
                <option value="expediee">Expédiée</option>
                <option value="terminee">Terminée</option>
                <option value="annulee">Annulée</option>
              </select>
            </div>
            <button
              id="newOrderBtn"
              onClick={() => setOpenModal(true)}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg cursor-pointer"
            >
              <i className="fas fa-plus mr-2"></i>Nouvelle commande
            </button>
          </div>

          {/* <!-- Statistiques rapides --> */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total commandes</p>
                  <p className="text-2xl font-bold text-gray-800">12</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <i className="fas fa-shopping-cart text-blue-600"></i>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">En attente</p>
                  <p className="text-2xl font-bold text-gray-800">3</p>
                </div>
                <div className="bg-yellow-100 p-3 rounded-full">
                  <i className="fas fa-clock text-yellow-600"></i>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">En cours</p>
                  <p className="text-2xl font-bold text-gray-800">2</p>
                </div>
                <div className="bg-indigo-100 p-3 rounded-full">
                  <i className="fas fa-truck text-indigo-600"></i>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Terminées</p>
                  <p className="text-2xl font-bold text-gray-800">7</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <i className="fas fa-check-circle text-green-600"></i>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- Liste des commandes --> */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Adresse
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Statut
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {commandes.map((row) => (
                    <tr key={row.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {row.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.title}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.description}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.pickup_address}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Link
                          to={`/client/commande-detail/${row.id}`}
                          className="text-indigo-600 hover:text-indigo-900 mr-3 cursor-pointer"
                        >
                          Voir
                        </Link>
                        <button
                          onClick={() => Delete(row.id)}
                          className="text-red-600 hover:text-red-900 cursor-pointer"
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* <!-- Modal Nouvelle Commande --> */}
      {/* <div id="newOrderModal" className="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
                <h3 className="text-2xl font-bold text-gray-800">Nouvelle commande</h3>
            </div>
            <form id="newOrderForm" className="p-6 space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea name="description" required rows="3"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                              placeholder="Décrivez votre commande..."></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Adresse de livraison</label>
                    <input type="text" name="adresse" required
                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                           placeholder="123 Rue Example, Ville"/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
                        <input type="text" name="ville" required
                               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Code postal</label>
                        <input type="text" name="code_postal" required
                               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type de colis</label>
                    <select name="type_colis" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" defaultValue="standard">
                        <option value="standard">Standard</option>
                        <option value="fragile">Fragile</option>
                        <option value="express">Express</option>
                        <option value="volumineux">Volumineux</option>
                    </select>
                </div>
                <div className="flex justify-end space-x-4 pt-4">
                    <button type="button" id="cancelOrderBtn" className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        Annuler
                    </button>
                    <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                        Créer la commande
                    </button>
                </div>
            </form>
        </div>
    </div> */}

      {/* <!-- Modal Notifications --> */}
      <div
        id="notificationModal"
        className="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      >
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
          <div className="p-6 border-b flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-800">Notifications</h3>
            <button
              id="closeNotificationModal"
              className="text-gray-500 hover:text-gray-700"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div className="p-6 max-h-96 overflow-y-auto">
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="text-sm text-gray-800">
                  <strong>Nouvelle offre reçue</strong>
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Un livreur a envoyé une offre pour votre commande #001
                </p>
                <p className="text-xs text-gray-500 mt-2">Il y a 5 minutes</p>
              </div>
              <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                <p className="text-sm text-gray-800">
                  <strong>Commande en cours</strong>
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Votre commande #002 est maintenant en cours de traitement
                </p>
                <p className="text-xs text-gray-500 mt-2">Il y a 1 heure</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Modal --> */}

      {openModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md relative">
            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 cursor-pointer"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold mb-4 text-center">
              Nouvelle Commande
            </h2>

            {/* FORM */}

            {err && <p className="text-red-500 text-center">{err}</p>}

            <form className="space-y-4" onSubmit={Submit}>
              <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => {
                  setTitele(e.target.value);
                }}
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                placeholder="Description"
                rows="3"
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                }}
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500"
              ></textarea>

              <input
                type="text"
                placeholder="Pickup Address"
                value={pickup_address}
                onChange={(e) => {
                  setPickup_Address(e.target.value);
                }}
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                placeholder="Delivery Address"
                value={delivery_address}
                onChange={(e) => {
                  setDelivery_Address(e.target.value);
                }}
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-xl font-semibold cursor-pointer"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ClientDashboard;
