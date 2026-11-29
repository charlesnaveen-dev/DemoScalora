import {
  AppEditorialScene,
  WebsiteEditorialScene,
} from './illustrations/BuildIllustrations';
import {
  AutomationEditorialScene,
  SoftwareEditorialScene,
} from './illustrations/SystemsIllustrations';
import {
  AiEditorialScene,
  GrowthEditorialScene,
} from './illustrations/AiGrowthIllustrations';

const SERVICE_ILLUSTRATIONS = {
  web: WebsiteEditorialScene,
  app: AppEditorialScene,
  software: SoftwareEditorialScene,
  automation: AutomationEditorialScene,
  ai: AiEditorialScene,
  growth: GrowthEditorialScene,
};

/**
 * Renders one bespoke hand-drawn editorial illustration per service route
 * directly on Section 03's dark stage (no card chrome, bar, or step swapper).
 */
export default function ServiceProblemVisual({ visualType = 'web' }) {
  const IllustrationComponent =
    SERVICE_ILLUSTRATIONS[visualType] || SERVICE_ILLUSTRATIONS.web;

  return (
    <div className="sd-illustration" data-editorial-illustration={visualType}>
      <IllustrationComponent />
    </div>
  );
}
