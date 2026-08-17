"use client";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue, ui } from "@/lib/i18n";
import type { Category } from "@/types";

export function CategoriesStrip({ categories }: { categories: Category[] }) {
  const { locale } = usePreferences(); const t = ui[locale];
  return <section className="pb-12" aria-label={t.categories}><div className="flex gap-2 overflow-x-auto pb-2">{categories.map((category) => <a key={category.id} href={`/categories/${category.slug}`} className="whitespace-nowrap rounded-full border border-line bg-surface px-4 py-2 text-sm font-bold transition hover:border-primary hover:text-primary"><span className="me-2">{category.icon}</span>{getLocalizedValue(category.name, locale)}</a>)}</div></section>;
}
