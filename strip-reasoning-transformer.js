module.exports = class StripReasoningTransformer {
  name = "strip-reasoning";

  async transformRequestIn(e) {
    const body = { ...e };
    delete body.reasoning;
    delete body.disable_reasoning;
    delete body.thinking;
    return body;
  }

  async transformResponseOut(e) {
    return e;
  }
};
