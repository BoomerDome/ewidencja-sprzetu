import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { addDevice, updateStatus } from "./actions";

const STATUSES = ["w użyciu", "wolny", "w serwisie"];

async function Equipment({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const supabase = await createClient();

  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/auth/login");

  let query = supabase.from("equipment").select("*").order("id");
  if (status && STATUSES.includes(status)) query = query.eq("status", status);
  const { data: items, error } = await query;

  return (
    <div className="flex w-full flex-col gap-8">
      <h1 className="text-2xl font-bold">Ewidencja sprzętu IT</h1>

      <form action={addDevice} className="grid gap-2 md:grid-cols-6">
        <input name="device_name" placeholder="Nazwa urządzenia" required className="border rounded px-2 py-1 bg-transparent" />
        <input name="serial_number" placeholder="Numer seryjny" required className="border rounded px-2 py-1 bg-transparent" />
        <input name="assigned_to" placeholder="Użytkownik" className="border rounded px-2 py-1 bg-transparent" />
        <select name="status" defaultValue="wolny" className="border rounded px-2 py-1 bg-transparent">
          {STATUSES.map((s) => (
            <option key={s} value={s} className="text-black">{s}</option>
          ))}
        </select>
        <input name="handover_date" type="date" className="border rounded px-2 py-1 bg-transparent" />
        <button type="submit" className="border rounded px-3 py-1 font-medium">Dodaj</button>
      </form>

      <div className="flex gap-3 text-sm">
        <span>Filtr:</span>
        <Link href="/protected" className="underline">wszystkie</Link>
        {STATUSES.map((s) => (
          <Link key={s} href={`/protected?status=${encodeURIComponent(s)}`} className="underline">{s}</Link>
        ))}
      </div>

      {error && <p className="text-red-500">Błąd: {error.message}</p>}

      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2">Nazwa</th>
            <th>Numer seryjny</th>
            <th>Użytkownik</th>
            <th>Data przekazania</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {items?.map((d) => (
            <tr key={d.id} className="border-b">
              <td className="py-2">{d.device_name}</td>
              <td>{d.serial_number}</td>
              <td>{d.assigned_to ?? "-"}</td>
              <td>{d.handover_date ?? "-"}</td>
              <td>
                <form action={updateStatus} className="flex gap-2">
                  <input type="hidden" name="id" value={d.id} />
                  <select name="status" defaultValue={d.status} className="border rounded px-1 bg-transparent">
                    {STATUSES.map((s) => (
                      <option key={s} value={s} className="text-black">{s}</option>
                    ))}
                  </select>
                  <button type="submit" className="border rounded px-2">Zapisz</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProtectedPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  return (
    <Suspense fallback={<p>Ładowanie...</p>}>
      <Equipment searchParams={searchParams} />
    </Suspense>
  );
}