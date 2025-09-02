import Bot from "../model/bot.model.js";
import User from "../model/user.model.js";

export const message = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text?.trim()) {
      return res.status(400).json({ error: "Text connot be empty" });
    }
    const user = await User.create({
      sender: "User",
      text,
    });

    const botResponse = {
      hello: "Hi, How I can help you!!",
      "can we become friend": "Yes",
      "how are you": "I'm just a bot, but I'm doing great! How about you?",
      "what is your name?": "I’m ChatBot, your virtual assistant.",
      "who made you":
        "I was created by developers to help answer your questions.",
      "tell me a joke":
        "Why don’t skeletons fight each other? They don’t have the guts!",
      "what is the time": "I can’t see a clock, but your device should know.",
      bye: "Goodbye! Have a great day.",
      "thank you": "You’re welcome!",
      "i love you": "That’s sweet! I’m here to help you anytime.",
      "where are you from": "I live in the cloud — no rent, no bills!",
      "what can you do":
        "I can chat with you, answer questions, and keep you company.",

      "what is python":
        "Python is a high-level, interpreted programming language known for simplicity and versatility.\n• Easy to read/write due to clean syntax (similar to English)\n• Dynamically typed and supports multiple paradigms (OOP, functional, procedural)\n• Extensive libraries for AI, data science, web, automation\n• Example: Used in Google, YouTube, Instagram, and machine learning applications",

      "what is java?":
        "Java is a platform-independent, object-oriented programming language.\n• Famous for 'Write Once, Run Anywhere' due to JVM (Java Virtual Machine)\n• Used in enterprise systems, Android development, cloud apps\n• Provides features like garbage collection, strong memory management\n• Example: Banking systems, Android apps, large-scale enterprise applications",

      "what is recursion":
        "Recursion is when a function calls itself to solve smaller parts of a problem.\n• Useful for problems that can be divided into subproblems (divide-and-conquer)\n• Requires a **base condition** to stop infinite looping\n• Commonly used in: factorial calculation, Fibonacci sequence, tree/graph traversal\n• Example in coding interview: 'Write a recursive function to reverse a linked list'",

      "who is prime minister of india?":
        "Narendra Modi is the Prime Minister of India since May 2014.\n• Belongs to Bharatiya Janata Party (BJP)\n• Represents Varanasi constituency\n• Key initiatives: Digital India, Startup India, Swachh Bharat, Make in India\n• Interview Tip: Link to governance or technology (e.g., Digital India impact on IT industry)",

      "what is g20":
        "The G20 (Group of Twenty) is an intergovernmental forum of 19 countries + the European Union.\n• Founded in 1999 to address global financial stability\n• Members include India, USA, China, Japan, EU, etc.\n• Discusses economic growth, climate change, sustainable development\n• Recent: India hosted G20 summit in 2023",

      "tell me about yourself":
        "This is usually the first interview question.\nStructure:\n• Start with a brief intro (name, background, education/work)\n• Highlight your skills (technical + soft skills)\n• Share achievements (projects, internships, leadership roles)\n• Conclude with why you’re excited about this role\nExample: 'I am a Computer Science graduate skilled in Python and SQL. I completed an internship at XYZ where I optimized a database query, improving performance by 30%. I’m passionate about problem-solving and eager to contribute to your team’s success.'",

      "why should we hire you":
        "HR wants to see your value-add.\n• Emphasize skills that match job requirements\n• Show enthusiasm and cultural fit\n• Example: 'I bring strong coding skills in Python and SQL, along with problem-solving ability proven through hackathons. I am also a quick learner and adapt well to team environments. I believe I can contribute to both technical delivery and innovative ideas.'",

      "what is leadership":
        "Leadership is the ability to inspire and guide others toward achieving goals.\n• Key traits: vision, communication, accountability, decision-making\n• Example in interview: 'I led a college project team of 4, where I divided tasks, coordinated communication, and ensured deadlines. We successfully delivered a working prototype before schedule.'",

      "who is virat kohli":
        "Virat Kohli is one of India’s greatest batsmen and former captain.\n• Known for consistency, fitness, and aggressive play\n• Holds record for fastest century in ODIs for India\n• Nicknamed 'Chase Master' for his performance in run-chases\n• Interview Tip: If asked about sports management, relate his discipline & fitness to leadership skills",

      "what is ipl":
        "The Indian Premier League (IPL) is a professional T20 cricket league started in 2008.\n• Played annually in India, franchise-based teams\n• Combines cricket + entertainment (biggest sports league in India)\n• Significant for sports business, sponsorships, brand endorsements\n• Example: Chennai Super Kings (CSK) & Mumbai Indians (MI) are top teams",

      "what is git?":
        "Git is a distributed version control system for tracking changes in source code during software development.",
      "what is github?":
        "GitHub is a cloud platform hosting Git repositories with collaboration features like PRs, issues, and actions.",
      "how to create a new branch in git?":
        "Use `git checkout -b branch-name` (or `git switch -c branch-name`) to create and switch to a new branch.",
      "what is a pull request?":
        "A pull request (PR) is a request to merge changes from one branch to another, used for code review and collaboration.",
      "how to resolve a merge conflict?":
        "Open conflicted files, edit to keep desired changes, mark resolved with `git add`, then `git commit` or `git merge --continue`.",
      "what is npm?":
        "npm is the Node package manager used to install and manage JavaScript packages and scripts.",
      "difference between npm and yarn?":
        "Both are JS package managers; Yarn offers deterministic installs and faster caching, npm has improved a lot and is widely used.",
      "what is nodejs?":
        "Node.js is a JavaScript runtime built on Chrome's V8 engine for building server-side applications.",
      "what is expressjs?":
        "Express is a minimal, flexible Node.js web application framework for building APIs and web servers.",
      "how to build a REST API?":
        "Design endpoints (resources + verbs), use consistent HTTP methods/status codes, validate input, handle errors, and document it.",
      "what is middleware in express?":
        "Middleware are functions that process requests/responses (e.g., logging, auth, body parsing) before reaching route handlers.",
      "what is CORS?":
        "Cross-Origin Resource Sharing controls which domains can access resources from your server; configure headers or use middleware.",
      "what is JWT?":
        "JSON Web Token is a compact, URL-safe token for securely transmitting claims (often used for stateless authentication).",
      "what is OAuth?":
        "OAuth is an authorization framework that allows third-party apps to access resources without sharing user credentials.",
      "what is REST?":
        "REST is an architectural style using HTTP verbs and stateless communication to operate on resources identified by URLs.",
      "what is GraphQL?":
        "GraphQL is a query language for APIs that lets clients request exactly the data they need in a single request.",
      "what is SQL?":
        "SQL (Structured Query Language) is used to query and manipulate relational databases (e.g., SELECT, INSERT, JOIN).",
      "what is NoSQL?":
        "NoSQL databases (like MongoDB) are schema-flexible, often document/key-value/column-family/graph based, for horizontal scale.",
      "what is indexing in databases?":
        "Indexes speed up query lookups by creating data structures (like B-trees) but add write overhead and storage cost.",
      "what is database normalization?":
        "Normalization organizes tables to reduce redundancy and improve integrity (1NF, 2NF, 3NF, BCNF...).",
      "what is denormalization?":
        "Denormalization intentionally adds redundancy for faster reads (common in analytics and high-throughput apps).",
      "what are SQL joins?":
        "Joins combine rows from two tables: INNER (matching), LEFT (all left), RIGHT (all right), FULL OUTER (both sides).",
      "what is ACID?":
        "ACID (Atomicity, Consistency, Isolation, Durability) are properties ensuring reliable transactions in relational DBs.",
      "what is CAP theorem?":
        "CAP states distributed systems tradeoffs among Consistency, Availability, and Partition tolerance — you can fully have only two.",
      "what is caching?":
        "Caching stores computed or fetched data temporarily (in Redis, CDN) to reduce latency and database load.",
      "what is Redis used for?":
        "Redis is an in-memory data store for caching, pub/sub, session storage, and fast data structures.",
      "what is docker?":
        "Docker packages apps and dependencies into containers for consistent environments and easy deployment.",
      "what is a Dockerfile?":
        "A Dockerfile is a text file with instructions to build a container image (FROM, RUN, COPY, CMD...).",
      "what is kubernetes?":
        "Kubernetes orchestrates containerized applications across clusters for scaling, self-healing, and deployments.",
      "what is CI/CD?":
        "Continuous Integration (CI) runs automated tests/builds; Continuous Delivery/Deployment (CD) automates releasing code to environments.",
      "what is unit testing?":
        "Unit tests verify small units of code (functions/methods) in isolation; common frameworks: Jest, Mocha, JUnit.",
      "what is TDD?":
        "Test-Driven Development writes tests before code, guiding design and ensuring coverage.",
      "what is code review best practice?":
        "Keep PRs small, explain context, include tests, run linters, and give respectful, specific feedback.",
      "what is linting?":
        "Linting checks code style/bugs (ESLint, Prettier) to keep code consistent and catch errors early.",
      "what is observability?":
        "Observability is monitoring, logging, tracing to understand system behavior (tools: Prometheus, Grafana, Jaeger).",
      "how to debug a production issue?":
        "Collect logs/traces, reproduce locally if safe, add instrumentation, run targeted fixes, and post-mortem the root cause.",
      "what is async/await?":
        "async/await is syntax to write asynchronous code in a synchronous style using Promises in JavaScript.",
      "what is event loop?":
        "Event loop handles asynchronous callbacks in JS, managing call stack, callback queue, and microtasks.",
      "what is promise in JS?":
        "A Promise represents a future value; use `.then`, `.catch`, or `await` to handle results or errors.",
      "how to prevent memory leaks?":
        "Remove unused listeners, close DB connections, avoid global references, and profile memory with tools.",
      "what is rate limiting?":
        "Rate limiting restricts number of requests per client/time window to protect services from overload or abuse.",
      "what is load balancing?":
        "Load balancers distribute incoming traffic across servers to improve availability and performance.",
      "what is SSL/TLS?":
        "TLS encrypts data in transit; use HTTPS with valid certificates to secure client-server communication.",
      "what is hashing?":
        "Hashing maps input to a fixed-size value (one-way) used in checksums and password storage (with salt and slow hash).",
      "difference hashing vs encryption?":
        "Hashing is one-way; encryption is reversible with a key. Use hashing for integrity/passwords, encryption for confidentiality.",
      "what is SQL injection?":
        "SQL injection is an attack via malicious input to run unwanted queries. Prevent with parameterized queries and input validation.",
      "what is input validation?":
        "Validate and sanitize user inputs on server-side to prevent injections, XSS, and unexpected behavior.",
      "what is logging best practice?":
        "Log meaningful context, avoid sensitive data, use structured logs, and set appropriate log levels.",
      "what is monitoring vs logging?":
        "Monitoring tracks metrics/alerts; logging records detailed events. Both are needed for troubleshooting.",
      "what is microservices?":
        "Microservices split apps into small, independently deployable services communicating over APIs.",
      "what are pros/cons of microservices?":
        "Pros: scalability, independent deploys; Cons: complexity, network overhead, data consistency challenges.",
      "what is monolith?":
        "A monolith is a single deployable application; simpler to develop but harder to scale large teams/features.",
      "what is refactoring?":
        "Refactoring improves code structure without changing behavior to enhance readability and maintainability.",
      "how to write clean code?":
        "Use clear naming, small functions, single responsibility, DRY, and add tests and docs.",
      "what is backlog grooming?":
        "Product/backlog grooming refines and prioritizes tasks so the team can plan sprints effectively.",
      "what is agile?":
        "Agile is an iterative development approach focusing on collaboration, incremental delivery, and responding to change.",
      "what is scrum?":
        "Scrum is an Agile framework with roles (Scrum Master, PO), sprints, daily standups, sprint reviews and retrospectives.",
      "what is pair programming?":
        "Two developers collaborate on the same code at one workstation to improve quality and knowledge sharing.",
      "what is code profiling?":
        "Profiling measures where time/memory is spent to find performance bottlenecks (e.g., CPU, memory hotspots).",
      "what is big-O notation?":
        "Big-O describes algorithm time/space complexity as input grows, e.g., O(1), O(n), O(n log n), O(n^2).",
      "what is two pointers technique?":
        "Two pointers uses two indices to solve array/string problems efficiently (common in sorted arrays).",
      "what is sliding window?":
        "Sliding window solves subarray problems by moving window boundaries to maintain a condition in O(n).",
      "what is dynamic programming?":
        "Dynamic programming breaks problems into overlapping subproblems, using memoization or tabulation for efficiency.",
      "what is memoization?":
        "Memoization caches function results to avoid repeated computations in recursive algorithms.",
      "what is BFS and DFS?":
        "Breadth-first search explores neighbors level by level; depth-first explores along a path before backtracking.",
      "what is Dijkstra's algorithm?":
        "Dijkstra finds the shortest path in weighted graphs with non-negative edges using a priority queue.",
      "what is a heap?":
        "A heap is a tree-based structure supporting efficient min/max retrieval — used in priority queues and heapsort.",
      "what is stack vs queue?":
        "Stack: LIFO (push/pop). Queue: FIFO (enqueue/dequeue). Both are basic data structures for many algorithms.",
      "what is linked list?":
        "A linked list is a sequence of nodes where each node points to the next; good for fast inserts/removes at nodes.",
      "how to reverse a linked list?":
        "Iteratively change `next` pointers while traversing; keep prev, curr, next pointers to avoid losing nodes.",
      "how to optimize SQL queries?":
        "Add indexes, avoid SELECT *, use appropriate joins, limit data scanned, and analyze query plans.",
      "what is EXPLAIN in SQL?":
        "EXPLAIN shows the database's query plan so you can spot full table scans and missing indexes.",
      "what is window function?":
        "SQL window functions (ROW_NUMBER, RANK, SUM OVER) compute results across rows related to the current row.",
      "what is pandas?":
        "pandas is a Python library for data manipulation with DataFrame/Series APIs for EDA and cleaning.",
      "what is numpy?":
        "NumPy provides fast numerical arrays and operations, the base for many scientific Python libraries.",
      "how to read CSV in pandas?":
        "Use `pd.read_csv('file.csv')`, specify `parse_dates` or `dtype` when needed for performance and correctness.",
      "how to handle missing values?":
        "Options: drop rows/cols, impute (mean/median/mode or model-based), or flag missingness depending on context.",
      "how to detect outliers?":
        "Use IQR method, Z-score, or visualization (boxplot) — then decide to keep, transform, or remove outliers carefully.",
      "what is groupby in pandas?":
        "`df.groupby('col').agg({'val':'sum'})` groups rows to compute aggregations like sum/mean/count.",
      "what is pivot table?":
        "`pd.pivot_table(df, index='a', columns='b', values='c', aggfunc='sum')` reshapes data for analysis.",
      "what is melt in pandas?":
        "`pd.melt` converts wide data to long format, useful before groupby or plotting.",
      "what is feature engineering?":
        "Creating informative features (encoding, scaling, aggregations) so ML models learn patterns better.",
      "what is scaling?":
        "Scaling (StandardScaler/MinMax) makes features comparable for algorithms sensitive to feature scales.",
      "what is one-hot encoding?":
        "One-hot converts categorical values into binary columns; use carefully with high-cardinality categories.",
      "what is label encoding?":
        "Label encoding maps categories to integers — beware of implied ordinal relationships.",
      "what is train/test split?":
        "Split data into training and testing sets (commonly 70/30 or 80/20) for unbiased model evaluation.",
      "what is cross-validation?":
        "Cross-validation (k-fold) averages model performance across multiple train/test splits to reduce variance.",
      "what is overfitting?":
        "Overfitting is when a model learns noise and performs poorly on unseen data; prevent with regularization and validation.",
      "what is underfitting?":
        "Underfitting is when a model is too simple to capture patterns; increase complexity or features.",
      "what is regularization?":
        "Regularization (L1/L2) penalizes large coefficients to reduce overfitting and improve generalization.",
      "what is precision and recall?":
        "Precision = TP/(TP+FP) measures correctness of positives; Recall = TP/(TP+FN) measures completeness.",
      "what is confusion matrix?":
        "A table showing TP, FP, TN, FN to evaluate classification performance in detail.",
      "what is ROC AUC?":
        "ROC AUC summarizes tradeoff between true positive and false positive rates across thresholds.",
      "what is linear regression?":
        "Linear regression models relationship between features and a continuous target using a linear function.",
      "what is logistic regression?":
        "Logistic regression predicts binary outcomes using a logistic/sigmoid function on linear combinations of inputs.",
      "what is decision tree?":
        "A tree-based model that splits features to make predictions; intuitive but prone to overfitting.",
      "what is random forest?":
        "An ensemble of decision trees with bootstrap sampling and feature randomness to reduce variance and improve accuracy.",
      "what is gradient boosting?":
        "Boosting builds models sequentially to correct previous errors (e.g., XGBoost, LightGBM, CatBoost).",
      "what is PCA?":
        "Principal Component Analysis reduces dimensionality by finding directions (components) that explain most variance.",
      "what is clustering?":
        "Clustering groups similar data points (e.g., KMeans) — useful for segmentation and EDA.",
      "what is elbow method?":
        "Elbow plots within-cluster SSE vs number of clusters to pick optimal k for KMeans.",
      "what is silhouette score?":
        "Silhouette measures cluster separation: higher values indicate better-defined clusters.",
      "what is time series forecasting?":
        "Forecasting predicts future values using historical patterns, seasonality, and trend (ARIMA, Prophet).",
      "what is stationarity?":
        "A stationary time series has constant mean/variance over time — many models require stationarity.",
      "what is A/B testing?":
        "A/B testing compares two variants to measure impact using randomization and statistical significance.",
      "what is hypothesis testing?":
        "Hypothesis testing assesses if observed effects are likely due to chance (p-values, confidence intervals).",
      "what is p-value?":
        "P-value is the probability of observing data as extreme as yours if the null hypothesis is true — interpret with care.",
      "what is type I and type II error?":
        "Type I (false positive) rejects a true null; Type II (false negative) fails to reject a false null.",
      "what is ETL?":
        "ETL (Extract, Transform, Load) moves data from sources to target systems after cleaning and transformation.",
      "what is Airflow?":
        "Apache Airflow orchestrates workflows as DAGs, scheduling and managing ETL pipelines.",
      "what is dbt?":
        "dbt (data build tool) transforms data in the warehouse using SQL and supports versioned, tested transformations.",
      "what is data pipeline?":
        "A data pipeline automates the flow from ingestion to storage, processing, and serving for analytics/ML.",
      "what is dashboarding?":
        "Dashboards (Tableau, PowerBI, Looker) visualize KPIs for stakeholders with interactive charts and filters.",
      "how to prepare for data analyst interview?":
        "Master SQL, pandas, visualization, statistics, and have 2-3 portfolio projects showing end-to-end analysis.",
      "how to prepare for software dev interview?":
        "Practice DS & algorithms, system design basics, coding problems, and build a strong résumé + projects.",
      "project ideas for portfolio?":
        "Build a CRUD app, a data dashboard, an ETL pipeline, a recommendation engine, and a real-time chat app.",
      "how to write a good resume?":
        "Keep it concise, highlight impact with metrics, mention technologies, link GitHub and a live portfolio.",
      "how to present projects in interviews?":
        "Explain problem, dataset/tech stack, your approach, challenges, results (metrics), and lessons learned.",
      "what is model deployment?":
        "Model deployment serves ML models in production (APIs, serverless, or batch) and requires monitoring and versioning.",
      "what is concept drift?":
        "Concept drift occurs when the statistical properties of target change over time; monitor models and retrain as needed.",
      "what is data validation?":
        "Data validation checks schema, value ranges, and types to prevent bad data entering pipelines.",
      "what is data lineage?":
        "Data lineage traces data origins and transformations across systems — essential for auditing and debugging.",
      "what is GDPR?":
        "GDPR is a privacy regulation in EU requiring data protection and user consent; follow region-specific laws when handling data.",
      "what is feature importance?":
        "Feature importance ranks features by their contribution to model predictions (tree-based models or permutation importance).",
      "how to choose evaluation metric?":
        "Pick metrics aligned to business goals: precision/recall for imbalanced classes, MAE/MAPE for forecasting, etc.",
      "what is imbalance data handling?":
        "Use resampling, class weights, anomaly detection, or appropriate metrics to handle class imbalance.",
      "what is anomaly detection?":
        "Anomaly detection finds unusual patterns using statistical thresholds, isolation forest, or autoencoders.",
      "what is data anonymization?":
        "Anonymization removes or masks personal identifiers to protect privacy before sharing data.",
      "how to learn faster as dev/analyst?":
        "Build projects, read docs, practice coding daily, review others' code, pair program, and do post-mortems.",
    };

    const normalizedText = text.toLowerCase().trim();
    const botResponses =
      botResponse[normalizedText] || "Sorry, I don't understand that";

    const bot = await Bot.create({
      text: botResponses,
    });

    return res.status(200).json({
      userMessage: user.text,
      botMessage: bot.text,
    });
  } catch (error) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
