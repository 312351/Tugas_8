// app/page.tsx (Server Component)
import pool from "../lib/db";
import Register1 from "./Router/AuthDashboard/Register/Register";

export default async function Home() {

  return (
    <div>
      <Register1/>
    </div>
  );
}
