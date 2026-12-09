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
        className={`${styles.btn} md:text-md lg:text-xl`}
        {...props}
      >
        {children}
      </a>
    </div>
  );
}
