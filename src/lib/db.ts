import { Pool } from "pg";

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "namadb",
  password: "passwordmu",
  port: 5432,
});

export default pool;