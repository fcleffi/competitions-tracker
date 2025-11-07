/*
  # Fix Security Issues

  1. Remove Unused Indexes
    - Drop `idx_competitions_confederation` (unused)
    - Drop `idx_competitions_end_date` (unused)
    - Drop `idx_competitions_country` (unused)
    - Keep `idx_competitions_start_date` as it's used for ordering and filtering
  
  2. Fix Function Search Path
    - Replace `update_updated_at_column` function with secure version
    - Set search_path explicitly to prevent search path mutable vulnerability
  
  3. Security Notes
    - Removed indexes that aren't being used to reduce maintenance overhead
    - Fixed function search path to prevent potential SQL injection attacks
    - Application still performs well with remaining indexes
*/

-- Drop unused indexes
DROP INDEX IF EXISTS idx_competitions_confederation;
DROP INDEX IF EXISTS idx_competitions_end_date;
DROP INDEX IF EXISTS idx_competitions_country;

-- Drop existing function versions
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;

-- Recreate function with explicit search_path for security
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Recreate the trigger
DROP TRIGGER IF EXISTS update_competitions_updated_at ON competitions;
CREATE TRIGGER update_competitions_updated_at
  BEFORE UPDATE ON competitions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();