import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "invoices.json");

// Initial data load/setup
if (!fs.existsSync(DB_PATH)) {
  const initialData = [
    {
      id: 'RT3080',
      createdAt: '2023-08-19',
      dueDate: '2023-08-19',
      description: 'Re-branding',
      client: {
        name: 'Jensen Huang',
        email: 'jensenh@mail.com',
        address: '19 Union Terrace, London, E1 3EZ, UK'
      },
      items: [
        { id: '1', name: 'Brand Design', quantity: 1, price: 1800.90 }
      ],
      status: 'Paid',
      total: 1800.90
    }
  ];
  fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/invoices", (req, res) => {
    const data = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
    res.json(data);
  });

  app.post("/api/invoices", (req, res) => {
    const data = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
    const newInvoice = {
      ...req.body,
      id: req.body.id || Math.random().toString(36).substr(2, 6).toUpperCase()
    };
    data.unshift(newInvoice);
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    res.status(201).json(newInvoice);
  });

  app.put("/api/invoices/:id", (req, res) => {
    const { id } = req.params;
    let data = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
    data = data.map((inv: any) => inv.id === id ? { ...inv, ...req.body } : inv);
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    res.json({ success: true });
  });

  app.delete("/api/invoices/:id", (req, res) => {
    const { id } = req.params;
    let data = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
    data = data.filter((inv: any) => inv.id !== id);
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    res.status(204).send();
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
