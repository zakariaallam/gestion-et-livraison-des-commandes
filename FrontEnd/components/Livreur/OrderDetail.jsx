import React , {useState,useEffect} from 'react';
import { useParams } from "react-router-dom";

function OrderDetail(){
    const [price,setprice] = useState()
    const [vehicle_type,setvehicle_type] = useState("");
    const [estimated_time,setestimated_time] = useState("");
    const [options, setoptions] = useState()
    const {id} = useParams()
    const [myOffers,setMyListOffer] = useState([])

    const submitOffer = async(e) =>{
        e.preventDefault()
        try{
            const respons = await fetch("http://localhost/api/livreur/send-offer",{
                method : "POST",
                headers : {
                    "content-type": "application/json"
                },
                body : JSON.stringify({price,vehicle_type,estimated_time,options,"commande_id":id}),
                credentials : "include"
            })

            const data = await respons.json()

            if(data.success){
                alert("create")
            }
        }
        catch(e){
            alert(e)
        }
    }

    useEffect(()=>{
        const getMyOffers = async () =>{
            try{
                const respons = await fetch("http://localhost/api/livreur/get-my-offers",{
                    method : "GET",
                    credentials : "include"
                })

                const data = await respons.json()

                if(data.success){
                    console.log("success")
                    setMyListOffer(data.data)
                }
            }catch(e){
                alert(e)
            }
        }
        getMyOffers()
    },[])
    return (
        <>
          {/* <!-- Navigation --> */}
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
                        <select id="dashboardSelector" className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm">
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
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Commande #001</h2>
                    <p className="text-gray-600">Détails de la commande et envoi d'offre</p>
                </div>
                <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg font-semibold">
                    En attente d'offres
                </span>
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
                            <span className="text-gray-800 font-medium">Colis fragile - Électronique</span>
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
                    </div>
                </div>

                {/* <!-- Offres des autres livreurs --> */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Offres des autres livreurs</h3>
                    <p className="text-sm text-gray-600 mb-4">Vous pouvez voir les offres des autres livreurs, mais pas leurs prix</p>
                    <div className="space-y-4">
                        <div className="border border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <p className="font-semibold text-gray-800">Livreur: Sophie Martin</p>
                                    <p className="text-sm text-gray-600">
                                        <i className="fas fa-star text-yellow-500 mr-1"></i>4.5/5
                                    </p>
                                </div>
                                <span className="px-3 py-1 bg-gray-200 text-gray-600 rounded-full text-sm font-semibold">
                                    Prix masqué
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                                <div>
                                    <i className="fas fa-clock mr-2"></i>Durée: 1h30
                                </div>
                                <div>
                                    <i className="fas fa-motorcycle mr-2"></i>Véhicule: Moto
                                </div>
                            </div>
                        </div>
                        <div className="border border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <p className="font-semibold text-gray-800">Livreur: Pierre Durand</p>
                                    <p className="text-sm text-gray-600">
                                        <i className="fas fa-star text-yellow-500 mr-1"></i>4.2/5
                                    </p>
                                </div>
                                <span className="px-3 py-1 bg-gray-200 text-gray-600 rounded-full text-sm font-semibold">
                                    Prix masqué
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                                <div>
                                    <i className="fas fa-clock mr-2"></i>Durée: 2h
                                </div>
                                <div>
                                    <i className="fas fa-car mr-2"></i>Véhicule: Voiture
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* <!-- Colonne latérale - Formulaire d'offre --> */}
            <div className="space-y-6">
                {/* <!-- Mon offre --> */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Envoyer une offre</h3>
                    <form id="offerForm" className="space-y-4" onSubmit={submitOffer}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Prix (€)</label>
                            <input type="number" name="prix" step="0.01" min="0" required
                                    value = {price}
                                    onChange = {(e)=>setprice(parseFloat(e.target.value))}
                                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                                   placeholder="45.00"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Durée estimée</label>
                            <select name="duree" required
                                    value = {estimated_time}
                                    onChange = {(e)=>setestimated_time(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500">
                                <option value="">Sélectionnez</option>
                                <option value="30">30 minutes</option>
                                <option value="60">1 heure</option>
                                <option value="90">1h30</option>
                                <option value="120">2 heures</option>
                                <option value="180">3 heures</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Type de véhicule</label>
                            <select name="vehicule" required
                                   value = {vehicle_type}
                                   onChange = {(e)=> setvehicle_type(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500">
                                <option value="">Sélectionnez</option>
                                <option value="velo">Vélo</option>
                                <option value="moto">Moto</option>
                                <option value="voiture">Voiture</option>
                                <option value="camionnette">Camionnette</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Options</label>
                            <div className="space-y-2">
                                <label className="flex items-center">
                                    <input type="checkbox" name="options[]" value="express"  onChange ={(e)=> setoptions(e.target.value)} className="rounded border-gray-300 text-indigo-600"/>
                                    <span className="ml-2 text-sm text-gray-700">Express</span>
                                </label>
                                <label className="flex items-center">
                                    <input type="checkbox" name="options[]" value="fragile"  onChange ={(e)=> setoptions(e.target.value)} className="rounded border-gray-300 text-indigo-600"/>
                                    <span className="ml-2 text-sm text-gray-700">Fragile</span>
                                </label>
                                <label className="flex items-center">
                                    <input type="checkbox" name="options[]" value="assurance"  onChange ={(e)=> setoptions(e.target.value)} className="rounded border-gray-300 text-indigo-600"/>
                                    <span className="ml-2 text-sm text-gray-700">Assurance</span>
                                </label>
                            </div>
                        </div>
                        <button type="submit" className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                            <i className="fas fa-paper-plane mr-2"></i>Envoyer l'offre
                        </button>
                    </form>
                </div>

                {/* <!-- Mon offre actuelle (si existe) --> */}
                {myOffers.map((offer)=>(
                     <div key={offer.id} className="bg-indigo-50 rounded-lg shadow p-6 border border-indigo-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-3">Mon offre</h3>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Prix:</span>
                            <span className="font-semibold text-gray-800">{offer.price}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Durée:</span>
                            <span className="font-semibold text-gray-800">{offer.estimated_time}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Véhicule:</span>
                            <span className="font-semibold text-gray-800">{offer.vehicle_type}</span>
                        </div>
                        <div className="mt-3">
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">{offer.options}</span>
                            {/* <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs ml-1">Fragile</span> */}
                        </div>
                        <button className="mt-4 w-full px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-100 transition text-sm">
                            Modifier l'offre
                        </button>
                    </div>
                </div>
                ))}
            </div>
        </div>
    </div>
        </>
    )
}

export default OrderDetail;