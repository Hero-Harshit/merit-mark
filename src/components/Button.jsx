import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  onClick,
  disabled,
  className = '',
  fullWidth = false,
  style = {},
  ...props
}) => {
  const sizeStyles = {
    sm: { padding: '0.45rem 0.9rem', fontSize: '0.84rem', minHeight: '36px' },
    md: { padding: '0.62rem 1.2rem', fontSize: '0.92rem', minHeight: '42px' },
    lg: { padding: '0.8rem 1.5rem', fontSize: '0.96rem', minHeight: '46px' },
  };

  const variantStyles = {
    primary: {
      background: 'var(--mm-gold)',
      color: '#040d09',
      border: '1px solid var(--mm-gold-deep)',
    },
    success: {
      background: 'var(--status-answered)',
      color: '#ffffff',
      border: '1px solid rgba(126, 226, 163, 0.45)',
    },
    secondary: {
      background: 'var(--bg-surface)',
      color: 'var(--ink-primary)',
      border: '1px solid var(--border-strong)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--ink-secondary)',
      border: '1px solid transparent',
    },
  };

  const variantClass =
    variant === 'primary'
      ? 'mm-btn-primary'
      : variant === 'secondary'
        ? 'mm-btn-secondary'
        : '';

  const combinedStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.45rem',
    fontWeight: '600',
    lineHeight: 1.2,
    borderRadius: 'var(--radius-sm)',
    transition: 'background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    width: fullWidth ? '100%' : 'auto',
    whiteSpace: 'nowrap',
    ...(sizeStyles[size] || sizeStyles.md),
    ...(variantStyles[variant] || variantStyles.primary),
    ...style,
  };

  return (
    <button
      type={type}
      style={combinedStyle}
      onClick={onClick}
      disabled={disabled}
      className={`mm-btn ${variantClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
