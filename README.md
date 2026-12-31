# CVWO Winter Assignment AY26/27: Gossip with Go (GwG)

Name: Yeo Xian Hui

NUS SOC CS Y1S1 (as of when attempting this assignment)

**This is the frontend of the web forum written in Go.**

Click for the [backend repo](https://github.com/devpandaz/CVWO-winter-assignment-AY2627--backend).

---

This frontend app uses [React Router Framework Mode](https://reactrouter.com/start/framework/installation) and was bootstrapped with
```bash
npx create-react-router@latest my-react-router-app
```

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

Create a new file `.env` and populate it with the following environment variable: 
```
VITE_API_BASE_URL=[backend API BASE URL, most likely http://localhost:8000]
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

<!-- ## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```-->

## Technologies
### UI Component Library

This project uses [MUI](https://mui.com/) and [mui-tiptap](https://github.com/sjdemartini/mui-tiptap) for the WYSIWYG editor. 

### Redux
This project also uses a bit of [Redux](https://redux.js.org/).