# Mermaid Diagrams

Each code block below is a Mermaid diagram rendered in reading mode. Use them to check diagram background, fonts, edges, node fills, and label colors.

## Flowchart

```mermaid
flowchart TD
  A[Start] --> B{Continue?}
  B -- Yes --> C[Run Task]
  B -- No --> D[End]
  C --> E([Done])
  D --> E

  subgraph Subflow
    C --> F[Step 1]
    F --> G[Step 2]
  end

  classDef success fill:#aed6a9,stroke:#6f9f83,color:#1f3a2a;
  class C,E success;
```

## Flowchart (Horizontal and Branching)

```mermaid
flowchart LR
  A[Input] --> B[Process]
  A --> C[Validate]
  B --> D[Output]
  C --> D
  D --> E{Pass?}
  E -- Yes --> F[Save]
  E -- No --> G[Report Error]
```

## Sequence Diagram

```mermaid
sequenceDiagram
  autonumber
  participant U as User
  participant S as Server
  participant DB as Database

  U->>S: Login request
  activate S
  S->>DB: Query user
  DB-->>S: User record
  S-->>U: Login succeeded
  deactivate S

  Note over U,S: Retry flow below

  loop At most three times
    U->>S: Retry
  end

  alt Success
    S-->>U: 200 OK
  else Failure
    S-->>U: 500 Error
  end
```

## Class Diagram

```mermaid
classDiagram
  class Animal {
    +String name
    +int age
    +makeSound() void
  }

  class Dog {
    +fetch() void
  }

  class Cat {
    +purr() void
  }

  Animal <|-- Dog
  Animal <|-- Cat
  Dog --> Cat : friends
```

## State Diagram

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Running: start
  Running --> Idle: stop
  Running --> Error: fail
  Error --> Idle: reset
  Running --> Done: finish
  Done --> [*]

  state Running {
    [*] --> Working
    Working --> Paused: pause
    Paused --> Working: resume
  }
```

## ER Diagram

```mermaid
erDiagram
  USER ||--o{ ORDER : places
  ORDER ||--|{ LINE_ITEM : contains
  PRODUCT ||--o{ LINE_ITEM : references

  USER {
    string id
    string name
    string email
  }

  ORDER {
    string id
    date created_at
    float total
  }

  LINE_ITEM {
    int quantity
    float price
  }
```

## Gantt Chart

```mermaid
gantt
  title Project Plan
  dateFormat YYYY-MM-DD
  axisFormat %m-%d

  section Design
  Requirements analysis :a1, 2026-01-01, 7d
  Prototype design :a2, after a1, 5d

  section Development
  Feature implementation :b1, after a2, 10d
  Integration testing :b2, after b1, 4d

  section Testing
  Unit testing :c1, after b1, 5d
  Acceptance testing :c2, after c1, 3d
```

## Pie Chart

```mermaid
pie title Time Allocation
  "Work" : 40
  "Study" : 25
  "Rest" : 20
  "Other" : 15
```

## User Journey

```mermaid
journey
  title A Day
  section Morning
    Wake up: 5: Me
    Breakfast: 3: Me
    Commute: 4: Me
  section Afternoon
    Work: 4: Me
    Meeting: 2: Me
  section Evening
    Reading: 5: Me
    Rest: 5: Me
```

## Mindmap

```mermaid
mindmap
  root((Rainbow))
    Colors
      Dark
      Light
      Wallpaper
    Typography
      Headings
      Lists
      Tables
    Code
      Inline
      Code blocks
```

## Timeline

```mermaid
timeline
  title Version Timeline
  2024 : Initial release
       : Dark theme
  2025 : Light theme
       : Table cards
  2026 : Unified semantic roles
       : Background image mode
```

## GitGraph

```mermaid
gitGraph
  commit id: "init"
  commit id: "base"
  branch develop
  checkout develop
  commit id: "feature-a"
  commit id: "feature-b"
  checkout main
  merge develop
  commit id: "release"
```

## Quadrant Chart

```mermaid
quadrantChart
  title Priority
  x-axis Low Impact --> High Impact
  y-axis Low Urgency --> High Urgency
  quadrant-1 Do Now
  quadrant-2 Plan
  quadrant-3 Skip
  quadrant-4 Delegate
  A: [0.7, 0.8]
  B: [0.3, 0.6]
  C: [0.8, 0.3]
  D: [0.2, 0.2]
```

## Styled Diagram with Links

```mermaid
flowchart LR
  A((A)) --> B[ B ]
  A --> C[ C ]
  B --> D[(Database)]
  C --> D
  D --> E{{End}}
  linkStyle 0 stroke:#ff4d6d,stroke-width:2px;
  linkStyle 1 stroke:#4cc9f0,stroke-width:2px;
```

Back to [[Index]].
