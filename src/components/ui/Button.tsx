import React from "react";

export default function Button({ children, as = "button", className = "", ...props }: any) {
  const Tag: any = as;
  return (
    <Tag
      {...props}
      className={
        "inline-flex items-center justify-center rounded-2xl bg-zinc-800 px-4 py-2 text-sm font-semibold hover:brightness-110 " +
        className
      }
    >
      {children}
    </Tag>
  );
}