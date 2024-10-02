import React from 'react';

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  id: string;
  text: string;
  children?: React.ReactNode;
}

const Label: React.FC<LabelProps> = ({ id, text, children }) => {
  return (
    <label htmlFor={id} className="mb-2 block">
      {text}
      {children}
    </label>
  );
};

export default Label;
