import { AppProductPage } from "@/components/AppProductPage";
import { useLocale } from "@/i18n/locale";
import { mervinContent } from "@/content/apps/mervin";

export default function MervinAI() {
  const { locale } = useLocale();
  return (
    <AppProductPage path="/mervin-ai" productKey="mervin-ai" overview={mervinContent.overview[locale]} />
  );
}
