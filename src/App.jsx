import { useState } from 'react';
import './App.css'
import Saudacao from './Componenetes/Saudacao';

// let nome = 'Anderson';
const logado = false;

function App() {
const [nome, setNome] = useState('Anderson');

  return (
    <>
      <h1>Meu App React</h1>
      <p className='paragrafo'>Utilizando o vite</p>

      <h3>Olá meu nome é {nome}</h3>

      <h2>Idade: {10 + 23}</h2>



      <Saudacao
        logado={logado}
      />

      {/* <button onClick={function () {
        console.log('Nome alterado');
        nome = 'Teste'
      }}>Alterar Nome</button> */}

      <button onClick={function () {
        console.log('Nome Alterado')
        setNome('Anderson Araujo')

      }}>Alterar nome com useState</button>

      <button onClick={()=> {
        setNome(nome !== 'Anderson'? 'Anderson' : 'Anderson Araujo');
      }}>Voltar nome original </button>
    </>
  )
}

export default App
