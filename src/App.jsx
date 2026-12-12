import Navbar from "./components/Navbar";
import Header from "./components/Header";
import List from "./components/List";
/*
Aggiorniamo il progetto React aggiungendo nuove features:
Un componente Navbar con due link (non è necessario abbiano un href definito) fissata top (usate il file index.css)
Un componente Header che contenga un tag header alto quanto tutta la pagina e che abbia un h1 posizionato al centro
Un componente List a cui passare un array di nomi come props e che mostri dei list items per ogni nome presente nell’array
*/ 


function App() {

  const names = ["Rossella", "Luca", "Giulia", "Francesca"];

  return (
    <>
      <Navbar />
      <Header />
      <List names={names} />
    </>
  );
}

export default App
