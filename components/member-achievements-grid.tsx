"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Globe, Mail, Phone, X } from "lucide-react";
import type { MemberAchievement } from "@/data/member-achievements";

function ContactDetails({
  achievement,
  linked = false,
}: {
  achievement: MemberAchievement;
  linked?: boolean;
}) {
  return (
    <div className="mt-[9px] grid gap-[5px]">
      {achievement.contactEmail &&
        (linked ? (
          <a className="inline-flex min-w-0 items-start gap-[5px] break-all text-[14px] leading-[1.5] text-[#393630]" href={`mailto:${achievement.contactEmail}`}>
            <Mail aria-hidden="true" size={13} />
            {achievement.contactEmail}
          </a>
        ) : (
          <span className="inline-flex min-w-0 items-start gap-[5px] break-all text-[14px] leading-[1.5] text-[#393630]">
            <Mail aria-hidden="true" size={13} />
            {achievement.contactEmail}
          </span>
        ))}
      {achievement.contactPhone &&
        (linked ? (
          <a className="inline-flex min-w-0 items-start gap-[5px] break-all text-[14px] leading-[1.5] text-[#393630]" href={`tel:${achievement.contactPhone}`}>
            <Phone aria-hidden="true" size={13} />
            {achievement.contactPhone}
          </a>
        ) : (
          <span className="inline-flex min-w-0 items-start gap-[5px] break-all text-[14px] leading-[1.5] text-[#393630]">
            <Phone aria-hidden="true" size={13} />
            {achievement.contactPhone}
          </span>
        ))}
      {achievement.url && (
        <span className="inline-flex min-w-0 items-start gap-[5px] break-all text-[14px] leading-[1.5] text-[#393630]">
          <Globe aria-hidden="true" size={13} />
          {achievement.url}
        </span>
      )}
    </div>
  );
}

function AchievementMark({
  achievement,
  className,
  dialog = false,
}: {
  achievement: MemberAchievement;
  className: string;
  dialog?: boolean;
}) {
  if (achievement.image) {
    return (
      <span className={`${className} relative overflow-hidden bg-[#eae8df]`}>
        <Image
          alt=""
          fill
          className="object-cover"
          sizes={dialog ? "(max-width: 600px) 100vw, 360px" : "(max-width: 600px) 72px, (max-width: 820px) 84px, 100px"}
          src={achievement.image}
        />
      </span>
    );
  }

  const initials = achievement.achievementName
    .split(/[\s-]+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const projectBackground =
    achievement.id === "mittelware"
      ? "bg-[linear-gradient(135deg,#416d7a,#183c4c_68%,#162d3c)]"
      : achievement.id === "clawmetry"
        ? "bg-[linear-gradient(135deg,#7775a6,#43436d_68%,#272844)]"
        : achievement.id === "v-invoice"
          ? "bg-[linear-gradient(135deg,#d9a25e,#b9683f_68%,#713e35)]"
          : "bg-gradient-to-br from-moss to-ink";

  return (
    <span
      aria-hidden="true"
      className={`${className} relative isolate grid place-items-center overflow-hidden border border-white/50 rounded-[9px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.45),0_6px_16px_rgba(32,29,25,.14)] before:absolute before:inset-0 before:bg-[linear-gradient(145deg,rgba(255,255,255,.45),transparent_40%,rgba(0,0,0,.2))] ${projectBackground}`}
    >
      <span className="relative z-[1] font-heading text-[25px] tracking-[-.06em] [text-shadow:0_1px_8px_rgba(0,0,0,.2)]">{initials}</span>
    </span>
  );
}

export default function MemberAchievementsGrid({
  achievements,
}: {
  achievements: MemberAchievement[];
}) {
  const [selectedAchievement, setSelectedAchievement] =
    useState<MemberAchievement | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedAchievement && !dialog.open) {
      dialog.showModal();
    } else if (!selectedAchievement && dialog.open) {
      dialog.close();
    }
  }, [selectedAchievement]);

  return (
    <>
      <div className="mx-auto grid max-w-[1180px] grid-cols-3 items-stretch gap-[15px] px-6 max-[820px]:grid-cols-2 max-[600px]:mx-[22px] max-[600px]:mt-[46px] max-[600px]:grid-cols-1 max-[600px]:gap-3 max-[600px]:px-0">
        {achievements.map((achievement) => (
          <button
            aria-haspopup="dialog"
            className="relative isolate grid w-full min-w-0 grid-cols-[78px_minmax(0,1fr)] items-start gap-[15px] overflow-hidden rounded-xl border border-[rgba(232,230,224,.9)] bg-gradient-to-br from-white via-paper to-[#f2f0e9] p-[17px] text-left text-ink shadow-[0_8px_24px_rgba(32,29,25,.055),inset_0_1px_0_rgba(255,255,255,.9)] transition hover:-translate-y-1 hover:border-[#c9d5cb] hover:shadow-[0_17px_36px_rgba(32,55,43,.13)] max-[600px]:grid-cols-[68px_minmax(0,1fr)] max-[600px]:gap-[11px] max-[600px]:p-[13px]"
            key={achievement.id}
            onClick={() => setSelectedAchievement(achievement)}
            type="button"
          >
            <AchievementMark
              achievement={achievement}
              className="relative aspect-square w-[78px] overflow-hidden bg-[#eae8df] max-[600px]:w-[68px]"
            />
            <span className="relative z-[1] min-w-0">
              <span className="text-[11px] tracking-[.12em] text-clay">
                {achievement.contributorName
                  ? "COMMUNITY CONTRIBUTOR"
                  : "COMMUNITY PROJECT"}
              </span>
              {achievement.contributorName && (
                <span className="mt-[5px] block font-heading text-[15px] leading-[1.3]">
                  {achievement.contributorName}
                </span>
              )}
              <span className="mt-[5px] block font-heading text-[17px] leading-[1.3]">
                {achievement.achievementName}
              </span>
              <span className="mt-[5px] line-clamp-3 text-[14px] leading-[1.7] text-[#716d65]">
                {achievement.description}
              </span>
              <ContactDetails achievement={achievement} />
            </span>
          </button>
        ))}
      </div>

      <dialog
        aria-labelledby="achievement-dialog-title"
        className="m-auto max-h-[88vh] w-[min(960px,calc(100vw-32px))] max-w-none overflow-visible border-0 bg-transparent p-0 text-ink backdrop:bg-black/65 backdrop:backdrop-blur-[5px] max-[600px]:max-h-[92dvh] max-[600px]:w-[calc(100vw-22px)]"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        onClose={() => setSelectedAchievement(null)}
        ref={dialogRef}
      >
        {selectedAchievement && (
          <article className="relative grid max-h-[88vh] grid-cols-[minmax(240px,.82fr)_1.18fr] overflow-auto bg-paper shadow-[0_30px_90px_rgba(0,0,0,.24)] max-[820px]:grid-cols-[minmax(200px,.75fr)_1.25fr] max-[600px]:max-h-[92dvh] max-[600px]:grid-cols-1">
            <button
              aria-label="Close achievement details"
              className="absolute top-[13px] right-[13px] z-[1] grid size-[38px] cursor-pointer place-items-center border border-line bg-paper/95 text-ink hover:bg-moss hover:text-white"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              <X aria-hidden="true" size={19} />
            </button>
            <AchievementMark
              achievement={selectedAchievement}
              className="relative min-h-[430px] bg-[#eae8df] max-[820px]:min-h-[360px] max-[600px]:min-h-[210px] max-[600px]:max-h-[32vh]"
              dialog
            />
            <div className="self-center p-[clamp(26px,5vw,54px)] max-[600px]:px-5 max-[600px]:pt-6 max-[600px]:pb-[27px]">
              <span className="text-[11px] tracking-[.12em] text-clay">
                {selectedAchievement.contributorName
                  ? "COMMUNITY CONTRIBUTOR"
                  : "COMMUNITY PROJECT"}
              </span>
              <h2 className="mt-3 font-heading text-[clamp(30px,4vw,43px)] font-normal leading-[1.15] tracking-[-.035em]" id="achievement-dialog-title">
                {selectedAchievement.contributorName ??
                  selectedAchievement.achievementName}
              </h2>
              {selectedAchievement.contributorName && (
                <h3 className="mt-[13px] font-heading text-[22px] font-normal text-moss">{selectedAchievement.achievementName}</h3>
              )}
              <p className="mt-3 whitespace-pre-line text-[15px] leading-[1.9] text-[#625e57]">{selectedAchievement.description}</p>
              <ContactDetails achievement={selectedAchievement} linked />
              {selectedAchievement.url && (
                <a
                  className="mt-[22px] inline-flex items-center gap-2 text-[13px] text-moss hover:text-clay"
                  href={selectedAchievement.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Visit achievement <Globe aria-hidden="true" size={15} />
                </a>
              )}
            </div>
          </article>
        )}
      </dialog>
    </>
  );
}
