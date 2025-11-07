/*
  # Create Competitions Table for Soccer Coverage Manager

  ## Overview
  Creates a comprehensive table to store soccer competition data including fixtures, 
  schedules, and coverage information for various confederations worldwide.

  ## Tables Created
  
  ### `competitions`
  Main table storing all competition data:
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Competition name (e.g., "Africa Cup of Nations")
  - `confederation` (text) - FIFA confederation (UEFA, CONMEBOL, CONCACAF, CAF, AFC, OFC, Mundial)
  - `country` (text) - Country or region hosting the competition
  - `tier` (text) - Competition level/tier (1, 2, Fixtures and results, etc.)
  - `total_games` (integer) - Total number of matches in the competition
  - `games_per_date` (text) - Average games scheduled per matchday
  - `official_source` (text) - URL to official competition website
  - `soccerway` (text) - Soccerway coverage information
  - `dsg` (text) - DSG coverage information
  - `start_date` (date) - Competition start date
  - `end_date` (date) - Competition end date
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  
  ### Row Level Security (RLS)
  - RLS is ENABLED on the competitions table
  - Public read access: Anyone can view competitions (SELECT)
  - Authenticated write access: Only authenticated users can insert/update/delete
  
  ### Policies
  1. **"Anyone can view competitions"** - Public SELECT access
  2. **"Authenticated users can insert competitions"** - INSERT for authenticated users
  3. **"Authenticated users can update competitions"** - UPDATE for authenticated users
  4. **"Authenticated users can delete competitions"** - DELETE for authenticated users

  ## Notes
  - All dates use DATE type for proper date handling
  - URLs stored as TEXT (not enforced as valid URLs at DB level)
  - Default values prevent null issues
  - Updated_at automatically updates via trigger
*/

-- Create competitions table
CREATE TABLE IF NOT EXISTS competitions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  confederation text NOT NULL DEFAULT 'UEFA',
  country text NOT NULL,
  tier text DEFAULT '1',
  total_games integer DEFAULT 0,
  games_per_date text DEFAULT '',
  official_source text DEFAULT '',
  soccerway text DEFAULT '',
  dsg text DEFAULT '',
  start_date date NOT NULL,
  end_date date NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE competitions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Anyone can view competitions"
  ON competitions
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert competitions"
  ON competitions
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update competitions"
  ON competitions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete competitions"
  ON competitions
  FOR DELETE
  TO authenticated
  USING (true);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS update_competitions_updated_at ON competitions;
CREATE TRIGGER update_competitions_updated_at
  BEFORE UPDATE ON competitions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for common queries
CREATE INDEX IF NOT EXISTS idx_competitions_confederation ON competitions(confederation);
CREATE INDEX IF NOT EXISTS idx_competitions_start_date ON competitions(start_date);
CREATE INDEX IF NOT EXISTS idx_competitions_end_date ON competitions(end_date);
CREATE INDEX IF NOT EXISTS idx_competitions_country ON competitions(country);
