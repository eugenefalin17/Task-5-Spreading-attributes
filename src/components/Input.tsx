import type { InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  labelText?: string;
};

function Input({ id, labelText, className, ...inputProps }: InputProps) {
  return (
    <div className={className}>
      {labelText && <label htmlFor={id}>{labelText}</label>}

      <input id={id} {...inputProps} />
    </div>
  );
}

export default Input;
