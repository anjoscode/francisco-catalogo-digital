// src/components/CartModal.jsx
// Modal de Carrinho de Compras e Envio de Pedido Direto para o WhatsApp
import React, { useState } from 'react';

function CartModal({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart 
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);

  if (!isOpen) return null;

  const total = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.price) * item.quantity, 
    0
  );

  const formatPrice = (value) => {
    return parseFloat(value).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    if (!customerName.trim() || !customerPhone.trim()) {
      alert('Por favor, informe seu nome e telefone.');
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Envia requisição para a API Express
      const resposta = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          delivery_address: deliveryAddress,
          items: cartItems.map(item => ({
            product_id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
          }))
        })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Erro ao processar o pedido.');
      }

      // 2. Abre o WhatsApp com o texto pré-formatado
      if (dados.whatsapp_url) {
        window.open(dados.whatsapp_url, '_blank');
      }

      setOrderSuccess(dados.order_id);
      onClearCart();
    } catch (err) {
      console.error(err);
      alert(err.message || 'Erro de conexão com a API.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🛒 Seu Carrinho de Compras</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        {orderSuccess ? (
          <div className="order-success-view">
            <span className="success-icon">🎉</span>
            <h3>Pedido #{orderSuccess} Gerado!</h3>
            <p>Seu pedido foi registrado no sistema e a mensagem para o WhatsApp foi aberta.</p>
            <p>Caso a conversa não tenha aberto automaticamente, continue pelo atendimento.</p>
            <button 
              className="btn-primary" 
              onClick={() => {
                setOrderSuccess(null);
                onClose();
              }}
            >
              Voltar ao Catálogo
            </button>
          </div>
        ) : (
          <div className="modal-body">
            {cartItems.length === 0 ? (
              <div className="empty-cart">
                <p>Seu carrinho está vazio no momento.</p>
                <span>Escolha suas fragrâncias favoritas para continuar!</span>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image_url} alt={item.name} className="cart-item-img" />
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <span className="cart-item-price">{formatPrice(item.price)} cada</span>
                      </div>
                      <div className="cart-quantity-controls">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>
                          +
                        </button>
                      </div>
                      <span className="cart-item-subtotal">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      <button 
                        className="btn-remove" 
                        onClick={() => onRemoveItem(item.id)}
                        title="Remover produto"
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-total-section">
                  <span>Total do Pedido:</span>
                  <span className="total-value">{formatPrice(total)}</span>
                </div>

                <form className="checkout-form" onSubmit={handleCheckout}>
                  <h3>Dados para Entrega</h3>
                  <div className="form-group">
                    <label>Seu Nome *</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Ex: Maria dos Santos"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Seu WhatsApp (com DDD) *</label>
                    <input 
                      type="tel" 
                      required 
                      placeholder="Ex: 11988887777"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Endereço de Entrega</label>
                    <input 
                      type="text" 
                      placeholder="Ex: Rua, Número, Bairro ou A Combinar"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="btn-checkout-whatsapp"
                    disabled={isSubmitting}
                  >
                    {isSubmitting 
                      ? 'Processando...' 
                      : 'Enviar Pedido para o WhatsApp 📲'}
                  </button>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CartModal;

