# Reference designs

The approved Lumio screens, exported from the design canvas. Open any `.dc.html` file in a browser; each loads `lm.css` from this folder.

| File | Route |
|---|---|
| Main.dc.html | / |
| Catalog.dc.html | /courses |
| Course.dc.html | /course/:slug |
| Cart.dc.html | /cart |
| Checkout.dc.html | /checkout |
| MyLearning.dc.html | /my-learning |
| Player.dc.html | /learn/:slug |
| Instructor.dc.html | /instructor/:id |
| SignIn.dc.html | /login, /signup |
| Nav.dc.html, Footer.dc.html | shared header and footer |
| CourseCard.dc.html | the shared course card |

They are a visual and copy reference only. `{{…}}`, `<sc-for>`, `<sc-if>` and `<dc-import>` are the canvas's template syntax; the data and state each page uses are in the script at the bottom of its file (cleaned up in `data/courses.ts`). Rebuild with React, Tailwind and shadcn as described in `CLAUDE.md`. Don't copy the HTML or the `.lm` classes into the app.
