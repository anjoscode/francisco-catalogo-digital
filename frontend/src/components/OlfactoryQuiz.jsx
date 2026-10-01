// src/components/OlfactoryQuiz.jsx
// Provador Virtual Olfativo — "✨ Descubra seu Perfume Ideal"
// Recomenda produtos com base ESTRITAMENTE nos dados reais do catálogo
import React, { useState, useEffect } from 'react';

const STEPS = [
  {
    id: 1,
    title: 'Ocasião',
    question: 'Para qual momento você procura uma fragrância?',
    options: [
      { id: 'dia-a-dia', label: 'Dia a dia', icon: '☀️', keywords: ['dia a dia', 'prática', 'refrescante', 'bolso'] },
      { id: 'trabalho', label: 'Trabalho & Reuniões', icon: '💼', keywords: ['trabalho', 'elegante', 'clássica', 'presença'] },
      { id: 'encontro', label: 'Encontro Especial', icon: '🍷', keywords: ['sedutora', 'marcante', 'especiais', 'luminosa'] },
      { id: 'noite', label: 'Noite & Festa', icon: '✨', keywords: ['noite', 'marcante', 'potente', 'especiarias'] },
      { id: 'presente', label: 'Presentear alguém', icon: '🎁', keywords: ['clássicos', 'mundial', 'refinada', 'sofisticação'] },
      { id: 'bem-estar', label: 'Bem-estar & Recuperação', icon: '🌿', keywords: ['refrescante', 'revigorante', 'cansaço', 'alivia', 'massagem'] },
    ]
  },
  {
    id: 2,
    title: 'Estilo Olfativo',
    question: 'Que tipo de fragrância combina mais com você?',
    options: [
      { id: 'floral', label: 'Floral & Luminoso', icon: '🌸', keywords: ['floral', 'luminoso', 'rosas', 'feminino'] },
      { id: 'amadeirado', label: 'Amadeirado & Nobre', icon: '🌲', keywords: ['amadeirado', 'madeira', 'clássica', 'especiarias'] },
      { id: 'fresco', label: 'Fresco & Refrescante', icon: '🍃', keywords: ['refrescante', 'toque refrescante', 'revigorante', 'ação refrescante'] },
      { id: 'marcante', label: 'Marcante & Sedutor', icon: '🔥', keywords: ['sedutora', 'marcante', 'potente', 'presença'] },
      { id: 'elegante', label: 'Elegante & Sofisticado', icon: '💎', keywords: ['elegante', 'sofisticação', 'refinada', 'determinação'] },
      { id: 'adocicado', label: 'Envolvente & Quente', icon: '🍯', keywords: ['sedutora', 'sexy', 'alta fixação'] },
    ]
  },
  {
    id: 3,
    title: 'Preferência',
    question: 'Qual perfil de produto você procura?',
    options: [
      { id: 'feminino', label: 'Feminino', icon: '👗', categoryMatch: 'feminino' },
      { id: 'masculino', label: 'Masculino', icon: '👔', categoryMatch: 'masculino' },
      { id: 'bem-estar-perfil', label: 'Bem-Estar & Cuidados', icon: '🌿', categoryMatch: 'bem-estar' },
      { id: 'sem-preferencia', label: 'Sem preferência / Aberto a sugestões', icon: '✨', categoryMatch: 'all' },
    ]
  }
];

function OlfactoryQuiz({
  isOpen,
  onClose,
  products,
  onAddToCart,
  onSelectProductDetails
}) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState({
    occasion: null,
    style: null,
    profile: null,
  });
  const [recommendations, setRecommendations] = useState([]);
  const [isExactMatch, setIsExactMatch] = useState(true);

  // Escuta tecla ESC para fechar
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentStep = STEPS[currentStepIndex];
  const isFinished = currentStepIndex >= STEPS.length;

  const handleSelectOption = (option) => {
    const newAnswers = { ...answers };
    if (currentStepIndex === 0) newAnswers.occasion = option;
    if (currentStepIndex === 1) newAnswers.style = option;
    if (currentStepIndex === 2) newAnswers.profile = option;

    setAnswers(newAnswers);

    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      calculateRecommendation(newAnswers);
      setCurrentStepIndex(STEPS.length);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setAnswers({ occasion: null, style: null, profile: null });
    setCurrentStepIndex(0);
    setRecommendations([]);
  };

  // Algoritmo de recomendação baseado estritamente nos dados cadastrados
  const calculateRecommendation = (finalAnswers) => {
    if (!products || products.length === 0) return;

    const scoredProducts = products.map((prod) => {
      let score = 0;
      const textToSearch = `${prod.name || ''} ${prod.description || ''} ${prod.category_name || ''}`.toLowerCase();

      // 1. Compatibilidade de perfil/gênero
      if (finalAnswers.profile) {
        const catMatch = finalAnswers.profile.categoryMatch;
        if (catMatch === 'feminino') {
          if (textToSearch.includes('feminin')) score += 40;
        } else if (catMatch === 'masculino') {
          if (textToSearch.includes('masculin') || textToSearch.includes("men's")) score += 40;
        } else if (catMatch === 'bem-estar') {
          if (textToSearch.includes('bem-estar') || textToSearch.includes('aromaterapia') || textToSearch.includes('massag')) score += 50;
        } else {
          score += 10; // Sem preferência
        }
      }

      // 2. Compatibilidade com a ocasião
      if (finalAnswers.occasion && finalAnswers.occasion.keywords) {
        finalAnswers.occasion.keywords.forEach((kw) => {
          if (textToSearch.includes(kw.toLowerCase())) {
            score += 25;
          }
        });
      }

      // 3. Compatibilidade com o estilo olfativo
      if (finalAnswers.style && finalAnswers.style.keywords) {
        finalAnswers.style.keywords.forEach((kw) => {
          if (textToSearch.includes(kw.toLowerCase())) {
            score += 30;
          }
        });
      }

      // Se é produto em destaque, ganha um desempate positivo sutil
      if (prod.is_featured) score += 5;

      return { product: prod, score };
    });

    // Ordena do maior score para o menor
    scoredProducts.sort((a, b) => b.score - a.score);

    const bestScore = scoredProducts[0]?.score || 0;
    // Se o melhor score teve boa aderência
    if (bestScore >= 35) {
      setIsExactMatch(true);
      // Pega o primeiro e eventuais opções com score alto
      const topItems = scoredProducts.slice(0, 2).map((item) => item.product);
      setRecommendations(topItems);
    } else {
      // Opções próximas
      setIsExactMatch(false);
      setRecommendations(scoredProducts.slice(0, 3).map((item) => item.product));
    }
  };

  const formatPrice = (price) =>
    parseFloat(price).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

  return (
    <div className="quiz-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Provador Virtual Olfativo">
      <div className="quiz-modal" onClick={(e) => e.stopPropagation()}>
        
        {/* Header do Quiz */}
        <div className="quiz-header">
          <div className="quiz-header-branding">
            <span className="quiz-pill-badge">✨ Consultor Olfativo</span>
            <h2>Descubra seu Perfume Ideal</h2>
          </div>
          <button
            className="btn-quiz-close"
            onClick={onClose}
            aria-label="Fechar provador olfativo"
          >
            ✕
          </button>
        </div>

        {/* Barra de Progresso */}
        {!isFinished && (
          <div className="quiz-progress-bar-container" aria-label={`Passo ${currentStepIndex + 1} de ${STEPS.length}`}>
            <div
              className="quiz-progress-bar-fill"
              style={{ width: `${((currentStepIndex + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        )}

        {/* Corpo do Quiz */}
        <div className="quiz-body">
          {!isFinished ? (
            <div className="quiz-step-view">
              <div className="quiz-step-indicator">
                Etapa {currentStep.id} de {STEPS.length} · <span>{currentStep.title}</span>
              </div>
              <h3 className="quiz-step-question">{currentStep.question}</h3>

              <div className="quiz-options-grid">
                {currentStep.options.map((option) => (
                  <button
                    key={option.id}
                    className="quiz-option-card"
                    onClick={() => handleSelectOption(option)}
                  >
                    <span className="option-icon" aria-hidden="true">{option.icon}</span>
                    <span className="option-label">{option.label}</span>
                    <span className="option-arrow" aria-hidden="true">→</span>
                  </button>
                ))}
              </div>

              {currentStepIndex > 0 && (
                <div className="quiz-footer-nav">
                  <button className="btn-quiz-back" onClick={handlePrevStep}>
                    ← Voltar etapa anterior
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Tela de Resultado */
            <div className="quiz-results-view">
              <div className="quiz-results-intro">
                <span className="results-sparkle">✦</span>
                {isExactMatch ? (
                  <h3>Encontramos a fragrância ideal para você</h3>
                ) : (
                  <h3>Não encontramos uma combinação exata, mas selecionamos opções próximas:</h3>
                )}
                <p>
                  Com base na sua preferência para <strong>{answers.occasion?.label}</strong> e estilo{' '}
                  <strong>{answers.style?.label}</strong>:
                </p>
              </div>

              <div className="quiz-results-list">
                {recommendations.map((prod) => (
                  <div key={prod.id} className="quiz-result-card">
                    <div className="quiz-result-image-wrapper">
                      <img
                        src={prod.image_url || '/images/atlantica-1.jpg'}
                        alt={prod.name}
                        className="quiz-result-img"
                      />
                    </div>
                    <div className="quiz-result-info">
                      {prod.category_name && (
                        <span className="quiz-result-cat">{prod.category_name}</span>
                      )}
                      <h4 className="quiz-result-name">{prod.name}</h4>
                      {prod.description && (
                        <p className="quiz-result-desc">{prod.description}</p>
                      )}
                      <div className="quiz-result-price-row">
                        <span className="quiz-result-price">{formatPrice(prod.price)}</span>
                        <div className="quiz-result-actions">
                          <button
                            className="btn-quiz-details"
                            onClick={() => {
                              onSelectProductDetails(prod);
                              onClose();
                            }}
                          >
                            Ver Detalhes
                          </button>
                          <button
                            className="btn-quiz-add"
                            onClick={() => onAddToCart(prod)}
                          >
                            + Adicionar ao Pedido
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="quiz-results-footer">
                <button className="btn-quiz-restart" onClick={handleRestart}>
                  🔄 Refazer o Provador Olfativo
                </button>
                <button className="btn-quiz-finish" onClick={onClose}>
                  Ver Todos os Produtos
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default OlfactoryQuiz;
