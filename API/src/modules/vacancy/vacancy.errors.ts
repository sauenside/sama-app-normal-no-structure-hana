import { AppError, toIdFields } from "@/shared/errors";

export const VacancyError = {
  notFound: (ids?: string[]) =>
    AppError.notFound("vacancy not found", "VACANCY_NOT_FOUND", ids && toIdFields(ids, "not found")),

  slugTaken: () => AppError.conflict("slug already taken", "VACANCY_SLUG_TAKEN", { slug: "already taken" }),

  salaryRangeInvalid: () => AppError.validation({ salaryTo: "must be at least: salaryFrom" }),
};
