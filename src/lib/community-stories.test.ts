import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { getApprovedCommunityStories, type CommunityStory } from "./community-stories";

describe("community story permissions", () => {
  it("publishes only stories with explicit approval", () => {
    const approved: CommunityStory = {
      id: "approved-quote",
      spaceId: "member-voice",
      kind: "member-quote",
      text: "A story approved by its author.",
      permissionApproved: true,
    };
    const pending: CommunityStory = {
      id: "pending-example",
      spaceId: "circle-moment",
      kind: "community-example",
      text: "A story still awaiting approval.",
      permissionApproved: false,
    };

    assert.deepEqual(
      getApprovedCommunityStories([approved, pending]).map((story) => story.id),
      ["approved-quote"],
    );
  });
});
