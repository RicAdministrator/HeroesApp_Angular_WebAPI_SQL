## Project: ML Heroes
Description:\
Simple project that demonstrates CRUD operations for Mobile Legends heroes.

Tech Stack:
1. Api - .Net9, WebAPI, Entity Framework, SQL, Scalar
2. FrontEnd - Angular, Node.js, Javascript, W3.css, CSS

Notes:
1. [Notes](https://docs.google.com/document/u/0/d/e/2PACX-1vRHESbsLi9uHmihqgUZ3QINkcQyiuggfENkQkbDdHaKBZOnzDoIO22oEfB8N8_9_2F_esRfP5XYJ5vz/pub?pli=1)

## Database
Create Single Migration File Then DropCreate DB:
1. Package Manager Console > Run "cls"
2. In windows file explorer, delete all files in Migrations folder
3. Package Manager Console > Run "Add-Migration Initial"
4. Check Migrations folder
5. Package Manager Console > Run "Drop-Database"
6. A confirmation will appear, input "y" then press enter
7. In SSMS, check if HeroDb was deleted
8. Package Manager Console > Run "Update-Database". This will create the db.
9. Check tables using ML_Heroes_4\SqlQueries\queries.sql

How to Drop Create a DB:
1. Package Manager Console > Run "cls"
2. Package Manager Console > Run "Drop-Database"
3. A confirmation will appear, input "y" then press enter
4. In SSMS, check if db was deleted
5. Package Manager Console > Run "Update-Database". This will create the db.
6. Check tables using ML_Heroes_4\SqlQueries\queries.sql

## Image Files

How to Reset Hero Image Files:
1. Delete all images in WebApi\wwwroot\uploads\heroes folder
2. Copy all images from WebApi\wwwroot\uploads\DropCreateHeroes to WebApi\wwwroot\uploads\heroes

How to Reset Role Image Files:
1. Delete all images in WebApi\wwwroot\uploads\roles folder
2. Copy all images from WebApi\wwwroot\uploads\DropCreateRoles to WebApi\wwwroot\uploads\roles

## API
How to Run Scalar to Test Endpoints:
1. Open WebApi project in Visual Studio
2. Click play button (https)
3. Go to https://localhost:7175/scalar/v1

How to Create a New Controller:
1. Controllers > Add > Controller > Installed > Common > API > API Controller - Empty

## Front End
How to Run the Angular Web App
1. Open HeroesApp_Angular_WebAPI_SQL folder in VS Code
2. E:\Git\HeroesApp_Angular_WebAPI_SQL\FrontEndAngular> python -m http.server
3. Open http://localhost:8000/MobileLegends.htm in your browser