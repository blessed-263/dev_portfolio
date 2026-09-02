import type { LanguageHubId } from "../data/languageHubs";
import { IconBadge } from "./IconBadge";

/** Language hub badge — delegates to IconBadge. */
export function LanguageLogo({
  id,
  size = 64,
  className,
}: {
  id: LanguageHubId | string;
  size?: number;
  className?: string;
}) {
  return <IconBadge id={id} size={size} className={className} />;
}
