"use client";

import { useActionState } from "react";
import { addComment, type CommentFormState } from "@/app/actions";

const INSTAGRAM_ID_MAX = 30;
const CONTENT_MAX = 500;

const initialState: CommentFormState = {
  message: "",
  fields: { instagramId: "", content: "" },
  key: 0,
};

export function CommentForm() {
  const [state, formAction, pending] = useActionState(addComment, initialState);

  return (
    <form key={state.key} action={formAction} className="space-y-5">
      <div>
        <label htmlFor="instagramId" className="mb-2 block text-sm font-semibold">
          인스타그램 아이디
        </label>
        <div className="flex items-center rounded-md border border-line bg-surface focus-within:border-accent">
          <span aria-hidden="true" className="pl-3 text-base text-accent">@</span>
          <input
            id="instagramId"
            name="instagramId"
            defaultValue={state.fields.instagramId}
            placeholder="instagram_id"
            maxLength={INSTAGRAM_ID_MAX + 1 /* 앞에 @ 를 붙여 입력해도 허용 */}
            required
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            inputMode="email"
            className="w-full bg-transparent px-1 py-3 pr-3 text-base placeholder:text-muted focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="content" className="mb-2 block text-sm font-semibold">
          댓글
        </label>
        <textarea
          id="content"
          name="content"
          defaultValue={state.fields.content}
          placeholder="공연 어땠나요?"
          maxLength={CONTENT_MAX}
          required
          rows={6}
          className="w-full resize-none rounded-md border border-line bg-surface px-3 py-3 text-base leading-relaxed placeholder:text-muted focus:border-accent focus:outline-none"
        />
      </div>

      {/* 스팸 봇 방지용 숨김 필드 (사람에게는 보이지 않음) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.message && (
        <p aria-live="polite" className="text-sm text-accent">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="block w-full rounded-xl bg-accent py-3 text-center text-sm font-semibold text-black transition-colors active:bg-accent-strong disabled:opacity-50"
      >
        {pending ? "등록 중…" : "등록"}
      </button>
    </form>
  );
}
