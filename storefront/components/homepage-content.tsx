"use client";

import { Fragment, type ReactNode } from "react";
import { useCMS } from "@/components/cms-provider";
import { CustomerFeedbackSection } from "@/components/customer-feedback-section";
import {
  DynamicCustomSections, DynamicHeroSection, DynamicLaunchListSection,
  DynamicNatureSection, DynamicProblemSection, DynamicWhyZuceroSection,
} from "@/components/dynamic-home-sections";
import { HomepageSpotlights } from "@/components/homepage-spotlights";
import { HeritageSection } from "@/components/heritage-sections";
import { LocationConsent } from "@/components/location-consent";
import { SiteFooter } from "@/components/site-footer";
import { StoreHeader } from "@/components/store-header";
import { StoryCarousel } from "@/components/story-carousel";
import { orderedHomepageSections, type HomepageSection } from "@/lib/site-content";

export function HomepageContent() {
  const { config } = useCMS();
  const entries = orderedHomepageSections(config.homepageSections).filter(({ enabled }) => enabled);
  const heroFirst = entries[0]?.id === "hero";
  const content: Record<HomepageSection, ReactNode> = {
    hero: <DynamicHeroSection withHeader={heroFirst} />,
    storyCarousel: <StoryCarousel />,
    problem: <DynamicProblemSection />,
    nature: <DynamicNatureSection />,
    craft: <HeritageSection section="craft" />,
    spotlights: <HomepageSpotlights />,
    collection: <HeritageSection section="collection" />,
    philosophy: <HeritageSection section="philosophy" />,
    slowSweetness: <HeritageSection section="slowSweetness" />,
    founder: <HeritageSection section="founder" />,
    rituals: <HeritageSection section="rituals" />,
    journal: <HeritageSection section="journal" />,
    customSections: <DynamicCustomSections />,
    whyZucero: <DynamicWhyZuceroSection />,
    reviews: <CustomerFeedbackSection />,
    launchList: <DynamicLaunchListSection />,
  };
  return <main className="home-page">
    {!heroFirst && <StoreHeader />}
    {entries.map(({ id }) => <Fragment key={id}>{content[id]}</Fragment>)}
    <SiteFooter />
    <LocationConsent />
  </main>;
}
