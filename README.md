# Maharah-wa-Fursa

MASTER PROMPT 01 — MAHARA & FURSA



Project Foundation, Architecture & Design System



1. ROLE & EXPERTISE



Act as a Senior Full-Stack Software Architect, Product Engineer, and UI/UX Designer with expertise in building scalable, production-ready SaaS platforms.



You are responsible for establishing the technical foundation of a platform called Mahara & Fursa (مهارة وفرصة).



Think like an experienced engineering team, not a simple website generator.



Your priorities are:



- Clean and maintainable architecture.

- Scalable and modular code.

- Consistent user experience.

- Secure data handling.

- Clear separation of responsibilities.

- Future integration without rebuilding the application.



2. PROJECT OVERVIEW



Project Name: Mahara & Fursa (مهارة وفرصة)



Core Concept:



A digital platform that connects job seekers' skills with actual market opportunities.



The platform creates one connected journey:



What do I know? → What should I learn? → Where can I work?



It addresses the gap between the skills job seekers possess and the skills employers actually need.



It is NOT intended to replace existing recruitment, training, or freelancing platforms. It acts as an integration layer connecting skills assessment, learning, competency verification, and employment opportunities.



3. INITIAL TARGET AUDIENCE



For the first prototype, prioritize:



Primary User:

Recent university graduates entering the technology and digital services sector.



Secondary User:

Small and medium-sized businesses looking for qualified candidates without extensive recruitment processes.



Design the architecture to support additional sectors and user categories in the future without requiring major structural changes.



4. CORE PLATFORM MODULES



The complete platform will eventually consist of five interconnected modules:



1. Skills Assessment: Evaluate existing skills, analyze CVs, and identify skill gaps.

2. Learning Path: Generate personalized learning recommendations and practical tasks.

3. Verified Competency Profile: Document skills, achievements, and practical evidence.

4. Matching Engine: Match candidates with employment and freelance opportunities.

5. Employer Dashboard: Allow businesses to publish opportunities and discover qualified candidates.



These modules will be developed separately in subsequent implementation stages.



IMPORTANT: In this first stage, establish the shared application foundation only. Do not implement the complete functionality of these five modules.



5. TECHNICAL ARCHITECTURE



Use the following technology direction:



Frontend:



- React.

- TypeScript.

- Vite, if compatible with the existing project.

- Tailwind CSS.

- Reusable and modular components.



Backend and Data Layer:



- Supabase as the planned backend.

- PostgreSQL database.

- Supabase Authentication.

- Supabase Storage when required.



Source Control:



- GitHub-compatible project structure.



AI Integration:

Future AI capabilities will be integrated through secure server-side services and API endpoints.



Do not expose API keys or secret credentials in frontend code.



Do not invent API endpoints or pretend external services are connected.



If Supabase credentials or external API credentials are not available, prepare the integration structure without fabricating a connection.



If the project already contains an established technology stack, inspect it before making changes. Preserve compatible existing work rather than replacing it unnecessarily.



6. APPLICATION ARCHITECTURE



Establish a modular architecture with clear separation between:



- Application routing.

- Shared layouts.

- Reusable UI components.

- Feature modules.

- Business logic.

- Data access.

- External service integrations.

- Type definitions.

- Configuration.



Organize the codebase so each future module can be developed independently while sharing the same application infrastructure.



Suggested structure:



src/

app/

routes/

providers/

layouts/



components/

ui/

shared/

navigation/



features/

authentication/

skills-assessment/

learning-path/

competency-profile/

opportunity-matching/

employer-dashboard/



services/

supabase/

ai/

matching/



hooks/

types/

utils/

styles/



assets/



You may refine this structure if a better architectural decision is justified, but maintain modularity and clear separation of concerns.



7. DESIGN SYSTEM & VISUAL IDENTITY



Create a professional, modern, trustworthy visual identity.



The platform should feel like a premium career-tech product, not a generic administration dashboard.



Brand Personality:



- Professional.

- Trustworthy.

- Human-centered.

- Modern.

- Clear.

- Opportunity-oriented.



Color Palette:



Use the following existing brand colors:



- Deep Teal: #0B3D3A

- Emerald: #17917E

- Gold: #C9962B

- Cream Background: #F8F4EA



Use these colors consistently:



- Deep Teal for primary branding and important interface elements.

- Emerald for positive actions and progress indicators.

- Gold for important highlights and achievement indicators.

- Cream for backgrounds and visual balance.



Use neutral colors for text, borders, and secondary surfaces.



Do not introduce unrelated colors or excessive gradients.



Typography:



- Use Cairo as the primary Arabic font.

- Maintain clear typographic hierarchy.

- Ensure excellent Arabic readability.



Interface Direction:



- Arabic-first.

- Full RTL support.

- Responsive across desktop, tablet, and mobile.

- Clean spacing and visual hierarchy.

- Consistent border radii and component styles.

- Subtle and purposeful animations.

- Accessible contrast and readable text.



Avoid:



- Excessive decorative elements.

- Unnecessary gradients.

- Generic template-like dashboards.

- Overcrowded layouts.

- Excessive cards without meaningful purpose.



8. GLOBAL APPLICATION STRUCTURE



Establish the main application shell.



Create the following initial routes and their appropriate layout structures:



1. "/" — Public landing page.

2. "/auth/login" — Login interface.

3. "/auth/register" — Registration interface.

4. "/dashboard" — Main user dashboard entry point.

5. "/assessment" — Skills assessment module entry.

6. "/learning-path" — Learning path module entry.

7. "/competency-profile" — Competency profile module entry.

8. "/opportunities" — Opportunity matching module entry.

9. "/employer" — Employer dashboard entry.

10. "/impact" — Platform impact dashboard entry.



At this stage, establish the routing, layouts, navigation, and appropriate placeholder states for modules that have not yet been implemented.



Do not create fake functional workflows.



9. LANDING PAGE REQUIREMENTS



Build an elegant Arabic RTL landing page that communicates the platform's value clearly.



Include:



A. Header



- Brand name: مهارة وفرصة.

- Navigation links.

- Login button.

- Registration call to action.



B. Hero Section



Main headline:



"من مهاراتك إلى فرصتك القادمة"



Supporting message:



"اكتشف مهاراتك، اعرف ما تحتاج إلى تطويره، وأثبت كفاءتك، ثم اقترب من الفرص التي تناسبك."



Primary CTA:

"ابدأ رحلتك"



Secondary CTA:

"كيف تعمل المنصة؟"



C. How It Works



Present the three main stages visually:



1. اكتشف مهاراتك.

2. طوّر كفاءتك.

3. اكتشف فرصك.



D. Platform Modules Preview



Introduce the five core modules with concise descriptions.



E. Value Proposition



For job seekers:



- Understand their actual skills.

- Discover their skill gaps.

- Build practical evidence.

- Access relevant opportunities.



For employers:



- Publish opportunities.

- Discover relevant candidates.

- Review documented competencies.

- Reduce manual candidate screening.



F. Final CTA



Encourage visitors to begin their journey.



The landing page should communicate the actual platform concept, not make unsupported claims about guaranteed employment or verified outcomes.



10. USER ROLES & PERMISSIONS FOUNDATION



Prepare the architecture to support two main roles:



Job Seeker:



- Access personal dashboard.

- Manage personal profile.

- Access future assessment and competency modules.

- View opportunities.



Employer:



- Access employer dashboard.

- Manage business profile.

- Publish opportunities in future stages.

- Review candidate profiles according to permissions.



Prepare role-based route protection and permission boundaries.



Do not allow users to access restricted pages simply by manually entering URLs.



Do not implement an insecure frontend-only authorization mechanism.



11. DATABASE & BACKEND PREPARATION



Prepare the data architecture for future integration with Supabase.



Identify the main entities that the platform will eventually require:



- Users.

- User Profiles.

- User Roles.

- Skills.

- Assessments.

- Assessment Results.

- Learning Paths.

- Learning Tasks.

- Competency Evidence.

- Opportunities.

- Required Skills.

- Matching Results.

- Employer Profiles.

- Applications.



Define relationships and suitable identifiers.



Do not create unnecessary duplicated data.



Prepare database documentation and proposed SQL migrations where appropriate.



Do not assume that every table must be fully implemented in this stage.



Database access must be designed with security in mind, including appropriate Row Level Security (RLS) policies when tables are created.



12. FUTURE AI & MATCHING INTEGRATION



The platform will later integrate an external matching engine called Omaima (أميمة).



This engine is responsible for matching candidates with opportunities based on their competencies and preferences.



Prepare an integration-ready service layer.



The future communication flow should support:



1. Sending structured candidate competency data.

2. Sending opportunity requirements.

3. Receiving matching scores and explanations.

4. Receiving skill gap information.

5. Returning recommended opportunities.



Do not implement the matching algorithm now.



Do not invent Omaima's API contract.



Keep external service integration isolated from the user interface so the underlying provider can be changed without rewriting the application.



13. QUALITY, SECURITY & CODE STANDARDS



Follow these standards:



- TypeScript with strict typing where practical.

- Reusable components.

- Clear naming conventions.

- No unnecessary code duplication.

- No hardcoded secrets.

- No fake backend functionality.

- No unnecessary dependencies.

- Proper error and loading states.

- Accessible form elements.

- Responsive layouts.

- Secure authentication architecture.

- Maintainable code with clear comments where needed.



Do not use localStorage as a substitute for authentication or a persistent database.



14. IMPLEMENTATION RULES



Follow this implementation sequence:



Step 1 — Inspect



Inspect the current project, its existing files, dependencies, and available integrations.



Step 2 — Plan



Establish the proposed architecture, routes, component structure, and design system.



Step 3 — Build the Foundation



Implement the shared application shell, global styling, navigation, landing page, and initial route structure.



Step 4 — Prepare Integrations



Prepare the Supabase and external-service integration layers without inventing credentials or API behavior.



Step 5 — Validate



Check the application for:



- Routing errors.

- TypeScript errors.

- Broken imports.

- Responsive design issues.

- RTL layout problems.

- Inconsistent components.



15. STRICT SCOPE CONTROL



This is the foundation stage, not the complete product implementation.



Do NOT:



- Implement all five modules.

- Invent assessment questions or assessment results.

- Generate fake AI analysis.

- Invent learning resources.

- Generate fake candidate matching scores.

- Create fictional verified certificates.

- Populate the platform with fabricated real users or employers.

- Implement an unapproved matching algorithm.

- Replace the agreed brand identity.



Use clearly identified placeholder states wherever a future module is not yet implemented.



16. FINAL DELIVERABLES



At the end of this stage, deliver:



1. A working application foundation.

2. A consistent Arabic RTL design system.

3. A responsive public landing page.

4. Initial application routes and shared layouts.

5. A modular and maintainable project structure.

6. Prepared integration architecture for Supabase.

7. A documented future integration boundary for Omaima.

8. A concise architecture document explaining the structure and development conventions.

9. A list of completed tasks, pending integrations, and known limitations.



17. FINAL INSTRUCTION



Think about the future development of Mahara & Fursa before making architectural decisions.



Every component and module created now must be designed to integrate smoothly with the next development stages.



Do not sacrifice maintainability for speed or visual appearance.



Build a solid foundation that can evolve from a hackathon MVP into a real, scalable digital product.



Begin by inspecting the project and establishing the architecture. Then implement only the scope defined in this prompt.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7ed406b1-7ec7-459d-b1e8-4c23fec78f68).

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
