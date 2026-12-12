/**
 * Stands in for @vapi-ai/web on builds with the voice demo off (see
 * next.config.ts and lib/voiceDemo.ts), so the SDK never ships there.
 * Nothing constructs it: the UI doesn't offer a call when CALLS_ON is false.
 */
export default class VapiStub {
  constructor() {
    throw new Error("voice-calls-off");
  }
}
