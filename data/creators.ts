export type Creator = {
  rank: number;
  slug: string;
  name: string;
  subscribers: string;
  views: string;
  uploads: string;
  country: string;
  category: string;
  joined: string;
  accent: string;
  initials: string;
  icon: string;
  description: string;
  story: { label: string; text: string }[];
  timeline: { year: string; title: string; text: string }[];
  facts: string[];
  sources: { label: string; url: string }[];
};

// Subscriber totals are rounded public snapshots, checked July 2026. They change continually.
export const rankings = [
  ["MrBeast", "500M", "Entertainment", "United States"], ["T-Series", "310M", "Music", "India"],
  ["Cocomelon - Nursery Rhymes", "200M", "Education", "United States"], ["SET India", "189M", "Entertainment", "India"],
  ["Vlad and Niki", "150M", "Entertainment", "United States"], ["Kids Diana Show", "140M", "Entertainment", "United States"],
  ["Like Nastya", "130M", "Entertainment", "United States"], ["Stokes Twins", "130M", "Entertainment", "United States"],
  ["Zee Music Company", "125M", "Music", "India"], ["WWE", "115M", "Sports", "United States"],
  ["PewDiePie", "110M", "Gaming", "Sweden"], ["Goldmines", "108M", "Film", "India"],
  ["Sony SAB", "104M", "Entertainment", "India"], ["Alan Chikin Chow", "100M", "Entertainment", "United States"],
  ["BLACKPINK", "98M", "Music", "South Korea"], ["ChuChu TV", "96M", "Education", "India"],
  ["BANGTANTV", "82M", "Music", "South Korea"], ["Zee TV", "82M", "Entertainment", "India"],
  ["A4", "79M", "Entertainment", "Belarus"], ["5-Minute Crafts", "81M", "How-to", "Cyprus"],
  ["Pinkfong", "80M", "Education", "South Korea"], ["Justin Bieber", "76M", "Music", "Canada"],
  ["HYBE LABELS", "76M", "Music", "South Korea"], ["Toys and Colors", "75M", "Entertainment", "United States"],
  ["Tips Official", "74M", "Music", "India"],
] as const;

const commonSources = [
  { label: "YouTube", url: "https://www.youtube.com/" },
  { label: "Social Blade rankings", url: "https://socialblade.com/youtube/top" },
];

export const creators: Creator[] = [
  {
    rank: 1, slug: "mrbeast", name: "MrBeast", subscribers: "500M", views: "100B+", uploads: "900+", country: "United States", category: "Challenges & philanthropy", joined: "Feb 2012", accent: "#ef4444", initials: "MB", icon: "/channel-icons/mrbeast.png",
    description: "Jimmy Donaldson turned tightly structured, high-stakes challenges into one of YouTube’s defining entertainment formats.",
    story: [{ label: "Origin", text: "Donaldson began uploading as a teenager in 2012, experimenting with gaming, commentary and YouTube analysis." }, { label: "Breakthrough", text: "His 2017 endurance video counting to 100,000 demonstrated the extreme-concept format that became his signature." }, { label: "Scale", text: "Large-scale competitions, reinvestment in production and globally legible ideas helped the channel travel across audiences." }, { label: "Impact", text: "MrBeast’s high-retention pacing and event-scale productions reset expectations for mainstream creator entertainment." }],
    timeline: [{ year: "2012", title: "Channel created", text: "Jimmy Donaldson begins uploading on YouTube." }, { year: "2017", title: "A viral endurance idea", text: "Counting-to-100,000 video gains wide attention." }, { year: "2022", title: "Individual record", text: "Becomes the most-subscribed individual creator." }, { year: "2024", title: "Platform lead", text: "Surpasses T-Series as YouTube’s most-subscribed channel." }, { year: "2026", title: "500M milestone", text: "YouTube marks the channel reaching 500 million subscribers." }],
    facts: ["Guinness World Records recognized the channel as most subscribed on YouTube at 269 million in June 2024.", "His video $456,000 Squid Game In Real Life! is among the channel’s defining large-format productions.", "The channel’s main format combines competitions, elaborate builds and philanthropy."],
    sources: [...commonSources, { label: "YouTube: 500M milestone", url: "https://blog.youtube/creator-and-artist-stories/mrbeast-500-million-youtube-subscribers/" }, { label: "Guinness World Records", url: "https://www.guinnessworldrecords.com/world-records/most-subscribers-on-youtube" }],
  },
  {
    rank: 2, slug: "t-series", name: "T-Series", subscribers: "310M", views: "300B+", uploads: "23K+", country: "India", category: "Music & film", joined: "Mar 2006", accent: "#dc2626", initials: "T", icon: "/channel-icons/t-series.png",
    description: "India’s T-Series built a global audience by making a vast catalog of Hindi music and film entertainment instantly accessible.",
    story: [{ label: "Origin", text: "T-Series is an Indian music label and film production company founded by Gulshan Kumar." }, { label: "Digital shift", text: "Its official channel brought music videos, film songs and catalog releases to a worldwide YouTube audience." }, { label: "Breakthrough", text: "India’s growing internet audience and a constant flow of new releases powered exceptional scale." }, { label: "Impact", text: "The channel demonstrated how music labels could treat YouTube as a primary global distribution platform." }],
    timeline: [{ year: "2006", title: "Channel created", text: "T-Series joins YouTube." }, { year: "2017", title: "100M subscribers", text: "One of the first channels to reach the milestone." }, { year: "2019", title: "No. 1 channel", text: "T-Series takes the most-subscribed position." }, { year: "2024", title: "A historic handoff", text: "MrBeast overtakes T-Series in the subscriber rankings." }],
    facts: ["T-Series was founded by Gulshan Kumar in 1983.", "The channel was the most-subscribed on YouTube from 2019 until June 2024.", "Its library spans music videos, film clips and devotional music."], sources: [...commonSources, { label: "T-Series official", url: "https://www.tseries.com/" }, { label: "Britannica: T-Series", url: "https://www.britannica.com/topic/T-Series" }],
  },
  {
    rank: 3, slug: "cocomelon", name: "Cocomelon", subscribers: "200M", views: "200B+", uploads: "1.3K+", country: "United States", category: "Children’s education", joined: "Sep 2006", accent: "#0ea5e9", initials: "CC", icon: "/channel-icons/cocomelon.png",
    description: "Cocomelon pairs nursery rhymes with colorful 3D animation, building one of YouTube’s largest family audiences.",
    story: [{ label: "Origin", text: "The channel began as ThatsMEonTV in 2006 and later became ABCkidTV before adopting the Cocomelon name." }, { label: "Format", text: "Simple, repeatable songs and everyday preschool scenarios create an accessible early-learning experience." }, { label: "Growth", text: "Reliable publishing and multilingual distribution helped the brand reach homes around the world." }, { label: "Impact", text: "Cocomelon helped define the scale of children’s programming on digital platforms." }],
    timeline: [{ year: "2006", title: "Channel created", text: "The channel starts as ThatsMEonTV." }, { year: "2013", title: "ABCkidTV era", text: "The preschool-focused identity takes shape." }, { year: "2018", title: "Cocomelon brand", text: "The channel adopts the name Cocomelon." }, { year: "2021", title: "Global expansion", text: "The brand expands into streaming and consumer products." }],
    facts: ["Cocomelon began in 2006 under a different name.", "The channel centers on nursery rhymes and early-learning themes.", "Cocomelon is operated by Moonbug Entertainment."], sources: [...commonSources, { label: "Cocomelon: About", url: "https://www.cocomelon.com/about" }, { label: "Moonbug Entertainment", url: "https://moonbug.com/" }],
  },
  {
    rank: 4, slug: "set-india", name: "SET India", subscribers: "189M", views: "180B+", uploads: "170K+", country: "India", category: "Television & entertainment", joined: "Sep 2006", accent: "#f59e0b", initials: "SET", icon: "/channel-icons/set-india.png",
    description: "Sony Entertainment Television India transformed television clips, serials and shows into a prolific digital destination.",
    story: [{ label: "Origin", text: "SET India is the official YouTube presence for Sony Entertainment Television’s Hindi-language programming." }, { label: "Digital library", text: "The channel brings episodes, clips and promotional material from an extensive TV catalog to YouTube." }, { label: "Growth", text: "Frequent uploads and established series make the channel a familiar destination for television audiences." }, { label: "Impact", text: "Its scale shows how broadcast brands can build durable direct relationships with viewers online." }],
    timeline: [{ year: "2006", title: "Channel created", text: "SET India establishes its YouTube channel." }, { year: "2019", title: "100M subscribers", text: "The channel passes a major platform milestone." }, { year: "2024", title: "Top-five standing", text: "SET India remains one of YouTube’s largest channels." }],
    facts: ["SET India is associated with Sony Pictures Networks India.", "The channel distributes Hindi television entertainment.", "Its catalog includes clips and full programming from Sony Entertainment Television."], sources: [...commonSources, { label: "SET India on YouTube", url: "https://www.youtube.com/@SETIndia" }, { label: "Sony Pictures Networks India", url: "https://www.sonypicturesnetworks.com/" }],
  },
  {
    rank: 5, slug: "vlad-and-niki", name: "Vlad and Niki", subscribers: "150M", views: "120B+", uploads: "900+", country: "United States", category: "Family entertainment", joined: "Apr 2018", accent: "#8b5cf6", initials: "V&N", icon: "/channel-icons/vlad-and-niki.png",
    description: "Brothers Vlad and Niki built a globally distributed family-entertainment brand around imaginative play and adventure.",
    story: [{ label: "Origin", text: "The family launched the channel in 2018 with play-focused videos starring brothers Vlad and Niki." }, { label: "Format", text: "Colorful, visual storytelling makes the videos easy to follow across languages." }, { label: "Growth", text: "The brand expanded through dubbed channels, licensing and a steady library of family-friendly stories." }, { label: "Impact", text: "Vlad and Niki illustrate how creator-led children’s entertainment can become a global media brand." }],
    timeline: [{ year: "2018", title: "Channel created", text: "Vlad and Niki begin publishing play and adventure videos." }, { year: "2020", title: "International expansion", text: "The brand grows through multilingual channels and licensing." }, { year: "2023", title: "100M milestone", text: "The main channel passes 100 million subscribers." }, { year: "Today", title: "Global family brand", text: "Videos and products reach audiences in many languages." }],
    facts: ["Vlad and Niki features brothers Vladislav and Nikita Vashketov.", "The main channel launched in 2018.", "The brand produces content in multiple languages."], sources: [...commonSources, { label: "Vlad & Niki official", url: "https://vladandniki.com/" }, { label: "Vlad and Niki on YouTube", url: "https://www.youtube.com/@VladandNiki" }],
  },
];

export const algorithmCreators = [
  ["PewDiePie", "Gaming", "Let’s Play commentary and the PewDiePie vs T-Series era made creator fandom a defining force on the platform.", "/channel-icons/pewdiepie.png"],
  ["MrBeast", "Retention", "High-concept titles, immediate hooks and escalating stakes became a reference point for large-scale YouTube production.", "/channel-icons/mrbeast-influence.png"],
  ["Casey Neistat", "Vlogging", "His daily vlog era helped establish cinematic, personality-led storytelling as a YouTube genre.", "/channel-icons/caseyneistat.png"],
  ["Ryan Trahan", "Series", "Connected, low-friction challenge episodes demonstrate the power of a clear narrative premise.", "/channel-icons/ryantrahan.png"],
  ["Dream", "Gaming", "Minecraft speedrun and multiplayer storytelling created a fast-moving, highly participatory fandom.", "/channel-icons/dream.png"],
  ["Markiplier", "Community", "Long-form gaming commentary and charity livestreams built an enduring audience relationship.", "/channel-icons/markiplier.png"],
  ["VanossGaming", "Collaboration", "Group gaming videos helped normalize the collaborative, personality-driven gaming format.", "/channel-icons/vanossgaming.png"],
  ["Dude Perfect", "Sports", "Trick-shot videos showed how repeatable, highly shareable formats could create a family entertainment brand.", "/channel-icons/dudeperfect.png"],
] as const;

export const getCreator = (slug: string) => creators.find((creator) => creator.slug === slug);
