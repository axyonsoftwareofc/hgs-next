'use client';

import Balancer from 'react-wrap-balancer';
import { ReactNode } from 'react';

interface BalancedTextProps {
  children: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  ratio?: number;
  preferNative?: boolean;
}

export default function BalancedText({
  children,
  className = '',
  as: Component = 'p',
  ratio = 0.65,
  preferNative = false,
}: BalancedTextProps) {
  return (
    <Component className={className}>
      <Balancer ratio={ratio} preferNative={preferNative}>
        {children}
      </Balancer>
    </Component>
  );
}