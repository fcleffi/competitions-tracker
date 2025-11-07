/*
  # Fix RLS Policies for Public Access

  ## Changes
  - Drop existing restrictive policies that require authentication
  - Create new policies that allow public (anonymous) access for all operations
  - This allows the application to work without authentication

  ## Security Note
  - These policies allow anyone to read, create, update, and delete competitions
  - This is appropriate for internal tools or applications without user authentication
  - For production apps with sensitive data, implement proper authentication first
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Anyone can view competitions" ON competitions;
DROP POLICY IF EXISTS "Authenticated users can insert competitions" ON competitions;
DROP POLICY IF EXISTS "Authenticated users can update competitions" ON competitions;
DROP POLICY IF EXISTS "Authenticated users can delete competitions" ON competitions;

-- Create new public access policies
CREATE POLICY "Public can view competitions"
  ON competitions
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can insert competitions"
  ON competitions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public can update competitions"
  ON competitions
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can delete competitions"
  ON competitions
  FOR DELETE
  TO anon, authenticated
  USING (true);
