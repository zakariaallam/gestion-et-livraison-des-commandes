import React from "react";

function Chat(){
    return (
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

    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden" style={{height: "calc(100vh - 200px);"}}>
            <div className="flex h-full">
                {/* <!-- Liste des conversations --> */}
                <div className="w-1/3 border-r border-gray-200 bg-gray-50 overflow-y-auto">
                    <div className="p-4 border-b bg-white">
                        <h2 className="text-xl font-bold text-gray-800">Conversations</h2>
                    </div>
                    <div className="divide-y divide-gray-200">
                        <div className="p-4 hover:bg-white cursor-pointer transition bg-white border-l-4 border-indigo-500">
                            <div className="flex items-center justify-between mb-2">
                                <p className="font-semibold text-gray-800">Martin Dubois</p>
                                <span className="text-xs text-gray-500">14:30</span>
                            </div>
                            <p className="text-sm text-gray-600 truncate">Commande #002 - En cours</p>
                            <span className="inline-block mt-2 px-2 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs">2 nouveaux</span>
                        </div>
                        <div className="p-4 hover:bg-white cursor-pointer transition">
                            <div className="flex items-center justify-between mb-2">
                                <p className="font-semibold text-gray-800">Sophie Martin</p>
                                <span className="text-xs text-gray-500">Hier</span>
                            </div>
                            <p className="text-sm text-gray-600 truncate">Commande #001 - Terminée</p>
                        </div>
                    </div>
                </div>
                
                {/* <!-- Zone de chat --> */}
                <div className="flex-1 flex flex-col">
                    {/* <!-- En-tête du chat --> */}
                    <div className="p-4 border-b bg-white">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                    <i className="fas fa-user text-indigo-600"></i>
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-800">Martin Dubois</p>
                                    <p className="text-xs text-gray-500">Livreur - Commande #002</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="p-2 text-gray-600 hover:text-indigo-600">
                                    <i className="fas fa-phone"></i>
                                </button>
                                <button className="p-2 text-gray-600 hover:text-indigo-600">
                                    <i className="fas fa-video"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    {/* <!-- Messages --> */}
                    <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
                        <div className="flex items-start space-x-2">
                            <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <i className="fas fa-user text-indigo-600 text-xs"></i>
                            </div>
                            <div className="flex-1">
                                <div className="bg-white rounded-lg p-3 shadow-sm">
                                    <p className="text-sm text-gray-800">Bonjour, j'ai bien reçu votre commande. Je serai là dans environ 30 minutes.</p>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">14:25</p>
                            </div>
                        </div>
                        
                        <div className="flex items-start space-x-2 justify-end">
                            <div className="flex-1 flex justify-end">
                                <div>
                                    <div className="bg-indigo-600 text-white rounded-lg p-3 shadow-sm">
                                        <p className="text-sm">Parfait, merci ! Je serai disponible.</p>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1 text-right">14:26</p>
                                </div>
                            </div>
                            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                                <i className="fas fa-user text-gray-600 text-xs"></i>
                            </div>
                        </div>
                        
                        <div className="flex items-start space-x-2">
                            <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <i className="fas fa-user text-indigo-600 text-xs"></i>
                            </div>
                            <div className="flex-1">
                                <div className="bg-white rounded-lg p-3 shadow-sm">
                                    <p className="text-sm text-gray-800">J'arrive dans 5 minutes. Pouvez-vous me donner l'adresse exacte ?</p>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">14:28</p>
                            </div>
                        </div>
                    </div>
                    
                    {/* <!-- Zone de saisie --> */}
                    <div className="p-4 border-t bg-white">
                        <form id="chatForm" className="flex items-center space-x-2">
                            <button type="button" className="p-2 text-gray-600 hover:text-indigo-600">
                                <i className="fas fa-paperclip"></i>
                            </button>
                            <input type="text" id="messageInput" placeholder="Tapez votre message..." 
                                   className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"/>
                            <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                                <i className="fas fa-paper-plane"></i>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
        </>
    )
}

export default Chat;