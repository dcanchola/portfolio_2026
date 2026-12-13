import React from 'react';
import styles from './Button.module.scss';

type ButtonProps = React.ComponentProps<'a'> & {
  href: string,
  children: React.ReactNode,
}

export default function Button({
  children,
  href,
  ...props
}: ButtonProps) {
  return (
    <div className='ff-poppins'>
      <a
        href={href}
        className={`${styles.btn} text-sm md:text-lg lg:text-xl px-[16px] py-[8px] md:px-[21px] md:py-[8px] lg:py-[10px] hero-btn`}
        {...props}
      >
        {children}
      </a>
    </div>
  );
}
