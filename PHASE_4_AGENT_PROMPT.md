### 📋 Copy & Paste This to Your Agent:

> **Phase 4: Backend Task API & Auth Middleware**
> Awesome job on the Kanban UI! Right now, the React frontend is using the fallback mock data because the `/api/tasks` route doesn't exist on our backend yet. 
> 
> Let's build the backend routes so our drag-and-drop board actually saves to MongoDB.
> 
> Please read the following XML block. It contains the code for the backend `server/` directory. 
> 
> **Your tasks:**
> 1. Create `server/middleware/authMiddleware.js` to protect our routes by verifying the JWT token.
> 2. Create `server/controllers/taskController.js` with functions to get, create, update, and delete tasks.
> 3. Create `server/routes/taskRoutes.js` and apply the `protect` middleware to them.
> 4. Update the main `server/server.js` file to include the new `/api/tasks` routes.
> 
> Here is the backend code to apply:
> 
> **[PASTE THE ENTIRE XML BLOCK HERE]**
