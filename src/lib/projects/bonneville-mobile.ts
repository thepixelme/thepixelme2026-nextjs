import type { Project } from "./types";

export const bonnevilleMobile: Project = {
  id: "bonneville-mobile",
  title: "Bonneville News & Sports Mobile",
  tags: ["React Native", "TypeScript", "App"],
  orientation: "portrait",
  screenshots: [
    {
      src: "/bonneville-mobile/screenshot-home.jpg",
      alt: "Seattle Sports home screen with the brand switcher and notification bell, content-type tabs (All / News / Podcasts / Contests / Videos), a Live/Schedule section with the live show playing, a Featured Videos row, and the floating Home / Videos / Connect / Explore / My tab bar",
    },
    {
      src: "/bonneville-mobile/screenshot-explore.jpg",
      alt: "Explore screen on the For you tab, with a grid of followable teams (Seahawks, Mariners, WSU Cougars, UW Huskies, Kraken, Sounders, Storm, Gonzaga) showing which are followed, above per-team news rows",
    },
    {
      src: "/bonneville-mobile/screenshot-connect.jpg",
      alt: "Connect screen offering three ways to reach the studio (text the studio line, record a voice message up to 60 seconds, or write a note) above a Live Chat card for Mariners at Seahawks with a Pick Your Side button",
    },
    {
      src: "/bonneville-mobile/screenshot-my.jpg",
      alt: "My screen with the account row, a Rewards card showing points and tier with progress to the next one, and the user's followed teams below",
    },
    {
      src: "/bonneville-mobile/screenshot-profile.jpg",
      alt: "Profile sheet with My Interests (Following, Notifications, Email Newsletters) and My App Settings, including an appearance picker for System, Light and Dark",
    },
    {
      src: "/bonneville-mobile/screenshot-newsletters.jpg",
      alt: "Email Newsletters screen listing the brand's newsletters with a toggle each, so a user subscribes from inside the app",
    },
    {
      src: "/bonneville-mobile/screenshot-team-following.jpg",
      alt: "Seattle Sounders team page in the team's own colours, with a Following button and the confirmation that Seattle Sounders alerts are on, above the team's news",
    },
    {
      src: "/bonneville-mobile/screenshot-follow-team.jpg",
      alt: "Manage sheet over a followed team page, showing device notification state, a per-team alerts toggle, a team email-newsletter toggle, and an Unfollow action",
    },
    {
      src: "/bonneville-mobile/screenshot-inbox.jpg",
      alt: "Inbox sheet with All and Unread filters, a sponsored game-day offer at the top, today's Daily Briefing card summarising Seahawks, Mariners and Huskies stories, and yesterday's messages grouped below",
    },
    {
      src: "/bonneville-mobile/screenshot-daily-briefing.jpg",
      alt: "Daily Briefing reader: a dated digest of the stories published since the previous briefing, each numbered and tagged with its team, with a summary and a Read the story link",
    },
    {
      src: "/bonneville-mobile/screenshot-mini-player.jpg",
      alt: "Mini player docked above the tab bar while a live show plays, so playback follows the user around the app",
    },
    {
      src: "/bonneville-mobile/screenshot-livestream-player.jpg",
      alt: "Full-screen player on a live video stream, with a LIVE badge, a Video/Audio output toggle, an Auto 1080p quality control, a pause button, and the newest live-chat message along the bottom",
    },
    {
      src: "/bonneville-mobile/screenshot-audio-player.jpg",
      alt: "The same player switched to Audio, showing the show's cover art, a LIVE badge, the Video/Audio toggle, and the newest live-chat message. The same chat follows an audio-only listener",
    },
    {
      src: "/bonneville-mobile/screenshot-live-chat.jpg",
      alt: "Live Chat docked under a video livestream, with a watching count, fan messages with coloured avatar initials, and a composer with an emoji button",
    },
    {
      src: "/bonneville-mobile/screenshot-live-chat-pick-your-side.jpg",
      alt: "Game-day chat for Mariners at Seahawks with a Pick your side card offering Mariners, Seahawks or Just Watching, and messages tagged with each fan's team as reactions fly over them",
    },
    {
      src: "/bonneville-mobile/screenshot-live-chat-poll.jpg",
      alt: "A 'Who scores next?' prediction poll pinned above the game-day chat with Mariners and Seahawks options, team-tagged messages below, and a team Cheer button beside the composer",
    },
    {
      src: "/bonneville-mobile/screenshot-live-chat-reactions.jpg",
      alt: "Game-day chat after voting closed, with an inline 'Touchdown, Seahawks 7-3' scoring divider, team-tagged messages, and a burst of emoji reactions from other fans",
    },
    {
      src: "/bonneville-mobile/screenshot-live-chat-score-tab.jpg",
      alt: "Score tab of the game-day chat showing Fans in this chat split 67% Mariners to 33% Seahawks with an Invite Fans button, and the finished 'Who scores next?' poll with its result",
    },
  ],
  summary:
    "A shared React Native platform for live video and audio, podcasts, and articles, behind nine Bonneville news and sports apps in five U.S. markets: KIRO Newsradio, KSL Newsradio, KTAR News, Arizona Sports, Sactown Sports, KSL Sports, Seattle Red, Seattle Sports, and Denver Sports.",
  description:
    "As Director of Product, I led product and engineering, set the architecture, and shipped the apps with a small developer team.",
  role: "Director of Product, leading product and engineering with a small developer team",
  stack: [
    "Expo 54",
    "React Native 0.81",
    "TypeScript 5.9",
    "Zustand",
    "TanStack Query",
    "Expo Router 6",
    "Reanimated 4",
    "react-native-video 7",
    "Braze 20",
    "Firebase 24",
    "AWS Cognito + DynamoDB",
    "Swift",
    "Kotlin",
  ],
  status:
    "Live in production. Nine apps on the App Store and Google Play, with game-day team chat, live predictions, and the in-app inbox all shipped to users. Still under active development.",
  problem:
    "Bonneville needed nine branded apps without nine separate products to maintain. The answer was a shared platform: each brand's identity lives in config, while feeds, playback, accounts, loyalty, and messaging stay common. New features ship once and land everywhere. The same shape made the game-day work cheap to add later: fan sides, live predictions, and in-chat scoring were built once and switched on across the sports markets together.",
  highlights: [
    {
      title: "One codebase, nine store listings",
      body: "Each brand's config defines the logo, colors, app icon, push credentials, stream IDs, and market-specific labels. The build turns that map into separate App Store and Google Play submissions. Each audience gets an app that feels local; the team gets one product to improve.",
    },
    {
      title: "Team chat: fans pick a side and go at it",
      body: "Every live stream carries a chat, and on game day that chat takes sides. A fan picks one of the two teams, or Just Watching, and from then on every message they send carries that team's badge, so the room reads as two sets of fans instead of one flat feed. The Cheer button throws their team's reaction across the screen, and a score tab shows how the room is split, 67% to 33%, with a button to pull more of your own fans in.",
    },
    {
      title: "Predictions the game settles",
      body: "Mid-game the chat pins a question (who scores next) and the room votes. Voting closes on its own, the scoring play drops into the conversation as a divider reading 'Touchdown, Seahawks 7-3', and the poll comes back resolved against what actually happened, next to the live scoreboard and the fan split on the score tab.",
    },
    {
      title: "Following a team is the notification setting",
      body: "The same sheet that follows a team turns its push alerts on or off and subscribes to its email newsletter, so a fan tunes the noise in the same place they chose the team. What the brand sends then collects in an inbox inside the app: a daily briefing with the stories published since the previous one, plus sponsored messages. A notification missed on the lock screen is still waiting there later.",
    },
    {
      title: "CarPlay, built native because React Native had no good path",
      body: "CarPlay was one of the hardest parts of the project. There was no React Native package that handled the experience well enough for a production app streaming live audio, so I built the missing layer in Swift and Kotlin. The result is a proper in-car listening experience tied into the same playback system as the phone app.",
    },
    {
      title: "Custom pre-roll ads tied into playback",
      body: "Pre-roll ads also needed more control than the available libraries could give us. I built a native module that handles the ad lifecycle and plugs directly into the shared audio/video player, which made monetized playback reliable across live streams, podcasts, and video.",
    },
    {
      title: "No dead air after the ad",
      body: "People will sit through a pre-roll ad, but not through a spinner once it finishes. While the ad plays, the native module tells the main player to fetch and buffer the real stream in parallel. When the ad ends, playback hands off immediately.",
    },
    {
      title: "Cloud writes kept deliberately small",
      body: "Progress, loyalty, saves, and preferences all touch the database, so tiny choices become real operating cost at audience scale. We set a clear rule: keep each save under one kilobyte, skip unchanged writes, and batch quick edits. Steady state is about 80 bytes every two minutes per user.",
    },
  ],
  learnings: [
    {
      lead: "A stream is one-way until the audience can answer back.",
      body: "Playback was the product for a long time. Letting fans take a side turned the chat from a comment box into something with stakes, and the roadmap changed with it. We started planning around what a fan does during a show, not only what they watch or hear.",
    },
    {
      lead: "Product and architecture have to agree early.",
      body: "The biggest decision was not a screen or a framework. It was choosing one shared platform instead of nine parallel apps, and making the roadmap fit that shape from day one.",
    },
    {
      lead: "Sometimes the right abstraction is native.",
      body: "React Native carried most of the product, but revenue-critical playback and in-car listening needed platform code. Drawing that line clearly kept the app fast without fighting the framework.",
    },
    {
      lead: "Cost control belongs in code review.",
      body: "The cloud bill is shaped by everyday implementation details. A simple write-size rule gave reviewers something measurable to enforce before usage scaled.",
    },
  ],
};
