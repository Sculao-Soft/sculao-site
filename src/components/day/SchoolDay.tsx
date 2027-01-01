"use client";

import { Fragment, useRef, type ReactNode } from "react";
import { CashDesk } from "./CashDesk";
import { DayBar } from "./DayBar";
import { DirectionDesk } from "./DirectionDesk";
import { MarkSheet } from "./MarkSheet";
import { PERIODS, type Period } from "./periods";
import { SchoolNetwork } from "./SchoolNetwork";
import { Sheet } from "./Sheet";
import { StudentRecord } from "./StudentRecord";
import { useSchoolClock } from "./useSchoolClock";

const LIVE: Record<Period["key"], ReactNode> = {
  secretaria: <StudentRecord />,
  tesouraria: <CashDesk />,
  intervalo: <SchoolNetwork />,
  sala: <MarkSheet />,
  direccao: <DirectionDesk />,
};

/** Um dia de aulas com o Sculão: um dossier com uma folha por tempo. */
export function SchoolDay() {
  const ref = useRef<HTMLElement>(null);
  const { minutes, now } = useSchoolClock(ref);

  return (
    <section ref={ref} id="funcionalidades" className="day" aria-labelledby="dia">
      <DayBar minutes={minutes} now={now} />
      <h2 id="dia" className="sr-only">
        Um dia de aulas com o Sculão
      </h2>
      {PERIODS.map((period) => (
        <Fragment key={period.key}>
          <span id={period.id} className="day-mark" />
          <Sheet period={period}>{LIVE[period.key]}</Sheet>
        </Fragment>
      ))}
      <span className="day-mark" />
    </section>
  );
}
