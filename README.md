# Tech Stack Website Front-end Project



### Overview

In this project I will be making a minimal-viable-product website called HomeHub, a home owners community where people can share home improvement ideas, DIY tips, life hacks, project experiences and just general social expression.



This project will have no back-end, only using mock data to simulate a back-end (This means that the website will have the ability to save data, but not the capability to store it) the minimal Viable product will be made from 16 (or more) features selected from the PRD.



There will also be research on what potential back-end framework and database to use for a complete techstack once the next assignment is required.



### Deliverable 1



A functional front-end prototype of the HomeHub website using HTML, CSS and JavaScript. Including all files, mock data and features listed in the Minimal Viable Product.



### Deliverable 2



A README.md file containing the project overview, deliverables, selected MVP (Minimal Viable Product) features, post MVP features, feature checklist and testing evidence, product installation and usage, version control evidence (GitHub repository link), project planning evidence and finally, evidence of a research document outlining the tech stack used and why each framework was used compared to others.



### Minimal Viable Product Tasks

The following features have been selected for my MVP, alongside the reasons for using them:

[F01.] Homepage with featured tips and projects: Show HomeHub purpose, featured content and useful entry points. [DONE]

[F05.] Detailed post/project page: Display a selected project with useful structured information. [DONE]

[F06.] Submit a tip, guide or recommendation: Validate a user-facing submission form and show a preview or on-page result. [DONE]

[F07.] Photographs and project galleries: Provide a gallery, thumbnails or image viewer with working controls. [DONE]

[F08.] Responsive desktop/mobile navigation: Implement a functional small-screen menu and desktop navigation. [DONE]

[F09.] Registration and login pages: Mock sign-up and login forms with appropriate client-side validation; no genuine authentication. [DONE]

[F10.] User profile page: Show a sample member profile and their contributed content. [DONE]

[F11.] Comments and discussion: Demonstrate adding/viewing sample comments in browser memory. [DONE]

[F12.] Ratings, likes or helpful votes: Provide functional simulated voting or ratings feedback. [DONE]

[F13.] About and Contact pages: Give HomeHub information and a functional, validated contact form. [DONE]

[F15.] Cost and materials breakdown: Display structured material lists and project cost breakdowns. [DONE]

[F20.] Community moderation and reporting: Prototype a working report-content interaction; real moderation is deferred. [DONE]

On top of these features, this website must have accessability compatability. As well as a coheasive structure that does not confuse the user.
This has been done via the use of labling, so that each button has a clear text counterpart that can be read by a narration software


### Technical, design, ethical and legal constraints

All images sourced outside of own data must be referenced, this will be done at the bottom of this page with clear notation on where this content has been implemented, alongside the source of this data.

Accessability is a first and must when considering wesbite navigation, so it must be responsive and operable using Form lables, Keyboard accessable controls and Meaningful HTML.

Any posts, including ones made with mock data, must have a clear disclaimer labling if the work presented is a normal household tip or work that can only be completed by a qualified professional. So any posts detailing gas works, electrical works, structural works, or any releveant professional-only work not listed here MUST be clearly defined as something that can only be completed by professionals. This will be adressed in the post creation, moderation and post viewing implementation.

Mock logins, likes, uploads, saved submissions, etc. Will be labled as non-secure, non-permanent systems that cannot upload to a backend database of any form in order to not break GDPR.


### Progress tracker


#### Always-on-top features

Page navigation -- [100%]

Includes:
[F01] [100%] {PARTIAL} Home page button (2 of them, 1 text and 1 logo button) that sends the user to the home page of the website.

[F05] [100%] {PARTIAL} Posts page button (Labled "Explore") that sends the user to the posts page.

[F09] [100%] {PARTIAL} Login page button and Sign Up page button, sends the user to the login page and sign-up page respectivley.

[F10] [100%] {PARTIAL} User Profile page button, sends the user to their profile page

[F13] [100%] {PARTIAL} About Us page button and Contact Us page button, sends the user to the About us page and Contact Us page respectivley.

[F17] [100%] {PARTIAL} Q&A page button, sends the user to the Q&A page.


#### Home page

Home page contents -- [95%]

Includes:
[F01] [100%] {PART 1} Featured post on the home page.

[F01] [100%] {PART 2} Intructionary message informing the user of this website and its functions, guiding the user on what each page is for.


#### Posts page

Mock Posts -- [!]

Includes:
[F05] [F07] [F11] [F12] [F15] [100%] Detailed set of posts that contain a mixture of the following: Structured relevant information (title, user that posted it, contents), post Comments, post cost and item breakdown, post image gallery, and finally post likes and bookmarks

[F06] [100%] Post submission form allowing the user to post a tip/suggestion/reccomendation

[F20] [100%] Report button on each post that opens up a form to report the post for community violations. The user will be able to select from a drop-down box of infractions to the report the content against.


#### Sign-in page

Includes:
[F09] [100%] 2 text fields, 1st asking for a username and 2nd asking for a password. A button at the bottom of the 2 labled "Sign in" submits the data and compares it to the mock user (username: mockUser, password: mockPassword), if a set matches it lets the user login and sends them to the Profile page.

#### Register page

Includes:
[F09] [100%] 3 text prompts asking the user to input a username, password and confirm password. With a Register button at the bottom that checks the data so that it doesent conflict with the example user and ensures that the passwords match in both the "password" box and "confirm password" box. If successful, sends the user to the profile page.


#### Profile page

Includes:
[F10] [100%] A page with the mock users profile picture, with their username next to it. Below that is the bio describing the user. To the right is a short list of the posts that the user has made.

#### About us page

Includes:
[F13] [100%] A few text paragraphs detailing a "history" of the site aswell as junk data in general, also providing a pop-up to submit a contact form to homehub with a message container and message type.


### Sources
1. Bootstrap - Resources used to streamline desktop/mobile compatability, aswell as several features that bootstrap provides to ensure page layout is consistant and readable

2. HTML Academy - Resources used for the logical side and javascript implementation
https://htmlacademy.org/courses/javascript-basics/conditions-creating-elements/create-counter

3. Difference between `let` and `var` in JavaScript. (2022, October 21). Sentry. https://sentry.io/answers/difference-between-let-and-var-in-javascript/

4. W3Schools. (2019). HTML form elements. W3schools.Com. https://www.w3schools.com/html/html_form_elements.asp