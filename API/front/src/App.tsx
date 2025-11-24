import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import ListarChamado from "./components/pages/chamado/ListarChamado";
import CadastrarChamado from "./components/pages/chamado/CadastrarChamado";
import ListarChamadosEmAndamento from "./components/pages/chamado/ListarChamadoEmAndamento";
import ListarChamadosConcluidos from "./components/pages/chamado/ListarChamadoConcluido";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <ul>
          <li>
            <Link to="/">Listar Chamados</Link>
          </li>
          <li>
            <Link to="/chamado/cadastrar">Cadastrar Chamados</Link>
          </li>
          <li>
            <Link to="/chamado/listar/emaberto">Listar Chamados Em Andamento</Link>
          </li>
          <li>
            <Link to="/chamado/listar/fechado">Listar Chamados Concluídos</Link>
          </li>
        </ul>
      </nav>
      <div>
        <Routes>
            <Route path="/" element={<ListarChamado/>}></Route>
            <Route path="/chamado/cadastrar" element={<CadastrarChamado/>}></Route>
            <Route path="/chamado/listar/emaberto" element={<ListarChamadosEmAndamento/>}></Route>
            <Route path="/chamado/listar/fechado" element={<ListarChamadosConcluidos/>}></Route>
          </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
