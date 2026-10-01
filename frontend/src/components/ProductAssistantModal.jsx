// src/components/ProductAssistantModal.jsx
// Assistente Interativo "✨ Encontre o Produto Ideal" — FRANCISCO — Produtos & Bem-Estar
// Filtra produtos reais do catálogo MySQL/API sem criar dados falsos
import React, { useState, useEffect } from 'react';

const STEPS = [
  {
    id: 1,
    title: 'Objetivo',
    question: 'Qual é o seu foco principal hoje?',
    options: [
      {
        id: 'perfumaria',
        title: 'Perfumaria Fina',
        description: 'Fragrâncias marcantes, frascos pocket 15ml e alta fixação',
        icon: '🌸',
        categoryMatch: ['perfumes-femininos', 'perfumes-masculinos', 'perfumes']
      },
      {
        id: 'massagem',
        title: 'Alívio Muscular & Massagem',
        description: 'Geoflex para dores, cansaço físico e recuperação pós-treino',
        icon: '💪',
        categoryMatch: ['aromaterapia-bem-estar', 'massagem', 'geoflex']
      },
      {
        id: 'saude',
        title: 'Energia, Saúde & Cafés',
        description: 'Cafés funcionais Marita, ação termogênica e bem-estar',
        icon: '☕',
        categoryMatch: ['saude-cafes', 'cafes', 'marita', 'aromaterapia-bem-estar']
      },
      {
        id: 'presente',
        title: 'Presente Especial',
        description: 'Itens refinados e sofisticados para surpreender alguém',
        icon: '🎁',
        categoryMatch: ['all']
      }
    ]
  },
  {
    id: 2,
    title: 'Destinatário',
    question: 'Para quem é esta escolha?',
    options: [
      {
        id: 'feminino',
        title: 'Para Ela / Feminino',
        description: 'Notas florais, envolventes ou delicadas',
        icon: '👗',
        gender: 'fem'
      },
      {
        id: 'masculino',
        title: 'Para Ele / Masculino',
        description: 'Notas amadeiradas, aromáticas ou vigorosas',
        icon: '👔',
        gender: 'masc'
      },
      {
        id: 'proprio',
        title: 'Para Mim / Uso Próprio',
        description: 'Cuidado pessoal, bem-estar diário e praticidade',
        icon: '✨',
        gender: 'all'
      }
    ]
  },
  {
    id: 3,
    title: 'Preferência & Estilo',
    question: 'Qual sensação mais combina com o que procura?',
    options: [
      {
        id: 'marcante',
        title: 'Marcante & Sofisticado',
        description: 'Presença notável e alta fixação para momentos marcantes',
        icon: '🔥',
        keywords: ['marcante', 'sedutora', 'potente', 'especiarias', 'presença', 'clássicos']
      },
      {
        id: 'refrescante',
        title: 'Fresco, Leve & Diário',
        description: 'Sensação de banho tomado, frescor e vitalidade',
        icon: '🍃',
        keywords: ['refrescante', 'revigorante', 'dia a dia', 'toque refrescante', 'leve']
      },
      {
        id: 'alivio',
        title: 'Alívio Muscular & Recuperação',
        description: 'Ação pós-treino, alívio de dores e relaxamento corporal',
        icon: '💪',
        keywords: ['alivia', 'tensões musculares', 'cansaço', 'massagem', 'geoflex']
      },
      {
        id: 'disposicao',
        title: 'Energia & Disposição',
        description: 'Foco, aceleração do metabolismo e bem-estar ativo',
        icon: '⚡',
        keywords: ['termogênico', 'antioxidante', 'disposição', 'energia', 'café', 'marita']
      }
    ]
  }
];

function ProductAssistantModal({
  isOpen,
  onClose,
  products = [],
  onAddToCart,
  onSelectProductDetails
}) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState({
    focus: null,
    target: null,
    style: null
  });
  const [recommendedProducts, setRecommendedProducts] = useState([]);

  // Fecha com ESC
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
    const nextAnswers = { ...answers };
    if (currentStepIndex === 0) nextAnswers.focus = option;
    if (currentStepIndex === 1) nextAnswers.target = option;
    if (currentStepIndex === 2) nextAnswers.style = option;

    setAnswers(nextAnswers);

    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      calculateRecommendations(nextAnswers);
      setCurrentStepIndex(STEPS.length);
    }
  };

  const calculateRecommendations = (selectedAnswers) => {
    if (!products || products.length === 0) {
      setRecommendedProducts([]);
      return;
    }

    const { focus, target, style } = selectedAnswers;
    const focusId = focus?.id;
    const targetGender = target?.gender;
    const styleKeywords = style?.keywords || [];

    // Score inteligente baseado nos dados reais do produto
    const scoredList = products.map((prod) => {
      let score = 0;
      const catName = (prod.category_name || '').toLowerCase();
      const pName = (prod.name || '').toLowerCase();
      const pDesc = (prod.description || '').toLowerCase();
      const fullText = `${pName} ${pDesc} ${catName}`;

      // 1. Filtro de Foco
      if (focusId === 'perfumaria') {
        if (catName.includes('perfume') || fullText.includes('colônia') || fullText.includes('deo')) {
          score += 5;
        } else {
          score -= 5;
        }
      } else if (focusId === 'massagem') {
        if (fullText.includes('geoflex') || fullText.includes('massagem') || fullText.includes('muscular') || catName.includes('bem-estar')) {
          score += 10;
        } else {
          score -= 10;
        }
      } else if (focusId === 'saude') {
        if (fullText.includes('marita') || fullText.includes('café') || fullText.includes('termogênico') || fullText.includes('saúde')) {
          score += 10;
        } else if (catName.includes('bem-estar') || fullText.includes('geoflex')) {
          score += 3;
        } else {
          score -= 5;
        }
      } else if (focusId === 'presente') {
        if (prod.is_featured) score += 3;
        score += 2;
      }

      // 2. Filtro de Gênero / Destinatário
      if (targetGender === 'fem') {
        if (catName.includes('feminino') || fullText.includes('feminina') || fullText.includes('mulher')) {
          score += 5;
        } else if (catName.includes('masculino')) {
          score -= 8;
        }
      } else if (targetGender === 'masc') {
        if (catName.includes('masculino') || fullText.includes('homem') || fullText.includes('men')) {
          score += 5;
        } else if (catName.includes('feminino')) {
          score -= 8;
        }
      }

      // 3. Filtro de Estilo
      styleKeywords.forEach((kw) => {
        if (fullText.includes(kw)) {
          score += 3;
        }
      });

      if (prod.is_featured) {
        score += 1;
      }

      return { product: prod, score };
    });

    // Ordena pelo maior score e pega os melhores resultados
    scoredList.sort((a, b) => b.score - a.score);
    const validMatches = scoredList.filter((item) => item.score > 0).map((item) => item.product);

    if (validMatches.length > 0) {
      setRecommendedProducts(validMatches.slice(0, 3));
    } else {
      // Fallback gracioso com produtos em destaque do banco
      setRecommendedProducts(products.slice(0, 2));
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setAnswers({ focus: null, target: null, style: null });
    setCurrentStepIndex(0);
    setRecommendedProducts([]);
  };

  const formatPrice = (val) =>
    parseFloat(val).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <div
      className="assistant-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Assistente Inteligente: Encontre o Produto Ideal"
    >
      <div className="assistant-modal-window" onClick={(e) => e.stopPropagation()}>
        
        {/* Cabeçalho do Assistente */}
        <header className="assistant-modal-header">
          <div className="assistant-header-titles">
            <span className="assistant-badge-pill">✨ Assistente Inteligente</span>
            <h2>Encontre o Produto Ideal</h2>
          </div>
          <button
            type="button"
            className="btn-assistant-close"
            onClick={onClose}
            aria-label="Fechar assistente"
          >
            ✕
          </button>
        </header>

        {/* Barra de Progresso em 3 Passos */}
        {!isFinished && (
          <div className="assistant-progress-bar-wrapper">
            <div className="assistant-steps-indicators">
              {STEPS.map((s, idx) => (
                <div
                  key={s.id}
                  className={`step-indicator-item ${
                    idx === currentStepIndex
                      ? 'current'
                      : idx < currentStepIndex
                      ? 'completed'
                      : 'upcoming'
                  }`}
                >
                  <span className="step-circle">{idx < currentStepIndex ? '✓' : idx + 1}</span>
                  <span className="step-label">{s.title}</span>
                </div>
              ))}
            </div>
            <div
              className="assistant-progress-fill"
              style={{ width: `${((currentStepIndex + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        )}

        {/* Corpo do Passo Atual */}
        {!isFinished && currentStep && (
          <div className="assistant-step-content">
            <h3 className="assistant-question-text">{currentStep.question}</h3>
            
            <div className="assistant-options-grid">
              {currentStep.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="assistant-option-card"
                  onClick={() => handleSelectOption(option)}
                >
                  <span className="option-icon" aria-hidden="true">{option.icon}</span>
                  <div className="option-info">
                    <h4 className="option-title">{option.title}</h4>
                    <p className="option-desc">{option.description}</p>
                  </div>
                  <span className="option-arrow">→</span>
                </button>
              ))}
            </div>

            {currentStepIndex > 0 && (
              <div className="assistant-step-footer">
                <button type="button" className="btn-assistant-prev" onClick={handlePrevStep}>
                  ← Voltar etapa
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tela Final de Recomendações */}
        {isFinished && (
          <div className="assistant-results-content">
            <div className="results-intro-banner">
              <span className="results-celebrate-icon">🌟</span>
              <h3>Seleção Recomendada para Você</h3>
              <p>
                Com base no seu perfil (
                <strong>{answers.focus?.title}</strong> · <strong>{answers.target?.title}</strong>
                ), separamos os melhores produtos originais disponíveis no catálogo:
              </p>
            </div>

            <div className="assistant-recommendations-list">
              {recommendedProducts.map((prod) => (
                <div key={prod.id} className="assistant-rec-card">
                  <div className="rec-card-img-box">
                    <img
                      src={prod.image_url || '/images/atlantica-1.jpg'}
                      alt={prod.name}
                      onError={(e) => {
                        e.target.src = '/images/atlantica-1.jpg';
                      }}
                    />
                  </div>
                  <div className="rec-card-details">
                    <span className="rec-card-category">{prod.category_name}</span>
                    <h4 className="rec-card-title">{prod.name}</h4>
                    <p className="rec-card-desc">
                      {prod.description
                        ? prod.description.length > 85
                          ? `${prod.description.slice(0, 85)}...`
                          : prod.description
                        : 'Produto original Atlântica Natural.'}
                    </p>
                    <span className="rec-card-price">{formatPrice(prod.price)}</span>
                  </div>
                  <div className="rec-card-actions">
                    <button
                      type="button"
                      className="btn-rec-add"
                      onClick={() => onAddToCart(prod)}
                      title="Adicionar ao Meu Pedido"
                    >
                      + Adicionar ao Pedido
                    </button>
                    {onSelectProductDetails && (
                      <button
                        type="button"
                        className="btn-rec-details"
                        onClick={() => {
                          onClose();
                          onSelectProductDetails(prod);
                        }}
                      >
                        Ver Detalhes
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="assistant-results-actions">
              <button type="button" className="btn-assistant-restart" onClick={handleRestart}>
                🔄 Refazer Escolha
              </button>
              <button type="button" className="btn-assistant-finish" onClick={onClose}>
                Ver Catálogo Completo
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default ProductAssistantModal;

