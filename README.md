# QueCare

Build a complete, modern, premium-quality hospital queue management web application called **MediQueue**.

PROJECT PURPOSE:
MediQueue is a smart hospital queue management and patient tracking system that helps patients avoid unnecessary waiting, helps receptionists manage patient queues, and helps doctors efficiently handle consultations.

TAGLINE:
"Smarter queues. Better care."

TECHNOLOGY:
- React
- TypeScript
- Tailwind CSS
- Responsive web design
- Use reusable components
- Prepare the application structure for future Supabase integration.
- Do not connect a database yet.
- Use realistic mock data for now.

DESIGN:
Create a premium healthcare SaaS interface.
Use a clean white background, soft blue, teal, subtle gradients, rounded cards, soft shadows, modern typography, beautiful icons, and excellent spacing.
The UI should feel like a real startup product, not a basic student project.
Make it responsive on mobile, tablet and desktop.
Use a consistent design system across every page.

CREATE THE FOLLOWING PAGES:

1. LANDING PAGE
- MediQueue logo and navigation.
- Hero heading: "Healthcare visits, without the uncertainty."
- Supporting text explaining smart hospital queue tracking.
- Get Started and Explore Dashboard buttons.
- Feature section.
- How it works section.
- Benefits for patients, doctors and hospitals.
- Professional footer.

2. ROLE SELECTION AND LOGIN
Create a beautiful login screen with three options:
- Patient
- Receptionist
- Doctor

Patients should have a phone number login UI and OTP verification UI (demo only).
Receptionists and doctors should have username and password login UI (demo only).
For this UI prototype, allow demo navigation without real authentication.

3. PATIENT DASHBOARD
Create a patient dashboard showing:
- Welcome message.
- Patient name and profile.
- Today's token number, e.g. A-024.
- Currently serving token, e.g. A-018.
- Number of patients ahead.
- Estimated waiting time.
- Queue progress bar.
- Doctor name and department.
- Status badge.
- Notifications timeline.
- Upcoming visit information.
- Recent visit history.
- A prominent "Book a Token" button.
- A "Cancel Request" option where appropriate.

4. RECEPTIONIST DASHBOARD
Create a professional hospital reception dashboard featuring:
- Total patients today.
- Waiting patients.
- Patients currently consulting.
- Completed consultations.
- Searchable patient table.
- Register new patient button.
- New token request panel.
- Patient name, age, phone number, doctor and department.
- Queue management controls.
- Pending requests awaiting confirmation.
- Approve patient request and generate confirmed token.
- Cancel token.
- Status filters.
- Recent activity.
- Use realistic demo patient records.

5. DOCTOR DASHBOARD
Create a professional doctor interface featuring:
- Doctor profile.
- Today's statistics.
- Currently consulting patient.
- Prominent "Call Next Patient" button.
- Waiting queue.
- Current patient details.
- Call patient.
- Mark consultation complete.
- Skip patient.
- Recall skipped patient.
- Consultation progress.
- Patient history section with mock data.
- Clean and easy-to-use interface.

6. QUEUE TRACKING PAGE
Create a separate queue tracking page where a patient can enter their token number and see:
- Token number.
- Doctor.
- Current serving token.
- Patients ahead.
- Estimated wait time.
- Queue status.
- Progress bar.
- A visual queue timeline.

7. NOTIFICATIONS
Create a notification center showing mock notifications such as:
- Token request received.
- Token confirmed.
- 5 patients ahead.
- 3 patients ahead.
- Your turn is approaching.
- Doctor delay update.

NAVIGATION:
Create a functional sidebar for dashboard pages.
Create a patient, receptionist and doctor role-switching mechanism for demo purposes.
All buttons should have meaningful UI interactions.
Use sample data.
Create realistic empty states, loading states, and toast messages.
Use charts only where they add value.

IMPORTANT:
This is the first UI stage of the project.
Focus on building the entire frontend with polished design and functional demo interactions.
Do not pretend OTP, login, database, WhatsApp notifications or real-time updates are actually working.
Use mock data for those features.
Keep the code clean, organized, and easy for a beginner to understand.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://quecare-queue-compass.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1ff5474e-1a88-4862-aedb-1c45acf3a9cf).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
