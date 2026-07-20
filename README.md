# Straw Hat Roster — Crewmates (One Piece themed)

## Description

An app for building and managing your own pirate crew, One Piece style. Create crewmates by naming them and setting their attributes (crew role, weapon, Devil Fruit type, Haki type) by clicking through button options, browse the full crew in a gallery sorted by most recently recruited, view a dedicated detail page for each crewmate, and edit or delete crewmates as your crew evolves.

### GIF Walkthrough

![Walkthrough](walkthrough.gif)

## Required Features

The following **required** functionality is completed:

- [x] The web app contains a page that features a create form to add a new crewmate
  - [x] Users can name the crewmate
  - [x] Users can set the crewmate's attributes by clicking on one of several values
- [x] The web app includes a summary page of all the user's added crewmates
  - [x] The summary page is sorted by creation date such that the most recently created crewmates appear at the top
- [x] A previously created crewmate can be updated from the list of crewmates in the summary page
  - [x] Each crewmate has an edit button that will take users to an update form for the relevant crewmate
  - [x] Users can see the current attributes of their crewmate on the update form
  - [x] After editing the crewmate's attribute values using the form, the user can immediately see those changes reflected in the update form and on the summary page
- [x] A previously created crewmate can be deleted from the crewmate list
  - [x] Using the edit form, there is a button that allows users to delete that crewmate
  - [x] After deleting a crewmate, the crewmate is no longer visible in the summary page
- [x] Each crewmate has a direct, unique URL link to an info page about them
  - [x] Clicking on a crewmate in the summary page navigates to the detail view page for that crewmate
  - [x] The detail page contains extra information about the crewmate not included in the summary page (bounty, origin, bio, recruitment date)
  - [x] Users can navigate to the edit form from the detail page

The following **optional** features are implemented:

- [x] A crewmate can be given a category upon creation which restricts their attribute options
  - Crew Role is the category; it restricts the available Signature Weapon options
- [x] A section of the summary page displays summary statistics about a user's crew
  - Total crewmates, % with a Devil Fruit, % with Haki, most common role, total crew bounty
- [x] The site displays a custom "success" metric about a user's crew which changes the look of the crewmate list
  - Each crewmate's card border/badge color reflects a computed Power Tier (Rookie / Supernova / Yonko-Tier) based on bounty, Devil Fruit, and Haki

The following **additional** features are implemented:

- [x] Home page with quick navigation to the create form and crew gallery
- [x] Empty-state messaging on the gallery when no crewmates exist yet

## Video Walkthrough

Here's a walkthrough of implemented user stories:

![Walkthrough](walkthrough.gif)

GIF created by driving a headless Chromium browser through the app with Playwright and stitching the captured frames together with ffmpeg.

## Notes

Describe any challenges encountered while building the app, or any additional context worth mentioning here.

## Open-source libraries used

- [React](https://react.dev/) — UI library
- [Vite](https://vite.dev/) — build tool and dev server
- [react-router-dom](https://reactrouter.com/) — client-side routing
- [supabase-js](https://supabase.com/docs/reference/javascript/introduction) — Supabase client for CRUD requests against Postgres

## Setup

1. Create a Supabase project, then run the following in the SQL editor to create the table:

   ```sql
   create table crewmates (
     id uuid primary key default gen_random_uuid(),
     created_at timestamptz not null default now(),
     name text not null,
     crew_role text not null,
     weapon text not null,
     devil_fruit_type text not null default 'None',
     haki_type text not null default 'None',
     bounty int8 default 0,
     origin text,
     bio text
   );

   alter table crewmates enable row level security;

   create policy "Allow public access" on crewmates
     for all
     using (true)
     with check (true);
   ```

2. Copy `.env.example` to `.env` and fill in your project's URL and anon key:

   ```
   VITE_SUPABASE_URL=your-project-url
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

3. Install dependencies and run the dev server:

   ```
   npm install
   npm run dev
   ```
