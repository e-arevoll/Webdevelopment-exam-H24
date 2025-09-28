# Web Development Exam Autumn 2024

### Run the project
- navigate to TrumpVerseAPI and run ``dotnet run``
- navigate to trumpverse folder and run  ``npm install`` to install dependencies and ``npm start`` to start the server.

### Overview and notes
#### Case: TrumpVerse
The Trump administration is in need of a Web API Database where they can store information given by Trump and the Trump Administration. They also need a frontend solution which makes use of the Web API.
In addition to that, documentation for the API to help developers understand how to use the API. 
More detailed information, including functionality demanded for this exam can be found in "Exam-DS3103-Webutvikling-H2024-including-assessment-guide"

A somewhat controversial theme, and so I decided to set the scene as a futuristic, post-apocalyptic world where Internet recently is back again after many years of ongoing war in the world. 

- This is a fullstack technical solution using **React and Web API** where the **.NET/C# Web API is used by the React project to do CRUD to the database**.
- No login functionality was created as per demand formulated in the exam.
- Images used in this project were found through Pixabay's website, these are found in the wwwroots images-folder.

#### Technologies
- **Frontend**: React, JavaScript/TypeScript, Axios and Bootstrap.
- **Backend**: .NET/C# Web API
- **Database**: SQLite Databse
- **Frameworks:** EF Core, Bootstrap
- **Tools:** Visual Studio Code, DB Browser

#### Key features
- CRUD: Create, Read, Update and Delete operations from frontend to the database.
- API: .NET Web API to enable communication between the user and the database.
- wwwroot: Information about the API for developers. Created using all vanilla html and css. 
- Axios: Allowing HTTP requests to the backend.
- Design: Using CSS Grid + Bootstrap for CSS and semantic HTML with a goal in mind to get a responsive solution along with universial design to make the application more accessible.

### Preview
Two example screen shots from the project
![Search Result Preview](SearchResultsScreenshot.png)
![Web API  Endpoints Preview](webAPIScreenShot.png)