import React from 'react';
import styles from './Button.module.scss';

export default function Button({
  children,
  href,
  variant = 'primary',
  ...props
}) {
  return (
    <div className='ff-nunito-sans'>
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
