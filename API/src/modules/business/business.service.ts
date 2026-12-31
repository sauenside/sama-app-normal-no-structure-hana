import { Injectable } from "@nestjs/common";
import { PictureService } from "@/modules/picture";
import { SettingsService } from "@/modules/settings";
import type { Business, DatabaseClient } from "@/shared/database";
import type { BulkIdsDto, BulkVisibilityDto } from "@/shared/dto";
import { assertAllFound } from "@/shared/errors";
import { assertLocalizedFilled, type Locale } from "@/shared/i18n";
import { toCursorPage, toPrismaPage, type CursorQuery } from "@/shared/pagination";
import { BusinessError } from "./business.errors";
import { toClientBusiness, toSecretBusiness } from "./business.mapper";
import { BusinessRepository } from "./business.repository";
import type { CreateBusinessDto } from "./dto/create-business.dto";
import type { UpdateBusinessDto } from "./dto/update-business.dto";

@Injectable()
export class BusinessService {
  constructor(
    private readonly businessRepository: BusinessRepository,
    private readonly pictureService: PictureService,
    private readonly settingsService: SettingsService,
  ) {}

  async list(query: CursorQuery) {
    const [rows, total] = await this.businessRepository.findPage(toPrismaPage(query));
    return toCursorPage(rows.map((row) => toSecretBusiness(row, this.pictureService.toView)), total, query);
  }

  async getById(id: string) {
    return toSecretBusiness(await this.getExisting(id), this.pictureService.toView);
  }

  // Проверки идут параллельно и без транзакции: база далеко, по очереди они заняли бы несколько секунд
  async create(dto: CreateBusinessDto) {
    const [position, hasDefault] = await Promise.all([
      dto.position ?? this.businessRepository.getNextPosition(),
      this.businessRepository.hasDefault(),
      this.assertPicturesReady(dto),
    ]);
    const isDefault = dto.isDefault || !hasDefault;
    assertLocalizedFilled(dto, "name");
    this.assertWifi(dto);
    this.assertVisibleDefault({ isDefault, isEnabled: dto.isEnabled ?? true });

    const business = await this.businessRepository.create({ ...dto, isDefault, position });
    return toSecretBusiness(business, this.pictureService.toView);
  }

  async update(id: string, dto: UpdateBusinessDto) {
    const [saved] = await Promise.all([this.getExisting(id), this.assertPicturesReady(dto)]);
    const isDefault = dto.isDefault ?? saved.isDefault;
    if (saved.isDefault && !isDefault) throw BusinessError.defaultRequired();
    assertLocalizedFilled({ ...saved, ...dto }, "name");
    this.assertWifi({
      wifiName: dto.wifiName === undefined ? saved.wifiName : dto.wifiName,
      wifiPassword: dto.wifiPassword === undefined ? saved.wifiPassword : dto.wifiPassword,
    });
    this.assertVisibleDefault({ isDefault, isEnabled: dto.isEnabled ?? saved.isEnabled });

    return toSecretBusiness(await this.businessRepository.update(id, dto), this.pictureService.toView);
  }

  bulkUpdate({ ids, isEnabled }: BulkVisibilityDto) {
    return this.businessRepository.transaction(async (client) => {
      const defaultId = await this.findDefaultAmong(ids, client);
      if (defaultId && !isEnabled) throw BusinessError.defaultHidden();
      const { count } = await this.businessRepository.updateMany(ids, { isEnabled }, client);
      return { count };
    });
  }

  bulkDelete({ ids }: BulkIdsDto) {
    return this.businessRepository.transaction(async (client) => {
      const defaultId = await this.findDefaultAmong(ids, client);
      if (defaultId) throw BusinessError.defaultDeleted(defaultId);
      const { count } = await this.businessRepository.deleteMany(ids, client);
      return { count };
    });
  }

  async listVisible(requested?: Locale) {
    const [{ locale, timeZone }, businesses] = await Promise.all([
      this.settingsService.getStorefront(requested),
      this.businessRepository.findVisible(),
    ]);
    const context = { locale, timeZone, now: new Date(), toPicture: this.pictureService.toView };
    return businesses.map((business) => toClientBusiness(business, context));
  }

  private async getExisting(id: string) {
    const business = await this.businessRepository.findById(id);
    if (!business) throw BusinessError.notFound();
    return business;
  }

  // Все ли записи на месте и есть ли среди них филиал по умолчанию
  private async findDefaultAmong(ids: string[], client: DatabaseClient) {
    const rows = await this.businessRepository.findFlags(ids, client);
    assertAllFound(ids, rows, BusinessError.notFound);
    return rows.find(({ isDefault }) => isDefault)?.id;
  }

  private async assertPicturesReady({ logoId, coverId }: UpdateBusinessDto) {
    await Promise.all([
      logoId && this.pictureService.assertReady(logoId, "logoId"),
      coverId && this.pictureService.assertReady(coverId, "coverId"),
    ]);
  }

  private assertWifi({ wifiName, wifiPassword }: Partial<Pick<Business, "wifiName" | "wifiPassword">>) {
    if (wifiPassword && !wifiName) throw BusinessError.wifiNameRequired();
  }

  private assertVisibleDefault({ isDefault, isEnabled }: Pick<Business, "isDefault" | "isEnabled">) {
    if (isDefault && !isEnabled) throw BusinessError.defaultHidden();
  }
}
