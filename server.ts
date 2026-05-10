import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  app.use(express.json());

  // Database Initialization
  const dbPath = path.join(__dirname, "alumni_uningrat.db");
  const db = new Database(dbPath);
  
  db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT,
        name TEXT
    );
    
    CREATE TABLE IF NOT EXISTS alumni (
        nim TEXT PRIMARY KEY,
        name TEXT,
        gender TEXT,
        faculty TEXT,
        major TEXT,
        graduation_year INTEGER,
        gpa REAL,
        email TEXT UNIQUE,
        phone TEXT,
        password TEXT
    );
    
    CREATE TABLE IF NOT EXISTS tracer_study (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        alumni_id TEXT,
        employment_status TEXT,
        company TEXT,
        position TEXT,
        field TEXT,
        salary REAL,
        waiting_time INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(alumni_id) REFERENCES alumni(nim)
    );
    
    CREATE TABLE IF NOT EXISTS forward_results (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        alumni_id TEXT,
        result_category TEXT,
        reasoning TEXT,
        analyzed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(alumni_id) REFERENCES alumni(nim)
    );
  `);

  // Seed Admin if not exists
  const adminCheck = db.prepare("SELECT * FROM admins WHERE username = 'admin'").get();
  if (!adminCheck) {
    db.prepare("INSERT INTO admins (username, password, name) VALUES (?, ?, ?)").run("admin", "admin123", "Super Admin");
  }

  // API Routes
  app.post("/api/login", (req, res) => {
    const { username, password, role } = req.body;
    
    if (role === 'admin') {
        const user = db.prepare("SELECT * FROM admins WHERE username = ? AND password = ?").get(username, password);
        if (user) {
            return res.json({ success: true, user: { id: (user as any).id, name: (user as any).name, username: (user as any).username, role: 'admin' } });
        }
    } else {
        const user = db.prepare("SELECT * FROM alumni WHERE nim = ? AND password = ?").get(username, password);
        if (user) {
            return res.json({ success: true, user: { ...user as any, role: 'alumni' } });
        }
    }
    
    res.status(401).json({ success: false, message: "Invalid credentials" });
  });

  app.post("/api/register", (req, res) => {
      const { nim, name, gender, faculty, major, graduation_year, gpa, email, phone, password } = req.body;
      try {
          db.prepare(`INSERT INTO alumni (nim, name, gender, faculty, major, graduation_year, gpa, email, phone, password) 
                      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(nim, name, gender, faculty, major, graduation_year, gpa, email, phone, password);
          res.json({ success: true });
      } catch (error: any) {
          res.status(400).json({ success: false, message: error.message });
      }
  });

  app.get("/api/alumni", (req, res) => {
      const alumni = db.prepare("SELECT * FROM alumni").all();
      res.json(alumni);
  });

  app.delete("/api/alumni/:nim", (req, res) => {
      const { nim } = req.params;
      db.prepare("DELETE FROM alumni WHERE nim = ?").run(nim);
      db.prepare("DELETE FROM tracer_study WHERE alumni_id = ?").run(nim);
      db.prepare("DELETE FROM forward_results WHERE alumni_id = ?").run(nim);
      res.json({ success: true });
  });

  app.put("/api/alumni/:nim", (req, res) => {
      const { nim } = req.params;
      const { name, email, phone, major, faculty, gpa } = req.body;
      db.prepare("UPDATE alumni SET name = ?, email = ?, phone = ?, major = ?, faculty = ?, gpa = ? WHERE nim = ?")
        .run(name, email, phone, major, faculty, gpa, nim);
      res.json({ success: true });
  });

  app.get("/api/alumni/:nim", (req, res) => {
      const { nim } = req.params;
      const alumni = db.prepare("SELECT * FROM alumni WHERE nim = ?").get(nim);
      const trace = db.prepare("SELECT * FROM tracer_study WHERE alumni_id = ? ORDER BY created_at DESC").get(nim);
      const result = db.prepare("SELECT * FROM forward_results WHERE alumni_id = ? ORDER BY analyzed_at DESC").get(nim);
      res.json({ ...alumni as any, tracer: trace, forward: result });
  });

  app.post("/api/tracer", (req, res) => {
      const { alumni_id, employment_status, company, position, field, salary, waiting_time } = req.body;
      
      db.transaction(() => {
          // Add tracer study entry
          db.prepare(`INSERT INTO tracer_study (alumni_id, employment_status, company, position, field, salary, waiting_time) 
                      VALUES (?, ?, ?, ?, ?, ?, ?)`).run(alumni_id, employment_status, company, position, field, salary, waiting_time);
          
          // Forward Chaining Logic
          let category = "Unknown";
          let reasoning = "";
          
          if (employment_status === "Bekerja") {
              const alumni = db.prepare("SELECT major FROM alumni WHERE nim = ?").get(alumni_id) as any;
              // Simple matching logic: if the field includes major keywords
              const isRelated = field.toLowerCase().includes(alumni.major.toLowerCase()) || 
                                position.toLowerCase().includes(alumni.major.toLowerCase()) ||
                                alumni.major.toLowerCase().includes(field.toLowerCase());
              
              if (isRelated) {
                  category = "Bekerja Sesuai Bidang";
                  reasoning = `Alumni bekerja di bidang ${field} yang selaras dengan program studi ${alumni.major}.`;
              } else {
                  category = "Bekerja Tidak Sesuai Bidang";
                  reasoning = `Alumni bekerja di bidang ${field}, namun tidak langsung selaras dengan program studi ${alumni.major}.`;
              }
          } else {
              category = "Belum Bekerja";
              reasoning = "Alumni saat ini berstatus belum bekerja atau sedang mencari peluang.";
          }
          
          db.prepare(`INSERT INTO forward_results (alumni_id, result_category, reasoning) VALUES (?, ?, ?)`).run(alumni_id, category, reasoning);
      })();
      
      res.json({ success: true });
  });

  app.get("/api/stats", (req, res) => {
      const total = db.prepare("SELECT count(*) as count FROM alumni").get() as any;
      const working = db.prepare("SELECT count(*) as count FROM tracer_study WHERE employment_status = 'Bekerja'").get() as any;
      const notWorking = (total.count - working.count);
      
      const fits = db.prepare("SELECT count(*) as count FROM forward_results WHERE result_category = 'Bekerja Sesuai Bidang'").get() as any;
      const notFits = db.prepare("SELECT count(*) as count FROM forward_results WHERE result_category = 'Bekerja Tidak Sesuai Bidang'").get() as any;
      
      res.json({
          total: total.count,
          working: working.count,
          notWorking: notWorking,
          fits: fits.count,
          notFits: notFits
      });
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
