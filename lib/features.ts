import { notFound } from "next/navigation";

import { brand } from "@/lib/brand";
import type { FeatureFlags } from "@/config/types";

const envFlags: Record<keyof FeatureFlags, string> = {
  events: "FEATURE_EVENTS",
  b2b: "FEATURE_B2B",
  priceList: "FEATURE_PRICE_LIST",
  gallery: "FEATURE_GALLERY",
  faq: "FEATURE_FAQ",
  seasonal: "FEATURE_SEASONAL",
};

export function resolveFeatures(
  base: FeatureFlags,
  env: Record<string, string | undefined> = process.env,
): FeatureFlags {
  return Object.fromEntries(
    (Object.keys(base) as (keyof FeatureFlags)[]).map((key) => {
      const override = env[envFlags[key]];
      return [key, override === undefined ? base[key] : override === "true"];
    }),
  ) as FeatureFlags;
}

export const features = resolveFeatures(brand.features);

export function featureEnabled(flag: keyof FeatureFlags): boolean {
  return features[flag];
}

export function inboxEnabled(input: FeatureFlags = features): boolean {
  return input.events || input.b2b;
}

export function requireFeature(flag: keyof FeatureFlags): void {
  if (!features[flag]) notFound();
}
