// src/components/AuthModal.jsx
// Modal de Autenticação Unificada: Login e Cadastro de Clientes
// Nenhuma credencial é exposta visualmente na interface
import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

function AuthModal({
  isOpen,
  onClose,
  onLoginSuccess,
  onShowToast
}) {
  const [mode, setMode] = useState('login'); // 'login' ou 'register'
  
  // Login fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Register fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Fecha com ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Limpa estados ao fechar ou trocar modo
  useEffect(() => {
    setErrorMsg('');
  }, [mode, isOpen]);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password: password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.erro || 'Falha ao autenticar. Verifique suas credenciais.');
      }

      // Salva dados no localStorage
      localStorage.setItem('francisco_auth_token', data.token);
      localStorage.setItem('francisco_auth_user', JSON.stringify(data.user));

      if (onShowToast) {
        onShowToast(`Bem-vindo(a), ${data.user.name}! Sessão iniciada.`, 'success');
      }

      onLoginSuccess(data.user, data.token);
      onClose();
    } catch (err) {
      setErrorMsg(err.message);
      if (onShowToast) {
        onShowToast(err.message, 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (registerPassword.length < 6) {
      setErrorMsg('A senha deve conter no mínimo 6 caracteres.');
      return;
    }

    if (registerPassword !== confirmPassword) {
      setErrorMsg('As senhas digitadas não coincidem.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password: registerPassword,
          phone: phone.trim(),
          address: address.trim()
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.erro || 'Erro ao realizar cadastro.');
      }

      localStorage.setItem('francisco_auth_token', data.token);
      localStorage.setItem('francisco_auth_user', JSON.stringify(data.user));

      if (onShowToast) {
        onShowToast(`Conta criada com sucesso! Seja bem-vindo(a), ${data.user.name}.`, 'success');
      }

      onLoginSuccess(data.user, data.token);
      onClose();
    } catch (err) {
      setErrorMsg(err.message);
      if (onShowToast) {
        onShowToast(err.message, 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="auth-modal-card" onClick={(e) => e.stopPropagation()}>
        
        {/* Topo do Modal */}
        <div className="auth-modal-header">
          <div className="auth-brand-badge">
            <span className="auth-logo-symbol">F</span>
            <span>FRANCISCO</span>
          </div>
          <button
            type="button"
            className="btn-auth-close"
            onClick={onClose}
            aria-label="Fechar janela"
          >
            ✕
          </button>
        </div>

        {/* Abas Alternadoras */}
        <div className="auth-tab-selector">
          <button
            type="button"
            className={`auth-tab-btn ${mode === 'login' ? 'active' : ''}`}
            onClick={() => setMode('login')}
          >
            Acessar Conta
          </button>
          <button
            type="button"
            className={`auth-tab-btn ${mode === 'register' ? 'active' : ''}`}
            onClick={() => setMode('register')}
          >
            Criar Cadastro de Cliente
          </button>
        </div>

        {/* Alerta de Erro Visual */}
        {errorMsg && (
          <div className="auth-error-banner" role="alert">
            <span className="error-icon">⚠️</span>
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Formulário de Login */}
        {mode === 'login' ? (
          <form className="auth-form-content" onSubmit={handleLoginSubmit}>
            <div className="auth-form-intro">
              <h3>Entrar no Sistema</h3>
              <p>Acesse para acompanhar seus pedidos ou gerenciar o catálogo com sua conta oficial.</p>
            </div>

            <div className="auth-input-group">
              <label htmlFor="login-email">E-mail Cadastrado</label>
              <input
                id="login-email"
                type="email"
                required
                placeholder="seu.email@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="login-password">Senha de Acesso</label>
              <input
                id="login-password"
                type="password"
                required
                placeholder="Sua senha secreta"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className="btn-auth-submit"
              disabled={loading}
            >
              {loading ? 'Validando credenciais...' : 'Entrar na Conta →'}
            </button>

            <div className="auth-footer-prompt">
              <span>Ainda não possui conta de cliente? </span>
              <button
                type="button"
                className="btn-inline-toggle"
                onClick={() => setMode('register')}
              >
                Cadastre-se gratuitamente
              </button>
            </div>
          </form>
        ) : (
          /* Formulário de Cadastro de Clientes */
          <form className="auth-form-content" onSubmit={handleRegisterSubmit}>
            <div className="auth-form-intro">
              <h3>Cadastro de Cliente</h3>
              <p>Cadastre seus dados para agilizar seus pedidos presenciais e receber novidades exclusivas.</p>
            </div>

            <div className="auth-input-group">
              <label htmlFor="reg-name">Nome Completo *</label>
              <input
                id="reg-name"
                type="text"
                required
                placeholder="Ex: Mariana Silva"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="reg-email">E-mail *</label>
              <input
                id="reg-email"
                type="email"
                required
                placeholder="mariana@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="auth-input-row">
              <div className="auth-input-group">
                <label htmlFor="reg-phone">WhatsApp / Telefone</label>
                <input
                  id="reg-phone"
                  type="tel"
                  placeholder="(11) 98888-7777"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="auth-input-group">
                <label htmlFor="reg-password">Senha (mín. 6 dígitos) *</label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  placeholder="Mínimo 6 caracteres"
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  autoComplete="new-password"
                />
              </div>
            </div>

            <div className="auth-input-group">
              <label htmlFor="reg-confirm">Confirmar Senha *</label>
              <input
                id="reg-confirm"
                type="password"
                required
                placeholder="Repita a senha digitada"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="reg-address">Endereço Padrão de Entrega (Opcional)</label>
              <input
                id="reg-address"
                type="text"
                placeholder="Rua, Número, Bairro e Ponto de Referência"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn-auth-submit"
              disabled={loading}
            >
              {loading ? 'Cadastrando...' : 'Finalizar Cadastro →'}
            </button>

            <div className="auth-footer-prompt">
              <span>Já possui uma conta? </span>
              <button
                type="button"
                className="btn-inline-toggle"
                onClick={() => setMode('login')}
              >
                Fazer login
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}

export default AuthModal;

