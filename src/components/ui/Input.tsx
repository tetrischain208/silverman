import React from "react";

export default function Input(props: any) {
  return (
    <input
      {...props}
      className={
        "w-full rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm placeholder:text-zinc-500 " +
        (props.className || "")
      }
    />
  );
}