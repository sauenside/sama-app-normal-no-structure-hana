import { Injectable } from "@nestjs/common";
import { SettingsService } from "@/modules/settings";
import type { Vacancy } from "@/shared/database";
import type { BulkIdsDto, BulkVisibilityDto } from "@/shared/dto";
import { assertAllFound } from "@/shared/errors";
import { assertLocalizedFilled, type Locale } from "@/shared/i18n";
import { toCursorPage, toPrismaPage } from "@/shared/pagination";
import type { CreateVacancyDto } from "./dto/create-vacancy.dto";
import type { UpdateVacancyDto } from "./dto/update-vacancy.dto";
import type { VacancyListQuery } from "./dto/vacancy-list-query.dto";
import { VacancyError } from "./vacancy.errors";
import { toClientVacancy } from "./vacancy.mapper";
import { VacancyRepository } from "./vacancy.repository";

@Injectable()
export class VacancyService {
  constructor(
    private readonly vacancyRepository: VacancyRepository,
    private readonly settingsService: SettingsService,
  ) {}

  async list(query: VacancyListQuery) {
    const { search, isEnabled, employmentType, sortBy, sortOrder, locale } = query;
    const [vacancies, total] = await this.vacancyRepository.findPage(
      { search, isEnabled, employmentType },
      { sortBy, sortOrder, locale },
      toPrismaPage(query),
    );
    return toCursorPage(vacancies, total, query);
  }

  async getMetrics() {
    const { total, visible, hidden } = await this.vacancyRepository.countMetrics();
    return { total, status: { visible, hidden } };
  }

  async getById(id: string) {
    const vacancy = await this.vacancyRepository.findById(id);
    if (!vacancy) throw VacancyError.notFound();
    return vacancy;
  }

  // Проверки идут параллельно и без транзакции: база далеко, по очереди они заняли бы несколько секунд
  async create(dto: CreateVacancyDto) {
    this.assertSalaryRange(dto);

    const [position] = await Promise.all([
      dto.position ?? this.vacancyRepository.getNextPosition(),
      this.assertSlugAvailable(dto.slug),
    ]);
    assertLocalizedFilled(dto, "name");

    return this.vacancyRepository.create({ ...dto, position });
  }

  async update(id: string, dto: UpdateVacancyDto) {
    const [vacancy] = await Promise.all([
      this.getById(id),
      dto.slug !== undefined && this.assertSlugAvailable(dto.slug, id),
    ]);
    const changed = { ...vacancy, ...dto };
    assertLocalizedFilled(changed, "name");
    this.assertSalaryRange(changed);

    return this.vacancyRepository.update(id, dto);
  }

  bulkUpdate({ ids, isEnabled }: BulkVisibilityDto) {
    return this.vacancyRepository.transaction(async (client) => {
      assertAllFound(ids, await this.vacancyRepository.findIds(ids, client), VacancyError.notFound);
      const { count } = await this.vacancyRepository.updateMany(ids, { isEnabled }, client);
      return { count };
    });
  }

  bulkDelete({ ids }: BulkIdsDto) {
    return this.vacancyRepository.transaction(async (client) => {
      assertAllFound(ids, await this.vacancyRepository.findIds(ids, client), VacancyError.notFound);
      const { count } = await this.vacancyRepository.deleteMany(ids, client);
      return { count };
    });
  }

  async listVisible(requested?: Locale) {
    const [locale, vacancies] = await Promise.all([
      this.settingsService.resolveLocale(requested),
      this.vacancyRepository.findVisible(),
    ]);
    return vacancies.map((vacancy) => toClientVacancy(vacancy, locale));
  }

  async getVisibleByKey(key: string, requested?: Locale) {
    const [locale, vacancy] = await Promise.all([
      this.settingsService.resolveLocale(requested),
      this.vacancyRepository.findVisibleByKey(key),
    ]);
    if (!vacancy) throw VacancyError.notFound();
    return toClientVacancy(vacancy, locale);
  }

  private async assertSlugAvailable(slug: string, exceptId?: string) {
    if (await this.vacancyRepository.existsBySlug(slug, exceptId)) throw VacancyError.slugTaken();
  }

  private assertSalaryRange({ salaryFrom, salaryTo }: Partial<Pick<Vacancy, "salaryFrom" | "salaryTo">>) {
    if (salaryFrom && salaryTo && salaryTo < salaryFrom) throw VacancyError.salaryRangeInvalid();
  }
}
