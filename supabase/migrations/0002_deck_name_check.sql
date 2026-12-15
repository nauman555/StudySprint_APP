-- Deck name length: 1-100 characters after trimming (same rule as validateDeckInput).
-- Apply by hand in the Supabase SQL editor.

-- Remove a stray constraint that was added by hand outside the migrations
-- and rejected valid 100-character names.
alter table public.decks drop constraint if exists decks_name_check;

alter table public.decks
  add constraint decks_name_length_check
  check (char_length(btrim(name)) between 1 and 100);
