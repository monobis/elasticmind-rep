"use client";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap');

  .errorPage {
    min-height: 100vh;
    width: 100%;
    background-color: #0a0a0f;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    box-sizing: border-box;
    font-family: 'Inter', sans-serif;
    color: white;
    position: relative;
    overflow: hidden;
  }

  .bgOrb1 {
    position: absolute;
    top: -12rem;
    right: -8rem;
    width: 45rem;
    height: 45rem;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(109, 40, 217, 0.18) 0%, transparent 70%);
    pointer-events: none;
  }

  .bgOrb2 {
    position: absolute;
    bottom: -10rem;
    left: -6rem;
    width: 35rem;
    height: 35rem;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(251, 113, 133, 0.12) 0%, transparent 70%);
    pointer-events: none;
  }

  .bgGrid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 4rem 4rem;
    pointer-events: none;
  }

  .wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 1.5rem;
    position: relative;
    z-index: 1;
    max-width: 36rem;
    animation: fadeUp 0.6s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    text-transform: uppercase;
    color: #fb7185;
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.18em;
  }

  .eyebrowDot {
    width: 0.4rem;
    height: 0.4rem;
    border-radius: 50%;
    background-color: #fb7185;
    display: inline-block;
  }

  .errorCode {
    font-size: 7rem;
    font-weight: 800;
    line-height: 1;
    background: linear-gradient(135deg, #fb7185 0%, #a78bfa 60%, #7c3aed 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    letter-spacing: -0.04em;
  }

  .title {
    font-size: 1.6rem;
    font-weight: 700;
    color: #f3f4f6;
    line-height: 1.2;
    margin: 0;
  }

  .description {
    font-size: 0.9rem;
    color: rgba(243, 244, 246, 0.55);
    line-height: 1.7;
    font-weight: 300;
    margin: 0;
  }

  .divider {
    display: flex;
    align-items: center;
    gap: 1rem;
    width: 100%;
  }

  .dividerLine {
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.3), transparent);
  }

  .dividerDot {
    width: 0.3rem;
    height: 0.3rem;
    border-radius: 50%;
    background: rgba(167, 139, 250, 0.5);
  }

  .actions {
    display: flex;
    gap: 0.9rem;
    margin-top: 0.5rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .buttonPrimary {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: linear-gradient(90deg, #fb7185 0%, color-mix(in srgb, #fb7185 70%, #7c3aed) 100%);
    color: white;
    font-size: 0.82rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 0.8rem 2rem;
    border-radius: 10rem;
    border: none;
    cursor: pointer;
    transition: opacity 0.25s ease, transform 0.25s ease;
    font-family: 'Inter', sans-serif;
    box-shadow: 0 4px 20px rgba(251, 113, 133, 0.3);
  }

  .buttonPrimary:hover {
    opacity: 0.88;
    transform: translateY(-2px);
  }

  .buttonSecondary {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: transparent;
    color: rgba(243, 244, 246, 0.7);
    font-size: 0.82rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 0.8rem 2rem;
    border-radius: 10rem;
    border: 1px solid rgba(255, 255, 255, 0.2);
    cursor: pointer;
    transition: border-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
    font-family: 'Inter', sans-serif;
    text-decoration: none;
  }

  .buttonSecondary:hover {
    border-color: #fb7185;
    color: white;
    transform: translateY(-2px);
  }
`;

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0 }}>
        <style dangerouslySetInnerHTML={{ __html: styles }} />
        <div className="errorPage">
          <div className="bgOrb1" />
          <div className="bgOrb2" />
          <div className="bgGrid" />

          <div className="wrapper">
            <span className="eyebrow">
              <span className="eyebrowDot" />
              Erro inesperado
            </span>

            <div className="errorCode">500</div>

            <h2 className="title">Algo deu muito errado.</h2>

            <p className="description">
              Ocorreu um erro inesperado na aplicação. Nossa equipe já foi
              notificada. Você pode tentar novamente ou voltar à página inicial.
            </p>

            <div className="divider">
              <div className="dividerLine" />
              <div className="dividerDot" />
              <div className="dividerLine" />
            </div>

            <div className="actions">
              <button className="buttonPrimary" onClick={reset}>
                Tentar novamente
              </button>
              <a className="buttonSecondary" href="/">
                Página inicial
              </a>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
