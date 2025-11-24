import { useEffect, useState } from "react";
import Chamado from "../../../models/Chamado";
import axios from "axios";


function CadastrarChamado() {

  const [descricao, setDescricao] = useState("");

  function enviarChamado(e:any){
    e.preventDefault();
    enviarChamadoAPI();
  }

  async function enviarChamadoAPI(){
    try {
      const chamado : Chamado = {descricao};

      const resposta = await axios.post("http://localhost:5000/api/chamado/cadastrar", chamado);
      console.log(resposta.data);
      alert("Chamado criado")
    } catch (error) {
      console.log("Erro ao cadastrar o produto" + error)
    }
  }

  return (
    <div>
      <h1>Cadastrar Chamados</h1>
        <form onSubmit={enviarChamado}>
          <div>
            <label>Descricao:</label>
            <input onChange={(e:any) => setDescricao(e.target.value)} type="text"/>
          </div>
          <div>
            <button type="submit">Cadastrar</button>
          </div>
        </form>
    </div>
  );
}

export default CadastrarChamado;