import React from 'react';

import WordForm from './components/WordForm/WordForm';
import CardsContainer from './components/CardsContainer/CardsContainer';

import './App.css';


function App() {
  const [words, setWords] = React.useState([
    {en:"translation", no:"oversettelse"},
    {en:"cheese", no:"ost"},
    {en:"animal", no:"dyr"},
    {en:"shotgun", no:"håndkanon"},
    {en:"tax", no:"skatt"},
    {en:"thanks", no:"takk"},
  ]);

  return (
    <div className="App">
      <header className="App-header">
        Dictionary App
      </header>
      <main>
        <WordForm />
        <CardsContainer words={words} />

      </main>
    </div>
  );
}

export default App;
