import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled,
  className = '',
  fullWidth = false,
  style = {},
  ...props
}) => {
  const sizeStyles = {
    sm: { padding: '0.45rem 0.9rem', fontSize: '0.85rem' },
    md: { padding: '0.65rem 1.25rem', fontSize: '0.925rem' },
    lg: { padding: '0.85rem 1.6rem', fontSize: '1rem' },
  };

  const variantStyles = {
    primary: {
      background: 'var(--gov-navy)',
      color: '#ffffff',
      border: '1px solid var(--gov-navy)',
    },
    blue: {
      background: 'var(--gov-blue)',
      color: '#ffffff',
      border: '1px solid var(--gov-blue)',
    },
    success: {
      background: 'var(--status-answered)',
      color: '#ffffff',
      border: '1px solid var(--status-answered)',
    },
    purple: {
      background: 'var(--status-review)',
      color: '#ffffff',
      border: '1px solid var(--status-review)',
    },
    secondary: {
      background: '#ffffff',
      color: 'var(--ink-primary)',
      border: '1px solid var(--border-strong)',
    },
    danger: {
      background: '#fef2f2',
      color: 'var(--error)',
      border: '1px solid #fecaca',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--ink-secondary)',
      border: '1px solid transparent',
    },
  };

  const combinedStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.45rem',
    fontWeight: '600',
    borderRadius: '6px',
    transition: 'all 0.15s ease',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.55 : 1,
    width: fullWidth ? '100%' : 'auto',
    whiteSpace: 'nowrap',
    ...sizeStyles[size],
    ...(variantStyles[variant] || variantStyles.primary),
    ...style,
  };

  return (
    <button
      style={combinedStyle}
      onClick={onClick}
      disabled={disabled}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
