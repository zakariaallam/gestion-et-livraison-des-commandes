import React from "react";

function Profil(){
    return(
        <>
            {/* <!-- Navigation --> */}
    <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
                <div className="flex items-center">
                    <a href="dashboard-client.html" className="text-indigo-600 hover:text-indigo-800 mr-4">
                        <i className="fas fa-arrow-left"></i>
                    </a>
                    <h1 className="text-2xl font-bold text-indigo-600">LivraisonApp</h1>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <select id="dashboardSelector" className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm">
                            <option value="client">Dashboard Client</option>
                            <option value="livreur">Dashboard Livreur</option>
                            <option value="admin">Dashboard Admin</option>
                        </select>
                    </div>
                    <div className="relative">
                        <button id="notificationBtn" className="relative p-2 text-gray-600 hover:text-indigo-600 transition">
                            <i className="fas fa-bell text-xl"></i>
                            <span id="notificationBadge" className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hidden">3</span>
                        </button>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-gray-700">Jean Dupont</span>
                        <button className="text-gray-600 hover:text-indigo-600 transition">
                            <i className="fas fa-sign-out-alt"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </nav>

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Mon Profil</h2>
            
            <form id="profileForm" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                        <input type="text" value="Jean Dupont" required
                               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input type="email" value="jean.dupont@email.com" required
                               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                        <input type="tel" value="06 12 34 56 78" required
                               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Rôle</label>
                        <input type="text" value="Client" disabled
                               className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100"/>
                    </div>
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                    <input type="text" value="123 Rue Example" required
                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
                        <input type="text" value="Paris" required
                               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Code postal</label>
                        <input type="text" value="75001" required
                               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                    </div>
                </div>
                
                <div className="border-t pt-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Changer le mot de passe</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Ancien mot de passe</label>
                            <input type="password" 
                                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Nouveau mot de passe</label>
                            <input type="password" 
                                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Confirmer le mot de passe</label>
                            <input type="password" 
                                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                        </div>
                    </div>
                </div>
                
                <div className="flex justify-end space-x-4 pt-4">
                    <button type="button" className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        Annuler
                    </button>
                    <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                        Enregistrer les modifications
                    </button>
                </div>
            </form>
        </div>
    </div>

        </>
    )
}

export default Profil;