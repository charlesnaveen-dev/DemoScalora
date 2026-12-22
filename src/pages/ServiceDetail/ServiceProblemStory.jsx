import { useCallback } from 'react';
import CinematicStoryStage from './storytelling/CinematicStoryStage';
import { STORYTELLING_SCENARIOS } from './storytelling/storytellingData';
import {
  WebDevelopmentScene,
  buildWebDevelopmentTimeline,
} from './storytelling/scenes/WebDevelopmentScene';
import {
  AppDevelopmentScene,
  buildAppDevelopmentTimeline,
} from './storytelling/scenes/AppDevelopmentScene';
import {
  SoftwareDevelopmentScene,
  buildSoftwareDevelopmentTimeline,
} from './storytelling/scenes/SoftwareDevelopmentScene';
import {
  BusinessAutomationScene,
  buildBusinessAutomationTimeline,
} from './storytelling/scenes/BusinessAutomationScene';
import {
  AiSolutionsScene,
  buildAiSolutionsTimeline,
} from './storytelling/scenes/AiSolutionsScene';
import {
  DigitalGrowthScene,
  buildDigitalGrowthTimeline,
} from './storytelling/scenes/DigitalGrowthScene';

const SCENE_REGISTRY = {
  'web-development': {
    Component: WebDevelopmentScene,
    buildTimeline: buildWebDevelopmentTimeline,
  },
  'application-development': {
    Component: AppDevelopmentScene,
    buildTimeline: buildAppDevelopmentTimeline,
  },
  'software-development': {
    Component: SoftwareDevelopmentScene,
    buildTimeline: buildSoftwareDevelopmentTimeline,
  },
  'business-automation': {
    Component: BusinessAutomationScene,
    buildTimeline: buildBusinessAutomationTimeline,
  },
  'ai-solutions': {
    Component: AiSolutionsScene,
    buildTimeline: buildAiSolutionsTimeline,
  },
  'digital-growth': {
    Component: DigitalGrowthScene,
    buildTimeline: buildDigitalGrowthTimeline,
  },
};

/**
 * Section 02 — Cinematic Business Problem Storytelling.
 * Replaces the previous cartoon illustration scrollytelling with a directed,
 * bespoke motion-design sequence for each of the six Scalarow service pages.
 */
export default function ServiceProblemStory({ serviceSlug }) {
  const scenario = STORYTELLING_SCENARIOS[serviceSlug] || STORYTELLING_SCENARIOS['web-development'];
  const entry = SCENE_REGISTRY[serviceSlug] || SCENE_REGISTRY['web-development'];
  const SceneComponent = entry.Component;

  const renderScene = useCallback(
    (props) => <SceneComponent {...props} />,
    [SceneComponent]
  );

  return (
    <CinematicStoryStage
      scenario={scenario}
      buildTimeline={entry.buildTimeline}
      renderScene={renderScene}
    />
  );
}
