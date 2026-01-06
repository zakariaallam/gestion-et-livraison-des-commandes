import React from "react";

function OrderEnCour(){
    return (
        <>
        <nav className="bg-white shadow-lg">
               <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
                <div className="flex items-center">
                    <a href="dashboard-livreur.html" className="text-indigo-600 hover:text-indigo-800 mr-4">
                        <i className="fas fa-arrow-left"></i>
                    </a>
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
                    <a href="profil.html" className="text-gray-700 hover:text-indigo-600 transition">Martin Dubois</a>
                    <button className="text-gray-600 hover:text-indigo-600 transition">
                        <i className="fas fa-sign-out-alt"></i>
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* <!-- Header --> */}
        <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Mes commandes en cours</h2>
            <p className="text-gray-600">Gérez vos livraisons actives</p>
        </div>

        {/* <!-- Liste des commandes en cours --> */}
        <div className="space-y-6">
            {/* <!-- Commande en cours --> */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-gray-800">Commande #002</h3>
                        <p className="text-sm text-gray-600">Acceptée le 14/01/2024 à 10:30</p>
                    </div>
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-semibold">
                        En cours de traitement
                    </span>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6 mb-4">
                    <div>
                        <p className="text-sm text-gray-600 mb-1">Description</p>
                        <p className="text-gray-800 font-medium">Livraison express</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600 mb-1">Adresse de livraison</p>
                        <p className="text-gray-800 font-medium">456 Avenue Test, 69000 Lyon</p>
                    </div>
                </div>
                
                <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-gray-600">Client: Jean Dupont</p>
                            <p className="text-sm text-gray-600">Téléphone: 06 12 34 56 78</p>
                        </div>
                        <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                            <i className="fas fa-check mr-2"></i>Marquer comme expédiée
                        </button>
                    </div>
                </div>
            </div>

            {/* <!-- Commande expédiée --> */}
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-gray-800">Commande #006</h3>
                        <p className="text-sm text-gray-600">Expédiée le 16/01/2024 à 15:45</p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                        Expédiée
                    </span>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6 mb-4">
                    <div>
                        <p className="text-sm text-gray-600 mb-1">Description</p>
                        <p className="text-gray-800 font-medium">Colis standard</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600 mb-1">Adresse de livraison</p>
                        <p className="text-gray-800 font-medium">789 Boulevard Demo, 13000 Marseille</p>
                    </div>
                </div>
                
                <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-gray-600">Client: Marie Leclerc</p>
                            <p className="text-sm text-gray-600">En attente de validation client</p>
                        </div>
                        <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg">
                            En attente de validation
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>

        </>
    )
}

export default OrderEnCour;