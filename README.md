# Robotics Engineering Learning Hub

A simple, documentation-style robotics learning website built as a lightweight static site. It includes a 22-module curriculum map, practical starter lessons, sample terminal outputs, original SVG diagrams, a local learning dashboard, bookmarks, notes, quizzes and project checklists.

## Run locally

No Node.js packages or build step are required.

```bash
cd robotics-engineering-learning-hub
python3 -m http.server 8000
```

Open <http://localhost:8000> in your browser. You can also open `index.html` directly, but using a local HTTP server is recommended for browser APIs such as clipboard access.

## What's included

- All 22 curriculum modules are visible in the sidebar and home page.
- Module 00 and Module 01 have developed lessons.
- ROS 2 has starter lessons for nodes/topics, a Python publisher and a C++ publisher.
- Other modules have topic maps and are clearly marked as introduction-level or planned.
- Lesson completion, bookmarks, notes, quiz results and project checklist state are saved in browser `localStorage`.
- Learning data can be exported from the dashboard as JSON.
- Search covers module titles, topics and lesson content.
- Light and dark themes are included.
- No external runtime libraries, tracking scripts or paid APIs are required.

## Publish with GitHub Pages

1. Create a **public** GitHub repository named `robotics-engineering-learning-hub`.
2. From this folder, run:

   ```bash
   git init -b main
   git add .
   git commit -m "Initial Robotics Engineering Learning Hub"
   git remote add origin https://github.com/YOUR-USERNAME/robotics-engineering-learning-hub.git
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open the **Actions** tab and confirm the “Deploy static learning hub to GitHub Pages” workflow completes.
6. GitHub Pages will publish the static site. The live address will be shown in the Pages settings after deployment.

Because this is a hash-routed static site, it does not require a VitePress build or a special repository base path.

## Curriculum status

The website deliberately distinguishes available lessons from the full curriculum map. Do not treat every module as complete. The first release contains six developed lessons. Planned content should be written, tested and reviewed module by module.

## Technical content notes

- Terminal output blocks are labelled illustrative where they have not been executed on the learner's machine.
- Version-specific installation steps must be checked against official ROS 2, Gazebo, MoveIt, Nav2 and ros2_control documentation before use.
- Compatibility summary is a point-in-time guide reviewed on 1 December 2026. Always consult the official release documentation before changing an installed environment.

## Licenses

Source code: MIT License (see `LICENSE`).

Original educational content and diagrams: CC BY 4.0 (see `CONTENT-LICENSE.md`). Third-party names, documentation and resources retain their respective owners' rights and licenses.

## Architecture choice

This first release uses plain HTML, CSS and JavaScript rather than a framework build. That keeps the site quick to load, easy to inspect and usable on a modest laptop. It also means GitHub Pages can serve the repository root directly without a Node.js build step. The navigation and content are data-driven, so new modules and lessons can be added without introducing a framework dependency. A `.nojekyll` marker is included for static hosting.

## Quick launch script

```bash
./run-local.sh
```

Set a different port with `PORT=9000 ./run-local.sh`.
