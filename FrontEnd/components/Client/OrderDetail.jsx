import React, {useEffect,useState} from "react";
import { useParams } from "react-router-dom";

function CommandeDetail(){
    const {id} = useParams()
    const [listCommand, setLisatCommand] = useState({})
    useEffect(()=>{
        const getComand = async () =>{
        try{
            const respons = await fetch(`/api/client/imformation-commandes/${id}`,{
                credentials: "include"
            });

            if (!respons.ok) {
                console.error("Commande non trouvée ou erreur serveur");
                return;
            }
            const data = await respons.json()
            if(data.success){
                alert("true")
                setLisatCommand(data.data)
            }
        }
        catch(e){
            console.log(e)
        }
    }
    getComand();
    },[])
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
                        <select id="dashboardSelector" className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm" defaultValue="client">
                            <option value="client" >Dashboard Client</option>
                            <option value="livreur">Dashboard Livreur</option>
                            <option value="admin">Dashboard Admin</option>
                        </select>
                    </div>
                    <a href="profil.html" className="text-gray-700 hover:text-indigo-600 transition">Jean Dupont</a>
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
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Commande #001</h2>
                    <p className="text-gray-600">Détails et suivi de votre commande</p>
                </div>
                <div className="flex space-x-3">
                    <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg font-semibold">
                        En attente d'offres
                    </span>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        <i className="fas fa-edit mr-2"></i>Modifier
                    </button>
                    <button className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50">
                        <i className="fas fa-times mr-2"></i>Annuler
                    </button>
                </div>
            </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            {/* <!-- Colonne principale --> */}
            <div className="lg:col-span-2 space-y-6">
                {/* <!-- Informations de la commande --> */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Informations de la commande</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Description</span>
                            <span className="text-gray-800 font-medium">{listCommand.description}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Type de colis</span>
                            <span className="text-gray-800 font-medium">Fragile</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                            <span className="text-gray-600">Date de création</span>
                            <span className="text-gray-800 font-medium">15/01/2024 à 14:30</span>
                        </div>
                        <div className="flex justify-between py-2">
                            <span className="text-gray-600">Statut</span>
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                                En attente d'offres
                            </span>
                        </div>
                    </div>
                </div>

                {/* <!-- Adresse de livraison --> */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                        <i className="fas fa-map-marker-alt text-indigo-600 mr-2"></i>Adresse de livraison
                    </h3>
                    <div className="space-y-2">
                        <p className="text-gray-800">123 Rue Example</p>
                        <p className="text-gray-800">75001 Paris</p>
                        <p className="text-gray-600 text-sm mt-4">
                            <i className="fas fa-phone mr-2"></i>06 12 34 56 78
                        </p>
                    </div>
                </div>

                {/* <!-- Offres reçues --> */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Offres reçues</h3>
                    <div className="space-y-4">
                        <div className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <p className="font-semibold text-gray-800">Livreur: Martin Dubois</p>
                                    <p className="text-sm text-gray-600">
                                        <i className="fas fa-star text-yellow-500 mr-1"></i>4.8/5 (24 avis)
                                    </p>
                                </div>
                                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                                    45€
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                                <div>
                                    <i className="fas fa-clock mr-2"></i>Durée estimée: 2h
                                </div>
                                <div>
                                    <i className="fas fa-car mr-2"></i>Véhicule: Camionnette
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2 mb-3">
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">Express</span>
                                <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">Fragile</span>
                            </div>
                            <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                                Accepter cette offre
                            </button>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <p className="font-semibold text-gray-800">Livreur: Sophie Martin</p>
                                    <p className="text-sm text-gray-600">
                                        <i className="fas fa-star text-yellow-500 mr-1"></i>4.5/5 (18 avis)
                                    </p>
                                </div>
                                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                                    52€
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                                <div>
                                    <i className="fas fa-clock mr-2"></i>Durée estimée: 1h30
                                </div>
                                <div>
                                    <i className="fas fa-motorcycle mr-2"></i>Véhicule: Moto
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2 mb-3">
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">Express</span>
                            </div>
                            <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                                Accepter cette offre
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* <!-- Colonne latérale --> */}
            <div className="space-y-6">
                {/* <!-- Suivi de la commande --> */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Suivi de la commande</h3>
                    <div className="space-y-4">
                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                    <i className="fas fa-check text-white text-sm"></i>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="font-semibold text-gray-800">Commande créée</p>
                                <p className="text-sm text-gray-600">15/01/2024 à 14:30</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                                    <i className="fas fa-clock text-white text-sm"></i>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="font-semibold text-gray-800">En attente d'offres</p>
                                <p className="text-sm text-gray-600">En cours...</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                                    <i className="fas fa-circle text-white text-xs"></i>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-gray-500">En cours de traitement</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                                    <i className="fas fa-circle text-white text-xs"></i>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-gray-500">Expédiée</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                                    <i className="fas fa-circle text-white text-xs"></i>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-gray-500">Terminée</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <!-- Actions rapides --> */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Actions rapides</h3>
                    <div className="space-y-3">
                        <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                            <i className="fas fa-edit mr-2"></i>Modifier la commande
                        </button>
                        <button className="w-full px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition">
                            <i className="fas fa-times mr-2"></i>Annuler la commande
                        </button>
                        <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                            <i className="fas fa-trash mr-2"></i>Supprimer la commande
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
        </>
    )
}

export default CommandeDetail;