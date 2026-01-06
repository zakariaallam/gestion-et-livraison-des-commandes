import React from "react";
import { users, orders, offers } from "../../fakeData";

function AdminDashboard() {
  return (
     <>
    <nav className="bg-white shadow-lg fixed top-0 left-0 right-0 z-40">
        <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
                <div className="flex items-center">
                    <h1 className="text-2xl font-bold text-indigo-600">LivraisonApp - Admin</h1>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <select id="dashboardSelector" className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm" defaultValue="client">
                            <option value="client">Dashboard Client</option>
                            <option value="livreur">Dashboard Livreur</option>
                            <option value="admin" >Dashboard Admin</option>
                        </select>
                    </div>
                    <div className="flex items-center space-x-2">
                        <a href="profil.html" className="text-gray-700 hover:text-indigo-600 transition">Admin</a>
                        <button className="text-gray-600 hover:text-indigo-600 transition">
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
                <a href="dashboard-admin.html" className="flex items-center space-x-3 px-4 py-3 bg-indigo-50 text-indigo-600 rounded-lg font-medium">
                    <i className="fas fa-home"></i>
                    <span>Dashboard</span>
                </a>
                <a href="dashboard-admin.html#statistiques" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                    <i className="fas fa-chart-bar"></i>
                    <span>Statistiques</span>
                </a>
                <a href="dashboard-admin.html#utilisateurs" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                    <i className="fas fa-users"></i>
                    <span>Gestion utilisateurs</span>
                </a>
                <a href="profil.html" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                    <i className="fas fa-user"></i>
                    <span>Mon profil</span>
                </a>
            </nav>
        </aside>

        {/* <!-- Main Content --> */}
        <main className="flex-1 ml-64 p-8">
        {/* <!-- Header --> */}
        <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Tableau de bord administrateur</h2>
            <p className="text-gray-600">Supervision et gestion de la plateforme</p>
        </div>

         {/* Statistiques  */}
        <div id="statistiques" className="mb-12">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Statistiques globales</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Commandes créées</p>
                            <p className="text-3xl font-bold text-gray-800">156</p>
                            <p className="text-sm text-green-600 mt-1">
                                <i className="fas fa-arrow-up"></i> +12% ce mois
                            </p>
                        </div>
                        <div className="bg-blue-100 p-4 rounded-full">
                            <i className="fas fa-shopping-cart text-blue-600 text-2xl"></i>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Commandes terminées</p>
                            <p className="text-3xl font-bold text-gray-800">128</p>
                            <p className="text-sm text-green-600 mt-1">
                                <i className="fas fa-arrow-up"></i> +8% ce mois
                            </p>
                        </div>
                        <div className="bg-green-100 p-4 rounded-full">
                            <i className="fas fa-check-circle text-green-600 text-2xl"></i>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Commandes annulées</p>
                            <p className="text-3xl font-bold text-gray-800">18</p>
                            <p className="text-sm text-red-600 mt-1">
                                <i className="fas fa-arrow-down"></i> -5% ce mois
                            </p>
                        </div>
                        <div className="bg-red-100 p-4 rounded-full">
                            <i className="fas fa-times-circle text-red-600 text-2xl"></i>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Offres envoyées</p>
                            <p className="text-3xl font-bold text-gray-800">342</p>
                            <p className="text-sm text-blue-600 mt-1">
                                <i className="fas fa-arrow-up"></i> +15% ce mois
                            </p>
                        </div>
                        <div className="bg-yellow-100 p-4 rounded-full">
                            <i className="fas fa-paper-plane text-yellow-600 text-2xl"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                    <h4 className="text-lg font-bold text-gray-800 mb-4">Livreurs actifs</h4>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                    <i className="fas fa-user text-indigo-600"></i>
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-800">Martin Dubois</p>
                                    <p className="text-sm text-gray-600">12 commandes ce mois</p>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                                Actif
                            </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                    <i className="fas fa-user text-indigo-600"></i>
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-800">Sophie Martin</p>
                                    <p className="text-sm text-gray-600">8 commandes ce mois</p>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                                Actif
                            </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                    <i className="fas fa-user text-indigo-600"></i>
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-800">Pierre Durand</p>
                                    <p className="text-sm text-gray-600">5 commandes ce mois</p>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                                Inactif
                            </span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <h4 className="text-lg font-bold text-gray-800 mb-4">Répartition des statuts</h4>
                    <div className="space-y-3">
                        <div>
                            <div className="flex justify-between mb-1">
                                <span className="text-sm text-gray-600">Terminées</span>
                                <span className="text-sm font-semibold text-gray-800">82%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full" style={{width : "82%"}}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-1">
                                <span className="text-sm text-gray-600">En cours</span>
                                <span className="text-sm font-semibold text-gray-800">10%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-indigo-500 h-2 rounded-full" style={{width: "10%"}}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-1">
                                <span className="text-sm text-gray-600">Annulées</span>
                                <span className="text-sm font-semibold text-gray-800">8%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-red-500 h-2 rounded-full" style={{width: "8%"}}></div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6">
                        <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                            <i className="fas fa-download mr-2"></i>Exporter en CSV
                        </button>
                    </div>
                </div>
            </div>
        </div>

         {/* Gestion des utilisateurs  */}
        <div id="utilisateurs" className="mb-12"/>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Gestion des utilisateurs</h3>
                <div className="flex space-x-4">
                    <select id="roleFilter" className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" defaultValue="client">
                        <option value="">Tous les rôles</option>
                        <option value="client">Client</option>
                        <option value="livreur">Livreur</option>
                        <option value="admin">Admin</option>
                    </select>
                    <input type="text" id="searchUser" placeholder="Rechercher..."
                           className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rôle</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            <tr className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#001</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Jean Dupont</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">jean.dupont@email.com</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <select className="text-sm border border-gray-300 rounded px-2 py-1">
                                        <option value="client" >Client</option>
                                        <option value="livreur">Livreur</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">Actif</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">Modifier</button>
                                    <button className="text-red-600 hover:text-red-900">Désactiver</button>
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#002</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Martin Dubois</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">martin.dubois@email.com</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <select className="text-sm border border-gray-300 rounded px-2 py-1">
                                        <option value="client">Client</option>
                                        <option value="livreur" >Livreur</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">Actif</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">Modifier</button>
                                    <button className="text-red-600 hover:text-red-900">Désactiver</button>
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#003</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Sophie Martin</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">sophie.martin@email.com</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <select className="text-sm border border-gray-300 rounded px-2 py-1" defaultValue="client">
                                        <option value="client">Client</option>
                                        <option value="livreur" >Livreur</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">Inactif</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">Modifier</button>
                                    <button className="text-green-600 hover:text-green-900">Activer</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>
     </>
  );
}

export default AdminDashboard;
