import { Fragment } from "react";
import { CountUp } from "@/components/motion/CountUp";
import { DrawLine } from "@/components/motion/DrawLine";
import { Reveal } from "@/components/motion/Reveal";
import { stats } from "@/content/home";

/** Charcoal band of four headline numbers split by dashed orange rules. */
export function StatsBand() {
  return (
    <section aria-label="SkyBuild in numbers" className="bg-surface-deep text-white">
      <div className="wrap flex flex-wrap justify-between gap-8 py-14">
        {stats.map((s, i) => (
          <Fragment key={s.label}>
            {i > 0 && <DrawLine axis="y" delay={0.2 + i * 0.1} className="dotv hidden sm:block" />}
            <Reveal mode="self" delay={i * 0.12} className="flex flex-[1_1_200px] flex-col">
              <span className="text-stat whitespace-nowrap">
                <CountUp value={s.value} />
                <span className="text-brand">{s.accent}</span>
                {s.tail}
              </span>
              <span className="text-title font-normal text-on-deep-muted">{s.label}</span>
            </Reveal>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
