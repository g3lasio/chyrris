import { AppProductPage } from "@/components/AppProductPage";
import { useLocale } from "@/i18n/locale";
import { owlfencContent } from "@/content/apps/owlfenc";

export default function OwlFenc() {
  const { locale } = useLocale();
  return (
    <AppProductPage path="/owl-fenc" productKey="owl-fenc" overview={owlfencContent.overview[locale]} />
  );
}
