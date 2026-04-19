import './App.css'
import avs from './assets/avs_svg.png'

function App() {
  return (
 
    <div className="container">
      
      
      <div className="left">

      </div>
    
      
      <div className="right">
        <div className="logo"></div>
        <h1>MARKETING & PERFORMANCE</h1>

        <div className="form">
          <h2>Fazer login</h2>

          <label>Login</label>
          <input type="text" placeholder="Digite seu login..." />

          <label>Senha</label>
          <input type="text" placeholder="Digite sua senha..." />


          <button>ENTRAR</button>

          <a href="#">Esqueci meu login ou senha</a>
        </div>
      </div>

    </div>
    
  )
}

export default App

