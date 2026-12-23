'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { forwardRef } from 'react';

export const Button = forwardRef(
  (
    {
      variant = 'fill',
      size = 'md',
      radius = 'full',
      gap = 'fixed',
      iconLeft,
      iconRight,
      children,
      onClick,
      href,
      type = 'button',
      className,
      ...props
    },
    ref
  ) => {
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

    const content = (
      <>
        {iconLeft && <span className="inline-flex">{iconLeft}</span>}
        {children && <span className="inline-flex">{children}</span>}
        {iconRight && <span className="inline-flex">{iconRight}</span>}
      </>
    );

    if (href) {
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

    return (
      <button
        ref={ref}
        type={type}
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