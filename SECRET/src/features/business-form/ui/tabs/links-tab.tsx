import { LINK_LABEL, LINK_TYPES, type LinkType } from "@/entities/business";
import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import type { BusinessForm } from "../../model/use-business-form";

const PLACEHOLDERS: Record<LinkType, string> = {
  INSTAGRAM: "instagram.com/milady",
  TELEGRAM: "t.me/milady",
  WHATSAPP: "wa.me/77000000000",
  TIKTOK: "tiktok.com/@milady",
  YOUTUBE: "youtube.com/@milady",
  FACEBOOK: "facebook.com/milady",
};

// По ссылке на каждую соцсеть; незаполненных покупатель не увидит
export const LinksTab = ({ form }: { form: BusinessForm }) =>
  LINK_TYPES.map((type) => (
    <form.Field key={type} name={`links.${type}`}>
      {(field) => (
        <Field label={LINK_LABEL[type]} htmlFor={`business-link-${type}`}>
          <Input
            id={`business-link-${type}`}
            type="url"
            autoComplete="off"
            textCase="none"
            value={field.state.value}
            placeholder={PLACEHOLDERS[type]}
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value)}
          />
        </Field>
      )}
    </form.Field>
  ));
