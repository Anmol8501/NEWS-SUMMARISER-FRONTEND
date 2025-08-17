// Mock API now, will switch to real backend later
export async function summarize({ url = null, text = null, mode = "neutral" }) {
  return mockSummarize({ url, text, mode });
}

function wait(ms) {
  return new Promise(res => setTimeout(res, ms));
}

async function mockSummarize({ url, text, mode }) {
  await wait(800); // simulate delay
  const style =
    mode === "kid" ? "Simple: " :
    mode === "fact-only" ? "Facts: " :
    "";
  return {
    summary: style + "This is a mock summary for testing in VS Code without backend.",
    bias: "Neutral"
  };
}
