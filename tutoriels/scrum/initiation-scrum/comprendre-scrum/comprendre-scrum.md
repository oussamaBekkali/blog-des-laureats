# Agile and Scrum Overview - Software Project Management

## 1. Agile and Scrum

Software development needs an organizational approach to set priorities, track progress, test early, and manage change.

**Agile** is an approach that delivers software in small, useful increments with frequent feedback. **Scrum** is an Agile framework that organizes work through accountabilities, events, and rules.

The **Software Project Management** project manages developers, tasks, their assignments, and their statuses. An Agile approach could first deliver task display, followed by task creation, assignment, and status changes.

## 2. Waterfall and Agile

| Criterion | Waterfall | Agile |
|---|---|---|
| Organization | Sequential phases | Short iterations |
| Feedback | Often delayed | Regular at each review |
| Testing | After several stages | During each Sprint |
| Changes | More difficult after approval | Prioritized for upcoming Sprints |
| Outcome | Complete product at the end | Usable increment in every Sprint |

In this project, a Waterfall approach might design the entire management system before testing. Agile would deliver a task board first, followed by task creation, assignment, and statuses.

Short iterations make it possible to detect errors early, demonstrate a working result, and adjust priorities before too much time is lost.

## 3. The Three Pillars

1. **Transparency**: information must be visible and understandable.\
   Example: the board shows the title, priority, due date, developer, and status.

2. **Inspection**: work is reviewed regularly.\
   Example: the Daily Scrum checks which tasks have moved from **Pending** to **In Progress** or **Completed**.

3. **Adaptation**: the plan is adjusted after a problem or change.\
   Example: if several tasks are behind schedule, a lower-priority task can be removed from the Sprint.

## 4. The Three Accountabilities

- **Product Owner**: represents needs, prioritizes work, and maximizes product value. In this project, the instructor takes this role.
- **Scrum Master**: helps people understand Scrum, facilitates events, and removes impediments. This person also helps me follow the framework's steps.
- **Developers**: design, develop, test, and deliver the product. In this individual project, I am the Developer.

## 5. The Five Events

The **Sprint** is an event that contains the other four events.

### Sprint

A fixed period during which the team achieves an objective. **Objective**: deliver a usable increment and learn from the outcome.\
**Example**: over one week, enable users to create a task, choose a developer, and view its status.

### Sprint Planning

A meeting at the start of a Sprint that defines why the Sprint is valuable, what to deliver, and how to do it.\
**Objective**: establish the Sprint Goal, select the Sprint Backlog, and plan the work.\
**Example**: prepare the form, data storage, display, and tests.

### Daily Scrum

A short daily meeting to inspect progress toward the Sprint Goal and adapt the plan.\
**Example**: "Yesterday, I displayed the statuses. Today, I'm connecting the form to the backend. I'm blocked by the PHP/MySQL connection."

### Sprint Review

An end-of-Sprint meeting with stakeholders to review the outcome.\
**Objective**: gather feedback and adapt the Product Backlog.\
**Example**: show the instructor a task with its assigned developer and status.

### Sprint Retrospective

A meeting at the end of a Sprint to improve how the work is done.\
**Objective**: identify one concrete improvement.\
**Example**: decide to test each feature as soon as it is implemented rather than waiting until the end.

## 6. Proposed End-to-End Example

This scenario is not a practice already implemented in the repository.

The project defines the **Developer**, **Task**, and **TaskStatus** entities; the title, description, priority, date, due date, developer, and status fields; and the **Pending**, **In Progress**, and **Completed** statuses.

**Product Owner's need:** create a task, choose a developer and a status, then display the task.

**Sprint Goal:** "Enable users to create a task, assign a developer and a status to it, and display it on the board."

**Sprint Backlog:**

1. Complete the form.
2. Connect PHP/MySQL or JSON.
3. Save the data.
4. Display the task.
5. Test the main scenarios.

**Development:** I create the fields, validate required data, and connect saving to the display.

**Test:** a task without a title must be rejected; a developer and status must be visible; and the data must be saved.

**Daily Scrum:** every day, I review what is complete, my next actions, and any impediments.

**Sprint Review:** I create a "High" priority task, choose a developer, select "Pending," and show it on the board. The instructor can request an adjustment for the next Sprint.

**Sprint Retrospective:** I choose one improvement, such as testing each feature immediately.

**Increment:** a task can be created, assigned, saved, and viewed with its status, even while other features remain to be developed.

## 7. Glossary

- **Agile**: an approach based on short deliveries, regular feedback, and adaptation.
- **Scrum**: an Agile framework with accountabilities, events, and pillars.
- **Sprint**: a fixed period with an objective that produces an increment.
- **Sprint Goal**: the primary reason the Sprint is valuable.
- **Product Backlog**: an ordered list of product needs.
- **Sprint Backlog**: the items selected for the Sprint and the plan for delivering them.
- **Increment**: a usable outcome produced at the end of a Sprint.
- **Product Owner**: the accountability for product needs, priorities, and value.
- **Scrum Master**: the accountability for facilitating Scrum and removing impediments.
- **Definition of Done (DoD)**: an agreement that defines the conditions for considering work complete.
