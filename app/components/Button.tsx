import { type ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button(props: ButtonProps) {
  const { className, ...buttonProps } = props;
  return (
    <button
      className={`p-2 bg-blue-600 text-white rounded ${className ?? ""}`}
      {...buttonProps}
    />
  );
}
