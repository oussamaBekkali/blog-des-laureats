# Discovering the Product Backlog, Epics, Estimation and MoSCoW

## 1. Context & Objective

The **Software Project Management** application helps organize developers, tasks and task statuses. It uses a PHP API and a JSON data store, while a frontend interface creates and displays task statuses. The status names **Pending**, **In Progress** and **Completed** represent the main progress of a task.

The team needs to group related work, estimate its effort and decide what to deliver first. Grouping work with Epics makes the Product Backlog easier to understand. Story Points help compare the relative effort of User Stories. MoSCoW helps the Product Owner distinguish essential work from useful or postponable work.

For example, displaying the list of statuses is important for understanding the project workflow, while creating a more advanced status-management feature may be less urgent. Priorities must consider business value and dependencies, not Story Points alone. A large estimate does not automatically mean a low priority.

## 2. Essential Concepts

### 2.1 Epics and Product Backlog

- **Epic:** a broad group of related User Stories that deliver a larger user need. An Epic is not usually completed as one small development task.
- **Why group stories into Epics:** grouping makes a large need easier to organize, discuss and split into work that can be delivered in a Sprint.
- **Product Backlog:** the ordered list of work needed to improve the product. It contains Epics and User Stories, among other backlog items.
- **Organization:** the Product Owner places the most valuable and appropriate items first. Ordering considers business value, urgency, risks, dependencies and learning needs.

In this project, an Epic named **Task Status Management** can group stories for displaying statuses, creating statuses and following status changes.

### 2.2 Story Points (Fibonacci)

**Story Points** estimate relative effort. They combine the amount of work, uncertainty and complexity. The team compares the stories instead of converting points directly into hours.

This lesson uses the Fibonacci scale: `1, 2, 3, 5, 8`.

- **1 point:** very small, simple and largely certain. Example: display an existing status name in a task table.
- **2 points:** small work with limited validation or interface changes. Example: show a clear message when no status is available.
- **3 points:** moderate work requiring interface, API and data handling. Example: display the complete list of task statuses.
- **5 points:** significant work with several elements or validation rules. Example: create a status through a frontend form and save it through the PHP API.
- **8 points:** substantial, uncertain work involving several parts and technical risks. Example: build a complete workflow that manages statuses, task assignments and transitions.

Story Points do not represent hours. A 5-point User Story is not necessarily five hours of work. The team estimates by comparing the story with previously understood work.

### 2.3 MoSCoW Prioritization

- **Must Have:** essential for the product to meet a core need. It has no acceptable workaround for the planned release.
- **Should Have:** important and valuable, but a release could still be useful without it.
- **Could Have:** desirable when time and resources permit. It can be postponed.
- **Won't Have:** agreed as outside the current scope or planned for a later time.

Project examples:

- **Must Have:** display the available task statuses and create a status needed by the workflow.
- **Should Have:** show the status and assigned developer for each task.
- **Could Have:** add optional details to a status list.
- **Won't Have (this backlog):** advanced reports or a redesigned workflow beyond the existing task-status scope.

## 3. Application to Software Project Management

### Selected Epic

**Epic: Task Status Management**

This Epic covers the essential needs for presenting and maintaining the task status workflow. It uses the project's existing concepts: tasks, developers and task statuses.

### Ordered Product Backlog

| Order | ID | User Story | Story Points | MoSCoW | Estimate and Priority Justification |
|---|---|---|---:|---|---|
| 1 | US-01 | As an administrator, I want to view the list of task statuses, so that I can understand the statuses available in the project. | 3 | Must Have | A 3-point estimate reflects work across the frontend, PHP API and JSON data. It is essential because the status list is needed before users can organize tasks. |
| 2 | US-02 | As an administrator, I want to create a task status with a name and description, so that I can adapt the status workflow for project tasks. | 5 | Must Have | A 5-point estimate covers the form, validation, API call and JSON update. It is essential because the application must provide a usable way to maintain the status workflow. |
| 3 | US-03 | As a developer, I want to view tasks with their current status, so that I can identify work that is Pending, In Progress or Completed. | 5 | Should Have | A 5-point estimate reflects task display, status data and possible association errors. It is valuable, but the status administration stories deliver the basic workflow first and the feature can be delivered in a later Sprint. |
| 4 | US-04 | As an administrator, I want to change a task status from Pending to In Progress or Completed, so that the team can record task progress. | 3 | Could Have | A 3-point estimate is realistic because it requires a status selection and an update through the existing PHP API. It is postponed rather than removed because basic status viewing and creation are the first priority, and the status-change interaction adds value after the core administration works. |

The table is ordered with the essential status list and status creation first. US-03 follows because showing tasks and statuses is more valuable than an optional status-change improvement, while US-04 is last because it can be added after the core workflow is available. These priorities are business decisions. A story with 5 points can still be ordered before a 3-point story when it creates more value or removes a dependency.

## 4. Glossary

- **Epic:** a broad need containing several related User Stories.
- **Product Backlog:** an ordered list of the work needed to improve the product.
- **Story Points:** relative estimates of effort, uncertainty and complexity.
- **MoSCoW:** a priority method with Must Have, Should Have, Could Have and Won't Have categories.
