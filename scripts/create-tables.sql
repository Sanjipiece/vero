-- Create calculations table
CREATE TABLE IF NOT EXISTS calculations (
  id SERIAL PRIMARY KEY,
  num1 DECIMAL NOT NULL,
  num2 DECIMAL NOT NULL,
  operation VARCHAR(10) NOT NULL,
  result DECIMAL NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_calculations_created_at ON calculations(created_at DESC);
