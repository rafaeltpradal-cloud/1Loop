import Link from 'next/link';

export const metadata = { title: 'Em breve · 1Loop creators', robots: { index: false } };

export default function Pausado() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ maxWidth: 460, textAlign: 'center', display: 'grid', gap: 14 }}>
        <h1 style={{ margin: 0, fontSize: 30, letterSpacing: '-.02em' }}>Novas assinaturas pausadas</h1>
        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: '#555' }}>
          O 1Loop creators não está aceitando novas contas no momento. Quer ser avisado quando voltar? Escreva para{' '}
          <a href="mailto:rafaeltpradal@gmail.com">rafaeltpradal@gmail.com</a>.
        </p>
        <p style={{ margin: 0, fontSize: 14, color: '#777' }}>
          Já tem conta? <Link href="/entrar">Entrar</Link>
        </p>
      </div>
    </main>
  );
}
