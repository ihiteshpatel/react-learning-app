import './App.css'
import Header from './components/Header';
import Home from './components/Home';
import Footer from './components/Footer';

function App() {

  return (
    <>
      <Header title="The Web Minds" />
      <main>
        <Home heading="Welcome to The Web Minds" description="Learn HTML, CSS, JavaScript, PHP and React." />
      </main>
      <Footer year="2026" website="The Web Minds" />
    </>
  )
}

export default App
