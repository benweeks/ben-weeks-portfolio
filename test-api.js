const Anthropic = require('@anthropic-ai/sdk');
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

async function test(model) {
  try {
    await client.messages.create({
      model: model,
      max_tokens: 10,
      messages: [{ role: "user", content: "hi" }]
    });
    console.log(`[SUCCESS] ${model}`);
  } catch(e) {
    console.log(`[FAIL] ${model} - ${e.message}`);
  }
}

async function run() {
  await test('claude-3-5-sonnet-20241022');
  await test('claude-3-haiku-20240307');
  await test('claude-3-sonnet-20240229');
  await test('claude-2.1');
}
run();
