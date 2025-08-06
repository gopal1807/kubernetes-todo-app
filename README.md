
# Kubernetes Todo App Deployment

**GitHub Repo:** [github.com/gopal1807/kubernetes-todo-app](https://github.com/gopal1807/kubernetes-todo-app.git)

**Docker Hub Image:**

```sh
docker pull gopalkrishanbairagi/todo-express-mongo:04
```

This repository contains a simple Todo App and all the Kubernetes manifests required to deploy it in a secure and configurable way.

## Project Structure

- `todo-app/` — Contains the Node.js/Express Todo application (see inside for app details).
- `kubernetes-configs/` — All Kubernetes manifests for deploying the app, database, and related resources.

---

## Kubernetes Configuration Overview

### 1. ConfigMap
- **Purpose:** Stores non-sensitive configuration data for the database connection, such as the database host and port.
- **Usage:**
  - The application Pod reads the database host and port from the ConfigMap as environment variables.
  - This allows you to change the database location or port without rebuilding your Docker image or changing your code.

### 2. Secret
- **Purpose:** Stores sensitive data, specifically the database username and password.
- **Usage:**
  - The application Pod reads the database credentials from the Secret as environment variables.
  - This keeps sensitive information out of your codebase and Docker images.

### 3. Docker Images
- **Todo App Image:**
  - The deployment uses a Docker image for the Todo App. The image path is:`gopalkrishanbairagi/todo-express-mongo:04`.
- **MongoDB Image:**
  - The database is deployed using the official MongoDB Docker image (e.g., `mongo:5.0`).

### 4. Ingress
- **Purpose:** Exposes the Todo App to the outside world via HTTP.
- **Highlights:**
  - Uses the NGINX Ingress controller implemented using helm charts.
  - Configured with a custom hostname (e.g., `todo.local`).

### 5. Services
- **App Service:**
  - Exposes the Todo App deployment as a ClusterIP service.
- **DB Service:**
  - Exposes MongoDB internally to the app.

## Quick Start
1. Build and push your Docker images as needed (or use the provided Docker image above).
2. Apply all manifests in `kubernetes-configs/`:
   ```sh
   kubectl apply -f kubernetes-configs/
   ```
3. Add `todo.local` to your `/etc/hosts` if using the sample Ingress.
4. Access the app at [http://todo.local](http://todo.local)
5. To get the saved records in the database, use: [http://todo.local/todos](http://todo.local/todos)
