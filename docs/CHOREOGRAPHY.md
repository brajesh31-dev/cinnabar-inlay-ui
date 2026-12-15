# Choreography and meaningful states

| Control | Normal movement | Source of truth |
| --- | --- | --- |
| Pearl Fold | Latch twist first, left/right leaf travel in separate phases, then shell reveal | Native disclosure and the reflected `open` attribute |
| Seal Selector | Brief visual emphasis around the selected plaque | Checked native radio and named form value |
| Tea Timer | Ring and lamp respond to remaining time; elapsed-time updates continue without decorative motion | Deadline-derived remaining milliseconds and ready/running/paused/done state |

```mermaid
sequenceDiagram
  participant U as Native user action
  participant S as Semantic state
  participant H as Host event
  participant V as Visual layer
  U->>S: Open, choose, or start
  S-->>H: Composed event
  alt reduced motion
    S->>V: Final state without decoration
  else normal motion
    S->>V: Staged reveal or bounded progression
  end
```

Test the original Pearl Fold at distinct moments: the first latch motion should precede leaf travel, and the pearl opacity should remain zero until the late reveal. Then test the fully open state and the same state with reduced motion. Do not use these sampled frames to infer UI state in an embedding. For Seal Selector, compare `FormData` with the radio selection; for Tea Timer, verify pause and disconnect stop scheduling. See [Verification](VERIFICATION.md).
