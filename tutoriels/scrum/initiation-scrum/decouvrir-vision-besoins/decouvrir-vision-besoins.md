# Exploring the Product Vision and User Stories: Software Project Management

## 1. Context and Objective

This guide presents the Point of View (POV), Product Vision, and User Stories for the **Software Project Management** project. The application allows users to create and view task statuses through a web interface connected to a PHP API.

## 2. Essential Concepts

### 2.1 Point of View (POV) and Product Vision (Product Goal)

- **Point of View (POV):** describes **who** the application is being created for, **what need** it meets, and **what problem** it solves.
- **Product Vision (Product Goal):** summarizes the product's ultimate objective and the value it provides to users in a few sentences.

### 2.2 User Stories and INVEST Criteria

A **User Story** describes a simple need from the user's perspective:

> "As a **[role]**, I want **[action]** so that **[benefit]**."

It follows the **INVEST** criteria:

- **I**ndependent: can be developed without directly depending on another User Story.
- **N**egotiable: details can be discussed and adjusted.
- **V**aluable: provides an identifiable benefit to the user.
- **E**stimable: its effort can be assessed.
- **S**mall: can be completed in a Sprint.
- **T**estable: has verifiable acceptance criteria.

## 3. Application to the Software Project Management Project

### POV

For administrators and developers who want to track project progress, Software Project Management provides a simple space to create and view task statuses.

### Product Goal

Enable each administrator to centralize task statuses in a clear interface and make them quickly available through a PHP API.

### User Stories

#### US1 - View Task Statuses

**User Story:** "As an administrator, I want to view the list of task statuses so that I know which stages are available in the project."

- **Acceptance criteria:**
  - The list displays the ID, name, and description of each status.
  - When the page loads, statuses are retrieved from the PHP API.
  - If the API does not respond, an error message is displayed.

#### US2 - Add a Task Status

**User Story:** "As an administrator, I want to add a new status with its name and description so that I can organize the project's tasks."

- **Acceptance criteria:**
  - The form contains the **name** and **description** fields.
  - Both fields are required in the interface.
  - After saving, the new status is added to the JSON file.
  - The list refreshes automatically after the status is added.
  - A confirmation message is displayed if the operation succeeds.
  - An error message is displayed if the operation fails.

#### US3 - Show or Hide the Form

**User Story:** "As an administrator, I want to open or close the add form so that I can use the interface easily."

- **Acceptance criteria:**
  - The **New taskStatus** button displays the form.
  - The **Cancel** button hides the form.
  - When the user cancels, the entered values are cleared.

## 4. Summary

- **POV (Point of View):** summary of the target audience, its need, and the problem it faces.
- **Product Goal:** the product's primary long-term objective.
- **User Story:** a user need expressed in the role, action, and benefit format.
- **Acceptance criteria:** observable conditions used to verify that a User Story is complete.
