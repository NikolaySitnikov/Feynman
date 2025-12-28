# Complete Programming & Development Concepts Taxonomy
## From Foundations to Advanced - A Prerequisite-Based Learning Map

> **How to Read This Document**
> - Concepts organized by domain and difficulty
> - `[Prereq: X, Y]` = concepts to understand first
> - ★ = Foundational (must know)
> - ☆ = Advanced/Specialized

---

# PART 1: COMPUTING FOUNDATIONS

## 1.1 Binary & Hardware Basics
- ★ Bit [Prereq: None]
- ★ Byte [Prereq: Bit]
- ★ Binary number system [Prereq: Bit]
- Hexadecimal [Prereq: Binary]
- Two's complement [Prereq: Binary]
- Floating-point (IEEE 754) [Prereq: Binary]
- Bitwise operations (AND, OR, XOR, NOT, shifts) [Prereq: Binary]
- Endianness [Prereq: Byte]

## 1.2 Computer Architecture
- ★ CPU [Prereq: None]
- ★ RAM [Prereq: None]
- ★ Storage (HDD, SSD, NVMe) [Prereq: None]
- Clock speed [Prereq: CPU]
- CPU cores/Threads [Prereq: CPU]
- CPU cache (L1, L2, L3) [Prereq: CPU, RAM]
- Registers [Prereq: CPU]
- Instruction set (ISA) [Prereq: CPU]
- CISC vs RISC [Prereq: ISA]
- x86 / ARM architecture [Prereq: ISA]
- Fetch-decode-execute cycle [Prereq: CPU]
- Pipelining [Prereq: Fetch-decode-execute]
- Branch prediction [Prereq: Pipelining]
- SIMD [Prereq: CPU]
- GPU [Prereq: CPU]
- Interrupts [Prereq: CPU]
- Bus [Prereq: CPU, RAM]

## 1.3 Memory Concepts
- ★ Memory address [Prereq: RAM]
- ★ Pointer concept [Prereq: Memory address]
- Virtual memory [Prereq: RAM, Storage]
- Paging [Prereq: Virtual memory]
- Page table / TLB [Prereq: Paging]
- Stack memory [Prereq: Memory address]
- Heap memory [Prereq: Memory address]
- Memory hierarchy [Prereq: Cache, RAM, Storage]
- Cache hit/miss [Prereq: CPU cache]
- Locality of reference [Prereq: Cache]

## 1.4 Operating System Fundamentals
- ★ Operating system [Prereq: CPU, RAM, Storage]
- ★ Kernel [Prereq: OS]
- User space vs Kernel space [Prereq: Kernel]
- System calls [Prereq: User/Kernel space]
- ★ Shell / CLI [Prereq: OS]
- ★ Process [Prereq: OS, RAM]
- ★ Thread [Prereq: Process]
- Process vs Thread [Prereq: Both]
- Process scheduling [Prereq: Process]
- Context switching [Prereq: Process]
- Inter-process communication (IPC) [Prereq: Process]
- Pipes, Signals, Shared memory [Prereq: IPC]
- File system [Prereq: Storage, OS]
- File descriptors [Prereq: File system]
- File permissions [Prereq: File system]
- Environment variables [Prereq: Shell]
- PATH variable [Prereq: Environment variables]
- Daemon/Service [Prereq: Process]
- Boot process [Prereq: Kernel]

## 1.5 Networking Foundations
- ★ Network / Internet [Prereq: None]
- ★ IP address (IPv4, IPv6) [Prereq: Network]
- Subnet / CIDR [Prereq: IP address]
- Private vs Public IP [Prereq: IP address]
- NAT [Prereq: Private/Public IP]
- ★ Port [Prereq: IP address]
- ★ MAC address [Prereq: Network]
- ★ Router / Switch / Gateway [Prereq: Network]
- Firewall [Prereq: Network, Port]
- ★ DNS [Prereq: IP address, Internet]
- DNS records (A, AAAA, CNAME, MX, TXT) [Prereq: DNS]
- DHCP [Prereq: IP address]
- OSI model (7 layers) [Prereq: Network]
- TCP/IP model [Prereq: OSI]
- ★ TCP [Prereq: Transport layer]
- TCP handshake [Prereq: TCP]
- ★ UDP [Prereq: Transport layer]
- TCP vs UDP [Prereq: Both]
- Packet / Frame / Segment [Prereq: Network layers]
- ARP [Prereq: IP, MAC address]
- ICMP / Ping [Prereq: Network layer]
- Routing / Routing table [Prereq: Router]
- VPN [Prereq: Network, Encryption]
- Proxy / Reverse proxy [Prereq: Network]
- Load balancer [Prereq: Network]
- CDN [Prereq: Network, Caching]
- Latency / Bandwidth / Throughput [Prereq: Network]
- SSL/TLS [Prereq: Network, Encryption]
- Certificates / CA [Prereq: SSL/TLS]

---

# PART 2: PROGRAMMING FUNDAMENTALS

## 2.1 Core Concepts
- ★ Source code [Prereq: None]
- ★ Programming language [Prereq: Source code]
- ★ Syntax / Semantics [Prereq: Language]
- ★ Compiler [Prereq: Source code]
- ★ Interpreter [Prereq: Source code]
- Compiled vs Interpreted [Prereq: Both]
- JIT compilation [Prereq: Compiler, Interpreter]
- Bytecode [Prereq: Compiler]
- VM (language) [Prereq: Bytecode]
- Transpiler [Prereq: Compiler]
- Linker [Prereq: Compiler]
- Static vs Dynamic linking [Prereq: Linker]
- Runtime [Prereq: Executable]
- ★ IDE / Text editor [Prereq: Source code]
- ★ Debugging / Debugger [Prereq: Source code]
- Breakpoint / Step through [Prereq: Debugger]
- ★ REPL [Prereq: Interpreter]
- Linter / Formatter [Prereq: Source code]

## 2.2 Variables & Data Types
- ★ Variable / Constant [Prereq: Source code]
- ★ Declaration / Initialization / Assignment [Prereq: Variable]
- ★ Data type [Prereq: Variable]
- ★ Primitives: int, float, boolean, char, string [Prereq: Data type]
- Signed vs Unsigned [Prereq: Integer, Binary]
- Integer overflow [Prereq: Integer]
- Floating-point precision [Prereq: Float]
- String immutability [Prereq: String]
- ★ Null / None / nil / Undefined [Prereq: Variable]
- ★ Type inference [Prereq: Data type]
- Static vs Dynamic typing [Prereq: Data type]
- Strong vs Weak typing [Prereq: Data type]
- Duck typing [Prereq: Dynamic typing]
- Type coercion / casting [Prereq: Data type]
- Union / Intersection types [Prereq: Data type]
- Tuple [Prereq: Data type]
- Enum [Prereq: Data type]
- Struct / Record [Prereq: Data type]
- Type alias [Prereq: Data type]
- Generics [Prereq: Data type]
- Generic constraints [Prereq: Generics]
- Variance (co/contra/invariance) [Prereq: Generics]

## 2.3 Operators & Expressions
- ★ Operator / Operand / Expression [Prereq: Variable]
- ★ Statement vs Expression [Prereq: Expression]
- ★ Arithmetic operators [Prereq: Operator]
- ★ Comparison operators [Prereq: Operator]
- ★ Logical operators (&&, ||, !) [Prereq: Boolean]
- Short-circuit evaluation [Prereq: Logical operators]
- ★ Assignment operators [Prereq: Assignment]
- Bitwise operators [Prereq: Binary, Operators]
- Ternary operator [Prereq: Conditional]
- Null coalescing (??, ?:) [Prereq: Null]
- Optional chaining (?.) [Prereq: Null, Objects]
- Spread/Rest operator (...) [Prereq: Arrays, Objects]
- Destructuring [Prereq: Arrays, Objects]
- ★ Operator precedence [Prereq: Operators]

## 2.4 Control Flow
- ★ Control flow [Prereq: Statement]
- ★ Conditional (if/else/else if) [Prereq: Control flow, Boolean]
- ★ Switch/Case [Prereq: Conditional]
- Pattern matching [Prereq: Switch]
- Guard clauses [Prereq: Conditional]
- ★ Loops (for, while, do-while) [Prereq: Control flow]
- ★ For-each / For-in / For-of [Prereq: Loop, Arrays]
- ★ Break / Continue [Prereq: Loop]
- Iterator / Iterable [Prereq: Loop]
- Generator / Yield [Prereq: Iterator]
- ★ Return / Early return [Prereq: Functions]

## 2.5 Functions
- ★ Function [Prereq: Control flow]
- ★ Method [Prereq: Function, OOP]
- ★ Function declaration vs expression [Prereq: Function]
- ★ Parameters vs Arguments [Prereq: Function]
- ★ Return value / Return type [Prereq: Function]
- ★ Function signature [Prereq: Function]
- Default parameters [Prereq: Parameters]
- Named/Keyword arguments [Prereq: Parameters]
- Rest/Variadic parameters [Prereq: Parameters]
- ★ Scope (local, global, block, function) [Prereq: Variable, Function]
- Lexical vs Dynamic scope [Prereq: Scope]
- ★ Variable shadowing [Prereq: Scope]
- ★ Closure [Prereq: Function, Scope]
- ★ Anonymous function / Lambda [Prereq: Function expression]
- First-class functions [Prereq: Function]
- ★ Higher-order function [Prereq: First-class functions]
- ★ Callback [Prereq: Higher-order function]
- Function composition [Prereq: Higher-order function]
- Partial application / Currying [Prereq: Function, Closure]
- ★ Recursion [Prereq: Function]
- Base case / Recursive case [Prereq: Recursion]
- ★ Stack overflow [Prereq: Recursion, Call stack]
- Tail recursion / TCO [Prereq: Recursion]
- ★ Call stack / Stack frame [Prereq: Function call]
- Memoization [Prereq: Function, Caching]
- Pure function / Side effects [Prereq: Function]
- Idempotent function [Prereq: Function]

## 2.6 Error Handling
- ★ Error vs Exception [Prereq: Program execution]
- ★ Syntax error / Runtime error / Logic error [Prereq: Errors]
- ★ Try-catch-finally [Prereq: Exception]
- ★ Throw/Raise [Prereq: Exception]
- Exception propagation [Prereq: Exception, Call stack]
- Custom exceptions [Prereq: Exception, Classes]
- Error codes [Prereq: Error]
- Result/Either type [Prereq: Error, Generics]
- Option/Maybe type [Prereq: Null, Generics]
- Assertions [Prereq: Debugging]
- Design by contract [Prereq: Assertions]

## 2.7 Input/Output
- ★ I/O (stdin, stdout, stderr) [Prereq: None]
- ★ File I/O [Prereq: I/O, File system]
- File path (absolute vs relative) [Prereq: File system]
- Text vs Binary file [Prereq: File I/O]
- Buffered I/O [Prereq: I/O]
- Streams [Prereq: I/O]
- Serialization / Deserialization [Prereq: I/O, Data structures]
- Encoding (ASCII, Unicode, UTF-8) [Prereq: I/O]
- Base64 [Prereq: Encoding, Binary]

---

# PART 3: DATA STRUCTURES

## 3.1 Linear Structures
- ★ Data structure [Prereq: Variable, Memory]
- ★ Array [Prereq: Data structure]
- Array index (zero-based) [Prereq: Array]
- Multi-dimensional array / Matrix [Prereq: Array]
- Dynamic array [Prereq: Array]
- Amortized analysis [Prereq: Dynamic array]
- ★ Linked list (singly, doubly, circular) [Prereq: Data structure, Pointers]
- ★ Stack (LIFO) [Prereq: Data structure]
- ★ Queue (FIFO) [Prereq: Data structure]
- Deque [Prereq: Queue]
- Priority queue [Prereq: Queue]
- Circular queue / Ring buffer [Prereq: Queue, Array]

## 3.2 Hash-Based Structures
- ★ Hash function [Prereq: Functions]
- Hash collision [Prereq: Hash function]
- Collision resolution (chaining, open addressing) [Prereq: Collision]
- Load factor / Rehashing [Prereq: Hash tables]
- ★ Hash table / Hash map / Dictionary [Prereq: Hash function, Array]
- ★ Set / HashSet [Prereq: Hash table]
- Bloom filter [Prereq: Hash function, Probabilistic]

## 3.3 Trees
- ★ Tree [Prereq: Data structure, Node]
- Root, Parent, Child, Leaf, Sibling [Prereq: Tree]
- Tree depth / height / level [Prereq: Tree]
- ★ Binary tree [Prereq: Tree]
- ★ Binary search tree (BST) [Prereq: Binary tree]
- BST operations (insert, delete, search) [Prereq: BST]
- Tree rotation [Prereq: BST]
- AVL tree / Red-black tree [Prereq: BST, Rotation]
- ★ Tree traversal (pre/in/post/level-order) [Prereq: Tree]
- ★ Heap (min/max) [Prereq: Binary tree]
- Heapify [Prereq: Heap]
- B-tree / B+ tree [Prereq: Tree]
- Trie (prefix tree) [Prereq: Tree, Strings]
- Segment tree / Fenwick tree [Prereq: Tree, Arrays]

## 3.4 Graphs
- ★ Graph [Prereq: Data structure]
- ★ Vertex/Node and Edge [Prereq: Graph]
- Directed vs Undirected [Prereq: Graph]
- Weighted vs Unweighted [Prereq: Graph]
- Path, Cycle, Acyclic [Prereq: Graph]
- DAG [Prereq: Directed, Acyclic]
- Connected / Strongly connected [Prereq: Graph]
- Adjacency matrix / Adjacency list [Prereq: Graph]
- Spanning tree / MST [Prereq: Graph, Tree]

## 3.5 Advanced Structures
- Disjoint set / Union-find [Prereq: Tree, Set]
- Skip list [Prereq: Linked list]
- LRU/LFU cache [Prereq: Hash table, Linked list/Heap]
- Persistent / Immutable data structures [Prereq: Data structures]
- Lock-free data structures [Prereq: Data structures, Concurrency]

---

# PART 4: ALGORITHMS

## 4.1 Fundamentals
- ★ Algorithm [Prereq: Logic]
- Pseudocode / Flowchart [Prereq: Algorithm]
- ★ Time complexity / Space complexity [Prereq: Algorithm]
- ★ Big O notation (O(1), O(log n), O(n), O(n log n), O(n²), O(2^n)) [Prereq: Complexity]
- Best/Average/Worst case [Prereq: Time complexity]
- Amortized analysis [Prereq: Time complexity]

## 4.2 Searching
- ★ Linear search [Prereq: Array]
- ★ Binary search [Prereq: Sorted array]
- Binary search variations (lower/upper bound) [Prereq: Binary search]
- Interpolation search [Prereq: Binary search]

## 4.3 Sorting
- ★ Sorting algorithm [Prereq: Algorithm, Array]
- Stable sort / In-place sort [Prereq: Sorting]
- ★ Bubble sort / Selection sort / Insertion sort [Prereq: Sorting]
- ★ Merge sort [Prereq: Sorting, Divide and conquer]
- ★ Quick sort [Prereq: Sorting, Divide and conquer]
- Pivot selection / Partition [Prereq: Quick sort]
- ★ Heap sort [Prereq: Sorting, Heap]
- Counting sort / Radix sort / Bucket sort [Prereq: Sorting]
- Timsort [Prereq: Merge sort, Insertion sort]
- Topological sort [Prereq: DAG]

## 4.4 Graph Algorithms
- ★ BFS (Breadth-First Search) [Prereq: Graph, Queue]
- ★ DFS (Depth-First Search) [Prereq: Graph, Stack/Recursion]
- ★ Dijkstra's algorithm [Prereq: Graph, Priority queue]
- Bellman-Ford [Prereq: Graph]
- Floyd-Warshall [Prereq: Graph, DP]
- A* algorithm [Prereq: Dijkstra, Heuristics]
- Prim's / Kruskal's algorithm (MST) [Prereq: MST, Priority queue/Union-find]
- Topological sorting [Prereq: DAG, DFS]
- Cycle detection [Prereq: Graph]
- Strongly connected components [Prereq: Graph, DFS]

## 4.5 Dynamic Programming
- ★ Dynamic programming (DP) [Prereq: Recursion]
- Overlapping subproblems [Prereq: DP]
- Optimal substructure [Prereq: DP]
- Memoization (top-down) [Prereq: DP, Recursion]
- Tabulation (bottom-up) [Prereq: DP]
- Classic problems: Fibonacci, Knapsack, LCS, LIS, Edit distance, Coin change [Prereq: DP]

## 4.6 Other Techniques
- Greedy algorithm [Prereq: Algorithm]
- ★ Divide and conquer [Prereq: Recursion]
- Backtracking [Prereq: Recursion]
- Two pointers / Sliding window [Prereq: Array]
- Prefix sum [Prereq: Array]
- String matching (KMP, Rabin-Karp) [Prereq: String, Algorithm]

---

# PART 5: PROGRAMMING PARADIGMS

## 5.1 Object-Oriented Programming (OOP)
- ★ OOP [Prereq: Functions, Data structures]
- ★ Class / Object / Instance [Prereq: OOP]
- ★ Constructor / Destructor [Prereq: Class]
- ★ Attribute / Property / Field [Prereq: Class]
- Getter / Setter [Prereq: Property]
- ★ this/self keyword [Prereq: Instance]
- ★ Encapsulation [Prereq: OOP]
- ★ Access modifiers (public, private, protected) [Prereq: Encapsulation]
- ★ Inheritance [Prereq: OOP, Class]
- Single/Multiple inheritance [Prereq: Inheritance]
- Diamond problem [Prereq: Multiple inheritance]
- ★ Polymorphism [Prereq: OOP]
- Method overriding / overloading [Prereq: Polymorphism]
- Virtual method / vtable [Prereq: Method overriding]
- ★ Abstraction [Prereq: OOP]
- ★ Abstract class / Interface [Prereq: Abstraction]
- Composition vs Inheritance [Prereq: Both]
- Static vs Instance member [Prereq: Class]
- SOLID principles [Prereq: OOP]
- DRY / KISS / YAGNI [Prereq: Programming]

## 5.2 Functional Programming (FP)
- Functional programming [Prereq: Functions]
- ★ Pure function / Immutability / Side effects [Prereq: FP]
- ★ First-class / Higher-order functions [Prereq: FP]
- ★ Map / Filter / Reduce [Prereq: Higher-order functions]
- ★ Lambda / Closure [Prereq: FP]
- Currying / Partial application [Prereq: Higher-order functions]
- Function composition / Pipe [Prereq: Higher-order functions]
- Functor / Applicative / Monad [Prereq: FP, Generics]
- Maybe/Option, Either, IO monads [Prereq: Monad]
- Lazy vs Eager evaluation [Prereq: FP]
- Algebraic data types [Prereq: FP]
- Pattern matching [Prereq: Algebraic data types]

## 5.3 Reactive Programming
- Reactive programming [Prereq: FP, Async]
- Observable / Observer / Subscriber [Prereq: Reactive]
- Hot vs Cold observable [Prereq: Observable]
- Reactive operators (map, filter, merge, switchMap, debounce) [Prereq: Observable]
- Backpressure [Prereq: Reactive]
- RxJS / RxJava [Prereq: Reactive]

## 5.4 Other Paradigms
- Procedural programming [Prereq: Programming]
- Declarative vs Imperative [Prereq: Programming]
- Event-driven programming [Prereq: Events]
- Actor model [Prereq: Concurrency]
- Metaprogramming / Reflection [Prereq: Programming]

---

# PART 6: CONCURRENCY & PARALLELISM

## 6.1 Fundamentals
- ★ Concurrency vs Parallelism [Prereq: Process, Thread]
- ★ Multithreading / Multiprocessing [Prereq: Thread, Process]
- Thread pool / Executor [Prereq: Multithreading]

## 6.2 Synchronization
- ★ Thread safety / Race condition [Prereq: Multithreading]
- ★ Critical section / Mutex / Lock [Prereq: Race condition]
- Semaphore [Prereq: Synchronization]
- Monitor / Condition variable [Prereq: Synchronization]
- ★ Deadlock [Prereq: Lock]
- Livelock / Starvation [Prereq: Deadlock]
- Atomic operations / CAS [Prereq: Thread safety]
- Lock-free programming [Prereq: CAS]
- Memory model / Happens-before [Prereq: Concurrency]
- Volatile [Prereq: Memory model]

## 6.3 Asynchronous Programming
- ★ Async programming [Prereq: Concurrency]
- ★ Blocking vs Non-blocking [Prereq: I/O]
- ★ Callback / Callback hell [Prereq: Async, Functions]
- ★ Promise [Prereq: Callback]
- Promise states / chaining / Promise.all [Prereq: Promise]
- ★ async/await [Prereq: Promise]
- Future / Deferred [Prereq: Promise]
- ★ Event loop [Prereq: Async]
- Microtask / Macrotask queue [Prereq: Event loop]
- Coroutine / Fiber [Prereq: Async, Generator]
- Goroutine / Channel [Prereq: Coroutine, Go]
- Green threads [Prereq: Async]

## 6.4 I/O Models
- I/O multiplexing (select, poll, epoll, kqueue) [Prereq: Non-blocking I/O]
- Reactor / Proactor pattern [Prereq: I/O multiplexing]

---

# PART 7: MEMORY MANAGEMENT

## 7.1 Manual Memory
- Memory allocation (static, stack, heap) [Prereq: Memory]
- malloc/free, new/delete [Prereq: Heap allocation]
- ★ Memory leak [Prereq: Heap allocation]
- Dangling pointer / Use after free [Prereq: Pointers, free]
- Buffer overflow [Prereq: Arrays, Memory]

## 7.2 Automatic Memory
- ★ Garbage collection (GC) [Prereq: Memory management]
- Mark and sweep / Reference counting [Prereq: GC]
- Generational GC [Prereq: GC]
- Stop-the-world / Concurrent GC [Prereq: GC]
- Weak reference [Prereq: GC]

## 7.3 Smart Pointers & RAII
- Smart pointer (unique, shared, weak) [Prereq: Pointer, RAII]
- RAII [Prereq: Constructor, Destructor]
- Ownership / Move semantics [Prereq: Memory management]
- Borrow checker (Rust) [Prereq: Ownership]

---

# PART 8: WEB FUNDAMENTALS

## 8.1 How the Web Works
- ★ WWW / Website / Web page / Browser / Server [Prereq: Internet]
- ★ URL / URI [Prereq: WWW]
- ★ HTTP / HTTPS [Prereq: WWW, TCP]
- HTTP/1.1 / HTTP/2 / HTTP/3 (QUIC) [Prereq: HTTP]
- ★ HTTP methods (GET, POST, PUT, DELETE, PATCH) [Prereq: HTTP]
- ★ HTTP status codes (2xx, 3xx, 4xx, 5xx) [Prereq: HTTP]
- ★ HTTP headers / Request body / Response body [Prereq: HTTP]
- Content negotiation [Prereq: HTTP headers]

## 8.2 HTML
- ★ HTML [Prereq: Web page]
- ★ Element / Tag / Attribute [Prereq: HTML]
- ★ Document structure (doctype, html, head, body) [Prereq: HTML]
- ★ Semantic HTML (header, nav, main, article, section, footer) [Prereq: HTML]
- ★ Forms and inputs [Prereq: HTML]
- ★ Tables [Prereq: HTML]
- Links / Images / Lists [Prereq: HTML]
- ARIA / Accessibility [Prereq: HTML]
- Web Components / Shadow DOM [Prereq: HTML, JavaScript]

## 8.3 CSS
- ★ CSS (syntax, cascade, specificity, inheritance) [Prereq: HTML]
- ★ Selectors (element, class, ID, attribute, pseudo) [Prereq: CSS]
- ★ Box model (content, padding, border, margin) [Prereq: CSS]
- ★ Display (block, inline, flex, grid, none) [Prereq: CSS]
- ★ Position (static, relative, absolute, fixed, sticky) [Prereq: CSS]
- ★ Flexbox [Prereq: CSS]
- ★ CSS Grid [Prereq: CSS]
- Units (px, em, rem, %, vh, vw) [Prereq: CSS]
- Colors (hex, rgb, hsl) [Prereq: CSS]
- Typography [Prereq: CSS]
- ★ Media queries / Responsive design [Prereq: CSS]
- Transitions / Animations / Transforms [Prereq: CSS]
- CSS variables [Prereq: CSS]
- CSS preprocessors (Sass, Less) [Prereq: CSS]
- CSS-in-JS [Prereq: CSS, JavaScript]
- Tailwind CSS / Utility-first CSS [Prereq: CSS]
- BEM naming [Prereq: CSS]

## 8.4 JavaScript (Browser)
- ★ JavaScript [Prereq: HTML, CSS]
- ECMAScript / ES6+ [Prereq: JavaScript]
- ★ DOM [Prereq: JavaScript, HTML]
- ★ DOM manipulation (querySelector, createElement, etc.) [Prereq: DOM]
- ★ Events / Event listeners [Prereq: JavaScript]
- Event bubbling / capturing / delegation [Prereq: Events]
- ★ BOM (window, document, location, history) [Prereq: JavaScript]
- setTimeout / setInterval / requestAnimationFrame [Prereq: BOM]
- ★ Fetch API / AJAX [Prereq: JavaScript, HTTP, Promises]
- ★ LocalStorage / SessionStorage [Prereq: BOM]
- IndexedDB [Prereq: Storage]
- Cookies [Prereq: BOM]
- Service Workers / Web Workers [Prereq: JavaScript, Async]
- WebSocket [Prereq: JavaScript, HTTP]
- Canvas API / WebGL [Prereq: JavaScript]
- Intersection Observer [Prereq: JavaScript, DOM]

## 8.5 Web Security
- ★ Same-origin policy [Prereq: HTTP, Browser]
- ★ CORS [Prereq: Same-origin policy]
- ★ XSS (stored, reflected, DOM-based) [Prereq: JavaScript]
- ★ CSRF [Prereq: HTTP, Cookies]
- ★ SQL Injection [Prereq: SQL, Web forms]
- Content Security Policy (CSP) [Prereq: Security]
- HTTPS / HSTS [Prereq: HTTP, SSL]
- Secure / HttpOnly / SameSite cookies [Prereq: Cookies, Security]
- OWASP Top 10 [Prereq: Web security]

---

# PART 9: FRONTEND DEVELOPMENT

## 9.1 JavaScript Ecosystem
- ★ Node.js [Prereq: JavaScript]
- ★ npm / yarn / pnpm [Prereq: Node.js]
- package.json / package-lock.json [Prereq: npm]
- ★ Modules (CommonJS, ES Modules) [Prereq: JavaScript]
- ★ Bundler (Webpack, Vite, Rollup, esbuild) [Prereq: Modules]
- Code splitting / Tree shaking [Prereq: Bundler]
- ★ Babel / Transpiler [Prereq: JavaScript]
- Source maps [Prereq: Bundler]
- Hot Module Replacement [Prereq: Bundler]

## 9.2 TypeScript
- ★ TypeScript [Prereq: JavaScript]
- ★ Type annotations / Type inference [Prereq: TypeScript]
- ★ Interfaces / Type aliases [Prereq: TypeScript]
- ★ Union / Intersection types [Prereq: TypeScript]
- Type guards [Prereq: TypeScript]
- ★ Generics [Prereq: TypeScript]
- Utility types (Partial, Required, Pick, Omit, Record) [Prereq: TypeScript]
- Conditional / Mapped types [Prereq: TypeScript]
- Declaration files (.d.ts) [Prereq: TypeScript]
- tsconfig.json / strict mode [Prereq: TypeScript]

## 9.3 React
- ★ React [Prereq: JavaScript, HTML, CSS]
- ★ Component (functional, class) [Prereq: React]
- ★ JSX [Prereq: React, HTML]
- ★ Props / Children [Prereq: Component]
- ★ State / useState [Prereq: Component]
- ★ Hooks [Prereq: Functional component]
- ★ useEffect [Prereq: Hooks]
- ★ useContext / Context API [Prereq: Hooks]
- useRef / useMemo / useCallback [Prereq: Hooks]
- useReducer [Prereq: Hooks]
- Custom hooks [Prereq: Hooks]
- ★ Component lifecycle [Prereq: React]
- ★ Conditional / List rendering [Prereq: JSX]
- ★ Key prop [Prereq: List rendering]
- ★ Event handling [Prereq: React, Events]
- ★ Controlled vs Uncontrolled components [Prereq: Forms, State]
- ★ Virtual DOM / Reconciliation [Prereq: React]
- React.memo / PureComponent [Prereq: Memoization]
- HOC / Render props [Prereq: Components]
- Code splitting / React.lazy / Suspense [Prereq: React]
- Error boundaries [Prereq: React]
- Portals [Prereq: React, DOM]
- Server Components [Prereq: React, SSR]

## 9.4 State Management
- ★ State management [Prereq: React State]
- ★ Local vs Global state [Prereq: State management]
- ★ Redux [Prereq: State management]
- Redux: Store, Actions, Reducers, Dispatch [Prereq: Redux]
- Redux Toolkit (RTK) / RTK Query [Prereq: Redux]
- ★ Zustand [Prereq: State management]
- Jotai / Recoil [Prereq: State management]
- MobX [Prereq: State management]
- XState / State machines [Prereq: State management]

## 9.5 Data Fetching
- ★ Data fetching / Loading & Error states [Prereq: HTTP, Async]
- Caching / Stale-while-revalidate [Prereq: Data fetching]
- ★ React Query (TanStack Query) [Prereq: Data fetching, React]
- SWR [Prereq: Data fetching, React]
- Apollo Client [Prereq: GraphQL, React]

## 9.6 Routing
- ★ Client-side routing [Prereq: SPA]
- ★ React Router [Prereq: React, Routing]
- Dynamic routes / Route parameters [Prereq: React Router]
- Nested routes / Layouts [Prereq: React Router]
- Protected routes [Prereq: Routing, Auth]

## 9.7 Forms & Validation
- ★ Form validation [Prereq: Forms]
- ★ React Hook Form [Prereq: Forms, React]
- Formik [Prereq: Forms, React]
- Schema validation (Zod, Yup) [Prereq: Validation]

## 9.8 Styling Solutions
- CSS Modules [Prereq: CSS, Modules]
- Styled Components / Emotion [Prereq: CSS-in-JS, React]
- ★ Tailwind CSS [Prereq: CSS]
- Component libraries (MUI, Chakra, shadcn/ui, Radix) [Prereq: React]

## 9.9 Other Frameworks
- ★ Vue.js [Prereq: JavaScript]
- Vue reactivity / Composition API [Prereq: Vue]
- Vuex / Pinia [Prereq: Vue, State management]
- Nuxt.js [Prereq: Vue, SSR]
- ★ Angular [Prereq: TypeScript]
- Angular modules / components / services [Prereq: Angular]
- Dependency injection (Angular) [Prereq: Angular]
- ★ Svelte / SvelteKit [Prereq: JavaScript]
- Solid.js [Prereq: JavaScript]
- Qwik [Prereq: JavaScript]
- Astro [Prereq: JavaScript]
- HTMX [Prereq: HTML]

## 9.10 Testing (Frontend)
- ★ Unit / Integration / E2E testing [Prereq: Testing]
- ★ Jest / Vitest [Prereq: JavaScript, Testing]
- ★ React Testing Library [Prereq: React, Testing]
- ★ Cypress / Playwright [Prereq: E2E testing]
- MSW (Mock Service Worker) [Prereq: Testing, API]
- Snapshot testing [Prereq: Testing]
- Code coverage [Prereq: Testing]

## 9.11 Performance & Accessibility
- Web Vitals (LCP, FID, CLS, INP) [Prereq: Performance]
- Lighthouse [Prereq: Performance]
- Lazy loading / Code splitting [Prereq: Performance]
- Image optimization [Prereq: Performance]
- ★ Accessibility (a11y) / WCAG / ARIA [Prereq: HTML, CSS]
- Keyboard navigation / Screen readers [Prereq: Accessibility]

## 9.12 Build Tools
- ★ ESLint / Prettier [Prereq: JavaScript]
- Husky / lint-staged [Prereq: Git hooks]
- ★ Monorepo (Turborepo, Nx) [Prereq: Workspaces]

---

# PART 10: BACKEND DEVELOPMENT

## 10.1 Server Fundamentals
- ★ Server / Web server / Application server [Prereq: Computer, Network]
- ★ Request-response cycle [Prereq: HTTP]
- ★ SSR / CSR / SSG / ISR [Prereq: Server]
- Hydration [Prereq: SSR, CSR]

## 10.2 Node.js Backend
- ★ Node.js runtime / V8 / libuv [Prereq: JavaScript]
- Event loop (Node.js) [Prereq: Event loop, Node.js]
- Streams / Buffers [Prereq: Node.js, I/O]
- Core modules (fs, path, http, crypto) [Prereq: Node.js]
- ★ Express.js [Prereq: Node.js, HTTP]
- Express routing / middleware [Prereq: Express]
- Body parsing / Static files [Prereq: Express]
- ★ Fastify [Prereq: Node.js]
- NestJS [Prereq: Node.js, TypeScript]
- Bun / Deno [Prereq: JavaScript]

## 10.3 Other Backend Languages/Frameworks
- ★ Python: Django, Flask, FastAPI [Prereq: Python]
- ★ Java: Spring Boot [Prereq: Java]
- ★ Go: Gin, Echo, Fiber [Prereq: Go]
- Ruby: Rails [Prereq: Ruby]
- PHP: Laravel [Prereq: PHP]
- C#: ASP.NET Core [Prereq: C#]
- Rust: Actix, Axum [Prereq: Rust]

## 10.4 Meta-Frameworks
- ★ Next.js [Prereq: React]
- App Router / Pages Router [Prereq: Next.js]
- Server Actions / API Routes [Prereq: Next.js]
- ★ Remix [Prereq: React]
- Nuxt.js [Prereq: Vue]
- SvelteKit [Prereq: Svelte]
- Astro [Prereq: JavaScript]

---

# PART 11: APIs & COMMUNICATION

## 11.1 REST API
- ★ API / Web API [Prereq: Programming]
- ★ REST / RESTful API [Prereq: HTTP]
- ★ Resources / Endpoints / CRUD [Prereq: REST]
- REST constraints [Prereq: REST]
- ★ JSON / XML [Prereq: Data format]
- Pagination / Filtering / Sorting [Prereq: REST]
- API versioning [Prereq: REST]
- HATEOAS [Prereq: REST]
- ★ OpenAPI / Swagger [Prereq: REST]
- Postman / Insomnia [Prereq: API testing]

## 11.2 GraphQL
- ★ GraphQL [Prereq: API]
- Schema / Type system [Prereq: GraphQL]
- ★ Query / Mutation / Subscription [Prereq: GraphQL]
- Resolvers [Prereq: GraphQL]
- N+1 problem / DataLoader [Prereq: GraphQL]
- Apollo Server [Prereq: GraphQL, Node.js]
- Apollo Federation [Prereq: Apollo, Microservices]

## 11.3 gRPC & RPC
- RPC / gRPC [Prereq: API]
- Protocol Buffers [Prereq: gRPC]
- Streaming (unary, server, client, bidirectional) [Prereq: gRPC]
- tRPC [Prereq: TypeScript, RPC]

## 11.4 Real-time Communication
- ★ WebSocket [Prereq: HTTP]
- Socket.IO [Prereq: WebSocket]
- Server-Sent Events (SSE) [Prereq: HTTP]
- Long polling [Prereq: HTTP]
- WebRTC [Prereq: Real-time]

## 11.5 Message Queues & Events
- Message queue / Message broker [Prereq: Async, Architecture]
- Pub/sub [Prereq: Message queue]
- RabbitMQ / Apache Kafka [Prereq: Message queue]
- Event sourcing / CQRS [Prereq: Event-driven]

---

# PART 12: DATABASES

## 12.1 Database Fundamentals
- ★ Database / DBMS [Prereq: Data storage]
- ★ Relational vs NoSQL [Prereq: Database]
- ★ Schema / Table / Row / Column [Prereq: Relational database]
- ★ Primary key / Foreign key [Prereq: Table]
- ★ Relationships (1:1, 1:N, N:M) [Prereq: Foreign key]
- ★ Normalization (1NF, 2NF, 3NF) [Prereq: Relational database]
- Denormalization [Prereq: Normalization]
- ★ ACID [Prereq: Database]
- BASE [Prereq: NoSQL]
- CAP theorem [Prereq: Distributed systems]

## 12.2 SQL
- ★ SQL [Prereq: Relational database]
- ★ DDL (CREATE, ALTER, DROP) [Prereq: SQL]
- ★ DML (SELECT, INSERT, UPDATE, DELETE) [Prereq: SQL]
- ★ WHERE / ORDER BY / GROUP BY / HAVING [Prereq: SELECT]
- ★ Aggregate functions (COUNT, SUM, AVG, MIN, MAX) [Prereq: GROUP BY]
- ★ JOINs (INNER, LEFT, RIGHT, FULL, CROSS) [Prereq: SQL, Relationships]
- Subqueries [Prereq: SELECT]
- ★ Indexes [Prereq: SQL]
- ★ Transactions / Isolation levels [Prereq: SQL]
- Views / Materialized views [Prereq: SQL]
- Stored procedures / Functions / Triggers [Prereq: SQL]
- CTEs / Window functions [Prereq: SQL]
- ★ Query optimization / EXPLAIN [Prereq: SQL]
- ★ Prepared statements [Prereq: SQL, Security]

## 12.3 Relational Databases
- ★ PostgreSQL [Prereq: Relational database]
- ★ MySQL / MariaDB [Prereq: Relational database]
- ★ SQLite [Prereq: Relational database]
- SQL Server [Prereq: Relational database]
- CockroachDB / PlanetScale [Prereq: Distributed]

## 12.4 NoSQL Databases
- ★ Document database / MongoDB [Prereq: NoSQL]
- MongoDB aggregation / Mongoose [Prereq: MongoDB]
- ★ Key-value store / Redis [Prereq: NoSQL]
- Redis data types / persistence [Prereq: Redis]
- DynamoDB [Prereq: Key-value, AWS]
- Wide-column: Cassandra, ScyllaDB [Prereq: NoSQL]
- ★ Graph database / Neo4j [Prereq: NoSQL, Graphs]
- Time-series: InfluxDB, TimescaleDB [Prereq: NoSQL]
- ★ Vector database (Pinecone, Weaviate, pgvector) [Prereq: NoSQL, Embeddings]
- Full-text search: Elasticsearch, Algolia [Prereq: Search]

## 12.5 Database Concepts
- ★ ORM [Prereq: Database, OOP]
- ★ Prisma / Drizzle [Prereq: ORM, Node.js]
- Database migrations [Prereq: Database]
- Connection pooling [Prereq: Database]
- N+1 problem [Prereq: ORM]
- Replication / Read replicas [Prereq: Database]
- Sharding / Partitioning [Prereq: Scaling]
- Backup / Point-in-time recovery [Prereq: Database]
- Locking (optimistic, pessimistic) [Prereq: Transactions]

---

# PART 13: AUTHENTICATION & AUTHORIZATION

## 13.1 Authentication Fundamentals
- ★ Authentication vs Authorization [Prereq: Security]
- ★ Credentials / Password [Prereq: Authentication]
- Password hashing (bcrypt, Argon2) [Prereq: Password, Hashing]
- Multi-factor authentication (MFA/2FA) [Prereq: Authentication]
- TOTP [Prereq: 2FA]
- Passwordless / Passkeys / WebAuthn [Prereq: Authentication]
- Single Sign-On (SSO) [Prereq: Authentication]

## 13.2 Tokens & Sessions
- ★ Session [Prereq: Authentication]
- ★ JWT [Prereq: Token]
- JWT structure / claims / signing [Prereq: JWT]
- Access token / Refresh token [Prereq: Token]
- Token rotation / revocation [Prereq: Tokens]

## 13.3 OAuth & OpenID
- ★ OAuth 2.0 [Prereq: Authentication]
- OAuth flows (Authorization code, PKCE, Client credentials) [Prereq: OAuth]
- ★ OpenID Connect (OIDC) [Prereq: OAuth]
- SAML [Prereq: SSO]

## 13.4 Authorization Models
- ★ RBAC (Role-Based Access Control) [Prereq: Authorization]
- ABAC (Attribute-Based Access Control) [Prereq: Authorization]
- Principle of least privilege [Prereq: Security]

## 13.5 Auth Services
- Auth0 / Okta / Clerk [Prereq: Auth service]
- Firebase Auth / Supabase Auth [Prereq: BaaS]
- NextAuth.js (Auth.js) [Prereq: Next.js]
- Passport.js [Prereq: Node.js]

---

# PART 14: DEVOPS & INFRASTRUCTURE

## 14.1 Version Control
- ★ Git [Prereq: Programming]
- ★ Repository / Clone / Commit / Push / Pull [Prereq: Git]
- ★ Branch / Merge / Rebase [Prereq: Git]
- ★ Pull request / Code review [Prereq: Git, Remote]
- Merge conflicts [Prereq: Merge]
- git reset / revert / cherry-pick [Prereq: Git]
- ★ .gitignore [Prereq: Git]
- Git hooks [Prereq: Git]
- ★ GitHub / GitLab / Bitbucket [Prereq: Git]
- GitHub Actions [Prereq: GitHub, CI/CD]
- Gitflow / Trunk-based development [Prereq: Git workflow]
- Conventional commits / Semantic versioning [Prereq: Git]

## 14.2 CI/CD
- ★ CI / CD [Prereq: Version control]
- CI/CD pipeline [Prereq: CI, CD]
- GitHub Actions / GitLab CI [Prereq: CI/CD]
- Jenkins / CircleCI [Prereq: CI/CD]
- Blue-green / Canary / Rolling deployment [Prereq: Deployment]
- Feature flags [Prereq: Deployment]

## 14.3 Containerization
- ★ Container vs VM [Prereq: Virtualization]
- ★ Docker [Prereq: Container]
- ★ Dockerfile / Docker image / Docker container [Prereq: Docker]
- Multi-stage builds [Prereq: Dockerfile]
- Docker Compose [Prereq: Docker]
- Docker volumes / networks [Prereq: Docker]
- Container registry [Prereq: Docker]

## 14.4 Kubernetes
- ★ Kubernetes (K8s) [Prereq: Container orchestration]
- ★ Pod / Deployment / ReplicaSet [Prereq: Kubernetes]
- ★ Service / Ingress [Prereq: Kubernetes]
- ConfigMap / Secret / Namespace [Prereq: Kubernetes]
- PersistentVolume / PVC [Prereq: Kubernetes]
- StatefulSet / DaemonSet / Job / CronJob [Prereq: Kubernetes]
- Horizontal Pod Autoscaler [Prereq: Deployment]
- Liveness / Readiness probes [Prereq: Pod]
- kubectl [Prereq: Kubernetes]
- Helm [Prereq: Kubernetes]
- EKS / GKE / AKS [Prereq: Kubernetes, Cloud]

## 14.5 Infrastructure as Code
- ★ IaC [Prereq: DevOps]
- ★ Terraform [Prereq: IaC]
- Terraform state / modules [Prereq: Terraform]
- Pulumi / AWS CDK [Prereq: IaC]
- Ansible [Prereq: Configuration management]

## 14.6 Cloud Platforms
- ★ Cloud computing (IaaS, PaaS, SaaS, FaaS) [Prereq: Infrastructure]
- ★ AWS [Prereq: Cloud]
- EC2 / Lambda / S3 / RDS / DynamoDB [Prereq: AWS]
- VPC / IAM / CloudFront / Route 53 [Prereq: AWS]
- ECS / EKS / Fargate [Prereq: AWS, Containers]
- SQS / SNS / EventBridge [Prereq: AWS]
- CloudWatch [Prereq: AWS, Monitoring]
- GCP [Prereq: Cloud]
- Azure [Prereq: Cloud]
- ★ Vercel / Netlify [Prereq: Cloud, Frontend]
- ★ Cloudflare [Prereq: Cloud]
- Railway / Render / Fly.io [Prereq: Cloud, PaaS]
- Supabase / Firebase [Prereq: BaaS]

## 14.7 Monitoring & Observability
- ★ Observability (Logs, Metrics, Traces) [Prereq: DevOps]
- Prometheus / Grafana [Prereq: Metrics]
- ELK Stack / Loki [Prereq: Logs]
- Jaeger / Zipkin [Prereq: Distributed tracing]
- OpenTelemetry [Prereq: Observability]
- Datadog / New Relic [Prereq: Observability, SaaS]
- Sentry [Prereq: Error tracking]
- SLI / SLO / SLA [Prereq: Monitoring]

---

# PART 15: SYSTEM DESIGN & ARCHITECTURE

## 15.1 Architecture Patterns
- ★ Monolith vs Microservices [Prereq: Architecture]
- Domain-Driven Design (DDD) [Prereq: Architecture]
- Event-driven architecture [Prereq: Architecture]
- Event sourcing / CQRS [Prereq: Event-driven]
- API Gateway [Prereq: Microservices]
- Service discovery [Prereq: Microservices]
- Circuit breaker [Prereq: Microservices]
- Saga pattern [Prereq: Microservices]
- Clean / Hexagonal / Onion architecture [Prereq: Architecture]
- ★ MVC / MVP / MVVM [Prereq: Architecture]
- Serverless architecture [Prereq: Cloud]

## 15.2 Distributed Systems
- ★ Distributed systems [Prereq: Computer science]
- ★ CAP theorem [Prereq: Distributed systems]
- Consistency / Availability / Partition tolerance [Prereq: CAP]
- Eventual consistency [Prereq: Consistency]
- Consensus (Paxos, Raft) [Prereq: Distributed systems]
- Distributed transactions (2PC) [Prereq: Transactions]
- Consistent hashing [Prereq: Distributed systems]
- Replication / Sharding [Prereq: Distributed systems]
- ★ Horizontal vs Vertical scaling [Prereq: Scaling]
- Idempotency [Prereq: Distributed systems]
- Rate limiting [Prereq: Distributed systems]

## 15.3 System Design Concepts
- ★ System design [Prereq: Architecture]
- Back-of-envelope calculations [Prereq: System design]
- ★ Caching strategies [Prereq: Performance]
- Cache invalidation / TTL [Prereq: Caching]
- ★ Load balancing [Prereq: Scaling]
- CDN [Prereq: Caching, Distribution]
- Message queues [Prereq: Async]
- Blob/Object storage [Prereq: Storage]
- Common designs: URL shortener, Rate limiter, Chat system, Social feed, etc. [Prereq: System design]

## 15.4 Design Patterns
- ★ Design pattern [Prereq: OOP]
- Creational: Singleton, Factory, Builder, Prototype [Prereq: Patterns]
- Structural: Adapter, Decorator, Facade, Proxy [Prereq: Patterns]
- Behavioral: Observer, Strategy, Command, State [Prereq: Patterns]
- ★ Dependency Injection / IoC [Prereq: Design patterns]
- Repository / Unit of Work [Prereq: Design patterns]

---

# PART 16: SECURITY

## 16.1 Cryptography
- ★ Symmetric vs Asymmetric encryption [Prereq: Security]
- AES / RSA / ECDSA [Prereq: Encryption]
- Public/Private key [Prereq: Asymmetric]
- ★ Hash functions (SHA-256, bcrypt, Argon2) [Prereq: Cryptography]
- HMAC [Prereq: Hash function]
- Digital signatures [Prereq: Asymmetric]
- Certificates / PKI / CA [Prereq: Signatures]
- ★ TLS/SSL [Prereq: Encryption]
- End-to-end encryption [Prereq: Encryption]

## 16.2 Application Security
- ★ OWASP Top 10 [Prereq: Security]
- ★ Injection attacks (SQL, Command, etc.) [Prereq: OWASP]
- ★ XSS / CSRF [Prereq: OWASP]
- Broken authentication [Prereq: OWASP]
- IDOR [Prereq: Broken access control]
- SSRF [Prereq: OWASP]
- Input validation / Output encoding [Prereq: Security]
- CSP / Security headers [Prereq: Security]
- SAST / DAST [Prereq: Security testing]
- Dependency scanning [Prereq: Security]

---

# PART 17: TESTING

## 17.1 Testing Fundamentals
- ★ Software testing [Prereq: Programming]
- ★ Unit / Integration / E2E testing [Prereq: Testing]
- Regression / Smoke / Sanity testing [Prereq: Testing]
- Performance / Load / Stress testing [Prereq: Testing]
- Test coverage [Prereq: Testing]
- Testing pyramid / trophy [Prereq: Testing]

## 17.2 Testing Concepts
- ★ Test doubles (Mock, Stub, Spy, Fake) [Prereq: Unit testing]
- Arrange-Act-Assert / Given-When-Then [Prereq: Testing]
- Test isolation [Prereq: Testing]
- Snapshot testing [Prereq: Testing]
- Contract testing [Prereq: Microservices]

## 17.3 Testing Methodologies
- ★ TDD [Prereq: Unit testing]
- BDD [Prereq: TDD]

---

# PART 18: AI & MACHINE LEARNING

## 18.1 AI Fundamentals
- ★ AI / ML / Deep Learning [Prereq: Computer science]
- Supervised / Unsupervised / Reinforcement learning [Prereq: ML]
- Training / Inference / Prediction [Prereq: ML]
- Overfitting / Underfitting [Prereq: ML]
- Features / Labels [Prereq: ML]
- Loss function / Gradient descent [Prereq: ML]

## 18.2 Neural Networks
- ★ Neural network [Prereq: ML]
- Activation functions (ReLU, Sigmoid, Softmax) [Prereq: Neural network]
- CNN / RNN / LSTM [Prereq: Neural network]
- ★ Transformer / Attention [Prereq: Neural network]
- Encoder-decoder [Prereq: Transformer]

## 18.3 Large Language Models
- ★ LLM [Prereq: Transformer]
- ★ GPT / Claude / Gemini / Llama [Prereq: LLM]
- ★ Tokenization / Tokens [Prereq: LLM]
- ★ Context window [Prereq: LLM]
- ★ Prompt / Prompt engineering [Prereq: LLM]
- Zero-shot / Few-shot / Chain of thought [Prereq: Prompt engineering]
- ★ Temperature / Top-p / Top-k [Prereq: LLM]
- ★ Embeddings / Vector embeddings [Prereq: LLM]
- Fine-tuning / RLHF / LoRA [Prereq: LLM]
- Hallucination [Prereq: LLM]

## 18.4 AI Applications
- ★ RAG [Prereq: LLM, Embeddings]
- Vector store [Prereq: RAG]
- ★ AI Agent / Tool use / Function calling [Prereq: LLM]
- LangChain / LlamaIndex [Prereq: LLM]
- OpenAI API / Anthropic API [Prereq: LLM]
- Model Context Protocol (MCP) [Prereq: AI Agent]
- Vercel AI SDK [Prereq: LLM, JavaScript]
- Image generation (DALL-E, Stable Diffusion) [Prereq: AI]
- Speech-to-text / Text-to-speech [Prereq: AI]

## 18.5 ML Engineering
- ML pipeline / MLOps [Prereq: ML, DevOps]
- TensorFlow / PyTorch [Prereq: Deep learning]
- Model serving / deployment [Prereq: ML]
- Model versioning [Prereq: MLOps]

---

# PART 19: SPECIALIZED TOPICS

## 19.1 Mobile Development
- Native (iOS/Swift, Android/Kotlin) [Prereq: Mobile]
- Cross-platform: React Native, Flutter, Expo [Prereq: Mobile]
- PWA [Prereq: Web, Mobile]

## 19.2 Desktop Development
- Electron / Tauri [Prereq: JavaScript/Rust, Desktop]

## 19.3 Game Development
- Game engine (Unity, Unreal, Godot) [Prereq: Game dev]
- WebGL / Three.js [Prereq: Web, Graphics]

## 19.4 Blockchain & Web3
- Blockchain / Smart contracts / Solidity [Prereq: Cryptography]
- Web3 / DApp / Wallet [Prereq: Blockchain]

## 19.5 Data Engineering
- ETL / ELT [Prereq: Data pipeline]
- Data warehouse / Data lake [Prereq: Data engineering]
- Apache Spark / Kafka [Prereq: Data engineering]
- dbt / Airflow [Prereq: Data pipeline]

---

# PART 20: PRACTICES & METHODOLOGY

## 20.1 Development Practices
- ★ Code review [Prereq: Version control]
- Pair programming [Prereq: Programming]
- ★ Refactoring / Code smell / Technical debt [Prereq: Programming]
- Clean code [Prereq: Programming]
- Documentation [Prereq: Programming]

## 20.2 Agile & Methodologies
- ★ Agile / Scrum [Prereq: Software development]
- Sprint / Backlog / User stories [Prereq: Scrum]
- ★ Kanban [Prereq: Agile]
- DevOps culture / SRE [Prereq: DevOps]

---

# APPENDIX: LANGUAGES BY DOMAIN

**OOP:** Java, C#, C++, Python, Ruby, Swift, Kotlin, TypeScript
**Functional:** Haskell, Clojure, Erlang, Elixir, F#, Scala
**Systems:** C, C++, Rust, Go, Zig
**Web:** JavaScript, TypeScript, PHP, Python, Ruby, Go, Rust
**Mobile:** Swift, Kotlin, Dart, JavaScript
**Data/ML:** Python, R, Julia, SQL
**Modern:** Rust, Go, Kotlin, Swift, TypeScript, Zig

---

> **Total Concepts: ~1,200+ unique terms**
> 
> Focus on ★ fundamentals first, then expand based on your goals.
> Prerequisites help you build knowledge systematically.
