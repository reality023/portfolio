"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Media } from "@/content/projects";

/**
 * 눌러서 크게 보는 그림. 버튼이라 키보드로 열 수 있고,
 * 네이티브 <dialog>라 Esc로 닫히며 닫으면 원래 버튼으로 초점이 돌아옵니다.
 * 큰 이미지는 열었을 때만 불러옵니다.
 */
export function Zoomable({
  media,
  children,
  className = "",
  label,
}: {
  media: Media;
  /** 버튼 안에 보여줄 것. 없으면 썸네일 이미지를 그립니다. */
  children?: ReactNode;
  className?: string;
  /** 버튼의 접근 가능한 이름. 기본은 "크게 보기: {alt}" */
  label?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function show() {
    setOpen(true);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-label={label ?? `크게 보기: ${media.alt}`}
        className={`zoom-trigger ${className}`}
      >
        {children}
      </button>
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={media.caption ?? media.alt}
        onClose={() => {
          setOpen(false);
          triggerRef.current?.focus();
        }}
        onClick={(event) => {
          // 그림 바깥(배경)을 누르면 닫습니다.
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="lightbox-inner">
          <button
            type="button"
            onClick={close}
            className="lightbox-close"
            aria-label="닫기"
          >
            ✕
          </button>
          {open && (
            <Image
              src={media.src}
              width={media.width}
              height={media.height}
              alt={media.alt}
              sizes="92vw"
              unoptimized={media.animated}
              className={`lightbox-image ${media.darkSrc ? "theme-img-light" : ""}`}
            />
          )}
          {open && media.darkSrc && (
            <Image
              src={media.darkSrc}
              width={media.width}
              height={media.height}
              alt={media.alt}
              sizes="92vw"
              className="lightbox-image theme-img-dark"
            />
          )}
          {media.caption && (
            <p className="lightbox-caption">{media.caption}</p>
          )}
        </div>
      </dialog>
    </>
  );
}

/** 테두리 안에 놓인 스크린샷 썸네일. phone은 세로 화면, desktop은 창 모양 */
export function Shot({
  media,
  frame,
  sizes,
}: {
  media: Media;
  frame: "phone" | "desktop" | "plain";
  sizes: string;
}) {
  return (
    <Zoomable media={media} className={`shot shot-${frame}`}>
      {frame === "desktop" && (
        <span aria-hidden className="shot-bar">
          <i />
          <i />
          <i />
        </span>
      )}
      <Image
        src={media.src}
        width={media.width}
        height={media.height}
        alt={media.alt}
        sizes={sizes}
        unoptimized={media.animated}
        className={`shot-image ${media.darkSrc ? "theme-img-light" : ""}`}
      />
      {media.darkSrc && (
        <Image
          src={media.darkSrc}
          width={media.width}
          height={media.height}
          alt={media.alt}
          sizes={sizes}
          className="shot-image theme-img-dark"
        />
      )}
      <span aria-hidden className="shot-zoom">
        ⤢
      </span>
    </Zoomable>
  );
}
