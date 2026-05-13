import { Link, useNavigate } from "react-router-dom"
import "./Cadastro.css"

function Cadastro() {

  const navigate = useNavigate()

  function cadastrar(e) {
    e.preventDefault()
    navigate("/listagem")
  }

  return (
    <div className="container">

      <form className="card" onSubmit={cadastrar}>

        <div className="logo">
          <h2>STAND-UP</h2>
        </div>

        <h1>Criar conta</h1>

        <p className="subtitle">
          Cadastre-se para acessar os shows
        </p>

        <div className="divider" />

        <div className="input-group">

          <label>Nome completo</label>

          <input
            type="text"
            placeholder="Digite seu nome"
          />

        </div>

        <div className="input-group">

          <label>E-mail</label>

          <input
            type="email"
            placeholder="Digite seu email"
          />

        </div>

        <div className="input-group">

          <label>Senha</label>

          <input
            type="password"
            placeholder="********"
          />

        </div>

        <button type="submit">
          CADASTRAR
        </button>

        <div className="divider"></div>

        <p className="register">
          Já possui conta?
          <Link to="/"> Fazer login</Link>
        </p>

      </form>

    </div>
  )
}

export default Cadastro