
"use client";

import { useFormStatus } from "react-dom";
import { Send, LoaderCircle } from "lucide-react";

export default function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-xl px-5 py-3
        text-sm font-semibold text-white
        transition-all duration-200 ease-in-out
        ${
          pending
            ? "cursor-wait scale-[0.98] bg-sky-700 opacity-80"
            : "bg-[#008FC5] hover:-translate-y-0.5 hover:bg-sky-700 hover:shadow-lg active:scale-95"
        }
      `}
    >
      {pending ? (
        <>
          <LoaderCircle className="h-4 w-4 animate-spin" />
          Menyimpan...
        </>
      ) : (
        <>
          <Send className="h-4 w-4 transition-transform duration-200" />
          Simpan Tanggapan
        </>
      )}
    </button>
  );
}
