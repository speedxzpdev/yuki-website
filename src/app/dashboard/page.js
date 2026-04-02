'use client';
import { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import  api  from "../../services/api.js";
import { useRouter } from "next/navigation";
import Head from "next/head";



export default function Home() {
const router = useRouter();
const [perfil, setPerfil] = useState(null);
const [erro, setErro] = useState("");
const [nome, setNome] = useState("");

const mudarNome = async () => {
try {
const res = await api.post("/user/set-name", {nome: nome});
router.refresh();
}
catch(err) {
setErro("Ocorreu uma falha interna... TUDO CULPA DO ISPEDD!");
}
}

useEffect(() => {
const carregar = async () => {
console.log('OIAAAAAAAAAA')
try {
const res = await api.get("/user/user");


setPerfil(res.data.userdb);
}
catch(err) {
alert("ocorreu um problema, redirecionando para tela de login!");
console.log(err);
router.push("/");
} 
} 

carregar();

}, []);

if(!perfil) {
return <h1 className="text-center">Carregando...</h1>
}



const foto = perfil?.icon || "/pfp.jpg";



return (
<>

<Head>
<title>Dashboard linduu</title>
</Head>

 <div className="vh-100 d-flex justify-content-center align-items-center flex-column  bg-black">



<div className="card p-4 shadow bg-dark text-light mb-4" style={{width: 300}}>

<img src={foto} className="rounded-circle mb-3 mx-auto d-block" width={80} height={80} ></img>

<h1 className="text-center">{perfil.name}</h1>
<p className="text-center">{perfil.bio}</p>

<div className="d-flex align-items-center gap-2">
<i className=" bi bi-coin gap-3"></i>
<span>Dinheiro: {perfil.dinheiro}</span>
</div>

<div className="d-flex align-items-center gap-2">
<i className="bi bi-controller"></i>
<span>nível: {perfil.level}</span>
</div>




</div>

<div className="card p-4 shadow bg-dark text-light">

<h1 className="">Configuraçoes Pessoais</h1>
<p>nome</p>
<input className="form-control bg-secondary" placeholder="mude seu nome." value={nome} onChange={(e) => setNome(e.target.value)}></input>

{erro && (
<p className=" text-danger mt-2">{erro}</p>
)}

<button className="btn btn-primary" onClick={mudarNome}>Alterar</button>

</div>



</div>










</>


)
}


