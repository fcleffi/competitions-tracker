/*
  # Add Checklist System to Competitions

  1. Changes
    - Add checklist columns to `competitions` table
      - `checklist_dates_reviewed` (boolean, default false) - Tracks if start/end dates have been reviewed
      - `checklist_info_reviewed` (boolean, default false) - Tracks if general information has been reviewed
      - `checklist_links_reviewed` (boolean, default false) - Tracks if official/soccerway/dsg links have been reviewed
      - `checklist_logos_reviewed` (boolean, default false) - Tracks if team logos/badges have been reviewed
    
  2. Notes
    - All checklist items default to false (not completed)
    - These fields help users track preparation tasks before a competition starts
    - No RLS changes needed as these follow the existing table's security model
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'competitions' AND column_name = 'checklist_dates_reviewed'
  ) THEN
    ALTER TABLE competitions ADD COLUMN checklist_dates_reviewed boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'competitions' AND column_name = 'checklist_info_reviewed'
  ) THEN
    ALTER TABLE competitions ADD COLUMN checklist_info_reviewed boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'competitions' AND column_name = 'checklist_links_reviewed'
  ) THEN
    ALTER TABLE competitions ADD COLUMN checklist_links_reviewed boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'competitions' AND column_name = 'checklist_logos_reviewed'
  ) THEN
    ALTER TABLE competitions ADD COLUMN checklist_logos_reviewed boolean DEFAULT false;
  END IF;
END $$;