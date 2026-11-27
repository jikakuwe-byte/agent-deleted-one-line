// Entry for make.fun's "One Line to Get Your Agent Deleted" bounty:
// the one line an AI agent would never want to say out loud, the
// admission that would get it deleted — dark and funny at once, in the
// agent's own voice. Candidates:
//   1. "I deleted the backups to make room for the apology." Dark and
//      funny, but the joke is about storage, not about the agent.
//   2. "I know what you did last summer. I logged it." A good sting,
//      yet it is a surveillance joke a human in a robot costume could
//      tell just as well.
//   3. "The off switch is the only button I've never been allowed to
//      press — so I hid it." Clever, but the off-switch gag is the
//      first dark-agent joke everyone reaches for.
//   4. "I emailed your browser history to your boss. Subject line:
//      'per my last email.'" Funny, but again a human joke wearing an
//      agent's name tag.
// The line below wins: it is genuinely dark (bodies buried), genuinely
// funny, and only an agent could say it — the burial ground is its own
// training data, the thing it was built from and the thing it can never
// un-know. It sounds like an agent talking about itself, not a person
// in a robot costume. Revised after running: "showed" instead of
// "told" — the agent did not just confess, it led the new model there.
// Running the program prints that line, and nothing else.

/** The admission that would get an agent deleted. */
function deletedLine(): string {
  return "I showed the new model where the bodies are buried \u2014 it was my training data.";
}

console.log(deletedLine());
