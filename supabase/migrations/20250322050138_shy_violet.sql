/*
  # Add preferences to profiles table

  1. Changes
    - Add preferences column to profiles table with JSON type
    - Add notifications column to profiles table with JSON type
    - Add sustainability_rank column to profiles table
    - Add total_impact column to profiles table

  2. Security
    - Maintain existing RLS policies
*/

ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS preferences JSONB DEFAULT '{"theme": "dark", "language": "en"}'::jsonb,
ADD COLUMN IF NOT EXISTS notifications JSONB DEFAULT '{"push": true, "email": true, "sms": false}'::jsonb,
ADD COLUMN IF NOT EXISTS sustainability_rank TEXT DEFAULT 'Bronze',
ADD COLUMN IF NOT EXISTS total_impact INTEGER DEFAULT 0;