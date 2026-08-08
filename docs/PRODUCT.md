# Product definition

## User and job

The initial user is a producer or artist facing a specific decision during writing, arrangement, recording, editing, mixing, or mastering. Their job is not “ask an AI about music.” It is to turn ambiguous studio friction into a small, testable next move without giving up authorship.

## Responsible first release

Automation level: **recommendation / draft**.

The assistant:

1. receives a project objective, production stage, creative direction, constraints, and optional approved notes;
2. returns a structured working brief;
3. states its source basis and uncertainty;
4. waits for the user to test, edit, reject, or adopt the recommendation.

It does not save sessions, upload media, change a DAW, contact collaborators, or publish work.

## Experience states

- **Empty:** explains what the brief will contain and what the system will not do.
- **Loading:** names the work being performed without implying certainty.
- **Validation error:** points to recoverable field-level problems.
- **Service error:** preserves form input and offers a retry.
- **Success:** clearly labels the result as a draft and separates priorities, steps, risks, questions, and provenance.
- **Permission denied:** deferred until authentication exists; must not be simulated locally.
- **Partial success:** malformed or incomplete model output is rejected rather than presented as trustworthy.

## Success measures

- Brief generation completion rate
- Time from form start to first testable studio action
- Percentage of recommendations edited, rejected, or accepted
- User-reported usefulness and trust calibration
- Grounding and unsupported-claim rate on the evaluation set
- Safety and privacy incident count

No analytics are included in the scaffold. Instrumentation requires a separate privacy decision.
