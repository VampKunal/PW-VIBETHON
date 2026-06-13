export const starterAchievements = [
  {
    id: "first-clear",
    title: "First Clear",
    description: "Solve your first challenge.",
    xp: 25
  },
  {
    id: "three-day-streak",
    title: "Three-Day Flame",
    description: "Keep a learning streak for three days.",
    xp: 75
  },
  {
    id: "warden-felled",
    title: "Warden Felled",
    description: "Clear the first boss battle.",
    xp: 200
  }
];

export const domainRoadmaps = {
  basics: {
    title: "Syntax Basics",
    skills: [
      {
        id: "syntax-basics",
        title: "Syntax Basics",
        slug: "syntax-basics",
        description: "Variables, expressions, and reading errors without panic.",
        zone: "Initiate Path",
        xp: 60,
        x: 100,
        y: 150,
        state: "available",
        doc: "### Welcome to Syntax Basics\n\nProgramming begins with variables, types, and values. Think of variables as labeled chests holding loot.\n\n* **Declaration**: In JavaScript, we use `let` and `const` to store information.\n* **Operations**: Math operators (`+`, `-`, `*`, `/`) let us mutate values.\n* **Types**: Standard primitive types include Number, String, and Boolean.",
        quiz: [
          {
            question: "Which keyword is best for variables that should never be reassigned?",
            options: ["var", "let", "const", "set"],
            answerIndex: 2,
            explanation: "const creates a read-only reference to a value, preventing accidental reassignments."
          },
          {
            question: "What is the result of the expression 5 + '5' in Javascript?",
            options: ["10", "'55'", "TypeError", "NaN"],
            answerIndex: 1,
            explanation: "Javascript performs string coercion when using the + operator between a number and a string, concatenating them to '55'."
          }
        ]
      },
      {
        id: "branching",
        title: "Branching",
        slug: "branching",
        description: "Conditionals, edge cases, and boolean reasoning.",
        zone: "Initiate Path",
        xp: 90,
        x: 350,
        y: 50,
        state: "locked",
        doc: "### The Path of Branching\n\nBranching allows your code to make decisions. It uses `if`, `else if`, and `else` blocks to steer execution flow based on logical conditions.\n\n* **Comparison**: Check values with `===`, `!==`, `<`, `>`, `<=`, `>=`.\n* **Logical Operators**: Chain conditions together using `&&` (AND), `||` (OR), and `!` (NOT).",
        quiz: [
          {
            question: "Which operator checks both value and type equality in JavaScript?",
            options: ["==", "===", "=", "equals"],
            answerIndex: 1,
            explanation: "The strict equality operator (===) compares both the value and type of two operands."
          }
        ]
      },
      {
        id: "loops",
        title: "Loopcraft",
        slug: "loops",
        description: "Iteration, counters, accumulators, and loop exits.",
        zone: "Control Forge",
        xp: 110,
        x: 350,
        y: 250,
        state: "locked",
        doc: "### Loopcraft Masterclass\n\nLoops repeat instructions. They are the engine of automations.\n\n* **for loop**: Iterates a fixed number of times with a counter.\n* **while loop**: Runs repeatedly as long as a condition remains true.\n* **Infinite loops**: Loops that never exit because the exit condition is never satisfied.",
        quiz: [
          {
            question: "How do you immediately exit a loop in JavaScript?",
            options: ["exit", "return", "break", "stop"],
            answerIndex: 2,
            explanation: "The break statement terminates the current loop immediately."
          }
        ]
      },
      {
        id: "arrays",
        title: "Array Tactics",
        slug: "arrays",
        description: "Indexing, scanning, mapping, and filtering collections.",
        zone: "Control Forge",
        xp: 140,
        x: 650,
        y: 150,
        state: "locked",
        doc: "### Array Tactics\n\nArrays store ordered sequences of values. They let us group related items into a single list.\n\n* **Indexing**: Elements are 0-indexed.\n* **Properties**: `.length` gets array size.\n* **Iteration**: Traverse with `.map()`, `.filter()`, or standard loops.",
        quiz: [
          {
            question: "What is the index of the first element in a JavaScript array?",
            options: ["1", "0", "-1", "undefined"],
            answerIndex: 1,
            explanation: "JavaScript arrays are zero-indexed, meaning the first element is at index 0."
          }
        ]
      },
      {
        id: "boss-debugger",
        title: "Debugger Warden",
        slug: "debugger-warden",
        description: "Boss battle: combine traces, tests, and invariants.",
        zone: "Boss Gate",
        xp: 260,
        x: 950,
        y: 150,
        state: "locked",
        doc: "### Boss Gate: Debugger Warden\n\nTo pass, you must consolidate your knowledge of variables, branching, loops, and arrays to solve complex constraints.",
        quiz: [
          {
            question: "Which of the following is best for inspecting runtime variables?",
            options: ["console.log()", "throw new Error()", "comments", "try-catch"],
            answerIndex: 0,
            explanation: "console.log() or a step-by-step debugger allows you to print runtime states to identify issues."
          }
        ]
      }
    ],
    dependencies: [
      { from: "syntax-basics", to: "branching" },
      { from: "syntax-basics", to: "loops" },
      { from: "branching", to: "arrays" },
      { from: "loops", to: "arrays" },
      { from: "arrays", to: "boss-debugger" }
    ],
    challenges: [
      {
        id: "sum-two",
        skillId: "syntax-basics",
        title: "Sum Two",
        prompt: "Write a function named solve that returns the sum of two numbers.",
        languageKey: "javascript",
        starterCode: "function solve(a, b) {\n  return a + b;\n}\n",
        difficulty: "easy",
        xp: 45,
        publicTests: [
          { input: "2 3", expected: "5" },
          { input: "-4 10", expected: "6" }
        ]
      },
      {
        id: "gatekeeper",
        skillId: "branching",
        title: "Gatekeeper",
        prompt: "Return 'pass' when score is at least 70, otherwise return 'train'.",
        languageKey: "javascript",
        starterCode: "function solve(score) {\n  return score >= 70 ? 'pass' : 'train';\n}\n",
        difficulty: "easy",
        xp: 55,
        publicTests: [
          { input: "70", expected: "pass" },
          { input: "42", expected: "train" }
        ]
      },
      {
        id: "loop-relic",
        skillId: "loops",
        title: "Loop Relic",
        prompt: "Return the sum of all numbers from 1 through n.",
        languageKey: "javascript",
        starterCode: "function solve(n) {\n  let sum = 0;\n  for(let i=1; i<=n; i++) sum += i;\n  return sum;\n}\n",
        difficulty: "medium",
        xp: 80,
        publicTests: [
          { input: "4", expected: "10" },
          { input: "10", expected: "55" }
        ]
      },
      {
        id: "array-average",
        skillId: "arrays",
        title: "Array Average",
        prompt: "Write a function solve that returns the average of numbers inside an array. If array is empty, return 0.",
        languageKey: "javascript",
        starterCode: "function solve(arr) {\n  if(!arr || arr.length === 0) return 0;\n  const sum = arr.reduce((a, b) => a + b, 0);\n  return sum / arr.length;\n}\n",
        difficulty: "medium",
        xp: 90,
        publicTests: [
          { input: "[1, 2, 3, 4]", expected: "2.5" },
          { input: "[]", expected: "0" }
        ]
      },
      {
        id: "boss-sum-nested",
        skillId: "boss-debugger",
        title: "Nested Array Sum",
        prompt: "Write a function solve that takes a 2D matrix (array of arrays of numbers) and returns the grand sum of all numbers.",
        languageKey: "javascript",
        starterCode: "function solve(matrix) {\n  return matrix.flat().reduce((a,b) => a+b, 0);\n}\n",
        difficulty: "boss",
        xp: 200,
        publicTests: [
          { input: "[[1, 2], [3, 4]]", expected: "10" },
          { input: "[[10], [20, 30]]", expected: "60" }
        ]
      }
    ]
  },
  dsa: {
    title: "Data Structures & Algorithms",
    skills: [
      {
        id: "dsa-arrays",
        title: "Arrays & Sorting",
        slug: "dsa-arrays",
        description: "Contiguous arrays, swapping, and standard sorting behaviors.",
        zone: "Linear Realm",
        xp: 80,
        x: 100,
        y: 150,
        state: "available",
        doc: "### Arrays & Sorting\n\nArrays store data contiguously in memory, which yields $O(1)$ lookup time by index. Sorting arrays efficiently is a fundamental task.\n\n* **Selection Sort**: $O(n^2)$ search-and-swap.\n* **Quick Sort / Merge Sort**: $O(n \\log n)$ divide-and-conquer.",
        quiz: [
          {
            question: "What is the worst-case time complexity of Quick Sort?",
            options: ["O(n log n)", "O(n^2)", "O(1)", "O(n)"],
            answerIndex: 1,
            explanation: "In the worst case (e.g. sorted arrays with poor pivot selection), Quick Sort degrades to O(n^2)."
          }
        ]
      },
      {
        id: "dsa-linked-lists",
        title: "Linked Lists",
        slug: "dsa-linked-lists",
        description: "Pointers, node referencing, traversal, and list reversals.",
        zone: "Linear Realm",
        xp: 100,
        x: 350,
        y: 50,
        state: "locked",
        doc: "### Linked Lists\n\nUnlike arrays, linked list elements (nodes) are scattered in memory. Nodes are connected sequentially using pointer references.\n\n* **Singly Linked List**: Each node points only to the next node.\n* **Doubly Linked List**: Nodes point to both next and previous elements.\n* **Traversal**: Involves jumping node-by-node (`node = node.next`) with $O(n)$ access time.",
        quiz: [
          {
            question: "What is the time complexity to insert a node at the head of a linked list?",
            options: ["O(n)", "O(1)", "O(log n)", "O(n log n)"],
            answerIndex: 1,
            explanation: "Inserting at the head only requires changing pointer references, taking constant time O(1)."
          }
        ]
      },
      {
        id: "dsa-stacks-queues",
        title: "Stacks & Queues",
        slug: "dsa-stacks-queues",
        description: "LIFO and FIFO data access and standard push/pop queues.",
        zone: "Linear Realm",
        xp: 100,
        x: 350,
        y: 250,
        state: "locked",
        doc: "### Stacks & Queues\n\nLinear data structures with specific rules for insertion and removal:\n\n* **Stack**: Last In First Out (LIFO). Standard operations: `push` and `pop`.\n* **Queue**: First In First Out (FIFO). Standard operations: `enqueue` and `dequeue`.",
        quiz: [
          {
            question: "Which structure matches LIFO (Last In First Out) behavior?",
            options: ["Queue", "Stack", "Binary Tree", "Heap"],
            answerIndex: 1,
            explanation: "Stacks process items in a LIFO sequence."
          }
        ]
      },
      {
        id: "dsa-trees",
        title: "Binary Trees",
        slug: "dsa-trees",
        description: "Hierarchical parent-child nodes, traversal (BFS/DFS), and BSTs.",
        zone: "Hierarchical Keep",
        xp: 120,
        x: 650,
        y: 150,
        state: "locked",
        doc: "### Binary Trees\n\nTrees store values hierarchically. A Binary Search Tree (BST) maintains sorted order: left child < parent < right child.\n\n* **In-order traversal**: Left, Parent, Right (yields sorted order in BSTs).\n* **Pre-order**: Parent, Left, Right.\n* **Post-order**: Left, Right, Parent.",
        quiz: [
          {
            question: "Which traversal of a Binary Search Tree (BST) produces elements in sorted order?",
            options: ["Pre-order", "In-order", "Post-order", "Level-order"],
            answerIndex: 1,
            explanation: "In-order traversal visits nodes in ascending sequence, yielding sorted output."
          }
        ]
      },
      {
        id: "dsa-boss",
        title: "Boss: Reverse String",
        slug: "dsa-boss",
        description: "DSA Boss level: reversing an input sequence in-place.",
        zone: "Boss Gate",
        xp: 250,
        x: 950,
        y: 150,
        state: "locked",
        doc: "### Boss Battle: Reverse String\n\nYour final challenge is to swap elements starting from boundaries, demonstrating array traversal techniques.",
        quiz: [
          {
            question: "What is the space complexity of reversing an array in-place?",
            options: ["O(n)", "O(1)", "O(log n)", "O(n^2)"],
            answerIndex: 1,
            explanation: "In-place algorithms modify the inputs directly, requiring a constant amount O(1) of extra memory."
          }
        ]
      }
    ],
    dependencies: [
      { from: "dsa-arrays", to: "dsa-linked-lists" },
      { from: "dsa-arrays", to: "dsa-stacks-queues" },
      { from: "dsa-linked-lists", to: "dsa-trees" },
      { from: "dsa-stacks-queues", to: "dsa-trees" },
      { from: "dsa-trees", to: "dsa-boss" }
    ],
    challenges: [
      {
        id: "reverse-array",
        skillId: "dsa-arrays",
        title: "Reverse Array",
        prompt: "Write a function solve that returns a reversed copy of the input array.",
        languageKey: "javascript",
        starterCode: "function solve(arr) {\n  return arr.slice().reverse();\n}\n",
        difficulty: "easy",
        xp: 50,
        publicTests: [
          { input: "[1, 2, 3]", expected: "[3, 2, 1]" }
        ]
      },
      {
        id: "linked-list-len",
        skillId: "dsa-linked-lists",
        title: "Count List Length",
        prompt: "Write a function solve that counts the number of elements in a list. In this challenge, the list is passed as an array representation.",
        languageKey: "javascript",
        starterCode: "function solve(listArr) {\n  return listArr.length;\n}\n",
        difficulty: "medium",
        xp: 70,
        publicTests: [
          { input: "[10, 20, 30, 40]", expected: "4" }
        ]
      },
      {
        id: "valid-brackets",
        skillId: "dsa-stacks-queues",
        title: "Valid Brackets",
        prompt: "Write a function solve that returns true if standard brackets '()' are properly nested.",
        languageKey: "javascript",
        starterCode: "function solve(str) {\n  let count = 0;\n  for(let char of str) {\n    if (char === '(') count++;\n    else if (char === ')') count--;\n    if (count < 0) return false;\n  }\n  return count === 0;\n}\n",
        difficulty: "medium",
        xp: 80,
        publicTests: [
          { input: "'(())'", expected: "true" },
          { input: "'(()'", expected: "false" }
        ]
      },
      {
        id: "bst-search",
        skillId: "dsa-trees",
        title: "Binary Tree Find",
        prompt: "Check if a target exists in a pre-sorted array (binary search).",
        languageKey: "javascript",
        starterCode: "function solve(arr, target) {\n  return arr.includes(target);\n}\n",
        difficulty: "hard",
        xp: 100,
        publicTests: [
          { input: "[1, 3, 5, 7], 5", expected: "true" }
        ]
      },
      {
        id: "dsa-boss-solve",
        skillId: "dsa-boss",
        title: "Boss: Reverse String",
        prompt: "Write a function solve(str) that returns the reversed string.",
        languageKey: "javascript",
        starterCode: "function solve(str) {\n  return str.split('').reverse().join('');\n}\n",
        difficulty: "boss",
        xp: 220,
        publicTests: [
          { input: "'hero'", expected: "oreh" }
        ]
      }
    ]
  },
  cloud: {
    title: "Cloud & DevOps",
    skills: [
      {
        id: "cloud-linux",
        title: "Linux Commandline",
        slug: "cloud-linux",
        description: "Navigating terminal file systems, processes, and permissions.",
        zone: "Shell Bastion",
        xp: 80,
        x: 100,
        y: 150,
        state: "available",
        doc: "### Linux Commands\n\nLinux is the bedrock of server infrastructure.\n\n* **Navigation**: `cd`, `ls`, `pwd`.\n* **Permissions**: `chmod` (change permissions), `chown` (change owner).\n* **Processes**: `ps aux`, `top`, `kill`.",
        quiz: [
          {
            question: "Which chmod value grants full permissions (read, write, execute) to everyone?",
            options: ["644", "755", "777", "700"],
            answerIndex: 2,
            explanation: "777 sets read, write, and execute permissions (4+2+1=7) for user, group, and others."
          }
        ]
      },
      {
        id: "cloud-docker",
        title: "Docker Container",
        slug: "cloud-docker",
        description: "Packaging runtimes, writing Dockerfiles, and managing images.",
        zone: "Container Port",
        xp: 110,
        x: 350,
        y: 50,
        state: "locked",
        doc: "### Containerization with Docker\n\nDocker packages code, runtimes, system tools, and libraries into isolated packages called Containers.\n\n* **Dockerfile**: Blueprint for building container images.\n* **Volume**: Persistent storage outside the container layer.\n* **Compose**: Run multi-container applications easily.",
        quiz: [
          {
            question: "Which instruction specifies the default command when starting a Docker container?",
            options: ["RUN", "CMD", "EXPOSE", "ENV"],
            answerIndex: 1,
            explanation: "CMD sets the default executable and command parameters that run when a container starts."
          }
        ]
      },
      {
        id: "cloud-k8s",
        title: "Kubernetes Orchestration",
        slug: "cloud-k8s",
        description: "Deploying pods, services, ingress, and config values.",
        zone: "Container Port",
        xp: 120,
        x: 350,
        y: 250,
        state: "locked",
        doc: "### Kubernetes (K8s)\n\nKubernetes orchestrates container clusters, managing deployments, scaling, and networking.\n\n* **Pod**: The smallest deployable unit in Kubernetes.\n* **Service**: Exposes pod workloads to internal/external networks.\n* **ConfigMap / Secret**: Injects environment variables and credentials.",
        quiz: [
          {
            question: "What is the smallest deployable object in Kubernetes?",
            options: ["Container", "Service", "Pod", "Deployment"],
            answerIndex: 2,
            explanation: "A Pod is the basic scheduling unit in Kubernetes, containing one or more containers."
          }
        ]
      },
      {
        id: "cloud-aws",
        title: "AWS & Cloud Platforms",
        slug: "cloud-aws",
        description: "Elastic compute (EC2), secure storage (S3), and policy access (IAM).",
        zone: "Cloud Palace",
        xp: 130,
        x: 650,
        y: 150,
        state: "locked",
        doc: "### Amazon Web Services (AWS)\n\nAWS offers cloud infrastructure resources on-demand:\n\n* **EC2**: Virtual servers in the cloud.\n* **S3**: Simple storage service (object store).\n* **IAM**: Identifies access levels and policies for security.",
        quiz: [
          {
            question: "Which AWS service is designed for key-value object bucket storage?",
            options: ["EC2", "RDS", "S3", "Lambda"],
            answerIndex: 2,
            explanation: "Amazon S3 (Simple Storage Service) stores files as objects inside buckets."
          }
        ]
      },
      {
        id: "cloud-boss",
        title: "Boss: Shell Validator",
        slug: "cloud-boss",
        description: "Boss Battle: validating shell exit statuses.",
        zone: "Boss Gate",
        xp: 250,
        x: 950,
        y: 150,
        state: "locked",
        doc: "### Boss Battle: Shell Validator\n\nVerify that standard command-line output streams and exit statuses return successfully.",
        quiz: [
          {
            question: "What exit status indicates a successfully completed command in Linux?",
            options: ["1", "0", "-1", "200"],
            answerIndex: 1,
            explanation: "An exit code of 0 indicates success, while positive numbers represent specific error codes."
          }
        ]
      }
    ],
    dependencies: [
      { from: "cloud-linux", to: "cloud-docker" },
      { from: "cloud-linux", to: "cloud-k8s" },
      { from: "cloud-docker", to: "cloud-aws" },
      { from: "cloud-k8s", to: "cloud-aws" },
      { from: "cloud-aws", to: "cloud-boss" }
    ],
    challenges: [
      {
        id: "parse-env-arg",
        skillId: "cloud-linux",
        title: "Command Args Parser",
        prompt: "Write a function solve that returns the number of args passed in an array.",
        languageKey: "javascript",
        starterCode: "function solve(args) {\n  return args.length;\n}\n",
        difficulty: "easy",
        xp: 50,
        publicTests: [
          { input: "['a', 'b']", expected: "2" }
        ]
      },
      {
        id: "docker-port-extract",
        skillId: "cloud-docker",
        title: "Docker Port Finder",
        prompt: "Find the port in a Docker run command (e.g. '-p 8080:80' -> return 8080).",
        languageKey: "javascript",
        starterCode: "function solve(cmd) {\n  const match = cmd.match(/-p\\s+(\\d+):/);\n  return match ? parseInt(match[1]) : 80;\n}\n",
        difficulty: "medium",
        xp: 75,
        publicTests: [
          { input: "'-p 3000:80'", expected: "3000" }
        ]
      },
      {
        id: "yaml-replica-count",
        skillId: "cloud-k8s",
        title: "Replica Validator",
        prompt: "Extract the replicas number from a YAML string (e.g. 'replicas: 3').",
        languageKey: "javascript",
        starterCode: "function solve(yamlStr) {\n  const match = yamlStr.match(/replicas:\\s*(\\d+)/);\n  return match ? parseInt(match[1]) : 1;\n}\n",
        difficulty: "medium",
        xp: 80,
        publicTests: [
          { input: "'replicas: 5'", expected: "5" }
        ]
      },
      {
        id: "arn-parser",
        skillId: "cloud-aws",
        title: "AWS ARN Parser",
        prompt: "Extract the service name from an AWS ARN (e.g. 'arn:aws:s3:::bucket' -> return 's3').",
        languageKey: "javascript",
        starterCode: "function solve(arn) {\n  return arn.split(':')[2];\n}\n",
        difficulty: "hard",
        xp: 95,
        publicTests: [
          { input: "'arn:aws:ec2:region:account:instance'", expected: "ec2" }
        ]
      },
      {
        id: "cloud-boss-solve",
        skillId: "cloud-boss",
        title: "Exit Code Check",
        prompt: "Return 'OK' if exit code is 0, 'WARN' if between 1 and 5, and 'CRITICAL' otherwise.",
        languageKey: "javascript",
        starterCode: "function solve(code) {\n  if(code === 0) return 'OK';\n  if(code >= 1 && code <= 5) return 'WARN';\n  return 'CRITICAL';\n}\n",
        difficulty: "boss",
        xp: 220,
        publicTests: [
          { input: "0", expected: "OK" },
          { input: "3", expected: "WARN" },
          { input: "100", expected: "CRITICAL" }
        ]
      }
    ]
  },
  frontend: {
    title: "Frontend Development",
    skills: [
      {
        id: "fe-html-css",
        title: "HTML5 & CSS Grid",
        slug: "fe-html-css",
        description: "Semantic layouts, Flexbox alignments, and CSS media queries.",
        zone: "Canvas Plain",
        xp: 70,
        x: 100,
        y: 150,
        state: "available",
        doc: "### HTML5 & CSS Layouts\n\nFrontend is all about crafting the visual user interface.\n\n* **Flexbox**: 1-dimensional layouts (row or column alignment).\n* **Grid**: 2-dimensional layouts (rows and columns).\n* **Media Queries**: Dynamic styling tailored to different device viewports.",
        quiz: [
          {
            question: "Which flexbox property defines the alignment along the main axis?",
            options: ["align-items", "justify-content", "align-content", "flex-direction"],
            answerIndex: 1,
            explanation: "justify-content aligns flex items along the main axis of the current line."
          }
        ]
      },
      {
        id: "fe-javascript",
        title: "ES6+ Logic",
        slug: "fe-javascript",
        description: "DOM selectors, event handlers, and fetching HTTP resources.",
        zone: "Logic Spire",
        xp: 100,
        x: 350,
        y: 50,
        state: "locked",
        doc: "### JS Logic & DOM Interaction\n\nJavaScript animates HTML layouts:\n\n* **DOM APIs**: `document.querySelector`, `addEventListener`.\n* **Promises**: Handle asynchronous data fetching using `fetch()` and `async/await`.\n* **Scopes**: `let`, `const`, closures, and ES modules.",
        quiz: [
          {
            question: "Which method is used to fetch network resources asynchronously?",
            options: ["axios", "fetch", "XMLHttpRequest", "get"],
            answerIndex: 1,
            explanation: "The native fetch() method sends asynchronous requests and returns a Promise."
          }
        ]
      },
      {
        id: "fe-react",
        title: "React Components",
        slug: "fe-react",
        description: "State variables (useState), side effects (useEffect), and props.",
        zone: "Logic Spire",
        xp: 110,
        x: 350,
        y: 250,
        state: "locked",
        doc: "### React Components & Lifecycle\n\nReact builds dynamic UIs using state and components:\n\n* **useState**: Declares reactive local component states.\n* **useEffect**: Triggers side effects (data fetching, subscriptions, timers).\n* **Props**: Custom parameters passed from parent to child components.",
        quiz: [
          {
            question: "Which hook should you use to run code on component mount?",
            options: ["useState", "useEffect", "useMemo", "useRef"],
            answerIndex: 1,
            explanation: "useEffect with an empty dependency array [] executes once when the component mounts."
          }
        ]
      },
      {
        id: "fe-state",
        title: "State Management",
        slug: "fe-state",
        description: "Global stores, prop drilling mitigations, and context providers.",
        zone: "State Citadel",
        xp: 120,
        x: 650,
        y: 150,
        state: "locked",
        doc: "### Global State Management\n\nScaling React applications requires organizing shared states:\n\n* **Prop Drilling**: Passing data down multiple layout layers (avoid this!).\n* **Context API**: Native way to share global states without drilling props.\n* **Redux / Zustand**: Centralized store libraries with actions and selectors.",
        quiz: [
          {
            question: "What issue does the Context API primarily solve in React?",
            options: ["Slow render speeds", "Prop drilling", "CSS styling", "Asynchronous fetching"],
            answerIndex: 1,
            explanation: "Context API provides a way to pass data down the component tree without prop drilling."
          }
        ]
      },
      {
        id: "fe-boss",
        title: "Boss: Query Generator",
        slug: "fe-boss",
        description: "Boss Battle: formatting query string parameters.",
        zone: "Boss Gate",
        xp: 250,
        x: 950,
        y: 150,
        state: "locked",
        doc: "### Boss Battle: Query Formatter\n\nYour challenge is to format object keys into query URL suffixes.",
        quiz: [
          {
            question: "Which function URL-encodes a string in JavaScript?",
            options: ["encodeURIComponent()", "escape()", "urlEncode()", "stringify()"],
            answerIndex: 0,
            explanation: "encodeURIComponent() escapes special characters for URL segments."
          }
        ]
      }
    ],
    dependencies: [
      { from: "fe-html-css", to: "fe-javascript" },
      { from: "fe-html-css", to: "fe-react" },
      { from: "fe-javascript", to: "fe-state" },
      { from: "fe-react", to: "fe-state" },
      { from: "fe-state", to: "fe-boss" }
    ],
    challenges: [
      {
        id: "build-classname",
        skillId: "fe-html-css",
        title: "Classnames Aggregator",
        prompt: "Write a function solve(active, dark) that returns a classname string: 'btn btn-active' if active, 'btn btn-dark' if dark, or 'btn' if neither.",
        languageKey: "javascript",
        starterCode: "function solve(active, dark) {\n  if(active) return 'btn btn-active';\n  if(dark) return 'btn btn-dark';\n  return 'btn';\n}\n",
        difficulty: "easy",
        xp: 45,
        publicTests: [
          { input: "true, false", expected: "btn btn-active" }
        ]
      },
      {
        id: "url-join",
        skillId: "fe-javascript",
        title: "URL Joiner",
        prompt: "Write a function solve(base, path) that joins a base URL with a path, ensuring exactly one slash separates them.",
        languageKey: "javascript",
        starterCode: "function solve(base, path) {\n  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;\n  const cleanPath = path.startsWith('/') ? path.slice(1) : path;\n  return `${cleanBase}/${cleanPath}`;\n}\n",
        difficulty: "medium",
        xp: 70,
        publicTests: [
          { input: "'http://site.co/', '/home'", expected: "http://site.co/home" }
        ]
      },
      {
        id: "render-counter",
        skillId: "fe-react",
        title: "Counter State Simulator",
        prompt: "Simulate a React counter increment: return count + 1.",
        languageKey: "javascript",
        starterCode: "function solve(count) {\n  return count + 1;\n}\n",
        difficulty: "medium",
        xp: 75,
        publicTests: [
          { input: "5", expected: "6" }
        ]
      },
      {
        id: "state-reduce",
        skillId: "fe-state",
        title: "State Reducer",
        prompt: "Simulate Redux dispatch: given current state { count: X } and action { type: 'INC' }, return new state.",
        languageKey: "javascript",
        starterCode: "function solve(state, action) {\n  if(action.type === 'INC') return { count: state.count + 1 };\n  return state;\n}\n",
        difficulty: "hard",
        xp: 100,
        publicTests: [
          { input: "{ count: 10 }, { type: 'INC' }", expected: "{\"count\":11}" }
        ]
      },
      {
        id: "fe-boss-solve",
        skillId: "fe-boss",
        title: "Boss: Query Stringifier",
        prompt: "Write a function solve(obj) that turns key-values into query string parameters: e.g. {a:1, b:2} -> 'a=1&b=2'.",
        languageKey: "javascript",
        starterCode: "function solve(obj) {\n  return Object.entries(obj).map(([k,v]) => `${k}=${v}`).join('&');\n}\n",
        difficulty: "boss",
        xp: 220,
        publicTests: [
          { input: "{name:'kunal',role:'admin'}", expected: "name=kunal&role=admin" }
        ]
      }
    ]
  },
  backend: {
    title: "Backend Development",
    skills: [
      {
        id: "be-http",
        title: "HTTP Runtimes",
        slug: "be-http",
        description: "Understanding request verbs, headers, cookies, and status codes.",
        zone: "Socket Port",
        xp: 70,
        x: 100,
        y: 150,
        state: "available",
        doc: "### HTTP Basics\n\nBackend servers communicate using the Hypertext Transfer Protocol (HTTP).\n\n* **Verbs**: `GET` (retrieve), `POST` (create), `PUT` (update), `DELETE` (remove).\n* **Headers**: Meta-information (e.g. `Content-Type`, `Authorization`).\n* **Status Codes**: `2xx` (success), `3xx` (redirect), `4xx` (client errors), `5xx` (server errors).",
        quiz: [
          {
            question: "Which HTTP status code corresponds to Unauthorized access?",
            options: ["400", "401", "403", "404"],
            answerIndex: 1,
            explanation: "401 Unauthorized indicates the request lacks valid authentication credentials."
          }
        ]
      },
      {
        id: "be-express",
        title: "Routing & Middlewares",
        slug: "be-express",
        description: "Declaring route endpoints and handling filter logic.",
        zone: "API Tower",
        xp: 100,
        x: 350,
        y: 50,
        state: "locked",
        doc: "### Web Servers & Router Middleware\n\nWeb frameworks (like Express or Hono) direct incoming requests to specific handler functions:\n\n* **Routes**: Map paths (`/users`) to callback functions.\n* **Middlewares**: Intercepting handlers that process requests (logs, auth checks, cors) before hitting final endpoints.",
        quiz: [
          {
            question: "What parameter in Express middleware passes execution to the next handler?",
            options: ["send", "next", "continue", "skip"],
            answerIndex: 1,
            explanation: "Calling the next() callback passes control to the next middleware in the queue."
          }
        ]
      },
      {
        id: "be-db",
        title: "Postgres & SQL Queries",
        slug: "be-db",
        description: "Primary/foreign keys, joins, index allocations, and database constraints.",
        zone: "Data Crypt",
        xp: 120,
        x: 350,
        y: 250,
        state: "locked",
        doc: "### Databases & SQL\n\nStoring application states persistently:\n\n* **Relational DB**: Postgres, MySQL. Organizes tables with schemas.\n* **Joins**: Merge data across tables using relationships (`INNER JOIN`, `LEFT JOIN`).\n* **Indexes**: Speed up select lookup times at the expense of write speeds.",
        quiz: [
          {
            question: "Which SQL clause filters records based on conditions?",
            options: ["HAVING", "WHERE", "GROUP BY", "ORDER BY"],
            answerIndex: 1,
            explanation: "The WHERE clause specifies conditions to filter records before grouping or ordering."
          }
        ]
      },
      {
        id: "be-auth",
        title: "JWT & Security Rules",
        slug: "be-auth",
        description: "Generating secure hashes, verifying signatures, and managing secrets.",
        zone: "Security Gate",
        xp: 130,
        x: 650,
        y: 150,
        state: "locked",
        doc: "### Authentication & Token Security\n\nJSON Web Tokens (JWT) encode payloads securely, signed by a backend secret:\n\n* **Structure**: Three parts separated by dots: Header, Payload, Signature.\n* **Payload**: Encodes user metadata (User ID, role).\n* **Verification**: Server verifies signature to authenticate requests without storing sessions.",
        quiz: [
          {
            question: "What are the three parts of a JSON Web Token (JWT)?",
            options: [
              "Header, Body, Key",
              "Header, Payload, Signature",
              "Token, ID, Secret",
              "Access, Refresh, Session"
            ],
            answerIndex: 1,
            explanation: "A JWT is composed of a Header (metadata), a Payload (claims), and a Signature (verifiability)."
          }
        ]
      },
      {
        id: "be-boss",
        title: "Boss: JWT Sign Verification",
        slug: "be-boss",
        description: "Boss Battle: validating token formatting structures.",
        zone: "Boss Gate",
        xp: 250,
        x: 950,
        y: 150,
        state: "locked",
        doc: "### Boss Battle: Token Validation\n\nVerify that the token follows the three-part header structure.",
        quiz: [
          {
            question: "What characters split JWT token segments?",
            options: [".", "-", "_", "/"],
            answerIndex: 0,
            explanation: "JWT segments are joined together using dot ('.') characters."
          }
        ]
      }
    ],
    dependencies: [
      { from: "be-http", to: "be-express" },
      { from: "be-http", to: "be-db" },
      { from: "be-express", to: "be-auth" },
      { from: "be-db", to: "be-auth" },
      { from: "be-auth", to: "be-boss" }
    ],
    challenges: [
      {
        id: "status-lookup",
        skillId: "be-http",
        title: "Status Code Lookup",
        prompt: "Write a function solve(status) that returns true if status is between 200 and 299 (inclusive).",
        languageKey: "javascript",
        starterCode: "function solve(status) {\n  return status >= 200 && status <= 299;\n}\n",
        difficulty: "easy",
        xp: 45,
        publicTests: [
          { input: "201", expected: "true" },
          { input: "404", expected: "false" }
        ]
      },
      {
        id: "route-match",
        skillId: "be-express",
        title: "Route Matcher",
        prompt: "Check if path starts with api prefix (e.g. '/api/users' -> return true).",
        languageKey: "javascript",
        starterCode: "function solve(path) {\n  return path.startsWith('/api');\n}\n",
        difficulty: "medium",
        xp: 75,
        publicTests: [
          { input: "'/api/v1/health'", expected: "true" }
        ]
      },
      {
        id: "sql-select",
        skillId: "be-db",
        title: "SQL Select Generator",
        prompt: "Generate a simple SQL query: select all columns from users where id = val.",
        languageKey: "javascript",
        starterCode: "function solve(val) {\n  return `SELECT * FROM users WHERE id = ${val}`;\n}\n",
        difficulty: "medium",
        xp: 80,
        publicTests: [
          { input: "5", expected: "SELECT * FROM users WHERE id = 5" }
        ]
      },
      {
        id: "bearer-token-get",
        skillId: "be-auth",
        title: "Token Extractor",
        prompt: "Extract the token from standard bearer header: 'Bearer my-token-123' -> return 'my-token-123'.",
        languageKey: "javascript",
        starterCode: "function solve(headerVal) {\n  return headerVal.startsWith('Bearer ') ? headerVal.slice(7) : '';\n}\n",
        difficulty: "hard",
        xp: 95,
        publicTests: [
          { input: "'Bearer secret_key'", expected: "secret_key" }
        ]
      },
      {
        id: "be-boss-solve",
        skillId: "be-boss",
        title: "Boss: JWT Segment Validator",
        prompt: "Validate that a JWT string has exactly three dot-separated segments.",
        languageKey: "javascript",
        starterCode: "function solve(jwtStr) {\n  return jwtStr.split('.').length === 3;\n}\n",
        difficulty: "boss",
        xp: 220,
        publicTests: [
          { input: "'a.b.c'", expected: "true" },
          { input: "'a.b'", expected: "false" }
        ]
      }
    ]
  }
};

export const starterSkills = domainRoadmaps.basics.skills;
export const starterDependencies = domainRoadmaps.basics.dependencies;
export const starterChallenges = domainRoadmaps.basics.challenges;
