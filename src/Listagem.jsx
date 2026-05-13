import { useState } from "react"
import "./Listagem.css"

function Listagem() {

  const [shows, setShows] = useState([
    {
      titulo: "A Ignorância é uma Dádiva",
      cidade: "São Paulo",
      ano: 2025
    },
    {
      titulo: "Zona de Conforto",
      cidade: "Campinas",
      ano: 2024
    },
    {
      titulo: "Alguém me Explica o Mundo",
      cidade: "Rio de Janeiro",
      ano: 2023
    }
  ])

  const [titulo, setTitulo] = useState("")
  const [cidade, setCidade] = useState("")
  const [ano, setAno] = useState("")

  const [editando, setEditando] = useState(null)

  function adicionarShow(e) {
    e.preventDefault()

    if (!titulo || !cidade || !ano) {
      alert("Preencha todos os campos")
      return
    }

    if (editando !== null) {

      const listaAtualizada = shows.map((show, index) => {

        if (index === editando) {
          return { titulo, cidade, ano }
        }

        return show
      })

      setShows(listaAtualizada)
      setEditando(null)

    } else {

      const novoShow = {
        titulo,
        cidade,
        ano
      }

      setShows([...shows, novoShow])
    }

    setTitulo("")
    setCidade("")
    setAno("")
  }

  function excluirShow(index) {

    const novaLista = shows.filter((_, i) => i !== index)
    setShows(novaLista)
  }

  function editarShow(index) {

    setTitulo(shows[index].titulo)
    setCidade(shows[index].cidade)
    setAno(shows[index].ano)

    setEditando(index)
  }

  return (
    <div className="container">

      <div className="tabela">

        <div className="tabela-header">

          <div className="tabela-header-icon">
            🎤
          </div>

          <div>
            <h1>Shows Renato Albani</h1>

            <p>
              {shows.length} {shows.length === 1
                ? "show cadastrado"
                : "shows cadastrados"}
            </p>
          </div>

        </div>

        <form
          className="formulario"
          onSubmit={adicionarShow}
        >

          <input
            type="text"
            placeholder="Nome do show"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />

          <input
            type="text"
            placeholder="Cidade"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
          />

          <input
            type="number"
            placeholder="Ano"
            value={ano}
            onChange={(e) => setAno(e.target.value)}
          />

          <button type="submit">
            {editando !== null
              ? "✓ Salvar"
              : "+ Adicionar"}
          </button>

        </form>

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <td>Show</td>
                <td>Cidade</td>
                <td>Ano</td>
                <td>Editar</td>
                <td>Excluir</td>
              </tr>

            </thead>

            <tbody>

              {shows.length === 0 && (

                <tr>

                  <td colSpan={5}>

                    <div className="empty-state">
                      <span>🎭</span>

                      <p>
                        Nenhum show cadastrado ainda.
                      </p>
                    </div>

                  </td>

                </tr>
              )}

              {shows.map((show, index) => (

                <tr key={index}>

                  <td>{show.titulo}</td>

                  <td>{show.cidade}</td>

                  <td>
                    <span className="badge-ano">
                      {show.ano}
                    </span>
                  </td>

                  <td>

                    <button
                      className="editar"
                      onClick={() => editarShow(index)}
                    >
                      📝
                    </button>

                  </td>

                  <td>

                    <button
                      className="excluir"
                      onClick={() => excluirShow(index)}
                    >
                      🗑️
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  )
}

export default Listagem