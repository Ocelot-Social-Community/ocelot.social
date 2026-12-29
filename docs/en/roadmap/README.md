---
home: false
article: false
sidebar: false
lang: en-US
title: Roadmap
description: The ocelot.social roadmap shows the most important planned features and the current development status.
---

Here you can see the most important planned features and the current development progress of *ocelot.social*.

<!-- markdownlint-disable MD033 -->
<RoadmapProgress
  label-done="Done"
  label-in-progress="In Progress"
  label-planned="Planned"
  label-previously-completed="Previously completed …"
  label-more-planned="… and more planned"
  label-in-crowdfunding="in the crowdfunding campaign"
  label-crowdfunding="crowdfunding campaign"
  label-to-crowdfunding="To the campaign"
  label-funded-by-crowdfunding="funded by crowdfunding"
  label-to-release="Release notes"
  :visible-done="4"
  :visible-planned="4"
  :done-step="4"
  :planned-step="4"
  :items="[
    { id: 0, title: 'Improved Notifications', description: 'More notification types and enhanced notification features for a better user experience.', status: 'done', issues: [] },
    { id: 1, title: 'Pinned Posts in Groups', description: 'Important posts can be pinned to the top of groups so they stay visible.', status: 'done', issues: [6233], crowdfunding: 'pinned-posts-in-groups', release: '2026-02-15-release-3-14-1-pi' },
    { id: 2, title: 'Group Chat', description: 'Chat rooms for groups so members can communicate with each other in real time.', status: 'done', issues: [], crowdfunding: 'chat-for-groups', release: '2026-05-06-release-3-16-chatty-cat' },
    { id: 10, title: 'Roles & Permissions', description: 'A network-wide role and permission system so communities can finely control who may use which features.', status: 'done', issues: [], release: '2026-06-26-release-3-17-live-cat' },
    { id: 11, title: 'Branding System', description: 'Custom brandings as packages, letting operators adjust their network logo, colors, texts, and more.', status: 'done', issues: [], release: '2026-08-03-release-3-18-0' },
    { id: 12, title: 'Group Roles & Rights', description: 'Every group gets its own roles with fine-grained rights, configured from network templates, deciding who can find, read, join, or post in a group.', status: 'done', issues: [], release: '2026-10-13-release-3-21' },
    { id: 16, title: 'Group Moderation', description: 'Group admins can manage and moderate members, with their own rights instead of network-wide rules.', status: 'done', issues: [7702], release: '2026-10-13-release-3-21' },
    { id: 13, title: 'Video Call Participant List', description: 'A list of everyone in a call, with moderation: show someone large, open their profile, mute them, or hand over moderation.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 14, title: 'Call Chat', description: 'Every video call gets its own chat room, independent of the group chat.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 15, title: 'Chat Drafts', description: 'Every chat keeps the draft message you started until you send it.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 17, title: 'Video Tile Options', description: 'Every tile in a call can be enlarged, shrunk, or hidden just for you; your own or someone else\u0027s camera can be mirrored.', status: 'done', issues: [11637] },
    { id: 9, title: 'Professionalize Video Calls', description: 'More moderation tools and convenience features for video calls, such as raising a hand, reactions, a waiting room, and locking a call.', status: 'in-progress', issues: [10840] },
    { id: 7, title: 'Post Visibility & Drafts', description: 'Save posts as drafts and control the visibility of individual posts.', status: 'in-progress', issues: [2198, 4965], crowdfunding: 'public-content' },
    { id: 3, title: 'Improve Events', description: 'Enhanced event features such as attendee lists, calendar integration, and reminders.', status: 'planned', issues: [] },
    { id: 4, title: 'SSO / LDAP / SAML', description: 'Single sign-on integration for organizations with existing user management.', status: 'planned', issues: [3200] },
    { id: 5, title: 'Push Notifications', description: 'Instant notifications on your device for new posts, comments, or messages.', status: 'planned', issues: [4327] },
    { id: 6, title: 'Group Deletion', description: 'Groups can be fully deleted, including all their content.', status: 'in-progress', issues: [5388] },
    { id: 8, title: 'Vue 2 → Vue 3 Migration', description: 'Migration of the frontend to Vue 3 for better performance and future-proofing.', status: 'in-progress', issues: [6384, 6682, 6683, 6685, 6951, 6684, 6686] },
    { id: 18, title: 'Apprise for Extended Notifications', description: 'Posts and notifications can be forwarded via Apprise to external platforms such as Telegram or WhatsApp.', status: 'planned', issues: [6541] },
    { id: 19, title: 'Federation Between Ocelot Networks', description: 'Ocelot networks can connect with each other and with other platforms via ActivityPub.', status: 'planned', issues: [6852] },
    { id: 20, title: 'Offer & Demand Post Types', description: 'New post types for publishing offers and requests in a group or across the network.', status: 'planned', issues: [11740] },
  ]"
/>
<!-- markdownlint-enable MD033 -->

Want to support a feature or contribute? [Get involved!](/en/contribute/)
