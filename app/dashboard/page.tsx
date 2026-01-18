export default function Dashboard() {
    return (
        <main style={{ padding: 40 }}>
            <h1>Dashboard</h1>

            <p>Plano atual: Free</p>

            <ul>
                <li>Chat IA</li>
                <li>Auxilio em codigo</li>
                <li>Atualizacoes de estrutura</li>
            </ul>

            <a href="/pricing">Fazer upgrade</a>
        </main>
    );
}
