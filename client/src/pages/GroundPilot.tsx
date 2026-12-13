import { AppProductPage } from "@/components/AppProductPage";
import { useLocale } from "@/i18n/locale";
import { groundpilotContent } from "@/content/apps/groundpilot";

export default function GroundPilot() {
  const { locale } = useLocale();
  return (
    <AppProductPage
      path="/groundpilot"
      productKey="groundpilot"
      overview={groundpilotContent.overview[locale]}
    />
  );
}
