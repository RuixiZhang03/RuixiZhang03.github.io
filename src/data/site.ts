/**
 * Single source of truth for the personal content on the home page.
 *
 * Everything the home page renders lives here: hero copy, the index card on
 * the right, the closing note. Keep this file boring and honest — only put
 * things on it that are true today.
 */

export const profile = {
  name: "Ruixi Zhang",
  nameCn: "张睿曦",
  role: "M.S. student in Computer Science",
  affiliation: "Institute of Computing Technology, CAS",
  location: "Beijing, China",
  email: "zhangruixi0906@outlook.com",
  github: "https://github.com/RuixiZhang03",

  /** One-line positioning statement shown above the name. */
  kicker: "ML systems · AI infrastructure",

  /** Short paragraphs under the name. Keep it to two. */
  lede: [
    "I'm a master's student in computer science at the Institute of Computing Technology, Chinese Academy of Sciences. I'm interested in the layer below the model API: GPU kernels, cluster scheduling, and the compilers that turn a model into something a machine can actually run.",
    "This site collects notes from reading and from small experiments — mostly about how attention and scheduling behave on real hardware, plus the occasional detour.",
  ],
};

/** Right-hand index card. Facts only: no aspirations, no invented projects. */
export const facts = [
  {
    label: "Affiliation",
    value: "Institute of Computing Technology, Chinese Academy of Sciences",
  },
  {
    label: "Based in",
    value: "Beijing, China",
  },
  {
    label: "Email",
    value: "zhangruixi0906@outlook.com",
    href: "mailto:zhangruixi0906@outlook.com",
  },
  {
    label: "GitHub",
    value: "github.com/RuixiZhang03",
    href: "https://github.com/RuixiZhang03",
  },
];

export const closing = {
  heading: "Say hello",
  body: "If you're working on kernels, schedulers, or anything close to the metal — or just want to argue about whether a compiler should be doing this instead of me — email is the fastest way to reach me.",
};
