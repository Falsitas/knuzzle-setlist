"use server";

import { refresh } from "next/cache";
import { COMMENT_LIMITS, createComment } from "@/lib/comments";

export type CommentFormState = {
  ok: boolean;
  message: string;
  /** 실패 시 입력값 유지, 성공 시 닉네임만 유지 */
  fields: { author: string; content: string };
  /** 폼을 다시 마운트해서 defaultValue 를 반영하기 위한 키 */
  key: number;
};

export async function addComment(
  _prev: CommentFormState,
  formData: FormData,
): Promise<CommentFormState> {
  const author = String(formData.get("author") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const honeypot = String(formData.get("website") ?? "");

  const fail = (message: string): CommentFormState => ({
    ok: false,
    message,
    fields: { author, content },
    key: Date.now(),
  });

  // 봇이 숨겨진 필드까지 채우면 조용히 성공한 척합니다.
  if (honeypot) {
    return { ok: true, message: "", fields: { author, content: "" }, key: Date.now() };
  }

  if (!author) return fail("닉네임을 입력해주세요.");
  if (!content) return fail("댓글 내용을 입력해주세요.");
  if (author.length > COMMENT_LIMITS.author)
    return fail(`닉네임은 ${COMMENT_LIMITS.author}자 이내로 입력해주세요.`);
  if (content.length > COMMENT_LIMITS.content)
    return fail(`댓글은 ${COMMENT_LIMITS.content}자 이내로 입력해주세요.`);

  try {
    await createComment({ author, content });
  } catch (err) {
    console.error("댓글 저장 실패", err);
    return fail("댓글을 저장하지 못했어요. 잠시 후 다시 시도해주세요.");
  }

  refresh();
  return { ok: true, message: "댓글이 등록됐어요.", fields: { author, content: "" }, key: Date.now() };
}
