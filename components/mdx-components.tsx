import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";

export function ReferenceNote({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <aside className="my-[2em] border-l-2 border-clay bg-[#f1efe9] px-[26px] py-[23px] font-sans text-[16px] leading-[1.8]" aria-label={title}>
      <span className="text-[11px] tracking-[.14em] text-clay">FROM THE ARCHIVE</span>
      <h3 className="mt-2 mb-[5px] font-heading text-[18px] font-normal text-ink">{title}</h3>
      <div className="text-[#716d65]">{children}</div>
    </aside>
  );
}

export function getMDXComponents(): MDXComponents {
  return {
    ReferenceNote,
    table: (props) => (
      <div className="my-[2em] w-full overflow-x-auto">
        <table className="w-full text-[14px]" {...props} />
      </div>
    ),
  };
}
