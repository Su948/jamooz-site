"use client";

const briefs = {
  OEM: "OEM production review — please confirm drawing revision, materials, tooling and sample approval.",
  ODM: "ODM prototype review — please confirm target users, functions, target cost and prototype requirements.",
};

export default function BriefLink({ type, initial, className, children }: {
  type: keyof typeof briefs;
  initial: string;
  className: string;
  children: string;
}) {
  return (
    <a href="#project-brief" className={className} onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const field = document.querySelector<HTMLTextAreaElement>('#project-brief textarea[title]');
      // Keep any text the buyer has entered.
      if (field && [initial, ...Object.values(briefs)].includes(field.value)) {
        field.value = briefs[type];
        field.title = briefs[type];
        field.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }}>{children}</a>
  );
}
