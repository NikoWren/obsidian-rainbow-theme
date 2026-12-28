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

## Flowchart: Node Shapes and Nested Subgraphs

```mermaid
flowchart TD
  A[Rectangle] --> B(Rounded)
  B --> C([Stadium])
  C --> D[[Subroutine]]
  D --> E[(Database)]
  E --> F((Circle))
  F --> G{Decision}
  G --> H{{Hexagon}}
  H --> I[/Parallelogram/]
  I --> J[\Reverse parallelogram\]
  J --> K[/Trapezoid\]
  K --> L[\Trapezoid/]
  L --> M>Flag]
  M --> N[End]

  subgraph Outer
    O[Outer node] --> P[Inner node]
    subgraph Inner
      P --> Q[Deeper node]
    end
  end

  N --> O
```

## Sequence Diagram: Fragments and Notes

```mermaid
sequenceDiagram
  autonumber
  actor U as User
  box rgba(160, 110, 210, 0.18) Server
    participant A as Gateway
    participant S as App
  end
  participant DB as Database

  U->>A: Request
  activate A
  A->>S: Forward
  activate S
  S->>DB: Query
  DB-->>S: Result
  S-->>A: Response
  deactivate S
  A-->>U: Return
  deactivate A

  Note right of S: Regular note
  Note over A,DB: Cross-participant note

  rect rgba(90, 130, 190, 0.14)
    par Parallel requests
      S->>DB: Write log
    and
      S->>DB: Update cache
    end
  end

  critical Critical operation
    S->>DB: Commit transaction
  option Failure
    S->>DB: Roll back
  end

  opt Optional
    S-->>U: Push notification
  end

  break Interrupt
    U->>A: Cancel
  end
```

## Class Diagram: Relationships and Generics

```mermaid
classDiagram
  direction LR

  class Shape {
    <<abstract>>
    #String color
    +area() double
  }

  class Drawable {
    <<interface>>
    +draw() void
  }

  class Circle {
    +double radius
    +area() double
    +draw() void
  }

  class Rect {
    +double width
    +double height
    +area() double
    +draw() void
  }

  class Canvas {
    +List~Shape~ shapes
    +add(Shape s) void
  }

  Shape <|-- Circle
  Shape <|-- Rect
  Drawable <|.. Circle
  Canvas o-- Shape : contains
  Canvas *-- Rect : owns
  Circle --> Drawable : uses
  Shape ..> Canvas : depends
  note for Circle "area = πr²"
```

## State Diagram: Concurrency and Choice

```mermaid
stateDiagram-v2
  direction LR

  [*] --> Idle

  state "Processing" as Processing {
    [*] --> Step1
    Step1 --> Step2 : Next step
    Step2 --> [*]
  }

  state fork_state <<fork>>
  state join_state <<join>>
  state choice_state <<choice>>

  Idle --> Processing : Start
  Processing --> fork_state : Parallel
  fork_state --> TaskA
  fork_state --> TaskB
  TaskA --> join_state
  TaskB --> join_state
  join_state --> choice_state : Aggregate
  choice_state --> Done : Success
  choice_state --> Error : Failure
  Done --> [*]
  Error --> Idle : Retry

  note right of Processing : Composite state
```

## ER Diagram: Complete Relationships

```mermaid
erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ ORDER_ITEM : contains
  PRODUCT ||--o{ ORDER_ITEM : "included in"
  CUSTOMER }|..|{ ADDRESS : "has"
  ORDER }o..o{ INVOICE : "billed by"

  CUSTOMER {
    string id PK
    string name
    string email UK
    string phone "phone number"
  }

  ORDER {
    string id PK
    date created_at
    decimal total
    string status
  }

  ORDER_ITEM {
    string order_id FK
    string product_id FK
    int quantity
    decimal price
  }

  PRODUCT {
    string id PK
    string name
    decimal price
  }

  ADDRESS {
    string id PK
    string city
    string street
  }

  INVOICE {
    string id PK
    date issued_at
    decimal amount
  }
```

## Gantt Chart: Status and Milestones

```mermaid
gantt
  title Release Plan
  dateFormat YYYY-MM-DD
  axisFormat %m-%d
  todayMarker off
  excludes weekends

  section Preparation
  Requirements freeze :done, req, 2026-03-01, 5d
  Design review :done, des, after req, 4d

  section Development
  Backend development :active, dev1, after des, 10d
  Frontend development :dev2, after des, 8d
  Integration testing :crit, dev3, after dev1, 4d

  section Release
  Canary release :milestone, m1, after dev3, 0d
  Full release :crit, m2, after m1, 0d
```

## Timeline: With Sections

```mermaid
timeline
  title Timeline with sections
  section Early
    2020 : Project kickoff
         : Prototype completed
    2021 : First release
  section Recent
    2024 : Theme release
    2025 : Multi-platform support
```

## Mind Map: Node Shapes

```mermaid
mindmap
  root((Center))
    rect[Rectangle branch]
      Child one
      Child two
    round(Rounded branch)
      Child three
    circle((Circle branch))
      Child four
    hex{{Hexagon branch}}
      Child five
    cloud))Cloud branch((
      Child six
```

## Git Graph: Branches and Tags

```mermaid
gitGraph
  commit id: "init"
  branch develop
  checkout develop
  commit id: "feat-a"
  commit id: "feat-b" tag: "v0.1"
  checkout main
  merge develop tag: "v1.0"
  branch hotfix
  checkout hotfix
  commit id: "fix-1"
  checkout main
  merge hotfix tag: "v1.0.1"
  commit id: "release" type: HIGHLIGHT
```

## Requirement Diagram

```mermaid
requirementDiagram
  requirement login {
    id: 1
    text: "Users can log in with username and password"
    risk: medium
    verifymethod: test
  }

  functionalRequirement security {
    id: 2
    text: "Passwords must be transmitted encrypted"
    risk: high
    verifymethod: inspection
  }

  element loginPage {
    type: ui
    docref: docs/login.md
  }

  designConstraint response {
    id: 3
    text: "Login response under 2 seconds"
    risk: low
    verifymethod: analysis
  }

  loginPage - satisfies -> login
  login - derives -> security
  login - verifies -> response
```

## C4 Context Diagram

```mermaid
C4Context
  title System Context Diagram
  Person(user, "User", "End user who uses the system")
  System(app, "Application", "Provides core business capabilities")
  System_Ext(pay, "Payment Platform", "Third-party payment")
  SystemDb(db, "Database", "Stores business data")

  Rel(user, app, "Uses", "HTTPS")
  Rel(app, pay, "Calls payment", "API")
  Rel(app, db, "Reads/writes", "SQL")
```

## Sankey Diagram

```mermaid
sankey-beta
  Home,Product,10
  Home,Docs,5
  Product,Checkout,6
  Product,Leave,4
  Docs,Leave,5
  Checkout,Complete,6
  Leave,Exit,9
```

## XY Chart

```mermaid
xychart-beta
  title "Monthly Visits"
  x-axis ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
  y-axis "Visits" 0 --> 100
  bar [30, 45, 40, 60, 75, 90]
  line [25, 40, 50, 55, 70, 85]
```

## Block Diagram

```mermaid
block-beta
  columns 3
  A["Frontend"]:2 B["Gateway"]
  C["Service A"] D["Service B"] E["Service C"]
  F["Database"]:3
  A --> B
  B --> C
```

## Packet Diagram

```mermaid
packet-beta
  0-7: "Version"
  8-15: "Header Length"
  16-31: "Total Length"
  32-47: "Identification"
  48-63: "Flags and Fragment Offset"
  64-127: "Source and Destination Address"
```

## Kanban

```mermaid
kanban
  todo[To Do]
    t1[Check minimal mode styles]
    t2[Organize example notes]
  doing[In Progress]
    t3[Fix theme details]
  done[Done]
    t4[Build example vault]
```

Back to [[Index]].
