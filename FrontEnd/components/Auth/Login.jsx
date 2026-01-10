import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(()=>{
    document.body.className = "bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen flex items-center justify-center";
    return ()=>{
      document.body.className =""
    };
  },[]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Email or Password is empty");
      return;
    }

    try{
      const response = await fetch("http://localhost/api/auth/login",{
        method : "POST",
        headers : {
          "content-type": "application/json"
        },
        body : JSON.stringify({email,password}),
        credentials: "include"
      });

      const data = await response.json();

      if(data.success){
        alert("success")
        switch(data.user.role){
          case 'admin' : navigate("/admin");
          break;
          case 'livreur' : navigate("/livreur");
          break;
          case 'client' : navigate("/client");
          break;
        }
      }else{
        alert(data.message)
      }
    }
    catch($e){
      alert("problem fetching")
    }
  };

  return (
     <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Application de Livraison</h1>
                <p className="text-gray-600">Connectez-vous à votre compte</p>
            </div>
              
              {error && <p className="text-red-500 text-center ">{error};
              </p>}
             
            <form id="loginForm" className="space-y-6" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" id="email" name="email" 
                           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                           placeholder="votre@email.com" value = {email} onChange={(e)=>setEmail(e.target.value)}/>
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
                    <input type="password" id="password" name="password" 
                           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                           placeholder="••••••••" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                </div>

                <div className="flex items-center justify-between">
                    <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"/>
                        <span className="ml-2 text-sm text-gray-600">Se souvenir de moi</span>
                    </label>
                    <a href="#" className="text-sm text-indigo-600 hover:text-indigo-800">Mot de passe oublié ?</a>
                </div>

                <button type="submit"
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-lg hover:shadow-xl cursor-pointer">
                    Se connecter
                </button>
            </form>

            <div className="mt-6 text-center">
                <p className="text-gray-600">Pas encore de compte ? 
                    <a href="inscreption" className="text-indigo-600 font-semibold hover:text-indigo-800">S'inscrire</a>
                </p>
            </div>
        </div>
    </div>
  );
}

export default Login;
