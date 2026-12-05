import { Compass, Quote } from "lucide-react";

import {
  communityStories,
  communityStorySpaces,
  getApprovedCommunityStories,
  type CommunityStory,
  type CommunityStorySpace,
} from "@/lib/community-stories";

function StorySpace({
  space,
  story,
}: {
  space: CommunityStorySpace;
  story: CommunityStory | undefined;
}) {
  const Mark = space.kind === "member-quote" ? Quote : Compass;

  return (
    <article className={`community-story-space community-story-space--${space.id}`}>
      <div>
        <p className="community-story-kicker">
          {space.number} / {space.label}
        </p>
        <Mark className="community-story-mark" strokeWidth={1.2} aria-hidden="true" />
        <h3>{space.title}</h3>
        {story ? (
          space.kind === "member-quote" ? (
            <blockquote className="community-story-copy">“{story.text}”</blockquote>
          ) : (
            <p className="community-story-copy">{story.text}</p>
          )
        ) : (
          <p className="community-story-empty">{space.emptyMessage}</p>
        )}
      </div>
      <div className="community-story-byline">
        <span>{story ? "Shared with permission" : "Story space reserved"}</span>
        {story?.byline ? <span>{story.byline}</span> : null}
      </div>
    </article>
  );
}

function CommunityStories() {
  const approvedStories = getApprovedCommunityStories(communityStories);

  return (
    <section
      id="stories"
      className="community-stories-section px-5 py-28 md:px-10 md:py-40"
      aria-labelledby="community-stories-title"
    >
      <div className="mx-auto max-w-6xl">
        <header className="story-reveal community-stories-intro" data-story-reveal>
          <p className="community-stories-eyebrow">05 / Community stories</p>
          <div>
            <h2
              id="community-stories-title"
              className="font-display text-5xl leading-[1.04] sm:text-7xl"
            >
              A place for the words
              <br />
              <em>we share with care.</em>
            </h2>
            <p className="community-stories-lede">
              Member voices and real examples belong here only when the people behind them are ready
              to share.
            </p>
          </div>
        </header>

        <div className="story-reveal community-stories-grid" data-story-reveal>
          {communityStorySpaces.map((space) => {
            const story = approvedStories.find(
              (entry) => entry.spaceId === space.id && entry.kind === space.kind,
            );

            return <StorySpace key={space.id} space={space} story={story} />;
          })}
        </div>

        <p className="story-reveal community-stories-permission" data-story-reveal>
          Every story stays in the member’s hands. We share only what she has approved.
        </p>
      </div>
    </section>
  );
}

export { CommunityStories, StorySpace };
