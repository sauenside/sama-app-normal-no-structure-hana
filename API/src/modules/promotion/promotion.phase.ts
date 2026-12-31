import type { Prisma, Promotion } from "@/shared/database";

// scheduled — ещё не началась, running — идёт, ended — завершена.
// В базе не хранится: считается по датам, поэтому акция начинается и заканчивается сама
export const PROMOTION_PHASES = ["scheduled", "running", "ended"] as const;

export type PromotionPhase = (typeof PROMOTION_PHASES)[number];

export type PromotionPeriod = Pick<Promotion, "startsAt" | "endsAt">;

export const getPhase = ({ startsAt, endsAt }: PromotionPeriod, now: Date): PromotionPhase => {
  if (startsAt && startsAt > now) return "scheduled";
  if (endsAt && endsAt <= now) return "ended";
  return "running";
};

// То же правило условием для базы
export const toPhaseWhere = (phase: PromotionPhase, now: Date): Prisma.PromotionWhereInput => {
  switch (phase) {
    case "scheduled":
      return { startsAt: { gt: now } };
    case "ended":
      return { endsAt: { lte: now } };
    case "running":
      return {
        AND: [
          { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
          { OR: [{ endsAt: null }, { endsAt: { gt: now } }] },
        ],
      };
  }
};

// Покупатели видят включённые акции, которые идут прямо сейчас
export const toVisiblePromotionWhere = (now: Date): Prisma.PromotionWhereInput => ({
  isEnabled: true,
  ...toPhaseWhere("running", now),
});

// Скидку даёт только та из них, что ещё и доступна
export const toRunningPromotionWhere = (now: Date): Prisma.PromotionWhereInput => ({
  isActive: true,
  ...toVisiblePromotionWhere(now),
});
