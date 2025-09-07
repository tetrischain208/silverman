import React from "react";

export default function Card({ children, className = "" }: any) {
  return (
    <div className={"rounded-2xl border border-zinc-800 bg-zinc-950 p-4 " + className}>
      {children}
    </div>
  );
}