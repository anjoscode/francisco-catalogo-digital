// src/components/ProductAssistantModal.jsx
// Assistente Interativo "Consultoria de produtos" — FRANCISCO — Produtos & Bem-Estar
// Etapa 3 dinâmica por objetivo e filtro ESTRITO de gênero sem falsos positivos
import React, { useState, useEffect, useRef } from 'react';

import { StorefrontIcon } from './StorefrontIcon';
import useModalFocus from '../useModalFocus';
import { productMainPhoto } from '../config/productMedia';

const STEPS = [
  {
    id: 1,
    title: 'Objetivo',
    question: 'Qual é o seu foco principal hoje?',
    options: [
      {
        id: 'perfumaria',
        title: 'Perfumaria Fina',
        description: 'Perfumes e fragrâncias em diferentes tamanhos',
        icon: 'perfume',
        categoryMatch: ['perfumes-femininos', 'perfumes-masculinos', 'perfumes']
      },
      {
        id: 'massagem',
        title: 'Alívio Muscular & Massagem',
        description: 'Explore os produtos da categoria Massagem e Alívio',
        icon: 'wellness',
        categoryMatch: ['massagem-alivio', 'massagem', 'geoflex']
      },
      {
        id: 'saude',
        title: 'Energia, Saúde & Cafés',
        description: 'Explore os cafés Marita disponíveis no catálogo',
        icon: 'coffee',
        categoryMatch: ['saude-cafes', 'cafes', 'marita']
      },
      {
        id: 'cuidados',
        title: 'Cuidados Pessoais',
        description: 'Explore os produtos da categoria Cuidados Pessoais',
        icon: 'leaf'
      },
      {
        id: 'presente',
        title: 'Presente Especial',
        description: 'Itens refinados e sofisticados para surpreender alguém com carinho',
        icon: 'bag',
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
        description: 'Fragrâncias da coleção feminina',
        icon: 'user',
        gender: 'fem'
      },
      {
        id: 'masculino',
        title: 'Para Ele / Masculino',
        description: 'Fragrâncias da coleção masculina',
        icon: 'user',
        gender: 'masc'
      },
      {
        id: 'proprio',
        title: 'Para Mim / Uso Próprio',
        description: 'Cuidado pessoal, bem-estar diário e praticidade',
        icon: 'user',
        gender: 'all'
      }
    ]
  },
  {
    id: 3,
    title: 'Preferência & Estilo',
    question: 'Qual sensação mais combina com o que procura?'
    // Opções calculadas dinamicamente com base na Etapa 1
  }
];

// ── OPÇÕES DINÂMICAS DA ETAPA 3 CONFORME OBJETIVO DA ETAPA 1 ─────────────────
const DYNAMIC_STYLE_OPTIONS = {
  cuidados: [
    { id: 'facial', title: 'Limpeza facial', description: 'Sabonetes e produtos de limpeza facial', icon: 'leaf', keywords: ['facial', 'sabonete'] },
    { id: 'geral', title: 'Ver cuidados pessoais', description: 'Consulte os itens da categoria', icon: 'leaf', keywords: [] },
  ],
  // 1. Perfumaria: opções puramente olfativas
  perfumaria: [
    {
      id: 'marcante',
      title: 'Marcante & Sofisticado',
      description: 'Perfis intensos, amadeirados ou orientais',
      icon: 'perfume',
      keywords: ['marcante', 'sedutora', 'potente', 'especiarias', 'presença', 'clássicos', 'amadeirado', 'oriental']
    },
    {
      id: 'refrescante',
      title: 'Fresco, Leve & Diário',
      description: 'Sensação de vitalidade e frescor aromático/cítrico para o dia a dia e trabalho',
      icon: 'leaf',
      keywords: ['refrescante', 'revigorante', 'dia a dia', 'toque refrescante', 'leve', 'fresh', 'fresco', 'cítrico']
    },
    {
      id: 'adocicado',
      title: 'Adocicado & Envolvente',
      description: 'Acordes florais refinados, toques sedutores e baunilha delicada e envolvente',
      icon: 'perfume',
      keywords: ['adocicado', 'envolvente', 'floral', 'sedutora', 'delicada', 'baunilha', 'gourmand', 'suave']
    }
  ],

  // 2. Geoflex / Massagem / Bem-Estar: opções corporais/físicas
  massagem: [
    {
      id: 'alivio',
      title: 'Alívio Muscular & Pós-Treino',
      description: 'Produtos de massagem para conhecer e comparar',
      icon: 'wellness',
      keywords: ['alivia', 'tensões musculares', 'cansaço', 'massagem', 'geoflex', 'pós-treino', 'muscular']
    },
    {
      id: 'relaxamento',
      title: 'Relaxamento & Conforto Articular',
      description: 'Ação refrescante prolongada, sensação revigorante e relaxamento diário',
      icon: 'leaf',
      keywords: ['relaxamento', 'conforto', 'revigorante', 'refrescante', 'massagem', 'articular', 'alívio']
    }
  ],

  // 3. Cafés Marita / Saúde: benefícios funcionais
  saude: [
    {
      id: 'disposicao',
      title: 'Energia, Disposição & Foco',
      description: 'Conheça as opções de cafés do catálogo',
      icon: 'coffee',
      keywords: ['termogênico', 'antioxidante', 'disposição', 'energia', 'café verde', 'verde', '6.0', 'foco']
    },
    {
      id: 'detox',
      title: 'Cafés com ingredientes especiais',
      description: 'Explore as opções e confira os ingredientes no rótulo.',
      icon: 'coffee',
      keywords: ['moro', 'psyllium', 'saciedade', '3.0', 'apetite', 'detox', 'medidas', 'metabolismo', 'queima']
    }
  ],

  // 4. Presente Especial
  presente: [
    {
      id: 'marcante',
      title: 'Sofisticação Marcante (100ml)',
      description: 'Eau de Parfum exuberante em frasco grande de 100ml com presença marcante',
      icon: 'bag',
      keywords: ['100ml', 'eau de parfum', 'sofisticado', 'marcante', 'luxo', 'frasco grande']
    },
    {
      id: 'pocket',
      title: 'Praticidade Pocket (15ml)',
      description: 'Frasco de bolsa prático com alta concentração de essência para levar sempre',
      icon: 'user',
      keywords: ['15ml', 'pocket', 'prático', 'colônia', 'dia a dia', 'bolsa']
    },
    {
      id: 'cuidado',
      title: 'Kit Saúde & Cuidado Corporal',
      description: 'Presente funcional que alia bem-estar diário, alívio e vitalidade',
      icon: 'leaf',
      keywords: ['geoflex', 'marita', 'café', 'bem-estar', 'cuidado', 'saúde']
    }
  ]
};

// Funções utilitárias estritas para detecção e isolamento de gênero
function isProductFeminine(product) {
  if (!product) return false;
  const cat = (product.category_name || '').toLowerCase();
  if (cat.includes('feminin')) return true;
  if (cat.includes('masculin')) return false;
  if (product.category_id === 1) return true;

  const name = (product.name || '').toLowerCase();
  const desc = (product.description || '').toLowerCase();
  const full = `${name} ${desc}`;

  return (
    full.includes("521 sexy") ||
    full.includes("royale") ||
    full.includes("madeleine") ||
    full.includes("lady million") ||
    full.includes("amore") ||
    full.includes("sublime velvet") ||
    full.includes("feminina") ||
    full.includes("mulher")
  );
}

function isProductMasculine(product) {
  if (!product) return false;
  const cat = (product.category_name || '').toLowerCase();
  if (cat.includes('masculin')) return true;
  if (cat.includes('feminin')) return false;
  if (product.category_id === 2) return true;

  const name = (product.name || '').toLowerCase();
  const desc = (product.description || '').toLowerCase();
  const full = `${name} ${desc}`;

  return (
    full.includes("imortal") ||
    full.includes("zeus") ||
    full.includes("fortune") ||
    full.includes("phakar") ||
    full.includes("polo club") ||
    full.includes("vip men") ||
    full.includes("racing car") ||
    full.includes("club for men") ||
    full.includes("invictus") ||
    full.includes("sauvage") ||
    full.includes("champion") ||
    full.includes("masculina") ||
    full.includes("homem") ||
    full.includes("men's") ||
    full.includes("men ")
  );
}

function isPerfume(product) {
  if (!product) return false;
  if (product.category_id === 1 || product.category_id === 2) return true;
  const cat = (product.category_name || '').toLowerCase();
  return cat.includes('perfume') || (product.name || '').toLowerCase().includes('15ml') || (product.name || '').toLowerCase().includes('100ml');
}

function RecommendationPhoto({ src }) {
  const [failed, setFailed] = useState(null);
  return src && src !== failed ? (
    <img src={src} alt="" loading="lazy" onError={() => setFailed(src)} />
  ) : <small>Foto indisponível</small>;
}

function ProductAssistantModal({
  isOpen,
  onClose,
  products = [],
  onAddToCart,
  onSelectProductDetails,
  onExploreCatalog,
}) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState({
    focus: null,
    target: null,
    style: null
  });
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const windowRef = useRef(null);

  const modalFocus = useModalFocus(isOpen, onClose);
  const stepHeading = useRef(null);

  useEffect(() => {
    if (isOpen) { windowRef.current?.scrollTo(0, 0); if (currentStepIndex > 0) stepHeading.current?.focus({ preventScroll: true }); }
  }, [currentStepIndex, isOpen]);

  if (!isOpen) return null;

  const currentStep = STEPS[currentStepIndex];
  const isFinished = currentStepIndex >= STEPS.length;

  // Retorna as opções corretas para o passo ativo (dinâmicas para Etapa 3)
  const getActiveOptions = () => {
    if (currentStepIndex === 2) {
      const focusKey = answers.focus?.id || 'perfumaria';
      return DYNAMIC_STYLE_OPTIONS[focusKey] || DYNAMIC_STYLE_OPTIONS.perfumaria;
    }
    return currentStep?.options || [];
  };

  const handleSelectOption = (option) => {
    const nextAnswers = { ...answers };
    if (currentStepIndex === 0) nextAnswers.focus = option;
    if (currentStepIndex === 1) nextAnswers.target = option;
    if (currentStepIndex === 2) nextAnswers.style = option;

    setAnswers(nextAnswers);

    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      calculateStrictRecommendations(nextAnswers);
      setCurrentStepIndex(STEPS.length);
    }
  };

  /**
   * Cálculo com FILTRAGEM ESTRITA por gênero e omissão de incompatibilidades
   */
  const calculateStrictRecommendations = (selectedAnswers) => {
    if (!products || products.length === 0) {
      setRecommendedProducts([]);
      return;
    }

    const { focus, target, style } = selectedAnswers;
    const focusId = focus?.id;
    const targetGender = target?.gender; // 'fem', 'masc', 'all'
    const styleKeywords = style?.keywords || [];

    // PASSO 1: FILTRAGEM ESTRITA DE CANDIDATOS
    const strictlyEligibleProducts = products.filter((prod) => {
      if (Number(prod.is_active ?? 1) !== 1) return false;
      const isFem = isProductFeminine(prod);
      const isMasc = isProductMasculine(prod);
      const isPerf = isPerfume(prod);

      // Regra 1: Gênero Estrito
      if (targetGender === 'masc') {
        // Se usuário escolheu Masculino, PROÍBE terminantemente qualquer item feminino
        if (isFem) return false;
      } else if (targetGender === 'fem') {
        // Se usuário escolheu Feminino, PROÍBE terminantemente qualquer item masculino
        if (isMasc) return false;
      }

      // Regra 2: Foco / Categoria Estrita
      if (focusId === 'perfumaria') {
        // Omite categoricamente itens de massagem ou cafés se o objetivo for Perfumaria
        if (!isPerf) return false;

        // Se for perfumaria e escolheu masculino, DEVE ser perfume masculino
        if (targetGender === 'masc' && !isMasc) return false;
        // Se for perfumaria e escolheu feminino, DEVE ser perfume feminino
        if (targetGender === 'fem' && !isFem) return false;
      } else if (focusId === 'massagem') {
        // Omite perfumes e cafés se o foco for alívio muscular/massagem
        const full = `${prod.name} ${prod.description} ${prod.category_name}`.toLowerCase();
        if (!full.includes('geoflex') && !full.includes('massagem') && prod.category_id !== 4) {
          return false;
        }
      } else if (focusId === 'saude') {
        // Omite perfumes e massagem se o foco for cafés/saúde
        const full = `${prod.name} ${prod.description} ${prod.category_name}`.toLowerCase();
        if (!full.includes('marita') && !full.includes('café') && prod.category_id !== 5) {
          return false;
        }
      } else if (focusId === 'cuidados') {
        if (prod.category_name !== 'Cuidados Pessoais') return false;
      } else if (focusId === 'presente') {
        // Presente: respeita o gênero estrito selecionado
        if (targetGender === 'masc' && isFem) return false;
        if (targetGender === 'fem' && isMasc) return false;
      }

      return true;
    });

    const candidatePool = strictlyEligibleProducts;

    // PASSO 2: PONTUAÇÃO (SCORE) DENTRO DO POOL ESTRITAMENTE VÁLIDO
    const scoredList = candidatePool.map((prod) => {
      let score = 10; // Base score para todos os elegíveis estritos
      const fullText = [prod.name, prod.description, prod.category_name, prod.olfactory_family, prod.olfactory_character, prod.olfactory_description, ...(Array.isArray(prod.olfactory_notes) ? prod.olfactory_notes : [])].join(' ').toLowerCase();

      // Afinidade com o estilo escolhido dinamicamente
      styleKeywords.forEach((kw) => {
        if (fullText.includes(kw.toLowerCase())) {
          score += 5;
        }
      });

      // Bônus se o produto for destaque oficial
      if (Number(prod.is_featured) === 1) {
        score += 3;
      }

      // Bônus por correspondência direta de gênero
      if (targetGender === 'masc' && isProductMasculine(prod)) {
        score += 5;
      }
      if (targetGender === 'fem' && isProductFeminine(prod)) {
        score += 5;
      }

      return { product: prod, score };
    });

    // Ordena pelo maior score
    scoredList.sort((a, b) => b.score - a.score);

    const groups = new Map();
    for (const { product } of scoredList) {
      const name = product.name || '';
      const volume = /\(?\b(15|100)\s*ml\)?\s*$/i.exec(name);
      const baseName = volume ? name.slice(0, volume.index).trim() : name;
      const key = isPerfume(product) && volume ? String(product.category_id) + ':' + baseName.toLowerCase().normalize('NFC') : 'product:' + product.id;
      if (!groups.has(key)) groups.set(key, { key, name: baseName, variants: [] });
      groups.get(key).variants.push(product);
    }
    const finalRecommendations = [...groups.values()].slice(0, 3).map(group => ({
      ...group,
      variants: group.variants.sort((a,b) => (Number(/(15|100)\s*ml/i.exec(a.name)?.[1]) || 0) - (Number(/(15|100)\s*ml/i.exec(b.name)?.[1]) || 0))
    }));
    setRecommendedProducts(finalRecommendations);
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleExplore = () => {
    onClose();
    requestAnimationFrame(() => onExploreCatalog?.());
  };

  const handleRestart = () => {
    setAnswers({ focus: null, target: null, style: null });
    setCurrentStepIndex(0);
    setRecommendedProducts([]);
  };

  const formatPrice = (val) =>
    parseFloat(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const activeOptions = getActiveOptions();

  return (
    <div
      className="assistant-modal-backdrop"
      onClick={onClose}
      {...modalFocus}
      role="dialog"
      aria-modal="true"
      aria-label="Assistente Inteligente: Encontre o Produto Ideal"
    >
      <div className="assistant-modal-window" ref={windowRef} onClick={(e) => e.stopPropagation()}>
        
        {/* Cabeçalho do Assistente */}
        <header className="assistant-modal-header">
          <div className="assistant-header-titles">
            <span className="assistant-badge-pill">Consultoria de produtos</span>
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
                  <span className="step-circle">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="step-label">{s.title}</span>
                </div>
              ))}
            </div>
            <div
              className="assistant-progress-fill"
              style={{ transform: `scaleX(${(currentStepIndex + 1) / STEPS.length})` }}
            />
          </div>
        )}

        {/* Corpo do Passo Atual */}
        {!isFinished && currentStep && (
          <div className="assistant-step-content">
            <h3 className="assistant-question-text" ref={stepHeading} tabIndex={-1}>{currentStep.question}</h3>
            
            <div className="assistant-options-grid">
              {activeOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="assistant-option-card"
                  onClick={() => handleSelectOption(option)}
                >
                  <span className="option-icon" aria-hidden="true"><StorefrontIcon name={option.icon} /></span>
                  <div className="option-info">
                    <h4 className="option-title">{option.title}</h4>
                    <p className="option-desc">{option.description}</p>
                  </div>
                  <span className="option-arrow" aria-hidden="true">›</span>
                </button>
              ))}
            </div>

            {currentStepIndex > 0 && (
              <div className="assistant-step-footer">
                <button type="button" className="btn-assistant-prev" onClick={handlePrevStep}>
                  ← Voltar
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tela Final de Recomendações */}
        {isFinished && (
          <div className="assistant-results-content">
            <div className="results-intro-banner">
              <h3 ref={stepHeading} tabIndex={-1}>Sugestões do catálogo</h3>
              <p>
                Perfil selecionado: <strong>{answers.focus?.title}</strong> · Destinatário:{' '}
                <strong>{answers.target?.title}</strong> · Sensação: <strong>{answers.style?.title}</strong>.
              </p>
            </div>

            {recommendedProducts.length === 0 && <p role="status">Nenhum produto encontrado. Experimente outras opções.</p>}
            <div className="assistant-recommendations-list">
              {recommendedProducts.map(group => (
                <article key={group.key} className="assistant-result-group">
                  <header className="assistant-result-heading">
                    <span className="rec-card-category">{group.variants[0].category_name}</span>
                    <h4>{group.name}</h4>
                    {group.variants[0].olfactory_character && <p>{group.variants[0].olfactory_character}</p>}
                  </header>
                  <div className="assistant-variant-grid">
                    {group.variants.map(prod => (
                      <div key={prod.id} className="assistant-variant">
                        <div className="rec-card-img-box"><RecommendationPhoto src={productMainPhoto(prod)} /></div>
                        <div className="rec-card-details">
                          <h5>{/\b(15|100)\s*ml\b/i.exec(prod.name)?.[1] ? /\b(15|100)\s*ml\b/i.exec(prod.name)[1] + ' ml' : prod.name}</h5>
                          <span className="rec-card-price">{formatPrice(prod.price)}</span>
                        </div>
                        <div className="rec-card-actions">
                          <button type="button" className="btn-rec-add" onClick={() => onAddToCart(prod)} aria-label={'Adicionar '+prod.name+' ao pedido'}>Adicionar ao pedido</button>
                          {onSelectProductDetails && <button type="button" className="btn-rec-details" onClick={() => { onClose(); onSelectProductDetails(prod); }}>Ver detalhes</button>}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="assistant-results-actions">
              <button type="button" className="btn-assistant-restart" onClick={handleRestart}>
                Refazer consultoria
              </button>
              <button type="button" className="btn-assistant-finish" onClick={handleExplore}>
                Ver catálogo completo
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default ProductAssistantModal;
