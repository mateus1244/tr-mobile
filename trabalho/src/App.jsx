import { useState } from "react";

function Botao({ onClick, children }) {
  return (
    <button onClick={onClick}>
      {children}
    </button>
  );
}

export default function App() {
  const [listaTarefas, setListaTarefas] = useState([
    { id: 1, texto: "lista test ", feita: false }
  ]);
  const [textoNovaTarefa, setTextoNovaTarefa] = useState("");

  const adicionarTarefa = () => {
    if (textoNovaTarefa.trim() === "") return;
    
    const tarefaNova = {
      id: Date.now(),
      texto: textoNovaTarefa,
      feita: false
    };
    
    setListaTarefas([...listaTarefas, tarefaNova]);
    setTextoNovaTarefa("");
  };

  const marcarFeita = (idTarefa) => {
    setListaTarefas(listaTarefas.map(tarefa =>
      tarefa.id === idTarefa
        ? { ...tarefa, feita: !tarefa.feita }
        : tarefa
    ));
  };

  const removerTarefa = (idTarefa) => {
    setListaTarefas(listaTarefas.filter(tarefa => 
      tarefa.id !== idTarefa
    ));
  };

  const salvarTexto = (evento) => {
    setTextoNovaTarefa(evento.target.value);
  };

  return (
    <div>
      <h1>Minhas Tarefas</h1>
      
     
      <label>Nova Tarefa: </label>
      <input 
        type="text" 
        value={textoNovaTarefa} 
        onChange={salvarTexto}
        placeholder="Digite uma nova tarefa"
      />
      <Botao onClick={adicionarTarefa}>Adicionar</Botao>
      
     
      {listaTarefas.map((tarefa) => (
        <div key={tarefa.id}>
          <input 
            type="checkbox"
            checked={tarefa.feita}
            onChange={() => marcarFeita(tarefa.id)}
          />
          <span style={{ textDecoration: tarefa.feita ? 'line-through' : 'none' }}>
            {tarefa.texto}
          </span>
          <Botao onClick={() => removerTarefa(tarefa.id)}>Remover</Botao>
        </div>
      ))}
      
      {listaTarefas.length === 0 && (
        <p>Nenhuma tarefa listada</p>
      )}
    </div>
  );
}