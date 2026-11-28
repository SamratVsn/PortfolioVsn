import { SKILL_GROUPS } from "../content/skills";

// Three-column editorial list of the stack. No badges: each row pairs a tool
// with the job it does, and hairline rules carry the grouping.
export default function SkillGroups() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-0">
      {SKILL_GROUPS.map((group, index) => (
        <div
          key={group.title}
          className={
            index === 0
              ? "lg:pr-8 xl:pr-10"
              : "border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 xl:pl-10"
          }
        >
          <h3 className="font-display text-h4 font-semibold text-paper">
            {group.title}
          </h3>
          <p className="mt-1.5 text-small leading-relaxed text-slate-500">
            {group.description}
          </p>

          <dl className="mt-5 border-t border-border">
            {group.items.map((item) => (
              <div
                key={item.name}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border py-2.5"
              >
                <dt className="text-small font-medium text-slate-300">
                  {item.name}
                </dt>
                <dd className="text-right font-mono text-label tracking-normal text-slate-500">
                  {item.note}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
