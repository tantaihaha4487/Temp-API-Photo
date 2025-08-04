import express, { Express, Request, Response } from "express";
import path from "path";

const port: number = 3000;

const app: Express = express();

app.use(express.static(path.join(process.cwd(), "public")));

app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Temporary images API!");
});

app.get("/images/:imageId", (req: Request, res: Response) => {
  const imageId = req.params.imageId;
  const imagePath = path.join(process.cwd(), "public", "img", imageId);
  res.sendFile(imagePath, (err) => {
    if (err) {
      res.status(404).send("Image not found");
    }
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://127.0.0.1:${port}`);
});