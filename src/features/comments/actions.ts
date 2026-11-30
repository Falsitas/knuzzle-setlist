"use server";

import { refresh } from "next/cache";
import { createComment } from "./service";
import { COMMENT_LIMITS, isSnsConsent } from "./validation";

export type CommentFormFields = {
  nickname: string;
  favoriteSong: string;
  content: string;
  snsConsent: string;
};

export type CommentFormState = {
  ok: boolean;
  message: string;
  /** 실패 시 입력값 유지, 성공 시 비움 */
  fields: CommentFormFields;
  /** 폼을 다시 마운트해서 defaultValue 를 반영하기 위한 키 */
  key: number;
};

const EMPTY: CommentFormFields = { nickname: "", favoriteSong: "", content: "", snsConsent: "" };

export async function addComment(
  _prev: CommentFormState,
  formData: FormData,
): Promise<CommentFormState> {
  const fields: CommentFormFields = {
    nickname: String(formData.get("nickname") ?? "").trim(),
    favoriteSong: String(formData.get("favoriteSong") ?? "").trim(),
    content: String(formData.get("content") ?? "").trim(),
    snsConsent: String(formData.get("snsConsent") ?? ""),
  };
  const honeypot = String(formData.get("website") ?? "");

  const fail = (message: string): CommentFormState => ({
    ok: false,
    message,
    fields,
    key: Date.now(),
  });
  const success = (message: string): CommentFormState => ({
    ok: true,
    message,
    fields: EMPTY,
    key: Date.now(),
  });

  // 봇이 숨겨진 필드까지 채우면 저장하지 않고 성공한 척합니다.
  if (honeypot) return success("후기가 제출됐어요. 참여해 주셔서 감사합니다!");

  if (!fields.nickname) return fail("이름 또는 닉네임을 입력해주세요.");
  if (fields.nickname.length > COMMENT_LIMITS.nickname)
    return fail(`이름 또는 닉네임은 ${COMMENT_LIMITS.nickname}자 이내로 입력해주세요.`);
  if (fields.favoriteSong.length > COMMENT_LIMITS.favoriteSong)
    return fail(`기억에 남는 곡은 ${COMMENT_LIMITS.favoriteSong}자 이내로 입력해주세요.`);
  if (!fields.content) return fail("공연 후기를 입력해주세요.");
  if (fields.content.length > COMMENT_LIMITS.content)
    return fail(`후기는 ${COMMENT_LIMITS.content}자 이내로 입력해주세요.`);
  if (!isSnsConsent(fields.snsConsent)) return fail("SNS 게시 동의 항목을 선택해주세요.");

  try {
    await createComment({
      nickname: fields.nickname,
      favoriteSong: fields.favoriteSong || null,
      content: fields.content,
      snsConsent: fields.snsConsent,
    });
  } catch (err) {
    console.error("후기 저장 실패", err);
    return fail("후기를 저장하지 못했어요. 잠시 후 다시 시도해주세요.");
  }

  // 같은 페이지의 후기 목록을 새로 불러옵니다.
  refresh();
  return success(
    fields.snsConsent === "none"
      ? "후기가 제출됐어요. 게시를 원하지 않으셔서 아래 목록에는 보이지 않아요."
      : "후기가 제출됐어요. 참여해 주셔서 감사합니다!",
  );
}
