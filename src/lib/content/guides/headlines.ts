import type { Guide } from "./types";

export const headlinesGuide: Guide = {
  slug: "how-to-write-a-headline",
  topic: "Posts and headlines",
  title: "How to Write a Headline: 30 Examples",
  heading: "How to write a headline people want to read, with 30 examples",
  description:
    "A practical way to write clear headlines: 12 weak headlines rewritten, 6 patterns with 18 examples, how long to make them, and how to avoid clickbait.",
  published: "2026-12-23",
  updated: "2026-12-23",
  readMinutes: 5,
  tool: "headline-generator",
  toolPitch: "Paste your article to get several headline options based on what it says.",
  intro: [
    "A headline has one job: help the right reader decide to keep going. It doesn't have to be clever. Most weak headlines aren't boring, they're vague, and that's easy to fix.",
    "All the examples here are invented to show the technique.",
  ],
  blocks: [
    {
      h: "Start with the answer to one question",
      p: [
        "Before writing the headline, finish this sentence: \"After reading this, you'll be able to…\" or \"…you'll know…\" If you can't finish it, the article itself probably needs a clearer point.",
        "Suppose the answer is \"you'll know how to keep basil alive indoors through winter\". You already have a decent headline: \"How to Keep Basil Alive Indoors This Winter\".",
      ],
    },
    {
      h: "12 weak headlines, rewritten",
      table: {
        head: ["Vague", "Clearer"],
        rows: [
          ["Some Thoughts on Saving Money", "How We Cut Our Food Bill Without Eating Worse"],
          ["Interview Tips", "What to Say When They Ask About a Gap in Your CV"],
          ["Our Summer Newsletter", "New Opening Hours and Two Free Workshops in July"],
          ["The Importance of Sleep", "Why You Wake at 3 a.m. and What Can Help"],
          ["Everything About Running", "Your First 5K: An Eight-Week Plan for Beginners"],
          ["Website Update", "You Can Now Pay by Card on Our Website"],
          ["Better Photos", "Better Phone Photos in Low Light, Without a Flash"],
          ["A Guide to Email", "How to Ask for a Deadline Extension by Email"],
          ["Changes to Bus Services", "Route 12 Stops Running on Sundays From March"],
          ["Pet Care Advice", "Signs Your Cat Is in Pain, and When to Call a Vet"],
          ["Learning Languages", "How to Keep Up Your Spanish When You Have 10 Minutes a Day"],
          ["Local Business News", "Family Bakery Reopens Six Months After Fire"],
        ],
      },
      after: ["Nearly every fix does the same thing. It swaps a broad topic for a specific problem, person, place or time."],
    },
    {
      h: "Six patterns that work, with 18 examples",
      level: "h2",
      p: ["Patterns give you a starting point when you're stuck. Pick the one that matches what the article really does."],
    },
    {
      h: "1. How to do something, with a condition",
      level: "h3",
      ul: ["How to Paint a Room Without Moving the Furniture Out", "How to Study When Your House Is Noisy", "How to Return an Online Order Without the Box"],
    },
    {
      h: "2. A list with a clear purpose",
      level: "h3",
      ul: ["7 Questions to Ask Before You Rent a Flat", "5 Dinners You Can Make From a Bag of Lentils", "9 Words That Make an Email Sound Unsure"],
    },
    {
      h: "3. The mistake",
      level: "h3",
      ul: ["The Watering Mistake That Kills Most Houseplants", "Why Your Bread Is Dense, and How to Fix It", "What People Get Wrong About Notice Periods"],
      after: ["Only use \"most\" if your article shows it's true. Otherwise write \"The Watering Mistake That Can Kill Your Houseplants\"."],
    },
    {
      h: "4. A comparison",
      level: "h3",
      ul: ["Renting or Buying Tools: Which Costs Less?", "Paper or Digital Planner: How to Choose", "Direct Flight or Stopover? What the Cheaper Fare Leaves Out"],
    },
    {
      h: "5. The real question",
      level: "h3",
      ul: ["Can You Freeze Cooked Rice?", "Do You Need a Visa to Change Planes?", "Is It Rude to Leave a Party Early?"],
    },
    {
      h: "6. The plain news",
      level: "h3",
      ul: ["Library to Open on Sundays From April", "Council Approves New Cycle Lane on Station Road", "School Trip Moved to 14 May"],
    },
    {
      h: "Curiosity or clickbait?",
      p: [
        "Curiosity is fine if the article pays it off. Clickbait hides the useful part or promises more than you deliver.",
        "\"You Won't Believe What This Teacher Did\" tells readers nothing. \"This Teacher Marks Essays by Voice Note, and Students Read the Feedback\" is still interesting, and it's honest. Test yours by reading the headline, then the article: would a reader feel tricked?",
      ],
    },
    {
      h: "How long should a headline be?",
      p: [
        "Long enough to be specific. Google hasn't set a fixed length for page titles, but it does shorten long ones to fit the screen. Around 60 characters is a common rule of thumb, not an official limit.",
        "Put the important words first, so a shortened title still makes sense. \"Your First 5K: An Eight-Week Plan for Beginners\" survives being cut better than \"An Eight-Week Plan for Beginners Who Want to Run Their First 5K\".",
      ],
    },
    {
      h: "A five-minute routine",
      ol: [
        "Write the plainest version first. It's often close to the final one.",
        "Write five more, using a different pattern each time.",
        "Cross out any the article doesn't fully back up.",
        "Replace one vague word in each with a number, name, place or time.",
        "Read your top two to someone and ask what they'd expect to find. Pick the one they get right.",
      ],
    },
  ],
  faq: [
    {
      question: "Should I write the headline first or last?",
      answer: "Write a rough one first to keep the article focused, then rewrite it at the end when you know what the piece really says.",
    },
    {
      question: "Should headlines use title case or sentence case?",
      answer: "Either is fine. Many news sites and modern websites use sentence case, and many magazines and books use title case. Choose one and use it everywhere.",
    },
    {
      question: "Do numbers make headlines better?",
      answer: "They help when they tell readers something real, such as how many steps to expect. Adding a number to a thin article won't improve it.",
    },
    {
      question: "Can the page title and the headline be different?",
      answer: "Yes. The page title appears in search results and the headline appears on the page. They should make the same promise, even if the wording differs.",
    },
  ],
  related: ["introduction-generator", "case-converter", "character-counter"],
};
