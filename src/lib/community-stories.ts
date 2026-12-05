export type CommunityStoryKind = "member-quote" | "community-example";

export type CommunityStorySpaceId = "member-voice" | "circle-moment" | "shared-learning";

export type CommunityStory = {
  id: string;
  spaceId: CommunityStorySpaceId;
  kind: CommunityStoryKind;
  text: string;
  byline?: string;
  permissionApproved: boolean;
};

export type CommunityStorySpace = {
  id: CommunityStorySpaceId;
  kind: CommunityStoryKind;
  number: string;
  label: string;
  title: string;
  emptyMessage: string;
};

export const communityStorySpaces: readonly CommunityStorySpace[] = [
  {
    id: "member-voice",
    kind: "member-quote",
    number: "01",
    label: "Member voice",
    title: "A member’s words, her way.",
    emptyMessage: "Reserved for a quote a member has approved, in the words she chooses.",
  },
  {
    id: "circle-moment",
    kind: "community-example",
    number: "02",
    label: "Community moment",
    title: "A moment from a circle.",
    emptyMessage: "Reserved for a real example shared with approval by the person who lived it.",
  },
  {
    id: "shared-learning",
    kind: "community-example",
    number: "03",
    label: "Shared learning",
    title: "Learning, passed along.",
    emptyMessage: "Reserved for a real example a member has chosen to share.",
  },
];

export const communityStories: readonly CommunityStory[] = [];

export function getApprovedCommunityStories(stories: readonly CommunityStory[]): CommunityStory[] {
  return stories.filter((story) => story.permissionApproved === true);
}
