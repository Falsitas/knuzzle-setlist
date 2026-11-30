"use client";

import { useActionState } from "react";
import { addComment, type CommentFormState } from "@/app/actions";

const AUTHOR_MAX = 20;
const CONTENT_MAX = 500;

const initialState: CommentFormState = {
  ok: true,
  message: "",
  fields: { author: "", content: "" },
  key: 0,
};

export function CommentForm() {
  const [state, formAction, pending] = useActionState(addComment, initialState);

  return (
    <form
      key={state.key}
      action={formAction}
      className="mt-6 rounded-xl border border-line bg-surface p-4"
    >
      <label className="block">
        <span className="sr-only">닉네임</span>
        <input
          name="author"
          defaultValue={state.fields.author}
          placeholder="닉네임"
          maxLength={AUTHOR_MAX}
          required
          autoComplete="nickname"
          className="w-full rounded-md border border-line bg-bg px-3 py-2 text-base placeholder:text-muted focus:border-accent focus:outline-none"
        />
      </label>

      <label className="mt-3 block">
        <span className="sr-only">댓글</span>
        <textarea
          name="content"
          defaultValue={state.fields.content}
          placeholder="댓글을 남겨주세요"
          maxLength={CONTENT_MAX}
          required
          rows={3}
          className="w-full resize-none rounded-md border border-line bg-bg px-3 py-2 text-base leading-relaxed placeholder:text-muted focus:border-accent focus:outline-none"
        />
      </label>

      {/* 스팸 봇 방지용 숨김 필드 */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="mt-3 flex items-center justify-between gap-3">
        <p
          aria-live="polite"
          className={`text-xs ${state.ok ? "text-muted" : "text-accent"}`}
        >
          {state.message}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-md bg-accent px-5 py-2 text-sm font-semibold text-black transition-colors active:bg-accent-strong disabled:opacity-50"
        >
          {pending ? "등록 중…" : "등록"}
        </button>
      </div>
    </form>
  );
}
