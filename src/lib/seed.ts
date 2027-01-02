import { nid } from "./ids";
import { atlantaDateKey, atlantaWeekday } from "./time";
import type { BestieState, BusinessTask, ScheduleItem, TaskPriority, TeamItem, TeamMember } from "./types";

function item(time: string, start: string, title: string, detail: string, tag: string): ScheduleItem {
  return { id: nid("sch"), time, start, title, detail, tag };
}

export const SUNDAY_BRIEFING_KEY = "2026-12-27";
export const MONDAY_BRIEFING_KEY = "2026-12-28";
export const TUESDAY_BRIEFING_KEY = "2026-12-29";
export const WEDNESDAY_BRIEFING_KEY = "2026-12-30";
export const THURSDAY_BRIEFING_KEY = "2026-12-31";
export const FRIDAY_BRIEFING_KEY = "2027-01-01";
export const SATURDAY_BRIEFING_KEY = "2027-01-02";

export const SATURDAY_NOTE =
  "Good morning, Dr. Shaunell, and happy Saturday. Yesterday your calendar had the flight back to Atlanta on DL 1534 at 7:15 AM ET from New Orleans MSY, landing at 8:57 AM ET. Lowe’s confirmed that PO newnam was delivered Friday, January 1, in an email at 11:51 AM ET, so that delivery is off the waiting list. Brand Deal Bestie’s January 1 batch is still waiting on your approval: 46 pitches, and nothing was sent. Insense still showed no new brand replies as of about 2:47 PM ET Friday. No email went out from your Gmail on Friday, and no new Stan Store order came in Friday or overnight, so orders stay at 6 and $282. Carryover: Gas South still says the closed account at 150 Racine St SW has a past-due balance of $1,073.97 and will go to collections on January 5. East Point has not confirmed the 2180 Newnan receipt, the $107 permit invoice still has no payment confirmation in Gmail, and the chimney plans, KLEONE Reel, IRIS rice video, OLAPLEX resend, and BYOMA resend are still open. LawnStarter said a payment failed Friday morning, then confirmed a $54.99 payment at 4:08 AM ET today and said service access was restored. Today your Google Calendar has no events. Your posts stay at 10 AM and 7 PM. 9 things are waiting on you.";

export const FRIDAY_NOTE =
  "Good morning, Dr. Shaunell, and happy Friday, New Year’s Day. Yesterday you flew to New Orleans on DL 1322. Around 11:18 AM ET, 10 partnership emails went out from your Gmail to Female Invest, Loop Earplugs, Mejuri, Boy Smells, Chirp, The Honey Pot, ONE/SIZE, Modelones, BYOMA, and JVN. BYOMA bounced, and Loop’s AI assistant said partnership decisions go to partnerships@loopearplugs.com. You also emailed DIY Wrap Club at 10:27 AM ET about the partnership application form, and you sent Boulder Park information for LRA Investments at 11:21 AM ET. At 8:43 PM ET, Tressa Jasper bought The All-In Bestie HQ Bundle for $87, so Stan Store orders are now 6 and $282. Carryover: East Point has not confirmed the 2180 Newnan receipt, the $107 permit invoice has no payment confirmation in Gmail, Lowe’s has no delivery confirmation after moving PO newnam to Thursday, and the chimney plans, KLEONE Reel, IRIS rice video, and OLAPLEX resend are still open. Today you fly back to Atlanta on DL 1534 at 7:15 AM ET from New Orleans MSY, landing at 8:57 AM ET. Gas South says a closed account at 150 Racine St SW has a past-due balance of $1,073.97 and will go to collections on January 5. Your posts stay at 10 AM and 7 PM. 9 things are waiting on you.";

export const THURSDAY_NOTE =
  "Good morning, Dr. Shaunell, and happy Thursday, New Year’s Eve. Yesterday 10 paid partnership emails went out from your Gmail around 8:56 AM ET, to Live Tinted, Kitsch, Tenoverten, Bask Suncare, Pique, Quince, Our Place, BURGA, Qapital, and Mosh. BURGA and Quince sent automatic replies. You also worked the 2180 Newnan receipt with East Point. Brianna Roy asked at 12:12 PM ET for a screenshot with your name visible. Your 1:10 PM ET reply to her was blocked, and you sent the receipt to permits@ at 1:12 PM ET. Overnight, Tawanda Shumpert bought The All-In Bestie HQ Bundle for $87 at 2:23 AM ET, so Stan Store orders are now 5 and $195, counting the 4 Starter Kits at $108. Carryover: the corrected chimney plans for 2901 Browns Mill Rd still have not shown up in Gmail, and the KLEONE Reel, the IRIS rice video, and the OLAPLEX resend are still not confirmed. Today you fly to New Orleans on DL 1322 at 9:28 AM ET, landing at 11:12 AM ET. The return flight to Atlanta is tomorrow at 7:15 AM ET. Lowe’s says the PO newnam delivery now arrives today. Your posts stay at 10 AM and 7 PM. 7 things are waiting on you.";

export const WEDNESDAY_NOTE =
  "Good morning, Dr. Shaunell, and happy Wednesday. Yesterday you sent the Semmes plan comment letter to enHance Ga at 12:18 PM ET, 10 paid partnership emails went out from your Gmail around 4:18 PM ET, and the After Yes Bible study PDF, Pressed, Not Crushed, went out before the 7:00 PM study. The OLAPLEX pitch bounced because the pr group at olaplex.com would not accept it, so 9 of those 10 landed. No new Starter Kit orders showed up in Gmail, so the count stays at 4 kits and $108. Carryover: the City of Atlanta wrote Tuesday morning that the zoning and buildings plans for 2901 Browns Mill Rd show 2 different chimney sizes, and asked you to upload the most recent plans with the revision application. No revised chimney plans from Washington Design Group showed up in Gmail after they were expected by noon Tuesday. The KLEONE Reel and the IRIS rice video are still not confirmed delivered. Today you teach Koil Beauty Institute from 10:00 AM to 1:00 PM, Elevate Her from 6:00 PM to 7:00 PM, and the Koil night class from 7:00 PM to 9:00 PM, plus your 10 AM and 7 PM posts. 6 things are waiting on you.";

export const TUESDAY_NOTE =
  "Good morning, Dr. Shaunell, and happy Tuesday. Yesterday 10 paid partnership emails went out from your Gmail around 11:58 AM, you sent Hal Ware the updated construction scope and budget for 6210 Old Federal Road, and you sent the Newnan plans. No new Starter Kit orders showed up in Gmail, so the count stays at 4 kits and $108. Overnight, Mercury said Insense Ads sent you $350, posting to the account ending in 3294 in 1 business day. Carryover: the KLEONE Reel was promised by 5:00 PM ET Monday, and the IRIS rice video is still owed. Washington Design Group asked overnight, “Did you find the email?” about Semmes, and they said the revised chimney plans for 2901 Browns Mill Rd would be ready by noon today. Today: Bible study at 7:00 PM, plus your 10 AM and 7 PM posts. 6 things are waiting on you.";

export const MONDAY_NOTE =
  "Good morning, Dr. Shaunell, and happy Monday. Yesterday you got Brand Deal Bestie ($47), the $87 All-In Bestie HQ Bundle, and the $60 VIP Upgrade onto Stan, and your Brand Deal Bestie logged 36 pitches sent and 35 new deals scouted. No new Starter Kit orders showed up in Gmail, so the count stays at 4 kits and $108. Carryover: pick up your concierge envelopes this morning, and the KLEONE Reel is promised by 5:00 PM ET today. Today: prayer at 8:15, Koil from 10 to 1, night class from 6 to 8, plus your 10 AM and 7 PM posts. 6 things are waiting on you.";

export const SUNDAY_NOTE =
  "Good morning, Dr. Shaunell, and happy Sunday. Yesterday you sold 2 more Starter Kits (4 total, $108) and got The Bestie Report carousel up; after midnight your Brand Deal Bestie mini-class was finished and your January pitches went out. Carryover: 2 of the 10 pitches bounced (amika and BASENOR), so they need new contacts. Today: church first at 9:30, then your 10 AM and 7 PM posts (schedule the 10 AM one before you leave). 6 things are waiting on you.";

export function defaultSchedule(date = new Date()): ScheduleItem[] {
  const day = atlantaWeekday(date);
  const key = atlantaDateKey(date);
  const christmas = key.endsWith("-12-25");

  if (key === SUNDAY_BRIEFING_KEY) {
    return [
      item("9:30 AM", "9:30", "Church", "Sunday worship · Atlanta time", "Faith"),
      item("10:00 AM", "10:00", "Morning Instagram post", "Schedule before church", "Content"),
      item("7:00 PM", "19:00", "Evening Instagram post", "Sunday evening post", "Content"),
    ];
  }

  if (key === SATURDAY_BRIEFING_KEY) {
    return [
      item("10:00 AM", "10:00", "Morning post + Story", "Saturday · 10:00 AM ET · no Google Calendar events today", "Content"),
      item("7:00 PM", "19:00", "Evening post + Story", "Saturday · 7:00 PM ET", "Content"),
    ];
  }

  if (key === FRIDAY_BRIEFING_KEY) {
    return [
      item("7:15 AM", "7:15", "Flight to Atlanta (DL 1534)", "New Orleans MSY · until 8:57 AM ET · Delta check-in opened Thursday", "Travel"),
      item("10:00 AM", "10:00", "Morning post + Story", "New Year’s Day · 10:00 AM ET", "Content"),
      item("7:00 PM", "19:00", "Evening post + Story", "New Year’s Day · 7:00 PM ET", "Content"),
    ];
  }

  if (key === THURSDAY_BRIEFING_KEY) {
    return [
      item("9:28 AM", "9:28", "Flight to New Orleans (DL 1322)", "Atlanta ATL · until 11:12 AM ET · morning post + Story at 10:00 AM", "Travel"),
      item("7:00 PM", "19:00", "Evening post + Story", "New Year’s Eve · 7:00 PM ET", "Content"),
    ];
  }

  if (key === WEDNESDAY_BRIEFING_KEY) {
    return [
      item("10:00 AM", "10:00", "Teach Koil Beauty Institute", "Until 1:00 PM · morning post + Story at 10:00 AM", "Teaching"),
      item("6:00 PM", "18:00", "Teach Elevate Her", "Until 7:00 PM", "Teaching"),
      item("7:00 PM", "19:00", "Teach Koil Beauty Institute (Night Class)", "Until 9:00 PM · evening post + Story at 7:00 PM", "Teaching"),
    ];
  }

  if (key === TUESDAY_BRIEFING_KEY) {
    return [
      item("10:00 AM", "10:00", "Morning post + Story", "Your first daily posting time", "Content"),
      item("12:00 PM", "12:00", "Revised chimney plans expected", "Washington Design Group said Monday the plans for 2901 Browns Mill Rd SE would be ready by noon today", "Permitting"),
      item("7:00 PM", "19:00", "Saint x Savage Bible Study", "Until 8:00 PM · evening post + Story at 7:00 PM", "Faith"),
    ];
  }

  if (key === MONDAY_BRIEFING_KEY) {
    return [
      item("8:15 AM", "8:15", "Morning Prayer (“The Activator”)", "Until 9:00 AM", "Faith"),
      item("10:00 AM", "10:00", "Teach Koil Beauty Institute", "Until 1:00 PM · feed post + Story at 10:00 AM", "Koil"),
      item("11:43 AM", "11:43", "Instagram reply window closes", "@itslaquitamichelle said “Ready order” Sunday at 11:43 AM", "Follow-up"),
      item("5:00 PM", "17:00", "KLEONE Reel due", "Promised by 5:00 PM ET today", "Brand deal"),
      item("6:00 PM", "18:00", "Teach Koil Beauty Institute (Night Class)", "Until 8:00 PM", "Koil"),
      item("7:00 PM", "19:00", "Evening post + Story", "Your second daily posting time", "Content"),
    ];
  }

  if (christmas) {
    return [
      item("8:15 AM", "8:15", "Christmas Morning Prayer", "Faith first · a quiet start before the day opens", "Faith"),
      item("10:30 AM", "10:30", "CEO Hour", "Bestie HQ · priorities, inbox, and the week ahead", "HQ"),
      item("1:00 PM", "13:00", "Content & Reels Review", "Approve hooks and the next filming block", "Content"),
      item("4:00 PM", "16:00", "Family Time", "Atlanta · rest, presence, and no extra meetings", "Home"),
      item("7:00 PM", "19:00", "Evening Gratitude", "Close the day in prayer", "Faith"),
    ];
  }

  if (day === 1) {
    return [
      item("8:15 AM", "8:15", "Morning Prayer", "After Yes · led by you", "Faith"),
      item("10:00 AM", "10:00", "Koil Beauty Institute", "Day classes · 10:00 AM to 1:00 PM", "Beauty"),
      item("3:00 PM", "15:00", "CEO Block", "Approvals, sponsor notes, and Bestie HQ", "HQ"),
      item("6:00 PM", "18:00", "Koil Night Class", "Koil Beauty Institute · 6:00 to 8:00 PM", "Beauty"),
    ];
  }

  if (day === 2) {
    return [
      item("9:00 AM", "9:00", "CEO Focus Block", "Writing, approvals, and The S. Robinson Group", "HQ"),
      item("1:00 PM", "13:00", "Content Block", "Scripts and hooks ready in Content & Reels", "Content"),
      item("7:00 PM", "19:00", "Bible Study", "After Yes · Tuesday 7:00 PM", "Faith"),
    ];
  }

  if (day === 3) {
    return [
      item("8:15 AM", "8:15", "Morning Prayer & The Activator", "Faith first, then the calendar", "Faith"),
      item("10:00 AM", "10:00", "Koil Beauty Institute", "Day classes · 10:00 AM to 1:00 PM", "Beauty"),
      item("6:00 PM", "18:00", "Elevate Her Session", "Elevate Her · 6:00 to 7:00 PM", "Community"),
      item("7:00 PM", "19:00", "Koil Night Class", "Koil Beauty Institute · 7:00 to 9:00 PM", "Beauty"),
    ];
  }

  if (day === 0) {
    return [
      item("9:00 AM", "9:00", "Sunday Worship & Rest", "Atlanta · keep the day light", "Faith"),
      item("4:00 PM", "16:00", "Week Ahead Glance", "Lior holds the briefing for Monday morning", "HQ"),
    ];
  }

  return [
    item("8:15 AM", "8:15", "Morning Prayer & The Activator", "Faith first, then the calendar", "Faith"),
    item("10:00 AM", "10:00", "CEO Block", "Approvals and business notes across the house", "HQ"),
    item("1:00 PM", "13:00", "Record Reels", "Scripts and hooks ready in Content & Reels", "Content"),
    item("3:30 PM", "15:30", "Brand or Sponsor Window", "The S. Robinson Group · brief ready if a call is booked", "Brand"),
    item("6:30 PM", "18:30", "Evening Close", "Review what your Besties handled", "HQ"),
  ];
}

export function defaultNote(date = new Date()): string {
  const day = atlantaWeekday(date);
  const key = atlantaDateKey(date);
  const christmas = key.endsWith("-12-25");
  if (key === SUNDAY_BRIEFING_KEY) return SUNDAY_NOTE;
  if (key === MONDAY_BRIEFING_KEY) return MONDAY_NOTE;
  if (key === TUESDAY_BRIEFING_KEY) return TUESDAY_NOTE;
  if (key === WEDNESDAY_BRIEFING_KEY) return WEDNESDAY_NOTE;
  if (key === THURSDAY_BRIEFING_KEY) return THURSDAY_NOTE;
  if (key === FRIDAY_BRIEFING_KEY) return FRIDAY_NOTE;
  if (key === SATURDAY_BRIEFING_KEY) return SATURDAY_NOTE;
  if (christmas) {
    return "Merry Christmas, Dr. Shaunell. Atlanta can stay quiet today. Your Besties are holding the house: After Yes is covered, Koil is set for Monday, and only a few things wait on your yes. Rest, pray, and lead from peace.";
  }
  if (day === 1) {
    return "Good morning, Dr. Shaunell. After Yes prayer is at 8:15, then Koil day classes from 10 to 1 and night class from 6 to 8. Your Besties already lined up the notes. Go lead.";
  }
  if (day === 2) {
    return "Tuesday is Bible study night at 7:00. After Yes Bestie has the outline started. Keep the afternoon clear enough to pray over what you will teach.";
  }
  if (day === 3) {
    return "Wednesday is a full house: Koil from 10 to 1, Elevate Her from 6 to 7, then Koil night class from 7 to 9. Elevate Her Bestie and Koil Beauty Bestie have the rooms ready.";
  }
  return "Morning, Dr. Shaunell. While you were in prayer, your Besties got to work. After Yes, Elevate Her, Koil, Zenvori, The S. Robinson Group, and Build Your Bestie are covered. Only a few things are waiting on you. Everything else is handled. Go lead.";
}

function bizTask(
  businessId: string,
  title: string,
  due: string,
  priority: TaskPriority,
  done = false,
): BusinessTask {
  return {
    id: nid("btask"),
    businessId,
    title,
    due,
    priority,
    done,
    createdAt: new Date().toISOString(),
  };
}

export function defaultBusinessTasks(): BusinessTask[] {
  return [
    bizTask("after-yes", "Approve Monday prayer notes", "Before Monday", "high"),
    bizTask("after-yes", "Confirm Tuesday Bible study outline", "Tuesday", "normal"),
    bizTask("elevate-her", "Review Wednesday talking points", "Wednesday", "high"),
    bizTask("elevate-her", "Send session reminder to the community", "Wednesday", "normal"),
    bizTask("koil", "Review enrollment snapshot", "This week", "high"),
    bizTask("koil", "Approve Monday class notes", "Monday", "normal"),
    bizTask("zenvori", "Pick the product reel hook", "This week", "normal"),
    bizTask("zenvori", "Follow up on collab conversations", "This week", "low"),
    bizTask("robinson", "Review the open proposals", "This week", "high"),
    bizTask("robinson", "Hold sponsor follow-ups for your yes", "This week", "normal"),
    bizTask("bestie", "Outline the next program module", "This month", "normal"),
    bizTask("bestie", "Review module 2 draft", "This month", "low"),
  ];
}

export function defaultTeamItems(team: TeamMember[]): TeamItem[] {
  return team.flatMap((member) =>
    member.owns.map((text) => ({
      id: nid("titem"),
      memberId: member.id,
      text,
      done: false,
    })),
  );
}

export function seedState(date = new Date()): BestieState {
  const draft: BestieState = {
    note: defaultNote(date),
    noteStats: { handled: "47", givenBack: "3.5h" },
    scheduleDate: atlantaDateKey(date),
    schedule: defaultSchedule(date),
    priorities: [
      {
        id: nid("pri"),
        title: "Approve the After Yes prayer notes",
        detail: "After Yes Bestie drafted them · Monday 8:15 AM",
        due: "Before Monday",
        done: false,
      },
      {
        id: nid("pri"),
        title: "Review the Koil enrollment snapshot",
        detail: "Koil Beauty Bestie · day and night class numbers",
        due: "This week",
        done: false,
      },
      {
        id: nid("pri"),
        title: "Pick the next reel hook",
        detail: "Hook bank is ready in Content & Reels",
        due: "Before filming",
        done: false,
      },
    ],
    handled: [
      {
        id: nid("han"),
        initial: "A",
        title: "After Yes Bestie drafted this week's prayer points",
        detail: "Monday 8:15 AM Morning Prayer · ready for your yes",
        status: "done",
      },
      {
        id: nid("han"),
        initial: "K",
        title: "Koil Beauty Bestie prepped class notes",
        detail: "Monday and Wednesday day classes",
        status: "done",
      },
      {
        id: nid("han"),
        initial: "E",
        title: "Elevate Her Bestie outlined Wednesday's session",
        detail: "6:00 to 7:00 PM · talking points drafted",
        status: "done",
      },
      {
        id: nid("han"),
        initial: "L",
        title: "Lior is watching the open queue",
        detail: "Hand It To Lior · live now",
        status: "working",
      },
    ],
    delegations: [],
    reels: [
      {
        id: nid("reel"),
        day: "Monday",
        title: "Meet my AI Chief of Staff",
        hook: "You don't need another app. You need a Bestie.",
        status: 3,
      },
      {
        id: nid("reel"),
        day: "Tuesday",
        title: "How I run the whole house",
        hook: "I run a full house of businesses. My AI team runs the busywork.",
        status: 2,
      },
      {
        id: nid("reel"),
        day: "Wednesday",
        title: "One assistant per job",
        hook: "Stop being the CEO and the assistant.",
        status: 1,
      },
      {
        id: nid("reel"),
        day: "Thursday",
        title: "Beauty pros and the midnight DMs",
        hook: "Beauty pros, stop answering DMs at midnight.",
        status: 1,
      },
      {
        id: nid("reel"),
        day: "Friday",
        title: "My faith-first morning with AI",
        hook: "Faith first, then the calendar.",
        status: 0,
      },
    ],
    hooks: [
      { id: nid("hook"), text: "You don't need another app. You need a Bestie who runs the business with you." },
      { id: nid("hook"), text: "I run a full house of businesses. My AI team runs the busywork." },
      { id: nid("hook"), text: "If you're the CEO and the assistant, we need to talk." },
      { id: nid("hook"), text: "Beauty pros, stop answering DMs at midnight." },
      { id: nid("hook"), text: "Faith first, then the calendar. Here's how my AI team starts my day." },
    ],
    film: [
      { id: nid("film"), text: "Pick the hook from the hook bank", done: true },
      { id: nid("film"), text: "Approve the script", done: true },
      { id: nid("film"), text: "Open Bestie HQ from your Home Screen", done: false },
      { id: nid("film"), text: "Record the walkthrough on your iPhone", done: false },
      { id: nid("film"), text: "Add captions and the hook text", done: false },
      { id: nid("film"), text: "Post and reply to comments", done: false },
    ],
    businesses: [
      {
        id: "after-yes",
        logo: "A",
        name: "After Yes",
        kind: "Faith & Ministry",
        pill: "on",
        pillLabel: "Bible study Tue",
        metricA: "600",
        metricALabel: "study members",
        metricB: "2",
        metricBLabel: "weekly gatherings",
        goal: 90,
        next: "Monday 8:15 AM Morning Prayer · Tuesday 7:00 PM Bible Study",
        note: "Keep Monday prayer and Tuesday Bible study protected.",
      },
      {
        id: "elevate-her",
        logo: "E",
        name: "Elevate Her",
        kind: "Women's Community",
        pill: "on",
        pillLabel: "Wednesdays",
        metricA: "640",
        metricALabel: "women in community",
        metricB: "38",
        metricBLabel: "joined this month",
        goal: 81,
        next: "Wednesday 6:00–7:00 PM session",
        note: "Talking points stay with Elevate Her Bestie until you review.",
      },
      {
        id: "koil",
        logo: "K",
        name: "Koil Beauty Institute",
        kind: "Beauty Institute",
        pill: "on",
        pillLabel: "In session",
        metricA: "86",
        metricALabel: "students enrolled",
        metricB: "12",
        metricBLabel: "new this month",
        goal: 72,
        next: "Mon & Wed 10 AM–1 PM · Mon 6–8 PM · Wed 7–9 PM",
        note: "Day classes and night classes stay on the Monday and Wednesday rhythm.",
      },
      {
        id: "zenvori",
        logo: "Z",
        name: "Zenvori",
        kind: "Athletic Brand",
        pill: "soon",
        pillLabel: "Content week",
        metricA: "24",
        metricALabel: "orders this week",
        metricB: "3",
        metricBLabel: "collabs in talks",
        goal: 58,
        next: "Product reel and collab follow-ups",
        note: "Zenvori Bestie is holding the content week.",
      },
      {
        id: "robinson",
        logo: "S",
        name: "The S. Robinson Group",
        kind: "Consulting Group",
        pill: "wait",
        pillLabel: "Pitch pending",
        metricA: "4",
        metricALabel: "active clients",
        metricB: "2",
        metricBLabel: "proposals out",
        goal: 66,
        next: "Sponsor and client follow-ups",
        note: "Nothing goes out without your yes.",
      },
      {
        id: "bestie",
        logo: "B",
        name: "Build Your Bestie",
        kind: "Bestie HQ · 2027 AI Program",
        pill: "soon",
        pillLabel: "Launching 2027",
        metricA: "8",
        metricALabel: "modules planned",
        metricB: "2",
        metricBLabel: "modules drafted",
        goal: 25,
        next: "Outline the next module with AI Academy Bestie",
        note: "Bestie HQ is the command center. Build Your Bestie is the program.",
      },
    ],
    team: [
      {
        id: "lior",
        initial: "L",
        name: "Lior",
        role: "Lead Bestie",
        owns: [
          "Runs the morning briefing",
          "Hands every task to the right specialist",
          "Brings back only what needs your yes",
        ],
        footnote: "Reports to you, and nobody else",
        active: true,
        lead: true,
      },
      {
        id: "after-yes",
        initial: "A",
        name: "After Yes Bestie",
        role: "Faith & Ministry",
        owns: ["Monday 8:15 AM Morning Prayer", "Tuesday 7:00 PM Bible Study", "Prayer notes and follow-ups"],
        footnote: "Prayer points drafted",
        active: true,
      },
      {
        id: "elevate",
        initial: "E",
        name: "Elevate Her Bestie",
        role: "Women's Community",
        owns: ["Wednesday 6:00–7:00 PM session", "Talking points and reminders", "Community follow-up"],
        footnote: "Session outline ready",
        active: true,
      },
      {
        id: "koil",
        initial: "K",
        name: "Koil Beauty Bestie",
        role: "Beauty Institute",
        owns: ["Mon & Wed 10 AM–1 PM classes", "Monday 6–8 PM night class", "Wednesday 7–9 PM night class"],
        footnote: "Class notes prepped",
        active: true,
      },
      {
        id: "zenvori",
        initial: "Z",
        name: "Zenvori Bestie",
        role: "Athletic Brand",
        owns: ["Orders and collabs", "Product content", "Brand calendar"],
        footnote: "Content week in motion",
        active: true,
      },
      {
        id: "book",
        initial: "B",
        name: "Book Bestie",
        role: "Writing & The S. Robinson Group",
        owns: ["Manuscript pages", "Client briefs", "Sponsor and proposal drafts"],
        footnote: "Pages and pitches held",
        active: true,
      },
      {
        id: "construction",
        initial: "C",
        name: "Construction Bestie",
        role: "Build-Out & Sites",
        owns: ["Punch lists and dates", "Contractor follow-ups", "Decisions that need your yes"],
        footnote: "Site notes current",
        active: true,
      },
      {
        id: "academy",
        initial: "I",
        name: "AI Academy Bestie",
        role: "Build Your Bestie",
        owns: ["Course modules and lessons", "Skool community posts", "Launch plan tracking"],
        footnote: "Module 2 updated",
        active: true,
      },
    ],
    businessTasks: defaultBusinessTasks(),
    teamItems: [],
    updatedAt: new Date().toISOString(),
  };
  return applySaturdayBriefing(
    applyFridayBriefing(
      applyThursdayBriefing(
        applyWednesdayBriefing(
          applyTuesdayBriefing(
            applyMondayBriefing(
              applySundayBriefing(
                withSeedLists({
                  ...draft,
                  teamItems: defaultTeamItems(draft.team),
                }),
                date,
              ),
              date,
            ),
            date,
          ),
          date,
        ),
        date,
      ),
      date,
    ),
    date,
  );
}

export function sundayPriorities() {
  return [
    {
      id: nid("pri"),
      title: "Pick up your envelopes at the concierge",
      detail: "Notice sent Saturday with a 48-hour pickup window",
      due: "By Monday morning",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Find new contacts for bounced January pitches",
      detail: "2 of 10 pitches bounced · amika and BASENOR",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
  ];
}

export function sundayWins() {
  return [
    {
      id: nid("han"),
      initial: "S",
      title: "2 more Starter Kits sold",
      detail: "4 kits and $108 since Christmas Day",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "B",
      title: "The Bestie Report carousel posted",
      detail: "Yesterday’s carousel is up",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "D",
      title: "Brand Deal Bestie $47 mini-class finished",
      detail: "10-page PDF, 3:44 walkthrough video, Stan Store listing copy",
      status: "done" as const,
    },
  ];
}

export function applySundayBriefing(state: BestieState, date = new Date()): BestieState {
  if (atlantaDateKey(date) !== SUNDAY_BRIEFING_KEY) return state;
  if (state.briefingKey === SUNDAY_BRIEFING_KEY) return state;
  return {
    ...state,
    briefingKey: SUNDAY_BRIEFING_KEY,
    note: SUNDAY_NOTE,
    noteStats: { handled: "$108", givenBack: "4" },
    kitSales: {
      amount: "$108",
      count: "4",
      buyers: "Jacqueline G Bland, Mesha Pemberton, Shannon Norman, Ashley Nicole",
    },
    carryover: ["2 of 10 January brand pitches bounced (amika and BASENOR) — need new contacts."],
    waitingCount: 6,
    scheduleDate: SUNDAY_BRIEFING_KEY,
    schedule: defaultSchedule(date),
    priorities: sundayPriorities(),
    handled: sundayWins(),
  };
}

export function mondayPriorities() {
  return [
    {
      id: nid("pri"),
      title: "Pick up your envelopes at the concierge",
      detail: "48-hour pickup window from Saturday’s notice",
      due: "This morning",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Reply to @itslaquitamichelle",
      detail: "She said “Ready order” on your Story Sunday at 11:43 AM",
      due: "By 11:43 AM ET",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Deliver the KLEONE Reel",
      detail: "Promised on Insense",
      due: "By 5:00 PM ET today",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Approve the Insense drafts",
      detail: "Kleone, BloomLab/Odrix pass, Lumin, and Halio are drafted, not sent",
      due: "Today",
      done: false,
      priority: "normal" as const,
    },
    {
      id: nid("pri"),
      title: "Review the 35 scouted brand deals",
      detail: "Sunday’s batch is waiting on your approval",
      due: "Today",
      done: false,
      priority: "normal" as const,
    },
    {
      id: nid("pri"),
      title: "Publish your new Instagram bio",
      detail: "Option 1, if it is not up yet",
      due: "Today",
      done: false,
      priority: "normal" as const,
    },
  ];
}

export function mondayWins() {
  return [
    {
      id: nid("han"),
      initial: "L",
      title: "Brand Deal Bestie is on Stan",
      detail: "$47 mini-class is listed on stan.store/drshaunelllior",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "C",
      title: "All-In Bestie HQ Bundle listed",
      detail: "$87 bundle: Starter Kit, Live App, and Brand Deal Bestie",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "A",
      title: "$60 VIP Upgrade listed",
      detail: "You marked the upgrade tab done Sunday at 5:14 PM",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "I",
      title: "36 pitches sent, 35 deals scouted",
      detail: "Brand Deal Bestie log for Sunday; scouted batch still awaits your approval",
      status: "done" as const,
    },
  ];
}

export function applyMondayBriefing(state: BestieState, date = new Date()): BestieState {
  if (atlantaDateKey(date) !== MONDAY_BRIEFING_KEY) return state;
  if (state.briefingKey === MONDAY_BRIEFING_KEY) return state;
  const businesses = state.businesses.map((biz) => {
    if (biz.id === "after-yes") {
      return { ...biz, pillLabel: "Bible study Mon", metricB: "24", metricBLabel: "days of Luke done", next: "Monday 8:15 AM prayer & study" };
    }
    if (biz.id === "koil") {
      return { ...biz, pillLabel: "Enrolling", next: "Enrollment review at 10:00 AM" };
    }
    if (biz.id === "elevate-her") {
      return { ...biz, next: "Wednesday session at 6:00 PM" };
    }
    if (biz.id === "zenvori") {
      return { ...biz, next: "Product reel on Thursday" };
    }
    if (biz.id === "robinson") {
      return { ...biz, next: "Hear back on the Uptal rate" };
    }
    if (biz.id === "bestie") {
      return { ...biz, kind: "2027 AI Program on Skool", next: "Approve Q1 Skool launch post" };
    }
    return biz;
  });
  const reels = state.reels.map((reel) => {
    if (reel.day === "Tuesday") {
      return { ...reel, title: "How I run five businesses", hook: "I run five businesses. My AI team runs the busywork." };
    }
    if (reel.day === "Friday") {
      return { ...reel, title: "My faith-first morning routine with AI", hook: "Faith first, then the calendar." };
    }
    return reel;
  });
  return {
    ...state,
    briefingKey: MONDAY_BRIEFING_KEY,
    note: MONDAY_NOTE,
    noteStats: { handled: "4", givenBack: "$108" },
    kitSales: {
      amount: "$108",
      count: "4",
      buyers: "Jacqueline G Bland, Mesha Pemberton, Shannon Norman, Ashley Nicole",
    },
    carryover: [
      "Pick up your concierge envelopes this morning.",
      "The KLEONE Reel is promised by 5:00 PM ET today.",
    ],
    waitingCount: 6,
    scheduleDate: MONDAY_BRIEFING_KEY,
    schedule: defaultSchedule(date),
    priorities: mondayPriorities(),
    handled: mondayWins(),
    businesses,
    reels,
    hooks: state.hooks.map((hook) =>
      hook.text.includes("I run a full house of businesses")
        ? { ...hook, text: "I run five businesses. My AI team runs the busywork." }
        : hook,
    ),
  };
}

const BRIEFING_PRIORITY_TITLES = new Set([
  "Approve the After Yes prayer notes",
  "Review the Koil enrollment snapshot",
  "Pick the next reel hook",
  "Pick up your envelopes at the concierge",
  "Find new contacts for bounced January pitches",
  "Reply to @itslaquitamichelle",
  "Deliver the KLEONE Reel",
  "Approve the Insense drafts",
  "Review the 35 scouted brand deals",
  "Publish your new Instagram bio",
  "Reply to Washington Design Group",
  "Check for the revised chimney plans",
  "Finish the IRIS rice video",
  "Approve the IRIS and Essenherb drafts",
  "Pick up your concierge envelopes",
  "Upload the corrected chimney plans",
  "Resend the OLAPLEX pitch",
  "Confirm East Point got the 2180 Newnan receipt",
  "Pay the East Point permit invoice if it is still unpaid",
  "Watch the Lowe’s Newnan delivery",
  "Review the Gas South past-due balance",
  "Confirm the Lowe’s Newnan delivery",
  "Resend the BYOMA pitch",
  "Approve or skip Brand Deal Bestie’s January 1 batch",
]);

const BRIEFING_SCHEDULE_TITLES = new Set([
  "Christmas Morning Prayer",
  "CEO Hour",
  "Content & Reels Review",
  "Family Time",
  "Evening Gratitude",
  "Morning Prayer",
  "Koil Beauty Institute",
  "CEO Block",
  "Koil Night Class",
  "CEO Focus Block",
  "Content Block",
  "Bible Study",
  "Morning Prayer & The Activator",
  "Elevate Her Session",
  "Sunday Worship & Rest",
  "Week Ahead Glance",
  "Record Reels",
  "Brand or Sponsor Window",
  "Evening Close",
  "Church",
  "Morning Instagram post",
  "Evening Instagram post",
  "Morning Prayer (“The Activator”)",
  "Teach Koil Beauty Institute",
  "Instagram reply window closes",
  "KLEONE Reel due",
  "Teach Koil Beauty Institute (Night Class)",
  "Evening post + Story",
  "Morning post + Story",
  "Revised chimney plans expected",
  "Saint x Savage Bible Study",
  "Teach Elevate Her",
  "Flight to New Orleans (DL 1322)",
  "Flight to Atlanta (DL 1534)",
]);

export function tuesdayPriorities() {
  return [
    {
      id: nid("pri"),
      title: "Reply to Washington Design Group",
      detail: "Unread overnight: “Did you find the email?” about the Semmes project",
      due: "This morning",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Check for the revised chimney plans",
      detail: "BB-202604578, 2901 Browns Mill Rd SE · promised by noon today",
      due: "By 12:00 PM ET",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Deliver the KLEONE Reel",
      detail: "Promised on Insense by 5:00 PM ET Monday; delivery is not confirmed",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Finish the IRIS rice video",
      detail: "IRIS USA wrote Monday at 11:15 AM that they look forward to seeing it",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Approve the IRIS and Essenherb drafts",
      detail: "Monday afternoon drafts, plus 17 Insense application drafts from Monday morning, none sent",
      due: "Today",
      done: false,
      priority: "normal" as const,
    },
    {
      id: nid("pri"),
      title: "Pick up your concierge envelopes",
      detail: "Saturday’s notice, if you have not picked them up yet",
      due: "If still waiting",
      done: false,
      priority: "normal" as const,
    },
  ];
}

export function tuesdayWins() {
  return [
    {
      id: nid("han"),
      initial: "L",
      title: "10 paid partnership emails sent",
      detail: "From your Gmail Monday around 11:58 AM ET, including Bread Beauty Supply, EADEM, Hyper Skin, Anker, and Tlyard",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "C",
      title: "Line of credit packet sent to Hal Ware",
      detail: "Updated construction scope and budget for 6210 Old Federal Road, Flowery Branch. He said he would review and get back to you",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "A",
      title: "Newnan plans sent",
      detail: "You emailed the plans Monday afternoon",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "I",
      title: "Monday Activator prayer PDF sent",
      detail: "After Yes prayer PDF for Monday, December 28",
      status: "done" as const,
    },
  ];
}

function keepLeadBestie(team: BestieState["team"]): BestieState["team"] {
  const alreadyLocked = team.some((member) => member.id === "lior" && member.lead && member.name === "Lior" && member.role === "Lead Bestie")
    && team.every((member) => member.id === "lior" || !member.lead);
  if (alreadyLocked) return team;
  return team.map((member) =>
    member.id === "lior" || member.name === "Lior"
      ? { ...member, id: "lior", name: "Lior", role: "Lead Bestie", lead: true }
      : { ...member, lead: false },
  );
}

export function applyTuesdayBriefing(state: BestieState, date = new Date()): BestieState {
  if (atlantaDateKey(date) !== TUESDAY_BRIEFING_KEY) return state;
  if (state.briefingKey === TUESDAY_BRIEFING_KEY) {
    const team = keepLeadBestie(state.team);
    return team === state.team ? state : { ...state, team };
  }
  const previous = new Map(state.priorities.map((item) => [item.title, item]));
  const briefing = tuesdayPriorities().map((item) => {
    const existing = previous.get(item.title);
    return existing ? { ...item, id: existing.id, done: existing.done } : item;
  });
  const keptPriorities = state.priorities.filter(
    (item) => item.detail === "Added by you" || !BRIEFING_PRIORITY_TITLES.has(item.title),
  );
  const keptSchedule = state.schedule.filter(
    (item) => item.detail === "Added by you" || !BRIEFING_SCHEDULE_TITLES.has(item.title),
  );
  return {
    ...state,
    briefingKey: TUESDAY_BRIEFING_KEY,
    note: TUESDAY_NOTE,
    noteStats: { handled: "4", givenBack: "$108" },
    kitSales: state.kitSales ?? {
      amount: "$108",
      count: "4",
      buyers: "Jacqueline G Bland, Mesha Pemberton, Shannon Norman, Ashley Nicole",
    },
    carryover: [
      "The KLEONE Reel was promised by 5:00 PM ET Monday.",
      "The IRIS rice video is still owed.",
      "Washington Design Group asked overnight, “Did you find the email?” about Semmes.",
    ],
    waitingCount: 6,
    scheduleDate: TUESDAY_BRIEFING_KEY,
    schedule: [...defaultSchedule(date), ...keptSchedule.filter((item) => !defaultSchedule(date).some((next) => next.title === item.title))],
    priorities: [...briefing, ...keptPriorities],
    handled: tuesdayWins(),
    team: keepLeadBestie(state.team),
  };
}

export function wednesdayPriorities() {
  return [
    {
      id: nid("pri"),
      title: "Upload the corrected chimney plans",
      detail: "City of Atlanta, BB-202604578, 2901 Browns Mill Rd SE · zoning and buildings plans show 2 different chimney sizes · upload the latest plans with the revision application, then reply",
      due: "Today",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Check for the revised chimney plans",
      detail: "Washington Design Group said the plans would be ready by noon Tuesday · none showed up in Gmail",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Deliver the KLEONE Reel",
      detail: "Promised on Insense by 5:00 PM ET Monday; delivery is still not confirmed",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Finish the IRIS rice video",
      detail: "IRIS USA wrote Monday that they look forward to seeing it; delivery is still not confirmed",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Resend the OLAPLEX pitch",
      detail: "Tuesday's 4:18 PM ET email bounced: the pr group at olaplex.com would not accept it",
      due: "Today",
      done: false,
      priority: "normal" as const,
    },
    {
      id: nid("pri"),
      title: "Reply to Washington Design Group",
      detail: "Their last note, Monday night: “Did you find the email?” about Semmes · no reply after that is in Gmail",
      due: "If still open",
      done: false,
      priority: "normal" as const,
    },
  ];
}

export function wednesdayWins() {
  return [
    {
      id: nid("han"),
      initial: "S",
      title: "Semmes comment letter sent to enHance Ga",
      detail: "Tuesday at 12:18 PM ET, with the denied plan comment letter and process review for 2391 Semmes St",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "B",
      title: "10 paid partnership emails sent",
      detail: "From your Gmail Tuesday around 4:18 PM ET, including 3W, Alabaster, YNAB, Raycon, Away, LAKE, Pvolve, ella+mila, and Peach & Lily. The OLAPLEX pitch bounced",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "A",
      title: "Tuesday Bible study PDF sent",
      detail: "After Yes Bible study, Pressed, Not Crushed, plus the reflection sheet, Tuesday at 5:40 PM ET",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "L",
      title: "Lowe's Newnan order delivered",
      detail: "Delivery confirmation for PO newnam, Tuesday morning",
      status: "done" as const,
    },
  ];
}

export function applyWednesdayBriefing(state: BestieState, date = new Date()): BestieState {
  if (atlantaDateKey(date) !== WEDNESDAY_BRIEFING_KEY) return state;
  if (state.briefingKey === WEDNESDAY_BRIEFING_KEY) {
    const team = keepLeadBestie(state.team);
    return team === state.team ? state : { ...state, team };
  }
  const previous = new Map(state.priorities.map((item) => [item.title, item]));
  const briefing = wednesdayPriorities().map((item) => {
    const existing = previous.get(item.title);
    return existing ? { ...item, id: existing.id, done: existing.done } : item;
  });
  const keptPriorities = state.priorities.filter(
    (item) => item.detail === "Added by you" || !BRIEFING_PRIORITY_TITLES.has(item.title),
  );
  const keptSchedule = state.schedule.filter(
    (item) => item.detail === "Added by you" || !BRIEFING_SCHEDULE_TITLES.has(item.title),
  );
  return {
    ...state,
    briefingKey: WEDNESDAY_BRIEFING_KEY,
    note: WEDNESDAY_NOTE,
    noteStats: { handled: "4", givenBack: "$108" },
    kitSales: state.kitSales ?? {
      amount: "$108",
      count: "4",
      buyers: "Jacqueline G Bland, Mesha Pemberton, Shannon Norman, Ashley Nicole",
    },
    carryover: [
      "Upload the corrected chimney plans for 2901 Browns Mill Rd SE.",
      "The KLEONE Reel and the IRIS rice video are still not confirmed delivered.",
      "The OLAPLEX pitch bounced and needs to be resent.",
    ],
    waitingCount: 6,
    scheduleDate: WEDNESDAY_BRIEFING_KEY,
    schedule: [...defaultSchedule(date), ...keptSchedule.filter((item) => !defaultSchedule(date).some((next) => next.title === item.title))],
    priorities: [...briefing, ...keptPriorities.filter((item) => !briefing.some((next) => next.title === item.title))],
    handled: wednesdayWins(),
    team: keepLeadBestie(state.team),
  };
}

export function thursdayPriorities() {
  return [
    {
      id: nid("pri"),
      title: "Confirm East Point got the 2180 Newnan receipt",
      detail: "Brianna Roy asked Wednesday at 12:12 PM ET for a screenshot with your name visible · your 1:10 PM ET reply to her was blocked · the receipt went to permits@ at 1:12 PM ET",
      due: "Today",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Pay the East Point permit invoice if it is still unpaid",
      detail: "Res HVAC/Mechanical, PM26-0269, invoice 00109725, $107 · no payment confirmation in Gmail",
      due: "Today",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Watch the Lowe’s Newnan delivery",
      detail: "PO newnam was moved to Thursday, December 31, at 2180 Newnan St",
      due: "Today",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Upload the corrected chimney plans",
      detail: "City of Atlanta, BB-202604578, 2901 Browns Mill Rd SE · zoning and buildings plans show 2 different chimney sizes · no revised plans from Washington Design Group in Gmail",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Deliver the KLEONE Reel",
      detail: "Promised on Insense by 5:00 PM ET Monday; delivery is still not confirmed",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Finish the IRIS rice video",
      detail: "IRIS USA wrote Monday that they look forward to seeing it; delivery is still not confirmed",
      due: "Carryover",
      done: false,
      priority: "normal" as const,
    },
    {
      id: nid("pri"),
      title: "Resend the OLAPLEX pitch",
      detail: "Tuesday’s email bounced: the pr group at olaplex.com would not accept it · no resend is in Gmail",
      due: "Carryover",
      done: false,
      priority: "normal" as const,
    },
  ];
}

export function thursdayWins() {
  return [
    {
      id: nid("han"),
      initial: "B",
      title: "10 paid partnership emails sent",
      detail: "From your Gmail Wednesday around 8:56 AM ET, to Live Tinted, Kitsch, Tenoverten, Bask Suncare, Pique, Quince, Our Place, BURGA, Qapital, and Mosh. BURGA and Quince sent automatic replies",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "E",
      title: "2180 Newnan receipt sent to East Point permits",
      detail: "Wednesday at 1:12 PM ET, to permits@. The 1:10 PM ET reply to Brianna Roy was blocked",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "S",
      title: "All-In Bestie HQ Bundle sold overnight",
      detail: "Tawanda Shumpert, $87, Thursday at 2:23 AM ET. Stan Store orders are now 5 and $195",
      status: "done" as const,
    },
  ];
}

export function applyThursdayBriefing(state: BestieState, date = new Date()): BestieState {
  if (atlantaDateKey(date) !== THURSDAY_BRIEFING_KEY) return state;
  if (state.briefingKey === THURSDAY_BRIEFING_KEY) {
    const team = keepLeadBestie(state.team);
    return team === state.team ? state : { ...state, team };
  }
  const previous = new Map(state.priorities.map((item) => [item.title, item]));
  const briefing = thursdayPriorities().map((item) => {
    const existing = previous.get(item.title);
    return existing ? { ...item, id: existing.id, done: existing.done } : item;
  });
  const keptPriorities = state.priorities.filter(
    (item) => item.detail === "Added by you" || !BRIEFING_PRIORITY_TITLES.has(item.title),
  );
  const keptSchedule = state.schedule.filter(
    (item) => item.detail === "Added by you" || !BRIEFING_SCHEDULE_TITLES.has(item.title),
  );
  return {
    ...state,
    briefingKey: THURSDAY_BRIEFING_KEY,
    note: THURSDAY_NOTE,
    noteStats: { handled: "5", givenBack: "$195" },
    kitSales: {
      amount: "$195",
      count: "5",
      buyers: "Jacqueline G Bland, Mesha Pemberton, Shannon Norman, Ashley Nicole, Tawanda Shumpert",
    },
    carryover: [
      "The corrected chimney plans for 2901 Browns Mill Rd still have not shown up in Gmail.",
      "The KLEONE Reel, the IRIS rice video, and the OLAPLEX resend are still not confirmed.",
      "Lowe’s says the PO newnam delivery now arrives today.",
    ],
    waitingCount: 7,
    scheduleDate: THURSDAY_BRIEFING_KEY,
    schedule: [...defaultSchedule(date), ...keptSchedule.filter((item) => !defaultSchedule(date).some((next) => next.title === item.title))],
    priorities: [...briefing, ...keptPriorities.filter((item) => !briefing.some((next) => next.title === item.title))],
    handled: thursdayWins(),
    team: keepLeadBestie(state.team),
  };
}

export function fridayPriorities() {
  return [
    {
      id: nid("pri"),
      title: "Review the Gas South past-due balance",
      detail: "Closed account at 150 Racine St SW, Atlanta · $1,073.97 past due · Gas South says it goes to collections on January 5, 2027",
      due: "Today",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Confirm East Point got the 2180 Newnan receipt",
      detail: "Brianna Roy asked Wednesday at 12:12 PM ET for a screenshot with your name visible · the receipt went to permits@ at 1:12 PM ET · no confirmation since",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Pay the East Point permit invoice if it is still unpaid",
      detail: "Res HVAC/Mechanical, PM26-0269, invoice 00109725, $107 · no payment confirmation in Gmail",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Confirm the Lowe’s Newnan delivery",
      detail: "PO newnam was moved to Thursday, December 31, at 2180 Newnan St · no delivery confirmation after that is in Gmail",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Upload the corrected chimney plans",
      detail: "City of Atlanta, BB-202604578, 2901 Browns Mill Rd SE · zoning and buildings plans show 2 different chimney sizes · no revised plans from Washington Design Group in Gmail",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Deliver the KLEONE Reel",
      detail: "Promised on Insense by 5:00 PM ET Monday; delivery is still not confirmed",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Finish the IRIS rice video",
      detail: "IRIS USA wrote Monday that they look forward to seeing it; delivery is still not confirmed",
      due: "Carryover",
      done: false,
      priority: "normal" as const,
    },
    {
      id: nid("pri"),
      title: "Resend the OLAPLEX pitch",
      detail: "Tuesday’s email bounced: the pr group at olaplex.com would not accept it · no resend is in Gmail",
      due: "Carryover",
      done: false,
      priority: "normal" as const,
    },
    {
      id: nid("pri"),
      title: "Resend the BYOMA pitch",
      detail: "Thursday’s email to partnerships@byoma.com was rejected at 11:18 AM ET · no resend is in Gmail",
      due: "Carryover",
      done: false,
      priority: "normal" as const,
    },
  ];
}

export function fridayWins() {
  return [
    {
      id: nid("han"),
      initial: "B",
      title: "10 partnership emails sent",
      detail: "From your Gmail Thursday around 11:18 AM ET, to Female Invest, Loop Earplugs, Mejuri, Boy Smells, Chirp, The Honey Pot, ONE/SIZE, Modelones, BYOMA, and JVN. BYOMA bounced. Loop’s AI assistant pointed partnerships to partnerships@loopearplugs.com",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "L",
      title: "Boulder Park info sent for LRA Investments",
      detail: "Thursday at 11:21 AM ET, to Key Designs. Shona Griffin sent an automatic reply",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "D",
      title: "DIY Wrap Club partnership form requested",
      detail: "Thursday at 10:27 AM ET. You wrote that Jimmy asked you to email for the partnership application form",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "S",
      title: "All-In Bestie HQ Bundle sold Thursday evening",
      detail: "Tressa Jasper, $87, Thursday at 8:43 PM ET. Stan Store orders are now 6 and $282",
      status: "done" as const,
    },
  ];
}

export function applyFridayBriefing(state: BestieState, date = new Date()): BestieState {
  if (atlantaDateKey(date) !== FRIDAY_BRIEFING_KEY) return state;
  if (state.briefingKey === FRIDAY_BRIEFING_KEY) {
    const team = keepLeadBestie(state.team);
    return team === state.team ? state : { ...state, team };
  }
  const previous = new Map(state.priorities.map((item) => [item.title, item]));
  const briefing = fridayPriorities().map((item) => {
    const existing = previous.get(item.title);
    return existing ? { ...item, id: existing.id, done: existing.done } : item;
  });
  const keptPriorities = state.priorities.filter(
    (item) => item.detail === "Added by you" || !BRIEFING_PRIORITY_TITLES.has(item.title),
  );
  const keptSchedule = state.schedule.filter(
    (item) => item.detail === "Added by you" || !BRIEFING_SCHEDULE_TITLES.has(item.title),
  );
  return {
    ...state,
    briefingKey: FRIDAY_BRIEFING_KEY,
    note: FRIDAY_NOTE,
    noteStats: { handled: "6", givenBack: "$282" },
    kitSales: {
      amount: "$282",
      count: "6",
      buyers: "Jacqueline G Bland, Mesha Pemberton, Shannon Norman, Ashley Nicole, Tawanda Shumpert, Tressa Jasper",
    },
    carryover: [
      "East Point has not confirmed the 2180 Newnan receipt.",
      "The $107 permit invoice has no payment confirmation in Gmail.",
      "Lowe’s has no delivery confirmation after moving PO newnam to Thursday.",
      "The chimney plans, KLEONE Reel, IRIS rice video, and OLAPLEX resend are still open.",
      "Gas South says the past-due balance goes to collections on January 5.",
    ],
    waitingCount: 9,
    scheduleDate: FRIDAY_BRIEFING_KEY,
    schedule: [...defaultSchedule(date), ...keptSchedule.filter((item) => !defaultSchedule(date).some((next) => next.title === item.title))],
    priorities: [...briefing, ...keptPriorities.filter((item) => !briefing.some((next) => next.title === item.title))],
    handled: fridayWins(),
    team: keepLeadBestie(state.team),
  };
}

export function saturdayPriorities() {
  return [
    {
      id: nid("pri"),
      title: "Review the Gas South past-due balance",
      detail: "Closed account at 150 Racine St SW, Atlanta · $1,073.97 past due · Gas South says it goes to collections on January 5, 2027 · still unread",
      due: "Today",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Approve or skip Brand Deal Bestie’s January 1 batch",
      detail: "46 pitches await approval · nothing was sent · Insense had no new brand replies as of about 2:47 PM ET Friday",
      due: "Today",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Confirm East Point got the 2180 Newnan receipt",
      detail: "Brianna Roy asked Wednesday at 12:12 PM ET for a screenshot with your name visible · the receipt went to permits@ at 1:12 PM ET · no confirmation since",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Pay the East Point permit invoice if it is still unpaid",
      detail: "Res HVAC/Mechanical, PM26-0269, invoice 00109725, $107 · no payment confirmation in Gmail",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Upload the corrected chimney plans",
      detail: "City of Atlanta, BB-202604578, 2901 Browns Mill Rd SE · zoning and buildings plans show 2 different chimney sizes · no revised plans from Washington Design Group in Gmail",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Deliver the KLEONE Reel",
      detail: "Promised on Insense by 5:00 PM ET Monday; Friday’s Brand Deal Bestie note still lists KLĒONE overdue content from Nov 20",
      due: "Carryover",
      done: false,
      priority: "high" as const,
    },
    {
      id: nid("pri"),
      title: "Finish the IRIS rice video",
      detail: "IRIS USA wrote Monday that they look forward to seeing it; Friday’s Brand Deal Bestie note still lists IRIS rice overdue from Dec 18",
      due: "Carryover",
      done: false,
      priority: "normal" as const,
    },
    {
      id: nid("pri"),
      title: "Resend the OLAPLEX pitch",
      detail: "Tuesday’s email bounced: the pr group at olaplex.com would not accept it · no resend is in Gmail",
      due: "Carryover",
      done: false,
      priority: "normal" as const,
    },
    {
      id: nid("pri"),
      title: "Resend the BYOMA pitch",
      detail: "Thursday’s email to partnerships@byoma.com was rejected at 11:18 AM ET · no resend is in Gmail",
      due: "Carryover",
      done: false,
      priority: "normal" as const,
    },
  ];
}

export function saturdayWins() {
  return [
    {
      id: nid("han"),
      initial: "L",
      title: "Lowe’s PO newnam delivered",
      detail: "Delivery confirmation arrived Friday at 11:51 AM ET. Lowe’s says the order was delivered Friday, January 1, at 2180 Newnan St",
      status: "done" as const,
    },
    {
      id: nid("han"),
      initial: "B",
      title: "Return flight was on the calendar",
      detail: "DL 1534, Friday 7:15 AM ET from New Orleans MSY, landing in Atlanta at 8:57 AM ET. This is the calendar entry, not a separate arrival confirmation",
      status: "calendar" as const,
    },
    {
      id: nid("han"),
      initial: "S",
      title: "No new Stan Store orders",
      detail: "The latest order is still Tressa Jasper’s All-In Bestie HQ Bundle, $87, Thursday at 8:43 PM ET. Orders remain 6 and $282",
      status: "checked" as const,
    },
    {
      id: nid("han"),
      initial: "D",
      title: "LawnStarter payment went through overnight",
      detail: "A failed-payment notice came Friday at 8:00 AM ET. At 4:08 AM ET Saturday, LawnStarter confirmed a $54.99 payment and said service access was restored",
      status: "done" as const,
    },
  ];
}

export function applySaturdayBriefing(state: BestieState, date = new Date()): BestieState {
  if (atlantaDateKey(date) !== SATURDAY_BRIEFING_KEY) return state;
  if (state.briefingKey === SATURDAY_BRIEFING_KEY) {
    const team = keepLeadBestie(state.team);
    return team === state.team ? state : { ...state, team };
  }
  const previous = new Map(state.priorities.map((item) => [item.title, item]));
  const briefing = saturdayPriorities().map((item) => {
    const existing = previous.get(item.title);
    return existing ? { ...item, id: existing.id, done: existing.done } : item;
  });
  const keptPriorities = state.priorities.filter(
    (item) => item.detail === "Added by you" || !BRIEFING_PRIORITY_TITLES.has(item.title),
  );
  const keptSchedule = state.schedule.filter(
    (item) => item.detail === "Added by you" || !BRIEFING_SCHEDULE_TITLES.has(item.title),
  );
  return {
    ...state,
    briefingKey: SATURDAY_BRIEFING_KEY,
    note: SATURDAY_NOTE,
    noteStats: { handled: "6", givenBack: "$282" },
    kitSales: {
      amount: "$282",
      count: "6",
      buyers: "Jacqueline G Bland, Mesha Pemberton, Shannon Norman, Ashley Nicole, Tawanda Shumpert, Tressa Jasper",
    },
    carryover: [
      "Gas South still says the past-due balance goes to collections on January 5.",
      "East Point has not confirmed the 2180 Newnan receipt.",
      "The $107 permit invoice still has no payment confirmation in Gmail.",
      "The chimney plans, KLEONE Reel, IRIS rice video, OLAPLEX resend, and BYOMA resend are still open.",
      "Brand Deal Bestie’s January 1 batch of 46 pitches is still waiting on your approval.",
    ],
    waitingCount: 9,
    scheduleDate: SATURDAY_BRIEFING_KEY,
    schedule: [...defaultSchedule(date), ...keptSchedule.filter((item) => !defaultSchedule(date).some((next) => next.title === item.title))],
    priorities: [...briefing, ...keptPriorities.filter((item) => !briefing.some((next) => next.title === item.title))],
    handled: saturdayWins(),
    team: keepLeadBestie(state.team),
  };
}

export function withSeedLists(state: BestieState): BestieState {
  return {
    ...state,
    businessTasks: Array.isArray(state.businessTasks) ? state.businessTasks : defaultBusinessTasks(),
    teamItems: Array.isArray(state.teamItems) ? state.teamItems : defaultTeamItems(state.team),
  };
}
