import React from "react";
function LivreurDashboard() {
  return (
    <>
       {/* <!-- Navigation --> */}
    <nav className="bg-white shadow-lg fixed top-0 left-0 right-0 z-40">
        <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
                <div className="flex items-center">
                    <h1 className="text-2xl font-bold text-indigo-600">LivraisonApp</h1>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <select id="dashboardSelector" className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm" defaultValue="livreur">
                            <option value="client">Dashboard Client</option>
                            <option value="livreur" >Dashboard Livreur</option>
                            <option value="admin">Dashboard Admin</option>
                        </select>
                    </div>
                    <div className="relative">
                        <button id="notificationBtn" className="relative p-2 text-gray-600 hover:text-indigo-600 transition">
                            <i className="fas fa-bell text-xl"></i>
                            <span id="notificationBadge" className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hidden">2</span>
                        </button>
                    </div>
                    <div className="flex items-center space-x-2">
                        <a href="profil.html" className="text-gray-700 hover:text-indigo-600 transition">Martin Dubois</a>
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
                <a href="dashboard-livreur.html" className="flex items-center space-x-3 px-4 py-3 bg-indigo-50 text-indigo-600 rounded-lg font-medium">
                    <i className="fas fa-home"></i>
                    <span>Dashboard</span>
                </a>
                <a href="dashboard-livreur.html" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                    <i className="fas fa-list"></i>
                    <span>Commandes disponibles</span>
                </a>
                <a href="commandes-en-cours-livreur.html" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                    <i className="fas fa-truck"></i>
                    <span>Mes commandes en cours</span>
                </a>
                <a href="historique-notifications.html" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                    <i className="fas fa-bell"></i>
                    <span>Notifications</span>
                    <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-1">2</span>
                </a>
                <a href="chat.html" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                    <i className="fas fa-comments"></i>
                    <span>Messages</span>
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
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Commandes disponibles</h2>
            <p className="text-gray-600">Consultez et proposez des offres pour les commandes</p>
        </div>

        {/* <!-- Statistiques rapides --> */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-gray-600 text-sm">Commandes disponibles</p>
                        <p className="text-2xl font-bold text-gray-800">8</p>
                    </div>
                    <div className="bg-blue-100 p-3 rounded-full">
                        <i className="fas fa-list text-blue-600"></i>
                    </div>
                </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-gray-600 text-sm">Mes offres</p>
                        <p className="text-2xl font-bold text-gray-800">5</p>
                    </div>
                    <div className="bg-yellow-100 p-3 rounded-full">
                        <i className="fas fa-paper-plane text-yellow-600"></i>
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
                        <p className="text-gray-600 text-sm">Note moyenne</p>
                        <p className="text-2xl font-bold text-gray-800">4.8/5</p>
                    </div>
                    <div className="bg-green-100 p-3 rounded-full">
                        <i className="fas fa-star text-green-600"></i>
                    </div>
                </div>
            </div>
        </div>

        {/* <!-- Filtres --> */}
        <div className="mb-6 flex space-x-4">
            <select id="typeFilter" className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" defaultValue="standard">
                <option value="">Tous les types</option>
                <option value="standard">Standard</option>
                <option value="fragile">Fragile</option>
                <option value="express">Express</option>
                <option value="volumineux">Volumineux</option>
            </select>
            <select id="statusFilter" className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" defaultValue="en_attente">
                <option value="">Tous les statuts</option>
                <option value="creee">Créée</option>
                <option value="en_attente">En attente d'offres</option>
            </select>
        </div>

        {/* <!-- Liste des commandes --> */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* <!-- Carte commande --> */}
            <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">Commande #001</h3>
                        <p className="text-sm text-gray-600">15/01/2024</p>
                    </div>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                        En attente
                    </span>
                </div>
                <div className="mb-4">
                    <p className="text-gray-700 mb-2"><strong>Description:</strong></p>
                    <p className="text-sm text-gray-600">Colis fragile - Électronique</p>
                </div>
                <div className="mb-4">
                    <p className="text-gray-700 mb-2"><strong>Adresse:</strong></p>
                    <p className="text-sm text-gray-600">123 Rue Example, 75001 Paris</p>
                </div>
                <div className="mb-4">
                    <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">Fragile</span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs ml-2">Express</span>
                </div>
                <div className="mb-4 p-3 bg-gray-50 rounded">
                    <p className="text-xs text-gray-600 mb-1">Offres reçues:</p>
                    <p className="text-sm font-semibold text-gray-800">3 offres (prix masqués)</p>
                </div>
                <div className="flex space-x-2">
                    <a href="commande-livreur-detail.html?id=1" className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-center">
                        Voir détails
                    </a>
                    <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition">
                        <i className="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>

            {/* <!-- Carte commande --> */}
            <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">Commande #004</h3>
                        <p className="text-sm text-gray-600">16/01/2024</p>
                    </div>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                        En attente
                    </span>
                </div>
                <div className="mb-4">
                    <p className="text-gray-700 mb-2"><strong>Description:</strong></p>
                    <p className="text-sm text-gray-600">Livraison standard</p>
                </div>
                <div className="mb-4">
                    <p className="text-gray-700 mb-2"><strong>Adresse:</strong></p>
                    <p className="text-sm text-gray-600">456 Avenue Test, 69000 Lyon</p>
                </div>
                <div className="mb-4">
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs">Standard</span>
                </div>
                <div className="mb-4 p-3 bg-gray-50 rounded">
                    <p className="text-xs text-gray-600 mb-1">Offres reçues:</p>
                    <p className="text-sm font-semibold text-gray-800">1 offre (prix masqué)</p>
                </div>
                <div className="flex space-x-2">
                    <a href="commande-livreur-detail.html?id=4" className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-center">
                        Voir détails
                    </a>
                    <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition">
                        <i className="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>

            {/* <!-- Carte commande --> */}
            <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">Commande #005</h3>
                        <p className="text-sm text-gray-600">16/01/2024</p>
                    </div>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                        En attente
                    </span>
                </div>
                <div className="mb-4">
                    <p className="text-gray-700 mb-2"><strong>Description:</strong></p>
                    <p className="text-sm text-gray-600">Colis volumineux</p>
                </div>
                <div className="mb-4">
                    <p className="text-gray-700 mb-2"><strong>Adresse:</strong></p>
                    <p className="text-sm text-gray-600">789 Boulevard Demo, 13000 Marseille</p>
                </div>
                <div className="mb-4">
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">Volumineux</span>
                </div>
                <div className="mb-4 p-3 bg-gray-50 rounded">
                    <p className="text-xs text-gray-600 mb-1">Offres reçues:</p>
                    <p className="text-sm font-semibold text-gray-800">Aucune offre</p>
                </div>
                <div className="flex space-x-2">
                    <a href="commande-livreur-detail.html?id=5" className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-center">
                        Voir détails
                    </a>
                    <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition">
                        <i className="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        </div>
        </main>
    </div>

    {/* <!-- Modal Notifications --> */}
    <div id="notificationModal" className="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6 border-b flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800">Notifications</h3>
                <button id="closeNotificationModal" className="text-gray-500 hover:text-gray-700">
                    <i className="fas fa-times"></i>
                </button>
            </div>
            <div className="p-6 max-h-96 overflow-y-auto">
                <div className="space-y-4">
                    <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                        <p className="text-sm text-gray-800"><strong>Offre acceptée</strong></p>
                        <p className="text-xs text-gray-600 mt-1">Votre offre pour la commande #002 a été acceptée</p>
                        <p className="text-xs text-gray-500 mt-2">Il y a 2 heures</p>
                    </div>
                    <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                        <p className="text-sm text-gray-800"><strong>Commande en cours</strong></p>
                        <p className="text-xs text-gray-600 mt-1">La commande #002 est maintenant en cours de traitement</p>
                        <p className="text-xs text-gray-500 mt-2">Il y a 1 heure</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  );
}

export default LivreurDashboard;
