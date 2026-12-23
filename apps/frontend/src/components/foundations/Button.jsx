'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { forwardRef } from 'react';

export const Button = forwardRef(
  (
    {
      as,
      variant = 'fill',
      size = 'md',
      radius = 'full',
      gap = 'fixed',
      iconLeft,
      iconRight,
      children,
      onClick,
      href,
      type,
      className,
      ...props
    },
    ref
  ) => {
    const Component = as || (href ? Link : 'button');

    const baseClass = 'btn cursor-pointer';

    const variantClass = {
      fill: 'btn-fill',
      outline: 'btn-outline',
      text: 'btn-text',
      ghost: 'btn-ghost',
      accent: 'btn-accent',
    }[variant];

    const sizeClass = {
      sm: 'btn-sm',
      md: 'btn-md',
      lg: 'btn-lg',
      xl: 'btn-xl',
    }[size];

    const radiusClass = `radius-${radius}`;

    const gapClass =
      gap === 'by-size'
        ? {
            sm: 'gap-sm',
            md: 'gap-md',
            lg: 'gap-lg',
            xl: 'gap-xl',
          }[size]
        : 'gap-fixed';

    const finalClassName = clsx(
      baseClass,
      variantClass,
      sizeClass,
      radiusClass,
      gapClass,
      className
    );

    if (Component === 'input' || Component === 'textarea') {
      return (
        <Component
          ref={ref}
          type={Component === 'input' ? (type || 'text') : undefined}
          className={finalClassName}
          {...props}
        />
      );
    }

    const content = (
      <>
        {iconLeft && <span className="inline-flex">{iconLeft}</span>}
        {children && <span className="inline-flex">{children}</span>}
        {iconRight && <span className="inline-flex">{iconRight}</span>}
      </>
    );

    if (Component === Link || href) {
      return (
        <Link
          ref={ref}
          href={href}
          className={finalClassName}
          {...props}
        >
          {content}
        </Link>
      );
    }

    if (Component !== 'button') {
      return (
        <Component
          ref={ref}
          className={finalClassName}
          {...props}
        >
          {content}
        </Component>
      );
    }

    return (
      <button
        ref={ref}
        type={type || 'button'}
        onClick={onClick}
        className={finalClassName}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;