Lerntrainer Coding Lab — Christmas Special 2026

1. Vision

Create a new educational experience within Lerntrainer where children learn programming by developing their own playable games.

The first course should teach children how to develop a falling-block puzzle game inspired by Tetris.

The experience should combine:

* Interactive learning.
* Real programming.
* Immediate visual feedback.
* Creative experimentation.
* Personalised AI assistance.
* A tangible result that children can play, personalise and download.

The child should finish the course feeling:

„Ich habe mein eigenes Spiel programmiert!“

The Christmas campaign headline could be:

Diese Weihnachten spielst du nicht nur Spiele. Du programmierst dein eigenes.

2. Scope and timing

Target launch: before the Christmas holidays 2026.

Initial target group:

* Approximately 10–15 years old.
* Classes 5–9.
* No previous programming experience required.
* Older children should also be able to participate.

Start with one exceptionally good game-development course.

Do not attempt to launch multiple games simultaneously.

The architecture should nevertheless support future programming courses.

Lernseiten educational quality remains Priority 1 in the main product roadmap. Treat the Christmas Coding Lab as a separate, focused initiative.

3. Technology

Preferred programming language: JavaScript, supported by HTML and CSS.

Reasons:

* Runs directly in the browser.
* No installation required.
* Immediate visual feedback.
* Compatible with computers and tablets.
* Children learn a real programming language.
* Finished games can be exported as standalone HTML applications.
* Suitable foundation for future web-development courses.

Evaluate the existing Lerntrainer architecture before selecting dependencies.

Prefer lightweight components and reuse existing functionality where appropriate.

Consider an established lightweight code editor such as CodeMirror rather than developing a complete editor from scratch.

Python may be added in future courses, but do not introduce a Python runtime for the initial Christmas release unless there is a compelling advantage.

4. Educational approach

Do not present children with a completed game containing hundreds of unexplained lines of code.

Build the game progressively.

Every lesson should follow a consistent educational sequence:

1. Introduce a new programming concept.
2. Explain it using simple language and an example.
3. Demonstrate the concept visually.
4. Ask the child to predict what will happen.
5. Let the child modify or write code.
6. Run the code.
7. Observe the result.
8. Complete a small programming challenge.
9. Receive feedback.
10. Continue developing the game.

Each lesson must produce a visible improvement.

Children should gradually move from modifying existing code to writing their own code independently.

Provide starter code when necessary, but distinguish clearly between code provided by Lerntrainer and code written by the child.

Do not require children to write complex infrastructure code that does not contribute to the educational objective.

5. Course structure

Create ten lessons of approximately 20–30 minutes each.

These durations are targets and should be validated during testing.

Lesson 1 — Dein erstes Spielfeld

Programming concepts:

* What is programming?
* What is JavaScript?
* Variables.
* Numbers and strings.
* Colours.

Game development:

* Create the game board.
* Change its dimensions.
* Define background and block colours.

Challenge:
Create your own game colour scheme.

Learning objective:
Understand that changing code changes the behaviour or appearance of an application.

Lesson 2 — Dein erster Spielstein

Programming concepts:

* Coordinates.
* X and Y positions.
* Simple objects.
* Drawing on a grid.

Game development:

* Draw a game piece.
* Position it within the board.
* Change its position.

Interactive visualisation:
Highlight the selected coordinates on the game board and show how the values in the code correspond to the visible position.

Challenge:
Move the game piece to a specific position by modifying its coordinates.

Lesson 3 — Bring deinen Spielstein in Bewegung

Programming concepts:

* Functions.
* Parameters.
* Changing variable values.

Game development:

* Create movement functions.
* Move the game piece left and right.
* Understand how functions can be reused.

Challenge:
Write or complete a function that moves the piece in the opposite direction.

Lesson 4 — Übernimm die Steuerung

Programming concepts:

* Events.
* Keyboard input.
* Event handlers.

Game development:

* Control the piece using keyboard arrows.
* Add equivalent touch controls.

Challenge:
Assign another key to an existing game action.

Explain how an input event triggers a function.

Lesson 5 — Lass die Blöcke fallen

Programming concepts:

* Time intervals.
* Repetition.
* Game loops.
* Milliseconds.

Game development:

* Make game pieces fall automatically.
* Define falling speed.
* Understand how timing affects difficulty.

Interactive experiment:
Allow children to compare different falling intervals and observe the game behaviour.

Challenge:
Make the game twice as fast and explain the required code change.

Lesson 6 — Stopp! Da ist ein Hindernis

Programming concepts:

* Conditions.
* Boolean values.
* Comparisons.
* Logical operators.

Game development:

* Prevent pieces from leaving the board.
* Detect the bottom of the playing field.
* Detect existing pieces.
* Stop falling pieces at the correct position.

Interactive visualisation:
Show the proposed next position and highlight why movement is allowed or blocked.

Challenge:
Complete a missing collision condition.

Lesson 7 — Erfinde neue Spielsteine

Programming concepts:

* Arrays.
* Two-dimensional arrays.
* Nested structures.
* Rotation.

Game development:

* Introduce different game-piece shapes.
* Represent shapes as small matrices.
* Select different pieces.
* Rotate them.

Interactive visualisation:
Display the shape matrix next to the game piece.

Highlight the relationship between individual array entries and visible blocks.

Provide a simplified rotation implementation appropriate for beginners.

Challenge:
Design a new game piece and observe how its array representation changes its appearance.

Lesson 8 — Räume die Reihen ab

Programming concepts:

* Loops.
* Array operations.
* Checking multiple conditions.
* Updating application state.

Game development:

* Detect completed rows.
* Remove completed rows.
* Move remaining rows down.
* Update the board.

Interactive visualisation:
Show how a row is inspected, identified as complete and removed.

Challenge:
Complete or correct the condition that identifies a full row.

Lesson 9 — Punkte, Level und Game Over

Programming concepts:

* Updating variables.
* Mathematical operations.
* Combining conditions.
* Managing application state.

Game development:

* Add a scoring system.
* Increase difficulty.
* Detect game-over conditions.
* Restart the game.

Challenge:
Create your own scoring rules.

Children should understand how changing rules changes the gaming experience.

Lesson 10 — Dein Spiel. Deine Regeln.

Programming concepts:

* Combining previously learned concepts.
* Testing.
* Debugging.
* Creative problem-solving.

Game development:

* Personalise the game’s name.
* Change colours and visual style.
* Adjust game speed.
* Modify scoring.
* Experiment with board size.
* Introduce custom game pieces.
* Test the finished game.

Final result:
A complete, playable and personalised browser game.

Allow the child to download the finished game as a standalone HTML file.

Provide a short final challenge demonstrating independent understanding of the programming concepts.

6. Learning environment

Create a premium interactive coding environment integrated into Lerntrainer.

Working name:

Lerntrainer Coding Lab

The interface should contain:

* Current lesson.
* Learning objective.
* Explanation.
* Code editor.
* Live game preview.
* Run button.
* Reset button.
* Programming challenge.
* Feedback and hints.
* Contextual KI-Lerntrainer.
* Course progress.

The design must feel like an accessible creative studio, not a complicated professional programming environment.

Avoid excessive technical terminology and unnecessary development tools.

Desktop composition

Use the available horizontal space.

Suggested structure:

* Left: lesson instructions and learning progress.
* Centre: editable code.
* Right: live game preview.

Allow the child to enlarge the editor or game preview when needed.

Tablet composition

Provide dedicated landscape and portrait layouts.

Landscape:
Code editor and game preview side by side.

Portrait:
Comfortable switching between instructions, editor and game.

Ensure touch controls work without a physical keyboard.

Mobile composition

Support smartphones, but do not simply compress the desktop layout.

Use three clearly labelled views:

* Lernen.
* Code.
* Spiel.

Preserve code and game state while switching between views.

Provide convenient insertion of common programming symbols where appropriate.

Do not make lengthy coding exercises unnecessarily difficult on a small touchscreen.

Recommend a computer or tablet for the full coding experience without excluding phone users.

7. Interactive educational visualisations

This is a critical quality requirement.

Programming concepts should be explained visually whenever that improves understanding.

Examples:

Variables:
Show code values alongside the corresponding game properties.

Coordinates:
Show an interactive grid with visible X and Y positions.

Conditions:
Show whether a condition evaluates to true or false and which action follows.

Loops:
Highlight each iteration and its effect on the game board.

Arrays:
Display a two-dimensional array alongside its corresponding block pattern.

Collision detection:
Show the current position, proposed next position and blocked cells.

Row clearing:
Animate the detection, removal and replacement of a completed row.

Game speed:
Connect milliseconds directly to observable movement.

Visualisations must be educationally accurate and synchronised with their associated code examples.

Do not add animations merely for decoration.

Create reusable visual components that can also support future programming courses.

8. Code editor requirements

The editor should support:

* JavaScript syntax highlighting.
* Line numbers.
* Automatic indentation.
* Undo and redo.
* Basic bracket matching.
* Readable error messages.
* Highlighting of relevant code sections.
* Resetting the current exercise.
* Restoring the previous working version where supported.

Avoid overwhelming beginners with professional IDE functionality.

For early lessons, highlight the code that the child should modify.

Gradually increase the amount of editable code.

Clearly differentiate instructional comments from executable code.

Provide code examples in a consistent format.

Use simple, meaningful variable and function names.

Educational explanations should be in German. JavaScript syntax and conventional programming terminology should remain authentic.

9. KI-Lerntrainer integration

The KI-Lerntrainer should act as a personal programming tutor.

It should have access to the minimum necessary context:

* Current lesson.
* Learning objective.
* Relevant code.
* Current programming challenge.
* Relevant execution error.
* Previous attempts within the current session where appropriate.

The tutor should support questions such as:

* Was ist eine Variable?
* Warum bewegt sich mein Spielstein nicht?
* Was bedeutet diese Fehlermeldung?
* Warum brauche ich eine Schleife?
* Wie kann ich mein Spiel schwieriger machen?
* Warum funktioniert meine Bedingung nicht?

Pedagogical rules

The AI must not immediately write the complete game or solve every exercise.

Use a progressive assistance model:

Level 1: Explain the relevant concept.

Level 2: Give a small hint.

Level 3: Identify the relevant line or code section.

Level 4: Provide a partial example.

Level 5: Explain a complete solution when necessary after sufficient guided assistance.

Encourage children to predict, experiment, debug and understand.

If the AI suggests code, explain why it works.

Do not automatically overwrite the child’s code.

Require the child to apply or explicitly accept suggested modifications.

Preserve existing Lerntrainer AI safety, privacy and age restrictions.

Evaluate whether existing contextual AI infrastructure can be extended.

Do not assume the coding-specific tutor context already exists.

10. Testing and feedback

Programming challenges should be assessed through actual code behaviour wherever possible.

Examples:

* Does the piece move left?
* Does the falling interval change?
* Does the collision function prevent invalid movement?
* Is a completed row removed?
* Is the score correctly updated?

Use deterministic automated checks instead of relying exclusively on AI judgement.

Accept different valid programming solutions.

Do not require children to reproduce an exact code string if their solution behaves correctly.

Provide understandable feedback:

* Was funktioniert bereits?
* Was funktioniert noch nicht?
* Wo könnte der Fehler liegen?
* Was kannst du als Nächstes ausprobieren?

Avoid technical error messages without explanations.

Distinguish between syntax errors, runtime errors and incorrect game behaviour.

11. Progress and motivation

Integrate the course into the existing Lerntrainer experience.

Show a ten-lesson roadmap.

Each completed lesson unlocks another capability of the game.

Example milestones:

* Mein erstes Spielfeld.
* Mein erster Spielstein.
* Meine eigene Steuerung.
* Meine erste Spielregel.
* Mein Punktesystem.
* Mein fertiges Spiel.

Use existing reward mechanics where appropriate.

Do not introduce a completely separate gamification economy.

Allow children to revisit completed lessons.

Children should be able to continue from their own previous work.

Evaluate the simplest secure approach to saving course progress and code.

Do not introduce unnecessary backend complexity.

12. Personalisation

Allow children to personalise their games independently of their Lerntrainer application theme.

Examples:

* Christmas.
* Football.
* Space.
* Arcade.
* Ocean.
* Fantasy.
* Their own colour scheme.

Personalisation should reinforce the programming concepts.

For example, children should understand how changing a colour variable changes their game’s appearance.

Avoid providing only a visual theme selector that bypasses the educational objective.

The game should feel like something the child created.

13. Finished game and export

The final result must be genuinely playable.

Minimum functionality:

* Start game.
* Falling pieces.
* Left and right movement.
* Rotation.
* Collision detection.
* Completed-row removal.
* Scoring.
* Increasing difficulty.
* Game-over detection.
* Restart.
* Keyboard and touch controls.

Avoid unnecessary complexity such as multiplayer, online leaderboards or professional competitive game mechanics.

Provide a standalone HTML export containing the finished game’s code and required assets.

The exported game should run locally in a normal browser without requiring a Lerntrainer account.

Do not include authentication tokens, personal information or private application data in exported files.

Online public sharing is a separate future capability requiring privacy, moderation and security assessment.

14. Security — mandatory

Children will be executing editable JavaScript.

This must be treated as untrusted code.

The execution environment must be isolated from the main Lerntrainer application.

Prevent access to:

* Parent application.
* Child account information.
* Authentication tokens.
* Supabase credentials.
* Private database records.
* Main application DOM.
* Cookies and local storage belonging to Lerntrainer.
* Other children’s projects.
* Unauthorised external network requests.

Implement a properly isolated execution environment, using an appropriately sandboxed iframe, Worker-based execution or a combination suitable for the chosen architecture.

Do not rely solely on searching code for prohibited keywords.

Provide protection against:

* Infinite loops.
* Excessive memory consumption.
* Uncontrolled execution.
* Repeated excessive resource usage.
* Attempts to escape the sandbox.
* Malicious HTML and JavaScript.

A simple timeout on the same JavaScript thread is not sufficient to stop an infinite loop.

Ensure that the execution environment can be terminated and recreated without freezing the main application.

Validate all communication between the execution environment and Lerntrainer.

Review standalone export behaviour separately.

No production launch before security testing.

15. Privacy and age suitability

Preserve existing Lerntrainer privacy standards.

The coding course must not require children to provide:

* Real names.
* Personal photographs.
* Contact information.
* School names.
* External accounts.

Do not introduce social interaction between children.

Do not allow uncontrolled external sharing.

Clearly define what code and error information may be transmitted to the AI tutor.

Apply existing account permissions and age restrictions.

For a public version, assess whether the existing anonymous AI limits and safeguards can be reused.

Use age-appropriate language and avoid collecting unnecessary information.

16. Intellectual property

The course may be inspired by classic falling-block games.

However:

* Do not use the Tetris trademark as the product name.
* Do not copy official logos.
* Do not copy copyrighted music or artwork.
* Avoid replicating the distinctive commercial game presentation unnecessarily.

Create an original educational game with its own visual identity, presentation and configurable rules.

Suggested name:

Block Challenge — Programmiere dein eigenes Spiel

Review intellectual-property considerations before publication.

17. Commercial and Christmas campaign

Proposed launch positioning:

Diese Weihnachten spielst du nicht nur Spiele. Du programmierst dein eigenes.

Supporting message:

Lerne Schritt für Schritt programmieren und entwickle dein eigenes Spiel. Direkt im Browser, ohne Installation und mit deinem persönlichen KI-Lerntrainer.

Evaluate offering the complete introductory Christmas course for free as an acquisition initiative.

Consider:

* Public access without registration for initial lessons.
* Existing account-based progress saving.
* Existing AI usage limits.
* Incremental AI costs.
* Conversion to the main Lerntrainer product.

Do not change existing subscriptions, pricing or entitlements without approval.

Prepare a dedicated Christmas landing page connected to the public website.

Use the actual interactive coding experience as the main product demonstration.

Preserve the existing premium Lerntrainer brand.

18. Future course architecture

The initial implementation should support additional courses without requiring a separate coding platform for each game.

Potential future projects:

* Snake.
* Breakout.
* Quiz game.
* Memory game.
* Space game.
* Jump & Run.
* Platform games.
* Interactive stories.
* Personal websites.
* Python programming.
* More advanced programming projects.

Separate reusable infrastructure from game-specific course content.

Reusable infrastructure should include:

* Code editor.
* Secure execution environment.
* Lesson definitions.
* Progress management.
* Automated challenge testing.
* AI context integration.
* Visual programming explanations.
* Game export.

Do not develop future courses during the initial Christmas release.

19. Implementation increments

Increment 0 — Feasibility and architecture

Review the current Lerntrainer repository.

Identify:

* Existing reusable components.
* Required new functionality.
* Suitable code editor.
* Secure execution architecture.
* AI integration requirements.
* Progress-saving requirements.
* Estimated development effort.
* Estimated AI costs.
* Security and privacy risks.

Document the proposal in Lerntrainer_PM.

Increment 1 — Interactive prototype

Create a working visual prototype with:

* Lesson explanation.
* Editable JavaScript.
* Run button.
* Live game preview.
* Error feedback.
* Mobile and desktop composition.

Demonstrate the first two lessons.

Use simulated AI assistance if the actual integration is not yet available.

Provide the prototype for owner review before substantial implementation.

Increment 2 — Complete reference game

Develop the complete original falling-block game.

Keep the implementation sufficiently simple for educational use.

Test all game functionality.

Identify which code is written by children, which code is provided and how complexity increases between lessons.

Increment 3 — Secure coding environment

Implement and verify isolated execution.

Add code editing, execution controls, error handling, reset and recovery.

Test infinite-loop protection and isolation.

Increment 4 — Educational content

Develop all ten lessons.

Include explanations, interactive visualisations, coding challenges, hints and automated checks.

Ensure each lesson builds directly on previous knowledge.

Increment 5 — Contextual AI tutor

Integrate coding-specific AI assistance.

Test educational behaviour, privacy, eligibility, usage limits and costs.

Increment 6 — Progress and export

Implement supported progress persistence.

Ensure children can continue developing their own game.

Provide standalone game export.

Increment 7 — Christmas landing page

Create the public Christmas campaign.

Demonstrate the actual product.

Integrate it into the existing website without disrupting the normal registration and learning journeys.

Increment 8 — Independent quality assurance

Test the complete course.

Include:

* Children with no programming experience.
* Different target ages.
* Desktop, tablet and mobile.
* Keyboard and touch controls.
* Accessibility.
* Educational correctness.
* Game correctness.
* AI pedagogical quality.
* Security.
* Privacy.
* Error recovery.
* Export functionality.

Use simulated reviewers for preliminary evaluation, but distinguish this from actual testing with children.

20. Quality targets

Dimension	Target
Educational correctness	10/10
Beginner accessibility	9.5/10
Quality of explanations	9.5/10
Interactive visual quality	9.5/10
Motivation and enjoyment	9.5/10
Programming environment	9.5/10
AI tutoring quality	9.5/10
Finished game quality	9.5/10
Device usability	9/10
Security and privacy	Mandatory release gate

Do not inflate ratings.

Security issues cannot be compensated for by high design or educational scores.

21. Documentation and governance

Production repository:
https://github.com/pmart172/learntrainer

Product management repository:
https://github.com/pmart172/Lerntrainer_PM

Document the initiative in the PM repository under a dedicated Coding Lab folder.

Include:

* Product concept.
* Educational curriculum.
* Technical architecture.
* Interactive prototypes.
* Security assessment.
* Implementation roadmap.
* Cost estimates.
* Testing results.
* Open decisions.
* Progress tracker.

Commit every meaningful implementation increment independently.

Record the exact continuation point at the end of each session.

Avoid interfering with concurrent Lernseiten audits and the parent/child UX V2 workstream.

22. Start immediately

Begin with Increment 0.

Review the existing architecture and propose the simplest secure implementation.

Then create a working prototype demonstrating the first two lessons.

Do not spend the entire initial session producing documentation.

The initial deliverable should allow Pablo to:

* Read a programming explanation.
* Change real JavaScript code.
* Run the code.
* Observe the game changing.
* Experience the proposed teaching method.

Provide an implementation estimate based on the actual repository and prototype.

The ultimate objective is not to teach children JavaScript syntax in isolation.

It is to teach them that programming allows them to turn their own ideas into something real.

Dein Code. Deine Regeln. Dein Spiel.