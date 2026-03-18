import { useState } from "react";

import "./App.css";
import {
  POST_URL,
  getPostWithAxios,
  getPostWithFetch,
  type HttpResult,
} from "./clients/httpClients";
import type { Post } from "./types";

type ClientState<T> = {
  result: HttpResult<T> | null;
  durationMs: number | null;
  error: string | null;
  loading: boolean;
};

const initialState: ClientState<Post> = {
  result: null,
  durationMs: null,
  error: null,
  loading: false,
};

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }
  return "Erro inesperado";
}

function App() {
  const [fetchState, setFetchState] = useState<ClientState<Post>>(initialState);
  const [axiosState, setAxiosState] = useState<ClientState<Post>>(initialState);

  const runFetch = async () => {
    setFetchState({ ...initialState, loading: true });
    const start = performance.now();

    try {
      const result = await getPostWithFetch();
      const end = performance.now();

      setFetchState({
        result,
        durationMs: end - start,
        error: null,
        loading: false,
      });
    } catch (error) {
      setFetchState({
        ...initialState,
        error: getErrorMessage(error),
      });
    }
  };

  const runAxios = async () => {
    setAxiosState({ ...initialState, loading: true });
    const start = performance.now();

    try {
      const result = await getPostWithAxios();
      const end = performance.now();

      setAxiosState({
        result,
        durationMs: end - start,
        error: null,
        loading: false,
      });
    } catch (error) {
      setAxiosState({
        ...initialState,
        error: getErrorMessage(error),
      });
    }
  };

  const fetchHeaderCount = fetchState.result
    ? Object.keys(fetchState.result.headers).length
    : 0;
  const axiosHeaderCount = axiosState.result
    ? Object.keys(axiosState.result.headers).length
    : 0;

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">POC comparativa</p>
          <h1>Axios vs Fetch</h1>
          <p className="subtitle">
            Dois clientes HTTP chamando o mesmo endpoint para comparar tempos e
            respostas.
          </p>
        </div>
        <div className="endpoint">
          <span>Endpoint</span>
          <code>{POST_URL}</code>
        </div>
      </header>

      <section className="clients">
        <article className="card">
          <header className="card-header">
            <h2>Fetch API</h2>
            <p>Cliente nativo do navegador.</p>
          </header>

          <div className="card-actions">
            <button
              type="button"
              onClick={runFetch}
              disabled={fetchState.loading}
            >
              {fetchState.loading ? "Carregando..." : "Executar"}
            </button>
          </div>

          <div className="card-metrics">
            <div>
              <span>Status</span>
              <strong>
                {fetchState.result ? fetchState.result.status : "--"}
              </strong>
            </div>
            <div>
              <span>Tempo</span>
              <strong>
                {fetchState.durationMs
                  ? `${fetchState.durationMs.toFixed(1)} ms`
                  : "--"}
              </strong>
            </div>
            <div>
              <span>Headers</span>
              <strong>{fetchState.result ? fetchHeaderCount : "--"}</strong>
            </div>
          </div>

          {fetchState.error ? (
            <p className="card-error">{fetchState.error}</p>
          ) : null}

          <div className="card-response">
            <span>Resposta</span>
            <pre>
              {fetchState.result
                ? JSON.stringify(fetchState.result.data, null, 2)
                : "Clique em executar para buscar os dados."}
            </pre>
          </div>
        </article>

        <article className="card">
          <header className="card-header">
            <h2>Axios</h2>
            <p>Biblioteca com recursos extras.</p>
          </header>

          <div className="card-actions">
            <button
              type="button"
              onClick={runAxios}
              disabled={axiosState.loading}
            >
              {axiosState.loading ? "Carregando..." : "Executar"}
            </button>
          </div>

          <div className="card-metrics">
            <div>
              <span>Status</span>
              <strong>
                {axiosState.result ? axiosState.result.status : "--"}
              </strong>
            </div>
            <div>
              <span>Tempo</span>
              <strong>
                {axiosState.durationMs
                  ? `${axiosState.durationMs.toFixed(1)} ms`
                  : "--"}
              </strong>
            </div>
            <div>
              <span>Headers</span>
              <strong>{axiosState.result ? axiosHeaderCount : "--"}</strong>
            </div>
          </div>

          {axiosState.error ? (
            <p className="card-error">{axiosState.error}</p>
          ) : null}

          <div className="card-response">
            <span>Resposta</span>
            <pre>
              {axiosState.result
                ? JSON.stringify(axiosState.result.data, null, 2)
                : "Clique em executar para buscar os dados."}
            </pre>
          </div>
        </article>
      </section>
    </div>
  );
}

export default App;
