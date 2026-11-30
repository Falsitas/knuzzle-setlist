"use server";

import { refresh } from "next/cache";
import { createComment } from "./service";
import { COMMENT_LIMITS, normalizeInstagramId } from "./validation";

export type CommentFormState = {
  ok: boolean;
  message: string;
  /** 실패 시 입력값 유지, 성공 시 비움 */
  fields: { instagramId: string; content: string };
  /** 폼을 다시 마운트해서 defaultValue 를 반영하기 위한 키 */
  key: number;
};

export async function addComment(
  _prev: CommentFormState,
  formData: FormData,
): Promise<CommentFormState> {
  const rawId = String(formData.get("instagramId") ?? "");
  const content = String(formData.get("content") ?? "").trim();
  const honeypot = String(formData.get("website") ?? "");

  const fail = (message: string): CommentFormState => ({
    ok: false,
    message,
    fields: { instagramId: rawId, content },
    key: Date.now(),
  });
  const success: CommentFormState = {
    ok: true,
    message: "후기가 등록됐어요.",
    fields: { instagramId: "", content: "" },
    key: Date.now(),
  };

  // 봇이 숨겨진 필드까지 채우면 저장하지 않고 성공한 척합니다.
  if (honeypot) return success;

  if (!rawId.trim()) return fail("인스타그램 아이디를 입력해주세요.");
  const instagramId = normalizeInstagramId(rawId);
  if (!instagramId)
    return fail(
      `인스타그램 아이디 형식이 아니에요. 영문, 숫자, 마침표(.), 밑줄(_)로 ${COMMENT_LIMITS.instagramId}자 이내이고, 마침표는 처음·끝이나 연속으로 쓸 수 없어요.`,
    );
  if (!content) return fail("후기 내용을 입력해주세요.");
  if (content.length > COMMENT_LIMITS.content)
    return fail(`후기는 ${COMMENT_LIMITS.content}자 이내로 입력해주세요.`);

  try {
    await createComment({ instagramId, content });
  } catch (err) {
    console.error("후기 저장 실패", err);
    return fail("후기를 저장하지 못했어요. 잠시 후 다시 시도해주세요.");
  }

  // 같은 페이지의 후기 목록을 새로 불러옵니다.
  refresh();
  return success;
}
