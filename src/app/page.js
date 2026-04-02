'use client';
import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import  api  from "../services/api.js";
import { useRouter } from "next/navigation";

export default function Home() {
 const [token, setToken] = useState("");
 const [erro, setErro] = useState("");
 const router = useRouter();

const buttonEntrar = async () => {
try {
const res = await api.post("/user/login", { token: token, });

router.push('/dashboard');
console.log(res);

}
catch(err) {
if(err?.response?.status === 400) {
setErro("Token inválido. Tenta denovo porra!");
}
else {
setErro("erro no servidor interno. Meu deus como meu dev é preguiçoso!");
}

console.log(err);
}

}

  return (
    
    <>
      <div className="vh-100 d-flex justify-content-center align-items-center  bg-black">


<div className=" card p-4 shadow bg-dark text-light" style={{ width: "300px"}}>

<h4 className="text-center mb-3">Bem vindo</h4>
<p className="text-center mb-2">Para pegar seu token use o comando /gerartoken para gerar seu token!</p>

<input className="form-control bg-secondary text-light " type="text" placeholder="digite o seu token!" value={token} onChange={(e) => setToken(e.target.value)}></input>

{erro && (
<p className="text-danger mt-2">{erro}</p>
)}

<button className="btn btn-primary btn-sm" onClick={buttonEntrar}>Entrar</button>

<div>

<a href="https://chat.whatsapp.com/IbVzNXRCH2X8Oim6B4wKnP?mode=gi_t" className="me-2">
<i className="bi bi-whatsapp"></i>
</a>

<a href="https://github.com/speedxzpdev">
<i className="bi bi-github"></i>
</a>


</div>

</div>





</div>
    </>
  );
}
