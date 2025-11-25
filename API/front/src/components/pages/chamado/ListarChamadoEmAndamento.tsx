import { useEffect, useState } from "react";
import Chamado from "../../../models/Chamado";
import axios from "axios";

function ListarChamadosEmAndamento() {

    const [chamado, setChamado] = useState<Chamado[]>([]);

    useEffect(() => {
        
        buscarChamados();

    }, []);

    async function buscarChamados() {
        try {
            const resposta = await axios.get("http://localhost:5000/api/chamado/listar"); // funcionalidade não implementada, não consegui :/
            const dados = resposta.data;
            setChamado(dados);
        } catch (error) {
            console.log("Requisição com erro: "+ error);
        }
    }

    function alterarStatus(chamadoId:string){
        alterarStatusAPI(chamadoId);
    }

    async function alterarStatusAPI(chamadoId:string) {
        try {
            const resposta = await axios.put(
        `http://localhost:5000/api/chamado/alterar/${chamadoId}`
      );
      buscarChamados();
        } catch (error) {
            console.log("Erro ao atualizar"+ error);
        }
    }

  return (
    <div>
      <h1>Listar chamados em andamento</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Descrição</th>
                        <th>CriadoEm</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {chamado.map((chamado) => (
                        <tr key={chamado.chamadoId}>
                            <td>{chamado.chamadoId}</td>
                            <td>{chamado.descricao}</td>
                            <td>{chamado.criadoEm}</td>
                            <td>{chamado.status}</td>
                            <td>
                                <button onClick={() => alterarStatus(chamado.chamadoId!)}>
                                    Andamento do chamado
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
    </div>
  );
}

export default ListarChamadosEmAndamento;