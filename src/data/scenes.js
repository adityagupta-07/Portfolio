// Commands typed by the terminal in the hero section
export const SCENES = [
  {
    title: "aditya@devops: ~/pipeline",
    lines: [
      { k: "cmd", t: "git push origin main" },
      { k: "dim", t: "→ pipeline #128 started…" },
      { k: "ok", t: "lint & tests passed" },
      { k: "ok", t: "docker image built" },
      { k: "ok", t: "deployed to kubernetes" },
      { k: "end", t: "shipped. zero downtime." },
      { k: "cmd", t: "" },
    ],
  },
  {
    title: "aditya@devops: ~/api",
    lines: [
      { k: "cmd", t: "docker build -t api:latest ." },
      { k: "dim", t: "→ building image… 14.2s" },
      { k: "ok", t: "image api:latest ready" },
      { k: "cmd", t: "docker run -d -p 8000:8000 api" },
      { k: "ok", t: "container up & healthy" },
      { k: "cmd", t: "" },
    ],
  },
  {
    title: "aditya@devops: ~/k8s",
    lines: [
      { k: "cmd", t: "kubectl apply -f deploy.yaml" },
      { k: "dim", t: "→ deployment.apps/api configured" },
      { k: "cmd", t: "kubectl rollout status deploy/api" },
      { k: "ok", t: "rolled out 3/3 pods" },
      { k: "end", t: "zero-downtime release." },
      { k: "cmd", t: "" },
    ],
  },
  {
    title: "aditya@devops: ~/automation",
    lines: [
      { k: "cmd", t: "python backup.py --bucket prod" },
      { k: "dim", t: "→ compressing 128 files…" },
      { k: "ok", t: "archive created (42 MB)" },
      { k: "ok", t: "uploaded to aws s3" },
      { k: "end", t: "backup done in 4.2s." },
      { k: "cmd", t: "" },
    ],
  },
  {
    title: "aditya@devops: ~/infra",
    lines: [
      { k: "cmd", t: "terraform apply -auto-approve" },
      { k: "dim", t: "→ plan: 3 to add, 0 to destroy" },
      { k: "ok", t: "aws_instance.web created" },
      { k: "ok", t: "aws_security_group.web created" },
      { k: "end", t: "apply complete. 3 added." },
      { k: "cmd", t: "" },
    ],
  },
];
