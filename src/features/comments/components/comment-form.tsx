"use client";

import { useActionState, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { addComment, type CommentFormFields, type CommentFormState } from "../actions";
import { COMMENT_LIMITS, SNS_CONSENT_OPTIONS } from "../validation";

const initialState: CommentFormState = {
  ok: true,
  message: "",
  fields: { nickname: "", favoriteSong: "", content: "", snsConsent: "" },
  key: 0,
};

/** 공연 후기 이벤트 폼. songOptions 는 "기억에 남는 곡" 입력 시 추천 목록으로 보여줍니다. */
export function CommentForm({ songOptions = [] }: { songOptions?: string[] }) {
  const [state, formAction, pending] = useActionState(addComment, initialState);

  return (
    <>
      {/* key 가 바뀌면 입력칸이 새로 그려져서, 성공 시 비워지고 실패 시 입력값이 유지됩니다 */}
      <FormBody
        key={state.key}
        fields={state.fields}
        formAction={formAction}
        pending={pending}
        songOptions={songOptions}
      />
      {state.message && (
        <p
          aria-live="polite"
          className={cn(
            "mt-4 text-center text-sm",
            state.ok ? "text-primary" : "text-destructive",
          )}
        >
          {state.message}
        </p>
      )}
    </>
  );
}

const pillInput =
  "h-12 rounded-full border-input px-5 text-base focus-visible:border-ring md:text-base";

function FormBody({
  fields,
  formAction,
  pending,
  songOptions,
}: {
  fields: CommentFormFields;
  formAction: (formData: FormData) => void;
  pending: boolean;
  songOptions: string[];
}) {
  // 필수 항목이 모두 채워졌을 때만 제출 버튼을 켭니다.
  const [complete, setComplete] = useState(
    Boolean(fields.nickname && fields.content && fields.snsConsent),
  );

  return (
    <form
      action={formAction}
      onChange={(e) => setComplete(e.currentTarget.checkValidity())}
      onInput={(e) => setComplete(e.currentTarget.checkValidity())}
      className="flex flex-col"
    >
      <Question number="01" title="이름 또는 닉네임" required htmlFor="nickname" description="이벤트 당첨자 발표에 사용됩니다.">
        <Input
          id="nickname"
          name="nickname"
          defaultValue={fields.nickname}
          placeholder="내 답변"
          maxLength={COMMENT_LIMITS.nickname}
          required
          autoComplete="nickname"
          className={pillInput}
        />
      </Question>

      <Question number="02" title="오늘 가장 기억에 남는 곡은?" htmlFor="favoriteSong">
        <Input
          id="favoriteSong"
          name="favoriteSong"
          defaultValue={fields.favoriteSong}
          placeholder="내 답변"
          maxLength={COMMENT_LIMITS.favoriteSong}
          list="setlist-songs"
          autoComplete="off"
          className={pillInput}
        />
        <datalist id="setlist-songs">
          {songOptions.map((title) => (
            <option key={title} value={title} />
          ))}
        </datalist>
      </Question>

      <Question
        number="03"
        title="오늘 너즐의 공연은 어떠셨나요?"
        required
        htmlFor="content"
        description="짧은 한마디도 좋고, 긴 이야기도 환영합니다."
      >
        <Textarea
          id="content"
          name="content"
          defaultValue={fields.content}
          placeholder="여러분의 이야기를 들려주세요."
          maxLength={COMMENT_LIMITS.content}
          required
          className="min-h-32 rounded-2xl border-input px-5 py-4 text-base focus-visible:border-ring md:text-base"
        />
      </Question>

      <fieldset className="flex flex-col gap-3 border-b py-7">
        <legend className="contents">
          <QuestionTitle number="04" title="공연 후기 SNS 게시 동의" required />
        </legend>
        <p className="text-sm leading-relaxed text-muted-foreground">
          작성하신 후기는 너즐 공식 인스타그램 스토리 및 하이라이트에 게시될 수 있습니다.
        </p>
        <div className="mt-1 flex flex-col gap-3">
          {SNS_CONSENT_OPTIONS.map((option, i) => (
            <label key={option.value} className="flex cursor-pointer items-start gap-3 text-base">
              <input
                type="radio"
                name="snsConsent"
                value={option.value}
                defaultChecked={fields.snsConsent === option.value}
                required={i === 0}
                className="mt-1 size-5 shrink-0 accent-primary"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          게시 동의 여부는 이벤트 당첨에 영향을 주지 않습니다.
        </p>
      </fieldset>

      {/* 스팸 봇 방지용 숨김 필드 (사람에게는 보이지 않음) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={!complete || pending}
        className="mt-7 h-12 w-full rounded-full text-base normal-case tracking-normal"
      >
        {pending ? "제출 중…" : "제출"}
      </Button>
    </form>
  );
}

function QuestionTitle({
  number,
  title,
  required,
}: {
  number: string;
  title: string;
  required?: boolean;
}) {
  return (
    <span className="text-lg font-bold leading-snug">
      {number}. {title}
      {required && (
        <span className="ml-1 text-destructive" aria-label="필수">
          *
        </span>
      )}
    </span>
  );
}

function Question({
  number,
  title,
  required,
  description,
  htmlFor,
  children,
}: {
  number: string;
  title: string;
  required?: boolean;
  description?: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 border-b py-7 first:pt-2">
      <label htmlFor={htmlFor}>
        <QuestionTitle number={number} title={title} required={required} />
      </label>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
      {children}
    </div>
  );
}
