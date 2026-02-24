import "./App.css";
import Header from "./components/Header";

function App() {
	return (
		<div className="app">
			<Header
				logoText="Sabor Atividade"
				navItems={["Início", "Produtos", "Equipe", "Contato"]}
				ctaLabel="Começar agora"
			/>
			<main className="app__content">
				<h1>É SaOOObor</h1>
				<p>
					Saboooor energético.
				</p>
			</main>
		</div>
	);
}

export default App;
