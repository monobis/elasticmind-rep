"use client";

import { useEffect, useState } from "react";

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
    width: 100%;
    max-width: 38rem;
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

  .iconWrap {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 4rem;
    height: 4rem;
    border-radius: 50%;
    background: rgba(251, 113, 133, 0.08);
    border: 1px solid rgba(251, 113, 133, 0.2);
  }

  .iconGlow {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: rgba(251, 113, 133, 0.15);
    filter: blur(12px);
    transform: scale(1.5);
  }

  .iconWrap svg {
    position: relative;
    z-index: 1;
    color: #fb7185;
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
    max-width: 30rem;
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
  }

  .buttonSecondary:hover {
    border-color: #fb7185;
    color: white;
    transform: translateY(-2px);
  }

  .devDetails {
    width: 100%;
    text-align: left;
    border-radius: 0.9rem;
    border: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(255, 255, 255, 0.03);
    overflow: hidden;
  }

  .devSummary {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.85rem 1.1rem;
    font-size: 0.75rem;
    font-weight: 600;
    color: rgba(243, 244, 246, 0.5);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    background: transparent;
    border: none;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: color 0.2s ease, background 0.2s ease;
  }

  .devSummary:hover {
    color: rgba(243, 244, 246, 0.85);
    background: rgba(255, 255, 255, 0.04);
  }

  .devSummaryLeft {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .chevron {
    transition: transform 0.2s ease;
    flex-shrink: 0;
  }

  .chevronOpen {
    transform: rotate(180deg);
  }

  .devBody {
    padding: 0 1.1rem 1.1rem;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    display: flex;
    flex-direction: column;
    gap: 1rem;
    animation: fadeUp 0.2s ease both;
  }

  .devSection {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    padding-top: 0.5rem;
  }

  .devLabel {
    font-size: 0.6rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: rgba(167, 139, 250, 0.7);
  }

  .devPre {
    font-size: 0.72rem;
    color: rgba(243, 244, 246, 0.65);
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 0.5rem;
    padding: 0.75rem 1rem;
    overflow: auto;
    max-height: 10rem;
    white-space: pre-wrap;
    word-break: break-all;
    margin: 0;
    font-family: 'Menlo', 'Consolas', monospace;
  }
`;

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    console.error("App Error:", error);
  }, [error]);

  return (
    <>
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

          <div className="iconWrap">
            <div className="iconGlow" />
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>

          <h2 className="title">Algo deu errado.</h2>

          <p className="description">
            Ocorreu um erro inesperado na aplicação. Nossa equipe já foi
            notificada e está trabalhando para resolver o problema.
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
            <button
              className="buttonSecondary"
              onClick={() => (window.location.href = "/")}
            >
              Página inicial
            </button>
          </div>

          {process.env.NODE_ENV === "development" && (
            <div className="devDetails">
              <button className="devSummary" onClick={() => setOpen((v) => !v)}>
                <span className="devSummaryLeft">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="4 17 10 11 4 5" />
                    <line x1="12" y1="19" x2="20" y2="19" />
                  </svg>
                  Detalhes do erro
                </span>
                <svg
                  className={`chevron ${open ? "chevronOpen" : ""}`}
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {open && (
                <div className="devBody">
                  <div className="devSection">
                    <span className="devLabel">Mensagem</span>
                    <pre className="devPre">{error.message}</pre>
                  </div>

                  {error.stack && (
                    <div className="devSection">
                      <span className="devLabel">Stack trace</span>
                      <pre className="devPre">{error.stack}</pre>
                    </div>
                  )}

                  {error.digest && (
                    <div className="devSection">
                      <span className="devLabel">Digest</span>
                      <pre className="devPre">{error.digest}</pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
