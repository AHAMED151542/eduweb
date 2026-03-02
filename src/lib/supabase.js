import { createClient } from '@supabase/supabase-js';

// The URL usually starts with https://... but the user gave just the secret ID. 
// Standard supabase URLs follow the format https://<project_ref>.supabase.co
// The user provided the JWT and some keys but did not provide the explicit Project URL string. 
// However, the 'ref' in the JWT is "kzjaopkaujgyumyyntzh".
// Project URL: https://kzjaopkaujgyumyynthz.supabase.co
const supabaseUrl = 'https://kzjaopkaujgyumyynthz.supabase.co';

// They provided the anon key
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt6amFvcGthdWpneXVteXludGh6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyMTg4NTgsImV4cCI6MjA4Nzc5NDg1OH0.BNNXTLr160uJA9Z07X_HNcMfVLUV50JVF92iU417h6w';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
