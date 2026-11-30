"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { addComment, type CommentFormState } from "../actions";
import { COMMENT_LIMITS } from "../validation";

const initialState: CommentFormState = {
  ok: true,
  message: "",
  fields: { instagramId: "", content: "" },
  key: 0,
};

export function CommentForm() {
  const [state, formAction, pending] = useActionState(addComment, initialState);

  return (
    <form key={state.key} action={formAction} className="space-y-8">
      <div className="space-y-2">
        <Label htmlFor="instagramId">인스타그램 아이디</Label>
        {/* Sera 의 밑줄형 입력칸 앞에 @ 를 붙이기 위해 밑줄을 바깥 div 로 옮김 */}
        <div className="flex items-center border-b border-input transition-colors focus-within:border-ring">
          <span aria-hidden="true" className="pr-1 text-base text-primary">
            @
          </span>
          <Input
            id="instagramId"
            name="instagramId"
            defaultValue={state.fields.instagramId}
            placeholder="instagram_id"
            maxLength={COMMENT_LIMITS.instagramId + 1 /* 앞에 @ 를 붙여 입력해도 허용 */}
            required
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            inputMode="email"
            className="border-b-transparent focus-visible:border-b-transparent"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">후기</Label>
        <Textarea
          id="content"
          name="content"
          defaultValue={state.fields.content}
          placeholder="공연 어땠나요?"
          maxLength={COMMENT_LIMITS.content}
          required
          className="min-h-32"
        />
      </div>

      {/* 스팸 봇 방지용 숨김 필드 (사람에게는 보이지 않음) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.message && (
        <p
          aria-live="polite"
          className={`text-sm ${state.ok ? "text-muted-foreground" : "text-destructive"}`}
        >
          {state.message}
        </p>
      )}

      <Button type="submit" size="lg" disabled={pending} className="w-full">
        {pending ? "등록 중…" : "등록"}
      </Button>
    </form>
  );
}
