import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import Contato from './pages/Contato/Contato'
import Home from './pages/Home/Home'
import Sobre from './pages/Sobre/Sobre'
import Servicos_Produtos from './pages/Servicos_Produtos/Servicos_Produtos'
import Footer from './assets/components/Footer/footer'

function App () {
  return(
    <div className='app-shell'>
      <header className='topbar'>
        <h1>MAVI`S BEAUTY💋</h1>
        <nav className='menu'>
          <Link to="/">Home</Link>
          <Link to="/servicos_produtos">Serviços</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/contato">Contato</Link>
        </nav>
      </header>

      <main className='content'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/servicos_produtos' element={<Servicos_Produtos />} />
          <Route path='/sobre' element={<Sobre />} />
          <Route path='/contato' element={<Contato />} />
        </Routes>
      </main>
      <Footer />
  

    </div>
  )
}

export default App
