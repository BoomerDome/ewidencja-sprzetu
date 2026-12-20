"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const STATUSES = ["w użyciu", "wolny", "w serwisie"];

export async function addDevice(formData: FormData) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return;

  const status = String(formData.get("status"));
  if (!STATUSES.includes(status)) return;

  await supabase.from("equipment").insert({
    device_name: String(formData.get("device_name")).trim(),
    serial_number: String(formData.get("serial_number")).trim(),
    assigned_to: String(formData.get("assigned_to") || "").trim() || null,
    status,
    handover_date: String(formData.get("handover_date") || "") || null,
  });
  revalidatePath("/protected");
}

export async function updateStatus(formData: FormData) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return;

  const status = String(formData.get("status"));
  if (!STATUSES.includes(status)) return;

  await supabase
    .from("equipment")
    .update({ status })
    .eq("id", Number(formData.get("id")));
  revalidatePath("/protected");
}