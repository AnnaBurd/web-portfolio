"use client";

import { useRef } from "react";
import { X } from "@phosphor-icons/react";

import linkStyles from "@/app/components/ui/Link.module.css";
import ButtonLink from "@/app/components/ui/ButtonLink";

type Props = {
  label: string;
  title: string;
  text: string;
  cta: string;
  close: string;
  // Where the playtest sign-up lives, e.g. the game's landing page
  signupUrl: string;
  slug: string;
};

// Store link for an app that is not published yet: opens a short note
// that it is coming and invites the reader to the playtest instead.
const StoreSoon: React.FC<Props> = ({
  label,
  title,
  text,
  cta,
  close,
  signupUrl,
  slug,
}) => {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className={`${linkStyles["link-highlight"]} whitespace-nowrap text-base font-medium`}
        data-umami-event={`store-soon-${slug}`}
      >
        {label}
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="store-soon-title"
        // A click on the backdrop lands on the <dialog> element itself
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
        className="w-[min(28rem,calc(100vw-2rem))] p-0 text-left text-[rgb(var(--text-rgb))] shadow-2xl backdrop:bg-black/40"
      >
        <div className="relative px-6 pb-6 pt-7 md:px-8 md:pb-8 md:pt-9">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={close}
            className="absolute right-3 top-3 p-2 opacity-60 transition-opacity hover:opacity-100"
          >
            <X size={20} />
          </button>
          <h2
            id="store-soon-title"
            className="mb-3 pr-8 text-xl font-bold leading-snug"
          >
            {title}
          </h2>
          <p className="mb-6 text-base leading-7 opacity-80">{text}</p>
          <ButtonLink
            href={signupUrl}
            umamiEvent={`store-soon-signup-${slug}`}
          >
            {cta}
          </ButtonLink>
        </div>
      </dialog>
    </>
  );
};

export default StoreSoon;
