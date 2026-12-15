-- Card front and back: 1-200 characters after trimming spaces.
-- A backstop for validateCardInput, which is stricter: it also trims tabs and
-- newlines, and counts UTF-16 units (an emoji counts as 2) where Postgres counts characters.
-- Apply by hand in the Supabase SQL editor.

alter table public.cards
  add constraint cards_front_length_check
  check (char_length(btrim(front)) between 1 and 200),
  add constraint cards_back_length_check
  check (char_length(btrim(back)) between 1 and 200);
