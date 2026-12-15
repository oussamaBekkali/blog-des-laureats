# Understanding the Sprint Review and Retrospective

## 1. Context and Objective

At the end of a Sprint, two events help the team review its work and prepare for what comes next:

- The **Sprint Review** presents the result that was actually delivered and checks whether it meets expectations.
- The **Sprint Retrospective** reflects on how the work was done and identifies an improvement for the next Sprint.

The Review focuses on the product; the Retrospective focuses on the way of working. Together, they close the Sprint and help prepare the next one.

## 2. Essential Concepts

### 2.1 The Sprint Review

The Sprint Review is a meeting held at the end of a Sprint with the **Product Owner**—in this case, the instructor. The developer presents an application that actually works, rather than showing only code or slides.

The Product Owner checks that the result meets the **Definition of Done (DoD)** and the acceptance criteria defined for the work. They can then decide:

- **Go**: the delivered work meets the expected requirements.
- **No-Go**: the work does not yet meet the requirements and needs corrections.

### 2.2 The Sprint Retrospective

The Sprint Retrospective is an individual or group review. Its purpose is to improve the way of working during the next Sprint.

It is based on three questions:

1. What went well?
2. What blocked us or took too long?
3. What concrete action could improve the next Sprint?

The chosen action should be clear and achievable so it can be put into practice during the next Sprint.

## 3. Practical Example – Software Project Management

The application lets users view existing task statuses and add new ones through a web interface connected to a PHP backend API.

### Sprint Review

During the meeting, the developer gives a live demonstration:

1. Open the application.
2. Display the existing task statuses.
3. Add a new status, for example **“In Progress”**.
4. Verify that the status has been saved in the database.
5. Verify that the new status appears in the refreshed list in the application.

The instructor checks the expected requirements and acceptance criteria. They then decide **Go** if the work meets them, or **No-Go** if corrections are needed.

### Sprint Retrospective

At the end of the Sprint, the developer reviews the work:

1. **What went well?** The task-status management feature was implemented successfully.
2. **What was difficult?** Connecting the frontend to the PHP API took time.
3. **What concrete action could improve the next Sprint?** Test each backend API endpoint independently before integrating it with the frontend.

Testing the endpoints separately helps identify API issues earlier. This makes frontend integration easier to complete and troubleshoot.

## 4. Glossary

- **Sprint Review**: an end-of-Sprint meeting where the result is presented and reviewed with the Product Owner.
- **Definition of Done (DoD)**: shared criteria that define when work can be considered complete.
- **Go / No-Go**: a decision indicating whether the work meets the requirements (**Go**) or needs corrections (**No-Go**).
- **Sprint Retrospective**: an end-of-Sprint review used to choose a concrete improvement to the way of working.
