"use client";

import {
  detailsLabel,
  findVariant,
  ProductLabels,
  ProductPrice,
  ProductStrip,
  toChoicePrice,
  unavailableLabel,
  type Product,
} from "@/entities/product";
import { ProductAction } from "@/features/add-to-cart";
import { ROUTES } from "@/shared/config/routes";
import { fillText } from "@/shared/lib/formatters";
import { useMissingCheck } from "@/shared/lib/hooks";
import { useLocale } from "@/shared/providers";
import { BackButton } from "@/shared/ui/controls/back-button";
import { Gallery } from "@/shared/ui/controls/gallery";
import { Hint } from "@/shared/ui/primitives/hint";
import { PageLink } from "@/shared/ui/primitives/page-link";
import { Split } from "@/shared/ui/primitives/split";
import { Thumb } from "@/shared/ui/primitives/thumb";
import { Page, PageSection, PageTitle } from "@/shared/ui/templates/page";
import { useProductChoice } from "../model/use-product-choice";
import { BundlePickers } from "./bundle-pickers";
import { BuyBar } from "./buy-bar";
import { CompositionPickers } from "./composition-pickers";
import { Details } from "./details";
import { VariantPickers } from "./variant-pickers";
import "./product-board.css";

export const ProductBoard = ({ product }: { product: Product }) => {
  const { locale, dictionary, currency, toPath } = useLocale();
  const { choice, quantity, isAdded, isMissing, isAvailable, change, changeQuantity, add } = useProductChoice(product);
  const { containerRef, isChecked, showMissing } = useMissingCheck<HTMLDivElement>();

  const { name, mediaType, emoji, pictures, recommendations } = product;
  const { price, sale } = toChoicePrice(product, choice);
  const promotion = product.promotions.find(({ id }) => id === sale?.promotionId);
  const details = detailsLabel(product, dictionary, locale, currency);

  return (
    <Page>
      <BackButton />
      <Split
        media={
          pictures.length > 0 ? (
            <Gallery pictures={pictures} alt={name} pictureId={findVariant(product, choice)?.pictureId} />
          ) : (
            <Thumb media={{ mediaType, emoji, picture: null }} size="hero" alt={name} />
          )
        }
      >
        <div ref={containerRef} className="product-board-info">
          <div className="product-board-summary">
            <ProductLabels labels={product.labels} />
            <PageTitle>{name}</PageTitle>
            <ProductPrice product={{ price, sale, unit: product.unit, isPriceFrom: false }} />
            {promotion && (
              <PageLink href={toPath(ROUTES.promotion(promotion.id))}>
                <Hint>{fillText(dictionary.promotion, { name: promotion.name })}</Hint>
              </PageLink>
            )}
            {details && <Hint>{details}</Hint>}
          </div>
          <VariantPickers product={product} choice={choice} onChange={change} />
          <CompositionPickers composition={product} choice={choice} isChecked={isChecked} onChange={change} />
          <BundlePickers product={product} choice={choice} isChecked={isChecked} onChange={change} />
          <BuyBar
            reason={isAvailable ? null : unavailableLabel(product, dictionary)}
            price={sale?.price ?? price}
            quantity={quantity}
            isAdded={isAdded}
            onQuantityChange={changeQuantity}
            onAdd={isMissing ? showMissing : add}
          />
          <Details product={product} choice={choice} />
        </div>
      </Split>
      {recommendations.length > 0 && (
        <PageSection title={dictionary.recommendations}>
          <ProductStrip products={recommendations} Action={ProductAction} />
        </PageSection>
      )}
    </Page>
  );
};
