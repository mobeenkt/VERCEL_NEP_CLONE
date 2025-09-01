-- Create admin role policies for content management
-- Note: In a production environment, you would want more sophisticated role-based access control

-- Allow authenticated users to manage solutions
CREATE POLICY "Allow authenticated users to manage solutions" ON solutions 
FOR ALL USING (auth.uid() IS NOT NULL);

-- Allow authenticated users to manage team members
CREATE POLICY "Allow authenticated users to manage team_members" ON team_members 
FOR ALL USING (auth.uid() IS NOT NULL);

-- Allow authenticated users to manage resources
CREATE POLICY "Allow authenticated users to manage resources" ON resources 
FOR ALL USING (auth.uid() IS NOT NULL);

-- Allow authenticated users to manage companies
CREATE POLICY "Allow authenticated users to manage companies" ON companies 
FOR ALL USING (auth.uid() IS NOT NULL);

-- Allow authenticated users to manage markets
CREATE POLICY "Allow authenticated users to manage markets" ON markets 
FOR ALL USING (auth.uid() IS NOT NULL);
