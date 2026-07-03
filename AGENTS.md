# AI Productivity Assistant
**Engineering Specification (Stage 1)**

Version: 0.1 (MVP)

---

# Vision

Build an AI productivity assistant that actually manages work instead of simply answering questions.

The assistant should function as a personal executive assistant capable of:

- Understanding natural language
- Planning work automatically
- Creating and updating tasks
- Scheduling intelligently
- Managing calendars
- Prioritizing work
- Understanding flexible vs fixed events
- Operating almost entirely on-device

The system must be:

- Privacy-first
- Local-first
- Fast
- Modular
- Extensible

The long-term objective is to replace the need for manually organizing Notion, Calendar, reminders, and planning.

---

# Design Principles

## 1. Local First

Everything should run locally whenever possible.

Never send data externally unless explicitly configured.

Default AI provider should be Apple's Foundation Models.

---

## 2. Modular

Every component must be replaceable.

Examples:

- AI Provider
- Calendar Provider
- Database
- UI
- Scheduling Engine

No module should depend directly on implementation details.

---

## 3. AI Should Think, Not Store

The LLM should reason.

The application owns:

- state
- tasks
- schedules
- databases
- memory

Never let the LLM become the database.

---

## 4. One Source of Truth

Tasks live in exactly one place.

Events live in exactly one place.

Avoid duplicate state.

---

## 5. Chat is the Interface

The user should rarely interact with forms.

Examples:

> Finish my chemistry homework tomorrow.

> Push everything due Friday back one day.

> I need 3 hours this weekend to study.

The assistant should determine everything else.

---

# Non Goals

Stage 1 intentionally avoids:

- Email automation
- Continuous agents
- Browser automation
- Slack
- Discord
- Voice assistant
- Mobile apps
- Cloud sync
- Multi-user support
- AI memory beyond current conversation

---

# High Level Architecture

```
Electron

│

├── React UI

│

├── Chat Interface

│

├── Scheduler Engine

│

├── Task Engine

│

├── Calendar Engine

│

├── AI Provider Interface

│      ├── Apple Foundation Models
│      ├── Ollama
│      └── Future Providers

│

├── SQLite Database

│

└── Local File Storage
```

---

# Core Modules

## Chat

Responsibilities

- accepts natural language

- streams responses

- calls tools

- creates tasks

- updates schedules

---

## Scheduler

Responsibilities

- estimate work

- find available time

- move flexible tasks

- respect fixed events

- avoid conflicts

---

## Calendar

Responsibilities

- read events

- write events

- distinguish fixed vs flexible

---

## Task Engine

Responsibilities

- CRUD

- dependencies

- priorities

- deadlines

- completion

---

## AI Layer

Responsibilities

- parse requests

- decide tools

- reasoning

Never directly manipulate storage.

---

# Technology Stack

Frontend

- React
- TypeScript
- Vite

Desktop

- Electron

Styling

- TailwindCSS

Database

- SQLite

ORM

- Drizzle

Validation

- Zod

State

- Zustand

Calendar

- Google Calendar API

Future

- Apple Calendar
- Outlook

---

# AI Provider Interface

Every provider must implement:

```ts
interface AIProvider {

chat()

stream()

toolCall()

embed()

}
```

Implementations:

- Apple Foundation Models
- Ollama
- OpenAI
- Anthropic
- Self Hosted

Application code should never know which provider is active.

---

# Database

Stage 1

Tables

Tasks

```
id

title

description

priority

estimatedMinutes

deadline

status

createdAt

updatedAt
```

Events

```
id

title

start

end

fixed

calendarId
```

Settings

```
provider

theme

workingHours

sleepHours
```

---

# Stage Roadmap

Stage 1

Local desktop app

Stage 2

Scheduling engine

Stage 3

Calendar sync

Stage 4

Task optimization

Stage 5

Email

Stage 6

Memory

Stage 7

Autonomous workflows

---

# Stage 1 MVP

The goal is NOT to build an AI assistant.

The goal is to build the platform the assistant will run on.

Success means:

- chat window works

- local database exists

- AI provider abstraction exists

- Apple provider stub works

- tasks save

- events save

Everything else comes later.

---

# Stage 1 Features

## UI

- Sidebar

- Chat

- Tasks

- Settings

---

## Chat

- streaming

- markdown

- tool execution

---

## Tasks

Create

Edit

Delete

Complete

---

## Database

SQLite

Drizzle

Migration system

---

## AI

Provider abstraction

Apple provider

Mock provider

---

## Tools

Stage 1 tools

Create Task

Update Task

Delete Task

List Tasks

Create Event

List Events

---

# File Structure

```
apps/

desktop/

src/

components/

pages/

hooks/

stores/

services/

providers/

database/

tools/

types/

lib/

assets/

shared/

packages/

ai/

scheduler/

database/

ui/

types/

docs/

AGENTS.md

SPEC.md

README.md
```

---

# Coding Standards

No business logic inside React components.

No direct SQL inside UI.

Every tool must be independently testable.

Everything typed.

Avoid any.

Prefer composition.

Small files.

Small functions.

---

# AGENTS.md

Every coding agent should follow:

Never bypass provider interfaces.

Never access SQLite directly from UI.

Never duplicate business logic.

Never create circular dependencies.

Always keep providers swappable.

Always write types first.

---

# Stage 1 TODO

## Repository

- Create monorepo

- Configure pnpm
- pnpm dlx skills add shadcn/ui
- Configure TypeScript

- Configure ESLint

- Configure Prettier

---

## Electron

- Launch window

- Development mode

- Production build

- IPC

---

## React

- Layout

- Routing

- Sidebar

- Chat page

- Tasks page

- Settings page

---

## Database

- SQLite

- Drizzle

- Initial migration

---

## AI

- Provider interface

- Apple implementation

- Mock implementation

---

## Task Engine

- CRUD

- Validation

- Storage

---

## Calendar

- Event model

- Stub service

---

## Tool System

Implement

- createTask

- updateTask

- deleteTask

- listTasks

- createEvent

- listEvents

---

## State

- Zustand

- Task store

- Settings store

- Chat store

---

## UI

Task List

Task Detail

Chat

Markdown Rendering

Settings

---

## Testing

Unit Tests

Tool Tests

Database Tests

Provider Tests

---

# Acceptance Criteria

Stage 1 is complete when:

- Desktop app launches

- Chat works

- AI provider abstraction exists

- Mock provider functions

- Apple provider can be swapped in

- Tasks persist

- Events persist

- Database migrations work

- All Stage 1 tools execute successfully

No scheduling optimization is required.

No autonomous agent behavior is required.

No email support is required.

---

# Risks

Apple Foundation Models may have API limitations.

Calendar APIs differ significantly between providers.

Scheduling complexity should remain isolated inside the Scheduler module.

Avoid coupling business logic to any specific LLM.

---

# Future Vision

Eventually the system should support commands such as:

> Plan my entire week.

> Move everything after my dentist appointment.

> Find three hours for studying before Friday.

> Reschedule low-priority tasks automatically.

> Estimate how long this assignment will take.

> Warn me if I will miss deadlines.

At that point, the assistant becomes an intelligent planning system rather than a chatbot.