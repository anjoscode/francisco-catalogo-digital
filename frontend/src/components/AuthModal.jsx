// src/components/AuthModal.jsx
// Modal de Autenticação Unificada: Login e Cadastro de Clientes
// Nenhuma credencial é exposta visualmente na interface
import React, { useState } from 'react';

import useModalFocus from '../useModalFocus';
import { StorefrontWordmark } from './StorefrontHome';
import './AuthModal.css';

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

  const [revealPassword, setRevealPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const close = () => {
    setErrorMsg('');
    setRevealPassword(false);
    onClose();
  };

  const changeMode = (nextMode) => {
    setErrorMsg('');
    setRevealPassword(false);
    setMode(nextMode);
  };

  const modalFocus = useModalFocus(isOpen, close);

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

    if (registerPassword.length < 8) {
      setErrorMsg('A senha deve conter no mínimo 8 caracteres.');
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
    <div className="auth-modal-backdrop francisco-account" {...modalFocus} onClick={close} role="dialog" aria-modal="true" aria-label="Conta FRANCISCO">
      <div className="auth-modal-card" onClick={(e) => e.stopPropagation()}>
        
        {/* Topo do Modal */}
        <div className="auth-modal-header">
          <StorefrontWordmark storeName="FRANCISCO - Produtos & Bem-Estar" />
          <button
            type="button"
            className="btn-auth-close"
            onClick={close}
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
            aria-pressed={mode === 'login'}
            onClick={() => changeMode('login')}
          >
            Acessar Conta
          </button>
          <button
            type="button"
            className={`auth-tab-btn ${mode === 'register' ? 'active' : ''}`}
            aria-pressed={mode === 'register'}
            onClick={() => changeMode('register')}
          >
            Criar cadastro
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
              <h3>Acesse sua conta</h3>
              <p>Use seu e-mail e senha para acessar sua conta.</p>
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
                type={revealPassword ? "text" : "password"}
                required
                placeholder="Sua senha secreta"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            <button type="button" className="auth-password-visibility" aria-pressed={revealPassword} onClick={() => setRevealPassword(!revealPassword)}>{revealPassword ? "Ocultar senha" : "Mostrar senha"}</button>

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
                onClick={() => changeMode('register')}
              >
                Criar cadastro
              </button>
            </div>
          </form>
        ) : (
          /* Formulário de Cadastro de Clientes */
          <form className="auth-form-content" onSubmit={handleRegisterSubmit}>
            <div className="auth-form-intro">
              <h3>Cadastro de Cliente</h3>
              <p>Preencha seus dados para criar uma conta.</p>
            </div>

            <div className="auth-input-group">
              <label htmlFor="reg-name">Nome Completo *</label>
              <input
                id="reg-name"
                maxLength={100}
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
                maxLength={150}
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
                  maxLength={20}
                  type="tel"
                  placeholder="(11) 98888-7777"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="auth-input-group">
                <label htmlFor="reg-password">Senha (mín. 8 caracteres) *</label>
                <input
                  id="reg-password"
                  minLength={8}
                  type={revealPassword ? "text" : "password"}
                  required
                  placeholder="Mínimo 8 caracteres"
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
                type={revealPassword ? "text" : "password"}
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
                maxLength={255}
                type="text"
                placeholder="Rua, Número, Bairro e Ponto de Referência"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <button type="button" className="auth-password-visibility" aria-pressed={revealPassword} onClick={() => setRevealPassword(!revealPassword)}>{revealPassword ? "Ocultar senha" : "Mostrar senha"}</button>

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
                onClick={() => changeMode('login')}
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

