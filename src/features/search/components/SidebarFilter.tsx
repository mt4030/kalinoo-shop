import { useState, type ReactNode } from "react";

import { Badge } from "../../../../@/components/ui/badge";
import { Button } from "../../../../@/components/ui/button";
import { Checkbox } from "../../../../@/components/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../../@/components/ui/collapsible";
import {
  RadioGroup,
  RadioGroupItem,
} from "../../../../@/components/ui/radio-group";
import { ScrollArea } from "../../../../@/components/ui/scroll-area";
import { Separator } from "../../../../@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "../../../../@/components/ui/sheet";
import { Switch } from "../../../../@/components/ui/switch";

import {
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";

type Category = {
  id: number;
  name: string;
  slug: string;
};

type SidebarFilterProps = {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (slug: string) => void;
  isCategoriesLoading: boolean;
  isCategoriesError: boolean;

  brands: string[];
  selectedBrands: string[];
  onBrandChange: (brand: string) => void;
  isBrandsLoading: boolean;
  isBrandsError: boolean;

  minRating: number | undefined;
  onMinRatingChange: (value: number | undefined) => void;

  discountedOnly: boolean;
  onDiscountedOnlyChange: (checked: boolean) => void;

  onClearFilters: () => void;
};

type FilterSectionProps = {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
};



// Mobile drawer sections remain collapsible.
function FilterSection({
  title,
  children,
  defaultOpen = true,
}: FilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div className="py-3">
        <CollapsibleTrigger className="flex w-full items-center justify-between py-1 text-right text-sm font-semibold">
          <span>{title}</span>
          {open ? (
            <ChevronUp className="h-4 w-4 text-zinc-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-zinc-500" />
          )}
        </CollapsibleTrigger>

        <CollapsibleContent className="pt-4">
          {children}
        </CollapsibleContent>
      </div>
      <Separator />
    </Collapsible>
  );
}



export default function SidebarFilter({
  categories,
  selectedCategory,
  onCategoryChange,
  isCategoriesLoading,
  isCategoriesError,
  brands,
  selectedBrands,
  onBrandChange,
  isBrandsLoading,
  isBrandsError,
  minRating,
  onMinRatingChange,
  discountedOnly,
  onDiscountedOnlyChange,
  onClearFilters,
}: SidebarFilterProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeFiltersCount =
    Number(Boolean(selectedCategory)) +
    selectedBrands.length +
    Number(minRating !== undefined) +
    Number(discountedOnly);

  const renderCategoryOptions = (idPrefix: string) =>
    isCategoriesError ? (
      <p className="text-sm text-red-500">
        خطا در بارگذاری دسته‌بندی‌ها
      </p>
    ) : isCategoriesLoading ? (
      <p className="text-sm text-zinc-500">
        در حال بارگذاری دسته‌بندی‌ها...
      </p>
    ) : (
      <ScrollArea className="h-40 pr-1">
        <RadioGroup
          dir="rtl"
          value={selectedCategory || "all"}
          onValueChange={(value) =>
            onCategoryChange(value === "all" ? "" : value)
          }
          className="space-y-3"
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="all" id={`${idPrefix}-category-all`} />
            <label
              htmlFor={`${idPrefix}-category-all`}
              className="cursor-pointer text-sm"
            >
              همه دسته‌بندی‌ها
            </label>
          </div>

          {categories.map((category) => (
            <div key={category.id} className="flex items-center gap-2">
              <RadioGroupItem
                value={category.slug}
                id={`${idPrefix}-category-${category.id}`}
              />
              <label
                htmlFor={`${idPrefix}-category-${category.id}`}
                className="cursor-pointer text-sm"
              >
                {category.name}
              </label>
            </div>
          ))}
        </RadioGroup>
      </ScrollArea>
    );

  const renderBrandOptions = (idPrefix: string) =>
    isBrandsLoading ? (
      <p className="text-sm text-zinc-500">
        در حال بارگذاری برندها...
      </p>
    ) : isBrandsError ? (
      <p className="text-sm text-red-500">خطا در بارگذاری برندها</p>
    ) : brands.length === 0 ? (
      <p className="text-sm text-zinc-500">
        برندی برای این دسته‌بندی پیدا نشد.
      </p>
    ) : (
      <ScrollArea className="h-40 pr-1">
        <div className="space-y-3">
          {brands.map((brand, index) => {
            const checked = selectedBrands.includes(brand);
            const id = `${idPrefix}-brand-${index}`;

            return (
              <div key={brand} className="flex items-center gap-2">
                <Checkbox
                  id={id}
                  checked={checked}
                  onCheckedChange={(value) => {
                    if (value === true && !checked) {
                      onBrandChange(brand);
                    } else if (value !== true && checked) {
                      onBrandChange(brand);
                    }
                  }}
                />
                <label htmlFor={id} className="cursor-pointer text-sm">
                  {brand}
                </label>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    );

  const renderRatingOptions = (idPrefix: string) => (
    <div className="space-y-3">
      {[4, 3, 2, 1].map((rating) => {
        const id = `${idPrefix}-rating-${rating}`;

        return (
          <div key={rating} className="flex items-center gap-2">
            <Checkbox
              id={id}
              checked={minRating === rating}
              onCheckedChange={(checked) => {
                onMinRatingChange(
                  checked === true ? rating : undefined
                );
              }}
            />
            <label
              htmlFor={id}
              className="flex cursor-pointer items-center gap-1 text-sm"
            >
              <span className="flex items-center">
                {Array.from({ length: rating }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </span>
              <span className="text-zinc-600">
                {rating.toLocaleString("fa-IR")} و بالاتر
              </span>
            </label>
          </div>
        );
      })}
    </div>
  );

  const renderDiscountOption = (idPrefix: string) => {
    const id = `${idPrefix}-discount-filter`;

    return (
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="cursor-pointer text-sm">
          فقط کالاهای تخفیف‌دار
        </label>
        <Switch
          id={id}
          checked={discountedOnly}
          onCheckedChange={onDiscountedOnlyChange}
        />
      </div>
    );
  };

  const renderMobileFilterSections = () => (
    <div className="space-y-1 bg-white">
      <FilterSection title="دسته‌بندی">
        {renderCategoryOptions("mobile")}
      </FilterSection>

      <FilterSection title="برند">
        {renderBrandOptions("mobile")}
      </FilterSection>

      <FilterSection title="امتیاز کاربران">
        {renderRatingOptions("mobile")}
      </FilterSection>

      <FilterSection title="تخفیف">
        {renderDiscountOption("mobile")}
      </FilterSection>
    </div>
  );

  return (
    <>
      {/* MOBILE FILTER DRAWER */}
      <div className="lg:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <Button
            variant="outline"
            className="w-full gap-2 border-[#DBEAFE] bg-white text-[#2457D6] hover:bg-[#EFF6FF]"
            onClick={() => setMobileOpen(true)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            فیلترها
            {activeFiltersCount > 0 && (
              <Badge variant="secondary">{activeFiltersCount}</Badge>
            )}
          </Button>

          <SheetContent
            side="right"
            dir="rtl"
            showCloseButton={false}
            className="flex w-[min(24rem,90vw)] flex-col gap-0 overflow-hidden border-l border-zinc-200 bg-white p-0 text-[#172554] shadow-xl"
          >
            <SheetHeader className="border-b border-zinc-200 bg-white px-5 py-4 text-right">
              <div className="flex items-center justify-between">
                <SheetTitle className="text-right text-[#172554]">
                  فیلتر محصولات
                </SheetTitle>
                <SheetClose className="rounded-md p-2 transition hover:bg-[#EFF6FF] hover:text-[#2457D6]">
                  <X className="h-4 w-4" />
                </SheetClose>
              </div>
            </SheetHeader>

            <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-5 py-3">
              <span className="text-xs text-zinc-500">
                {activeFiltersCount} فیلتر فعال
              </span>
              <Button
                variant="ghost"
                size="sm"
                disabled={activeFiltersCount === 0}
                onClick={onClearFilters}
              >
                پاک کردن همه
              </Button>
            </div>

            <ScrollArea className="min-h-0 flex-1 bg-white px-5">
              {renderMobileFilterSections()}
            </ScrollArea>

            <SheetFooter className="flex-row border-t border-zinc-200 bg-white p-4">
              <Button
                variant="outline"
                className="flex-1 border-[#DBEAFE] bg-white text-[#2457D6] hover:bg-[#EFF6FF]"
                disabled={activeFiltersCount === 0}
                onClick={onClearFilters}
              >
                پاک کردن همه
              </Button>
              <SheetClose className="flex-1 rounded-md bg-[#2457D6] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#173B8F]">
                مشاهده محصولات
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      {/* DESKTOP FILTERS: VISIBLE SIDE BY SIDE, WITHOUT ACCORDIONS */}
      {/* DESKTOP FILTER SIDEBAR */}
<aside
  dir="rtl"
  className="sticky top-24 hidden h-fit w-64 shrink-0 self-start rounded-xl border border-zinc-200 bg-white p-5 text-right lg:block"
>
  <div className="mb-3 flex items-center justify-between gap-2">
    <h2 className="text-lg font-semibold">
      فیلتر محصولات
    </h2>

    {activeFiltersCount > 0 && (
      <Badge variant="secondary">
        {activeFiltersCount}
      </Badge>
    )}
  </div>

  {activeFiltersCount > 0 && (
    <Button
      variant="ghost"
      size="sm"
      className="mb-2 px-0 text-zinc-500"
      onClick={onClearFilters}
    >
      پاک کردن همه
    </Button>
  )}

  <div className="space-y-1 bg-white">
    <FilterSection title="دسته‌بندی">
      {renderCategoryOptions("desktop")}
    </FilterSection>

    <FilterSection title="برند">
      {renderBrandOptions("desktop")}
    </FilterSection>

    <FilterSection title="امتیاز کاربران">
      {renderRatingOptions("desktop")}
    </FilterSection>

    <FilterSection title="تخفیف">
      {renderDiscountOption("desktop")}
    </FilterSection>
  </div>
</aside>
    </>
  );
}
