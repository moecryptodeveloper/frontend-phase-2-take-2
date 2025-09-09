import express from "express";
import supabase from "../supabaseClient.js";

const router = express.Router();

// List accounts
router.get("/", async (req, res) => {
  const { data, error } = await supabase.from("linkedin_accounts").select("*");
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// Add account
router.post("/", async (req, res) => {
  const { account_name, cookie, proxy_id } = req.body;
  if (!account_name || !cookie) {
    return res.status(400).json({ error: "account_name and cookie are required" });
  }
  const { data, error } = await supabase
    .from("linkedin_accounts")
    .insert([{ account_name, cookie, proxy_id }])
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// Update account (pause/unpause etc)
router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const { data, error } = await supabase
    .from("linkedin_accounts")
    .update({ status })
    .eq("id", id)
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// Delete account
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase.from("linkedin_accounts").delete().eq("id", id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ success: true });
});

export default router;
