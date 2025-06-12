# AniMate – Your Personalized Anime Social Web

## Video Presentation

## Project Demo
[Anilist - Demo](http://wdcanimegroup.xyz:5173)
This is deployed on public network based on this project, for the convenience of quick show case.


## Project Description

**AniMate** is a personalized anime social platform that allows users to:
- Explore anime via external APIs 
- Comment and interact with others
- Join a real-time chat room
- Switch between light and dark themes
- Track progress through a milestone system


## Setup Instructions

### Database
Use the lates sql file in the database folder.

### Frontend
1. Edit the .env file in frontend folder, according to the comments.
2. Follow the instructions below
<!-- -->

```
# Setup Environment
cd ./backend
npm frontend

# Generate dist folder containing static production files by Vue
npm run build

# Serve the service
npm install -g serve
serve -s dist -l 80 # You can define the port as you like
```

### Backend
1. Edit the .env file, according to the comments
2. Follow the instructions below
<!-- -->

```
# Setup Environment
cd ./backend
npm install

# start the service
npm start
```






##  Features and Functionality

<ul>
  <li>Google Login (3rd Party Authentication)</li>
  <li> Admin & User Role System</li>
  <li>Comment System under each anime</li>
  <li> Real-time Chat Room</li>
  <li> Light / Dark Mode Toggle</li>
  <li>Milestone Tracker (View Progress)</li>
  <li>Anime Search with API Integration (AniList)</li>
  <li>Add to Favourites (Stored in DB)</li>
  <li>Responsive and Optimized UI</li>
</ul>

## Known Issue and Limitations 
<ol>
   <li> Mobile experiences can be further optimized </li>
    Mobile users/clients may not receive an optimal UI/UX experience due to the lack of responsive design techniques such as:
    <ul>
       <li>CSS media queries for small screen breakpoints</li>
       <li>Viewport-based font scaling or spacing adjustments</li>
    
 </ul>
    Cause of issue/limitation:
    <ul>
        <li>Mainly because of we don't notice that in the early stage of devolopment, we should be able to implement/fix this feature</li>
    </ul>
    <li>Potential risk</li>
   "https" protocal is not implemented <br>
    Cause of issue/limitation:
    <ul>
       <li>Since this is only a demo of our web app, we chose not to implement HTTPS for this project. </li>
    </ul>
</ol>

## General Requirements Checklist

- [x]  **Responsive Design**
- [x]  **Accessible Design**
- [x]  **Error Handling**







