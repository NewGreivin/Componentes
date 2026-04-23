import { useState } from 'react';
import NavBar from './Components/NavBar';
import Imagenes from './Components/Imagenes';
import Titulo from './Components/Titulo';
import Texto from './Components/Texto';
import { getTriviaQuestions, getTriviaCategories, getRandomTriviaQuestion } from './services/triviaService.js';
import { translateText, detectLanguage } from './services/translatorService.js';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [triviaQuestions, setTriviaQuestions] = useState([]);
  const [triviaCategories, setTriviaCategories] = useState([]);
  const [randomQuestion, setRandomQuestion] = useState(null);
  const [translatedText, setTranslatedText] = useState('');
  const [detectedLang, setDetectedLang] = useState('');
  const [error, setError] = useState('');
  const [apiStatus, setApiStatus] = useState({
    trivia: null,
    triviaRandom: null,
    categories: null,
    translator: null,
    detect: null,
  });

  const updateStatus = (key, status) => {
    setApiStatus(prev => ({
      ...prev,
      [key]: { status, timestamp: new Date().toLocaleTimeString() }
    }));
  };

  const handleGetTriviaQuestions = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getTriviaQuestions({ limit: 3 });
      setTriviaQuestions(data);
      updateStatus('trivia', 200);
    } catch (err) {
      setError(err.message);
      updateStatus('trivia', 'Error');
    } finally {
      setLoading(false);
    }
  };

  const handleGetCategories = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getTriviaCategories();
      setTriviaCategories(data);
      updateStatus('categories', 200);
    } catch (err) {
      setError(err.message);
      updateStatus('categories', 'Error');
    } finally {
      setLoading(false);
    }
  };

  const handleGetRandomQuestion = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getRandomTriviaQuestion();
      setRandomQuestion(data);
      updateStatus('triviaRandom', 200);
    } catch (err) {
      setError(err.message);
      updateStatus('triviaRandom', 'Error');
    } finally {
      setLoading(false);
    }
  };

  const handleTranslate = async () => {
    setLoading(true);
    setError('');
    try {
      const translation = await translateText('Hola, bienvenido a Kahoot', 'en');
      setTranslatedText(translation);
      updateStatus('translator', 200);
    } catch (err) {
      setError(err.message);
      updateStatus('translator', 'Error');
    } finally {
      setLoading(false);
    }
  };

  const handleDetectLanguage = async () => {
    setLoading(true);
    setError('');
    try {
      const lang = await detectLanguage('Bonjour le monde');
      setDetectedLang(lang);
      updateStatus('detect', 200);
    } catch (err) {
      setError(err.message);
      updateStatus('detect', 'Error');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      {/* NavBar con Logo, Título y enlaces */}
      <NavBar colorFondo="bg-primary" colorTema="dark">
        <NavBar.Brand href="#inicio">
          <div className="d-flex align-items-center gap-2">
            <Imagenes
              url="https://via.placeholder.com/40?text=K"
              alt="Kahoot Logo"
              clase="responsive"
              ancho={40}
              alto={40}
            />
            <Titulo
              tipografia="span"
              texto="Kahoot"
              alineado="left"
              color_text="white"
            />
          </div>
        </NavBar.Brand>

        <NavBar.Collapse>
          <NavBar.Nav>
            <NavBar.Item href="#inicio" active>
              <Texto texto="Inicio" color_text="white" alineado="left" />
            </NavBar.Item>
            <NavBar.Item href="#caracteristicas">
              <Texto texto="Características" color_text="white" alineado="left" />
            </NavBar.Item>
            <NavBar.Item href="#precios">
              <Texto texto="Precios" color_text="white" alineado="left" />
            </NavBar.Item>
            <NavBar.Item href="#contacto">
              <Texto texto="Contacto" color_text="white" alineado="left" />
            </NavBar.Item>
          </NavBar.Nav>

          <NavBar.Form>
            <input
              className="form-control"
              type="search"
              placeholder="Buscar..."
              aria-label="Buscar"
            />
            <button className="btn btn-outline-light" type="submit">
              Buscar
            </button>
          </NavBar.Form>
        </NavBar.Collapse>
      </NavBar>

      {/* Tarjeta Flotante de Status */}
      <div 
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          maxWidth: '350px',
          background: '#fff',
          border: '1px solid #ddd',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          padding: '16px'
        }}
      >
        <h6 style={{ marginBottom: '12px', fontWeight: 'bold' }}>📊 Status APIs</h6>
        <div style={{ fontSize: '13px', lineHeight: '1.8' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #f0f0f0' }}>
            <span>🎯 Trivia:</span>
            <span style={{ fontWeight: 'bold', color: apiStatus.trivia?.status === 200 ? '#28a745' : apiStatus.trivia ? '#dc3545' : '#999' }}>
              {apiStatus.trivia ? (apiStatus.trivia.status === 200 ? `✅ ${triviaQuestions.length} items` : '❌ Error') : '—'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #f0f0f0' }}>
            <span>🎲 Random:</span>
            <span style={{ fontWeight: 'bold', color: apiStatus.triviaRandom?.status === 200 ? '#28a745' : apiStatus.triviaRandom ? '#dc3545' : '#999' }}>
              {apiStatus.triviaRandom ? (apiStatus.triviaRandom.status === 200 ? (randomQuestion ? '✅ OK' : '❌ Sin dato') : '❌ Error') : '—'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #f0f0f0' }}>
            <span>📁 Categorías:</span>
            <span style={{ fontWeight: 'bold', color: apiStatus.categories?.status === 200 ? '#28a745' : apiStatus.categories ? '#dc3545' : '#999' }}>
              {apiStatus.categories ? (apiStatus.categories.status === 200 ? `✅ ${Object.keys(triviaCategories).length}` : '❌ Error') : '—'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #f0f0f0' }}>
            <span>🌐 Translate:</span>
            <span style={{ fontWeight: 'bold', color: apiStatus.translator?.status === 200 ? '#28a745' : apiStatus.translator ? '#dc3545' : '#999' }}>
              {apiStatus.translator ? (apiStatus.translator.status === 200 ? (translatedText ? '✅ OK' : '❌ Sin dato') : '❌ Error') : '—'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>🔤 Detect:</span>
            <span style={{ fontWeight: 'bold', color: apiStatus.detect?.status === 200 ? '#28a745' : apiStatus.detect ? '#dc3545' : '#999' }}>
              {apiStatus.detect ? (apiStatus.detect.status === 200 ? (detectedLang ? '✅ ' + detectedLang : '❌ Sin dato') : '❌ Error') : '—'}
            </span>
          </div>
        </div>
      </div>

      {/* Contenido principal - Prueba de APIs */}
      <div className="container mt-5">
        {/* Error Alert */}
        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            <strong>Error:</strong> {error}
            <button type="button" className="btn-close" onClick={() => setError('')}></button>
          </div>
        )}

        {/* Loading Indicator */}
        {loading && (
          <div className="alert alert-info">
            <Texto texto="Cargando..." color_text="info" />
          </div>
        )}

        {/* Sección Trivia API */}
        <section className="mb-5">
          <Titulo
            tipografia="h2"
            texto="🎯 Prueba Trivia API"
            alineado="left"
            color_text="dark"
          />
          
          <div className="row mt-4">
            <div className="col-md-6 mb-3">
              <button 
                className="btn btn-primary w-100 mb-2"
                onClick={handleGetTriviaQuestions}
                disabled={loading}
              >
                Obtener Preguntas
              </button>
              
              {triviaQuestions.length > 0 && (
                <div className="card">
                  <div className="card-body">
                    <Titulo tipografia="h5" texto="Preguntas Obtenidas" alineado="left" />
                    {triviaQuestions.map((q, idx) => (
                      <div key={idx} className="mb-3 p-2 border rounded">
                        <strong>P{idx + 1}:</strong> {q.question}
                        <div className="mt-2 small">
                          <span className="badge bg-info me-1">Dificultad: {q.difficulty}</span>
                          <span className="badge bg-success">Categoría: {q.category}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="col-md-6 mb-3">
              <button 
                className="btn btn-success w-100 mb-2"
                onClick={handleGetRandomQuestion}
                disabled={loading}
              >
                Pregunta Aleatoria
              </button>

              {randomQuestion && (
                <div className="card">
                  <div className="card-body">
                    <Titulo tipografia="h5" texto="Pregunta Aleatoria" alineado="left" />
                    <p><strong>{randomQuestion.question}</strong></p>
                    <div className="alert alert-light" role="alert">
                      <strong>Respuesta Correcta:</strong> {randomQuestion.correctAnswer}
                    </div>
                    <div>
                      <strong>Opciones:</strong>
                      <ul className="mt-2">
                        {randomQuestion.incorrectAnswers?.map((ans, idx) => (
                          <li key={idx}>{ans}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <button 
            className="btn btn-secondary w-100 mt-3"
            onClick={handleGetCategories}
            disabled={loading}
          >
            Obtener Categorías
          </button>

          {triviaCategories.length > 0 && (
            <div className="alert alert-info mt-3">
              <strong>Categorías disponibles:</strong>
              <div className="mt-2">
                {Object.entries(triviaCategories).map(([key, val]) => (
                  <span key={key} className="badge bg-primary me-1 mb-1">
                    {key}: {val}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Separador */}
        <hr className="my-5" />

        {/* Sección Translator API */}
        <section className="mb-5">
          <Titulo
            tipografia="h2"
            texto="🌐 Prueba Translator API"
            alineado="left"
            color_text="dark"
          />

          <div className="row mt-4">
            <div className="col-md-6 mb-3">
              <button 
                className="btn btn-warning w-100 mb-2"
                onClick={handleTranslate}
                disabled={loading}
              >
                Traducir Texto
              </button>

              {translatedText && (
                <div className="card">
                  <div className="card-body">
                    <Titulo tipografia="h5" texto="Texto Traducido" alineado="left" />
                    <div className="alert alert-light" role="alert">
                      <strong>Original (ES):</strong> Hola, bienvenido a Kahoot
                    </div>
                    <div className="alert alert-success" role="alert">
                      <strong>Traducido (EN):</strong> {translatedText}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="col-md-6 mb-3">
              <button 
                className="btn btn-info w-100 mb-2"
                onClick={handleDetectLanguage}
                disabled={loading}
              >
                Detectar Idioma
              </button>

              {detectedLang && (
                <div className="card">
                  <div className="card-body">
                    <Titulo tipografia="h5" texto="Idioma Detectado" alineado="left" />
                    <div className="alert alert-info" role="alert">
                      <strong>Texto:</strong> Bonjour le monde
                    </div>
                    <div className="alert alert-success" role="alert">
                      <strong>Idioma detectado:</strong> {detectedLang}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white mt-5 py-4">
        <div className="container text-center">
          <Texto
            texto="© 2026 Kahoot. Todos los derechos reservados."
            alineado="center"
            color_text="white"
          />
        </div>
      </footer>
    </div>
  );
}
