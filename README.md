# ASCII.WORLD 🦜

Animated ASCII creatures streamed directly into your terminal with `curl`.

## Run locally

Requires Node.js 18 or newer. No third-party packages.

```bash
node index.js
```

Then open another terminal:

```bash
curl http://localhost:8080/parrot
```

Press `Ctrl+C` to stop.

## Routes

| Route | Animation |
| --- | --- |
| `/` or `/help` | Help |
| `/parrot` | Dancing parrot |
| `/cat` | Terminal cat |
| `/ghost` | Friendly ghost |
| `/heart` | Beating heart |
| `/matrix` | Falling characters |

## Deploy on Render

1. In Render, choose **New → Blueprint**.
2. Connect the `WebAgency-spec/m-.-m.-mmvmvm` repository.
3. Render detects `render.yaml`.
4. Review the service and deploy.

After deployment:

```bash
curl https://YOUR-RENDER-SERVICE.onrender.com/parrot
```

The server uses only Node.js built-in modules. No dependencies are required.
