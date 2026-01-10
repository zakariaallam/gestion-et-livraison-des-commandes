import React, {useState,useEffect} from "react";
import { data } from "react-router-dom";

function Inscreption() {
  const [name,setname] = useState('')
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [phone,setPhone] = useState("")
  const [role,setRole] = useState("")

  useEffect(()=>{
    document.body.className = "bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen flex items-center justify-center"

    return ()=>{
      document.body.className = ""
    }
  },[])

  const Submit = async (e)=>{
    e.preventDefault()
    
    try{
      console.log("strart")
      const respons = await fetch("http://localhost/api/auth/inscreption",{
        method : "POST",
        headers : {
          "Content-Type": "application/json"
        },
        body : JSON.stringify({name,email,password,role}),
        credentials: "include"
      });
      // console.log(JSON.stringify({fullName,email,password,phone,role}));
       const data = await respons.json();
       console.log(data);

       
     if(data.success){
      alert("creat success")
      setEmail('')
      setPassword('')
      setname('')
      setPhone('')
      setRole('')
     }else{
      alert(data.message)
     }
    }catch($e){
         alert("wrong in fetching")
     }
  }
  return (
     <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-120">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Créer un compte</h1>
                <p className="text-gray-600">Rejoignez notre plateforme de livraison</p>
            </div>

            <form id="registerForm" className="space-y-5" onSubmit={Submit}>
                <div>
                    <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                    <input type="text" id="nom" name="nom" required
                           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                           placeholder="Jean Dupont" value={name} onChange={(e)=> setname(e.target.value)}/>
                </div>

                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" id="email" name="email" required
                           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                           placeholder="votre@email.com" value={email} onChange={(e)=> setEmail(e.target.value)}/>
                </div>

                <div>
                    <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                    <input type="tel" id="telephone" name="telephone" required
                           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                           placeholder="06 12 34 56 78" value={phone} onChange={(e)=>setPhone(e.target.value)}/>
                </div>

                <div>
                    <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">Je suis</label>
                    <select id="role" name="role" required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" value={role} onChange={(e)=>setRole(e.target.value)}>
                        <option value="">Sélectionnez un rôle</option>
                        <option value="client">Client</option>
                        <option value="livreur">Livreur</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
                    <input type="password" id="password" name="password" required
                           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                           placeholder="••••••••" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                </div>

                <div>
                    <label htmlFor="password_confirm" className="block text-sm font-medium text-gray-700 mb-2">Confirmer le mot de passe</label>
                    <input type="password" id="password_confirm" name="password_confirm" required
                           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                           placeholder="••••••••"/>
                </div>

                <div className="flex items-start">
                    <input type="checkbox" id="terms" required
                           className="mt-1 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"/>
                    <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                        J'accepte les <a href="#" className="text-indigo-600 hover:text-indigo-800">conditions d'utilisation</a>
                    </label>
                </div>

                <button type="submit"
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-lg hover:shadow-xl cursor-pointer">
                    S'inscrire
                </button>
            </form>

            <div className="mt-6 text-center">
                <p className="text-gray-600">Déjà un compte ? 
                    <a href="/" className="text-indigo-600 font-semibold hover:text-indigo-800">Se connecter</a>
                </p>
            </div>
        </div>
    </div>
  );
}

export default Inscreption;
