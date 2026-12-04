# TrueNorth Community Stories

## Goal
Add a warm, editorial space on the homepage for member-approved quotes and examples, without inventing personal experiences.

## Changes
- Place a new Community Stories section after Meet Our Team and before the newsletter signup.
- Build the section from reusable structured story data, with visible reserved spaces until real stories are supplied and approved.
- Include distinct areas for member words and examples of community moments; publish no quote or anecdote without explicit permission.
- Use existing TrueNorth typography, semantic colors, reveal behavior, and responsive patterns.

## Technical details
- Add a focused `CommunityStories` component with structured story/placeholder content.
- Add scoped styles in `src/styles.css` and render the component from the homepage.
- Record the reusable structured-content pattern in `AGENTS.md`; retain the permission requirement in project memory.

## Verification
- Check the new section’s position, text, and empty-story state on desktop and mobile.
- Confirm no invented member quotes/examples appear, reduced-motion behavior remains intact, and the preview reports no errors.