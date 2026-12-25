export type Plan = {
  title: string;
  intro: string;
  steps: { who: string; name: string; step: string }[];
  foot: string;
};

const PLANS: { keys: string[]; plan: Plan }[] = [
  {
    keys: ["after yes", "bible", "prayer", "study", "ministry", "luke", "faith"],
    plan: {
      title: "After Yes plan",
      intro: "Yes. After Yes Bestie will have the room ready so you can teach and pray.",
      steps: [
        { who: "L", name: "Lior", step: "Pull last session notes and the follow-ups still open" },
        { who: "A", name: "After Yes Bestie", step: "Draft the prayer points or Bible study outline" },
        { who: "L", name: "Lior", step: "Put the reminder on your calendar for the right morning or Tuesday night" },
        { who: "Y", name: "You", step: "Pray over it and lead it your way" },
      ],
      foot: "Commit your work to the Lord. We will hold the details.",
    },
  },
  {
    keys: ["elevate", "women", "session", "community"],
    plan: {
      title: "Elevate Her plan",
      intro: "On it. Elevate Her Bestie is preparing Wednesday so you can just pour.",
      steps: [
        { who: "E", name: "Elevate Her Bestie", step: "Gather talking points and last week's questions" },
        { who: "E", name: "Elevate Her Bestie", step: "Draft the reminder for the women" },
        { who: "L", name: "Lior", step: "Hold 6:00 to 7:00 PM on Wednesday and flag anything that needs your yes" },
        { who: "Y", name: "You", step: "Show up and lead the room" },
      ],
      foot: "The women get you. The prep stays with us.",
    },
  },
  {
    keys: ["koil", "beauty", "enroll", "student", "class", "institute"],
    plan: {
      title: "Koil Beauty plan",
      intro: "Got it. Koil Beauty Bestie will line up the institute details.",
      steps: [
        { who: "K", name: "Koil Beauty Bestie", step: "Check enrollment, class times, and anything waiting on a reply" },
        { who: "K", name: "Koil Beauty Bestie", step: "Prep the notes for day class or night class" },
        { who: "L", name: "Lior", step: "Bring you only the decisions that need a signature or a yes" },
        { who: "Y", name: "You", step: "Teach, review, and lead the institute" },
      ],
      foot: "Monday and Wednesday stay covered. You stay the dean.",
    },
  },
  {
    keys: ["zenvori", "athletic", "order", "collab", "product"],
    plan: {
      title: "Zenvori plan",
      intro: "Zenvori Bestie is on the brand work.",
      steps: [
        { who: "Z", name: "Zenvori Bestie", step: "Pull orders, collabs, and the next content need" },
        { who: "Z", name: "Zenvori Bestie", step: "Draft the product or partnership note" },
        { who: "L", name: "Lior", step: "Queue the piece for your review" },
        { who: "Y", name: "You", step: "Approve the look and the ask" },
      ],
      foot: "The brand stays sharp. You stay the face of it.",
    },
  },
  {
    keys: ["robinson", "sponsor", "pitch", "consult", "client", "proposal"],
    plan: {
      title: "S. Robinson Group plan",
      intro: "Book Bestie will get the consulting work ready for your eyes.",
      steps: [
        { who: "B", name: "Book Bestie", step: "Find the thread or brief and summarize the ask" },
        { who: "B", name: "Book Bestie", step: "Draft the reply or talking points in your voice" },
        { who: "L", name: "Lior", step: "Add it to Top Priorities for your approval" },
        { who: "Y", name: "You", step: "Review, tweak, and send it yourself" },
      ],
      foot: "Your name is on it, so your eyes go on it first.",
    },
  },
  {
    keys: ["book", "manuscript", "chapter", "writing"],
    plan: {
      title: "Book plan",
      intro: "Book Bestie will keep the pages moving.",
      steps: [
        { who: "B", name: "Book Bestie", step: "Pull the last pages and the open notes" },
        { who: "B", name: "Book Bestie", step: "Draft the next section or the reply" },
        { who: "L", name: "Lior", step: "Hold a quiet block for your review" },
        { who: "Y", name: "You", step: "Read it and mark what stays" },
      ],
      foot: "The draft can wait on the desk. The voice stays yours.",
    },
  },
  {
    keys: ["construct", "build out", "reno", "site", "contractor"],
    plan: {
      title: "Construction plan",
      intro: "Construction Bestie will track the site so you do not have to chase it.",
      steps: [
        { who: "C", name: "Construction Bestie", step: "List open items, dates, and who owns each one" },
        { who: "C", name: "Construction Bestie", step: "Draft the follow-up or the punch list" },
        { who: "L", name: "Lior", step: "Flag only the decisions that spend money or change the date" },
        { who: "Y", name: "You", step: "Give the yes on scope and timing" },
      ],
      foot: "The site stays watched. You stay the owner.",
    },
  },
  {
    keys: ["reel", "content", "hook", "video", "caption", "instagram", "tiktok", "film"],
    plan: {
      title: "Content plan",
      intro: "Content is queued. Lior will keep the pipeline moving with the right Bestie.",
      steps: [
        { who: "L", name: "Lior", step: "Match the request to this week's reel list and hook bank" },
        { who: "A", name: "AI Academy Bestie", step: "If it is a Bestie HQ teaching reel, draft the lesson angle" },
        { who: "L", name: "Lior", step: "Put the filming block on your calendar" },
        { who: "Y", name: "You", step: "Approve the hook. That is the only thing needed from you" },
      ],
      foot: "You bring the message. We handle the rest.",
    },
  },
  {
    keys: ["module", "course", "skool", "lesson", "academy", "launch", "program", "bestie hq"],
    plan: {
      title: "Bestie HQ plan",
      intro: "AI Academy Bestie is already on Build Your Bestie.",
      steps: [
        { who: "A", name: "AI Academy Bestie", step: "Outline the lesson flow: promise, teach, do, reflect" },
        { who: "A", name: "AI Academy Bestie", step: "Draft the lesson and a worksheet" },
        { who: "L", name: "Lior", step: "Check it against the launch plan and flag gaps" },
        { who: "Y", name: "You", step: "Review the outline and add your stories" },
      ],
      foot: "One assistant per job, and this job belongs to AI Academy Bestie.",
    },
  },
];

const FALLBACK: Plan = {
  title: "Delegation plan",
  intro: "Consider it handled. Here is how the team will run it.",
  steps: [
    { who: "L", name: "Lior", step: "Break the task into steps and assign the right Bestie" },
    { who: "S", name: "Specialist Bestie", step: "Do the first draft or prep work" },
    { who: "L", name: "Lior", step: "Review the work before it reaches you" },
    { who: "Y", name: "You", step: "Give the final yes" },
  ],
  foot: "Hand it off. Go lead.",
};

export function pickPlan(text: string, assignee: string): Plan {
  const hay = `${text} ${assignee}`.toLowerCase();
  for (const entry of PLANS) {
    if (entry.keys.some((key) => hay.includes(key))) return entry.plan;
  }
  if (assignee && assignee !== "Lior") {
    return {
      ...FALLBACK,
      steps: [
        { who: "L", name: "Lior", step: `Route this to ${assignee}` },
        { who: assignee.slice(0, 1), name: assignee, step: "Do the first draft or prep work" },
        { who: "L", name: "Lior", step: "Review the work before it reaches you" },
        { who: "Y", name: "You", step: "Give the final yes" },
      ],
    };
  }
  return FALLBACK;
}
